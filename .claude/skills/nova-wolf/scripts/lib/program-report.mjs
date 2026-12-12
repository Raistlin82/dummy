// The client reports of every program (PO 5/12/2026, giro 10; docs/plans/2026-12-05-rapporti-cliente.md), on the model of
// the client report of the Clean Core analysis (lib/client-report.mjs): an executive summary with the figures and the
// charts, the chapters of the kind, the decisions, the architecture, the cards, the risks, the assumptions and the
// glossary; the technical data in an appendix. One figure: every number comes from the data Nova recorded (the exports of
// nova-config.mjs); the text the agent writes stays between the author markers and uses only placeholders {{...}}, which
// the Word, the PDF and the PowerPoint resolve from the data beside the document (<document>.json).
//
// This module holds what the reports share (the writer, the assembly, the check, the data for the PowerPoint) and the
// reports of the Double Maintenance and of the decommissioning; the start and the end of an adaptation and the end of a
// refactoring are assembled in program-docs.mjs, from the sections they already had (now the appendix).
import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { authoredOf, table } from '../program-docs.mjs'
import { fingerprintOf, normalizeVolumes, readJson, readText, FILES } from './program-data.mjs'
import { JARGON, resolvePlaceholders, textProblems } from './client-report.mjs'
import { chartFingerprint } from './report-charts.mjs'

export const DM_RETROFIT = 'docs/program/retrofit-program.json'
export const DECOM_REPORT = 'docs/program/decom-report.json'
export const DECOM_REVIEW = 'docs/program/decom-cluster-review.json'
export const CHART_DIR = 'docs/program/charts'

const MARK = key => [`<!-- author:${key}:start -->`, `<!-- author:${key}:end -->`]
const withoutComments = text => String(text).replace(/<!--[\s\S]*?-->/g, '')
const filled = value => typeof value === 'string' ? value.trim().length > 0 : Boolean(value)

/**
 * What a report is made with: the language, the parts kept from the document as it is, the values of the placeholders,
 * the charts, the slides of the PowerPoint and the missing data. `doc` is the name of the document (as-is, final…): its
 * charts are docs/program/charts/<doc>-<name>.
 */
export function reportWriter({ lang = 'it', existing = null, doc, planned = null }) {
  const t = (it, en) => lang === 'it' ? it : en
  const kept = authoredOf(existing)
  const values = {}, charts = [], slides = [], missing = [], figures = [], authored = [], tables = []
  const number = value => value === null || value === undefined ? t('non rilevato', 'not recorded')
    : Number.isInteger(value) ? new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US').format(value)
      : new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { maximumFractionDigits: 1 }).format(value)
  return {
    lang, t, kept, values, charts, slides, missing, figures, authored, tables, number, doc,
    /** A table the page of the program shows too (giro 10, answer a): the same rows as the document. */
    appTable(name, title, head, rows) { tables.push({ name, title, head, rows: rows.map(r => r.map(c => String(c ?? ''))) }); return table(head, rows) },
    /** A part the agent writes: what is there stays. */
    part(key, hint) {
      authored.push(key)
      const [start, end] = MARK(key)
      return `<!-- ${hint} -->\n${start}\n${kept.get(key) ? `${kept.get(key)}\n` : ''}${end}`
    },
    /** A datum that is missing: the sentence for its section, and a line for the assumptions. */
    miss(what, file, step) {
      if (planned && step && !planned.has(step))
        return t(`Non richiesto: questo programma non raccoglie ${what}.`, `Not asked: this program does not collect ${what}.`)
      // one line per datum: the chapter and the appendix may say the same file of the same step
      if (!missing.some(m => m.file === file && m.step === step)) missing.push({ what, file, step })
      // in words for the client (R1 of the E2E round): the file and the step only in the log and in the check
      return t(`Questo dato manca: ${what}.`, `This datum is missing: ${what}.`)
    },
    /** The key figures, large, before the text: [value, label]; each also a value for the slides. */
    figure(value, label) { figures.push({ value: String(value), label }); return null },
    figuresBlock() { return figures.length ? ['```figures', ...figures.map(f => `${f.value} | ${f.label}`), '```'].join('\n') : '' },
    /** A chart of the document: its image in the Word, its spec for the PNG and for the PowerPoint. */
    chart(name, title, series, rows) {
      const spec = { name: `${doc}-${name}`, title, series, rows: rows.filter(r => (r.values ?? []).some(v => Number(v) > 0)) }
      charts.push(spec)
      return `![${title}](charts/${spec.name}.png)`
    },
    /** A slide of the PowerPoint: { eyebrow, heading, chart?, table?, bullets?, part? }. */
    slide(s) { slides.push(s) },
    value(key, v) { values[key] = v; return v }
  }
}

/** The text of a report: its header, title, program, intro, numbered sections and the appendix «A.n.». */
export function assembleReport({ kind, lang, title, program, intro, sections, appendix = [], note }) {
  const t = (it, en) => lang === 'it' ? it : en
  return [
    `<!-- program-docs.mjs ${kind} · ${lang} · ${note ?? t('il testo tra i marcatori author resta a una nuova esecuzione, il resto è riscritto dai dati',
      'the text between the author markers is kept at a new run, the rest is written again from the data')} -->`,
    `# ${title}`,
    ...(program ? [`**${t('Programma', 'Program')}:** ${program}`] : []),
    ...(intro ? [intro] : []),
    ...sections.flatMap((s, n) => [`## ${n + 1}. ${s.title}`, s.body.filter(Boolean).join('\n\n')]),
    ...(appendix.length ? [`## ${t('Appendice: dati tecnici', 'Appendix: technical data')}`] : []),
    ...appendix.flatMap((s, n) => [`## A.${n + 1}. ${s.title}`, s.body.filter(Boolean).join('\n\n')])
  ].join('\n\n') + '\n'
}

/**
 * The problems of a report against what the data give now (pure but for the charts on disk): every section of its index,
 * none empty, every part written without jargon and without numbers by hand, every placeholder known, the document and
 * its data up to date, the charts made from the data as they are.
 */
