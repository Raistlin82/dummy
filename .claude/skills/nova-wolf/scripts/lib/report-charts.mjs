// The charts of the client report of a Clean Core analysis (docs/program/charts/), drawn as draw.io pages from the data
// and exported as PNG with the draw.io command line, as the diagrams are: the same data give the same file, and a chart
// is never touched by hand. Four charts: the levels today and the target, the objects of each area by target level, the
// effort of each phase as a range, and the roadmap of the phases. Text never below 9 pt, nothing overlaps.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const CHARTS = ['levels', 'areas', 'effort', 'roadmap']
/** The colors of the Clean Core levels, the same meaning as the charts of the configurator (A good, D error). */
export const LEVEL_COLORS = { A: '188918', B: '07838F', C: 'C35500', D: 'D20A0A', UNKNOWN: '556B82' }
const INK = '1A1A21', MUTED = '5A5A66', RULE = 'D9DEE3'

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '&#10;')
const text = (id, value, x, y, w, h, { size = 12, bold = false, color = INK, align = 'left', valign = 'middle', font = 'Arial' } = {}) =>
  `<mxCell id="${id}" value="${esc(value)}" style="text;html=0;whiteSpace=wrap;align=${align};verticalAlign=${valign};fontFamily=${font};fontSize=${size};` +
  `fontStyle=${bold ? 1 : 0};fontColor=#${color};strokeColor=none;fillColor=none;spacing=0;" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`
const box = (id, x, y, w, h, fill, { stroke = 'none', label = '', size = 11, color = 'FFFFFF', bold = true, rounded = 0, dashed = false, font = 'Arial' } = {}) =>
  `<mxCell id="${id}" value="${esc(label)}" style="rounded=${rounded ? 1 : 0};arcSize=${rounded};whiteSpace=wrap;html=0;fillColor=#${fill};strokeColor=${stroke === 'none' ? 'none' : `#${stroke}`};` +
  `${dashed ? 'dashed=1;' : ''}fontFamily=${font};fontSize=${size};fontStyle=${bold ? 1 : 0};fontColor=#${color};spacing=2;" vertex="1" parent="1"><mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry"/></mxCell>`
const line = (id, x1, y1, x2, y2, color = RULE) =>
  `<mxCell id="${id}" style="endArrow=none;html=0;strokeColor=#${color};strokeWidth=1;" edge="1" parent="1"><mxGeometry relative="1" as="geometry">` +
  `<mxPoint x="${x1}" y="${y1}" as="sourcePoint"/><mxPoint x="${x2}" y="${y2}" as="targetPoint"/></mxGeometry></mxCell>`
const page = (name, width, height, cells, fingerprint) =>
  `<mxfile host="nova-wolf" type="device"><diagram id="${esc(name)}" name="${esc(name)}"><mxGraphModel dx="${width}" dy="${height}" grid="0" gridSize="10" guides="1" tooltips="1" connect="0" arrows="0" fold="1" page="1" pageScale="1" pageWidth="${width}" pageHeight="${height}" math="0" shadow="0">` +
  `<root><mxCell id="0"/><mxCell id="1" parent="0"/>${cells.join('')}` +
  `<mxCell id="fingerprint" value="" style="text;fontSize=1;strokeColor=none;fillColor=none;" vertex="1" parent="1" nova-fingerprint="${fingerprint}"><mxGeometry x="0" y="0" width="1" height="1" as="geometry"/></mxCell>` +
  `</root></mxGraphModel></diagram></mxfile>\n`

const LEVELS = ['A', 'B', 'C', 'D', 'UNKNOWN']
const levelName = (level, t) => level === 'UNKNOWN' ? t('Da verificare', 'To verify') : level

/** A legend of the levels in a row, at y. */
function legend(cells, x, y, t, prefix) {
  let at = x
  for (const level of LEVELS) {
    cells.push(box(`${prefix}-lg-${level}`, at, y + 3, 14, 14, LEVEL_COLORS[level]))
    const label = level === 'UNKNOWN' ? `? ${levelName(level, t)}` : `${t('Livello', 'Level')} ${level}`
    cells.push(text(`${prefix}-lgt-${level}`, label, at + 20, y, 130, 20, { size: 11, color: MUTED }))
    at += 150
  }
}

