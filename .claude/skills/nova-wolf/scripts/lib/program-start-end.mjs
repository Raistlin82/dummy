// The client reports of the start and the end of an adaptation (CC_AS_IS_REPORT, CC_FINAL_REPORT) and of the end of a
// Clean Core refactoring (PO 5/12/2026, giro 10, D1, D2, D4, D8-D11): the chapters on the model of the report of the
// analysis, from the data the program already has; the sections the documents had before become the appendix
// («i dati tecnici in appendice»). program-docs.mjs as-is and final call these with what they read.
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { table } from '../program-docs.mjs'
import { FILES, LEVELS, RETIRING, firstAndLast, keyOf, perimeterOf, programEstimate, readJson, readText } from './program-data.mjs'
import { atcOf, groupOf } from './atc-findings.mjs'
import { glossaryOf } from './program-report.mjs'

const t2 = lang => (it, en) => lang === 'it' ? it : en
const levelName = (level, t) => level === 'UNKNOWN' ? t('Non determinato', 'Not determined') : level === 'none' ? t('Non rilevato', 'Not recorded') : `${t('Livello', 'Level')} ${level}`
const LEVEL_COLORS = { A: '188918', B: '07838F', C: 'C35500', D: 'D20A0A', UNKNOWN: '556B82', none: '9AA5B1' }
const last = (history, measure, wave = null) => { const m = firstAndLast(history ?? [], measure, wave); return m ? (m.last ?? m.first).value : null }
const tenth = x => Math.round(x * 10 + 1e-9) / 10

/** The settings of the effort from the volumes (D9): the rate, the currency, the people share (else the prudent 35%). */
export function effortSettings(volumes) {
  const s = volumes?.settings ?? {}
  const rate = Number(s.personDayRate) > 0 ? Number(s.personDayRate) : null
  const share = Number(s.peopleShare?.share ?? s.peopleShare) > 0 ? Number(s.peopleShare?.share ?? s.peopleShare) : 0.35
  return { rate, currency: s.currency ?? 'EUR', share, measured: Number(s.peopleShare?.waves) || 0 }
}

/** The effort of the program in two estimates, traditional and with Nova (pure). */
export function twoEstimates(low, high, settings, lang) {
  if (low === null || high === null) return null
  const t = t2(lang)
  const days = t('giorni persona', 'person-days')
  const n = v => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { maximumFractionDigits: 1 }).format(v)
  const range = (a, b) => `${a === b ? n(a) : `${n(a)}–${n(b)}`} ${days}`
  const euro = v => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { style: 'currency', currency: settings.currency, maximumFractionDigits: 0 }).format(v)
  const novaLow = tenth(low * settings.share), novaHigh = tenth(high * settings.share)
  return { low, high, display: range(low, high), nova: { low: novaLow, high: novaHigh, display: range(novaLow, novaHigh) },
    saving: range(tenth(low - novaLow), tenth(high - novaHigh)),
    cost: settings.rate ? `${euro(low * settings.rate)}–${euro(high * settings.rate)}` : null,
    novaCost: settings.rate ? `${euro(novaLow * settings.rate)}–${euro(novaHigh * settings.rate)}` : null }
}

// the simplification items of the perimeter (CC_UPGRADE_SIMPL_ITEMS) run in every adaptation, not only with the upgrade
// (PO 12/12/2026): with the upgrade those between the two releases, in a conversion those of the target release
const SIMPLIFICATION = 'docs/program/simplification-items.json'
/** The simplification items of the program, or null when the step has not written them. */
const simplificationItems = root => { const simpl = readJson(resolve(root, SIMPLIFICATION)); return Array.isArray(simpl?.items) ? simpl.items : null }
/**
 * The objects a simplification item touches, each once, the same at the start and at the end: "TYPE NAME" in capitals with
 * single spaces (an object { type, name } as the register keys it); a string alone is one object, anything else none.
 */
const touchedKeys = objects => [...new Set((Array.isArray(objects) ? objects : typeof objects === 'string' ? [objects] : [])
  .map(o => (o && typeof o === 'object' ? keyOf(o) : String(o ?? '')).toUpperCase().trim().split(/\s+/).join(' ')).filter(Boolean))]
/** What the documents call the simplification items: with the upgrade those between the two releases, else those of the target release. */
const simplificationWords = (upgrade, t) => upgrade
  ? { title: t('Elementi di semplificazione tra le due release', 'Simplification items between the two releases'), what: t('gli elementi di semplificazione tra le due release', 'the simplification items between the two releases') }
  : { title: t('Elementi di semplificazione della release di arrivo', 'Simplification items of the target release'), what: t('gli elementi di semplificazione della release di arrivo', 'the simplification items of the target release') }

/** The functional name of a package (docs/program/areas.json), else the package. */
const areaLabel = (root, lang) => {
  const names = readJson(resolve(root, 'docs/program/areas.json')) ?? {}
  return pkg => { const n = names[pkg]; const name = typeof n === 'string' ? n : n?.[lang]; return name ? `${name} (${pkg})` : pkg }
}

/**
 * The chapters of the start of an adaptation: { sections, appendix }. `r` is the report writer, `old` the sections the
 * AS-IS had (now the appendix), `data` what the command read.
 */
