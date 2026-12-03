#!/usr/bin/env node
/**
 * The waves of a custom code program, proposed from its register of the objects (docs/10, section 7.3): the step
 * CC_WAVE_PLAN runs it, the developer reviews and changes the proposal, then nova-config.mjs waves creates the waves.
 *
 *   node wave-plan.mjs --objects <register.json> [--scopes <folder>] [--uses <uses.json>] [--max <objects per wave>]
 *                      [--focus <scope>] [--phase PRE_UPGRADE|POST_UPGRADE] [--assessment <upgrade-before.json>]
 *                      [--with-unanalyzed] [--graph <graph.json>] --output <waves.json> [--markdown <waves.md>]
 *
 * --objects: the register as nova-config.mjs objects <program> --export writes it ([{type, name, package, status, wave,
 *   findings}]). The waves take the objects to adapt (TO_ADAPT) in no wave; --with-unanalyzed also those not yet
 *   analyzed (TO_ANALYZE).
 * --uses: who uses whom, from the where-used of Nova ARC-1: [{"from": "CLAS ZCL_A", "to": "CLAS ZCL_B"}], ZCL_A uses ZCL_B.
 * --max: the most objects of a wave (default 150).
 * --graph: the graph of the program as nova-config.mjs graph <program> --export writes it (G5 of docs/wolf/29):
 *   {"objects": [{type, name, priority}], "clusters": [{"objects": ["TYPE NAME"], "parts": [...]}]}. The objects of a
 *   cluster a person confirmed change together: their packages go in one wave when they fit, and in waves of single
 *   objects they stay in the same wave. The priority (0-100, from the impact radius and the use in production) orders the
 *   waves: a wave takes the highest priority of its objects, and a wave used by another the priority of that one.
 * --assessment: the result of the upgrade mode of sap-erp-clean-core-refactor, phase before (docs/wolf/20, P4): the
 *   waves take only the objects of the units it fits before the upgrade (phaseFit before), with the phase PRE_UPGRADE;
 *   the others wait for the waves after the upgrade.
 * --scopes: the folder of the lists of the scopes the program chose (docs/program/scopes, docs/wolf/27): every
 *   <scope>.json in the common format {"scope", "items": [{id, title, group, objects, decision, reason}]}; the items to
 *   adapt (decision ADAPT) in no wave make one wave per group (an application for the forms, a partner system for the
 *   interfaces), with the focus and the items; their objects stay out of the waves of the code. With --scopes the
 *   register is optional.
 * --focus: the scope of the waves (docs/wolf/27): CODE, UI5, PERFORMANCE, SECURITY, OUTPUT, INTERFACES, BUSINESS_PARTNER.
 * --phase: the phase of the upgrade of refactoring waves (WAVE_PHASE); a phase given as --focus, as before the scopes,
 *   is read as the phase.
 *
 * How it proposes, deterministically:
 * 1. a package is a wave; packages that use each other in a circle go in the same wave (they change together);
 * 2. small packages of the same domain (ZSD_ORDERS and ZSD_PRICING: ZSD) go together, up to --max;
 * 3. a package larger than --max is split into waves of single objects (TYPE NAME (PACKAGE)), by name, never splitting
 *    an object from its parts (main in the register: the includes and the transactions of a report);
 * 4. the order: the objects used by others first (a wave after the waves it uses), then the highest priority (with
 *    --graph), then the most findings first.
 * Exit 0 with the proposal written, 2 on an error.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { realpathSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const DEFAULT_MAX = 150
const WORK = new Set(['TO_ADAPT'])
// the entries of the register that are not code of the perimeter: a modification of SAP code, an SAP Note
const MODIFICATIONS = new Set(['MOD', 'NOTE'])

const keyOf = o => `${o.type} ${o.name}`
// the unit of an object: the object it is a part of (an include of a report), or itself
const unitOf = o => o.main ? String(o.main).toUpperCase().trim().split(/\s+/).join(' ') : keyOf(o)
// a key of the graph of the configurator (TYPE|NAME) or of the register (TYPE NAME): TYPE NAME, in capitals
const graphKey = text => String(text).replace('|', ' ').toUpperCase().trim().split(/\s+/).join(' ')

/** The graph of a program for the waves (G5): the cluster of each object (its first object), and the priorities. */
export function graphOfProgram(graph) {
  // clusters that share an object are one (S1 of the review of G5): union-find, the smallest key names the cluster
  const parent = new Map()
  const find = key => {
    let root = key
    while (parent.get(root) !== root) root = parent.get(root)
    for (let k = key; parent.get(k) !== root;) { const up = parent.get(k); parent.set(k, root); k = up }
    return root
  }
  for (const cluster of graph?.clusters ?? []) {
    const keys = [...new Set([...(cluster.objects ?? []), ...(cluster.parts ?? [])].map(graphKey))]
    for (const key of keys) if (!parent.has(key)) parent.set(key, key)
    for (const key of keys.slice(1)) {
      const [a, b] = [find(keys[0]), find(key)].sort()
      if (a !== b) parent.set(b, a)
    }
  }
  const clusterOf = new Map([...parent.keys()].map(key => [key, find(key)])), priorityOf = new Map()
  for (const o of graph?.objects ?? []) {
    const priority = Number(o.priority)
    if (Number.isFinite(priority)) priorityOf.set(graphKey(`${o.type} ${o.name}`), priority)
  }
  return { clusterOf, priorityOf, given: Boolean(graph) }
}
/** The domain of a package: what comes before the first underscore (ZSD_ORDERS → ZSD), or the namespace. */
export const domainOf = pkg => pkg.startsWith('/') ? pkg.slice(0, pkg.indexOf('/', 1) + 1) || pkg : pkg.split('_')[0]