/** Levels today and target: two bars, each the whole of the objects, a segment per level with its count. */
function levelsChart(m, t, font) {
  const W = 960, cells = [], x0 = 150, bw = 760
  cells.push(text('title', t('Oggetti per livello Clean Core: oggi e obiettivo', 'Objects by Clean Core level: today and target'), 30, 20, 900, 30, { size: 18, bold: true, font }))
  const rows = [[t('Oggi', 'Today'), m.today], [t('Obiettivo', 'Target'), m.target]]
  rows.forEach(([label, counts], r) => {
    const y = 80 + r * 80
    cells.push(text(`l${r}`, label, 30, y, 110, 44, { size: 14, bold: true, font }))
    const total = LEVELS.reduce((s, l) => s + (counts[l] ?? 0), 0) || 1
    let at = x0
    for (const level of LEVELS) {
      const n = counts[level] ?? 0
      if (!n) continue
      const w = Math.max(2, Math.round(bw * n / total))
      cells.push(box(`b${r}-${level}`, at, y, w, 44, LEVEL_COLORS[level], { label: w >= 60 ? `${levelName(level, t)} ${n}` : '', size: 12, font }))
      // a segment too small for its label has it above, in the color of the text
      if (w < 60) cells.push(text(`bt${r}-${level}`, `${level === 'UNKNOWN' ? '?' : level} ${n}`, at + w / 2 - 22, y - 20, 44, 18, { size: 11, bold: true, color: INK, align: 'center', font }))
      at += w
    }
  })
  legend(cells, x0, 250, t, 'lv')
  return { width: W, height: 300, cells }
}

/** The objects of each area, a bar per area split by target level, its length the number of objects. */
function areasChart(m, t, font) {
  const W = 960, cells = [], x0 = 200, bw = 640
  const areas = m.areas
  const max = Math.max(1, ...areas.map(a => a.objects))
  cells.push(text('title', t('Oggetti per area e livello obiettivo', 'Objects by area and target level'), 30, 20, 900, 30, { size: 18, bold: true, font }))
  areas.forEach((a, r) => {
    const y = 70 + r * 44
    cells.push(text(`a${r}`, a.label, 30, y, 165, 32, { size: 12, bold: true, font }))
    let at = x0
    for (const level of LEVELS) {
      const n = a.target[level] ?? 0
      if (!n) continue
      const w = Math.max(2, Math.round(bw * n / max))
      cells.push(box(`a${r}-${level}`, at, y, w, 32, LEVEL_COLORS[level], { label: w >= 26 ? String(n) : '', size: 11, font }))
      at += w
    }
    cells.push(text(`n${r}`, `${a.objects}`, at + 8, y, 80, 32, { size: 12, color: MUTED, font }))
  })
  const y = 70 + areas.length * 44 + 16
  legend(cells, x0, y, t, 'ar')
  return { width: W, height: y + 50, cells }
}

