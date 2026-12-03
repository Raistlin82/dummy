#!/usr/bin/env node
/**
 * Repeatable rename of a whole abapGit solution into a namespace (Z/Y names → /NS/ names), in four commands:
 *
 *   node namespace-move.mjs inventory --src <dir> [--root-package <name>] [--folder-logic PREFIX|MIXED|FULL] [--json]
 *   node namespace-move.mjs table     --src <dir> --namespace /NS/ [--out names.tsv] [--root-package <name>] [--folder-logic …]
 *   node namespace-move.mjs generate  --src <dir> --table names.tsv --out src-new [--patches patches/] [--root-package <name>]
 *                                     [--folder-logic …] [--json]
 *   node namespace-move.mjs check     --src src-new --table names.tsv [--patches patches/] [--folder-logic FULL|…] [--json]
 *
 * --src is a repository root with .abapgit.xml (its STARTING_FOLDER and FOLDER_LOGIC are read) or the folder of the
 * objects. Without .abapgit.xml the folder logic is PREFIX, FULL for check (generate writes FULL), unless
 * --folder-logic says otherwise. abapGit stores no package names: with PREFIX or MIXED the package of a folder comes from
 * the root package (--root-package), with FULL the folder name is the package name (the starting folder is the root
 * package, named only by --root-package).
 *
 * inventory: the objects (from the file names <name>.<type>.<part>.<ext>, plus the function modules of a function group
 *   and the SQL views of a CDS DDL source), the packages, their lengths against the limit of the type, and the field names
 *   of the tables that are also object names (they would be renamed with them).
 * table: the proposed name table, a TSV with type, old, new, length, limit, limit_source, status, note. new is the
 *   namespace plus the old name without its Z/Y (and a following underscore); a name over the limit of its type is
 *   shortened (status SHORTENED, to review); a clash in the same name space gets a digit (status COLLISION); a name that
 *   is not Z/Y stays (status KEEP). The same old name with several types (DTEL and DOMA, DDLS and BDEF) gets one new name,
 *   within the smallest limit. Edit the new column, never the old one; lines starting with # are comments.
 * generate: copies the solution into --out with the names of the table in file names, folder names (folder logic FULL)
 *   and in every text file, keeping the case of each occurrence (ZI_LicenseKey → /KEY2/I_LicenseKey, zcl_x → /key2/cl_x);
 *   the includes of a function group follow it (LZFGTOP → /NS/LFGTOP, SAPLZFG → /NS/SAPLFG); FIELDNAME elements of the
 *   table XML are not touched. Then it applies the patches: every *.json of --patches, in name order, is
 *   { "description": "...", "edits": [ { "file": "<path under --out>", "find": "...", "replace": "...", "count": 1 } ] }.
 *   An edit already applied (replace there, find gone) is skipped; an edit whose find is not there count times fails.
 * check: no old name of the table left (contents, file and folder names), no object or package outside the namespace,
 *   every name within the limit of its type, the table consistent (unique new names, all in the namespace), the patches
 *   applied; Z/Y names that are not in the table are listed as warnings (a dependency outside the solution?).
 * Exit 0 when clean, 1 with errors (or a failed patch), 2 on a usage error.
 */
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Name limits per abapGit object type. "docs": ABAP keyword documentation (DDIC types 30, database tables and DDIC views
// 16, ABENDDIC_TYPES_NAMES / ABENDDIC_DBTAB_NAMES / ABENDDIC_VIEW_NAMES; CDS entities follow the DDIC type rules);
// "abapGit": the abapGit documentation (packages 30); "system": the length the ABAP Workbench accepts, not re-read in a
// document for this script: verify on the system when a name is close to it.
export const LIMITS = {
  clas: [30, 'system'], intf: [30, 'system'], prog: [40, 'system'], fugr: [26, 'system'], func: [30, 'system'],
  dtel: [30, 'docs'], doma: [30, 'system'], ttyp: [30, 'docs'], view: [16, 'docs'], sqlview: [16, 'docs'],
  ddls: [30, 'docs'], dcls: [30, 'system'], ddlx: [30, 'system'], bdef: [30, 'system'], srvd: [30, 'system'],
  srvb: [26, 'system'], msag: [20, 'system'], suso: [10, 'system'], auth: [10, 'system'], nrob: [10, 'system'],
  enqu: [16, 'system'], shlp: [30, 'system'], xslt: [40, 'system'], enho: [30, 'system'], enhs: [30, 'system'],
  tran: [20, 'system'], devc: [30, 'abapGit'], tabl: [16, 'docs'], structure: [30, 'docs']
}
// types that share one name space: a clash is only a clash inside a group
const GROUPS = { clas: 'oo', intf: 'oo', dtel: 'ddic', ttyp: 'ddic', tabl: 'ddic', structure: 'ddic', view: 'ddic',
  sqlview: 'ddic', ddls: 'ddic' }
const TEXT = new Set(['abap', 'xml', 'json', 'asddls', 'asdcls', 'asddlxs', 'asbdef', 'srvdsrv', 'acds', 'asprog', 'txt', 'md',
  'html', 'htm', 'js', 'css', 'xsd', 'xslt', 'properties', 'yaml', 'yml', 'csv'])

const limitOf = type => LIMITS[type] ?? [30, 'unknown']
const groupOf = type => GROUPS[type] ?? type
export const encodeName = name => name.toLowerCase().replaceAll('/', '#')
export const decodeName = part => part.replaceAll('#', '/').toUpperCase()
const isZY = name => /^[ZY]/i.test(name)

async function files(root) {
  const out = []
  async function visit(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (entry.name === '.git' || entry.name === 'node_modules') continue
      const path = join(dir, entry.name)
      if (entry.isDirectory()) await visit(path)
      else out.push(relative(root, path).split(sep).join('/'))
    }
  }
  await visit(root)
  return out.sort()
}

