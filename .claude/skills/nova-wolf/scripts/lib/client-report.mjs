// The client report of a Clean Core analysis (references/client-report.md): the document the customer reads and keeps.
// program-docs.mjs client writes docs/program/client-report.md and its data, docs/program/client-report.json, from the
// files of the analysis: the potential as Nova recorded it (one figure), the card of each functional unit the agent
// wrote (docs/program/objects/<unit>.json), the shared decisions (docs/program/decisions.json), the assumptions and the
// diagrams. The tables, the numbers and the charts come from the data; the text the agent writes stays between the
// author markers, and in it the numbers are placeholders ({{objects}}, {{target.A}}, {{effort.low}}…) that the Word, the
// PDF and the PowerPoint resolve from the data: the document never shows a second figure.
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { authoredOf, table } from '../program-docs.mjs'
import { fingerprintOf, readJson, readText } from './program-data.mjs'


/** The name of an option: the approach, its level on the stack, or the name the card gives it. */
const optionName = (a, lang) => a.name ?? (a.kind === 'ON_STACK' && a.level ? (lang === 'it' ? `Sullo stack, livello ${a.level}` : `On-stack, level ${a.level}`)
  : WORDS.approach[lang][a.kind] ?? a.kind)
/** A count with its noun, singular for one: «1 oggetto», «3 oggetti». */
const counted = (n, it1, itN, en1, enN, t) => `${n} ${n === 1 ? t(it1, en1) : t(itN, enN)}`
import { atcOf, atcProblems, FINDINGS, SOLUTIONS } from './atc-findings.mjs'
/** The packages of the tools of the pilot of Nova, never in the potential of a customer. */
export const PILOT_PACKAGES = ['ZNOVA_TOOLS']
export const DOCUMENT = 'docs/program/client-report.md'
export const DATA = 'docs/program/client-report.json'
export const RECORDED = 'docs/program/potential-recorded.json'
export const CARDS = 'docs/program/objects'
export const DECISIONS = 'docs/program/decisions.json'
export const AREAS = 'docs/program/areas.json'
export const APPROACHES = ['ON_STACK', 'SIDE_BY_SIDE', 'STANDARD', 'RETIRE']
// the criteria of the ranking of the options and their weights, fixed in the method (PO 4/12/2026, point 7 of the Main):
// a score from 1 to 5 for each, 5 the best (the lowest effort, risk or cost is 5); the total is out of 100
export const CRITERIA = [['CLEAN_CORE', 25], ['EFFORT', 15], ['RISK', 15], ['BUSINESS', 15], ['DEPENDENCIES', 10], ['SUSTAINABILITY', 10], ['COST', 10]]
export const CLOSE_POINTS = 5
const CRITERIA_NAMES = {
  it: { CLEAN_CORE: 'Livello Clean Core raggiunto', EFFORT: 'Impegno', RISK: 'Rischio', BUSINESS: 'Impatto sul business', DEPENDENCIES: 'Dipendenze e prerequisiti',
    SUSTAINABILITY: 'Sostenibilità agli aggiornamenti', COST: 'Costo' },
  en: { CLEAN_CORE: 'Clean Core level reached', EFFORT: 'Effort', RISK: 'Risk', BUSINESS: 'Business impact', DEPENDENCIES: 'Dependencies and prerequisites',
    SUSTAINABILITY: 'Upgrade sustainability', COST: 'Cost' }
}
const SAP_REF = { HELP: { it: 'SAP Help Portal', en: 'SAP Help Portal' }, NOTE: { it: 'Nota SAP', en: 'SAP Note' }, SIMPLIFICATION_ITEM: { it: 'Simplification Item', en: 'Simplification Item' },
  CR: { it: 'Cloudification Repository', en: 'Cloudification Repository' }, API_HUB: { it: 'SAP Business Accelerator Hub', en: 'SAP Business Accelerator Hub' }, GUIDE: { it: 'Guida SAP', en: 'SAP guide' } }
const CRITERIA_SHORT = { it: ['Livello', 'Impegno', 'Rischio', 'Business', 'Dipendenze', 'Aggiornamenti', 'Costo'], en: ['Level', 'Effort', 'Risk', 'Business', 'Dependencies', 'Upgrades', 'Cost'] }
const scoreOf = value => { const n = Number(typeof value === 'object' && value !== null ? value.score : value); return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null }
const sourceOf = value => typeof value === 'object' && value !== null && typeof value.source === 'string' && value.source.trim() ? value.source.trim() : null
/** The ranking of the options of a card (pure): each approach with a score for every criterion, by total, highest first. */
// the retirement is never scored: the decommissioning program verifies it (PO 5/12/2026); the back to standard only with
// the SAP function that covers the need, named with its source
export const standardFunctionOf = a => {
  const f = a?.standardFunction
  return f && typeof f === 'object' && filled(f.name) && ['APP', 'TRANSACTION', 'PROCESS'].includes(f.kind) && filled(f.release) && filled(f.source?.ref) ? f : null
}
const scorable = a => a && typeof a === 'object' && a.kind !== 'RETIRE' && (a.kind !== 'STANDARD' || standardFunctionOf(a))
export function rankingOf(card) {
  const options = (card?.approaches ?? []).filter(a => scorable(a) && a.scores)
  const ranked = options.map((a, order) => {
    const scores = CRITERIA.map(([key]) => scoreOf(a.scores[key]))
    const complete = scores.every(v => v !== null)
    const total = complete ? Math.round(CRITERIA.reduce((sum, [key, weight], i) => sum + scores[i] * weight, 0) / 5) : null
    return { approach: a, order, scores, sources: CRITERIA.map(([key]) => sourceOf(a.scores[key])), complete, total }
  })
  return ranked.sort((x, y) => (y.total ?? -1) - (x.total ?? -1) || x.order - y.order)
}
export const LEVELS = ['A', 'B', 'C', 'D', 'UNKNOWN']
export const AUTHORED_PARTS = ['summary', 'method', 'roadmap', 'risks', 'closing']

const AUTOMATIC = new Set(['A_RETAIN', 'CUSTOM_API_RELEASE', 'ON_STACK_LEVEL_A', 'WRAPPER_CLASSIC', 'WRAPPER_INTERNAL', 'B_KEEP_PRIVATE', 'MECHANICAL_REMEDIATION'])
const SINGLE = new Set(['STANDARD_FIRST', 'KEY_USER_LEVEL_A', 'SIDE_BY_SIDE_BTP_ABAP', 'SIDE_BY_SIDE_CF', 'SIDE_BY_SIDE_KYMA', 'HYBRID', 'ANY_TO_RESEARCH'])
const RETIRE = 'ANY_TO_REMOVED'

const WORDS = {
  route: {
    it: { A_RETAIN: 'Già al livello A: si mantiene', CUSTOM_API_RELEASE: 'Rilascio di un\'API del cliente', ON_STACK_LEVEL_A: 'Livello A sullo stack con ABAP Cloud',
      WRAPPER_CLASSIC: 'Wrapper di un\'API classica', WRAPPER_INTERNAL: 'Wrapper di un oggetto interno', B_KEEP_PRIVATE: 'Livello B: API classiche, sullo stack',
      MECHANICAL_REMEDIATION: 'Correzioni meccaniche', STANDARD_FIRST: 'Ritorno allo standard', KEY_USER_LEVEL_A: 'Estensibilità key user',
      SIDE_BY_SIDE_BTP_ABAP: 'Side-by-side su SAP BTP, ambiente ABAP', SIDE_BY_SIDE_CF: 'Side-by-side su SAP BTP, Cloud Foundry',
      SIDE_BY_SIDE_KYMA: 'Side-by-side su SAP BTP, Kyma', HYBRID: 'Soluzione ibrida', ANY_TO_RESEARCH: 'Caso singolo, da decidere con una persona',
      ANY_TO_REMOVED: 'Candidato al ritiro', none: 'Strada non indicata' },
    en: { A_RETAIN: 'Already at level A: kept', CUSTOM_API_RELEASE: 'Release of a customer API', ON_STACK_LEVEL_A: 'Level A on-stack with ABAP Cloud',
      WRAPPER_CLASSIC: 'Wrapper of a classic API', WRAPPER_INTERNAL: 'Wrapper of an internal object', B_KEEP_PRIVATE: 'Level B: classic APIs, on-stack',
      MECHANICAL_REMEDIATION: 'Mechanical corrections', STANDARD_FIRST: 'Back to standard', KEY_USER_LEVEL_A: 'Key user extensibility',
      SIDE_BY_SIDE_BTP_ABAP: 'Side-by-side on SAP BTP, ABAP environment', SIDE_BY_SIDE_CF: 'Side-by-side on SAP BTP, Cloud Foundry',
      SIDE_BY_SIDE_KYMA: 'Side-by-side on SAP BTP, Kyma', HYBRID: 'Hybrid solution', ANY_TO_RESEARCH: 'Single case, decided with a person',
      ANY_TO_REMOVED: 'Retirement candidate', none: 'No route given' }
  },
  phase: {
    it: { SETUP: 'Decisioni comuni e preparazione', AUTOMATIC: 'Wave automatiche', AFTER_DECISION: 'Wave dopo le decisioni comuni', SINGLE: 'Casi singoli',
      STANDARD: 'Ritorno allo standard, poi decommissioning', RETIRE: 'Ritiro con il programma di decommissioning', NONE: 'Nessun intervento' },
    en: { SETUP: 'Shared decisions and set-up', AUTOMATIC: 'Automatic waves', AFTER_DECISION: 'Waves after the shared decisions', SINGLE: 'Single cases',
      STANDARD: 'Back to standard, then decommissioning', RETIRE: 'Retirement with the decommissioning program', NONE: 'No change' }
  },
  approach: {
    it: { ON_STACK: 'Sullo stack (A o B, API rilasciate e successori)', SIDE_BY_SIDE: 'Side-by-side su SAP BTP', STANDARD: 'Ritorno allo standard', RETIRE: 'Ritiro' },
    en: { ON_STACK: 'On-stack (A or B, released APIs and successors)', SIDE_BY_SIDE: 'Side-by-side on SAP BTP', STANDARD: 'Back to standard', RETIRE: 'Retirement' }
  },
  review: {
    it: { CONFIRMED: 'Confermato dall\'architetto', LOWERED: 'Abbassato dall\'architetto', TO_CONFIRM: 'Da confermare nel programma', PERSON: 'Da confermare nel programma' },
    en: { CONFIRMED: 'Confirmed by the architect', LOWERED: 'Lowered by the architect', TO_CONFIRM: 'To confirm in the program', PERSON: 'To confirm in the program' }
  },
  source: {
    it: { INVENTORY: 'inventario del perimetro', SOURCE: 'codice sorgente', ATC: 'rilievi ATC', CR: 'Cloudification Repository e API rilasciate',
      RELATIONS: 'relazioni e chiamanti', USAGE: 'dati d\'uso', REVIEW: 'revisione dell\'architetto', RESEARCH: 'documentazione SAP', ESTIMATE: 'modello di stima',
      PERSON: 'risposta di una persona' },
    en: { INVENTORY: 'perimeter inventory', SOURCE: 'source code', ATC: 'ATC findings', CR: 'Cloudification Repository and released APIs',
      RELATIONS: 'relations and callers', USAGE: 'usage data', REVIEW: 'architect review', RESEARCH: 'SAP documentation', ESTIMATE: 'estimate model',
      PERSON: 'answer of a person' }
  }
}
const INDEX = {
  it: ['Sintesi per la direzione', 'Punto di partenza e metodo', 'Livelli Clean Core oggi e obiettivo', 'Rilievi ATC Clean Core', 'Impegno e costo', 'Roadmap', 'Decisioni da prendere',
    'Architettura AS-IS e TO-BE', 'Schede degli oggetti', 'Rischi', 'Ipotesi e punti non verificati', 'Glossario'],
  en: ['Executive summary', 'Starting point and method', 'Clean Core levels today and target', 'Clean Core ATC findings', 'Effort and cost', 'Roadmap', 'Decisions to take',
    'AS-IS and TO-BE architecture', 'Object cards', 'Risks', 'Assumptions and points not verified', 'Glossary']
}
const GLOSSARY = {
  it: [['ABAP Cloud', 'Il modello di sviluppo ABAP che usa solo API rilasciate da SAP: il codice resta stabile agli aggiornamenti.'],
    ['API rilasciata', 'Un oggetto SAP (vista CDS, classe, BAPI) che SAP garantisce stabile e documenta per l\'uso nel codice del cliente.'],
    ['ATC', 'ABAP Test Cockpit: lo strumento SAP che controlla il codice e segnala gli usi non conformi a Clean Core.'],
    ['Clean Core', 'L\'approccio SAP che tiene il sistema vicino allo standard e separa le estensioni, per aggiornare senza rifare il codice.'],
    ['Giorni-persona', 'L\'unità dell\'impegno: un giorno di lavoro di una persona. Le stime sono intervalli, da un minimo a un massimo.'],
    ['Livelli A, B, C, D', 'La scala Clean Core di SAP: A solo API rilasciate; B API classiche stabili; C oggetti interni SAP; D modifiche o usi da evitare.'],
    ['Side-by-side', 'Un\'estensione che gira fuori dal sistema, su SAP BTP, e parla con SAP tramite API.'],
    ['SAP BTP', 'SAP Business Technology Platform: la piattaforma cloud di SAP per le estensioni e le integrazioni.'],
    ['Sullo stack', 'Un\'estensione che resta nel sistema SAP, scritta con API rilasciate.'],
    ['Wave', 'Un gruppo di oggetti adeguati insieme, con un inizio, una verifica e una consegna.']],
  en: [['ABAP Cloud', 'The ABAP development model that uses only APIs released by SAP: the code stays stable across upgrades.'],
    ['Released API', 'An SAP object (CDS view, class, BAPI) that SAP keeps stable and documents for use in customer code.'],
    ['ATC', 'ABAP Test Cockpit: the SAP tool that checks code and reports uses that do not fit Clean Core.'],
    ['Clean Core', 'The SAP approach that keeps the system close to standard and separates extensions, to upgrade without redoing the code.'],
    ['Person-days', 'The unit of effort: one working day of one person. The estimates are ranges, from a lowest to a highest.'],
    ['Levels A, B, C, D', 'The SAP Clean Core scale: A released APIs only; B stable classic APIs; C SAP internal objects; D modifications or uses to avoid.'],
    ['Side-by-side', 'An extension running outside the system, on SAP BTP, talking to SAP through APIs.'],
    ['SAP BTP', 'SAP Business Technology Platform: the SAP cloud platform for extensions and integrations.'],
    ['On-stack', 'An extension that stays in the SAP system, written with released APIs.'],
    ['Wave', 'A group of objects adapted together, with a start, a check and a delivery.']]
}