/** The effort of each phase: the traditional estimate (manual work) and the one with Nova, each a bar to its highest, with the range beside. */
function effortChart(m, t, font, accent) {
  const W = 960, cells = [], x0 = 330, bw = 470
  const phases = m.phases.filter(p => p.effort.high > 0)
  const max = Math.max(1, ...phases.map(p => p.effort.high))
  cells.push(text('title', t('Impegno per fase: tradizionale e con WOLF (giorni persona, da–a)', 'Effort by phase: traditional and with WOLF (person-days, from–to)'), 30, 20, 900, 30, { size: 18, bold: true, font }))
  phases.forEach((p, r) => {
    const y = 70 + r * 76
    cells.push(text(`p${r}`, p.label, 30, y, 290, 56, { size: 12, bold: true, font }))
    const trad = Math.max(2, Math.round(bw * p.effort.high / max)), nova = Math.max(2, Math.round(bw * p.effort.nova.high / max))
    cells.push(box(`t${r}`, x0, y + 2, trad, 24, 'D9DEE3'))
    cells.push(text(`tv${r}`, p.effort.display, x0 + trad + 10, y, 170, 28, { size: 11, color: MUTED, font }))
    cells.push(box(`n${r}`, x0, y + 30, nova, 24, accent))
    cells.push(text(`nv${r}`, p.effort.nova.display, x0 + nova + 10, y + 28, 170, 28, { size: 11, color: INK, font }))
  })
  const y = 70 + phases.length * 76 + 6
  cells.push(box('lg-trad', x0, y + 3, 14, 14, 'D9DEE3'))
  cells.push(text('lg-tradt', t('Approccio tradizionale (manuale)', 'Traditional approach (manual)'), x0 + 20, y, 230, 20, { size: 11, color: MUTED, font }))
  cells.push(box('lg-nova', x0 + 260, y + 3, 14, 14, accent))
  cells.push(text('lg-novat', t('Con WOLF: la parte delle persone', 'With WOLF: the part of the people'), x0 + 280, y, 260, 20, { size: 11, color: MUTED, font }))
  return { width: W, height: y + 50, cells }
}

/** The roadmap: the phases one after the other, as long as their highest effort, with what each holds. */
function roadmapChart(m, t, font, accent) {
  const W = 960, cells = [], x0 = 30, bw = 900
  const phases = m.phases.filter(p => p.units > 0 || p.phase === 'SETUP')
  cells.push(text('title', t('Roadmap: le fasi in sequenza', 'Roadmap: the phases in sequence'), 30, 20, 900, 30, { size: 18, bold: true, font }))
  const weights = phases.map(p => Math.max(1, p.effort.high || 1))
  const sum = weights.reduce((a, b) => a + b, 0)
  let at = x0
  phases.forEach((p, r) => {
    const w = Math.max(150, Math.round(bw * weights[r] / sum))
    const fill = p.phase === 'RETIRE' ? '45454F' : p.phase === 'SETUP' ? '0E0E12' : r % 2 ? '26262E' : '333340'
    cells.push(box(`r${r}`, at, 80, w - 6, 70, fill, { label: `${r + 1}. ${p.label}`, size: 15, font, color: 'FFFFFF' }))
    cells.push(box(`rb${r}`, at, 150, w - 6, 6, accent))
    cells.push(text(`rt${r}`, [p.units ? `${p.units} ${t('unità', 'units')} · ${p.objects} ${t('oggetti', 'objects')}` : `${m.decisions.length} ${t('decisioni comuni, prima delle wave', 'shared decisions, before the waves')}`,
      p.effort.high ? `${t('con WOLF', 'with WOLF')} ${p.effort.nova.display}` : ''].filter(Boolean).join('\n'), at, 164, w - 6, 50, { size: 13, color: INK, font, valign: 'top' }))
    at += w
  })
  cells.push(line('axis', x0, 220, at - 6, 220))
  cells.push(text('note', t('Le fasi si susseguono; la durata dipende dalle persone e dalle wave in parallelo, e non è una data di calendario.',
    'The phases follow one another; their length depends on the people and the waves in parallel, and is not a calendar date.'), x0, 232, at - x0, 24, { size: 13, color: MUTED, font }))
  return { width: Math.max(W, at + 30), height: 280, cells }
}

/** The draw.io files of the charts: { name: xml }. `m` is the model of the report (lib/client-report.mjs). */
export function chartFiles(m, { lang = 'it', brand = {}, fingerprint = '' } = {}) {
  const t = (it, en) => lang === 'it' ? it : en
  const font = brand.font ?? 'Arial', accent = brand.colors?.accent ?? 'FFCC39'
  const make = { levels: () => levelsChart(m, t, font), areas: () => areasChart(m, t, font), effort: () => effortChart(m, t, font, accent),
    roadmap: () => roadmapChart(m, t, font, accent) }
  return Object.fromEntries(CHARTS.map(name => {
    const { width, height, cells } = make[name]()
    return [name, page(name, width, height, cells, fingerprint)]
  }))
}

