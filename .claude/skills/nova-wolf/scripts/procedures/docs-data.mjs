#!/usr/bin/env node
// ---------------------------------------------------------------------------
// The procedure DOCS_DATA of Nova WOLF, in the environment of the agent (plan of the deterministic procedures of
// 6/12/2026; the cards of the programs CC_CLIENT_REPORT, DM_PROGRAM_CLOSE, CC_PROGRAM_CLOSE and CC_ASSESSMENT_DIAGRAMS,
// marked CERTO). The fixed parts of the documents of a program come from the data, written by the scripts of the skill
// that already do it (program-docs.mjs, cc-diagrams.py), then checked with their own --check: exit 0 with no problem, 1
// with one line per problem and «problems: N», 2 on an error (their headers). Only scripts of this skill, with node or
// python3, never a shell. The parts between the author markers, the brand and the commit stay the agent's. Files of the
// folder only: no two times (rule 8.2). The contract of the plan (section 3) goes to docs/procedures/<STEP>.json.
//
//   node <skill>/scripts/procedures/docs-data.mjs --step <STEP> [--root <folder>]
//
// Exit 0 when every part of the step was done and passed its check, 1 otherwise, 64 for a wrong command line.
// ---------------------------------------------------------------------------
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SCRIPTS = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const docs = (...args) => ({ program: process.execPath, script: 'program-docs.mjs', args })

/** An input of a step: the file, how it is made, and the file it must not be older than (the export after its data). */
const need = (file, by, notOlderThan = null) => ({ file, by, notOlderThan })

/**
 * The parts of each step, in order: `needs` the inputs that must be there first (else nothing runs), `run` the scripts of
 * the skill, `agent` what the card leaves to the agent; `checkOnly` a step that controls what an earlier step wrote and
 * never writes it again (independent verification of 7/12/2026, point 1). A part whose script exits 1 has problems for
 * the agent; one that exits otherwise did not run.
 */
export const DOCS_STEPS = Object.freeze({
  CC_CLIENT_REPORT: { needs: [need('docs/program/potential.json', 'the report step of the analysis writes it'),
    need('docs/program/potential-recorded.json', 'export what the configurator recorded with node <skill>/scripts/nova-config.mjs potential <ANALYSIS> --export docs/program/potential-recorded.json',
      'docs/program/potential.json')],
  run: [docs('client'), docs('client', '--check')],
  agent: ['the author parts (summary, method, roadmap, risks, closing), the brand, the commit and push before outcome'] },
  DM_PROGRAM_CLOSE: { needs: [
    need('docs/program/retrofit-program.json', 'export the change requests of the program with node <skill>/scripts/nova-config.mjs dm-requests <PROGRAM> --export docs/program/retrofit-program.json'),
    need('docs/program/volumes.json', 'export the volumes with node <skill>/scripts/nova-config.mjs volumes <PROGRAM> --export docs/program/volumes.json')],
  run: [docs('final'), docs('final', '--check')], agent: ['the parts of the report between the author markers'] },
  // the gate of the close: the report and the TO-BE diagrams of CC_FINAL_REPORT checked as they are; a problem sends back
  // to that step, never written again here
  CC_PROGRAM_CLOSE: { checkOnly: true,
    needs: [need('docs/program/register-final.json', 'CC_FINAL_REPORT exports it (node <skill>/scripts/nova-config.mjs objects <PROGRAM> --export docs/program/register-final.json)')],
    run: [docs('final', '--check'), { program: process.execPath, script: 'program-diagrams.mjs', args: ['to-be', '--now', 'docs/program/register-final.json', '--check'] }],
    agent: ['the ATC with the readiness variant, the parts of the report and the deviations; a problem of the checks goes back to CC_FINAL_REPORT'] },
  // the AS-IS diagrams of a program from its data (card CC_ARCH_DIAGRAMS, CERTO; PO, round 11): program-diagrams.mjs as-is,
  // then its --check; the exports of the register and of the volumes come first
  CC_ARCH_DIAGRAMS: { needs: [
    need('docs/program/register.json', 'export the register with node <skill>/scripts/nova-config.mjs objects <PROGRAM> --export docs/program/register.json'),
    need('docs/program/volumes.json', 'export the volumes with node <skill>/scripts/nova-config.mjs volumes <PROGRAM> --export docs/program/volumes.json'),
    need('docs/program/system-info.md', 'CC_SYSTEM_READY writes it, with the table of the systems')],
  run: [{ program: process.execPath, script: 'program-diagrams.mjs', args: ['as-is'] }, { program: process.execPath, script: 'program-diagrams.mjs', args: ['as-is', '--check'] }],
  agent: ['docs/program/architecture.md with the images and the legend of the levels, target-architecture.drawio where the card asks for it, and a look at the PNG'] },
  // the candidates for retirement from the register (card CC_RETIRE_CANDIDATES, CERTO; PO, round 11): a proposal only
  CC_RETIRE_CANDIDATES: { needs: [need('docs/program/register.json', 'export the register with node <skill>/scripts/nova-config.mjs objects <PROGRAM> --export docs/program/register.json')],
  run: [{ program: process.execPath, script: 'retire-candidates.mjs', args: [] }],
  agent: ['the evidence of each candidate in docs/program/retirement.md (period observed, last use, where-used, RFC calls and jobs, what is missing to be sure), ' +
    'then its registration (nova-config.mjs objects <PROGRAM> --file docs/program/retire-candidates.json --status RETIRE_CANDIDATE) and, without a decommissioning, the question in «Da decidere»'] },
  // then its --check: the run exits 0 without the PNG when draw.io is missing, the check says each PNG missing (verification
  // of 6/12/2026, point 8)
  CC_ASSESSMENT_DIAGRAMS: { needs: [need('docs/program/client-report.json', 'CC_CLIENT_REPORT writes it (program-docs.mjs client)'),
    need('docs/program/architecture.json', 'compose it from the cards (the model of the diagrams)')],
  run: [{ program: 'python3', script: 'cc-diagrams.py', args: [] }, { program: 'python3', script: 'cc-diagrams.py', args: ['--check'] }],
  agent: ['docs/program/architecture.json composed from the cards, and a look at the PNG'] }
})