export function reportProblems({ root, file, existing, expected, data, index, appendix = [], authored, shown = f => f }) {
  const where = shown(file)
  if (existing === undefined || existing === null) return [`${where}: not written: run program-docs.mjs ${data.kind.split(':')[0]}`]
  const problems = []
  const lines = existing.split('\n')
  const headings = lines.map((line, n) => [/^## (A\.)?(\d+)\. (.*)$/.exec(line), n]).filter(([m]) => m)
  const check = (titles, appendixPart) => titles.forEach((title, n) => {
    const label = `${appendixPart ? 'A.' : ''}${n + 1}`
    const at = headings.findIndex(([m]) => Boolean(m[1]) === appendixPart && Number(m[2]) === n + 1 && m[3].trim() === title)
    if (at < 0) { problems.push(`${where}: section ${label} is missing: "${title}"`); return }
    const body = lines.slice(headings[at][1] + 1, headings[at + 1]?.[1] ?? lines.length).join('\n')
    if (!withoutComments(body).trim() && !(/<!-- author:/.test(body))) problems.push(`${where}: section ${label} is empty: "${title}"`)
  })
  check(index, false)
  check(appendix, true)
  const parts = authoredOf(existing)
  for (const key of authored) {
    if (!parts.has(key)) { problems.push(`${where}: the markers of the part "${key}" are missing`); continue }
    const body = parts.get(key)
    if (!withoutComments(body).trim()) { problems.push(`${where}: the part "${key}" is still to write, between its markers`); continue }
    problems.push(...textProblems(body, `${where} (${key})`))
    for (const unknown of resolvePlaceholders(body, data.values).unknown) problems.push(`${where} (${key}): unknown placeholder {{${unknown}}}`)
  }
  problems.push(...jargonProblems(existing, where))
  if (existing !== expected) {
    const now = expected.split('\n')
    const line = lines.findIndex((l, n) => l !== now[n])
    problems.push(`${where}: not up to date at line ${(line < 0 ? lines.length : line) + 1}: the data of the program changed, or a part outside the markers was edited (run program-docs.mjs ${data.kind.split(':')[0]} again)`)
  }
  const dataFile = file.replace(/\.md$/, '.json')
  const written = readJson(dataFile)
  if (!written) problems.push(`${shown(dataFile)}: missing: run program-docs.mjs ${data.kind.split(':')[0]}`)
  else if (written.fingerprint !== data.fingerprint) problems.push(`${shown(dataFile)}: not made from the data as they are now`)
  for (const spec of data.charts ?? []) {
    const xml = readText(resolve(root, CHART_DIR, `${spec.name}.drawio`))
    if (!xml) problems.push(`${CHART_DIR}/${spec.name}.drawio: missing: run program-docs.mjs ${data.kind.split(':')[0]}`)
    else if (chartFingerprint(xml) !== data.fingerprint) problems.push(`${CHART_DIR}/${spec.name}.drawio: not made from the data as they are now`)
    if (!existsSync(resolve(root, CHART_DIR, `${spec.name}.png`))) problems.push(`${CHART_DIR}/${spec.name}.png: missing: the chart was not exported (draw.io command line)`)
  }
  return problems
}

/**
 * The internal names in a whole document for the client (R1 of the E2E round of the client reports): step codes, paths and
 * names of files, internal tools, outside the comments and the targets of the links and images. One line per kind.
 */
export function jargonProblems(text, where) {
  const plain = String(text ?? '').replace(/<!--[\s\S]*?-->/g, '').replace(/\]\([^)]*\)/g, ']').replace(/\{\{[^}]+\}\}/g, '')
  const problems = []
  for (const [re, what] of JARGON) {
    const m = re.exec(plain)
    if (m) problems.push(`${where}: ${what} in the text for the client: "${m[0].trim()}" (write it in words: what is missing, not the file or the step)`)
  }
  return problems
}

/** The data beside a report (<document>.json): what the placeholders, the PowerPoint and the check read. */
export function reportData(w, { kind, title, inputs }) {
  const fingerprint = fingerprintOf({ kind, lang: w.lang, values: w.values, inputs })
  return { document: w.doc, kind, lang: w.lang, title, fingerprint, values: w.values, figures: w.figures, charts: w.charts, slides: w.slides, tables: w.tables }
}

// ---- the glossaries of the kinds