// ---- the figures as Nova recorded them

const LEVEL_RANK = level => (LEVELS.indexOf(level) < 4 && LEVELS.indexOf(level) >= 0 ? LEVELS.indexOf(level) : 4)
const known = level => ['A', 'B', 'C', 'D'].includes(String(level ?? '').toUpperCase()) ? String(level).toUpperCase() : 'UNKNOWN'
const pd = value => value === undefined || value === null || value === '' || !Number.isFinite(Number(value)) || Number(value) < 0 ? null
  : Math.round(Number(value) * 10) / 10

/**
 * The objects of the potential as Nova records them (configurator srv/potential.js recordPotential): the reachable level
 * never above what the system allows nor below today, a unit left to a person stays at today's level, the effort in
 * tenths of a person-day. With the export of the configurator (docs/program/potential-recorded.json) its rows are taken
 * as they are: they are the recorded figures.
 */
export function recordedOf(potential, exported = null) {
  // the tools of the pilot of Nova on the system are not code of the customer (independent review of 4/12/2026, point
  // 10): out of the potential, with the packages potential.json names in excludedPackages
  // what the configurator recorded (the pilot and the packages a person decided), never a package the agent names (review
  // of giro 9, point 10)
  const recordedOut = Array.isArray(exported?.excludedPackages) ? exported.excludedPackages.filter(e => e?.package) : null
  const excludedList = recordedOut ?? PILOT_PACKAGES.map(p => ({ package: p, reason: 'PILOT' }))
  const excluded = new Set(excludedList.map(e => String(e.package).toUpperCase()))
  const ours = o => !excluded.has(String(o.package ?? o.objectPackage ?? '').toUpperCase())
  const out = list => excludedList.map(e => ({ package: String(e.package).toUpperCase(), reason: e.reason ?? 'PILOT',
    objects: e.objects ?? (list ?? []).filter(o => String(o.package ?? o.objectPackage ?? '').toUpperCase() === String(e.package).toUpperCase()).length }))
    .filter(e => e.objects > 0)
  if (exported && Array.isArray(exported.objects)) {
    return { source: 'export', excluded: out(exported.objects), highest: exported.highestLevel ?? null, objects: exported.objects.filter(ours).map(o => ({ type: String(o.type ?? o.objectType ?? '').toUpperCase(),
      name: String(o.name ?? '').toUpperCase(), package: o.package ?? o.objectPackage ?? null, unit: o.unit ?? null, levelNow: known(o.levelNow),
      levelReachable: known(o.levelReachable), route: o.route ?? null, review: o.review ?? null, effortLowPd: pd(o.effortLowPd), effortHighPd: pd(o.effortHighPd) })),
    routes: exported.routes ?? null, routesHead: exported.routesHead ?? null, routeNotes: exported.routeNotes ?? null }
  }
  const highest = known(potential?.highestLevel ?? 'A')
  const assessment = (potential?.source ?? 'ASSESSMENT') === 'ASSESSMENT'
  const objects = (potential?.objects ?? []).filter(ours).map(o => {
    const now = known(o.levelNow)
    let reachable = known(o.levelReachable)
    let review = ['CONFIRMED', 'LOWERED', 'TO_CONFIRM', 'PERSON'].includes(String(o.review ?? '').toUpperCase()) ? String(o.review).toUpperCase() : null
    if (reachable !== 'UNKNOWN' && highest !== 'UNKNOWN' && LEVEL_RANK(reachable) < LEVEL_RANK(highest)) reachable = highest
    if (assessment && String(o.route ?? '').toUpperCase() !== RETIRE) {
      // in an analysis always A or B (PO 4/12/2026): a doubt is «to confirm», never a lower level (srv/potential.js reachableOf)
      if (review === 'PERSON') review = 'TO_CONFIRM'
      const floor = highest !== 'UNKNOWN' && LEVEL_RANK(highest) > LEVEL_RANK('B') ? highest : 'B'
      if (reachable === 'UNKNOWN' || LEVEL_RANK(reachable) > LEVEL_RANK(floor)) { reachable = floor; review = 'TO_CONFIRM' }
      if (now !== 'UNKNOWN' && LEVEL_RANK(reachable) > LEVEL_RANK(now)) reachable = now
    } else {
      if (reachable === 'UNKNOWN' || (now !== 'UNKNOWN' && LEVEL_RANK(reachable) > LEVEL_RANK(now))) reachable = now
      if (review === 'PERSON') reachable = now
    }
    return { type: String(o.type).toUpperCase(), name: String(o.name).toUpperCase(), package: o.package ? String(o.package).toUpperCase() : null,
      unit: o.unit ?? null, levelNow: now, levelReachable: reachable, route: o.route ? String(o.route).toUpperCase() : null, review,
      effortLowPd: pd(o.effortLowPd), effortHighPd: pd(o.effortHighPd) }
  })
  return { source: 'rules', excluded: out(potential?.objects), highest, objects, routes: null, routesHead: null, routeNotes: null }
}

// the phases of the roadmap, in their order (PO 4/12/2026): a unit held only by a shared decision goes to a wave after
// it; a single case is only what a program cannot do, with its reason; the retirement and the back to standard go through
// the decommissioning program of Nova
export const PHASES = ['SETUP', 'AUTOMATIC', 'AFTER_DECISION', 'SINGLE', 'STANDARD', 'RETIRE']
/** The phase of a unit (pure): its route, its review, the shared decision that holds it, its card. */
export function phaseOf({ route, review, decision, card }) {
  if (!route || route === 'A_RETAIN') return card?.recommendation?.kind === 'RETIRE' ? 'RETIRE' : 'NONE'
  if (route === RETIRE || card?.recommendation?.kind === 'RETIRE') return 'RETIRE'
  if (card?.recommendation?.kind === 'STANDARD') return 'STANDARD'
  // held by a shared decision and no reason a program cannot do it: in a wave once the decision is taken, whatever its route
  if (decision && !card?.singleReason) return 'AFTER_DECISION'
  // a level «to confirm» does not make a single case (PO 4/12/2026): the program confirms it, the route stays
  if (AUTOMATIC.has(route)) return 'AUTOMATIC'
  return SINGLE.has(route) ? 'SINGLE' : 'NONE'
}
// the part of the traditional effort left to the people with Nova, by phase: the single cases and the adoption of the
// standard stay with the people (with the help of the agents); the waves and the decommissioning leave them the part
// the configurator records (cleancore.novaPeopleShare, or measured on the closed waves)
const sharedPhase = phase => ['AUTOMATIC', 'AFTER_DECISION', 'RETIRE'].includes(phase)
const count = (list, field) => Object.fromEntries(LEVELS.map(level => [level, list.filter(o => o[field] === level).length]))
const sum = (list, field) => Math.round(list.reduce((s, o) => s + (o[field] ?? 0), 0) * 10) / 10
const worst = levels => levels.reduce((w, l) => LEVEL_RANK(l) > LEVEL_RANK(w) ? l : w, 'A')

/** A number as the document writes it: 115,6 in Italian, 115.6 in English, no grouping under 10 000. */
export const numberOf = (value, lang) => value === null || value === undefined ? '' :
  new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { maximumFractionDigits: 1, useGrouping: Math.abs(value) >= 10000 }).format(value)
const rangeOf = (low, high, lang) => low === high ? numberOf(low, lang) : `${numberOf(low, lang)}–${numberOf(high, lang)}`

// ---- the files of the analysis

/** The cards the agent wrote: Map unit → { card, file, error }. */
export function loadCards(root) {
  const dir = resolve(root, CARDS)
  const cards = new Map()
  if (!existsSync(dir)) return cards
  for (const file of readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
    try {
      const card = readJson(join(dir, file))
      const unit = String(card?.unit ?? file.replace(/\.json$/, ''))
      cards.set(unit, { card, file: `${CARDS}/${file}` })
    } catch (error) { cards.set(file.replace(/\.json$/, ''), { card: null, file: `${CARDS}/${file}`, error: error.message }) }
  }
  return cards
}