/** The strongly connected groups of a directed graph (Tarjan), as arrays of nodes, in a stable order. */
function components(nodes, edges) {
  let index = 0
  const indexOf = new Map(), low = new Map(), stack = [], on = new Set(), out = []
  const visit = node => {
    indexOf.set(node, index); low.set(node, index); index++
    stack.push(node); on.add(node)
    for (const next of [...(edges.get(node) ?? [])].sort()) {
      if (!indexOf.has(next)) { visit(next); low.set(node, Math.min(low.get(node), low.get(next))) }
      else if (on.has(next)) low.set(node, Math.min(low.get(node), indexOf.get(next)))
    }
    if (low.get(node) === indexOf.get(node)) {
      const group = []
      let top
      do { top = stack.pop(); on.delete(top); group.push(top) } while (top !== node)
      out.push(group.sort())
    }
  }
  for (const node of [...nodes].sort()) if (!indexOf.has(node)) visit(node)
  return out
}

/**
 * The proposal: `{ waves, skipped, warnings }`. Each wave: title, packages or objects (TYPE NAME (PACKAGE)), focus,
 * phase, count (units: a main object with its parts counts once, as in the configurator), findings (their sum), dependsOn (the titles of the waves it uses), order.
 */
export function proposeWaves(register, { uses = [], max = DEFAULT_MAX, focus = null, phase = null, withUnanalyzed = false,
  claimed = new Set(), graph = null } = {}) {
  if (!Number.isInteger(max) || max < 1) throw new Error('--max is a whole number of objects, at least 1')
  const { clusterOf, priorityOf, given } = graphOfProgram(graph)
  // the unit that never goes in two waves: a confirmed cluster (G5), else the object with its parts
  const waveUnitOf = o => clusterOf.get(unitOf(o)) ?? clusterOf.get(keyOf(o)) ?? unitOf(o)
  const statuses = new Set([...WORK, ...(withUnanalyzed ? ['TO_ANALYZE'] : [])])
  // a modification of SAP code (MOD) or an SAP Note (NOTE) stays with the program: SPDD, SPAU and SE95 in SAP GUI, never
  // a wave (the brownfield phases, CC_MOD_DECISION)
  const waveWork = o => statuses.has(o.status) && !o.wave && !MODIFICATIONS.has(o.type)
  // an object an item of a scope names goes in the wave of its scope (docs/wolf/27): never in two waves, so its package
  // goes in waves of single objects
  const inScope = register.filter(o => waveWork(o) && (claimed.has(keyOf(o)) || claimed.has(unitOf(o))))
  const split = new Set(inScope.map(o => o.package || '(none)'))
  const work = register.filter(o => waveWork(o) && !inScope.includes(o))
  const warnings = []
  if (inScope.length) warnings.push(`${inScope.length} objects are in the waves of their scope: ${[...split].sort().join(', ')} in waves of single objects`)
  const skipped = register.filter(o => !waveWork(o)).length
  const noPackage = work.filter(o => !o.package)
  if (noPackage.length) warnings.push(`${noPackage.length} objects without a package: in waves of single objects`)

  // the packages of the work, and the objects of each: a part in the package of its unit (its main object), as the
  // configurator takes it (independent review of 28/11, n. 8)
  const mainPackage = new Map(register.filter(o => !o.main).map(o => [keyOf(o), o.package || '(none)']))
  const unitPackage = o => o.main && mainPackage.has(unitOf(o)) ? mainPackage.get(unitOf(o)) : o.package || '(none)'
  const byPackage = new Map()
  for (const o of work) {
    const pkg = unitPackage(o)
    if (!byPackage.has(pkg)) byPackage.set(pkg, [])
    byPackage.get(pkg).push(o)
  }
  const packageOf = new Map(work.map(o => [keyOf(o), unitPackage(o)]))
  // who uses whom, between packages of the work
  const packageEdges = new Map()
  for (const { from, to } of uses) {
    const a = packageOf.get(String(from).toUpperCase()), b = packageOf.get(String(to).toUpperCase())
    if (!a || !b || a === b) continue
    if (!packageEdges.has(a)) packageEdges.set(a, new Set())
    packageEdges.get(a).add(b)
  }
  // the packages of a confirmed cluster change together (G5): a circle among them
  const packagesOfCluster = new Map()
  for (const o of work) {
    const cluster = clusterOf.get(unitOf(o)) ?? clusterOf.get(keyOf(o))
    if (!cluster) continue
    if (!packagesOfCluster.has(cluster)) packagesOfCluster.set(cluster, new Set())
    packagesOfCluster.get(cluster).add(o.package || '(none)')
  }
  for (const set of packagesOfCluster.values()) {
    const list = [...set].sort()
    if (list.length < 2) continue
    list.forEach((p, i) => {
      const q = list[(i + 1) % list.length]
      if (!packageEdges.has(p)) packageEdges.set(p, new Set())
      packageEdges.get(p).add(q)
    })
  }

  // 1. packages in a circle change together, when they fit in a wave
  let clusters = []
  for (const group of components([...byPackage.keys()], packageEdges)) {
    const size = group.reduce((sum, p) => sum + byPackage.get(p).length, 0)
    if (group.length > 1 && size > max) {
      warnings.push(`${group.join(', ')} use each other but have ${size} objects, more than ${max}: in separate waves`)
      clusters.push(...group.map(p => [p]))
    } else clusters.push(group)
  }
  // 2. small clusters of the same domain go together, up to max
  const sizeOf = cluster => cluster.reduce((sum, p) => sum + byPackage.get(p).length, 0)
  const packed = []
  for (const cluster of clusters.sort((a, b) => a[0].localeCompare(b[0]))) {
    const last = packed[packed.length - 1]
    if (last && cluster[0] !== '(none)' && last[0] !== '(none)' && domainOf(last[0]) === domainOf(cluster[0]) &&
      sizeOf(last) + sizeOf(cluster) <= max) last.push(...cluster)
    else packed.push([...cluster])
  }
  clusters = packed

  // the units of a set of objects, as the configurator counts them: a part counts with its main object, and a part
  // whose main object is not in the register is not counted (decision of the product owner, 28/11/2026)
  const unitsIn = list => new Set(list.filter(o => !o.main || mainPackage.has(unitOf(o))).map(unitOf)).size

  // 3. the waves: a cluster that fits is a wave of packages, a larger one waves of single objects
  const waves = []
  for (const cluster of clusters) {
    const objects = cluster.flatMap(p => byPackage.get(p))
    const findings = list => list.reduce((sum, o) => sum + (Number(o.findings) || 0), 0)
    const name = cluster.length === 1 ? cluster[0] : `${domainOf(cluster[0])}: ${cluster[0]} +${cluster.length - 1}`
    if (objects.length <= max && !cluster.includes('(none)') && !cluster.some(p => split.has(p))) {
      waves.push({ title: name, packages: cluster, keys: new Set(objects.map(keyOf)), count: unitsIn(objects), findings: findings(objects) })
      continue
    }
    // an object and its parts (includes, transactions) are one unit: never in two waves
    const units = new Map()
    for (const o of [...objects].sort((a, b) => keyOf(a).localeCompare(keyOf(b)))) {
      const unit = waveUnitOf(o)
      if (!units.has(unit)) units.set(unit, [])
      units.get(unit).push(o)
    }
    const chunks = [[]]
    for (const members of units.values()) {
      const last = chunks[chunks.length - 1]
      if (last.length && last.length + members.length > max) chunks.push([...members])
      else last.push(...members)
    }
    const label = cluster[0] === '(none)' ? 'Objects without a package' : name
    chunks.forEach((part, n) => {
      const mains = [...new Set(part.map(unitOf))]
      waves.push({
        title: chunks.length > 1 ? `${label} (${n + 1}/${chunks.length})` : label,
        // the main object of each unit: the configurator adds its parts
        objects: mains.map(main => {
          const pkg = part.find(o => unitOf(o) === main)?.package
          return `${main}${pkg ? ` (${pkg})` : ''}`
        }),
        keys: new Set(part.map(keyOf)), count: unitsIn(part), findings: findings(part)
      })
    })
  }

  // 4. the order: a wave after the waves it uses; then the most findings, then the title
  const waveOf = new Map()
  waves.forEach((w, n) => { for (const k of w.keys) waveOf.set(k, n) })
  // a confirmed cluster that does not fit in one wave (S8 of the review of G5): named, so a person decides
  const wavesOfCluster = new Map()
  for (const o of work) {
    const cluster = clusterOf.get(unitOf(o)) ?? clusterOf.get(keyOf(o))
    if (!cluster) continue
    if (!wavesOfCluster.has(cluster)) wavesOfCluster.set(cluster, { waves: new Set(), count: 0 })
    const entry = wavesOfCluster.get(cluster)
    entry.waves.add(waveOf.get(keyOf(o)))
    entry.count++
  }
  for (const [cluster, { waves: inWaves, count }] of [...wavesOfCluster].sort(([a], [b]) => a.localeCompare(b)))
    if (inWaves.size > 1) warnings.push(`the confirmed cluster of ${cluster} (${count} objects) is in more than one wave: ` +
      `${[...inWaves].map(n => waves[n].title).sort().join(', ')}; change the waves or --max`)
  const needs = waves.map(() => new Set())
  for (const { from, to } of uses) {
    const a = waveOf.get(String(from).toUpperCase()), b = waveOf.get(String(to).toUpperCase())
    if (a !== undefined && b !== undefined && a !== b) needs[a].add(b)
  }
  // the priority of a wave (G5): the highest of its objects; a wave used by another takes the priority of that one
  const own = waves.map(w => Math.max(0, ...[...w.keys].map(k => priorityOf.get(k) ?? 0)))
  const effective = [...own]
  for (let changed = true, rounds = 0; changed && rounds <= waves.length; rounds++) {
    changed = false
    needs.forEach((set, n) => { for (const m of set) if (effective[n] > effective[m]) { effective[m] = effective[n]; changed = true } })
  }
  const order = [], placed = new Set()
  const rank = (a, b) => effective[b] - effective[a] || waves[b].findings - waves[a].findings || waves[a].title.localeCompare(waves[b].title)
  while (order.length < waves.length) {
    const ready = waves.map((_, n) => n).filter(n => !placed.has(n) && [...needs[n]].every(m => placed.has(m))).sort(rank)
    // waves that use each other in a circle: the one with the most findings first, and a warning
    const next = ready[0] ?? waves.map((_, n) => n).filter(n => !placed.has(n)).sort(rank)[0]
    if (!ready.length) warnings.push(`${waves[next].title} uses waves that use it in turn: it comes first, the order is to check`)
    placed.add(next)
    order.push(next)
  }
  return {
    waves: order.map((n, position) => {
      const { keys, ...wave } = waves[n]
      return { order: position + 1, ...wave, ...(given ? { priority: own[n] } : {}), ...(focus ? { focus } : {}), ...(phase ? { phase } : {}),
        dependsOn: [...needs[n]].map(m => waves[m].title).sort() }
    }),
    skipped,
    warnings
  }
}