const GLOSSARY = {
  common: {
    it: [['Clean Core', 'L\'approccio SAP che tiene il sistema vicino allo standard e separa le estensioni, per aggiornare senza rifare il codice.'],
      ['Change request', 'Il contenitore SAP delle modifiche che passano da un sistema all\'altro; la rilascia una persona.'],
      ['Wave', 'Un gruppo di oggetti trattati insieme, con un inizio, una verifica e una consegna.'],
      ['Giorni-persona', 'L\'unità dell\'impegno: un giorno di lavoro di una persona. Le stime sono intervalli.']],
    en: [['Clean Core', 'The SAP approach that keeps the system close to standard and separates extensions, to upgrade without redoing the code.'],
      ['Change request', 'The SAP container of the changes that move from one system to another; a person releases it.'],
      ['Wave', 'A group of objects treated together, with a start, a check and a delivery.'],
      ['Person-days', 'The unit of effort: one working day of one person. The estimates are ranges.']]
  },
  adapt: {
    it: [['ATC', 'ABAP Test Cockpit: lo strumento SAP che controlla il codice e segnala che cosa va adeguato.'],
      ['Quick fix SAP', 'Una correzione che SAP fornisce già pronta per un rilievo: si applica senza riscrivere il codice.'],
      ['SUM, SPDD e SPAU', 'SUM è lo strumento SAP che converte o aggiorna il sistema; SPDD e SPAU sono i passi in cui si decidono le modifiche al dizionario e al codice SAP.'],
      ['Elemento di semplificazione', 'Un cambiamento di SAP S/4HANA rispetto a SAP ERP o alla release di prima, con la sua nota SAP: può togliere o cambiare una funzione.'],
      ['Livelli A, B, C, D', 'La scala Clean Core di SAP: A solo API rilasciate; B API classiche stabili; C oggetti interni SAP; D modifiche o usi da evitare.'],
      ['Caso singolo', 'Un oggetto che le wave automatiche non possono portare avanti: lo segue una persona.']],
    en: [['ATC', 'ABAP Test Cockpit: the SAP tool that checks the code and reports what needs adapting.'],
      ['SAP quick fix', 'A correction SAP provides ready for a finding: it applies without rewriting the code.'],
      ['SUM, SPDD and SPAU', 'SUM is the SAP tool that converts or upgrades the system; SPDD and SPAU are the steps where the modifications of the dictionary and of the SAP code are decided.'],
      ['Simplification item', 'A change of SAP S/4HANA against SAP ERP or the release before, with its SAP Note: it can remove or change a function.'],
      ['Levels A, B, C, D', 'The SAP Clean Core scale: A released APIs only; B stable classic APIs; C SAP internal objects; D modifications or uses to avoid.'],
      ['Single case', 'An object the automatic waves cannot take forward: a person follows it.']]
  },
  refactor: {
    it: [['ABAP Cloud', 'Il modello di sviluppo ABAP che usa solo API rilasciate da SAP: il codice resta stabile agli aggiornamenti.'],
      ['Livelli A, B, C, D', 'La scala Clean Core di SAP: A solo API rilasciate; B API classiche stabili; C oggetti interni SAP; D modifiche o usi da evitare.'],
      ['Debito tecnico', 'Un punteggio di quanto codice resta lontano da Clean Core, pesato per livello.'],
      ['Unità', 'Un insieme di oggetti che fa una funzione per il business e si tratta insieme.']],
    en: [['ABAP Cloud', 'The ABAP development model that uses only APIs released by SAP: the code stays stable across upgrades.'],
      ['Levels A, B, C, D', 'The SAP Clean Core scale: A released APIs only; B stable classic APIs; C SAP internal objects; D modifications or uses to avoid.'],
      ['Technical debt', 'A score of how much code stays far from Clean Core, weighted by level.'],
      ['Unit', 'A set of objects that does one function for the business and is treated together.']]
  },
  dm: {
    it: [['Double Maintenance', 'Il periodo in cui le modifiche della linea di manutenzione si riportano sulla linea del progetto, perché le due restino allineate.'],
      ['Retrofit', 'La funzione di SAP Cloud ALM che riporta le change request da una linea all\'altra: copia gli oggetti semplici e segnala quelli da adeguare.'],
      ['Freeze', 'Un periodo in cui le modifiche si limitano: nel freeze leggero passano quelle approvate, nel freeze rigido solo le urgenti.'],
      ['Customizing', 'Le impostazioni del sistema fatte nelle tabelle di configurazione, che si confrontano voce per voce.']],
    en: [['Double Maintenance', 'The period in which the changes of the maintenance line are carried over to the project line, so that the two stay aligned.'],
      ['Retrofit', 'The function of SAP Cloud ALM that carries change requests from one line to the other: it copies the simple objects and flags those to adapt.'],
      ['Freeze', 'A period in which changes are limited: in a soft freeze the approved ones pass, in a hard freeze only the urgent ones.'],
      ['Customizing', 'The settings of the system made in the configuration tables, compared entry by entry.']]
  },
  decom: {
    it: [['Decommissioning', 'Il ritiro controllato del codice custom che non si usa più: si verifica, si mette in quarantena e solo dopo si cancella.'],
      ['Probabilità di ritiro', 'Un punteggio da 0 a 100 calcolato dai segnali d\'uso, dai job, dai ruoli e dalle relazioni: più è alto, più l\'oggetto sembra non usato.'],
      ['Cluster', 'Un gruppo di oggetti che si chiamano tra loro e si ritirano insieme.'],
      ['Quarantena', 'Gli oggetti restano nel sistema ma fuori uso per un periodo; se qualcuno li usa, si rimettono subito.'],
      ['Ripristino', 'Un oggetto cancellato si ricrea dalla copia salvata prima della cancellazione.']],
    en: [['Decommissioning', 'The controlled retirement of custom code no longer used: it is verified, put in quarantine and only then deleted.'],
      ['Likelihood of retirement', 'A score from 0 to 100 computed from the usage signals, the jobs, the roles and the relations: the higher, the more the object looks unused.'],
      ['Cluster', 'A group of objects that call one another and are retired together.'],
      ['Quarantine', 'The objects stay in the system but out of use for a period; if someone uses them, they are put back at once.'],
      ['Restore', 'A deleted object is created again from the copy saved before the deletion.']]
  }
}
/** The glossary of a kind, as a table: the common terms, then those of the kind. */
export const glossaryOf = (kind, lang) => {
  const t = (it, en) => lang === 'it' ? it : en
  return table([t('Termine', 'Term'), t('Significato', 'Meaning')], [...(GLOSSARY[kind]?.[lang] ?? []), ...GLOSSARY.common[lang]])
}

// ---- the Double Maintenance: the plan after the perimeter (DM_PLAN_REPORT) and the closing report (DM_PROGRAM_CLOSE)

const DM_STATES = ['WAITING_COPY', 'SORTED', 'CONFIRMED', 'IN_WAVE', 'ADAPTED', 'MARKED', 'EXCLUDED']
const DM_STATE_NAMES = {
  it: { WAITING_COPY: 'In attesa della copia', SORTED: 'Smistata', CONFIRMED: 'Nel perimetro', IN_WAVE: 'In una wave', ADAPTED: 'Adeguata',
    MARKED: 'Segnata nel Retrofit', EXCLUDED: 'Esclusa' },
  en: { WAITING_COPY: 'Waiting for the copy', SORTED: 'Sorted', CONFIRMED: 'In the perimeter', IN_WAVE: 'In a wave', ADAPTED: 'Adapted',
    MARKED: 'Marked in the Retrofit', EXCLUDED: 'Excluded' }
}
const COMPARISON_NAMES = { it: { SAME: 'Uguale', DIFFERENT: 'Diversa', MISSING: 'Mancante', NOT_COMPARED: 'Non confrontata' },
  en: { SAME: 'Same', DIFFERENT: 'Different', MISSING: 'Missing', NOT_COMPARED: 'Not compared' } }

