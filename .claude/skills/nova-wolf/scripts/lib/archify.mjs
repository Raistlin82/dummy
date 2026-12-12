/**
 * archify as a rendering engine of WOLF (docs/audit/2026-12-12-archify.md, PO decisions of 12/12/2026): the scripts of
 * WOLF write the JSON of a diagram from the data of a run, archify renders it, WOLF puts the theme of the SAP Design
 * System on it and draw.io desktop exports the PNG. archify is an external source, not trusted, pinned at one commit
 * (tools/cli-pins.json): only the commands that read a JSON and write a file run, with its update check off, and a JSON
 * that could make it fetch something (a brand mark) is refused before it starts. Its SKILL.md is never given to an agent.
 *
 * No network, nothing outside the files named: the same JSON gives the same SVG, byte for byte (checked on 3.3.5).
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, lstatSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

/** The commands of archify WOLF runs: they read a JSON and write a file. Never brands, pr, code-analysis, story, start. */
export const COMMANDS = Object.freeze(['validate', 'deliver', 'export-svg', 'compare'])
/** The diagram types WOLF writes (compare takes only architecture). */
export const TYPES = Object.freeze(['sequence', 'dataflow', 'architecture'])
/** The options of those commands WOLF passes, each with its value; --json and --no-update-notice are added here. */
export const OPTIONS = Object.freeze(['--theme', '--quality', '--repo-root', '--receipt'])
/** The pinned copy (tools/cli-pins.json documentTools.archify): the test archify-render checks they are the same. */
export const ARCHIFY_PIN = Object.freeze({ version: '3.3.5', commit: '9045d28304f325409b5170198633bb653fc203b9',
  contentSha256: '6e0fa82ea7a66646500024842579f64ab1843127033fe9040425515ea9a31b16', files: 671 })
/** Where the image, the cloud environment and the installer of a session put the verified copy. */
export const INSTALL_DIRS = Object.freeze(['/opt/nova/archify', '/opt/archify', join(homedir(), '.nova', 'archify')])
// the variables archify gets, and no other (never a key, a token or the credentials of a service): the update check
// and its notice off (they would read https://archify.si)
const QUIET = { ARCHIFY_UPDATE_CHECK_DISABLED: '1', ARCHIFY_UPDATE_NOTICE_DISABLED: '1' }
const ENV_KEPT = ['PATH', 'HOME', 'TMPDIR']

/**
 * The content digest of a folder, the same as `find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum |
 * sha256sum` in it, and its count of files; null when the folder has anything but files and folders, or a name that
 * sha256sum would escape (a newline, a backslash), where the two digests could differ.
 */
export function contentDigest(dir) {
  const files = []
  const walk = rel => {
    for (const name of readdirSync(join(dir, rel))) {
      const path = rel ? `${rel}/${name}` : name, stat = lstatSync(join(dir, path))
      if (/[\n\\]/.test(name)) return false
      if (stat.isDirectory()) { if (walk(path) === false) return false } else if (stat.isFile()) files.push(`./${path}`)
      else return false
    }
  }
  if (walk('') === false) return null
  files.sort((a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)))
  const all = createHash('sha256')
  for (const file of files) all.update(`${createHash('sha256').update(readFileSync(join(dir, file))).digest('hex')}  ${file}\n`)
  return { sha256: all.digest('hex'), files: files.length }
}

const verified = new Map()
/** Whether a folder is the pinned copy: its content digest and its count of files (checked once per process). */
export function isPinnedCopy(dir, pin = ARCHIFY_PIN) {
  const key = `${resolve(dir)}|${pin.contentSha256}`
  if (!verified.has(key)) {
    let ok = false
    try { const d = statSync(dir).isDirectory() && contentDigest(dir); ok = !!d && d.sha256 === pin.contentSha256 && d.files === pin.files } catch { ok = false }
    verified.set(key, ok)
  }
  return verified.get(key)
}

/**
 * The bin/archify.mjs of the verified copy, or null: the folder NOVA_ARCHIFY names (the folder, or its bin/archify.mjs;
 * empty turns archify off), else the first of INSTALL_DIRS that is there. Never a command found on the PATH: the copy
 * must be the pinned one, content and count of files, or it is not used.
 */