/** The key of an object named as TYPE NAME (PACKAGE): TYPE NAME, in capitals. */
const objectKey = text => String(text).replace(/\(.*\)\s*$/, '').trim().toUpperCase().split(/\s+/).join(' ')

/**
 * The waves of the scopes a program chose (docs/wolf/27, section 5), from their lists: the items to adapt (decision
 * ADAPT, the default) in no wave, one wave per group, at most `max` items each, in the order of the scopes and of the
 * groups. Each wave: title (<SCOPE> · <group>), focus, items (their ids), objects (those of its items, when any), count
 * (items). The list of the code is the register, not a list. `{ waves, warnings }`.
 */
export function proposeScopeWaves(lists, { max = DEFAULT_MAX } = {}) {
  if (!Number.isInteger(max) || max < 1) throw new Error('--max is a whole number of objects, at least 1')
  const waves = [], warnings = []
  const ordered = [...lists].sort((a, b) => FOCUS.indexOf(String(a.scope).toUpperCase()) - FOCUS.indexOf(String(b.scope).toUpperCase()))
  for (const list of ordered) {
    const scope = String(list?.scope ?? '').toUpperCase()
    if (!FOCUS.includes(scope)) throw new Error(`${list?.scope}: not a scope (${FOCUS.join(', ')})`)
    if (scope === 'CODE') { warnings.push('CODE: the list of the code is the register of the objects (--objects), not a list'); continue }
    const todo = (list.items ?? []).filter(i => String(i.decision ?? 'ADAPT').toUpperCase() === 'ADAPT' && !i.wave)
    const groups = new Map()
    for (const item of todo) {
      const group = String(item.group ?? '').trim() || '(no group)'
      if (!groups.has(group)) groups.set(group, [])
      groups.get(group).push(item)
    }
    for (const [group, items] of [...groups].sort(([a], [b]) => a.localeCompare(b))) {
      const parts = Math.ceil(items.length / max)
      for (let n = 0; n < parts; n++) {
        const part = items.slice(n * max, (n + 1) * max)
        const objects = [...new Set(part.flatMap(i => [i.objects ?? []].flat().map(o => String(o).trim()).filter(Boolean)))]
        waves.push({ title: `${scope} · ${group}${parts > 1 ? ` (${n + 1}/${parts})` : ''}`, focus: scope,
          items: part.map(i => String(i.id)), ...(objects.length ? { objects } : {}), count: part.length, findings: 0,
          keys: new Set(objects.map(objectKey)) })
      }
    }
  }
  return { waves, warnings }
}

