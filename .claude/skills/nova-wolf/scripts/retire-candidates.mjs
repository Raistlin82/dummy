#!/usr/bin/env node
// ---------------------------------------------------------------------------
// The candidates for retirement of a program from its register (card CC_RETIRE_CANDIDATES, CERTO; the 12 steps of the
// programs, PO, round 11): the objects whose usage is UNUSED or LIKELY_UNUSED (sap-unused-code, in the register) and those
// the dossier marks REMOVE; an INDETERMINATE usage is never a candidate. Only a proposal: the file is the one the card
// registers with nova-config.mjs objects <PROGRAM> --file <file> --status RETIRE_CANDIDATE, which the agent runs after it
// wrote the evidence of each one in docs/program/retirement.md. Reads the register only (lib/program-data.mjs), writes one file.
//
//   node <skill>/scripts/retire-candidates.mjs [--root <folder>] [--register <register.json>] [--out docs/program/retire-candidates.json]
//
// Exit 0 when written (also with no candidate), 1 without a register or with no usage recorded in it, 2 on an error.
// ---------------------------------------------------------------------------
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { pathToFileURL } from 'node:url'
import { loadRegister } from './lib/program-data.mjs'

export const CANDIDATES_FILE = 'docs/program/retire-candidates.json'
export const USAGE = 'node retire-candidates.mjs [--root <folder>] [--register <register.json>] [--out docs/program/retire-candidates.json]'
const UNUSED = new Set(['UNUSED', 'LIKELY_UNUSED'])
// the states of an object already on its way out, or already adapted: never proposed again (independent verification, point 7)
const DONE_STATES = new Set(['RETIRED', 'QUARANTINE', 'RETIRE_APPROVED', 'RETIRE_CANDIDATE', 'ADAPTED'])

/** The candidates of a register (pure): [{ type, name, note }], with why each one is a candidate. */
export function retireCandidates(objects) {
  return objects.filter(o => !o.main && !DONE_STATES.has(o.status) && o.usage !== 'INDETERMINATE' && (UNUSED.has(o.usage) || o.dossier === 'REMOVE'))
    .map(o => ({ type: o.type, name: o.name, note: [UNUSED.has(o.usage) ? `usage ${o.usage}` : null, o.dossier === 'REMOVE' ? 'dossier REMOVE' : null]
      .filter(Boolean).join(', ') + (o.package ? ` (${o.package})` : '') }))
}

export function main(argv, { log = console.log } = {}) {
  const { values } = parseArgs({ args: argv, options: { root: { type: 'string' }, register: { type: 'string' }, out: { type: 'string' }, help: { type: 'boolean' } } })
  if (values.help) { log(USAGE); return 0 }
  const root = resolve(values.root ?? '.')
  const register = loadRegister(root, values.register)
  if (!register) { log('no register: export it with node <skill>/scripts/nova-config.mjs objects <PROGRAM> --export docs/program/register.json'); return 1 }
  // a register exported before the usage was recorded (CC_USAGE) gives no candidate and says nothing: not an answer
  if (!register.objects.some(o => !o.main && o.usage)) {
    log(`${register.file}: no object has its usage recorded: export the register again after the usage (CC_USAGE) with node <skill>/scripts/nova-config.mjs objects <PROGRAM> --export docs/program/register.json`)
    log('problems: 1')
    return 1
  }
  const candidates = retireCandidates(register.objects)
  const out = resolve(root, values.out ?? CANDIDATES_FILE)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, `${JSON.stringify(candidates, null, 2)}\n`)
  log(`${candidates.length} candidates for retirement of ${register.objects.length} objects of ${register.file}, in ${values.out ?? CANDIDATES_FILE}`)
  return 0
}

// the real path of the entry script: the copy in .claude/skills may be a link (as program-docs.mjs)
const entry = (() => { try { return Boolean(process.argv[1]) && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href } catch { return false } })()
if (entry) {
  try { process.exit(main(process.argv.slice(2))) } catch (error) { console.error(error.message); process.exit(2) }
}
