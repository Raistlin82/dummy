// program-docs.mjs client: the client report of a Clean Core analysis (references/client-report.md). Writes
// docs/program/client-report.md, its data docs/program/client-report.json and the charts docs/program/charts/*.drawio
// with their PNG; --check writes nothing and says what is missing, empty, out of date or not for a client.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { DATA, DOCUMENT, VOLUME_FILE, VOLUME_UNITS, clientDocument, clientProblems, modelOf } from './client-report.mjs'
import { chartFiles, specChartFiles, writeCharts } from './report-charts.mjs'
import { drawioCli, exportPng } from '../program-diagrams.mjs'
import { programOf } from './program-data.mjs'
import { loadBrand } from '../guide/lib/brand.mjs'

/** The views that have an AS-IS and a TO-BE diagram, as pairs side by side: [{ view, title, asIs, toBe }]. */
export function diagramPairs(root, lang = 'it') {
  const dir = resolve(root, 'docs/program/diagrams')
  if (!existsSync(dir)) return []
  const files = new Set(readdirSync(dir))
  const t = (it, en) => lang === 'it' ? it : en
  const TITLES = {
    landscape: t('Landscape dei sistemi', 'System landscape'), 'custom-code-map': t('Mappa del codice custom', 'Custom code map'),
    'clean-core': t('Livelli Clean Core per package', 'Clean Core levels by package'), waves: t('Wave del programma', 'Waves of the program')
  }
  const views = [...files].map(f => /^as-is-(.+)\.png$/.exec(f)?.[1]).filter(view => view && files.has(`to-be-${view}.png`)).sort((a, b) => {
    const order = ['context', 'landscape', 'custom-code-map', 'clean-core', 'waves']
    return (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99) || a.localeCompare(b)
  })
  // a title the diagrams step wrote beside the pair: diagrams/<view>.title.txt, first line in the language of the report
  return views.map(view => {
    const own = files.has(`${view}.title.txt`) ? readFileSync(resolve(dir, `${view}.title.txt`), 'utf8').split('\n').find(Boolean)?.trim() : null
    return { view, title: own ?? TITLES[view] ?? view, asIs: `diagrams/as-is-${view}.png`, toBe: `diagrams/to-be-${view}.png` }
  })
}

export async function clientCommand({ root, values, language, log, env, shown, report }) {
  const file = resolve(root, DOCUMENT)
  const existing = existsSync(file) ? readFileSync(file, 'utf8') : null
  const lang = language(existing)
  // the program: the option, the installation, else the one the document already names (a check without options)
  const program = values.program ?? programOf(root).title ?? /^\*\*(?:Programma|Program):\*\* (.+)$/m.exec(existing ?? '')?.[1] ?? null
  const m = modelOf(root, { lang, program })
  const diagrams = diagramPairs(root, lang)
  const { text, data, volumes = [] } = clientDocument(m, { existing, diagrams })
  if (values.check) return report(clientProblems(root, m, { text, diagrams, volumes }).map(p => p.replace(/^(docs\/[^\s:]+)/, f => shown(resolve(root, f)))))

  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, text)
  writeFileSync(resolve(root, DATA), JSON.stringify(data, null, 2) + '\n')
  log(`wrote ${shown(file)} · ${m.units.length} units, ${m.units.filter(u => u.card).length} cards, figures ${m.source === 'export' ? 'as recorded by Nova (export)' : 'with the rules of Nova (no export yet)'}`)
  let brand = {}
  try { brand = loadBrand(resolve(root, values.brand ?? 'docs/brand')) } catch (error) { log(`  ! brand: ${error.message}`) }
  const cli = values['no-png'] ? null : drawioCli(env)
  const charts = writeCharts(resolve(root, 'docs/program/charts'), chartFiles(m, { lang, brand, fingerprint: m.fingerprint }),
    { exportPng: cli ? f => exportPng(cli, f, 1, 'A4', env).written.length > 0 : null })
  log(`charts: ${charts.written.length} exported${charts.failed.length ? `, not exported: ${charts.failed.join(', ')}${cli ? '' : ' (the draw.io command line is not installed)'}` : ''}`)
  // the volumes of a large analysis (D5): each with its data and its charts; a volume written before for an area the
  // analysis no longer has (or when it is one document again) goes away, only if program-docs.mjs wrote it
  const keep = new Set(volumes.map(v => v.file))
  for (const f of readdirSync(dirname(file)).filter(f => VOLUME_FILE.test(f) && !keep.has(f))) {
    if (!readFileSync(resolve(dirname(file), f), 'utf8').startsWith('<!-- program-docs.mjs client-volume ')) { log(`  ! ${shown(resolve(dirname(file), f))}: not written by program-docs.mjs, left as it is`); continue }
    for (const gone of [f, f.replace(/\.md$/, '.json')]) rmSync(resolve(dirname(file), gone), { force: true })
    log(`removed ${shown(resolve(dirname(file), f))}: a volume of no area of the analysis`)
  }
  for (const v of volumes) {
    writeFileSync(resolve(root, v.document), v.text)
    writeFileSync(resolve(root, v.dataFile), JSON.stringify(v.data, null, 2) + '\n')
    const made = writeCharts(resolve(root, v.charts), specChartFiles(v.specs, { lang, brand, fingerprint: m.fingerprint }),
      { exportPng: cli ? f => exportPng(cli, f, 1, 'A4', env).written.length > 0 : null })
    if (made.failed.length && cli) log(`  ! ${shown(resolve(root, v.charts))}: not exported: ${made.failed.join(', ')}`)
  }
  if (volumes.length) log(`${volumes.length} volumes by area (more than ${VOLUME_UNITS} units): ${volumes.map(v => shown(resolve(root, v.document))).join(', ')}`)
  const missing = m.units.filter(u => !u.card).map(u => u.unit)
  if (missing.length && !m.brief) log(`  cards to write (docs/program/objects/<unit>.json): ${missing.length}, first ${missing.slice(0, 5).join(', ')}`)
  if (!diagrams.length && !m.brief) log('  no AS-IS and TO-BE pair of diagrams in docs/program/diagrams yet')
  return 0
}