/** The proposal as a table, for docs/program/waves.md. */
export function markdownOf({ waves, skipped, warnings }) {
  const cell = text => String(text).replace(/\|/g, '\\|')
  const lines = ['| # | Wave | Packages or objects | Objects | Findings | Uses |', '|---|---|---|---|---|---|']
  for (const w of waves) {
    const scope = w.items ? `${w.items.length} items of ${w.focus}: ${w.items.slice(0, 3).join(', ')}` + (w.items.length > 3 ? ', …' : '')
      : w.packages ? w.packages.join(', ') : `${w.objects.length} single objects: ${w.objects.slice(0, 3).join(', ')}` +
      (w.objects.length > 3 ? ', …' : '')
    lines.push(`| ${w.order} | ${cell(w.title)} | ${cell(scope)} | ${w.count} | ${w.findings} | ${cell((w.dependsOn ?? []).join(', ') || '–')} |`)
  }
  const total = waves.reduce((sum, w) => sum + w.count, 0)
  lines.push('', `${waves.length} waves, ${total} objects; ${skipped} objects of the register not in the waves (done, ` +
    'in a wave, or not to adapt).')
  if (warnings.length) lines.push('', ...warnings.map(w => `- ${w}`))
  return lines.join('\n') + '\n'
}

export const USAGE = 'node wave-plan.mjs --objects <register.json> [--scopes <folder>] [--uses <uses.json>] [--max <objects per wave>] ' +
  '[--focus <scope>] [--phase PRE_UPGRADE|POST_UPGRADE] [--assessment <upgrade-before.json>] [--with-unanalyzed] ' +
  '[--graph <graph.json>] --output <waves.json> [--markdown <waves.md>]'