/** Where the objects are and how folders map to packages. */
export async function layout(src, { folderLogic, rootPackage, defaultLogic = 'PREFIX' } = {}) {
  let root = src, logic = folderLogic, starting = null
  try {
    const xml = await readFile(join(src, '.abapgit.xml'), 'utf8')
    starting = xml.match(/<STARTING_FOLDER>([^<]*)<\/STARTING_FOLDER>/)?.[1] ?? '/src/'
    root = join(src, starting)
    logic ??= xml.match(/<FOLDER_LOGIC>([^<]*)<\/FOLDER_LOGIC>/)?.[1]
  } catch { /* the folder of the objects */ }
  logic = (logic ?? defaultLogic).toUpperCase()
  if (!['PREFIX', 'MIXED', 'FULL'].includes(logic)) throw new Error(`folder logic ${logic} unknown`)
  return { root, logic, starting, rootPackage: rootPackage?.toUpperCase() ?? null }
}

/** The package of a folder (path relative to the starting folder, '' for it), or null when it cannot be known. */
export function packageOf(folder, { logic, rootPackage }) {
  if (!folder) return rootPackage
  const parts = folder.split('/')
  if (logic === 'FULL') return decodeName(parts.at(-1))
  if (!rootPackage) return null
  if (logic === 'MIXED') return `${rootPackage}_${decodeName(parts.at(-1))}`
  return parts.reduce((parent, part) => `${parent}_${decodeName(part)}`, rootPackage)
}

