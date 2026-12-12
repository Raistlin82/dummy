#!/usr/bin/env node
// ---------------------------------------------------------------------------
// The procedure CODE_CHECK of Nova WOLF, in the environment of the agent (plan of the deterministic procedures of
// 6/12/2026, rule 4: build, test and lint run code of the customer, so never in the process of Nova). Only the checks the
// cards mark CERTO (docs/audit/2026-12-06-schede-procedure-c13-c20.tsv): the lint of the project with the binaries its
// lockfile installed (eslint, ui5lint, cds lint, abaplint) and the build of the MTA with mbt. Only programs the policy of
// the runs already allows (npm exec --no of NPM_EXEC_BINS, mbt), never a shell. Each check says what it ran and its exit
// code; a program not installed, a check that fails and the parts a card leaves to the agent are «not done», never
// guessed. The contract of the plan (section 3) goes to docs/procedures/<STEP>.json and to the output.
//
//   node <skill>/scripts/procedures/code-check.mjs --step <STEP> [--root <folder>]
//
// Exit 0 when every check of the step was done and passed, 1 otherwise, 64 for a wrong command line.
// ---------------------------------------------------------------------------
import { spawnSync } from 'node:child_process'
import { existsSync, statSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const MBT_BUILD = { program: 'mbt', args: ['build', '-t', 'gen', '--mtar', 'mta.tar'], needs: 'mta.yaml' }

/**
 * The checks of each step (the cards LINT, ABAP_LINT, CF_BUILD and HANA_MTA_BUILD): `checks` run in order, `files` must be
 * there after them, `mtaext` asks at least one .mtaext of an environment, `agent` is what the card leaves to the agent.
 */
export const CODE_CHECKS = Object.freeze({
  LINT: { checks: [{ bin: 'eslint', args: ['.'] }, { bin: 'ui5lint', args: [] }, { bin: 'cds', args: ['lint'] }] },
  ABAP_LINT: { checks: [{ bin: 'abaplint', args: [] }],
    agent: ['SAPLint lint and SAPDiagnose syntax in SAP, through Nova ARC-1: yours'] },
  CF_BUILD: { checks: [MBT_BUILD], files: ['gen/mta.tar'], fresh: ['gen/mta.tar'], mtaext: true },
  HANA_MTA_BUILD: { checks: [MBT_BUILD], files: ['gen/mta.tar', 'db/undeploy.json'], fresh: ['gen/mta.tar'],
    agent: ['the db module of mta.yaml (type hdb, no-route): yours'] }
})

const tail = (text, n = 2000) => { const s = String(text ?? ''); return s.length > n ? `…${s.slice(-n)}` : s }

/** Runs one check in `root` without a shell: { done, line, output }. */
function runCheck(check, root, spawn) {
  if (check.bin) {
    // a binary of the lockfile only (npm exec --no never downloads): not installed is not done
    if (!existsSync(join(root, 'node_modules', '.bin', check.bin))) return { done: false, line: `${check.bin}: not installed in node_modules (npm ci first)` }
    const args = ['exec', '--no', '--', check.bin, ...check.args]
    const ran = spawn('npm', args, { cwd: root, encoding: 'utf8', timeout: 15 * 60000, maxBuffer: 64 * 1024 * 1024 })
    return outcomeOf(`npm ${args.join(' ')}`, ran)
  }
  if (check.needs && !existsSync(join(root, check.needs))) return { done: false, line: `${check.program}: no ${check.needs} in the folder` }
  const ran = spawn(check.program, check.args, { cwd: root, encoding: 'utf8', timeout: 30 * 60000, maxBuffer: 64 * 1024 * 1024 })
  return outcomeOf(`${check.program} ${check.args.join(' ')}`, ran)
}

function outcomeOf(command, ran) {
  if (ran.error?.code === 'ENOENT') return { done: false, line: `${command.split(' ')[0]}: not installed in this environment` }
  if (ran.error) return { done: false, line: `${command}: ${String(ran.error.message).slice(0, 200)}` }
  const output = tail(`${ran.stdout ?? ''}${ran.stderr ?? ''}`)
  return ran.status === 0 ? { done: true, line: `${command}: exit 0`, output } : { done: false, line: `${command}: exit ${ran.status ?? 'none'}, to fix`, output }
}

/** The procedure for a step in `root` (pure but for the programs it runs and the file it writes): the contract. */
export function codeCheck(step, root, { spawn = spawnSync } = {}) {
  const plan = CODE_CHECKS[step]
  const contract = { procedure: 'CODE_CHECK', step, coverage: 'NONE', done: [], notDone: [], evidence: '', files: [], plan: null, applied: false, costUsd: 0 }
  const outputs = {}
  if (!plan) contract.notDone.push(`CODE_CHECK has no certain check for step ${step}: the step is yours`)
  else {
    // a file the build makes counts only when made by this run of the procedure, never one left by a build before
    // (verification of 6/12/2026, point 15)
    const started = Date.now() - 2000
    for (const check of plan.checks) {
      const ran = runCheck(check, root, spawn)
      ;(ran.done ? contract.done : contract.notDone).push(ran.line)
      if (ran.output) outputs[ran.line.split(':')[0]] = ran.output
    }
    for (const file of plan.files ?? []) {
      const at = existsSync(join(root, file)) ? statSync(join(root, file)).mtimeMs : null
      const stale = at !== null && (plan.fresh ?? []).includes(file) && at < started
      ;(at !== null && !stale ? contract.done : contract.notDone).push(`${file}: ${at === null ? 'missing' : stale ? 'left by a build before, not made now' : 'there'}`)
    }
    if (plan.mtaext) {
      const ext = readdirSync(root).filter(name => name.endsWith('.mtaext'))
      ;(ext.length ? contract.done : contract.notDone).push(ext.length ? `.mtaext: ${ext.join(', ')}` : '.mtaext: none for an environment')
    }
    contract.notDone.push(...(plan.agent ?? []))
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
    process.stderr.write('usage: node code-check.mjs --step <STEP> [--root <folder>]\n')
    process.exit(64)
  }
  const contract = codeCheck(step, resolve(option('--root') ?? '.'))
  process.stdout.write(`${JSON.stringify(contract)}\n`)
  process.exit(contract.coverage === 'FULL' ? 0 : 1)
}