/**
 * The register limited to the units the phase before of the upgrade mode fits before SUM (P4, docs/wolf/20): an object
 * is kept when it, or the object it is a part of, is a unit with phaseFit before. Refuses another kind of file.
 */
export function beforeUpgrade(register, assessment) {
  if (assessment?.kind !== 'clean-core-upgrade-assessment' || assessment.phase !== 'before' || assessment.status !== 'resolved')
    throw new Error('--assessment is the resolved result of the upgrade mode, phase before (resolve-upgrade.mjs)')
  const before = new Set((assessment.units ?? []).filter(u => u.phaseFit === 'before').map(u => `${u.type} ${u.name}`))
  return register.filter(o => before.has(unitOf(o)) || before.has(keyOf(o)))
}
// the scopes of a program a wave works on (docs/wolf/27), and the phases of the upgrade of a refactoring wave (WAVE_PHASE)
export const FOCUS = ['CODE', 'UI5', 'PERFORMANCE', 'SECURITY', 'OUTPUT', 'INTERFACES', 'BUSINESS_PARTNER']
export const PHASES = ['PRE_UPGRADE', 'POST_UPGRADE']

function argsOf(argv) {
  const options = { withUnanalyzed: false }
  for (let i = 0; i < argv.length; i++) {
    const argument = argv[i]
    if (argument === '--with-unanalyzed') options.withUnanalyzed = true
    else if (['--objects', '--scopes', '--uses', '--max', '--focus', '--phase', '--output', '--markdown', '--assessment', '--graph'].includes(argument)) {
      if (argv[i + 1] === undefined) throw new Error(`${argument} needs a value`)
      options[argument.slice(2)] = argv[++i]
    } else throw new Error(`unknown argument ${argument}`)
  }
  if ((!options.objects && !options.scopes) || !options.output)
    throw new Error(`wave-plan needs --objects <register.json> or --scopes <folder>, and --output <waves.json>\n${USAGE}`)
  // the focus and the phase of the waves, as nova-config.mjs wave takes them: another value fails only when the waves are
  // created; a phase given as the focus, as before the scopes, is the phase
  if (options.focus && PHASES.includes(options.focus.toUpperCase()) && !options.phase) [options.phase, options.focus] = [options.focus, undefined]
  if (options.focus && !FOCUS.includes(options.focus.toUpperCase())) throw new Error(`--focus is ${FOCUS.join(', ')}, not ${options.focus}`)
  if (options.phase && !PHASES.includes(options.phase.toUpperCase())) throw new Error(`--phase is ${PHASES.join(' or ')}, not ${options.phase}`)
  return options
}