/** The change requests of a program of Double Maintenance as the export gives them, with the counts of the report. */
export function dmFactsOf(retrofit) {
  const items = (retrofit?.items ?? []).filter(i => i && typeof i === 'object')
  const state = i => DM_STATES.includes(i.state ?? i.state_code) ? (i.state ?? i.state_code) : 'SORTED'
  const objects = items.flatMap(i => (i.objects ?? []).map(o => ({ ...o, item: i })))
  const merges = (retrofit?.merges ?? []).filter(Boolean)
  const customizing = (retrofit?.customizing ?? []).filter(Boolean)
  const byState = Object.fromEntries(DM_STATES.map(s => [s, items.filter(i => state(i) === s).length]))
  const inScope = items.filter(i => !['EXCLUDED', 'WAITING_COPY', 'SORTED'].includes(state(i))).length
  // the counts of the configurator (programRetrofitOf) when the export has them: one figure with the page of the program
  const c = retrofit?.counts && typeof retrofit.counts === 'object' ? retrofit.counts : null
  const given = (key, fallback) => Number.isFinite(Number(c?.[key])) ? Number(c[key]) : fallback
  // without the counts of the configurator, the same rules (retrofitCounts, N10): a change request left out counts no object
  const kept = objects.filter(o => state(o.item) !== 'EXCLUDED')
  const adapted = kept.filter(o => o.path && o.path !== 'AUTOMATIC' && ['ADAPTED', 'MARKED'].includes(state(o.item))).length
  return { items, state, objects, objectsCount: given('objects', kept.length), conflict: given('conflict', kept.filter(o => o.path === 'CONFLICT').length), adaptedMerged: given('adaptedMerged', adapted), merges, customizing, byState: c?.byState ? Object.fromEntries(DM_STATES.map(s => [s, Number(c.byState[s]) || 0])) : byState,
    inScope: given('inScope', inScope),
    automatic: given('automatic', kept.filter(o => o.path === 'AUTOMATIC').length), blocked: given('blocked', kept.filter(o => o.path === 'BLOCKED').length),
    held: given('held', objects.filter(o => o.held).length), decided: given('mergesDecided', merges.filter(m => m.decision ?? m.decidedBy ?? m.state === 'DECIDED').length),
    checked: given('customizingChecked', customizing.filter(c => c.state === 'VERIFIED').length),
    waves: [...new Set(items.map(i => i.waveTitle ?? i.wave).filter(Boolean))] }
}

