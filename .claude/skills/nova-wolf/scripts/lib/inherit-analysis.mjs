// The analysis a receiver inherits (PO 5/12/2026, «Esito dell'analisi»): a program, a wave, a development of its own, a
// draft on SAP BTP or a decommissioning that received units of a Clean Core analysis takes, at its first step, the files
// of those units from the repository of the analysis at the commit it was sent with, into docs/analysis/<analysis>/: the
// dossier and the card of each unit, its diagrams, the ATC solutions of its groups, the AS-IS and architecture.json. The
// agent of the receiver works on that material without doing it again. A repository that cannot be read is said, and
// nothing is written for it: nothing is invented.
import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'

export const INHERITED = 'docs/analysis'
const COMMON = ['docs/program/as-is.md', 'docs/program/architecture.json', 'docs/program/areas.json']
const SOLUTIONS = 'docs/program/atc-solutions.json'

// the files of an analysis a receiver may take: only under docs/program/ of its repository (independent review of round 10, B1)
const PROGRAM = 'docs/program/'
/**
 * Whether a path of the configurator may be taken from the repository of an analysis (pure): a plain relative path under
 * docs/program/, never absolute, never with . or .., an empty segment, a backslash or NUL (B1 of the review of round 10).
 */
export const inheritablePath = path => typeof path === 'string' && path.startsWith(PROGRAM) && !/[\\\u0000]/.test(path) &&
  path.split('/').every(part => part && part !== '.' && part !== '..')
/** The commit the units were sent with: 40 hexadecimal characters, never a branch that moves (B4). */
export const COMMIT = /^[0-9a-f]{40}$/
/** A repository of GitHub as owner/name, to compare two ways of writing it (pure): null when it is not one. */
export const repositoryKey = url => {
  const m = /^https:\/\/(?:[^@/]+@)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/i.exec(String(url ?? '').trim())
  return m ? `${m[1]}/${m[2]}`.toLowerCase() : null
}
/**
 * The folder of the analysis in its repository (development.folder), as a prefix of its paths (pure): '' at the root,
 * 'a/b/' for a plain relative path, null when it is not one (independent review of round 10, S-K).
 */
export function analysisPrefix(entry) {
  const folder = entry?.folder
  if (folder === undefined || folder === null || folder === '') return ''
  if (typeof folder !== 'string' || /[\\\u0000]/.test(folder)) return null
  const parts = folder.replace(/\/$/, '').split('/')
  return parts.every(part => part && part !== '.' && part !== '..') ? `${parts.join('/')}/` : null
}
/**
 * Why an analysis is not inherited before any file is read (pure), or null: no repository, no commit fixed, or a repository
 * other than the one registered of the analysis when the configurator gives it (B3: the one the session declared is never
 * trusted alone).
 */
export function entryRefusal(entry) {
  if (!entry?.repository) return 'the repository of the analysis is not recorded'
  if (!COMMIT.test(String(entry.commit ?? ''))) return 'the commit of the analysis is not recorded: nothing inherited (never a branch that moves)'
  if (entry.registeredRepository && repositoryKey(entry.registeredRepository) !== repositoryKey(entry.repository))
    return `${entry.repository} is not the repository registered of the analysis (${entry.registeredRepository}): nothing inherited`
  if (analysisPrefix(entry) === null) return `${String(entry.folder).slice(0, 120)} is not a plain folder of the analysis in its repository: nothing inherited`
  return null
}

const said = v => typeof v === 'string' && v.trim() !== ''
/**
 * The state of the plan of a unit from its card at the commit of the analysis (pure; PO 10/12/2026: the program starts from
 * the plan of the analysis, read in its repository, never from the copy of the configurator): COMPLETE (the technical
 * solution, the target A or B, every step with its title and its place in the code), INCOMPLETE (with what is missing),
 * NO_PLAN (the card says why the evidence gives none), RETIRE, or NONE (no card). { state, why, target, steps }.
 */