export function asIsChapters({ root, lang, r, old, data }) {
  const t = t2(lang)
  const { register, objects, packages, total, worklist, volumes, upgrade, packageName, type } = data
  // an adaptation lists its simplification items, in a conversion as with the upgrade (PO 12/12/2026)
  const adaptation = Boolean(upgrade) || type === 'CC_S4_PROGRAM'
  const history = volumes?.history ?? []
  const label = areaLabel(root, lang)
  const settings = effortSettings(volumes)
  const n = r.number
  const findings = worklist?.findings ?? []
  // the quick fix from one source (S-G of the independent review of round 10): the findings of the worklist that have one,
  // as the cards by area count them; the volume only without a worklist
  const classes = { quickfix: worklist ? findings.filter(f => f.quickfix).length : last(history, 'QUICKFIX_OPEN'), mechanical: last(history, 'MECHANICAL_OPEN'), architectural: last(history, 'ARCHITECTURAL_OPEN'),
    falsePositive: last(history, 'FALSE_POSITIVE') }
  const { low: estimateLow, high: estimateHigh } = programEstimate(history)
  const effort = twoEstimates(estimateLow, estimateHigh, settings, lang)
  const atc = worklist ? atcOf(root, { rows: findings, all: true, share: settings.share, lang }) : null
  const units = [...packages.values()].flatMap(p => p.rows).filter(o => !o.main)
  const retiring = units.filter(o => RETIRING.has(o.status)).length
  const single = units.filter(o => o.status === 'SINGLE_CASE').length
  const mods = objects.filter(o => o.type === 'MOD' || o.type === 'NOTE')
  const modsOpen = mods.filter(o => !o.decided).length
  const changed = readJson(resolve(root, 'docs/program/changed-sap-objects.json'))
  const simplItems = simplificationItems(root)
  const changedObjects = Array.isArray(changed?.objects) ? changed.objects : null

  // the placeholders of the parts the agent writes
  r.value('objects', total.objects); r.value('packages', packages.size); r.value('findings', findings.length)
  for (const [k, v] of Object.entries(classes)) r.value(`findings.${k}`, v ?? 0)
  for (const level of LEVELS) r.value(`today.${level}`, total.levelStart[level] ?? 0)
  r.value('today.AB', (total.levelStart.A ?? 0) + (total.levelStart.B ?? 0))
  r.value('retire', retiring); r.value('single', single); r.value('modifications', mods.filter(o => o.type === 'MOD').length); r.value('notes', mods.filter(o => o.type === 'NOTE').length)
  r.value('groups', atc?.groups.length ?? 0); r.value('share.percent', `${Math.round(settings.share * 100)}%`)
  if (effort) { r.value('effort.low', effort.low); r.value('effort.high', effort.high); r.value('effort.range', effort.display); r.value('nova.range', effort.nova.display); r.value('saving.range', effort.saving) }
  if (effort?.cost) { r.value('cost.range', effort.cost); r.value('nova.cost', effort.novaCost) }
  if (adaptation) r.value('simplificationItems', simplItems?.length ?? 0)
  if (upgrade) r.value('changedObjects', changedObjects?.length ?? 0)
  r.value('waves', volumes?.waves.length ?? 0)

  const sections = []
  const add = (title, body) => sections.push({ title, body })
  // 1. executive summary
  r.figure(n(total.objects), t('oggetti custom nel perimetro', 'custom objects in the perimeter'))
  r.figure(n(findings.length), t('rilievi ATC da trattare', 'ATC findings to treat'))
  r.figure(n(classes.quickfix ?? 0), t('con il quick fix SAP', 'with the SAP quick fix'))
  if (effort) r.figure(effort.nova.display.replace(/ (giorni persona|person-days)$/, ''), t('giorni persona con WOLF', 'person-days with WOLF'))
  r.figure(n(retiring), t('candidati al ritiro', 'retirement candidates'))
  const levels = r.chart('levels', t('Oggetti per livello Clean Core di partenza', 'Objects by Clean Core level at the start'), [{ label: t('Oggetti', 'Objects') }],
    [...LEVELS, 'none'].map(l => ({ label: levelName(l, t), values: [total.levelStart[l] ?? 0] })))
  r.slide({ eyebrow: t('Sintesi', 'Summary'), heading: t('La situazione di partenza', 'The starting point'), figures: true, part: 'summary' })
  r.slide({ eyebrow: t('Livelli', 'Levels'), heading: t('Livelli Clean Core di partenza', 'Clean Core levels at the start'), chart: r.charts.at(-1).name })
  add(t('Sintesi per la direzione', 'Executive summary'), [r.figuresBlock(), register ? '' : old.noRegister(),
    table([t('Indicatore', 'Indicator'), t('Valore', 'Value')], [
      [t('Oggetti custom nel perimetro', 'Custom objects in the perimeter'), n(total.objects)], [t('Package', 'Packages'), n(packages.size)],
      [t('Rilievi ATC', 'ATC findings'), worklist ? n(findings.length) : t('non rilevati', 'not recorded')],
      [t('Con quick fix SAP · meccanici · architetturali · falsi positivi', 'With SAP quick fix · mechanical · architectural · false positives'),
        Object.values(classes).map(v => v === null ? '–' : n(v)).join(' · ')],
      [t('Impegno con l\'approccio tradizionale (manuale)', 'Effort with the traditional approach (manual)'), effort?.display ?? t('non stimato', 'not estimated')],
      [t('Impegno delle persone con WOLF', 'Effort of the people with WOLF'), effort?.nova.display ?? t('non stimato', 'not estimated')],
      [t('Candidati al ritiro · casi singoli', 'Retirement candidates · single cases'), `${n(retiring)} · ${n(single)}`],
      [t('Modifiche al codice SAP e note da decidere', 'Modifications of SAP code and notes to decide'), n(modsOpen)]], [1]),
    r.part('summary', t('sintesi per la direzione: lo stato del codice custom, che cosa si raccomanda e perché; i numeri con i segnaposto {{...}}',
      'executive summary: the state of the custom code, what is recommended and why; the numbers as placeholders {{...}}')), register ? levels : ''])
  // 2. starting point and method
  add(t('Punto di partenza e metodo', 'Starting point and method'), [
    table([t('Voce', 'Item'), t('Valore', 'Value')], [
      [t('Tipo di adeguamento', 'Kind of adaptation'), upgrade ? t('Upgrade di release', 'Release upgrade') : t('Adeguamento a SAP S/4HANA', 'Adaptation to SAP S/4HANA')],
      ...(upgrade ? [[t('Release', 'Release'), `${upgrade.from} → ${upgrade.to}`]] : []),
      [t('Variante ATC', 'ATC variant'), worklist?.variant ?? t('non rilevata', 'not recorded')],
      [t('Package', 'Packages'), [...packages.keys()].map(p => label(packageName(p))).join(', ') || t('non rilevati', 'not recorded')]]),
    t('Il dettaglio del sistema, del perimetro e degli ambiti è in appendice.', 'The detail of the system, the perimeter and the scopes is in the appendix.'),
    r.part('method', t('metodo: fonti lette, controlli fatti, che cosa non si è potuto leggere', 'method: sources read, checks made, what could not be read'))])
  // 3. perimeter and usage
  const usage = register ? r.chart('usage', t('Oggetti per uso in produzione', 'Objects by usage in production'), [{ label: t('Oggetti', 'Objects') }],
    ['USED', 'LIKELY_UNUSED', 'UNUSED', 'INDETERMINATE', 'none'].map(u => ({ label: { USED: t('Usati', 'Used'), LIKELY_UNUSED: t('Probabilmente non usati', 'Probably unused'),
      UNUSED: t('Non usati', 'Unused'), INDETERMINATE: t('Uso non determinabile', 'Usage undetermined'), none: t('Non rilevato', 'Not recorded') }[u], values: [total.usage[u] ?? 0] }))) : ''
  add(t('Perimetro e uso reale', 'Perimeter and real usage'), register ? [
    table([t('Area', 'Area'), t('Oggetti', 'Objects'), t('Usati', 'Used'), t('Non usati o probabilmente', 'Unused or probably'), t('Rilievi aperti', 'Open findings')],
      [...packages.values()].map(p => [label(packageName(p.package)), n(p.objects), n(p.usage.USED ?? 0), n((p.usage.UNUSED ?? 0) + (p.usage.LIKELY_UNUSED ?? 0)), p.findings === null ? '–' : n(p.findings)]), [1, 2, 3, 4]),
    usage] : [old.noRegister()])
  // 4. ATC findings: by class, by priority, by group with the designed solution (D8); with the upgrade its two lists (D11)
  const findingsBody = []
  if (worklist) {
    findingsBody.push(table([t('Classe', 'Class'), t('Rilievi', 'Findings')], [[t('Quick fix SAP', 'SAP quick fix'), classes.quickfix], [t('Correzione meccanica', 'Mechanical correction'), classes.mechanical],
      [t('Architetturale (correzione minima e backlog Clean Core)', 'Architectural (minimal correction and Clean Core backlog)'), classes.architectural], [t('Falso positivo', 'False positive'), classes.falsePositive]]
      .map(([a, b]) => [a, b === null ? t('non rilevato', 'not recorded') : n(b)]), [1]))
    if (Object.values(classes).every(v => v === null)) findingsBody.push(r.miss(t('i rilievi per classe (quick fix, meccanici, architetturali, falsi positivi)', 'the findings by class (quick fix, mechanical, architectural, false positives)'), 'docs/program/volumes.json', 'CC_TRIAGE'))
    const chart = r.chart('classes', t('Rilievi ATC per classe', 'ATC findings by class'), [{ label: t('Rilievi', 'Findings') }],
      [[t('Quick fix SAP', 'SAP quick fix'), classes.quickfix], [t('Meccanici', 'Mechanical'), classes.mechanical], [t('Architetturali', 'Architectural'), classes.architectural], [t('Falsi positivi', 'False positives'), classes.falsePositive]]
        .map(([a, b]) => ({ label: a, values: [b ?? 0] })))
    findingsBody.push(chart)
    r.slide({ eyebrow: t('Rilievi ATC', 'ATC findings'), heading: t('Rilievi per classe', 'Findings by class'), chart: r.charts.at(-1).name })
    if (atc.groups.length) {
      findingsBody.push(`### ${t('Gruppi di rilievi e soluzione', 'Groups of findings and solution')}`, table([t('Gruppo', 'Group'), t('Rilievi', 'Findings'), t('Oggetti', 'Objects'),
        t('Soluzione', 'Solution'), t('Impegno', 'Effort')], atc.groups.map(g => [g.title ?? g.id, n(g.findings), n(g.objects), [g.pattern, g.quickfix ? `${t('Quick fix', 'Quick fix')}: ${g.quickfix}` : '', g.successor ? `${t('Successore', 'Successor')}: ${g.successor}` : ''].filter(Boolean).join(' '),
        g.effort?.display ?? '–']), [1, 2]))
      for (const g of atc.groups.filter(g => g.references?.length)) findingsBody.push(`**${g.title ?? g.id}** · ${t('riferimenti SAP', 'SAP references')}: ${g.references.map(x => [x.ref, x.says].filter(Boolean).join(': ')).join('; ')}`)
    } else findingsBody.push(r.miss(t('la soluzione progettata per ogni gruppo di rilievi', 'the designed solution of every group of findings'), 'docs/program/atc-solutions.json', 'CC_TRIAGE'))
  } else findingsBody.push(r.miss(t('la worklist dell\'ATC', 'the worklist of the ATC'), 'docs/program/worklist/<data>.json', 'CC_ATC_RUN'))
  // the simplification items in every adaptation (PO 12/12/2026); the custom code on changed SAP objects only with the
  // upgrade, the only path that has its step (CC_UPGRADE_CHANGED_APIS)
  if (adaptation) {
    const words = simplificationWords(upgrade, t)
    findingsBody.push(`### ${words.title}`)
    findingsBody.push(simplItems ? (simplItems.length ? table([t('Elemento', 'Item'), t('Nota SAP', 'SAP Note'), t('Categoria', 'Category'), t('Oggetti toccati', 'Objects touched')],
      simplItems.map(i => [i.title ?? i.id ?? '', i.note ?? '', { NOT_AVAILABLE: t('Funzione non più disponibile', 'Function no longer available'), CHANGED: t('Cambiata in modo incompatibile', 'Changed incompatibly') }[i.category] ?? t('Categoria non valida', 'Category not valid'), n(touchedKeys(i.objects).length)]), [3])
      : t('Nessun elemento di semplificazione tocca il perimetro.', 'No simplification item touches the perimeter.'))
      : r.miss(words.what, SIMPLIFICATION, 'CC_UPGRADE_SIMPL_ITEMS'))
  }
  if (upgrade) {
    findingsBody.push(`### ${t('Codice custom su oggetti SAP non rilasciati cambiati', 'Custom code on changed SAP objects that are not released')}`)
    findingsBody.push(changedObjects ? (changedObjects.length ? table([t('Oggetto custom', 'Custom object'), t('Oggetto SAP cambiato', 'Changed SAP object'), t('Come si è saputo', 'How it was found'), t('Correzione', 'Correction')],
      changedObjects.map(o => [o.object ?? '', o.sapObject ?? '', { CHANGELOG: 'Changelog', SYNTAX: t('Controllo di sintassi', 'Syntax check'), ATC: 'ATC', NOT_VERIFIED: t('Non verificato', 'Not verified') }[o.how] ?? o.how ?? '', o.correction ?? '']))
      : t('Nessun oggetto custom usa un oggetto SAP cambiato.', 'No custom object uses a changed SAP object.'))
      : r.miss(t('il codice custom su oggetti SAP non rilasciati cambiati', 'the custom code on changed SAP objects that are not released'), 'docs/program/changed-sap-objects.json', 'CC_UPGRADE_CHANGED_APIS'))
  }
  add(t('Rilievi ATC', 'ATC findings'), findingsBody)
  // 5. levels
  add(t('Livelli Clean Core di partenza', 'Clean Core levels at the start'), register ? [
    table([t('Livello', 'Level'), t('Oggetti', 'Objects')], [...LEVELS, 'none'].map(l => [levelName(l, t), n(total.levelStart[l] ?? 0)]), [1]),
    t('L\'adeguamento non peggiora il livello di nessun oggetto: alla fine nessun oggetto ha un livello peggiore di quello di partenza, salvo una deroga approvata da una persona.',
      'The adaptation makes no object\'s level worse: at the end no object has a worse level than at the start, unless a person approves a deviation.')] : [old.noRegister()])
  // 6. modifications
  const byDecision = new Map()
  for (const o of mods) byDecision.set(o.decided ?? t('da decidere', 'to decide'), (byDecision.get(o.decided ?? t('da decidere', 'to decide')) ?? 0) + 1)
  add(t('Modifiche al codice SAP e note', 'Modifications of SAP code and notes'), [mods.length
    ? table([t('Decisione', 'Decision'), t('Voci', 'Entries')], [...byDecision].map(([k, v]) => [k, n(v)]), [1])
    : t('Il registro non ha modifiche al codice SAP né note SAP; il dettaglio, o il dato che manca, è in appendice.', 'The register has no modification of SAP code and no SAP Note; the detail, or the missing datum, is in the appendix.')])
  // 7. effort and cost, two estimates (D9)
  add(t('Impegno e costo', 'Effort and cost'), effort ? [r.appTable('effort', t('Impegno e costo', 'Effort and cost'), [t('Stima', 'Estimate'), t('Giorni persona', 'Person-days'), t('Costo', 'Cost')], [
    [t('Approccio tradizionale (manuale)', 'Traditional approach (manual)'), effort.display, effort.cost ?? t('tariffa non impostata', 'rate not set')],
    [t('Con WOLF (parte delle persone)', 'With WOLF (part of the people)'), effort.nova.display, effort.novaCost ?? t('tariffa non impostata', 'rate not set')],
    [t('Risparmio con WOLF', 'Saving with WOLF'), effort.saving, '']]),
  t(`La parte delle persone con WOLF è il ${Math.round(settings.share * 100)}%${settings.measured ? t(`, misurata su ${settings.measured} wave chiuse`, '') : t(' delle impostazioni', '')}.`,
    `The part of the people with WOLF is ${Math.round(settings.share * 100)}%${settings.measured ? `, measured on ${settings.measured} closed waves` : ' of the settings'}.`)]
    : [r.miss(t('la stima a intervalli dell\'adeguamento', 'the estimate by ranges of the adaptation'), 'docs/program/volumes.json', 'CC_TRIAGE')])
  if (effort) r.slide({ eyebrow: t('Impegno', 'Effort'), heading: t('Impegno in due stime', 'Effort in two estimates'), table: { head: [t('Stima', 'Estimate'), t('Giorni persona', 'Person-days')],
    rows: [[t('Tradizionale', 'Traditional'), effort.display], [t('Con WOLF', 'With WOLF'), effort.nova.display]] } })
  // 8. roadmap
  const phases = upgrade ? [[t('Prima dell\'upgrade', 'Before the upgrade'), t('Wave sulla release di oggi, trasporti per SUM preparati', 'Waves on today\'s release, transports for SUM prepared')],
    ['SUM', t('Upgrade del sistema, SPDD durante e SPAU dopo', 'Upgrade of the system, SPDD during and SPAU after')],
    [t('Dopo l\'upgrade', 'After the upgrade'), t('Wave sulla release di arrivo', 'Waves on the target release')], [t('Regressione e chiusura', 'Regression and close'), t('Test di regressione, ruoli, rapporto di chiusura', 'Regression tests, roles, closing report')]]
    : [[t('Preparazione', 'Preparation'), t('Sistema, Simplification Database, varianti ATC', 'System, Simplification Database, ATC variants')], [t('Conversione', 'Conversion'), t('SUM con SPDD, poi SPAU', 'SUM with SPDD, then SPAU')],
      [t('Wave', 'Waves'), t('Prima i quick fix, poi le correzioni meccaniche, poi le minime', 'First the quick fixes, then the mechanical corrections, then the minimal ones')], [t('Chiusura', 'Close'), t('Registro di fine, rapporto di chiusura', 'Register at the end, closing report')]]
  const waves = volumes?.waves ?? []
  add(t('Roadmap', 'Roadmap'), [table([t('Fase', 'Phase'), t('Che cosa succede', 'What happens')], phases),
    waves.length ? table([t('Wave', 'Wave'), ...(upgrade ? [t('Fase', 'Phase')] : []), t('Stato', 'State')], waves.map(v => [v.title, ...(upgrade ? [{ PRE_UPGRADE: t('Prima dell\'upgrade', 'Before the upgrade'), POST_UPGRADE: t('Dopo l\'upgrade', 'After the upgrade') }[v.phase] ?? t('non indicata', 'not given')] : []), v.state ?? '']))
      : t('Le wave si propongono con il piano delle wave, dopo questo documento.', 'The waves are proposed by the plan of the waves, after this document.'),
    r.part('roadmap', t('roadmap: ordine delle fasi, che cosa serve prima di ognuna, chi decide', 'roadmap: order of the phases, what each needs first, who decides'))])
  // 9. decisions
  const scopesOpen = (old.scopeRows ?? []).filter(row => row.missing).length
  add(t('Decisioni da prendere', 'Decisions to take'), [table([t('Decisione', 'Decision'), t('Voci', 'Entries')], [
    [t('Modifiche al codice SAP e note da decidere una per una', 'Modifications of SAP code and notes to decide one by one'), n(modsOpen)],
    [t('Candidati al ritiro da confermare (decommissioning)', 'Retirement candidates to confirm (decommissioning)'), n(retiring)],
    [t('Casi singoli che porta avanti una persona', 'Single cases a person takes forward'), n(single)],
    [t('Ambiti scelti senza elenco', 'Scopes chosen without a list'), n(scopesOpen)]], [1])])
  // 10. architecture: the AS-IS diagrams and the expected TO-BE from the data (D10)
  const expected = { adapt: 0, keep: 0, retire: 0, single: 0 }
  for (const o of units) {
    if (RETIRING.has(o.status) || o.status === 'RETIRED') expected.retire++
    else if (o.status === 'SINGLE_CASE') expected.single++
    else if (['NO_CHANGE', 'EXEMPT'].includes(o.status)) expected.keep++
    else expected.adapt++
  }
  const tobe = register ? r.chart('to-be', t('TO-BE atteso: dove va ogni oggetto', 'Expected TO-BE: where each object goes'), [{ label: t('Oggetti', 'Objects') }], [
    [t('Adeguati nelle wave', 'Adapted in the waves'), expected.adapt], [t('Senza modifiche o esenti', 'With no change or exempt'), expected.keep],
    [t('Ritirati dal decommissioning', 'Retired by the decommissioning'), expected.retire], [t('Casi singoli', 'Single cases'), expected.single]].map(([a, b]) => ({ label: a, values: [b] }))) : ''
  if (register) r.slide({ eyebrow: t('Architettura', 'Architecture'), heading: t('TO-BE atteso', 'Expected TO-BE'), chart: r.charts.at(-1).name })
  add(t('Architettura AS-IS e TO-BE atteso', 'AS-IS architecture and expected TO-BE'), [...old.diagrams,
    `### ${t('TO-BE atteso', 'Expected TO-BE')}`, t('Il TO-BE atteso viene dai dati di oggi: è la destinazione di ogni oggetto se il piano va come previsto, non una misura.',
      'The expected TO-BE comes from the data of today: the destination of each object if the plan goes as foreseen, not a measurement.'), tobe || old.noRegister()])
  // 11. a card per area (D1): from the data, no text of the agent; the same rows, one table, for the page of the program
  r.appTable('areas', t('Per area', 'By area'), [t('Area', 'Area'), t('Oggetti', 'Objects'), t('Livelli di partenza', 'Levels at the start'), t('Rilievi aperti', 'Open findings'),
    t('Con quick fix SAP', 'With an SAP quick fix'), t('Usati · non usati', 'Used · unused'), t('Candidati al ritiro', 'Retirement candidates')],
  [...packages.values()].map(p => [label(packageName(p.package)), n(p.objects), LEVELS.filter(l => p.levelStart[l]).map(l => `${l === 'UNKNOWN' ? '?' : l} ${p.levelStart[l]}`).join(' · '),
    p.findings === null ? '–' : n(p.findings), n(findings.filter(f => f.package === p.package && f.quickfix).length),
    `${n(p.usage.USED ?? 0)} · ${n((p.usage.UNUSED ?? 0) + (p.usage.LIKELY_UNUSED ?? 0))}`, n(p.rows.filter(o => !o.main && RETIRING.has(o.status)).length)]))
  add(t('Schede per area', 'Cards by area'), register ? [...packages.values()].map(p => `### ${label(packageName(p.package))}\n\n` + table([t('Voce', 'Item'), t('Valore', 'Value')], [
    [t('Oggetti', 'Objects'), n(p.objects)], [t('Livelli di partenza', 'Levels at the start'), LEVELS.filter(l => p.levelStart[l]).map(l => `${l === 'UNKNOWN' ? '?' : l} ${p.levelStart[l]}`).join(' · ') || t('non rilevati', 'not recorded')],
    [t('Rilievi aperti', 'Open findings'), p.findings === null ? t('non rilevati', 'not recorded') : n(p.findings)],
    [t('Rilievi con quick fix SAP', 'Findings with an SAP quick fix'), n(findings.filter(f => f.package === p.package && f.quickfix).length)],
    [t('Usati · non usati', 'Used · unused'), `${n(p.usage.USED ?? 0)} · ${n((p.usage.UNUSED ?? 0) + (p.usage.LIKELY_UNUSED ?? 0))}`],
    [t('Candidati al ritiro', 'Retirement candidates'), n(p.rows.filter(o => !o.main && RETIRING.has(o.status)).length)]], [])) : [old.noRegister()])
  add(t('Rischi', 'Risks'), [old.risks()])
  // what --check refuses beside the text (R4, R10 of the E2E round of the client reports): a category of a simplification
  // item that is not one; classes of findings above the findings of the worklist (two sources not aligned)
  const checks = []
  for (const i of simplItems ?? []) if (!['NOT_AVAILABLE', 'CHANGED'].includes(i.category))
    checks.push(`${SIMPLIFICATION}: the item ${i.id ?? i.title ?? '?'} has category "${i.category}": NOT_AVAILABLE or CHANGED`)
  // the classes as the sorting measured them, one source (S-5 of the check of the last part of round 10): the quick fixes of
  // the volume when it is there, else those of the worklist
  const classed = [last(history, 'QUICKFIX_OPEN') ?? classes.quickfix, classes.mechanical, classes.architectural, classes.falsePositive].reduce((sum, v) => sum + (v ?? 0), 0)
  if (worklist && classed > findings.length)
    checks.push(`docs/program/volumes.json: the findings by class (${classed}) are more than the findings of the worklist (${findings.length}): close the sorting again with the counts of this worklist`)
  return { sections, atc, checks }
}