/** The plan (`moment` start) or the closing report (`moment` end) of a program of Double Maintenance. */
export function dmReport({ root, lang = 'it', program, existing, moment = 'start', shownProgram = null }) {
  const doc = moment === 'start' ? 'dm-plan' : 'final-report'
  const w = reportWriter({ lang, existing, doc })
  const { t, number } = w
  const retrofit = readJson(resolve(root, DM_RETROFIT))
  const volumesRaw = readJson(resolve(root, FILES.volumes))
  const volumes = volumesRaw ? normalizeVolumes(volumesRaw, FILES.volumes) : null
  const f = dmFactsOf(retrofit)
  const names = DM_STATE_NAMES[lang]
  const period = retrofit ? [retrofit.startDate, retrofit.endDate].map(d => d ? String(d).slice(0, 10) : t('non impostata', 'not set')) : null
  const noData = () => w.miss(t('le change request del programma con il loro stato', 'the change requests of the program with their state'), DM_RETROFIT,
    moment === 'start' ? 'DM_PLAN_REPORT' : 'DM_PROGRAM_CLOSE')

  w.value('requests', f.items.length); w.value('requests.inScope', f.inScope); w.value('requests.excluded', f.byState.EXCLUDED)
  w.value('requests.waiting', f.byState.WAITING_COPY + f.byState.SORTED); w.value('requests.marked', f.byState.MARKED)
  w.value('requests.adapted', f.byState.ADAPTED + f.byState.MARKED); w.value('objects', f.objectsCount); w.value('objects.automatic', f.automatic)
  w.value('objects.blocked', f.blocked); w.value('objects.adapted', f.adaptedMerged); w.value('conflicts', f.merges.length); w.value('conflicts.decided', f.decided)
  w.value('customizing', f.customizing.length); w.value('customizing.checked', f.checked)
  w.value('start', period?.[0] ?? t('non impostata', 'not set')); w.value('end', period?.[1] ?? t('non impostata', 'not set'))
  w.value('waves', volumes?.waves.length ?? 0)

  const sections = [], appendix = []
  const add = (title, body) => sections.push({ title, body })
  // 1. summary
  w.figure(number(f.items.length), t('change request della linea di manutenzione', 'change requests of the maintenance line'))
  if (moment === 'start') {
    w.figure(number(f.inScope), t('nel perimetro', 'in the perimeter'))
    w.figure(number(f.byState.EXCLUDED), t('lasciate fuori, con il motivo', 'left out, with the reason'))
    w.figure(number(f.objectsCount), t('oggetti da riportare', 'objects to carry over'))
  } else {
    w.figure(number(f.byState.MARKED), t('riportate e segnate nel Retrofit', 'carried over and marked in the Retrofit'))
    w.figure(number(f.adaptedMerged), t('oggetti adeguati da WOLF e uniti', 'objects adapted by WOLF and merged'))
    w.figure(number(f.decided), t('conflitti decisi da una persona', 'conflicts decided by a person'))
  }
  const stateChart = w.chart('states', t('Change request per stato', 'Change requests by state'), [{ label: t('Change request', 'Change requests') }],
    DM_STATES.map(s => ({ label: names[s], values: [f.byState[s]] })))
  w.slide({ eyebrow: t('Sintesi', 'Summary'), heading: moment === 'start' ? t('Il piano della Double Maintenance', 'The Double Maintenance plan')
    : t('Che cosa è stato riportato', 'What was carried over'), figures: true, part: 'summary' })
  w.slide({ eyebrow: t('Change request', 'Change requests'), heading: t('Change request per stato', 'Change requests by state'), chart: w.charts.at(-1).name })
  add(t('Sintesi per la direzione', 'Executive summary'), [w.figuresBlock(), retrofit ? '' : noData(),
    w.part('summary', t('sintesi per la direzione: che cosa riporta la Double Maintenance, con quali regole, che cosa serve; i numeri con i segnaposto {{...}}',
      'executive summary: what the Double Maintenance carries over, with which rules, what is needed; the numbers as placeholders {{...}}')), retrofit ? stateChart : ''])
  // 2. period, lines and method
  add(t('Periodo, linee e metodo', 'Period, lines and method'), [
    retrofit ? table([t('Voce', 'Item'), t('Valore', 'Value')], [[t('Inizio', 'Start'), period[0]], [t('Fine', 'End'), period[1]],
      [t('Sistemi della linea di manutenzione', 'Systems of the maintenance line'), [...new Set(f.items.map(i => i.sourceServer ?? i.sourceSystem ?? i.sourceSystem_ID).filter(Boolean))].length || t('non rilevati', 'not recorded')],
      [t('Wave del programma', 'Waves of the program'), String(volumes?.waves.length ?? 0)]]) : noData(),
    t('Gli oggetti semplici li copia il Retrofit di SAP Cloud ALM; quelli bloccati li adegua WOLF e li unisce, e un conflitto che non si può unire in modo sicuro lo decide una persona. Il customizing si confronta voce per voce. Ogni change request si chiude quando una persona la segna nel Retrofit.',
      'The simple objects are copied by the Retrofit of SAP Cloud ALM; the blocked ones are adapted and merged by WOLF, and a conflict that cannot be merged safely is decided by a person. The customizing is compared entry by entry. Every change request is closed when a person marks it in the Retrofit.'),
    w.part('method', t('metodo: linee, freeze, prerequisiti verificati, come si lavora', 'method: lines, freeze, prerequisites checked, how the work goes'))])
  // 3. perimeter
  const excluded = f.items.filter(i => f.state(i) === 'EXCLUDED')
  add(t('Perimetro', 'Perimeter'), retrofit ? [
    w.appTable('states', t('Stati delle change request, in numeri', 'States of the change requests, in figures'), [t('Stato', 'State'), t('Change request', 'Change requests')], DM_STATES.filter(s => f.byState[s]).map(s => [names[s], String(f.byState[s])])),
    table([t('Oggetti', 'Objects'), t('Numero', 'Number')], [[t('Copiati dal Retrofit', 'Copied by the Retrofit'), String(f.automatic)],
      [t('Da adeguare (bloccati)', 'To adapt (blocked)'), String(f.blocked)], [t('In conflitto con la linea del progetto', 'In conflict with the project line'), String(f.conflict)], [t('Trattenuti da un decommissioning', 'Held by a decommissioning'), String(f.held)]], [1]),
    excluded.length ? `### ${t('Change request lasciate fuori', 'Change requests left out')}\n\n` + w.appTable('excluded', t('Change request lasciate fuori', 'Change requests left out'), [t('Change request', 'Change request'), t('Descrizione', 'Description'), t('Motivo', 'Reason')],
      excluded.map(i => [i.sourceTransport ?? '', i.description ?? '', i.note ?? t('non registrato', 'not recorded')])) : t('Nessuna change request è stata lasciata fuori.', 'No change request was left out.')
  ] : [noData()])
  if (moment === 'end') {
    // 4. progress by wave, 5. conflicts, 6. customizing
    add(t('Andamento per wave', 'Progress by wave'), volumes?.waves.length ? [table([t('Wave', 'Wave'), t('Stato', 'State'), t('Change request', 'Change requests')],
      volumes.waves.map(v => [v.title, v.state ?? '', String(f.items.filter(i => (i.waveTitle ?? i.wave) === v.title).length)]), [2])]
      : [w.miss(t('le wave del programma', 'the waves of the program'), FILES.volumes, 'DM_PROGRAM_CLOSE')])
    add(t('Conflitti e decisioni delle persone', 'Conflicts and decisions of the people'), [f.merges.length
      ? table([t('Oggetto', 'Object'), t('Change request', 'Change request'), t('Decisione', 'Decision'), t('Chi', 'Who')],
        f.merges.map(m => [[m.objectType, m.name].filter(Boolean).join(' ') || m.object || '', m.sourceTransport ?? '', m.decision ?? t('da decidere', 'to decide'), m.decidedBy ?? '']))
      : t('Nessun conflitto è stato lasciato a una persona.', 'No conflict was left to a person.')])
    add(t('Customizing', 'Customizing'), [f.customizing.length
      ? table([t('Confronto', 'Comparison'), t('Voci', 'Entries')], Object.keys(COMPARISON_NAMES.en).map(k => [COMPARISON_NAMES[lang][k], String(f.customizing.filter(c => c.comparison === k).length)]), [1])
      : t('Nessuna voce di customizing da confrontare.', 'No customizing entry to compare.'), t(`Voci verificate da una persona: ${f.checked} su ${f.customizing.length}.`, `Entries checked by a person: ${f.checked} of ${f.customizing.length}.`)])
    add(t('Ciò che resta alla linea di manutenzione', 'What is left to the maintenance line'), [
      w.part('remaining', t('che cosa resta alla linea di manutenzione dopo la chiusura, e chi lo segue', 'what is left to the maintenance line after the close, and who follows it'))])
  } else {
    add(t('Roadmap', 'Roadmap'), [table([t('Fase', 'Phase'), t('Che cosa succede', 'What happens')], [
      [t('Prerequisiti', 'Prerequisites'), t('Retrofit attivo, sistemi collegati, regole di freeze', 'Retrofit active, systems connected, freeze rules')],
      [t('Riporto', 'Carry-over'), t('Il Retrofit copia; WOLF adegua e unisce i bloccati in una wave', 'The Retrofit copies; WOLF adapts and merges the blocked ones in a wave')],
      [t('Verifica', 'Check'), t('Una persona decide i conflitti e verifica il customizing', 'A person decides the conflicts and checks the customizing')],
      [t('Chiusura', 'Close'), t(`Dopo la fine del periodo (${period?.[1] ?? 'non impostata'}), con il rapporto di chiusura`, `After the end of the period (${period?.[1] ?? 'not set'}), with the closing report`)]]),
    w.part('roadmap', t('roadmap: tempi, freeze, chi fa che cosa', 'roadmap: timing, freeze, who does what'))])
    add(t('Decisioni da prendere', 'Decisions to take'), [f.byState.WAITING_COPY + f.byState.SORTED
      ? t(`Restano da confermare nel perimetro ${f.byState.WAITING_COPY + f.byState.SORTED} change request.`, `${f.byState.WAITING_COPY + f.byState.SORTED} change requests are still to confirm in the perimeter.`)
      : t('Tutte le change request sono confermate o lasciate fuori con il motivo.', 'Every change request is confirmed or left out with the reason.')])
  }
  // architecture: the landscape of the two lines
  const landscape = existsSync(resolve(root, 'docs/program/diagrams/as-is-landscape.png'))
  add(t('Architettura: le due linee', 'Architecture: the two lines'), [landscape ? `![${t('Landscape delle due linee', 'Landscape of the two lines')}](diagrams/as-is-landscape.png)`
    : w.miss(t('il diagramma del landscape delle due linee', 'the diagram of the landscape of the two lines'), 'docs/program/diagrams/as-is-landscape.png', 'CC_ARCH_DIAGRAMS')])
  // cards per wave (end)
  if (moment === 'end') add(t('Schede per wave', 'Cards by wave'), volumes?.waves.length ? volumes.waves.map(v => {
    const own = f.items.filter(i => (i.waveTitle ?? i.wave) === v.title)
    return `### ${v.title}\n\n` + table([t('Voce', 'Item'), t('Valore', 'Value')], [[t('Stato', 'State'), v.state ?? ''], [t('Change request', 'Change requests'), String(own.length)],
      [t('Oggetti', 'Objects'), String(own.flatMap(i => i.objects ?? []).length)], [t('Segnate nel Retrofit', 'Marked in the Retrofit'), String(own.filter(i => f.state(i) === 'MARKED').length)]])
  }) : [t('Il programma non ha wave.', 'The program has no waves.')])
  add(t('Rischi', 'Risks'), [w.part('risks', t('rischi, ognuno con probabilità, impatto e chi lo segue', 'risks, each with likelihood, impact and who follows it'))])
  add(t('Ipotesi e punti non verificati', 'Assumptions and points not verified'), [
    w.missing.length ? w.missing.map(m => `- ${m.what[0].toUpperCase()}${m.what.slice(1)}.`).join('\n') : t('Tutti i dati previsti sono registrati.', 'All the data expected are recorded.'),
    w.part('limits', t('ipotesi e punti che non si sono potuti verificare, e perché', 'assumptions and points that could not be verified, and why'))])
  add(t('Glossario', 'Glossary'), [glossaryOf('dm', lang)])
  if (retrofit && f.items.length) appendix.push({ title: t('Elenco delle change request', 'List of the change requests'), body: [
    table([t('Change request', 'Change request'), t('Descrizione', 'Description'), t('Stato', 'State'), t('Oggetti', 'Objects')],
      f.items.map(i => [i.sourceTransport ?? '', i.description ?? '', names[f.state(i)], String((i.objects ?? []).length)]), [3])] })

  const title = moment === 'start' ? t('Piano della Double Maintenance', 'Double Maintenance plan') : t('Double Maintenance: rapporto di chiusura', 'Double Maintenance: closing report')
  const text = assembleReport({ kind: doc === 'dm-plan' ? 'dm-plan' : 'final', lang, title, program: shownProgram ?? program ?? volumes?.program?.title ?? null, sections, appendix })
  const data = reportData(w, { kind: moment === 'start' ? 'dm-plan' : 'final:dm', title, inputs: { retrofit, volumes: volumesRaw ?? null } })
  return { text, data, index: sections.map(s => s.title), appendix: appendix.map(s => s.title), authored: w.authored, missing: w.missing }
}