export function planState(card) {
  if (!card || typeof card !== 'object') return { state: 'NONE', why: 'the card of the unit is not in the analysis at its commit' }
  if (card.recommendation?.kind === 'RETIRE') return { state: 'RETIRE', why: 'to retire: the decommissioning program verifies it' }
  if (said(card.noPlan)) return { state: 'NO_PLAN', why: card.noPlan.trim().slice(0, 500) }
  const s = card.solution && typeof card.solution === 'object' ? card.solution : null
  const p = card.implementation && typeof card.implementation === 'object' ? card.implementation : null
  const steps = Array.isArray(p?.steps) ? p.steps : []
  const missing = []
  if (!s || !['uses', 'replacements', 'technique'].some(k => (Array.isArray(s[k]) ? s[k].length > 0 : said(s[k])))) missing.push('the technical solution')
  if (!['A', 'B'].includes(String(p?.target ?? '').toUpperCase())) missing.push('the target level A or B')
  if (!steps.length) missing.push('the steps')
  else if (steps.some(x => !x || typeof x !== 'object' || !said(x.title) || !Array.isArray(x.places) || !x.places.length)) missing.push('a step with its title and its place in the code')
  if (missing.length) return { state: 'INCOMPLETE', why: `missing ${missing.join(', ')}` }
  return { state: 'COMPLETE', why: null, target: String(p.target).toUpperCase(), steps: steps.length }
}

/** The folder of an analysis in the receiver (pure): its title as a name, with the start of its ID. */
export function folderOf(entry) {
  const slug = String(entry.title ?? 'analisi').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '').slice(0, 50) || 'analisi'
  return `${INHERITED}/${slug}-${String(entry.analysis ?? '').slice(0, 8)}`.replace(/-$/, '')
}

const contains = (text, part) => !part || String(text ?? '').toLowerCase().includes(String(part).toLowerCase())

/** The ATC solutions of the groups of the findings of the units (pure): the groups whose match covers one of them. */
export function solutionsFor(solutions, units) {
  const findings = units.flatMap(u => u.atcFindings ?? [])
  const groups = (solutions?.groups ?? []).filter(g => findings.some(f => contains(f.check, g.match?.check) && contains(f.message, g.match?.message)))
  return { ...solutions, groups }
}

/**
 * A checkout of `repository` at `commit` in a folder of its own: { dir } or { error }. Only a repository of GitHub over https
 * (never an option of git, a local folder or file://), cloned without a branch and checked out at the commit (review of
 * round 10, B1, B4 and S7).
 */
export function checkout({ repository, commit }, { env = process.env } = {}) {
  if (!repositoryKey(repository)) return { error: `${String(repository).slice(0, 200)} is not a repository of GitHub over https` }
  if (!COMMIT.test(String(commit ?? ''))) return { error: 'the commit of the analysis is not recorded: nothing inherited (never a branch that moves)' }
  const dir = mkdtempSync(join(tmpdir(), 'nova-inherit-'))
  const quiet = { ...env, GIT_TERMINAL_PROMPT: '0' }
  const git = args => spawnSync('git', ['-c', 'protocol.file.allow=never', ...args], { cwd: dir, env: quiet, encoding: 'utf8', timeout: 300000 })
  const cloned = spawnSync('git', ['-c', 'protocol.file.allow=never', 'clone', '--quiet', '--no-checkout', '--', repository, dir],
    { env: quiet, encoding: 'utf8', timeout: 300000 })
  if (cloned.status !== 0) { rmSync(dir, { recursive: true, force: true }); return { error: (cloned.stderr || 'git clone failed').trim().split('\n').pop() } }
  const at = git(['checkout', '--quiet', commit])
  if (at.status !== 0) { rmSync(dir, { recursive: true, force: true }); return { error: `commit ${commit} not found: ${(at.stderr || '').trim().split('\n').pop()}` } }
  return { dir }
}

/**
 * Takes the files of the inherited analyses into `root`: `analyses` as the configurator gives them (inheritedAnalyses),
 * `open(entry)` a checkout ({ dir } or { error }). Returns [{ analysis, folder, files, missing, error }].
 */