/**
 * The chapters of the end of an adaptation, a refactoring: { sections }. `old` holds the sections the final report had.
 */
export function finalChapters({ root, lang, r, old, data }) {
  const t = t2(lang)
  const n = r.number
  const { volumes, start, now, kpis, type, upgrade, waves } = data
  const history = volumes?.history ?? []
  const refactor = type === 'CC_REFACTOR_PROGRAM'
  // an adaptation says how its simplification items were handled, in a conversion as with the upgrade (PO 12/12/2026)
  const adaptation = Boolean(upgrade) || type === 'CC_S4_PROGRAM'
  const kpi = key => kpis.find(k => k.key === key)
  const units = rows => rows ? perimeterOf(rows.objects).filter(o => !o.main) : []
  const end = units(now)
  const done = end.filter(o => ['ADAPTED', 'NO_CHANGE', 'EXEMPT', 'RETIRED'].includes(o.status)).length
  const findingsBefore = kpi('findings')?.before ?? null, findingsAfter = kpi('findings')?.after ?? null
  const closed = findingsBefore !== null && findingsAfter !== null ? Math.max(0, findingsBefore - findingsAfter) : null
  const settings = effortSettings(volumes)
  const { low: estimateLow, high: estimateHigh } = programEstimate(history)
  const estimate = twoEstimates(estimateLow, estimateHigh, settings, lang)
  const actual = last(history, 'EFFORT_ACTUAL_PD')
  r.value('objects', end.length || units(start).length); r.value('done', done); r.value('remaining', Math.max(0, end.length - done))
  r.value('findings.before', findingsBefore ?? 0); r.value('findings.after', findingsAfter ?? 0); r.value('findings.closed', closed ?? 0)
  for (const level of LEVELS) { r.value(`before.${level}`, kpi(`level${level}`)?.before ?? 0); r.value(`after.${level}`, kpi(`level${level}`)?.after ?? 0) }
  r.value('retired', end.filter(o => o.status === 'RETIRED').length); r.value('waves', waves.length)
  if (estimate) { r.value('effort.range', estimate.display); r.value('nova.range', estimate.nova.display) }
  r.value('effort.actual', actual === null ? t('non rilevato', 'not recorded') : `${n(actual)} ${t('giorni persona', 'person-days')}`)

  const sections = []
  const add = (title, body) => sections.push({ title, body })
  r.figure(n(done), t('oggetti chiusi: adeguati, senza modifiche, esenti o ritirati', 'objects closed: adapted, with no change, exempt or retired'))
  r.figure(closed === null ? '–' : n(closed), t('rilievi chiusi', 'findings closed'))
  r.figure(n(end.filter(o => o.status === 'RETIRED').length), t('oggetti ritirati', 'objects retired'))
  r.figure(n(waves.length), t('wave', 'waves'))
  const levels = r.chart('levels', t('Livelli Clean Core prima e dopo', 'Clean Core levels before and after'), [{ label: t('Prima', 'Before'), color: '9AA5B1' }, { label: t('Dopo', 'After'), color: '07838F' }],
    LEVELS.map(l => ({ label: levelName(l, t), values: [kpi(`level${l}`)?.before ?? 0, kpi(`level${l}`)?.after ?? 0] })))
  r.slide({ eyebrow: t('Sintesi', 'Summary'), heading: t('Che cosa è cambiato', 'What changed'), figures: true, part: 'summary' })
  r.slide({ eyebrow: t('Livelli', 'Levels'), heading: t('Livelli prima e dopo', 'Levels before and after'), chart: r.charts.at(-1).name })
  add(t('Sintesi per la direzione', 'Executive summary'), [r.figuresBlock(),
    table([t('Indicatore', 'Indicator'), t('Valore', 'Value')], [
      [t('Oggetti chiusi · da fare', 'Objects closed · to do'), `${n(done)} · ${n(Math.max(0, end.length - done))}`],
      [t('Rilievi prima → dopo', 'Findings before → after'), `${findingsBefore === null ? '–' : n(findingsBefore)} → ${findingsAfter === null ? '–' : n(findingsAfter)}`],
      [t('Impegno stimato (tradizionale · con WOLF)', 'Estimated effort (traditional · with WOLF)'), estimate ? `${estimate.display} · ${estimate.nova.display}` : t('non stimato', 'not estimated')],
      [t('Impegno effettivo', 'Actual effort'), actual === null ? t('non rilevato', 'not recorded') : `${n(actual)} ${t('giorni persona', 'person-days')}`]], [1]),
    r.part('summary', t('sintesi per la direzione: che cosa è cambiato, con i numeri che contano come segnaposto {{...}}', 'executive summary: what changed, with the numbers that matter as placeholders {{...}}')), levels])
  // 2. method and what changed against the plan: the steps skipped with their reason
  const progress = readJson(resolve(root, '.claude/nova/progress.json'))
  const skipped = Object.entries(progress?.steps ?? {}).filter(([, s]) => s?.status === 'SKIPPED')
  add(t('Metodo e cosa è cambiato rispetto al piano', 'Method and what changed against the plan'), [skipped.length
    ? table([t('Attività saltata', 'Activity skipped'), t('Motivo', 'Reason')], skipped.map(([id, s]) => [id, s.reason ?? s.evidence ?? t('non registrato', 'not recorded')]))
    : t('Nessuna attività del piano è stata saltata.', 'No activity of the plan was skipped.'),
    r.part('method', t('metodo e cambi rispetto al piano, con il perché', 'method and changes against the plan, with why'))])
  add(t('Wave per wave', 'Wave by wave'), old.waves)
  add(t('KPI prima e dopo', 'KPIs before and after'), old.kpi)
  add(t('Pattern di correzione applicati', 'Correction patterns applied'), old.applied)
  const status = s => end.filter(o => o.status === s).length
  add(t('Ritiro', 'Retirement'), now ? [table([t('Stato', 'Status'), t('Oggetti', 'Objects')], [[t('Ritirati', 'Retired'), n(status('RETIRED'))],
    [t('In quarantena', 'In quarantine'), n(status('QUARANTINE'))], [t('Candidati o approvati, non ancora ritirati', 'Candidates or approved, not yet retired'), n(status('RETIRE_CANDIDATE') + status('RETIRE_APPROVED'))]], [1]),
  t('Il ritiro passa dal programma di decommissioning, che verifica l\'uso, mette in quarantena e sa ripristinare.', 'The retirement goes through the decommissioning program, which verifies the usage, quarantines and can restore.')]
    : [r.miss(t('il registro degli oggetti a fine programma', 'the register of the objects at the end of the program'), 'docs/program/register-final.json', 'CC_FINAL_REPORT')])
  // how the simplification items listed at the start were handled, in every adaptation (PO 12/12/2026): before the
  // approved deviations, beside what remains
  add(t('Deviazioni approvate e ciò che resta', 'Approved deviations and what remains'), [...old.remains,
    ...(adaptation ? simplificationOutcome({ root, lang, r, now, upgrade }) : []), ...(old.deviations ?? [])])
  add(t('Governance dopo il programma', 'Governance after the program'), old.governance)
  if (upgrade) {
    const regression = readText(resolve(root, 'docs/program/regression.md'))
    const u = volumes?.upgrade ?? {}
    add(t('Upgrade e regressione', 'Upgrade and regression'), [table([t('Voce', 'Item'), t('Valore', 'Value')], [[t('Release di partenza → arrivo', 'Release from → to'), `${upgrade.from} → ${upgrade.to}`],
      [t('Sistema segnato aggiornato', 'System marked upgraded'), u.doneAt ? `${String(u.doneAt).slice(0, 10)}${u.doneBy ? ` (${u.doneBy})` : ''}` : t('non ancora', 'not yet')],
      [t('Nota di chi l\'ha segnato (release raggiunta, fine di SUM)', 'Note of who marked it (release reached, end of SUM)'), u.note ?? t('non registrata', 'not recorded')]]),
    regression ? old.embed(regression) : r.miss(t('i test di regressione dopo l\'upgrade', 'the regression tests after the upgrade'), 'docs/program/regression.md', 'CC_UPGRADE_REGRESSION')])
  }
  add(t('Architettura AS-IS e TO-BE', 'AS-IS and TO-BE architecture'), old.diagrams)
  // 10. the cards: per wave in an adaptation, per unit of the analysis in a refactoring (D4)
  if (refactor) add(t('Schede per unità', 'Cards by unit'), unitCards({ root, lang, r, start, now }))
  else add(t('Schede per wave', 'Cards by wave'), waves.length ? waves.map(v => `### ${v.title ?? v.folder}\n\n` + table([t('Voce', 'Item'), t('Valore', 'Value')], [
    [t('Stato', 'State'), v.state ?? t('non rilevato', 'not recorded')], [t('Oggetti', 'Objects'), v.objects ?? t('non rilevati', 'not recorded')],
    [t('Rilievi alla partenza → alla chiusura', 'Findings at the start → at the close'), `${v.baseline ?? '–'} → ${v.open ?? '–'}`],
    [t('Pattern di correzione', 'Correction patterns'), v.patterns?.patterns ? n(v.patterns.patterns.length) : '–']])) : [t('Il programma non ha wave.', 'The program has no waves.')])
  add(t('Rischi residui', 'Residual risks'), [r.part('risks', t('rischi che restano dopo il programma, con chi li segue', 'risks left after the program, with who follows them'))])
  add(t('Lezioni', 'Lessons'), old.lessons)
  return { sections }
}