// ---- the decommissioning: the proposal before the first confirmation (CC_DECOM_PROPOSAL) and the closing report

/** The figures of a decommissioning from the report of the steering committee (decom-report.json): one figure. */
export function decomFactsOf(report) {
  const funnel = Object.fromEntries((report?.funnel ?? []).map(f => [f.step, Number(f.count) || 0]))
  const stackOf = chart => chart && Array.isArray(chart.rows) ? chart : null
  const charts = report?.charts ?? {}
  const calibration = stackOf(charts.calibration)
  const sumSeries = (chart, key) => chart ? chart.rows.reduce((s, r) => s + (Number(r.values?.[chart.series.findIndex(x => x.key === key)]) || 0), 0) : null
  const protections = stackOf(charts.protections)
  return { funnel, charts, quality: Array.isArray(report?.quality) ? report.quality : [],
    analyzed: funnel.COMPUTED ?? funnel.PERIMETER ?? 0, perimeter: funnel.PERIMETER ?? 0, candidates: funnel.CANDIDATE ?? 0, quarantine: funnel.QUARANTINE ?? 0,
    approved: funnel.APPROVED ?? 0, retired: funnel.RETIRED ?? 0,
    kept: sumSeries(calibration, 'kept'), used: sumSeries(calibration, 'used'), protectedCount: protections ? protections.rows.reduce((s, r) => s + (Number(r.values?.[0]) || 0), 0) : 0 }
}
const VERDICTS = { it: { CONFIRM: 'Si ritirano insieme', SPLIT: 'Da dividere', KEEP_OUT: 'Resta fuori dalla quarantena' },
  en: { CONFIRM: 'Retired together', SPLIT: 'To split', KEEP_OUT: 'Stays out of the quarantine' } }