/** The objects of the solution: [{ type, name, files, package, secondary? }], the packages and the field names. */
export async function inventory(src, options = {}) {
  const where = await layout(src, options)
  const list = await files(where.root)
  const objects = new Map(), packages = new Map(), fields = new Map()
  const add = (type, name, file, pkg, extra = {}) => {
    const key = `${type} ${name}`
    if (!objects.has(key)) objects.set(key, { type, name, files: [], package: pkg, ...extra })
    if (file) objects.get(key).files.push(file)
  }
  for (const file of list) {
    const folder = file.includes('/') ? file.slice(0, file.lastIndexOf('/')) : ''
    const base = file.slice(file.lastIndexOf('/') + 1)
    const parts = base.split('.')
    if (base.startsWith('.') || parts.length < 3) continue
    const pkg = packageOf(folder, where)
    if (base === 'package.devc.xml') { packages.set(folder, pkg); continue }
    const name = decodeName(parts[0]), type = parts[1]
    if (type === 'nspc') continue
    let kind = type
    const text = TEXT.has(parts.at(-1)) ? await readFile(join(where.root, file), 'utf8') : ''
    if (type === 'tabl' && parts.length === 3 && parts[2] === 'xml') {
      if (!/<TABCLASS>TRANSP<\/TABCLASS>/.test(text) && /<TABCLASS>/.test(text)) kind = 'structure'
      for (const m of text.matchAll(/<FIELDNAME>([^<]+)<\/FIELDNAME>/g)) {
        const field = m[1].toUpperCase()
        if (!fields.has(field)) fields.set(field, new Set())
        fields.get(field).add(name)
      }
    }
    add(kind === 'structure' ? 'tabl' : type, name, file, pkg, kind === 'structure' ? { structure: true } : {})
    if (type === 'fugr' && parts.at(-1) === 'xml' && parts.length === 3)
      for (const m of text.matchAll(/<FUNCNAME>([^<]+)<\/FUNCNAME>/g)) add('func', m[1].toUpperCase(), null, pkg, { group: name })
    if (type === 'ddls' && parts.at(-1) === 'asddls') {
      const view = text.match(/@AbapCatalog\.sqlViewName\s*:\s*'([^']+)'/i)?.[1]
      if (view) add('sqlview', view.toUpperCase(), null, pkg, { ddls: name })
    }
  }
  const result = [...objects.values()].map(o => {
    const [limit, limitSource] = limitOf(o.structure ? 'structure' : o.type)
    return { ...o, length: o.name.length, limit, limitSource }
  })
  const pkgs = [...packages].map(([folder, name]) => ({ folder, name, length: name?.length ?? null }))
  const homonyms = result.filter(o => fields.has(o.name)).map(o => ({ type: o.type, name: o.name, tables: [...fields.get(o.name)] }))
  return { ...where, objects: result, packages: pkgs, homonyms }
}

// ---- the name table

/** Shortens a name (the part after the namespace) to max characters: vowels out of the longest segments, then cut. */
export function shorten(rest, max) {
  const parts = rest.split('_')
  const length = () => parts.join('_').length
  while (length() > max) {
    const order = parts.map((p, i) => [p.length, i]).sort((a, b) => b[0] - a[0])
    const [size, i] = order[0]
    if (size <= 3) break
    const p = parts[i]
    const vowel = [...p].findLastIndex((c, k) => k > 0 && /[AEIOU]/i.test(c))
    parts[i] = vowel > 0 ? p.slice(0, vowel) + p.slice(vowel + 1) : p.slice(0, -1)
  }
  const joined = parts.filter(Boolean).join('_')
  return joined.length > max ? joined.slice(0, max) : joined
}

/** The rest of a Z/Y name without its prefix: ZCL_X → CL_X, Z_X → X, ZI_X → I_X. */
export const restOf = name => name.replace(/^[ZY]_?/i, '')