/**
 * How the simplification items of the start were handled (PO 12/12/2026): per item the objects it touches and their
 * status in the register at the end, from docs/program/simplification-items.json and register-final.json only.
 */
function simplificationOutcome({ root, lang, r, now, upgrade }) {
  const t = t2(lang)
  const n = r.number
  const items = simplificationItems(root)
  const out = [`### ${t('Elementi di semplificazione: come sono stati trattati', 'Simplification items: how they were handled')}`]
  if (!items) return [...out, r.miss(simplificationWords(upgrade, t).what, SIMPLIFICATION, 'CC_UPGRADE_SIMPL_ITEMS')]
  if (!items.length) return [...out, t('Nessun elemento di semplificazione tocca il perimetro.', 'No simplification item touches the perimeter.')]
  if (!now) return [...out, r.miss(t('il registro degli oggetti a fine programma', 'the register of the objects at the end of the program'), FILES.registerNow, 'CC_FINAL_REPORT')]
  const byKey = new Map(now.objects.map(o => [keyOf(o), o]))
  const outside = new Set()
  const rows = items.map(i => {
    const keys = touchedKeys(i.objects)
    const count = { ADAPTED: 0, RETIRED: 0, closed: 0, open: 0 }
    for (const key of keys) {
      const o = byKey.get(key)
      if (!o) outside.add(key)
      else if (o.status === 'ADAPTED' || o.status === 'RETIRED') count[o.status]++
      else if (o.status === 'NO_CHANGE' || o.status === 'EXEMPT') count.closed++
      else count.open++
    }
    return [i.title ?? i.id ?? '', i.note ?? '', n(keys.length), n(count.ADAPTED), n(count.RETIRED), n(count.closed), n(count.open)]
  })
  return [...out, t('Per ogni elemento di semplificazione dell\'analisi di partenza, gli oggetti del perimetro che tocca e il loro stato nel registro di fine programma.',
    'For each simplification item of the starting point analysis, the objects of the perimeter it touches and their status in the register at the end of the program.'),
  table([t('Elemento', 'Item'), t('Nota SAP', 'SAP Note'), t('Oggetti toccati', 'Objects touched'), t('Adeguati', 'Adapted'), t('Ritirati', 'Retired'),
    t('Senza modifiche o esenti', 'With no change or exempt'), t('Ancora aperti', 'Still open')], rows, [2, 3, 4, 5, 6]),
  ...(outside.size ? [t(`${outside.size === 1 ? 'Un oggetto toccato non è' : `${n(outside.size)} oggetti toccati non sono`} nel registro di fine programma: la tabella ${outside.size === 1 ? 'lo' : 'li'} conta tra gli oggetti toccati, senza uno stato.`,
    `${outside.size === 1 ? 'One object touched is' : `${n(outside.size)} objects touched are`} not in the register at the end of the program: the table counts ${outside.size === 1 ? 'it' : 'them'} among the objects touched, without a status.`)] : [])]
}