/** The proposal (`moment` start) or the closing report (`moment` end) of a decommissioning program. */
export function decomReport({ root, lang = 'it', program, existing, moment = 'start' }) {
  const doc = moment === 'start' ? 'decom-proposal' : 'final-report'
  const w = reportWriter({ lang, existing, doc })
  const { t, number } = w
  const report = readJson(resolve(root, DECOM_REPORT))
  const review = readJson(resolve(root, DECOM_REVIEW))
  const reviews = Array.isArray(review) ? review : Array.isArray(review?.clusters) ? review.clusters : []
  const volumesRaw = readJson(resolve(root, FILES.volumes))
  const f = decomFactsOf(report)
  const step = moment === 'start' ? 'CC_DECOM_PROPOSAL' : 'CC_DECOM_FINAL_REPORT'
  const noReport = () => w.miss(t('le cifre del rapporto del comitato del decommissioning', 'the figures of the steering committee report of the decommissioning'), DECOM_REPORT, step)
  // the units a Clean Core analysis sent to this program (PO 5/12/2026): docs/analysis/<analysis>/inherited.json
  const inherited = (() => {
    const dir = resolve(root, 'docs/analysis')
    if (!existsSync(dir)) return []
    return readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).flatMap(e => {
      const j = readJson(join(dir, e.name, 'inherited.json'))
      return (j?.units ?? []).map(u => ({ ...u, analysis: j.title ?? j.analysis }))
    })
  })()

  for (const [k, v] of Object.entries({ analyzed: f.analyzed, perimeter: f.perimeter, candidates: f.candidates, quarantine: f.quarantine, approved: f.approved,
    retired: f.retired, kept: f.kept ?? 0, usedInQuarantine: f.used ?? 0, protected: f.protectedCount, clusters: reviews.length, received: inherited.length })) w.value(k, v)

  const sections = []
  const add = (title, body) => sections.push({ title, body })
  if (moment === 'start') {
    w.figure(number(f.analyzed), t('oggetti analizzati', 'objects analyzed'))
    w.figure(number(f.candidates), t('candidati al ritiro', 'retirement candidates'))
    w.figure(number(reviews.length), t('cluster con il parere dell\'architetto', 'clusters with the opinion of the architect'))
    w.figure(number(f.protectedCount), t('oggetti protetti', 'protected objects'))
  } else {
    w.figure(number(f.retired), t('oggetti ritirati', 'objects retired'))
    w.figure(number(f.kept ?? 0), t('oggetti tenuti', 'objects kept'))
    w.figure(number(f.used ?? 0), t('usati in quarantena e rimessi', 'used in quarantine and put back'))
    w.figure(number(f.analyzed), t('oggetti analizzati', 'objects analyzed'))
  }
  const funnelChart = report ? w.chart('funnel', t('Imbuto del decommissioning', 'Decommissioning funnel'), [{ label: t('Oggetti', 'Objects') }],
    (report.funnel ?? []).map(s => ({ label: s.label ?? s.step, values: [Number(s.count) || 0] }))) : ''
  const stack = (name, chart) => chart?.rows ? w.chart(name, chart.title, chart.series.map(s => ({ label: s.label, color: s.hex })), chart.rows.map(r => ({ label: r.label, values: r.values }))) : ''
  w.slide({ eyebrow: t('Sintesi', 'Summary'), heading: moment === 'start' ? t('La proposta di decommissioning', 'The decommissioning proposal')
    : t('Che cosa è stato ritirato', 'What was retired'), figures: true, part: 'summary' })
  if (report) w.slide({ eyebrow: t('Imbuto', 'Funnel'), heading: t('Dal perimetro al ritiro', 'From the perimeter to the retirement'), chart: `${doc}-funnel` })
  add(t('Sintesi per la direzione', 'Executive summary'), [w.figuresBlock(), report ? '' : noReport(),
    w.part('summary', t('sintesi per la direzione: che cosa si propone di ritirare e perché, che cosa si chiede di decidere; i numeri con i segnaposto {{...}}',
      'executive summary: what is proposed for retirement and why, what is asked to decide; the numbers as placeholders {{...}}')), funnelChart])
  add(t('Metodo', 'Method'), [report?.quality?.length ? table([t('Voce', 'Item'), t('Valore', 'Value')], report.quality.map(q => [q.label, q.value])) : (report ? '' : noReport()),
    t('La probabilità di ritiro viene dai segnali d\'uso, dai job, dai ruoli e dalle relazioni tra gli oggetti; nessun oggetto si cancella senza due conferme di una persona, una quarantena e il controllo dell\'uso.',
      'The likelihood of retirement comes from the usage signals, the jobs, the roles and the relations between the objects; no object is deleted without two confirmations of a person, a quarantine and the check of the usage.'),
    w.part('method', t('metodo: fonti, periodo osservato, che cosa non si è potuto leggere', 'method: sources, period observed, what could not be read'))])
  if (moment === 'start') {
    const byType = stack('types', f.charts.byType), packages = stack('packages', f.charts.packages)
    add(t('Dove sono i candidati', 'Where the candidates are'), [byType || (report ? t('Nessun candidato.', 'No candidate.') : noReport()), packages])
    const signals = f.charts.signals?.items ? w.chart('signals', f.charts.signals.title, [{ label: '%' }], f.charts.signals.items.map(i => ({ label: i.label, values: [Number(i.value) || 0] }))) : ''
    add(t('Perché sembrano non usati', 'Why they look unused'), [signals || (report ? t('Nessun segnale registrato.', 'No signal recorded.') : noReport())])
    add(t('Cluster e parere dell\'architetto', 'Clusters and opinion of the architect'), [reviews.length
      ? w.appTable('clusters', t('Cluster e parere dell\'architetto', 'Clusters and opinion of the architect'), [t('Cluster', 'Cluster'), t('Parere', 'Opinion'), t('Nota', 'Note')], reviews.map(r => [r.title ?? r.cluster ?? '', VERDICTS[lang][r.verdict] ?? r.verdict ?? '', r.note ?? '']))
      : w.miss(t('il parere dell\'architetto sui cluster', 'the opinion of the architect on the clusters'), DECOM_REVIEW, 'CC_DECOM_ARCH_REVIEW')])
    add(t('Unità ricevute da un\'analisi', 'Units received from an analysis'), [inherited.length
      ? table([t('Unità', 'Unit'), t('Titolo', 'Title'), t('Analisi', 'Analysis'), t('Oggetti', 'Objects')], inherited.map(u => [u.unit, u.title ?? '', u.analysis ?? '', String((u.objects ?? []).length)]))
      : t('Nessuna unità è arrivata da un\'analisi Clean Core.', 'No unit came from a Clean Core analysis.')])
    add(t('Roadmap', 'Roadmap'), [table([t('Fase', 'Phase'), t('Che cosa succede', 'What happens')], [
      [t('Prima conferma', 'First confirmation'), t('Una persona conferma la quarantena, cluster per cluster, o tiene gli oggetti', 'A person confirms the quarantine, cluster by cluster, or keeps the objects')],
      [t('Quarantena', 'Quarantine'), t('Gli oggetti restano nel sistema, fuori uso; un uso li rimette subito', 'The objects stay in the system, out of use; a use puts them back at once')],
      [t('Seconda conferma', 'Second confirmation'), t('Una persona conferma la cancellazione o tiene', 'A person confirms the deletion or keeps')],
      [t('Cancellazione', 'Deletion'), t('In una change request che rilascia una persona, con la copia per il ripristino', 'In a change request a person releases, with the copy for the restore')]]),
    w.part('roadmap', t('roadmap: tempi, giorni di quarantena, chi conferma', 'roadmap: timing, days of quarantine, who confirms'))])
    add(t('Decisioni da prendere', 'Decisions to take'), [reviews.length ? t(`I responsabili del programma confermano o rifiutano ognuno dei ${reviews.length} cluster nella prima conferma.`,
      `The owners of the program confirm or reject each of the ${reviews.length} clusters in the first confirmation.`) : t('Nessun cluster da confermare.', 'No cluster to confirm.')])
  } else {
    const calibration = stack('calibration', f.charts.calibration)
    add(t('Taratura del modello', 'Calibration of the model'), [calibration || (report ? t('Nessuna decisione registrata.', 'No decision recorded.') : noReport()),
      t('Per ogni fascia di probabilità, che cosa hanno deciso le persone: confermati e non usati, usati in quarantena, tenuti, ancora da decidere.',
        'For each band of likelihood, what the people decided: confirmed and not used, used in quarantine, kept, still to decide.')])
    const protections = stack('protections', f.charts.protections)
    add(t('Oggetti tenuti e protezioni', 'Objects kept and protections'), [protections || t('Nessuna protezione registrata.', 'No protection recorded.')])
    add(t('Lezioni', 'Lessons'), [w.part('lessons', t('lezioni del programma: che cosa rifare e che cosa cambiare', 'lessons of the program: what to do again and what to change'))])
  }
  const map = existsSync(resolve(root, 'docs/program/diagrams/as-is-custom-code-map.png'))
  add(t('Architettura: la mappa del codice', 'Architecture: the code map'), [map ? `![${t('Mappa del codice custom', 'Custom code map')}](diagrams/as-is-custom-code-map.png)`
    : w.miss(t('la mappa del codice custom', 'the custom code map'), 'docs/program/diagrams/as-is-custom-code-map.png', 'CC_ARCH_DIAGRAMS')])
  add(t('Schede per cluster', 'Cards by cluster'), reviews.length ? reviews.map(r => `### ${r.title ?? r.cluster}\n\n` + table([t('Voce', 'Item'), t('Valore', 'Value')], [
    [t('Parere dell\'architetto', 'Opinion of the architect'), VERDICTS[lang][r.verdict] ?? r.verdict ?? ''], [t('Nota', 'Note'), r.note ?? ''],
    [t('Dipendenze che attraversano i cluster', 'Dependencies across clusters'), (r.crossing ?? []).join(', ') || t('nessuna', 'none')],
    [t('Chiamate dinamiche a rischio', 'Dynamic calls at risk'), (r.dynamic ?? []).join(', ') || t('nessuna', 'none')]])) : [t('Nessun cluster.', 'No cluster.')])
  add(t('Rischi', 'Risks'), [w.part('risks', t('rischi, ognuno con probabilità, impatto e chi lo segue', 'risks, each with likelihood, impact and who follows it'))])
  add(t('Ipotesi e punti non verificati', 'Assumptions and points not verified'), [
    w.missing.length ? w.missing.map(m => `- ${m.what[0].toUpperCase()}${m.what.slice(1)}.`).join('\n') : t('Tutti i dati previsti sono registrati.', 'All the data expected are recorded.'),
    w.part('limits', t('ipotesi e punti che non si sono potuti verificare, e perché', 'assumptions and points that could not be verified, and why'))])
  add(t('Glossario', 'Glossary'), [glossaryOf('decom', lang)])

  const title = moment === 'start' ? t('Proposta di decommissioning', 'Decommissioning proposal') : t('Decommissioning: rapporto di chiusura', 'Decommissioning: closing report')
  const text = assembleReport({ kind: moment === 'start' ? 'decom-proposal' : 'final', lang, title, program: program ?? report?.subject?.title ?? null, sections })
  const data = reportData(w, { kind: moment === 'start' ? 'decom-proposal' : 'final:decom', title, inputs: { report, reviews, inherited, volumes: volumesRaw ?? null } })
  return { text, data, index: sections.map(s => s.title), appendix: [], authored: w.authored, missing: w.missing }
}

export { filled }