/** The model of the report: the figures, the areas, the phases, the cards, the decisions, the placeholders. */
export function modelOf(root, { lang = 'it', program = null } = {}) {
  const potential = readJson(resolve(root, 'docs/program/potential.json'))
  if (!potential) throw new Error('docs/program/potential.json: no such file (the potential of the analysis, written by its report step)')
  const exported = readJson(resolve(root, RECORDED)) ?? null
  const recorded = recordedOf(potential, exported)
  const objects = recorded.objects
  const words = key => WORDS[key][lang]
  const cards = loadCards(root)
  // the functional units: the unit of an object, else the object itself
  const unitOf = o => o.unit ?? `${o.type} ${o.name}`
  const units = new Map()
  for (const o of objects) {
    const key = unitOf(o)
    if (!units.has(key)) units.set(key, [])
    units.get(key).push(o)
  }
  // the rate of a person-day, from the settings of the configurator (the export): the cost in euro, else no cost
  const rate = Number(exported?.rate?.personDayRate ?? exported?.personDayRate) > 0 ? Number(exported?.rate?.personDayRate ?? exported?.personDayRate) : null
  const euro = value => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { style: 'currency', currency: exported?.rate?.currency ?? 'EUR', maximumFractionDigits: 0 }).format(value)
  // the part of the people with Nova (PO 4/12/2026): recorded by the configurator, measured on the closed waves when there
  // are enough, else the prudent 35% of the settings
  const share = Number(exported?.peopleShare?.share) > 0 ? Number(exported.peopleShare.share) : 0.35
  const shareWaves = Number(exported?.peopleShare?.waves) || 0
  const days = lang === 'it' ? 'giorni persona' : 'person-days'
  // the traditional estimate (manual work, the model of the estimate) and the one with Nova, `part` of it to the people
  const effort = (list, part = 1) => {
    const low = sum(list, 'effortLowPd'), high = sum(list, 'effortHighPd')
    // to a tenth, half up (3 × 0,35 is 1,05, not the 1,0499… of the floating point)
    const novaLow = Math.round(low * part * 10 + 1e-9) / 10, novaHigh = Math.round(high * part * 10 + 1e-9) / 10
    return { low, high, display: `${rangeOf(low, high, lang)} ${days}`, cost: rate ? `${euro(low * rate)}–${euro(high * rate)}` : null,
      nova: { low: novaLow, high: novaHigh, display: `${rangeOf(novaLow, novaHigh, lang)} ${days}`, cost: rate ? `${euro(novaLow * rate)}–${euro(novaHigh * rate)}` : null } }
  }
  const decisions = (readJson(resolve(root, DECISIONS)) ?? []).filter(d => d && typeof d === 'object')
  // the first shared decision that holds a unit, by its number in the report
  const decisionOf = unit => { const n = decisions.findIndex(d => (d.units ?? []).includes(unit)); return n < 0 ? null : n + 1 }
  // the functional name of an area (docs/program/areas.json: { "<package>": "Finanza e contabilità" or { it, en } })
  const areaNames = readJson(resolve(root, AREAS)) ?? {}
  const areaName = pkg => { const n = areaNames[pkg]; return typeof n === 'string' ? n : n?.[lang] ?? null }
  const unitRows = [...units.entries()].map(([unit, list]) => {
    const route = list.find(o => o.route)?.route ?? null
    const packages = [...new Set(list.map(o => o.package).filter(Boolean))]
    const entry = cards.get(unit)
    const review = list.find(o => o.review)?.review ?? null
    const decision = decisionOf(unit)
    const phase = phaseOf({ route, review, decision, card: entry?.card })
    return { unit, packages, area: packages[0] ?? (lang === 'it' ? '(senza package)' : '(no package)'), objects: list, route, phase, decision,
      routeName: words('route')[route ?? 'none'] ?? route, review,
      levelNow: worst(list.map(o => o.levelNow)), levelTarget: worst(list.map(o => o.levelReachable)), effort: effort(list, sharedPhase(phase) ? share : 1),
      card: entry?.card ?? null, cardError: entry?.error ?? null }
  }).sort((a, b) => a.area.localeCompare(b.area) || a.unit.localeCompare(b.unit))
  // the code to retire has no target level (independent review of 4/12/2026, point 5): its own count
  const retired = new Set(unitRows.filter(u => u.phase === 'RETIRE').flatMap(u => u.objects))
  const targetOf = list => ({ ...count(list.filter(o => !retired.has(o)), 'levelReachable'), RETIRE: list.filter(o => retired.has(o)).length })
  const areas = [...new Set(unitRows.map(u => u.area))].map(area => {
    const list = objects.filter(o => (unitRows.find(u => u.objects.includes(o))?.area) === area)
    return { area, name: areaName(area), label: areaName(area) ? `${areaName(area)} (${area})` : area, objects: list.length, units: unitRows.filter(u => u.area === area).length, today: count(list, 'levelNow'),
      target: targetOf(list), effort: effort(list) }
  })
  const phases = PHASES.map(phase => {
    const list = unitRows.filter(u => u.phase === phase)
    const all = list.flatMap(u => u.objects)
    return { phase, label: words('phase')[phase], units: list.length, objects: all.length, effort: effort(all, sharedPhase(phase) ? share : 1) }
  })
  // how many units each shared decision lets into a wave
  for (const [n, d] of decisions.entries()) d.unlocks = unitRows.filter(u => u.phase === 'AFTER_DECISION' && u.decision === n + 1).map(u => u.unit)
  const today = count(objects, 'levelNow'), target = targetOf(objects)
  const total = effort(objects)
  // the total with Nova: the sum of the phases, each with its part of the people
  const novaLow = Math.round(phases.reduce((s, p) => s + p.effort.nova.low, 0) * 10) / 10, novaHigh = Math.round(phases.reduce((s, p) => s + p.effort.nova.high, 0) * 10) / 10
  total.nova = { low: novaLow, high: novaHigh, display: `${rangeOf(novaLow, novaHigh, lang)} ${days}`, cost: rate ? `${euro(novaLow * rate)}–${euro(novaHigh * rate)}` : null }
  const saving = { low: Math.round((total.low - novaLow) * 10) / 10, high: Math.round((total.high - novaHigh) * 10) / 10 }
  saving.display = `${rangeOf(saving.low, saving.high, lang)} ${days}`
  // the recommendations by approach, for the summary
  // the ATC findings of Clean Core and the designed solution of each group (PO 4/12/2026)
  const atc = atcOf(root, { share, lang })
  const recommended = Object.fromEntries(APPROACHES.map(k => [k, unitRows.filter(u => u.card?.recommendation?.kind === k).length]))
  const values = {
    objects: objects.length, units: units.size, 'effort.low': numberOf(total.low, lang), 'effort.high': numberOf(total.high, lang),
    'effort.range': total.display, 'nova.range': total.nova.display, 'saving.range': saving.display, highest: recorded.highest, decisions: decisions.length,
    'share.percent': `${Math.round(share * 100)}%`, 'atc.total': atc.total, 'atc.cleanCore': atc.findings.length, 'atc.groups': atc.groups.length,
    ...Object.fromEntries(LEVELS.flatMap(l => [[`today.${l}`, today[l]], [`target.${l}`, target[l]]])),
    'today.AB': today.A + today.B, 'target.AB': target.A + target.B,
    ...Object.fromEntries(areas.flatMap(a => [[`area.${a.area}.objects`, a.objects], [`area.${a.area}.units`, a.units],
      [`area.${a.area}.effort`, a.effort.display], ...LEVELS.map(l => [`area.${a.area}.target.${l}`, a.target[l]])])),
    ...Object.fromEntries(phases.flatMap(p => [[`phase.${p.phase}.units`, p.units], [`phase.${p.phase}.objects`, p.objects], [`phase.${p.phase}.effort`, p.effort.display],
      [`phase.${p.phase}.nova`, p.effort.nova.display]]))
  }
  // the short analysis after the release upgrade of an adaptation (PO 5/12/2026, D3): the export names the linked program
  const linked = exported?.potentialOf && typeof exported.potentialOf === 'object' ? exported.potentialOf : null
  const brief = linked && (linked.title || linked.ID) ? { program: String(linked.title ?? linked.ID) } : null
  return { lang, program, brief, release: potential.releaseDetail ?? potential.release ?? null, simulation: Boolean(potential.simulation),
    confidence: potential.confidence ?? null, rate, share, shareWaves, saving, recommended, source: recorded.source, highest: recorded.highest, objects: objects.length, unitsCount: units.size,
    today, target, effort: total, areas, phases, units: unitRows, decisions, atc,
    assumptions: assumptionsOf(potential, readJson(resolve(root, 'docs/program/assumptions.json'))), routes: recorded.routes, routesHead: recorded.routesHead,
    routeNotes: recorded.routeNotes, excluded: recorded.excluded ?? [], values, fingerprint: fingerprintOf({ potential, exported, cards: [...cards.entries()].map(([k, v]) => [k, v.card]), decisions, areaNames,
      atc: { findings: readJson(resolve(root, FINDINGS)), solutions: readJson(resolve(root, SOLUTIONS)) } }) }
}

/** The assumptions and the points not checked of the analysis: one list of { kind, text }. */
function assumptionsOf(potential, file) {
  const list = []
  const add = (kind, item) => {
    const textOf = typeof item === 'string' ? item : item?.text ?? [item?.what, item?.why].filter(Boolean).join(': ')
    if (textOf) list.push({ kind: item?.kind === 'NOT_CHECKED' ? 'NOT_CHECKED' : kind, text: textOf })
  }
  for (const a of [...(Array.isArray(potential?.assumptions) ? potential.assumptions : []), ...(Array.isArray(file) ? file : [])]) add('ASSUMPTION', a)
  for (const u of Array.isArray(potential?.unchecked) ? potential.unchecked : []) add('NOT_CHECKED', u)
  return list
}

// ---- the checks of the text the agent writes

/** What a client must not read: names of steps, files and paths, codes of the routes, internal tools and references. */
export const JARGON = [
  [/\b(?:CC|CR|CRW|CCW|DM|MOD|IMPORT)_[A-Z][A-Z0-9_]+\b/, 'name of a step'],
  [/\bA-0\d\b/, 'internal code of a review'],
  [/(?:^|[\s(])(?:docs|discover-raw|research|estimate|perimeter-raw|src)\/[\w./-]+/, 'path of a file'],
  [/\b[\w-]+\.(?:md|json|jsonl|drawio|ya?ml|abap|xml)\b/, 'name of a file'],
  [/\b(?:A_RETAIN|ON_STACK_LEVEL_A|B_KEEP_PRIVATE|ANY_TO_RESEARCH|ANY_TO_REMOVED|WRAPPER_CLASSIC|WRAPPER_INTERNAL|STANDARD_FIRST|KEY_USER_LEVEL_A|MECHANICAL_REMEDIATION|CUSTOM_API_RELEASE)\b/, 'code of a route'],
  [/\b(?:nova-researcher|nova-config|program-docs|Nova ARC-1|the Lead|il Lead)\b/i, 'internal tool'],
  [/§\s?\d|\bR\d+ Q\d+\b|\bRV Q\d\b/, 'internal reference'],
  [/\b(?:TODO|TBD|FIXME|lorem ipsum)\b/i, 'placeholder text'],
  // the notes of the work of Nova are not for the customer (independent review of 4/12/2026, point 10)
  [/\b(?:pilota|pilot)\b[^.]{0,20}\bNova\b|\bNova\b[^.]{0,20}\b(?:pilota|pilot)\b|\b(?:del|dal|nel|al) pilota\b|\b(?:of|by|in) the pilot\b|incoerenz[ae] del registro|register inconsistenc/i, 'internal note']
]
/** A number of the analysis written by hand: objects, units, levels with a count, person-days. */
export const HAND_NUMBER = /(?:\b\d+(?:[.,]\d+)?\s*(?:[-–]\s*\d+(?:[.,]\d+)?\s*)?(?:oggett[oi]|objects?|unità|units?|gg-p|giorni[- ]persona|person[- ]days?|PD)\b)|(?:\b[ABCD]\s\d+\b(?!\s*\)))/i

/** The problems of a text the agent wrote: `where` names it in the lines. */
export function textProblems(text, where) {
  const plain = String(text ?? '').replace(/\{\{[^}]+\}\}/g, '')
  const problems = []
  for (const [re, what] of JARGON) {
    const m = re.exec(plain)
    if (m) problems.push(`${where}: ${what} in the text for the client: "${m[0].trim()}"`)
  }
  const n = HAND_NUMBER.exec(plain)
  if (n) problems.push(`${where}: number written by hand, "${n[0].trim()}": take it from the data with a placeholder ({{objects}}, {{target.A}}, {{effort.range}}…)`)
  return problems
}

const filled = value => typeof value === 'string' ? value.trim().length > 0 : Array.isArray(value) ? value.some(filled) : Boolean(value)
/** The problems of the card of a unit: missing, incomplete, jargon, numbers by hand. */
export function cardProblems(unit) {
  const where = `card ${unit.unit}`
  if (unit.cardError) return [`${where}: not JSON (${unit.cardError})`]
  const c = unit.card
  if (!c) return [`${where}: missing: write ${CARDS}/${unit.unit}.json (references/client-report.md)`]
  const problems = []
  for (const [field, value] of [['title', c.title], ['functional', c.functional], ['technical', c.technical], ['asIs.why', c.asIs?.why],
    ['toBe.where', c.toBe?.where], ['toBe.how', c.toBe?.how], ['toBe.when', c.toBe?.when], ['recommendation.why', c.recommendation?.why]])
    if (!filled(value)) problems.push(`${where}: ${field} is empty`)
  for (const kind of APPROACHES) {
    const a = (c.approaches ?? []).find(x => x?.kind === kind)
    if (!a) { problems.push(`${where}: the approach ${kind} is missing (every card weighs the four)`); continue }
    if (a.applicable === false) { if (!filled(a.why)) problems.push(`${where}: ${kind} does not apply, but why is not said`); continue }
    for (const field of ['summary', 'pros', 'cons', 'effort', 'risk']) if (!filled(a[field])) problems.push(`${where}: ${kind}.${field} is empty`)
  }
  if (!APPROACHES.includes(c.recommendation?.kind)) problems.push(`${where}: recommendation.kind is one of ${APPROACHES.join(', ')}`)
  // a single case is only what a program cannot do (PO 4/12/2026): its reason, or the shared decision that holds it
  if (unit.phase === 'SINGLE' && !filled(c.singleReason))
    problems.push(`${where}: a single case without singleReason: say why a Clean Core program cannot do it (level D, sensitive area, a dependency no wave solves, a test that cannot be automated…), or name the shared decision that holds it in decisions.json`)
  if (!filled(c.sources)) problems.push(`${where}: sources is empty: say where each statement comes from`)
  // the ranking of the options (PO 4/12/2026, point 7): every option scored on every criterion, the first the recommendation,
  // why it beats the second, what would reverse it, what SAP says, why this conclusion
  for (const a of (c.approaches ?? []).filter(a => a && typeof a === 'object')) {
    // the retirement is verified by the decommissioning program, never scored; the standard only with its SAP function
    if (a.kind === 'RETIRE') { if (a.scores) problems.push(`${where}: RETIRE has scores: the retirement is verified by the decommissioning program, not scored in the analysis`); continue }
    if (a.kind === 'STANDARD' && !standardFunctionOf(a)) {
      if (a.scores) problems.push(`${where}: STANDARD has scores without standardFunction: name the SAP function that covers the need (name, kind APP, TRANSACTION or PROCESS, release, source with ref), or leave it without scores`)
      if (c.recommendation?.kind === 'STANDARD') problems.push(`${where}: the back to standard is recommended without standardFunction: name the SAP function, with its source`)
      continue
    }
    if (!a.scores) { problems.push(`${where}: ${a.kind}: no scores: score every option on the criteria of the method`); continue }
    for (const [key] of CRITERIA) if (scoreOf(a.scores[key]) === null) problems.push(`${where}: ${a.kind}: the criterion ${key} has no score from 1 to 5`)
  }
  const ranking = rankingOf(c)
  if (ranking.length && ranking.every(r => r.complete) && c.recommendation?.kind && c.recommendation.kind !== 'RETIRE' && ranking[0].approach.kind !== c.recommendation.kind)
    problems.push(`${where}: the first of the ranking (${ranking[0].approach.kind}) is not the recommendation (${c.recommendation.kind})`)
  for (const field of ['firstVsSecond', 'reversal', 'reasoning']) if (!filled(c[field])) problems.push(`${where}: ${field} is empty`)
  if (!(c.sap ?? []).some(r => r && filled(r.ref) && filled(r.says) && filled(r.why) && Object.keys(SAP_REF).includes(r.type)))
    problems.push(`${where}: sap has no source: at least one SAP reference with type (${Object.keys(SAP_REF).join(', ')}), ref, says and why`)
  problems.push(...textProblems(JSON.stringify(c, (k, v) => k === 'sources' || k === 'unit' || k === 'kind' ? undefined : v), where))
  return problems
}

// ---- the document

const MARK = key => [`<!-- author:${key}:start -->`, `<!-- author:${key}:end -->`]
const part = (kept, key, hint) => `<!-- ${hint} -->\n${MARK(key)[0]}\n${kept.get(key) ? `${kept.get(key)}\n` : ''}${MARK(key)[1]}`
const list = items => items.filter(filled).map(i => `- ${String(i).trim()}`).join('\n')
const levelLabel = (level, lang) => level === 'UNKNOWN' ? (lang === 'it' ? 'da verificare' : 'to verify') : level