export function proposeTable(inv, namespace) {
  const ns = normalizeNamespace(namespace)
  const rows = []
  const entries = [...inv.objects.map(o => ({ type: o.structure ? 'structure' : o.type, name: o.name })),
    ...inv.packages.filter(p => p.name).map(p => ({ type: 'devc', name: p.name }))]
  // one new name per old name, within the smallest limit of its types
  const byName = new Map()
  for (const e of entries) {
    if (!byName.has(e.name)) byName.set(e.name, [])
    if (!byName.get(e.name).includes(e.type)) byName.get(e.name).push(e.type)
  }
  const taken = new Map()
  for (const [old, types] of [...byName].sort((a, b) => a[0].localeCompare(b[0]))) {
    const limit = Math.min(...types.map(t => limitOf(t)[0]))
    const source = types.map(t => limitOf(t)[1]).join('/')
    let status = 'OK', note = '', next = old
    if (!isZY(old)) { status = 'KEEP'; note = 'not a Z/Y name: not renamed' }
    else {
      const rest = restOf(old)
      next = ns + rest
      if (next.length > limit) {
        next = ns + shorten(rest, limit - ns.length)
        status = 'SHORTENED'
        note = `over ${limit}: shortened, review`
      }
      const groups = types.map(groupOf)
      let n = 1
      while (groups.some(g => taken.get(`${g} ${next}`))) {
        const suffix = String(n++)
        next = next.slice(0, Math.min(next.length, limit - suffix.length)) + suffix
        status = 'COLLISION'
        note = 'same name as another proposal: digit added, review'
      }
      for (const g of groups) taken.set(`${g} ${next}`, true)
    }
    if (types.length > 1) note = [note, `types ${types.join(', ')} share the name`].filter(Boolean).join('; ')
    const homonym = inv.homonyms?.find(h => h.name === old)
    if (homonym) note = [note, `also a field of ${homonym.tables.join(', ')}: the code that names the field gets renamed too, patch it`].filter(Boolean).join('; ')
    for (const type of types) rows.push({ type, old, new: next, length: next.length, limit, limit_source: source, status, note })
  }
  return rows
}

const COLUMNS = ['type', 'old', 'new', 'length', 'limit', 'limit_source', 'status', 'note']
export const formatTable = rows => [COLUMNS.join('\t'), ...rows.map(r => COLUMNS.map(c => String(r[c] ?? '')).join('\t'))].join('\n') + '\n'
export function parseTable(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim() && !l.startsWith('#'))
  const header = lines.shift()?.split('\t') ?? []
  if (!header.includes('old') || !header.includes('new')) throw new Error('name table without the columns old and new')
  return lines.map(l => Object.fromEntries(l.split('\t').map((v, i) => [header[i], v.trim()])))
}

export function normalizeNamespace(namespace) {
  const ns = String(namespace ?? '').toUpperCase()
  if (!/^\/[A-Z0-9_]{1,8}\/$/.test(ns)) throw new Error(`namespace ${namespace}: write it as /NAME/ (letters, digits, underscore)`)
  return ns
}

/** The rename map of a table: old (upper) → new as written, and the function group rules. */
export function renameMap(rows) {
  const map = new Map(), groups = [], conflicts = []
  for (const r of rows) {
    if (!r.old || !r.new) continue
    const old = r.old.toUpperCase()
    if (r.status === 'KEEP' || old === r.new.toUpperCase()) continue
    if (map.has(old) && map.get(old).toUpperCase() !== r.new.toUpperCase()) conflicts.push(`${old}: ${map.get(old)} and ${r.new}`)
    map.set(old, r.new)
    if (r.type === 'fugr') groups.push({ old, next: r.new })
  }
  return { map, groups, conflicts }
}

// ---- renaming