export async function main(argv, log = console.log) {
  if (argv.includes('--help') || argv.includes('-h')) {
    log(USAGE)
    return 0
  }
  const options = argsOf(argv)
  const register = options.objects ? JSON.parse(await readFile(resolve(options.objects), 'utf8')) : []
  if (!Array.isArray(register)) throw new Error(`${options.objects}: not the register (an array of objects)`)
  const uses = options.uses ? JSON.parse(await readFile(resolve(options.uses), 'utf8')) : []
  const assessment = options.assessment ? JSON.parse(await readFile(resolve(options.assessment), 'utf8')) : null
  const graph = options.graph ? JSON.parse(await readFile(resolve(options.graph), 'utf8')) : null
  if (graph !== null && (typeof graph !== 'object' || Array.isArray(graph))) throw new Error(`${options.graph}: not the graph of a program (nova-config.mjs graph --export)`)
  const max = options.max ? Number(options.max) : DEFAULT_MAX
  // the lists of the scopes: every <scope>.json of the folder (docs/wolf/27)
  const lists = []
  if (options.scopes) {
    for (const name of (await readdir(resolve(options.scopes))).filter(n => n.endsWith('.json')).sort())
      lists.push(JSON.parse(await readFile(join(resolve(options.scopes), name), 'utf8')))
  }
  const scoped = proposeScopeWaves(lists, { max })
  const claimed = new Set(scoped.waves.flatMap(w => [...w.keys]))
  const code = proposeWaves(assessment ? beforeUpgrade(register, assessment) : register, {
    uses: Array.isArray(uses) ? uses : [], max,
    focus: options.focus ? options.focus.toUpperCase() : null,
    phase: options.phase ? options.phase.toUpperCase() : assessment ? 'PRE_UPGRADE' : null, withUnanalyzed: options.withUnanalyzed,
    claimed, graph
  })
  // the waves of the scopes after those of the code, in their order
  const proposal = { ...code, warnings: [...code.warnings, ...scoped.warnings],
    waves: [...code.waves, ...scoped.waves.map(({ keys, ...w }, n) => ({ order: code.waves.length + n + 1, ...w, dependsOn: [] }))] }
  await writeFile(resolve(options.output), JSON.stringify(proposal.waves, null, 2) + '\n')
  if (options.markdown) await writeFile(resolve(options.markdown), markdownOf(proposal))
  log(`${proposal.waves.length} waves proposed in ${options.output}` + (options.markdown ? ` and ${options.markdown}` : '') +
    `; review them, then: node nova-config.mjs waves <program> --file ${options.output}`)
  for (const warning of proposal.warnings) log(`! ${warning}`)
  return 0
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
  main(process.argv.slice(2)).then(code => process.exit(code), error => { console.error(error.message); process.exit(2) })