/** The cards of the units a refactoring received from its analysis (docs/analysis/<analysis>/): before and after. */
function unitCards({ root, lang, r, start, now }) {
  const t = t2(lang)
  const dir = resolve(root, 'docs/analysis')
  const folders = existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name).sort() : []
  const index = list => new Map((list ? perimeterOf(list.objects) : []).map(o => [keyOf(o), o]))
  const before = index(start), after = index(now)
  const worst = levels => { const order = ['D', 'C', 'UNKNOWN', 'B', 'A']; return order.find(l => levels.includes(l)) ?? null }
  const out = [], rows = []
  for (const folder of folders) {
    const inherited = readJson(join(dir, folder, 'inherited.json'))
    for (const u of inherited?.units ?? []) {
      const card = readJson(join(dir, folder, 'objects', `${u.unit}.json`))
      const keys = (u.objects ?? []).map(o => typeof o === 'string' ? o.toUpperCase() : keyOf(o))
      const rowsAfter = keys.map(k => after.get(k)).filter(Boolean)
      const open = rowsAfter.filter(o => !['ADAPTED', 'NO_CHANGE', 'EXEMPT', 'RETIRED'].includes(o.status))
      rows.push([u.unit, u.title ?? card?.title ?? '', card?.recommendation?.kind ?? t('non registrata', 'not recorded'), u.treatment ?? u.option ?? t('non registrato', 'not recorded'),
        `${worst(keys.map(k => before.get(k)?.levelStart).filter(Boolean)) ?? '–'} → ${worst(rowsAfter.map(o => o.levelNow).filter(Boolean)) ?? '–'}`, `${rowsAfter.length - open.length} / ${keys.length}`])
      const key = `unit-${String(u.unit).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`
      out.push(`### ${u.unit}${u.title ?? card?.title ? ` · ${u.title ?? card.title}` : ''}\n\n` + table([t('Voce', 'Item'), t('Valore', 'Value')], [
        [t('Strada raccomandata dall\'analisi', 'Route recommended by the analysis'), card?.recommendation?.kind ?? t('non registrata', 'not recorded')],
        [t('Trattamento scelto', 'Treatment chosen'), u.treatment ?? u.option ?? t('non registrato', 'not recorded')],
        [t('Livello prima → dopo', 'Level before → after'), `${worst(keys.map(k => before.get(k)?.levelStart).filter(Boolean)) ?? '–'} → ${worst(rowsAfter.map(o => o.levelNow).filter(Boolean)) ?? '–'}`],
        [t('Oggetti chiusi', 'Objects closed'), `${rowsAfter.length - open.length} / ${keys.length}`]]) +
        (open.length ? `\n\n${r.part(key, t('perché l\'unità non è chiusa o ha preso un\'altra strada', 'why the unit is not closed or took another route'))}` : ''))
    }
  }
  // the same rows, one table, for the page of the program (giro 10, answer a)
  if (rows.length) r.appTable('units', t('Unità dell\'analisi, prima e dopo', 'Units of the analysis, before and after'), [t('Unità', 'Unit'), t('Titolo', 'Title'),
    t('Strada raccomandata dall\'analisi', 'Route recommended by the analysis'), t('Trattamento scelto', 'Treatment chosen'), t('Livello prima → dopo', 'Level before → after'),
    t('Oggetti chiusi', 'Objects closed')], rows)
  return out.length ? out : [t('Il programma non ha ricevuto unità da un\'analisi Clean Core.', 'The program received no unit from a Clean Core analysis.')]
}

export { glossaryOf, groupOf }