export function archifyCli(env = process.env, { dirs = INSTALL_DIRS, pin = ARCHIFY_PIN } = {}) {
  const folderOf = path => path.endsWith('.mjs') ? resolve(path, '..', '..') : path
  const candidates = env.NOVA_ARCHIFY !== undefined ? (env.NOVA_ARCHIFY ? [folderOf(env.NOVA_ARCHIFY)] : []) : dirs
  for (const dir of candidates) {
    if (!existsSync(join(dir, 'bin', 'archify.mjs'))) continue
    return isPinnedCopy(dir, pin) ? join(dir, 'bin', 'archify.mjs') : null
  }
  return null
}

/**
 * What in a JSON for archify would make it fetch something, leave the diagram or leave the theme: a brand mark (a URL
 * is fetched again at every rendering to check its digest; a name is a mark of another company), an href or a
 * drilldown (links to other files), a visual preset other than classic (its own colors, which the theme does not
 * cover). One line per place; none means the JSON may go to archify.
 */
export function remoteProblems(spec) {
  const problems = []
  const walk = (value, path) => {
    if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${path}/${i}`))
    if (!value || typeof value !== 'object') return
    for (const [key, v] of Object.entries(value)) {
      if (['brand', 'brandMark'].includes(key)) problems.push(`${path}/${key}: brand marks are not used (archify would fetch them)`)
      else if (['href', 'drilldowns', 'parentHref'].includes(key)) problems.push(`${path}/${key}: links to other files are not used`)
      else if (key === 'visual_preset' && v !== 'classic') problems.push(`${path}/${key}: only the classic preset (the theme covers its colors)`)
      else walk(v, `${path}/${key}`)
    }
  }
  walk(spec, '')
  return problems
}

/**
 * Runs one command of archify: only the COMMANDS, only for the TYPES, only with the OPTIONS, every JSON it is given
 * checked by remoteProblems first, a minimal environment with the update check off. Returns { status, json, stderr,
 * error }; json is the receipt archify prints with --json, or null; error says why it did not run or was stopped.
 */
export function runArchify(cli, command, args, { env = process.env, spawn = spawnSync } = {}) {
  if (!COMMANDS.includes(command)) throw new Error(`archify ${command}: not a command WOLF runs (${COMMANDS.join(', ')})`)
  const positional = []
  for (let i = 0; i < args.length; i++) {
    const arg = String(args[i])
    if (arg.startsWith('-')) {
      if (!OPTIONS.includes(arg)) throw new Error(`archify ${command} ${arg}: not an option WOLF passes (${OPTIONS.join(', ')})`)
      i++
      continue
    }
    positional.push(arg)
  }
  const types = command === 'compare' ? ['architecture'] : TYPES
  if (!types.includes(positional[0])) throw new Error(`archify ${command} ${positional[0] ?? ''}: not a diagram type WOLF writes (${types.join(', ')})`)
  for (const file of positional.filter(arg => arg.endsWith('.json'))) {
    const problems = remoteProblems(JSON.parse(readFileSync(file, 'utf8')))
    if (problems.length) throw new Error(`archify: ${file} refused\n${problems.join('\n')}`)
  }
  const extra = command === 'deliver' ? ['--no-update-notice'] : []
  const kept = Object.fromEntries(ENV_KEPT.filter(name => env[name] !== undefined).map(name => [name, env[name]]))
  const result = spawn(process.execPath, [cli, command, ...args.map(String), ...extra, '--json'], {
    env: { TMPDIR: tmpdir(), ...kept, LANG: 'C.UTF-8', ...QUIET }, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
    timeout: 120000, killSignal: 'SIGKILL'
  })
  let json = null
  try { json = JSON.parse(result.stdout ?? '') } catch { json = null }
  return { status: result.status, json, stderr: result.stderr ?? '', error: result.error ? String(result.error.message ?? result.error) : null }
}

// ---- the theme of the SAP Design System: the palette of the draw.io diagrams of WOLF (scripts/cc-diagrams.py) ----

/** The colors of cc-diagrams.py (BLUE … ORANGE_BG): configurator/test/archify-render.test.js checks they are the same. */
export const HORIZON = Object.freeze({
  blue: '#0070F2', blueBg: '#EBF8FF', slate: '#475E75', greyBg: '#F5F6F7', title: '#1D2D3E', text2: '#556B82',
  white: '#FFFFFF', orange: '#C35500', orangeBg: '#FFF8D6'
})
/** The kinds of box of archify and how they look: SAP objects in blue, the custom code in slate, the people in grey. */
const ROLES = Object.freeze({
  database: ['white', 'blue'], frontend: ['blueBg', 'blue'], backend: ['white', 'slate'], external: ['greyBg', 'slate'],
  cloud: ['white', 'blue'], security: ['white', 'slate'], messagebus: ['white', 'slate']
})
/** The font of the documents (cc-diagrams.py writes fontFamily=Arial). */
export const FONT = 'Arial'

/** The style WOLF appends to an SVG of archify: every color and the font by semantic class, after (and over) its own. */
export function themeStyle() {
  const c = name => HORIZON[name]
  const rules = [
    `svg, svg * { font-family: ${FONT}, 'Liberation Sans', sans-serif !important; }`,
    `.archify-bake-background, .c-grid { fill: ${c('white')} !important; }`,
    `.c-lane { fill: ${c('greyBg')} !important; stroke: ${c('greyBg')} !important; }`,
    `.c-region, .c-security-group { fill: ${c('greyBg')} !important; stroke: ${c('slate')} !important; }`,
    `.c-mask { fill: ${c('white')} !important; }`,
    `[data-graph-role='structural-frame-label-mask'] { fill: ${c('white')} !important; stroke: ${c('slate')} !important; }`,
    `.t-primary { fill: ${c('title')} !important; }`,
    `.t-muted, .t-dim, .t-edge-default, .t-edge-dashed, .t-edge-security { fill: ${c('text2')} !important; }`,
    `.t-edge-emphasis { fill: ${c('blue')} !important; }`,
    `.a-default, .a-dashed, .a-security { stroke: ${c('slate')} !important; }`,
    `.a-emphasis { stroke: ${c('blue')} !important; }`,
    `.m-default, .m-default *, .m-dashed, .m-dashed *, .m-security, .m-security * { fill: ${c('slate')} !important; }`,
    `.m-emphasis, .m-emphasis * { fill: ${c('blue')} !important; }`
  ]
  for (const [role, [fill, stroke]] of Object.entries(ROLES)) rules.push(
    `rect.c-${role}, .c-${role} { fill: ${c(fill)} !important; stroke: ${c(stroke)} !important; }`,
    `.t-${role} { fill: ${c('title')} !important; }`,
    `.s-${role}, .s-${role} * { stroke: ${c(stroke)} !important; color: ${c(stroke)} !important; }`,
    `.s-${role} .sigil-fill { fill: ${c(stroke)} !important; }`)
  return `<style data-nova-theme="sap-horizon">\n${rules.join('\n')}\n</style>`
}

/** The SVG of archify with the theme: the style goes last, inside the root element; nothing else changes. */
export function themeSvg(svg) {
  const end = svg.lastIndexOf('</svg>')
  if (end < 0) throw new Error('not an SVG')
  return `${svg.slice(0, end)}${themeStyle()}\n${svg.slice(end)}`
}

// every class archify writes in the SVG of the three types (3.3.5) that the theme colors or that carries no color of its
// own; a class outside this list means archify changed: the theme no longer covers it, and the diagram is refused
const THEMED = new Set([
  ...['bake-background'].map(n => `archify-${n}`), 'c-grid', 'c-lane', 'c-region', 'c-security-group', 'c-mask',
  ...Object.keys(ROLES).flatMap(r => [`c-${r}`, `t-${r}`, `s-${r}`]), 'semantic-sigil', 'sigil-fill',
  't-primary', 't-muted', 't-dim', 't-edge-default', 't-edge-dashed', 't-edge-security', 't-edge-emphasis',
  'a-default', 'a-dashed', 'a-security', 'a-emphasis', 'm-default', 'm-dashed', 'm-security', 'm-emphasis'
])
// the colors an SVG may still name outside the classes (archify writes white and transparent for masks and canvas)
const NEUTRAL = new Set(['#ffffff', '#fff', 'none', 'transparent', 'currentcolor'])

/** Points in a centimetre, and the smallest printed text of the documents (program-diagrams.mjs MIN_PT, the same rule). */
const PT_PER_CM = 72 / 2.54
export const MIN_PT = 7

/** The width of an SVG in its own units (the viewBox), or null. */
export function svgWidth(svg) {
  const box = svg.match(/<svg\b[^>]*\bviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+[\d.]+\s*"/)
  return box ? Number(box[1]) : null
}

/** The smallest text of an SVG, in its own units: the font-size of every text and tspan. */
export function smallestText(svg) {
  const sizes = [...svg.matchAll(/<(?:text|tspan)\b[^>]*\bfont-size="([\d.]+)"/g)].map(m => Number(m[1])).filter(n => n > 0)
  return sizes.length ? Math.min(...sizes) : null
}

/** The narrowest the SVG may be printed, in cm, for its smallest text to reach MIN_PT: printed narrower, it is smaller. */
export function minPrintCm(svg) {
  const width = svgWidth(svg), smallest = smallestText(svg)
  return width && smallest ? +(MIN_PT * width / smallest / PT_PER_CM).toFixed(2) : null
}

/**
 * The problems of a themed SVG before it goes into a document: a class the theme does not cover, a color written
 * outside the classes that is not of the palette, a brand mark, and, given the width it is printed at, text below
 * MIN_PT. One line per problem.
 */
export function svgProblems(svg, { printCm } = {}) {
  const problems = []
  if (!svg.includes('data-nova-theme="sap-horizon"')) problems.push('the theme of the SAP Design System is not applied')
  const classes = new Set([...svg.matchAll(/\bclass="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/).filter(Boolean)))
  for (const name of [...classes].sort()) if (!THEMED.has(name)) problems.push(`class ${name}: not covered by the theme`)
  const palette = new Set([...Object.values(HORIZON).map(v => v.toLowerCase()), ...NEUTRAL])
  // a color written on an element: the theme overrides it when the element has a class of the theme (an !important
  // rule beats a presentation attribute), otherwise it must be of the palette
  const own = svg.slice(0, svg.indexOf('<style data-nova-theme'))
  for (const [element] of own.matchAll(/<[a-zA-Z][^>]*\b(?:fill|stroke|stop-color)="[^"]+"[^>]*>/g)) {
    const themed = (element.match(/\bclass="([^"]*)"/)?.[1] ?? '').split(/\s+/).some(name => THEMED.has(name))
    if (themed) continue
    for (const [, attr, value] of element.matchAll(/\b(fill|stroke|stop-color)="([^"]+)"/g)) {
      const v = value.trim().toLowerCase()
      if (v.startsWith('url(') || palette.has(v)) continue
      problems.push(`${attr}="${value}": not a color of the palette`)
    }
  }
  if (printCm) {
    const width = svgWidth(svg), smallest = smallestText(svg)
    if (!width || !smallest) problems.push('no viewBox or no text: the printed size cannot be checked')
    else {
      const pt = smallest * printCm * PT_PER_CM / width
      if (pt < MIN_PT - 1e-9) problems.push(`text of ${pt.toFixed(1)} pt at ${printCm} cm: below ${MIN_PT} pt (it needs at least ${minPrintCm(svg)} cm)`)
    }
  }
  return [...new Set(problems)]
}

// ---- the PNG: draw.io desktop, already in every place that writes the documents, draws the SVG as an image ----

/** A .drawio file with the SVG as its only image, at its size: draw.io desktop exports it to PNG (program-diagrams.mjs). */
export function drawioOf(svg) {
  const width = svgWidth(svg)
  const height = Number(svg.match(/<svg\b[^>]*\bviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+[\d.]+[\s,]+([\d.]+)\s*"/)?.[1])
  if (!width || !height) throw new Error('the SVG has no viewBox')
  const style = `shape=image;imageAspect=0;aspect=fixed;image=data:image/svg+xml,${Buffer.from(svg, 'utf8').toString('base64')};`
  const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return '<mxfile><diagram name="archify" id="archify"><mxGraphModel grid="0" page="0"><root><mxCell id="0"/>' +
    '<mxCell id="1" parent="0"/>' +
    `<mxCell id="2" value="" style="${attr(style)}" vertex="1" parent="1"><mxGeometry x="0" y="0" width="${width}" height="${height}" as="geometry"/></mxCell>` +
    '</root></mxGraphModel></diagram></mxfile>\n'
}

/** Writes the .drawio of a themed SVG next to it (same name), for exportPng of program-diagrams.mjs. */
export function writeDrawio(svgFile) {
  const out = svgFile.replace(/\.svg$/, '.drawio')
  writeFileSync(out, drawioOf(readFileSync(svgFile, 'utf8')))
  return out
}