export function inheritAnalyses({ root, analyses, open = checkout }) {
  const out = []
  const used = new Set()
  for (const entry of analyses) {
    // the units of one analysis sent at two commits are two entries (independent review of the g13 analysis, S1): each in a
    // folder of its own with its inherited.json, never one written over the other
    const named = folderOf(entry)
    let folder = used.has(named) ? `${named}-${String(entry.commit ?? '').replace(/[^0-9a-f]/gi, '').slice(0, 7) || 'senza-commit'}` : named
    for (let n = 2; used.has(folder); n++) folder = `${named}-${n}`
    used.add(folder)
    const refused0 = entryRefusal(entry)
    // the units of an analysis not read go to a person with the reason (PO 10/12/2026), never the copy of the configurator
    const unitNames = (entry.units ?? []).map(u => u.unit)
    if (refused0) { out.push({ analysis: entry.analysis, folder, files: [], missing: [], refused: [], error: refused0, units: unitNames }); continue }
    const repo = open(entry)
    if (repo.error) { out.push({ analysis: entry.analysis, folder, files: [], missing: [], refused: [], error: repo.error, units: unitNames }); continue }
    const files = [], missing = [], refused = []
    // the files are taken from docs/program/ of the copy only, after every link resolved (independent review of round 10, S-A:
    // a link in a folder of docs/program/ toward the root of the repository passed the check against the root)
    // under the folder of the analysis in its repository (S-K): docs/program/ of the analysis, never of the root
    const top = resolve(repo.dir, analysisPrefix(entry))
    const programDir = resolve(top, PROGRAM)
    const root0 = realpathSync(repo.dir)
    const real = existsSync(programDir) ? realpathSync(programDir) : null
    // docs/program/ itself a link outside the copy of the analysis: nothing taken
    const base = real && real.startsWith(root0 + sep) ? real : null
    const target = resolve(root, folder)
    // the file of the analysis behind a path (B1): a plain path under docs/program/, a regular file, really inside the copy
    // of the analysis (no symbolic link, at any level); null when it is not there, false when it is refused
    const source = path => {
      if (!inheritablePath(path)) return false
      const from = resolve(top, path)
      if (!existsSync(from)) return null
      const stat = lstatSync(from)
      if (stat.isSymbolicLink() || !stat.isFile()) return false
      return base && realpathSync(from).startsWith(base + sep) ? from : false
    }
    const take = (path, write = null) => {
      const from = source(path)
      if (from === false) { refused.push(String(path).slice(0, 200)); return }
      if (from === null) { missing.push(path); return }
      const to = resolve(target, path.slice(PROGRAM.length))
      if (!to.startsWith(target + sep)) { refused.push(path); return }
      mkdirSync(dirname(to), { recursive: true })
      if (write) writeFileSync(to, write(readFileSync(from, 'utf8'))); else copyFileSync(from, to)
      files.push(`${folder}/${path.slice(PROGRAM.length)}`)
    }
    try {
      for (const unit of entry.units ?? []) {
        for (const path of [unit.dossier, unit.card, ...(unit.diagrams ?? [])].filter(Boolean)) take(path)
        // the editable diagram beside its image
        for (const path of (unit.diagrams ?? []).filter(p => typeof p === 'string' && p.endsWith('.png'))) if (source(path.replace(/\.png$/, '.drawio'))) take(path.replace(/\.png$/, '.drawio'))
      }
      for (const path of COMMON) if (source(path)) take(path)
      // a file of the solutions that is not JSON is said for this analysis, never a stop for the others (review of round 10, S6)
      if (source(SOLUTIONS)) {
        try { take(SOLUTIONS, text => JSON.stringify(solutionsFor(JSON.parse(text), entry.units ?? []), null, 2) + '\n') } catch { refused.push(`${SOLUTIONS} (not JSON)`) }
      }
      mkdirSync(target, { recursive: true })
      // the state of the plan of each unit, from its card as the repository has it at the commit (PO 10/12/2026)
      const planOf = unit => {
        const from = unit.card ? source(unit.card) : null
        if (!from) return planState(null)
        try { return planState(JSON.parse(readFileSync(from, 'utf8'))) } catch { return { state: 'INCOMPLETE', why: 'the card is not JSON' } }
      }
      writeFileSync(resolve(target, 'inherited.json'), JSON.stringify({ analysis: entry.analysis, title: entry.title, date: entry.date,
        repository: entry.repository, folder: analysisPrefix(entry).replace(/\/$/, '') || undefined, branch: entry.branch, commit: entry.commit, units: (entry.units ?? []).map(u => ({ unit: u.unit, title: u.title,
          treatment: u.treatment, mode: u.mode ?? null, option: u.option, objects: u.objects,
          card: u.card ? `${folder}/${u.card.slice(PROGRAM.length)}` : null, plan: planOf(u) })), files, missing, refused }, null, 2) + '\n')
      out.push({ analysis: entry.analysis, folder, files, missing, refused, error: null, units: unitNames })
    } finally {
      if (repo.dir && open === checkout) rmSync(repo.dir, { recursive: true, force: true })
    }
  }
  return out
}