const NS_OF = name => name.match(/^\/[^/]+\//)?.[0] ?? ''

/** The new name of one occurrence, in the case of the occurrence. */
export function cased(occurrence, old, next) {
  if (occurrence === occurrence.toUpperCase()) return next.toUpperCase()
  if (occurrence === occurrence.toLowerCase()) return next.toLowerCase()
  // mixed case (CDS names): keep the case of the part that the rename keeps
  const ns = NS_OF(next)
  for (const k of [1, 2]) if ((ns + old.slice(k)).toUpperCase() === next.toUpperCase()) return ns.toUpperCase() + occurrence.slice(k)
  return next
}

/** The replacement of a token, or null: a name of the map, or an include of a renamed function group. */
function renamed(token, { map, groups }) {
  const upper = token.toUpperCase()
  if (map.has(upper)) return cased(token, upper, map.get(upper))
  for (const { old, next } of groups) {
    const m = upper.match(new RegExp(`^(SAPL|L)${old}(\\w*)$`))
    if (m) {
      const value = NS_OF(next) + m[1] + next.slice(NS_OF(next).length) + m[2]
      return token === token.toLowerCase() ? value.toLowerCase() : value.toUpperCase()
    }
  }
  return null
}

/** Renames the names of the map in a text; FIELDNAME elements stay. Returns { text, count }. */
export function renameText(text, rename) {
  let count = 0
  const protectedRanges = [...text.matchAll(/<FIELDNAME>[^<]*<\/FIELDNAME>/g)].map(m => [m.index, m.index + m[0].length])
  const out = text.replace(/[A-Za-z0-9_]+/g, (token, index) => {
    const before = text[index - 1]
    if (before === '/' || before === '#') return token
    if (protectedRanges.some(([a, b]) => index >= a && index < b)) return token
    const value = renamed(token, rename)
    if (value === null) return token
    count++
    return value
  })
  return { text: out, count }
}

/** The new path of a file: object names in the file name parts, package folders (logic FULL) by their new package name. */
export function renamePath(file, rename, packageFolders) {
  const parts = file.split('/')
  const base = parts.pop()
  const folders = parts.map((_, i) => packageFolders.get(parts.slice(0, i + 1).join('/')) ?? parts[i])
  const pieces = base.split('.')
  const fix = piece => {
    const value = renamed(decodeName(piece), rename)
    return value === null ? piece : encodeName(value)
  }
  // name, then the parts between type and extension (function modules, includes); never the type or the extension
  const named = pieces.length >= 3 ? [fix(pieces[0]), pieces[1], ...pieces.slice(2, -1).map(fix), pieces.at(-1)] : pieces
  return [...folders, named.join('.')].join('/')
}

async function loadPatches(dir) {
  if (!dir) return []
  const names = (await readdir(dir)).filter(n => n.endsWith('.json')).sort()
  const patches = []
  for (const name of names) {
    const json = JSON.parse(await readFile(join(dir, name), 'utf8'))
    const edits = Array.isArray(json) ? json : json.edits ?? []
    patches.push({ name, description: json.description ?? '', edits })
  }
  return patches
}

const occurrences = (text, find) => find ? text.split(find).length - 1 : 0

/** The state of one edit on a file: applied, pending (find there count times), or broken. */
function editState(text, edit) {
  const count = edit.count ?? 1
  const found = occurrences(text, edit.find)
  const replaced = edit.replace ? occurrences(text, edit.replace) : 0
  if (edit.replace?.includes(edit.find)) return replaced >= count ? 'applied' : found === count ? 'pending' : 'broken'
  if (found === count) return 'pending'
  return found === 0 && (replaced >= count || !edit.replace) ? 'applied' : 'broken'
}

export async function generate(src, tablePath, out, { patches: patchDir, ...options } = {}) {
  const inv = await inventory(src, options)
  const rows = parseTable(await readFile(tablePath, 'utf8'))
  const rename = renameMap(rows)
  if (rename.conflicts.length) throw new Error(`the table gives two new names to: ${rename.conflicts.join('; ')}`)
  // package folders: the output has folder logic FULL, so each folder is named after its (new) package
  const leaves = new Map(), warnings = []
  for (const p of inv.packages) {
    if (!p.folder) continue
    const next = p.name && rename.map.get(p.name)
    if (!p.name) warnings.push(`package of folder ${p.folder} unknown (give --root-package): folder name kept`)
    else leaves.set(p.folder, encodeName(next ?? p.name))
  }
  const target = resolve(out)
  // generate replaces --out on every run: never on the source, a folder that holds it, or a repository root
  const source = resolve(src)
  if ([source, inv.root].some(p => p === target || p.startsWith(target + sep)))
    throw new Error(`--out ${out} is the source or contains it`)
  for (const marker of ['.git', '.abapgit.xml']) {
    try { await stat(join(target, marker)); throw new Error(`--out ${out} holds ${marker}: choose a new folder`) } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  await rm(target, { recursive: true, force: true })
  const written = []
  let count = 0
  for (const file of await files(inv.root)) {
    const next = renamePath(file, rename, leaves)
    const from = join(inv.root, file), to = join(target, next)
    await mkdir(dirname(to), { recursive: true })
    if (TEXT.has(file.split('.').at(-1))) {
      const result = renameText(await readFile(from, 'utf8'), rename)
      count += result.count
      await writeFile(to, result.text)
    } else await cp(from, to)
    written.push({ from: file, to: next })
  }
  const patchResults = []
  for (const patch of await loadPatches(patchDir)) {
    for (const edit of patch.edits) {
      const path = join(target, edit.file)
      let text
      try { text = await readFile(path, 'utf8') } catch { patchResults.push({ patch: patch.name, file: edit.file, state: 'missing file' }); continue }
      const state = editState(text, edit)
      if (state === 'pending') {
        await writeFile(path, text.split(edit.find).join(edit.replace))
        patchResults.push({ patch: patch.name, file: edit.file, state: 'applied now' })
      } else patchResults.push({ patch: patch.name, file: edit.file, state: state === 'applied' ? 'already applied' : 'find not found' })
    }
  }
  const failed = patchResults.some(p => p.state === 'missing file' || p.state === 'find not found')
  return { out: target, files: written.length, renamed: count, moved: written.filter(w => w.from !== w.to), patches: patchResults,
    warnings, homonyms: inv.homonyms, failed,
    advice: '.abapgit.xml with STARTING_FOLDER on the generated folder and FOLDER_LOGIC FULL; the #<namespace>#.nspc.xml file in .gitignore' }
}

export async function check(src, tablePath, { patches: patchDir, folderLogic = 'FULL', ...options } = {}) {
  const errors = [], warnings = []
  const rows = parseTable(await readFile(tablePath, 'utf8'))
  const nsList = [...new Set(rows.filter(r => r.status !== 'KEEP').map(r => NS_OF(r.new.toUpperCase())).filter(Boolean))]
  if (nsList.length !== 1) errors.push(`the table names ${nsList.length ? nsList.join(', ') : 'no'} namespace: one expected`)
  const ns = nsList[0] ?? ''
  const rename = renameMap(rows)
  for (const c of rename.conflicts) errors.push(`table: two new names for ${c}`)
  const news = new Map()
  for (const r of rows) {
    if (r.status === 'KEEP') continue
    if (!r.new.toUpperCase().startsWith(ns)) errors.push(`table: ${r.type} ${r.old} → ${r.new} is outside ${ns}`)
    const key = `${groupOf(r.type)} ${r.new.toUpperCase()}`
    if (news.has(key) && news.get(key) !== r.old.toUpperCase()) errors.push(`table: ${r.new} given to ${news.get(key)} and ${r.old}`)
    news.set(key, r.old.toUpperCase())
  }
  const inv = await inventory(src, { folderLogic, defaultLogic: 'FULL', ...options })
  const known = new Set([...rename.map.keys()])
  const keep = new Set(rows.filter(r => r.status === 'KEEP').map(r => r.old.toUpperCase()))
  for (const o of inv.objects) {
    if (o.length > o.limit) errors.push(`${o.type} ${o.name}: ${o.length} characters, limit ${o.limit} (${o.limitSource})`)
    if (!o.name.startsWith(ns) && !keep.has(o.name)) errors.push(`${o.type} ${o.name} is outside ${ns}${o.files[0] ? ` (${o.files[0]})` : ''}`)
  }
  for (const p of inv.packages) {
    if (!p.name) continue
    if (p.name.length > 30) errors.push(`package ${p.name}: ${p.name.length} characters, limit 30`)
    if (!p.name.startsWith(ns) && !keep.has(p.name)) errors.push(`package ${p.name} (folder ${p.folder}) is outside ${ns}`)
  }
  // names a patch puts back on purpose (a field that keeps its Z name) are not residues in that file
  const patches = await loadPatches(patchDir)
  const kept = new Map()
  for (const patch of patches) for (const edit of patch.edits)
    for (const m of (edit.replace ?? '').matchAll(/[A-Za-z0-9_]+/g)) {
      if (!kept.has(edit.file)) kept.set(edit.file, new Set())
      kept.get(edit.file).add(m[0].toUpperCase())
    }
  const residual = new Map(), foreign = new Map()
  for (const file of await files(inv.root)) {
    for (const part of file.split('/')) for (const piece of part.split('.'))
      if (known.has(decodeName(piece))) residual.set(`${file}: ${decodeName(piece)} in the path`, true)
    if (!TEXT.has(file.split('.').at(-1))) continue
    const text = await readFile(join(inv.root, file), 'utf8')
    const fieldRanges = [...text.matchAll(/<FIELDNAME>[^<]*<\/FIELDNAME>/g)].map(m => [m.index, m.index + m[0].length])
    const lineAt = index => text.slice(0, index).split('\n').length
    for (const m of text.matchAll(/[A-Za-z0-9_]+/g)) {
      const before = text[m.index - 1]
      if (before === '/' || before === '#') continue
      if (fieldRanges.some(([x, y]) => m.index >= x && m.index < y)) continue
      const upper = m[0].toUpperCase()
      if (kept.get(file)?.has(upper)) continue
      if (known.has(upper) || rename.groups.some(g => new RegExp(`^(SAPL|L)${g.old}\\w*$`).test(upper)))
        residual.set(`${file}:${lineAt(m.index)}: ${m[0]}`, true)
      else if (/^[ZY][A-Z0-9]*_[A-Z0-9_]+$/.test(upper) && !keep.has(upper)) foreign.set(upper, `${file}:${lineAt(m.index)}`)
    }
  }
  for (const r of residual.keys()) errors.push(`old name left: ${r}`)
  for (const [name, at] of foreign) warnings.push(`Z/Y name outside the table: ${name} (${at})`)
  for (const patch of patches) {
    for (const edit of patch.edits) {
      let text
      try { text = await readFile(join(inv.root, edit.file), 'utf8') } catch { errors.push(`patch ${patch.name}: ${edit.file} missing`); continue }
      if (editState(text, edit) !== 'applied') errors.push(`patch ${patch.name}: not applied in ${edit.file}`)
    }
  }
  return { src: inv.root, namespace: ns, objects: inv.objects.length, packages: inv.packages.length, errors, warnings,
    failed: errors.length > 0 }
}

// ---- command line

function parse(argv) {
  const options = { command: argv[0] }
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--json') options.json = true
    else if (a.startsWith('--')) options[a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = argv[++i]
  }
  return options
}

const USAGE = `node namespace-move.mjs inventory --src <dir> [--root-package <name>] [--folder-logic PREFIX|MIXED|FULL] [--json]
node namespace-move.mjs table --src <dir> --namespace /NS/ [--out names.tsv] [--root-package <name>]
node namespace-move.mjs generate --src <dir> --table names.tsv --out src-new [--patches patches/] [--root-package <name>] [--json]
node namespace-move.mjs check --src src-new --table names.tsv [--patches patches/] [--json]`

export async function main(argv = process.argv.slice(2), { log = console.log } = {}) {
  const o = parse(argv)
  const common = { folderLogic: o.folderLogic, rootPackage: o.rootPackage }
  if (!o.src || !['inventory', 'table', 'generate', 'check'].includes(o.command)) { log(USAGE); return 2 }
  const src = resolve(o.src)
  try { await stat(src) } catch { log(`${o.src}: not found`); return 2 }
  if (o.command === 'inventory') {
    const inv = await inventory(src, common)
    if (o.json) { log(JSON.stringify(inv, null, 2)); return 0 }
    const lines = [`# Inventario ${inv.root}`, '', `Folder logic ${inv.logic}${inv.rootPackage ? `, pacchetto radice ${inv.rootPackage}` : ''}.`, '',
      '| Tipo | Nome | Lunghezza | Limite | Pacchetto |', '|---|---|---|---|---|',
      ...inv.objects.map(x => `| ${x.type}${x.structure ? ' (struttura)' : ''} | ${x.name} | ${x.length} | ${x.limit} (${x.limitSource}) | ${x.package ?? '?'} |`),
      '', `Pacchetti: ${inv.packages.map(p => `${p.folder || '(radice)'} = ${p.name ?? '?'}`).join(', ') || 'nessuno'}`]
    if (inv.homonyms.length) lines.push('', 'Nomi di oggetti usati anche come nomi di campo (i FIELDNAME delle tabelle non si rinominano, il codice sì):',
      ...inv.homonyms.map(h => `- ${h.type} ${h.name}: campo di ${h.tables.join(', ')}`))
    log(lines.join('\n'))
    return 0
  }
  if (o.command === 'table') {
    if (!o.namespace) { log(USAGE); return 2 }
    const rows = proposeTable(await inventory(src, common), o.namespace)
    const text = formatTable(rows)
    if (o.out) await writeFile(resolve(o.out), text)
    log(o.out ? `${rows.length} righe in ${o.out}; da rivedere: ${rows.filter(r => r.status === 'SHORTENED' || r.status === 'COLLISION').length}` : text)
    return 0
  }
  if (o.command === 'generate') {
    if (!o.table || !o.out) { log(USAGE); return 2 }
    const result = await generate(src, resolve(o.table), o.out, { ...common, patches: o.patches && resolve(o.patches) })
    if (o.json) log(JSON.stringify(result, null, 2))
    else log([`# Generato ${result.out}`, '', `${result.files} file, ${result.moved.length} rinominati, ${result.renamed} nomi sostituiti nei sorgenti.`,
      ...result.patches.map(p => `- patch ${p.patch} su ${p.file}: ${p.state}`), ...result.warnings.map(w => `- attenzione: ${w}`),
      ...result.homonyms.map(h => `- omonimo: ${h.type} ${h.name} è anche un campo di ${h.tables.join(', ')}`), '', `Poi: ${result.advice}.`].join('\n'))
    return result.failed ? 1 : 0
  }
  if (!o.table) { log(USAGE); return 2 }
  const result = await check(src, resolve(o.table), { patches: o.patches && resolve(o.patches), folderLogic: o.folderLogic ?? 'FULL',
    rootPackage: o.rootPackage })
  if (o.json) log(JSON.stringify(result, null, 2))
  else log([`# Controllo ${result.src} (${result.namespace})`, '', `${result.objects} oggetti, ${result.packages} pacchetti.`, '',
    `## Errori (${result.errors.length})`, ...result.errors.map(e => `- ${e}`), '', `## Da guardare (${result.warnings.length})`,
    ...result.warnings.map(w => `- ${w}`)].join('\n'))
  return result.failed ? 1 : 0
}

// Node runs the real path of the entry script: compare with it, the copy in .claude/skills may be a link. Imported by
// another program, process.argv[1] may name no file: then this script is not the entry point.
const invoked = (() => {
  try {
    return Boolean(process.argv[1]) && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
  } catch {
    return false
  }
})()
if (invoked)
  main().then(code => { process.exitCode = code }, error => { console.error(error.message); process.exitCode = 2 })