/** The inputs of a step not there, or older than the file they come after (pure but for the reading of the folder). */
export function inputsMissing(plan, root) {
  const at = file => join(root, ...file.split('/'))
  const problems = []
  for (const n of plan.needs ?? []) {
    if (!existsSync(at(n.file))) { problems.push(`${n.file} is missing: ${n.by}, then run this procedure again`); continue }
    if (n.notOlderThan && existsSync(at(n.notOlderThan)) && statSync(at(n.file)).mtimeMs < statSync(at(n.notOlderThan)).mtimeMs)
      problems.push(`${n.file} is older than ${n.notOlderThan}: ${n.by} again, then run this procedure again`)
  }
  return problems
}

const tail = (text, n = 2000) => { const s = String(text ?? ''); return s.length > n ? `…${s.slice(-n)}` : s }

/** The procedure for a step in `root` (pure but for the scripts it runs and the file it writes): the contract. */
export function docsData(step, root, { spawn = spawnSync, scripts = SCRIPTS } = {}) {
  const plan = DOCS_STEPS[step]
  const contract = { procedure: 'DOCS_DATA', step, coverage: 'NONE', done: [], notDone: [], evidence: '', files: [], plan: null, applied: false, costUsd: 0 }
  const outputs = {}
  if (!plan) contract.notDone.push(`DOCS_DATA has no certain part for step ${step}: the step is yours`)
  else if ((contract.waitingFor = inputsMissing(plan, root)).length) contract.notDone.push(...contract.waitingFor)
  else {
    delete contract.waitingFor
    for (const part of plan.run) {
      const line = `${part.script} ${part.args.join(' ')}`.trim()
      const ran = spawn(part.program, [join(scripts, part.script), ...part.args, '--root', root], { cwd: root, encoding: 'utf8', timeout: 20 * 60000, maxBuffer: 64 * 1024 * 1024 })
      const output = tail(`${ran.stdout ?? ''}${ran.stderr ?? ''}`)
      if (output) outputs[line] = output
      if (ran.error) { contract.notDone.push(`${line}: ${ran.error.code === 'ENOENT' ? `${part.program} not installed in this environment` : String(ran.error.message).slice(0, 200)}`); break }
      if (ran.status === 0) { contract.done.push(`${line}: exit 0`); continue }
      // the problems of a --check, said in its last line «problems: N»
      const problems = /problems: (\d+)\s*$/.exec(String(ran.stdout ?? '').trim())?.[1]
      contract.notDone.push(ran.status === 1 ? `${line}: ${problems ? `${problems} problems` : 'problems'} to fix (in docs/procedures/${step}.json)` : `${line}: exit ${ran.status ?? 'none'}, did not run`)
      if (ran.status !== 1) break
    }
    contract.notDone.push(...plan.agent)
  }
  contract.coverage = !contract.done.length ? 'NONE' : contract.notDone.length ? 'PARTIAL' : 'FULL'
  contract.evidence = (contract.done.length ? contract.done : contract.notDone).join('; ').slice(0, 600)
  const file = `docs/procedures/${step}.json`
  mkdirSync(join(root, 'docs', 'procedures'), { recursive: true })
  contract.files = [file]
  writeFileSync(join(root, ...file.split('/')), `${JSON.stringify({ ...contract, outputs }, null, 2)}\n`)
  return contract
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const option = name => { const at = args.indexOf(name); return at >= 0 ? args[at + 1] : undefined }
  const step = option('--step')
  if (!step || !/^[A-Z][A-Z0-9_]*$/.test(step)) {
    process.stderr.write('usage: node docs-data.mjs --step <STEP> [--root <folder>]\n')
    process.exit(64)
  }
  const contract = docsData(step, resolve(option('--root') ?? '.'))
  process.stdout.write(`${JSON.stringify(contract)}\n`)
  process.exit(contract.coverage === 'FULL' ? 0 : 1)
}