// ---- the volumes of a large analysis (giro 11, lotto 6, PO 6/12/2026 D5; contract §4.3 of
// docs/plans/2026-12-06-lotto-6-grandi-volumi.md): above VOLUME_UNITS units the report is a summary volume
// (client-report.md, no cards) and one volume per area (client-report-<area>.md, its data and its charts beside it)

/** The units above which the client report of an analysis is split into volumes (D5). */
export const VOLUME_UNITS = 150
/** The name of the file of an area: its package in lower case, every character not a letter or a digit a «-». */
export const slugOf = pkg => String(pkg ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'area'
/** The pattern of the file of a volume in docs/program. */
export const VOLUME_FILE = /^client-report-(.+)\.md$/
/** The volumes of the report: [] below the threshold, else one per area, numbered from 2 (the summary is the first). */
export function volumesOf(m) {
  if (m.brief || m.units.length <= VOLUME_UNITS) return []
  const used = new Set()
  return m.areas.map((a, n) => {
    const base = slugOf(a.area)
    let slug = base
    for (let k = 2; used.has(slug); k++) slug = `${base}-${k}`
    used.add(slug)
    return { number: n + 2, area: a.area, label: a.label, slug, file: `client-report-${slug}.md`, document: `docs/program/client-report-${slug}.md`,
      dataFile: `docs/program/client-report-${slug}.json`, charts: `docs/program/charts/${slug}`, units: a.units, objects: a.objects }
  })
}

/** The Markdown of the client report: { text, data }. `existing` is the document as it is, for its authored parts. */
export function clientDocument(m, { existing = null, diagrams = [] } = {}) {
  if (m.brief) return briefDocument(m, { existing })
  const lang = m.lang
  const t = (it, en) => lang === 'it' ? it : en
  const kept = authoredOf(existing)
  const volumes = volumesOf(m)
  const words = key => WORDS[key][lang]
  const unverified = t('non verificato', 'not verified')
  const levelsRow = counts => LEVELS.map(l => counts[l] ?? 0)
  const levelsHead = [...LEVELS.map(l => levelLabel(l, lang)).map(l => l.length === 1 ? `${t('Livello', 'Level')} ${l}` : l)]
  const sections = []

  // 1. the executive summary: the figures, the charts, what the agent writes
  const bare = text => text.replace(/ (giorni persona|person-days)$/, '')
  const percent = `${Math.round(m.share * 100)}%`
  sections.push([
    // the key figures, large, before the text: the cover of numbers of the summary
    ['```figures', `${m.objects} | ${t('oggetti custom analizzati', 'custom objects analyzed')}`,
      `${m.today.A + m.today.B} → ${m.target.A + m.target.B} | ${t('oggetti ai livelli A e B, oggi → obiettivo', 'objects at levels A and B, today → target')}`,
      `${bare(m.effort.nova.display)} | ${t('giorni persona con WOLF', 'person-days with WOLF')}`,
      `${bare(m.effort.display)} | ${t('giorni persona con l\'approccio tradizionale', 'person-days with the traditional approach')}`,
      `${m.decisions.length} | ${t('decisioni da prendere', 'decisions to take')}`, '```'].join('\n'),
    m.simulation ? `> ${t('Questa è una simulazione: l\'analisi ha letto il sistema senza modificarlo. Le cifre sono stime, da confermare nel programma di refactoring.',
      'This is a simulation: the analysis read the system without changing it. The figures are estimates, to be confirmed in the refactoring program.')}` : '',
    table([t('Indicatore', 'Indicator'), t('Valore', 'Value')], [
      [t('Oggetti custom analizzati', 'Custom objects analyzed'), String(m.objects)],
      [t('Unità funzionali', 'Functional units'), String(m.unitsCount)],
      [t('Oggetti ai livelli A e B, oggi → obiettivo', 'Objects at levels A and B, today → target'), `${m.today.A + m.today.B} → ${m.target.A + m.target.B}`],
      [t('Livello più alto possibile sul sistema', 'Highest level possible on the system'), m.highest ?? unverified],
      // the target of the analysis is A or B (PO 4/12/2026): the units at each, those to confirm in the program
      (() => {
        const aimed = m.units.filter(u => u.phase !== 'RETIRE' && u.phase !== 'NONE')
        const toConfirm = aimed.filter(u => u.objects.some(o => o.review === 'TO_CONFIRM')).length
        return [t('Obiettivo A o B', 'Target A or B'), `${counted(aimed.filter(u => u.levelTarget === 'A').length, 'unità', 'unità', 'unit', 'units', t)} ${t('al livello A', 'at level A')}, ${aimed.filter(u => u.levelTarget === 'B').length} ${t('al livello B', 'at level B')}; ${toConfirm} ${t('da confermare nel programma', 'to confirm in the program')}`]
      })(),
      [t('Impegno con l\'approccio tradizionale (manuale)', 'Effort with the traditional approach (manual)'), m.effort.display],
      [t('Impegno delle persone con WOLF', 'Effort of the people with WOLF'), m.effort.nova.display],
      [t('Risparmio con WOLF', 'Saving with WOLF'), m.saving.display],
      [t('Raccomandazioni per strada', 'Recommendations by approach'), APPROACHES.filter(k => m.recommended[k]).map(k => `${words('approach')[k]}: ${m.recommended[k]}`).join('; ') || unverified],
      // the first choices of the rankings and the close cases (PO 4/12/2026)
      ...(() => {
        const ranked = m.units.filter(u => u.card?.recommendation?.kind !== 'RETIRE').map(u => ({ unit: u.unit, ranking: rankingOf(u.card) })).filter(r => r.ranking.length && r.ranking[0].complete)
        if (!ranked.length) return []
        const firsts = new Map()
        for (const r of ranked) { const name = optionName(r.ranking[0].approach, lang); firsts.set(name, (firsts.get(name) ?? 0) + 1) }
        const close = ranked.filter(r => r.ranking[1]?.complete && r.ranking[0].total - r.ranking[1].total < CLOSE_POINTS).map(r => r.unit)
        const decom = m.units.filter(u => u.phase === 'RETIRE').length
        const standardPossible = m.units.filter(u => (u.card?.approaches ?? []).some(a => a?.kind === 'STANDARD' && standardFunctionOf(a))).length
        return [[t('Da verificare nel programma di decommissioning', 'To check in the decommissioning program'), counted(decom, 'unità', 'unità', 'unit', 'units', t)],
          [t('Ritorno allo standard possibile (funzione standard identificata)', 'Back to standard possible (standard function identified)'), counted(standardPossible, 'unità', 'unità', 'unit', 'units', t)],
          [t('Prima scelta per opzione', 'First choice by option'), [...firsts].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0])).map(([k, v]) => `${k}: ${v}`).join('; ')],
          [t(`Casi vicini (meno di ${CLOSE_POINTS} punti tra prima e seconda)`, `Close cases (less than ${CLOSE_POINTS} points between first and second)`), close.length ? `${close.length}: ${close.join(', ')}` : '0']]
      })(),
      [t('Confidenza della stima', 'Confidence of the estimate'), m.confidence ?? unverified],
      [t('Decisioni da prendere', 'Decisions to take'), String(m.decisions.length)]], [1]),
    part(kept, 'summary', t('sintesi per la direzione: che cosa è emerso, che cosa si raccomanda, perché; i numeri con i segnaposto {{...}}',
      'executive summary: what came out, what is recommended, why; the numbers as placeholders {{...}}')),
    `![${t('Figura 1 – Oggetti per livello Clean Core, oggi e obiettivo', 'Figure 1 – Objects by Clean Core level, today and target')}](charts/levels.png)`
  ])
  // 2. the starting point
  sections.push([
    table([t('Voce', 'Item'), t('Valore', 'Value')], [[t('Sistema e release', 'System and release'), m.release ?? unverified],
      [t('Perimetro', 'Perimeter'), m.areas.map(a => a.label).join('; ')], [t('Oggetti e unità', 'Objects and units'), `${m.objects} · ${m.unitsCount}`],
      // the packages left out of the potential, with the reason (review of giro 9, point 10)
      [t('Package esclusi dal potenziale', 'Packages left out of the potential'), m.excluded.length ? m.excluded.map(e => `${e.package} (${e.reason === 'SETTING'
        ? t('deciso nelle impostazioni', 'decided in the settings') : t('strumenti di WOLF sul sistema, non codice del cliente', 'tools of WOLF on the system, not code of the customer')}; ${counted(e.objects, 'oggetto', 'oggetti', 'object', 'objects', t)})`).join('; ')
        : t('nessuno', 'none')]]),
    part(kept, 'method', t('metodo: fonti lette, controlli fatti, che cosa non si è potuto leggere', 'method: sources read, checks made, what could not be read')),
    // the criteria and the weights of the ranking of the options, the same for every card (PO 4/12/2026)
    t('Ogni scheda classifica le sue opzioni con gli stessi criteri e gli stessi pesi. Ogni criterio ha un punteggio da 1 a 5, dove 5 è il migliore (l\'impegno, il rischio e il costo più bassi valgono 5); il totale è la somma dei punteggi per i pesi, su 100. Un punteggio senza una fonte dell\'analisi è un\'ipotesi da confermare.',
      'Each card ranks its options with the same criteria and the same weights. Each criterion has a score from 1 to 5, 5 the best (the lowest effort, risk and cost are 5); the total is the sum of the scores times the weights, out of 100. A score without a source of the analysis is an assumption to confirm.'),
    table([t('Criterio', 'Criterion'), t('Peso', 'Weight')], CRITERIA.map(([key, weight]) => [CRITERIA_NAMES[lang][key], String(weight)]), [1])
  ])
  // 3. the levels
  sections.push([
    table([t('Livello', 'Level'), t('Oggi', 'Today'), t('Obiettivo', 'Target')], [...LEVELS.map(l => [levelLabel(l, lang), String(m.today[l]), String(m.target[l])]),
      ...(m.target.RETIRE ? [[t('Ritiro', 'Retirement'), '—', String(m.target.RETIRE)]] : [])], [1, 2]),
    t('Per area, gli oggetti per livello obiettivo:', 'By area, the objects by target level:'),
    table([t('Area', 'Area'), t('Unità', 'Units'), t('Oggetti', 'Objects'), ...levelsHead], m.areas.map(a => [a.label, String(a.units), String(a.objects), ...levelsRow(a.target).map(String)]),
      [1, 2, 3, 4, 5, 6, 7]),
    `![${t('Figura 2 – Oggetti per area e livello obiettivo', 'Figure 2 – Objects by area and target level')}](charts/areas.png)`
  ])
  // 4. the ATC findings of Clean Core: only the use of SAP, each group with its designed solution (PO 4/12/2026)
  const REF = { HELP: 'SAP Help Portal', NOTE: t('Nota SAP', 'SAP Note'), SIMPLIFICATION_ITEM: 'Simplification Item', CR: 'Cloudification Repository',
    API_HUB: 'SAP Business Accelerator Hub', GUIDE: t('Guida SAP', 'SAP guide') }
  const atcNumber = sections.length + 1
  sections.push(!m.atc.present ? [t('I rilievi ATC dell\'analisi non sono stati esportati: il capitolo si scrive quando ci sono.', 'The ATC findings of the analysis were not exported: the chapter is written when they are there.')] : [
    t(`Dei ${m.atc.total} rilievi ATC della variante ${m.atc.variant ?? t('dell\'analisi', 'of the analysis')}, ${m.atc.findings.length} riguardano il Clean Core: l'uso di oggetti SAP non rilasciati, di API classiche o interne, di istruzioni critiche, di oggetti deprecati. ${m.atc.outside} ${m.atc.outside === 1 ? 'resta' : 'restano'} fuori: qualità, prestazioni o readiness della conversione, che non cambiano il livello Clean Core e che il programma tratta a parte.`,
      `Of the ${m.atc.total} ATC findings of the variant ${m.atc.variant ?? 'of the analysis'}, ${m.atc.findings.length} are about Clean Core: the use of SAP objects not released, of classic or internal APIs, of critical statements, of deprecated objects. ${m.atc.outside} stay out: quality, performance or readiness of the conversion, which do not change the Clean Core level and which the program handles apart.`),
    t('Per ogni gruppo la soluzione progettata: come si corregge, se SAP offre un quick fix, il successore o l\'API rilasciata, l\'impegno e il riferimento SAP. L\'impegno dei rilievi è già dentro l\'impegno delle unità: spiega da dove viene, non si somma.',
      'For each group the designed solution: how it is corrected, whether SAP offers a quick fix, the released successor or API, the effort and the SAP reference. The effort of the findings is already within the effort of the units: it explains where it comes from, it is not added.'),
    table([t('Gruppo', 'Group'), t('Rilievi', 'Findings'), t('Oggetti', 'Objects'), t('Con quick fix SAP', 'With an SAP quick fix'), t('Tradizionale (manuale)', 'Traditional (manual)'), t('Con WOLF (persone)', 'With WOLF (people)')],
      m.atc.groups.map(g => [g.title ?? g.id, String(g.findings), String(g.objects), String(g.quickfixes), g.effort?.display ?? unverified, g.effort?.nova.display ?? unverified]), [1, 2, 3, 4, 5]),
    ...m.atc.groups.map((g, n) => [
      `### ${atcNumber}.${n + 1} ${g.title ?? g.id}`,
      `**${t('Come si corregge', 'How it is corrected')}:** ${g.pattern ?? unverified}`,
      `**${t('Quick fix SAP', 'SAP quick fix')}:** ${g.quickfix ?? t('nessuno', 'none')}`,
      `**${t('Successore o API rilasciata', 'Released successor or API')}:** ${g.successor ?? unverified}`,
      g.sapObjects.length ? `**${t('Oggetti SAP', 'SAP objects')}:** ${g.sapObjects.join(', ')}` : '',
      (g.references ?? []).length ? `**${t('Riferimenti SAP', 'SAP references')}:**\n\n${list(g.references.map(r => {
        const label = REF[r.type] ?? r.type
        return `**${r.ref}**${String(r.ref).startsWith(label) ? '' : ` (${label})`}: ${r.says ?? ''}${r.why ? ` ${t('Perché conta', 'Why it matters')}: ${r.why}` : ''}`.trim()
      }))}` : ''
    ].filter(Boolean).join('\n\n'))
  ])
  // 5. effort and cost: the traditional estimate (manual work) beside the one with Nova (PO 4/12/2026)
  sections.push([
    t(`Due stime per ogni fase. L'approccio tradizionale è la stima del modello, con il lavoro fatto a mano. Con WOLF le wave e il decommissioning lasciano alle persone il ${percent} di quell'impegno: revisione, test di accettazione, decisioni e approvazione delle change request${m.shareWaves ? `, come misurato su ${m.shareWaves} wave chiuse` : ', un valore prudente finché le wave chiuse non lo misurano'}. I casi singoli e l'adozione dello standard restano alle persone, con l'aiuto degli agenti.`,
      `Two estimates for each phase. The traditional approach is the estimate of the model, with the work done by hand. With WOLF the waves and the decommissioning leave ${percent} of that effort to the people: review, acceptance tests, decisions and approval of the change requests${m.shareWaves ? `, as measured on ${m.shareWaves} closed waves` : ', a prudent value until closed waves measure it'}. The single cases and the adoption of the standard stay with the people, with the help of the agents.`),
    table([t('Fase', 'Phase'), t('Unità', 'Units'), t('Oggetti', 'Objects'), t('Tradizionale (manuale)', 'Traditional (manual)'), t('Con WOLF (persone)', 'With WOLF (people)'),
      ...(m.rate ? [t('Costo tradizionale', 'Traditional cost'), t('Costo con WOLF', 'Cost with WOLF')] : [])],
      [...m.phases.filter(p => p.units).map(p => [p.label, String(p.units), String(p.objects), p.effort.display, p.effort.nova.display, ...(m.rate ? [p.effort.cost, p.effort.nova.cost] : [])]),
        [`**${t('Totale', 'Total')}**`, String(m.units.filter(u => u.phase !== 'NONE').length), String(m.units.filter(u => u.phase !== 'NONE').reduce((s, u) => s + u.objects.length, 0)),
          `**${m.effort.display}**`, `**${m.effort.nova.display}**`, ...(m.rate ? [`**${m.effort.cost}**`, `**${m.effort.nova.cost}**`] : [])]], [1, 2, 3, 4, 5, 6]),
    `**${t('Risparmio con WOLF', 'Saving with WOLF')}:** ${m.saving.display}.`,
    m.rate ? t('Il costo è l\'impegno per la tariffa giornaliera concordata; con WOLF va aggiunta la spesa di WOLF, che il configuratore limita con il tetto di spesa di ogni wave. Non comprende le attese per decisioni e collaudi.',
      'The cost is the effort times the agreed daily rate; with WOLF the spend of WOLF is added, which the configurator caps with the spend cap of each wave. It does not include waiting for decisions and tests.')
      : t('Il costo si ottiene moltiplicando l\'impegno per la tariffa giornaliera concordata nell\'offerta; con WOLF si aggiunge la spesa di WOLF, limitata dal tetto di spesa di ogni wave.',
        'The cost is the effort multiplied by the daily rate agreed in the offer; with WOLF the spend of WOLF is added, capped by the spend cap of each wave.'),
    `![${t('Figura 3 – Impegno per fase', 'Figure 3 – Effort by phase')}](charts/effort.png)`
  ])
  // 5. the roadmap: the waves after each decision, and the decommissioning program for the retirement and the back to standard
  const after = m.decisions.map((d, n) => [n + 1, d]).filter(([, d]) => d.unlocks?.length)
  sections.push([
    list(m.phases.filter(p => p.units || p.phase === 'SETUP').map((p, n) => `**${n + 1}. ${p.label}**${p.units ? ` · ${counted(p.units, 'unità', 'unità', 'unit', 'units', t)}, ${counted(p.objects, 'oggetto', 'oggetti', 'object', 'objects', t)}; ${t('con WOLF', 'with WOLF')} ${p.effort.nova.display}, ${t('tradizionale', 'traditional')} ${p.effort.display}` : ` · ${m.decisions.length} ${t('decisioni', 'decisions')}`}`)),
    after.length ? `${t('Le unità che entrano in wave dopo ogni decisione comune:', 'The units that go into a wave after each shared decision:')}\n\n${list(after.map(([n, d]) => `${t('Dopo la decisione', 'After decision')} ${n} (${d.title}): ${counted(d.unlocks.length, 'unità', 'unità', 'unit', 'units', t)}, ${d.unlocks.join(', ')}`))}` : '',
    m.phases.some(p => ['RETIRE', 'STANDARD'].includes(p.phase) && p.units) ? t('Il ritiro passa dal programma di decommissioning di WOLF («Crea decommissioning» dalla pagina dell\'analisi), con le sue garanzie: uso verificato prima di togliere, quarantena, ripristino possibile. Il ritorno allo standard si fa in due tempi: prima si adotta la funzione standard (processo, configurazione, test di parità), poi il codice custom sostituito si toglie con lo stesso programma di decommissioning.',
      'The retirement goes through the decommissioning program of WOLF («Create decommissioning» from the page of the analysis), with its guarantees: usage verified before removing, quarantine, restore possible. The back to standard happens in two steps: first the standard function is adopted (process, configuration, parity tests), then the replaced custom code is removed with the same decommissioning program.') : '',
    // the units the decommissioning program verifies and those with an identified standard function (PO 5/12/2026)
    (() => {
      const decom = m.units.filter(u => u.phase === 'RETIRE').length
      const standard = m.units.filter(u => (u.card?.approaches ?? []).some(a => a?.kind === 'STANDARD' && standardFunctionOf(a))).length
      return `${t('Da verificare nel programma di decommissioning', 'To check in the decommissioning program')}: ${counted(decom, 'unità', 'unità', 'unit', 'units', t)}. ${t('Ritorno allo standard possibile, con la funzione standard identificata', 'Back to standard possible, with the standard function identified')}: ${counted(standard, 'unità', 'unità', 'unit', 'units', t)}.`
    })(),
    part(kept, 'roadmap', t('roadmap: ordine delle fasi e perché, dipendenze, che cosa si fa prima', 'roadmap: order of the phases and why, dependencies, what comes first')),
    `![${t('Figura 4 – Roadmap', 'Figure 4 – Roadmap')}](charts/roadmap.png)`
  ])
  // the decisions
  const decisionsNumber = sections.length + 1
  sections.push(m.decisions.length ? m.decisions.map((d, n) => [
    `### ${decisionsNumber}.${n + 1} ${d.title}`,
    d.question ?? '',
    d.units?.length ? `**${t('Unità coinvolte', 'Units involved')}:** ${d.units.join(', ')}` : '',
    d.unlocks?.length ? `**${t('Entrano in wave dopo la decisione', 'Go into a wave after the decision')}:** ${counted(d.unlocks.length, 'unità', 'unità', 'unit', 'units', t)}` : '',
    d.options?.length ? list(d.options.map(o => typeof o === 'string' ? o : `**${o.name}**: ${o.text ?? ''}`)) : '',
    d.recommendation ? `**${t('Raccomandazione', 'Recommendation')}:** ${d.recommendation}` : '',
    d.owner ? `**${t('Chi decide', 'Who decides')}:** ${d.owner}` : '',
    // a decision two lots took differently (lotto 6): in words, never the name of the lot
    filled(d.conflictWith) ? `**${t('Da armonizzare', 'To harmonize')}:** ${t(`proposta in modo diverso da un'altra parte dell'analisi («${d.conflictWith}»)`, `proposed differently by another part of the analysis («${d.conflictWith}»)`)}${(d.conflictUnits ?? []).length ? ` ${t('per', 'for')} ${d.conflictUnits.join(', ')}` : ''}: ${t('si decide una volta sola per tutte e due.', 'it is decided once for both.')}` : ''
  ].filter(Boolean).join('\n\n')) : [t('Nessuna decisione comune registrata.', 'No shared decision recorded.')])
  // 7. the architecture: AS-IS and TO-BE side by side
  // each pair at full width, AS-IS then TO-BE at the same positions: side by side on a page they could not be read (the
  // PowerPoint shows them side by side, one slide per pair)
  const diagramsNumber = sections.length + 1
  sections.push(diagrams.length ? [
    t('Ogni vista ha due diagrammi con le stesse posizioni e la stessa legenda: prima com\'è oggi (AS-IS), poi come sarà dopo il programma raccomandato (TO-BE). Tra parentesi quadre le fonti di ogni riquadro; in arancio tratteggiato ciò che è dedotto e va confermato.',
      'Each view has two diagrams with the same positions and the same legend: first as it is today (AS-IS), then as it will be after the recommended program (TO-BE). In square brackets the sources of each box; dashed orange what is deduced and to be confirmed.'),
    // the pages of the diagrams in A4 landscape, each diagram on the whole page (PO 4/12/2026)
    '::: landscape',
    ...diagrams.map((d, n) => [
      `### ${diagramsNumber}.${n + 1} ${d.title}`,
      `![${t('Figura', 'Figure')} ${5 + n}a – ${d.title}, AS-IS](${d.asIs})`,
      `![${t('Figura', 'Figure')} ${5 + n}b – ${d.title}, TO-BE](${d.toBe})`
    ].join('\n\n')), ':::'] : [t('I diagrammi AS-IS e TO-BE non ci sono ancora.', 'The AS-IS and TO-BE diagrams are not there yet.')])
  // 8. the cards, by area
  const cardText = u => {
    const c = u.card ?? {}
    const approaches = APPROACHES.map(kind => (c.approaches ?? []).find(a => a?.kind === kind) ?? { kind, applicable: null })
    const objectsCell = u.objects.map(o => `${o.type} ${o.name}`).join(', ')
    return [
      `### ${u.unit}${c.title ? ` · ${c.title}` : ''}`,
      table([t('Voce', 'Item'), t('Valore', 'Value')], [
        [t('Oggetti', 'Objects'), objectsCell], [t('Package', 'Package'), u.packages.join(', ')],
        [t('Livello oggi → obiettivo', 'Level today → target'), `${levelLabel(u.levelNow, lang)} → ${levelLabel(u.levelTarget, lang)}`],
        [t('Strada', 'Route'), u.routeName],
        [t('Fase della roadmap', 'Roadmap phase'), u.phase === 'AFTER_DECISION' ? `${words('phase')[u.phase]}: ${t('dopo la decisione', 'after decision')} ${u.decision} (${m.decisions[u.decision - 1]?.title ?? ''})` : words('phase')[u.phase]],
        ...(u.phase === 'SINGLE' ? [[t('Perché è un caso singolo', 'Why it is a single case'), c.singleReason ?? unverified]] : []),
        [t('Impegno tradizionale (manuale)', 'Traditional effort (manual)'), u.effort.display], [t('Impegno delle persone con WOLF', 'Effort of the people with WOLF'), u.effort.nova.display],
        [t('Priorità', 'Priority'), c.toBe?.priority ?? unverified],
        [t('Revisione', 'Review'), u.review ? words('review')[u.review] : unverified]]),
      `**${t('Analisi funzionale', 'Functional analysis')}.** ${c.functional ?? unverified}`,
      `**${t('Analisi tecnica', 'Technical analysis')}.** ${c.technical ?? unverified}`,
      `**AS-IS.** ${c.asIs?.why ?? unverified}`,
      c.asIs?.findings?.length ? list(c.asIs.findings) : '',
      (() => {
        // the Clean Core findings of the objects of the unit, by group, with the designed solution
        const own = u.objects.flatMap(o => m.atc.byObject.get(`${o.type} ${o.name}`.toUpperCase()) ?? [])
        if (!own.length) return ''
        const lines = m.atc.groups.filter(g => own.some(f => f.group === g.id)).map(g => {
          const mine = own.filter(f => f.group === g.id), quick = mine.filter(f => f.quickfix).length
          return `${g.title ?? g.id}: ${counted(mine.length, 'rilievo', 'rilievi', 'finding', 'findings', t)}${quick ? `, ${quick} ${t('con quick fix SAP', 'with an SAP quick fix')}` : ''}. ${g.pattern ?? ''}`.trim()
        })
        const loose = own.filter(f => !f.group).length
        if (loose) lines.push(`${counted(loose, 'rilievo', 'rilievi', 'finding', 'findings', t)} ${t('senza una soluzione progettata', 'without a designed solution')}`)
        return `**${t('Rilievi ATC Clean Core', 'Clean Core ATC findings')}:**\n\n${list(lines)}`
      })(),
      `**TO-BE.** ${[c.toBe?.where, c.toBe?.how].filter(Boolean).join(' ') || unverified} ${c.toBe?.when ? `${t('Quando', 'When')}: ${c.toBe.when}` : ''}`.trim(),
      c.toBe?.prerequisites?.length ? `**${t('Prerequisiti', 'Prerequisites')}:**\n\n${list(c.toBe.prerequisites)}` : '',
      u.phase === 'STANDARD' ? t('Si fa in due tempi: prima si adotta la funzione standard (processo, configurazione, test di parità), poi il codice custom sostituito si toglie con il programma di decommissioning di WOLF.',
        'It happens in two steps: first the standard function is adopted (process, configuration, parity tests), then the replaced custom code is removed with the decommissioning program of WOLF.')
        : u.phase === 'RETIRE' ? [t('Il ritiro passa dal programma di decommissioning di WOLF: uso verificato prima di togliere, quarantena, ripristino possibile.',
          'The retirement goes through the decommissioning program of WOLF: usage verified before removing, quarantine, restore possible.'),
          // without usage data a retirement is a signal of no use, never a proven one (independent review of 4/12/2026, point 5)
          (c.sources ?? []).includes('USAGE') ? '' : t('Senza dati d\'uso è un segnale di non uso, con le prove della scheda (versioni, chiamanti, controllo di sintassi, Simplification Item): il programma di decommissioning lo verifica sui dati d\'uso prima di togliere.',
            'Without usage data it is a signal of no use, with the proofs of the card (versions, callers, syntax check, Simplification Item): the decommissioning program verifies it on the usage data before removing.')].filter(Boolean).join(' ') : '',
      `**${t('Le strade possibili', 'The possible approaches')}**`,
      // one approach per block, across the page: pros and cons side by side, effort and risk below; a discarded one says why
      ...approaches.map(a => {
        const recommended = c.recommendation?.kind === a.kind
        const state = a.applicable === false ? t('scartata', 'discarded') : a.applicable === null ? unverified : recommended ? t('raccomandata', 'recommended') : t('possibile', 'possible')
        const head = `**${words('approach')[a.kind]} · ${state}.**`
        if (a.applicable === false) return `${head} ${a.why ?? unverified}`
        if (a.applicable === null) return `${head} ${t('La scheda non valuta questa strada.', 'The card does not weigh this approach.')}`
        const pros = a.pros ?? [], cons = a.cons ?? []
        return [`${head} ${a.summary ?? ''}`.trim(),
          table([t('Pro', 'Pros'), t('Contro', 'Cons')], Array.from({ length: Math.max(pros.length, cons.length, 1) }, (_, i) => [pros[i] ?? '', cons[i] ?? ''])
            .map(([pro, con]) => [pro || '—', con || '—'])),
          `${t('Impegno', 'Effort')}: ${a.effort ?? unverified} · ${t('Rischio', 'Risk')}: ${a.risk ?? unverified}`].join('\n\n')
      }),
      // the ranking of the options (PO 4/12/2026, point 7): the scores, the total, the position; an assumption marked
      ...(() => {
        const ranking = rankingOf(c)
        if (!ranking.length) return []
        const guess = ranking.some(r => r.sources.some((s, i) => !s && r.scores[i] !== null))
        const cell = (r, i) => r.scores[i] === null ? '—' : `${r.scores[i]}${r.sources[i] ? '' : '*'}`
        const sourced = ranking.map(r => [optionName(r.approach, lang), CRITERIA.map(([key], i) => r.sources[i] ? `${CRITERIA_NAMES[lang][key]} ${r.scores[i]}: ${r.sources[i]}` : null).filter(Boolean)])
          .filter(([, list]) => list.length)
        return [`**${t('Classifica delle opzioni', 'Ranking of the options')}**`,
          table([t('Pos.', 'Pos.'), t('Opzione', 'Option'), ...CRITERIA_SHORT[lang], t('Totale', 'Total')],
            ranking.map((r, n) => [String(n + 1), optionName(r.approach, lang), ...CRITERIA.map((_, i) => cell(r, i)), r.total === null ? '—' : String(r.total)]), [0, 2, 3, 4, 5, 6, 7, 8, 9]),
          guess ? t('\\* ipotesi da confermare: punteggio senza una fonte dell\'analisi.', '\\* assumption to confirm: a score without a source of the analysis.') : '',
          sourced.length ? `**${t('Fonti dei punteggi', 'Sources of the scores')}:**\n\n${list(sourced.map(([name, l]) => `${name}: ${l.join('; ')}`))}` : '',
          ...(() => {
            const standard = (c.approaches ?? []).find(a => a?.kind === 'STANDARD'), f = standardFunctionOf(standard)
            const kind = { APP: t('app', 'app'), TRANSACTION: t('transazione', 'transaction'), PROCESS: t('processo', 'process') }
            const retire = (c.approaches ?? []).find(a => a?.kind === 'RETIRE')
            return [f ? `${t('Funzione standard', 'Standard function')}: ${f.name} (${kind[f.kind]}, ${f.release}; ${f.source.ref})`
              : `**${t('Ritorno allo standard', 'Back to standard')}:** ${t('nessuna funzione standard identificata.', 'no standard function identified.')}`,
              c.recommendation?.kind === 'RETIRE' || retire?.applicable === true
                ? `**${t('Ritiro', 'Retirement')}:** ${t('candidata alla verifica nel programma di decommissioning, con uso verificato, quarantena e ripristino; l\'analisi non lo valuta con punteggi.', 'candidate for the check in the decommissioning program, with usage verified, quarantine and restore; the analysis does not score it.')}` : '']
          })(),
          c.firstVsSecond ? `**${t('Perché la prima batte la seconda', 'Why the first beats the second')}.** ${c.firstVsSecond}` : '',
          c.reversal ? `**${t('Che cosa cambierebbe la classifica', 'What would change the ranking')}.** ${c.reversal}` : '']
      })(),
      (c.sap ?? []).length ? `**${t('Cosa dice SAP', 'What SAP says')}:**\n\n${list(c.sap.map(r => {
        const label = SAP_REF[r.type]?.[lang] ?? r.type
        return `**${r.ref}**${String(r.ref).startsWith(label) ? '' : ` (${label})`}: ${r.says ?? ''}${r.why ? ` ${t('Perché conta', 'Why it matters')}: ${r.why}` : ''}${r.reread ? ` ${t('(fonte riletta per il rapporto)', '(source read again for the report)')}` : ''}`.trim()
      }))}` : '',
      c.reasoning ? `**${t('Perché questa conclusione', 'Why this conclusion')}.** ${c.reasoning}` : '',
      `**${t('Raccomandazione', 'Recommendation')}: ${c.recommendation?.kind ? words('approach')[c.recommendation.kind] ?? c.recommendation.kind : unverified}.** ${c.recommendation?.why ?? ''}`.trim(),
      c.unverified?.length ? `**${t('Non verificato', 'Not verified')}:**\n\n${list(c.unverified)}` : '',
      c.sources?.length ? `*${t('Fonti', 'Sources')}: ${c.sources.map(s => words('source')[s] ?? s).join('; ')}.*` : ''
    ].filter(Boolean).join('\n\n')
  }
  // in volumes (D5) the summary lists the volumes, each volume has the cards of its area
  sections.push(volumes.length ? [
    t(`Le analisi con più di ${VOLUME_UNITS} unità hanno un volume per area con le schede delle sue unità; questo è il volume 1, la sintesi.`,
      `The analyses with more than ${VOLUME_UNITS} units have one volume per area with the cards of its units; this is volume 1, the summary.`),
    table([t('Volume', 'Volume'), t('Area', 'Area'), t('Unità', 'Units'), t('Oggetti', 'Objects'), t('Tradizionale (manuale)', 'Traditional (manual)')],
      volumes.map(v => { const a = m.areas.find(x => x.area === v.area); return [`Volume ${v.number}`, v.label, String(a.units), String(a.objects), a.effort.display] }), [2, 3, 4])
  ] : m.areas.map(a => [`### ${t('Area', 'Area')} ${a.label}`,
    `${counted(a.units, 'unità', 'unità', 'unit', 'units', t)}, ${counted(a.objects, 'oggetto', 'oggetti', 'object', 'objects', t)}, ${a.effort.display}.`,
    ...m.units.filter(u => u.area === a.area).map(u => cardText(u).replace(/^### /, '#### '))].join('\n\n')))
  // 9. risks, 10. assumptions, 11. glossary
  sections.push([part(kept, 'risks', t('rischi: probabilità, impatto, come si riducono', 'risks: likelihood, impact, how they are reduced'))])
  // in volumes what the cards could not verify is in the volume of the area
  const doubts = volumes.length ? [] : m.units.flatMap(u => (u.card?.unverified ?? []).map(x => `${u.unit}: ${x}`))
  sections.push([
    m.assumptions.length ? table([t('Tipo', 'Kind'), t('Ipotesi o punto', 'Assumption or point')],
      m.assumptions.map(a => [a.kind === 'NOT_CHECKED' ? t('Non verificato', 'Not verified') : t('Ipotesi da confermare', 'Assumption to confirm'), a.text])) : '',
    doubts.length ? `${t('Dalle schede, quello che non è stato possibile verificare:', 'From the cards, what could not be verified:')}\n\n${list(doubts)}` : '',
    part(kept, 'closing', t('chiusura: che cosa serve per confermare le ipotesi, prossimi passi', 'closing: what is needed to confirm the assumptions, next steps'))
  ])
  sections.push([table([t('Termine', 'Term'), t('Significato', 'Meaning')], GLOSSARY[lang])])

  const text = [
    `<!-- program-docs.mjs client · ${lang} · ${m.fingerprint} · ${t('il testo tra i marcatori author resta a una nuova esecuzione, il resto è riscritto dai dati',
      'the text between the author markers is kept at a new run, the rest is written again from the data')} -->`,
    `# ${t('Analisi Clean Core: rapporto per il cliente', 'Clean Core analysis: client report')}`,
    ...(m.program ? [`**${t('Programma', 'Program')}:** ${m.program}`] : []),
    ...sections.flatMap((body, n) => [`## ${n + 1}. ${n === 8 && volumes.length ? t('Volumi per area', 'Volumes by area') : INDEX[lang][n]}`,
      (Array.isArray(body) ? body : [body]).filter(Boolean).join('\n\n')])
  ].join('\n\n') + '\n'
  if (!volumes.length) return { text, data: { ...dataOf(m), diagrams }, volumes: [] }
  return { text, data: { ...dataOf(m), diagrams, volumes: volumes.map(v => ({ number: v.number, area: v.area, label: v.label, file: v.file, units: v.units, objects: v.objects })) },
    volumes: volumes.map(v => ({ ...v, ...volumeDocument(m, v, cardText) })) }
}

/** The tenth, half up, of a sum (the effort with Nova of an area: the sum of its units). */
const tenth = value => Math.round(value * 10 + 1e-9) / 10

/** The volume of an area: { text, data, specs }, the cards of its units, its figures and its levels (D5). */
function volumeDocument(m, v, cardText) {
  const lang = m.lang
  const t = (it, en) => lang === 'it' ? it : en
  const a = m.areas.find(x => x.area === v.area)
  const units = m.units.filter(u => u.area === v.area)
  const days = t('giorni persona', 'person-days')
  const bare = text => text.replace(/ (giorni persona|person-days)$/, '')
  const novaLow = tenth(units.reduce((s, u) => s + u.effort.nova.low, 0)), novaHigh = tenth(units.reduce((s, u) => s + u.effort.nova.high, 0))
  const nova = { low: novaLow, high: novaHigh, display: `${rangeOf(novaLow, novaHigh, lang)} ${days}` }
  const title = `${t('Analisi Clean Core: rapporto per il cliente', 'Clean Core analysis: client report')}, volume ${v.number}`
  const chart = { name: 'levels', title: t('Oggetti dell\'area per livello Clean Core, oggi e obiettivo', 'Objects of the area by Clean Core level, today and target'),
    series: [{ label: t('Oggi', 'Today'), color: '9AA5B1' }, { label: t('Obiettivo', 'Target'), color: '07838F' }],
    rows: LEVELS.map(l => ({ label: levelLabel(l, lang), values: [a.today[l] ?? 0, a.target[l] ?? 0] })).filter(r => r.values.some(Boolean)) }
  const figures = [{ value: String(a.objects), label: t('oggetti custom dell\'area', 'custom objects of the area') },
    { value: String(a.units), label: t('unità funzionali', 'functional units') },
    { value: `${(a.today.A ?? 0) + (a.today.B ?? 0)} → ${(a.target.A ?? 0) + (a.target.B ?? 0)}`, label: t('oggetti ai livelli A e B, oggi → obiettivo', 'objects at levels A and B, today → target') },
    { value: bare(nova.display), label: t('giorni persona con WOLF', 'person-days with WOLF') }]
  const doubts = units.flatMap(u => (u.card?.unverified ?? []).map(x => `${u.unit}: ${x}`))
  const unitsHead = [t('Unità', 'Unit'), t('Che cosa fa', 'What it does'), t('Livello', 'Level'), t('Con WOLF', 'With WOLF')]
  const unitsRows = units.map(u => [u.unit, u.card?.title ?? t('non verificato', 'not verified'), `${levelLabel(u.levelNow, lang)} → ${levelLabel(u.levelTarget, lang)}`, u.effort.nova.display])
  const sections = [
    [t('L\'area in sintesi', 'The area at a glance'), [
      ['```figures', ...figures.map(f => `${f.value} | ${f.label}`), '```'].join('\n'),
      table([t('Indicatore', 'Indicator'), t('Valore', 'Value')], [
        [t('Unità funzionali', 'Functional units'), String(a.units)], [t('Oggetti custom', 'Custom objects'), String(a.objects)],
        [t('Impegno con l\'approccio tradizionale (manuale)', 'Effort with the traditional approach (manual)'), a.effort.display],
        [t('Impegno delle persone con WOLF', 'Effort of the people with WOLF'), nova.display]], [1]),
      t('Questo volume fa parte del rapporto per il cliente dell\'analisi: la sintesi per la direzione, l\'impegno, la roadmap e le decisioni sono nel volume 1.',
        'This volume is part of the client report of the analysis: the executive summary, the effort, the roadmap and the decisions are in volume 1.')]],
    [t('Livelli dell\'area oggi e obiettivo', 'Levels of the area today and target'), [
      table([t('Livello', 'Level'), t('Oggi', 'Today'), t('Obiettivo', 'Target')], [...LEVELS.map(l => [levelLabel(l, lang), String(a.today[l] ?? 0), String(a.target[l] ?? 0)]),
        ...(a.target.RETIRE ? [[t('Ritiro', 'Retirement'), '—', String(a.target.RETIRE)]] : [])], [1, 2]),
      `![${t('Figura 1', 'Figure 1')} – ${chart.title}](charts/${v.slug}/levels.png)`]],
    [t('Schede delle unità', 'Unit cards'), units.map(u => cardText(u))],
    [t('Punti non verificati', 'Points not verified'), [doubts.length ? list(doubts) : t('Le schede dell\'area non hanno punti non verificati.', 'The cards of the area have no point not verified.')]],
    [t('Glossario', 'Glossary'), [table([t('Termine', 'Term'), t('Significato', 'Meaning')], GLOSSARY[lang])]]
  ]
  const text = [
    `<!-- program-docs.mjs client-volume · ${lang} · ${m.fingerprint} · ${t('scritto dai dati a ogni esecuzione, non si modifica a mano', 'written from the data at every run, not changed by hand')} -->`,
    `# ${title}`,
    ...(m.program ? [`**${t('Programma', 'Program')}:** ${m.program}`] : []),
    `**${t('Area', 'Area')}:** ${v.label}`,
    ...sections.flatMap(([heading, body], n) => [`## ${n + 1}. ${heading}`, body.filter(Boolean).join('\n\n')])
  ].join('\n\n') + '\n'
  const chunks = Array.from({ length: Math.ceil(unitsRows.length / 12) }, (_, i) => unitsRows.slice(i * 12, i * 12 + 12))
  const data = { document: 'client-report-volume', kind: 'client-volume', lang, fingerprint: m.fingerprint, number: v.number, area: v.area, label: v.label, title,
    values: { objects: a.objects, units: a.units, 'effort.range': a.effort.display, 'nova.range': nova.display },
    objects: a.objects, units: a.units, today: a.today, target: a.target, effort: { low: a.effort.low, high: a.effort.high, display: a.effort.display }, nova,
    figures, charts: [chart],
    slides: [{ eyebrow: v.label, heading: t('L\'area in sintesi', 'The area at a glance'), figures: true }, { eyebrow: v.label, heading: chart.title, chart: 'levels' },
      ...chunks.map((rows, i) => ({ eyebrow: `${v.label}${chunks.length > 1 ? ` · ${i + 1}/${chunks.length}` : ''}`, heading: t('Le unità dell\'area', 'The units of the area'), table: { head: unitsHead, rows } }))],
    tables: [{ name: 'units', title: t('Le unità dell\'area', 'The units of the area'), head: unitsHead, rows: unitsRows }],
    cards: units.map(u => ({ unit: u.unit, title: u.card?.title ?? null, levelNow: u.levelNow, levelTarget: u.levelTarget, phase: u.phase, effort: u.effort.display, nova: u.effort.nova.display,
      recommendation: u.card?.recommendation?.kind ?? null })) }
  return { text, data, specs: [chart] }
}

/** The authored parts of the short report after an upgrade (D3). */
export const BRIEF_PARTS = ['summary', 'method', 'closing']
const BRIEF_INDEX = {
  it: ['Sintesi per la direzione', 'Punto di partenza', 'Livelli oggi e raggiungibili', 'Opportunità per area', 'Impegno', 'Prossimi passi', 'Glossario'],
  en: ['Executive summary', 'Starting point', 'Levels today and reachable', 'Opportunities by area', 'Effort', 'Next steps', 'Glossary']
}
/**
 * The short client report of the analysis of the potential after the release upgrade of an adaptation (PO 5/12/2026,
 * D3): the figures, the starting point with the line that it changes neither the register nor the levels of the program,
 * the levels, the opportunities by area, the effort, the next steps and the glossary. No cards and no ranking.
 */
export function briefDocument(m, { existing = null } = {}) {
  const lang = m.lang
  const t = (it, en) => lang === 'it' ? it : en
  const kept = authoredOf(existing)
  const bare = text => text.replace(/ (giorni persona|person-days)$/, '')
  const line = t(`Potenziale dopo l'upgrade del programma ${m.brief.program}: non cambia né il registro né i livelli del programma.`,
    `Potential after the upgrade of the program ${m.brief.program}: it changes neither the register nor the levels of the program.`)
  const sections = [
    [['```figures', `${m.objects} | ${t('oggetti custom letti', 'custom objects read')}`,
      `${m.today.A + m.today.B} → ${m.target.A + m.target.B} | ${t('oggetti ai livelli A e B, oggi → raggiungibili', 'objects at levels A and B, today → reachable')}`,
      `${bare(m.effort.nova.display)} | ${t('giorni persona con WOLF', 'person-days with WOLF')}`, '```'].join('\n'),
    `> ${line}`, part(kept, 'summary', t('sintesi per la direzione: che cosa si guadagnerebbe dopo l\'upgrade; i numeri con i segnaposto {{...}}', 'executive summary: what would be gained after the upgrade; the numbers as placeholders {{...}}')),
    `![${t('Figura 1 – Oggetti per livello Clean Core, oggi e raggiungibili', 'Figure 1 – Objects by Clean Core level, today and reachable')}](charts/levels.png)`],
    [line, table([t('Voce', 'Item'), t('Valore', 'Value')], [[t('Sistema e release', 'System and release'), m.release ?? t('non verificato', 'not verified')],
      [t('Programma collegato', 'Linked program'), m.brief.program], [t('Oggetti letti', 'Objects read'), String(m.objects)]]),
    part(kept, 'method', t('metodo: che cosa si è letto dopo l\'upgrade', 'method: what was read after the upgrade'))],
    [table([t('Livello', 'Level'), t('Oggi', 'Today'), t('Raggiungibile', 'Reachable')], LEVELS.map(l => [levelLabel(l, lang), String(m.today[l]), String(m.target[l])]), [1, 2])],
    [table([t('Area', 'Area'), t('Oggetti', 'Objects'), t('A e B raggiungibili', 'A and B reachable'), t('Impegno', 'Effort')],
      m.areas.map(a => [a.label, String(a.objects), String((a.target.A ?? 0) + (a.target.B ?? 0)), a.effort.display]), [1, 2])],
    [table([t('Stima', 'Estimate'), t('Giorni persona', 'Person-days')], [[t('Approccio tradizionale (manuale)', 'Traditional approach (manual)'), m.effort.display],
      [t('Con WOLF', 'With WOLF'), m.effort.nova.display], [t('Risparmio con WOLF', 'Saving with WOLF'), m.saving.display]])],
    [part(kept, 'closing', t('prossimi passi: se e come portare le opportunità in un programma di refactoring', 'next steps: whether and how to take the opportunities into a refactoring program'))],
    [table([t('Termine', 'Term'), t('Significato', 'Meaning')], GLOSSARY[lang])]
  ]
  const text = [
    `<!-- program-docs.mjs client · ${lang} · ${m.fingerprint} · ${t('il testo tra i marcatori author resta a una nuova esecuzione, il resto è riscritto dai dati',
      'the text between the author markers is kept at a new run, the rest is written again from the data')} -->`,
    `# ${t('Potenziale Clean Core dopo l\'upgrade', 'Clean Core potential after the upgrade')}`,
    ...(m.program ? [`**${t('Programma', 'Program')}:** ${m.program}`] : []),
    ...sections.flatMap((body, n) => [`## ${n + 1}. ${BRIEF_INDEX[lang][n]}`, body.filter(Boolean).join('\n\n')])
  ].join('\n\n') + '\n'
  // the same shape as the other documents, for the page of the analysis (R3 of the E2E round of the client reports)
  const title = t('Potenziale Clean Core dopo l\'upgrade', 'Clean Core potential after the upgrade')
  const figures = [{ value: String(m.objects), label: t('oggetti custom letti', 'custom objects read') },
    { value: `${m.today.A + m.today.B} → ${m.target.A + m.target.B}`, label: t('oggetti ai livelli A e B, oggi → raggiungibili', 'objects at levels A and B, today → reachable') },
    { value: bare(m.effort.nova.display), label: t('giorni persona con WOLF', 'person-days with WOLF') }]
  const charts = [{ name: 'levels', title: t('Oggetti per livello Clean Core, oggi e raggiungibili', 'Objects by Clean Core level, today and reachable'),
    series: [{ label: t('Oggi', 'Today'), color: '9AA5B1' }, { label: t('Raggiungibile', 'Reachable'), color: '07838F' }],
    rows: LEVELS.map(l => ({ label: levelLabel(l, lang), values: [m.today[l], m.target[l]] })).filter(r => r.values.some(Boolean)) }]
  const tables = [{ name: 'areas', title: t('Opportunità per area', 'Opportunities by area'), head: [t('Area', 'Area'), t('Oggetti', 'Objects'), t('A e B raggiungibili', 'A and B reachable'), t('Impegno', 'Effort')],
    rows: m.areas.map(a => [a.label, String(a.objects), String((a.target.A ?? 0) + (a.target.B ?? 0)), a.effort.display]) },
  { name: 'effort', title: t('Impegno', 'Effort'), head: [t('Stima', 'Estimate'), t('Giorni persona', 'Person-days')],
    rows: [[t('Approccio tradizionale (manuale)', 'Traditional approach (manual)'), m.effort.display], [t('Con WOLF', 'With WOLF'), m.effort.nova.display], [t('Risparmio con WOLF', 'Saving with WOLF'), m.saving.display]] }]
  return { text, data: { ...dataOf(m), brief: m.brief, diagrams: [], title, figures, charts, tables } }
}

/** The data of the report beside it: the placeholders, the charts, what the PowerPoint shows. */
export function dataOf(m) {
  return { document: 'client-report', fingerprint: m.fingerprint, lang: m.lang, source: m.source, values: m.values, today: m.today, target: m.target, effort: m.effort,
    highest: m.highest, confidence: m.confidence, release: m.release, simulation: m.simulation, objects: m.objects, units: m.unitsCount,
    share: m.share, shareWaves: m.shareWaves, saving: m.saving, recommended: m.recommended,
    atc: { present: m.atc.present, variant: m.atc.variant ?? null, total: m.atc.total, cleanCore: m.atc.findings.length, outside: m.atc.outside,
      groups: m.atc.groups.map(g => ({ id: g.id, title: g.title, findings: g.findings, objects: g.objects, quickfixes: g.quickfixes, effort: g.effort })) },
    areas: m.areas, phases: m.phases, decisions: m.decisions.map(d => ({ title: d.title, recommendation: d.recommendation ?? null, units: d.units ?? [], unlocks: d.unlocks ?? [] })),
    cards: m.units.map(u => ({ unit: u.unit, title: u.card?.title ?? null, area: u.area, levelNow: u.levelNow, levelTarget: u.levelTarget,
      phase: u.phase, decision: u.decision, effort: u.effort.display, nova: u.effort.nova.display, recommendation: u.card?.recommendation?.kind ?? null })) }
}

export const OUTCOME = 'docs/program/outcome.json'

/**
 * The cards of the units for the page «Esito dell'analisi» of the configurator (PO 5/12/2026, srv/outcome.js
 * reportOutcome): the same model as the report, so that the app and the document never differ. Per unit its area, the
 * ranking with the scores and their sources (the retirement is never scored), the recommendation and why, its ATC
 * findings of Clean Core grouped with their designed solution, its shared decision (open unless decided), the SAP
 * function of a back to the standard with its source, the sources, the dossier and the diagrams.
 */
export function outcomeOf(m, root) {
  const areaTitle = new Map(m.areas.map(a => [a.area, a.name]))
  const solutionOf = g => [g?.pattern, g?.successor].filter(filled).join(' ') || null
  const diagrams = existsSync(resolve(root, 'docs/program/diagrams'))
    ? readdirSync(resolve(root, 'docs/program/diagrams')).filter(f => /^(as-is|to-be)-.+\.png$/.test(f)).sort()
      .map(f => ({ title: f.replace(/\.png$/, ''), path: `docs/program/diagrams/${f}` })) : []
  const units = m.units.map(u => {
    const card = u.card ?? {}
    const ranking = rankingOf(card).map(r => ({
      id: r.approach.kind === 'ON_STACK' && r.approach.level ? `ON_STACK_${r.approach.level}` : r.approach.kind,
      code: r.approach.kind, option: optionName(r.approach, m.lang), level: r.approach.level ?? null, route: r.approach.route ?? null,
      total: r.total, complete: r.complete,
      scores: Object.fromEntries(CRITERIA.map(([key], i) => [key, r.scores[i]]).filter(([, v]) => v !== null)),
      sources: Object.fromEntries(CRITERIA.map(([key], i) => [key, r.sources[i]]).filter(([, v]) => v)) }))
    const keys = new Set(u.objects.map(o => `${o.type} ${o.name}`.toUpperCase()))
    const byGroup = new Map()
    for (const f of m.atc.findings.filter(f => keys.has(String(f.object ?? '').toUpperCase()))) {
      const k = f.group ?? `${f.check}|${f.message}`
      const g = byGroup.get(k) ?? { check: f.check ?? null, message: f.message ?? null, count: 0, priority: f.priority ?? null,
        solution: solutionOf(m.atc.groups.find(x => x.id === f.group)) }
      g.count++
      if (Number(f.priority) < Number(g.priority ?? 99)) g.priority = f.priority
      byGroup.set(k, g)
    }
    const decision = u.decision ? m.decisions[u.decision - 1] : null
    const standard = (card.approaches ?? []).map(standardFunctionOf).find(Boolean) ?? null
    const dossier = `docs/program/objects/${u.unit}.md`
    return { unit: u.unit, title: card.title ?? u.unit, area: u.area, areaTitle: areaTitle.get(u.area) ?? null, ranking,
      recommendation: card.recommendation?.kind ?? null,
      recommendationText: card.recommendation?.kind === 'RETIRE' ? WORDS.approach[m.lang].RETIRE : ranking[0]?.option ?? null, why: card.recommendation?.why ?? card.reasoning ?? null,
      // a single case of the analysis (the reason a program cannot do it in a wave), and the types the card proposes for a
      // development of its own and for one on SAP BTP
      singleReason: card.singleReason ?? null, singleType: card.singleType ?? null, btpType: card.btpType ?? null,
      atcFindings: [...byGroup.values()],
      sharedDecision: decision ? { title: decision.title, open: !(decision.decided === true || decision.status === 'DECIDED') } : null,
      standardFunction: standard ? { name: standard.name, kind: standard.kind, release: standard.release,
        source: { kind: standard.source.type ?? standard.source.kind ?? null, ref: standard.source.ref, title: standard.source.title ?? null } } : null,
      sources: [...(card.sources ?? []).map(s => ({ kind: String(s), title: WORDS.source[m.lang][s] ?? null, ref: null })),
        ...(card.sap ?? []).filter(s => s?.ref).map(s => ({ kind: s.type ?? 'SAP', title: s.says ?? null, ref: s.ref }))],
      // the whole card, kept in the configurator (PO 5/12/2026: the detail of the unit on the page is the card of the report)
      functional: card.functional ?? null, technical: card.technical ?? null,
      asIs: { why: card.asIs?.why ?? null, findings: card.asIs?.findings ?? [] },
      toBe: card.toBe ?? null, firstVsSecond: card.firstVsSecond ?? null, reversal: card.reversal ?? null, reasoning: card.reasoning ?? null,
      unverified: card.unverified ?? [], sap: (card.sap ?? []).filter(s => s?.ref).map(s => ({ type: s.type ?? null, ref: s.ref, says: s.says ?? null, why: s.why ?? null })),
      findings: u.objects.reduce((n, o) => n + (m.atc.byObject.get(`${o.type} ${o.name}`.toUpperCase())?.length ?? 0), 0),
      objectFindings: Object.fromEntries(u.objects.map(o => [`${o.type} ${o.name}`.toUpperCase(), m.atc.byObject.get(`${o.type} ${o.name}`.toUpperCase())?.length ?? 0])),
      dossier: existsSync(resolve(root, dossier)) ? dossier : null,
      asIsDocument: existsSync(resolve(root, 'docs/program/as-is.md')) ? 'docs/program/as-is.md' : null,
      // the diagrams of its area (L1, AS-IS and TO-BE) when there are, else every diagram of the analysis
      diagrams: diagrams.some(d => d.path.toLowerCase().includes(String(u.area).toLowerCase())) ? diagrams.filter(d => d.path.toLowerCase().includes(String(u.area).toLowerCase())) : diagrams }
  })
  // the shared decisions, taken on the page before the sending (PO 5/12/2026)
  const decisions = m.decisions.map(d => ({ title: d.title, question: d.question ?? null, recommendation: d.recommendation ?? null, owner: d.owner ?? null,
    options: (d.options ?? []).map(o => ({ name: o.name, text: o.text ?? null })), units: d.units ?? [],
    // a decision two lots took differently (lotto 6, PO 6/12/2026): «Da decidere», the unit does not go on
    ...(filled(d.conflictWith) ? { conflictWith: String(d.conflictWith) } : {}), ...(filled(d.lot) ? { lot: String(d.lot) } : {}),
    ...(Array.isArray(d.conflictUnits) && d.conflictUnits.length ? { conflictUnits: d.conflictUnits.map(String) } : {}) }))
  return { fingerprint: m.fingerprint, units, decisions }
}

/** The placeholders of a text, resolved from the values of the data: { text, unknown }. */
export function resolvePlaceholders(text, values) {
  const unknown = []
  const out = String(text).replace(/\{\{\s*([A-Za-z][\w.]*)\s*\}\}/g, (all, key) => {
    if (values && Object.hasOwn(values, key)) return String(values[key])
    unknown.push(key)
    return all
  })
  return { text: out, unknown }
}

/** The charts of the client report: there, and made from the data as they are. */
function chartProblems(root, m) {
  const problems = []
  for (const name of ['levels', 'areas', 'effort', 'roadmap']) {
    const xml = readText(resolve(root, `docs/program/charts/${name}.drawio`))
    if (!xml) problems.push(`docs/program/charts/${name}.drawio: missing: run program-docs.mjs client`)
    else if (!xml.includes(`nova-fingerprint="${m.fingerprint}"`)) problems.push(`docs/program/charts/${name}.drawio: not made from the data as they are now`)
    if (!existsSync(resolve(root, `docs/program/charts/${name}.png`))) problems.push(`docs/program/charts/${name}.png: missing: the chart was not exported (draw.io command line)`)
  }
  return problems
}

/**
 * The problems of the volumes (D5): each volume there and up to date, its charts made from the data, no volume of an area
 * the analysis has not, and the figures of the summary the sum of the volumes as written.
 */
export function volumeProblems(root, m, volumes) {
  const problems = []
  const dir = resolve(root, 'docs/program')
  const expected = new Set(volumes.map(v => v.file))
  for (const f of existsSync(dir) ? readdirSync(dir).filter(f => VOLUME_FILE.test(f) && !expected.has(f)).sort() : [])
    problems.push(`docs/program/${f}: a volume of no area of the analysis${volumes.length ? '' : ` (the analysis has ${VOLUME_UNITS} units or fewer: one document)`}: run program-docs.mjs client again`)
  if (!volumes.length) return problems
  const written = []
  for (const v of volumes) {
    const doc = readText(resolve(root, v.document))
    if (!doc) { problems.push(`${v.document}: missing: run program-docs.mjs client`); continue }
    if (doc !== v.text) problems.push(`${v.document}: not up to date with the data: run program-docs.mjs client again`)
    const xml = readText(resolve(root, `${v.charts}/levels.drawio`))
    if (!xml) problems.push(`${v.charts}/levels.drawio: missing: run program-docs.mjs client`)
    else if (!xml.includes(`nova-fingerprint="${m.fingerprint}"`)) problems.push(`${v.charts}/levels.drawio: not made from the data as they are now`)
    if (!existsSync(resolve(root, `${v.charts}/levels.png`))) problems.push(`${v.charts}/levels.png: missing: the chart was not exported (draw.io command line)`)
    const data = ((f) => { try { return readJson(f) } catch { return null } })(resolve(root, v.dataFile))
    if (!data) problems.push(`${v.dataFile}: missing: run program-docs.mjs client`)
    else written.push(data)
  }
  if (written.length !== volumes.length) return problems
  const total = key => written.reduce((s, d) => s + (Number(key(d)) || 0), 0)
  const sums = [['objects', m.objects, total(d => d.objects)], ['units', m.unitsCount, total(d => d.units)],
    ['traditional effort, lowest', m.effort.low, tenth(total(d => d.effort?.low))], ['traditional effort, highest', m.effort.high, tenth(total(d => d.effort?.high))],
    ...LEVELS.flatMap(l => [[`objects at level ${l} today`, m.today[l], total(d => d.today?.[l])], [`objects at level ${l} as target`, m.target[l], total(d => d.target?.[l])]])]
  for (const [what, summary, sum] of sums)
    if (Math.abs(Number(summary) - sum) > 0.05) problems.push(`${DOCUMENT}: the ${what} of the summary (${summary}) are not the sum of the volumes (${sum}): run program-docs.mjs client again`)
  return problems
}

/** The problems of the client report: the document, its authored parts, the cards, the charts. */
export function clientProblems(root, m, { text, diagrams = [], volumes: volumeList = [] }) {
  const problems = []
  const doc = readText(resolve(root, DOCUMENT))
  if (!doc) return [`${DOCUMENT}: missing: run program-docs.mjs client`]
  if (doc !== text) problems.push(`${DOCUMENT}: not up to date with the data: run program-docs.mjs client again`)
  const parts = authoredOf(doc)
  for (const key of m.brief ? BRIEF_PARTS : AUTHORED_PARTS) {
    const body = parts.get(key)
    if (!body) { problems.push(`${DOCUMENT}: the part "${key}" is empty`); continue }
    problems.push(...textProblems(body, `${DOCUMENT} (${key})`))
    for (const key2 of resolvePlaceholders(body, m.values).unknown) problems.push(`${DOCUMENT} (${key}): unknown placeholder {{${key2}}}`)
  }
  // the short report after an upgrade (D3): no cards, no ranking, no solutions, no decisions, no diagrams
  if (m.brief) return [...problems, ...chartProblems(root, m)]
  for (const u of m.units) problems.push(...cardProblems(u))
  // the first option of a card is the target the potential records (one figure): on the stack, the same level
  for (const u of m.units) {
    const first = rankingOf(u.card)[0]
    if (u.phase !== 'RETIRE' && u.card?.recommendation?.kind !== 'RETIRE' && first?.complete && first.approach.kind === 'ON_STACK' && ['A', 'B'].includes(first.approach.level) && ['A', 'B'].includes(u.levelTarget)
      && first.approach.level !== u.levelTarget)
      problems.push(`card ${u.unit}: the first option is level ${first.approach.level}, the potential takes the unit to ${u.levelTarget}: record the potential again with the level of the ranking, or correct the card`)
  }
  // one register (independent review of 4/12/2026, point 8): the objects.json of the analysis with the levels of the potential
  const register = ((f) => { try { return readJson(f) } catch { return null } })(resolve(root, 'docs/program/objects.json'))
  if (Array.isArray(register)) {
    const recorded = new Map(m.units.flatMap(u => u.objects).map(o => [`${o.type} ${o.name}`, o]))
    const off = register.filter(r => {
      const o = recorded.get(`${String(r.type ?? '').toUpperCase()} ${String(r.name ?? '').toUpperCase()}`)
      return o && ((r.levelStart !== undefined && known(r.levelStart) !== o.levelNow) || (r.levelReachable !== undefined && known(r.levelReachable) !== o.levelReachable))
    }).map(r => `${String(r.type).toUpperCase()} ${String(r.name).toUpperCase()}`)
    if (off.length) problems.push(`docs/program/objects.json: ${off.length} object(s) with other levels than the potential: ${off.slice(0, 5).join(', ')}: align the register to the review before the report`)
  }
  // one total (point 9): the effort the analysis measured in its volumes is the one of the report
  const volumes = ((f) => { try { return readJson(f) } catch { return null } })(resolve(root, 'docs/program/volumes.json'))
  if (Array.isArray(volumes?.history)) {
    const last = measure => volumes.history.filter(h => h.measure === measure && !h.wave).at(-1)?.value
    const low = last('EFFORT_LOW_PD'), high = last('EFFORT_HIGH_PD')
    if (low !== undefined && high !== undefined && (Math.abs(low - m.effort.low) > 0.05 || Math.abs(high - m.effort.high) > 0.05))
      problems.push(`docs/program/volumes.json: the effort of the volumes (${numberOf(low, m.lang)}–${numberOf(high, m.lang)}) is not the one of the report (${rangeOf(m.effort.low, m.effort.high, m.lang)}): close the steps again with the total after the review`)
  }
  problems.push(...atcProblems(m.atc, { objectsWithFindings: m.units.filter(u => (u.card?.sources ?? []).includes('ATC')).length }))
  for (const g of m.atc.groups) problems.push(...textProblems([g.title, g.pattern, g.quickfix, g.successor].filter(Boolean).join(' '), `${SOLUTIONS}: group ${g.id}`))
  for (const a of m.areas) if (!a.name) problems.push(`${AREAS}: the area ${a.area} has no functional name for the client`)
  for (const d of m.decisions) problems.push(...textProblems([d.title, d.question, d.recommendation, ...(d.options ?? []).map(o => typeof o === 'string' ? o : o?.text)].join(' '), `decision "${d.title}"`))
  problems.push(...chartProblems(root, m))
  problems.push(...volumeProblems(root, m, volumeList))
  if (!diagrams.length) problems.push('docs/program/diagrams: no AS-IS and TO-BE pair: the architecture section is empty')
  for (const d of diagrams) for (const png of [d.asIs, d.toBe]) if (!existsSync(resolve(root, 'docs/program', png))) problems.push(`docs/program/${png}: missing`)
  return problems
}