/** Writes the charts in `dir` and exports their PNG with `exportPng(cli, file)`: the names written and those not exported. */
export function writeCharts(dir, files, { exportPng = null } = {}) {
  mkdirSync(dir, { recursive: true })
  const written = [], failed = []
  for (const [name, xml] of Object.entries(files)) {
    const file = join(dir, `${name}.drawio`)
    const same = existsSync(file) && readFileSync(file, 'utf8') === xml && existsSync(join(dir, `${name}.png`))
    if (!same) writeFileSync(file, xml)
    if (same) { written.push(`${name}.png`); continue }
    if (!exportPng) { failed.push(`${name}.png`); continue }
    ;(exportPng(file) ? written : failed).push(`${name}.png`)
  }
  return { written, failed }
}

/** The fingerprint a chart file was made with, or null. */
export const chartFingerprint = xml => /nova-fingerprint="([0-9a-f]*)"/.exec(String(xml ?? ''))?.[1] ?? null

// ---- the charts of the other reports of a program (as-is, final, dm-plan, decom-proposal): one generic chart, from a spec
// the report computes from its data. A spec is { name, title, series: [{ label, color }], rows: [{ label, values }] }: one
// horizontal bar per row, a segment per series (one series: a plain bar), the total at the end of the bar.

/** The colors of the series of a spec when it names none, in order: the same palette in the Word and in the PowerPoint. */
export const SERIES_COLORS = ['07838F', 'C35500', '188918', 'D20A0A', '556B82', '8A4FBF', 'B8860B']

/** The draw.io chart of a spec: { width, height, cells }. */
export function specChart(spec, { font = 'Arial', t = (it) => it } = {}) {
  const cells = [], x0 = 260, bw = 640, rowH = 34, gap = 14
  const series = spec.series?.length ? spec.series : [{ label: '' }]
  cells.push(text('title', spec.title, 30, 20, 900, 30, { size: 18, bold: true, font }))
  const rows = spec.rows ?? []
  const totals = rows.map(r => (r.values ?? []).reduce((s, v) => s + (Number(v) || 0), 0))
  const max = Math.max(1, ...totals)
  let y = 70
  if (series.length > 1) {
    let at = 30
    series.forEach((s, i) => {
      cells.push(box(`lg-${i}`, at, y + 3, 14, 14, s.color ?? SERIES_COLORS[i % SERIES_COLORS.length]))
      cells.push(text(`lgt-${i}`, s.label, at + 20, y, 170, 20, { size: 11, color: MUTED, font }))
      at += 190
    })
    y += 34
  }
  rows.forEach((r, n) => {
    cells.push(text(`r${n}`, r.label, 30, y, x0 - 40, rowH, { size: 12, font }))
    let at = x0
    ;(r.values ?? []).forEach((v, i) => {
      const value = Number(v) || 0
      if (!value) return
      const w = Math.max(2, Math.round(bw * value / max))
      cells.push(box(`b${n}-${i}`, at, y, w, rowH, series[i]?.color ?? SERIES_COLORS[i % SERIES_COLORS.length], { label: w >= 36 && series.length > 1 ? String(value) : '', size: 11, font }))
      at += w
    })
    cells.push(text(`t${n}`, String(totals[n]), at + 8, y, 80, rowH, { size: 12, bold: true, font }))
    y += rowH + gap
  })
  if (!rows.length) { cells.push(text('none', t('Nessun dato', 'No data'), x0, y, 400, rowH, { size: 12, color: MUTED, font })); y += rowH + gap }
  cells.push(line('axis', x0, 70 + (series.length > 1 ? 34 : 0) - 6, x0, y - gap + 6))
  return { width: 1000, height: y + 20, cells }
}

/** The draw.io files of the specs: { name: xml }. */
export function specChartFiles(specs, { lang = 'it', brand = {}, fingerprint = '' } = {}) {
  const t = (it, en) => lang === 'it' ? it : en
  const font = brand.font ?? 'Arial'
  return Object.fromEntries(specs.map(spec => {
    const { width, height, cells } = specChart(spec, { font, t })
    return [spec.name, page(spec.name, width, height, cells, fingerprint)]
  }))
}
