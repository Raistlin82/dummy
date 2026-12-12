// The PowerPoint of the client report of a Clean Core analysis: the synthesis for management (program-docs.mjs deliver
// --pptx). Cover, executive summary with the key figures, levels today and target, objects by area, effort by phase,
// roadmap, decisions, one slide per area, one slide AS-IS → TO-BE per pair of diagrams, closing. The charts are real
// charts of PowerPoint, from the data of the report (docs/program/client-report.json); the brand is docs/brand.
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pngSize } from '../guide/lib/brand.mjs'
import { requireInstalled } from '../guide/lib/model.mjs'
import { LEVEL_COLORS } from './report-charts.mjs'

const LEVELS = ['A', 'B', 'C', 'D', 'UNKNOWN']
const plain = text => String(text ?? '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim()

/** The deck as a buffer. `data` is client-report.json, `parts` the authored parts resolved, `dir` the folder of the images. */
export async function deckOf({ data, parts, brand, title, program, version, date, dir, fit = file => file }) {
  const PptxGenJS = requireInstalled('pptxgenjs')
  const pptx = new PptxGenJS()
  pptx.layout = 'LAYOUT_WIDE'
  const lang = data.lang ?? 'it'
  const t = (it, en) => lang === 'it' ? it : en
  const K = brand.colors, FONT = brand.font ?? 'Arial'
  const W = 13.333, H = 7.5
  const C = { bg: K.dark, card: K.darkCard, border: K.darkBorder, heading: K.darkHeading, text: K.darkText, muted: K.darkMuted, accent: K.accent }
  const vendor = brand.legal || brand.company || ''
  pptx.author = vendor; pptx.company = vendor; pptx.title = [program, title].filter(Boolean).join(' · ')
  const box = { fontFace: FONT, margin: 0, isTextBox: true }
  let count = 0
  const slides = []
  const logoOn = (slide, x, y, h) => {
    const file = brand.logoOnDark ?? brand.mark
    if (!file) return
    const { width, height } = pngSize(file)
    slide.addImage({ path: file, x: x - h * (width / height), y, h, w: h * (width / height) })
  }
  const frame = (eyebrow, heading) => {
    const slide = pptx.addSlide()
    slide.background = { color: C.bg }
    count++
    slide.addText(eyebrow.toUpperCase(), { ...box, x: 0.6, y: 0.4, w: 10.5, h: 0.3, fontSize: 11, bold: true, color: C.accent, charSpacing: 2 })
    slide.addText(heading, { ...box, x: 0.6, y: 0.7, w: 11.4, h: 0.75, fontSize: 26, bold: true, color: C.heading, valign: 'top', fit: 'shrink' })
    logoOn(slide, W - 0.6, 0.4, 0.3)
    slide.addShape('line', { x: 0.6, y: H - 0.5, w: W - 1.2, h: 0, line: { color: C.border, width: 0.75 } })
    slide.addText([vendor, program, `${t('Versione', 'Version')} ${version}`, date].filter(Boolean).join(' · '), { ...box, x: 0.6, y: H - 0.45, w: 10, h: 0.3, fontSize: 9, color: C.muted })
    slide.addText(String(count), { ...box, x: W - 1.2, y: H - 0.45, w: 0.6, h: 0.3, fontSize: 9, color: C.muted, align: 'right' })
    slides.push(slide)
    return slide
  }
  const card = (slide, x, y, w, h, label, value, note) => {
    slide.addShape('roundRect', { x, y, w, h, rectRadius: 0.08, fill: { color: C.card }, line: { color: C.border, width: 0.75 } })
    slide.addText(label.toUpperCase(), { ...box, x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.3, fontSize: 10, bold: true, color: C.muted, charSpacing: 1 })
    slide.addText(value, { ...box, x: x + 0.2, y: y + 0.45, w: w - 0.4, h: 0.7, fontSize: value.length > 10 ? 20 : 28, bold: true, color: C.accent, fit: 'shrink' })
    if (note) slide.addText(note, { ...box, x: x + 0.2, y: y + 1.15, w: w - 0.4, h: h - 1.25, fontSize: 11, color: C.text, valign: 'top', fit: 'shrink' })
  }
  const chartText = { fontFace: FONT, color: C.text }
  const levelName = l => l === 'UNKNOWN' ? t('Da verificare', 'To verify') : `${t('Livello', 'Level')} ${l}`
  const table = (slide, head, rows, { y = 1.65, widths, fontSize = 11 } = {}) => {
    const sum = (widths ?? head.map(() => 1)).reduce((a, b) => a + b, 0)
    slide.addTable([head.map(h => ({ text: h.toUpperCase(), options: { bold: true, color: C.accent, fontSize: 10, fill: { color: C.card } } })),
      ...rows.map(r => r.map((c, i) => ({ text: plain(c), options: { color: i === 0 ? C.heading : C.text, bold: i === 0, fontSize } })))],
    { x: 0.6, y, w: W - 1.2, colW: (widths ?? head.map(() => 1)).map(x => x / sum * (W - 1.2)), fontFace: FONT, border: { type: 'solid', color: C.border, pt: 0.75 },
      fill: { color: C.bg }, valign: 'middle', margin: 0.06, autoPage: false })
  }
  const chunk = (list, max) => { const n = Math.max(1, Math.ceil(list.length / max)); const size = Math.ceil(list.length / n); return Array.from({ length: n }, (_, i) => list.slice(i * size, i * size + size)) }

  // the other client reports of a program (as-is, final, dm-plan, decom-proposal; PO 5/12/2026, giro 10): the slides the
  // report lists in its data, each with its figures, its native chart from the spec of the chart or its table
  if (data.kind) {
    {
      const slide = pptx.addSlide()
      slide.background = { color: C.bg }
      count++
      if (brand.pattern) { const { width, height } = pngSize(brand.pattern); slide.addImage({ path: brand.pattern, x: 6.2, y: 2.2, w: 8.5, h: 8.5 * (height / width), transparency: 88 }) }
      logoOn(slide, W - 0.6, 0.55, 0.5)
      slide.addText(String(data.title ?? title).toUpperCase(), { ...box, x: 0.6, y: 2.2, w: 11, h: 0.4, fontSize: 13, bold: true, color: C.accent, charSpacing: 2 })
      slide.addText(program ?? data.title ?? title, { ...box, x: 0.6, y: 2.65, w: 11.5, h: 1.1, fontSize: 40, bold: true, color: C.heading, fit: 'shrink' })
      slide.addText(t('Sintesi per la direzione', 'Executive summary'), { ...box, x: 0.6, y: 3.85, w: 9.5, h: 0.6, fontSize: 20, color: C.text })
      slide.addShape('line', { x: 0.6, y: 5.6, w: 3, h: 0, line: { color: C.accent, width: 2 } })
      slide.addText([`${t('Versione', 'Version')} ${version}`, date, vendor].filter(Boolean).join(' · '), { ...box, x: 0.6, y: 5.8, w: 9, h: 0.35, fontSize: 12, color: C.muted })
    }
    for (const s of data.slides ?? []) {
      const slide = frame(s.eyebrow ?? '', s.heading ?? '')
      if (s.figures) {
        const shown = (data.figures ?? []).slice(0, 4)
        const cw = (W - 1.2 - 0.25 * Math.max(0, shown.length - 1)) / Math.max(1, shown.length)
        shown.forEach((f, i) => card(slide, 0.6 + i * (cw + 0.25), 1.7, cw, 1.5, f.label, f.value))
        const text = s.part && parts[s.part] ? plain(parts[s.part]).split(/\n+/).slice(0, 4).join('\n\n') : ''
        if (text) slide.addText(text, { ...box, x: 0.6, y: 3.45, w: W - 1.2, h: 3.1, fontSize: 12, color: C.text, valign: 'top', fit: 'shrink', paraSpaceAfter: 6 })
      }
      const spec = s.chart ? (data.charts ?? []).find(c => c.name === s.chart) : null
      if (spec?.rows?.length) {
        const series = spec.series?.length ? spec.series : [{ label: '' }]
        slide.addChart(pptx.ChartType.bar, series.map((x, i) => ({ name: x.label || spec.title, labels: spec.rows.map(r => r.label), values: spec.rows.map(r => Number(r.values?.[i]) || 0) })), {
          x: 0.6, y: 1.6, w: W - 1.2, h: 5.2, barDir: 'bar', barGrouping: series.length > 1 ? 'stacked' : 'clustered',
          chartColors: series.map((x, i) => x.color ?? ['07838F', 'C35500', '188918', 'D20A0A', '556B82', '8A4FBF'][i % 6]), showLegend: series.length > 1, legendPos: 'b',
          legendFontFace: FONT, legendColor: C.text, legendFontSize: 12, catAxisLabelColor: C.text, catAxisLabelFontSize: 12, catAxisLabelFontFace: FONT,
          valAxisLabelColor: C.muted, valGridLine: { color: C.border, size: 0.5 }, showValue: true, dataLabelColor: C.text, dataLabelFontSize: 11,
          catAxisOrientation: 'maxMin', ...chartText })
      } else if (spec) slide.addText(t('Nessun dato da mostrare.', 'No data to show.'), { ...box, x: 0.6, y: 1.8, w: W - 1.2, h: 0.5, fontSize: 14, color: C.muted })
      if (s.table) table(slide, s.table.head, s.table.rows, { fontSize: 12 })
    }
    for (const [key, eyebrow, heading] of [['risks', t('Rischi', 'Risks'), t('I rischi e chi li segue', 'The risks and who follows them')],
      ['roadmap', t('Prossimi passi', 'Next steps'), t('Che cosa succede ora', 'What happens now')]]) {
      if (!parts[key]) continue
      const slide = frame(eyebrow, heading)
      slide.addText(plain(parts[key]).split(/\n+/).slice(0, 8).join('\n\n'), { ...box, x: 0.6, y: 1.7, w: W - 1.2, h: 5, fontSize: 14, color: C.text, valign: 'top', fit: 'shrink' })
    }
    return { buffer: await pptx.write({ outputType: 'nodebuffer' }), slides: count }
  }
  // 1. cover
  {
    const slide = pptx.addSlide()
    slide.background = { color: C.bg }
    count++
    if (brand.pattern) { const { width, height } = pngSize(brand.pattern); slide.addImage({ path: brand.pattern, x: 6.2, y: 2.2, w: 8.5, h: 8.5 * (height / width), transparency: 88 }) }
    logoOn(slide, W - 0.6, 0.55, 0.5)
    slide.addText(t('ANALISI CLEAN CORE', 'CLEAN CORE ANALYSIS'), { ...box, x: 0.6, y: 2.2, w: 11, h: 0.4, fontSize: 13, bold: true, color: C.accent, charSpacing: 2 })
    slide.addText(program ?? title, { ...box, x: 0.6, y: 2.65, w: 11.5, h: 1.1, fontSize: 40, bold: true, color: C.heading, fit: 'shrink' })
    slide.addText(t('Sintesi per la direzione', 'Executive summary'), { ...box, x: 0.6, y: 3.85, w: 9.5, h: 0.6, fontSize: 20, color: C.text })
    slide.addShape('line', { x: 0.6, y: 5.6, w: 3, h: 0, line: { color: C.accent, width: 2 } })
    slide.addText([`${t('Versione', 'Version')} ${version}`, date, vendor].filter(Boolean).join(' · '), { ...box, x: 0.6, y: 5.8, w: 9, h: 0.35, fontSize: 12, color: C.muted })
  }
  // 2. executive summary
  {
    const slide = frame(t('Sintesi', 'Summary'), t('Che cosa dice l\'analisi', 'What the analysis says'))
    const cw = (W - 1.2 - 0.75) / 4
    const figures = [[t('Oggetti analizzati', 'Objects analyzed'), String(data.objects), `${data.units} ${t('unità funzionali', 'functional units')}`],
      [t('Livelli A e B', 'Levels A and B'), `${data.today.A + data.today.B} → ${data.target.A + data.target.B}`, t('oggi → obiettivo', 'today → target')],
      [t('Impegno con WOLF', 'Effort with WOLF'), data.effort.nova.display, `${t('tradizionale', 'traditional')} ${data.effort.display}`],
      [t('Decisioni da prendere', 'Decisions to take'), String(data.decisions.length), t('prima delle wave', 'before the waves')]]
    figures.forEach(([label, value, note], i) => card(slide, 0.6 + i * (cw + 0.25), 1.7, cw, 1.75, label, value, note))
    if (parts.summary) slide.addText(plain(parts.summary).split(/\n+/).slice(0, 4).join('\n\n'), { ...box, x: 0.6, y: 3.65, w: W - 1.2, h: 2.85, fontSize: 12, color: C.text, valign: 'top', fit: 'shrink', paraSpaceAfter: 6 })
    if (data.simulation) slide.addText(t('Simulazione: il sistema è stato letto, non modificato.', 'Simulation: the system was read, not changed.'), { ...box, x: 0.6, y: 6.62, w: 9, h: 0.3, fontSize: 10, italic: true, color: C.muted })
  }
  // 3. levels today and target
  {
    const slide = frame(t('Livelli Clean Core · oggi e obiettivo', 'Clean Core levels · today and target'),
      `${t('Gli oggetti ai livelli A e B passano da', 'Objects at levels A and B go from')} ${data.today.A + data.today.B} ${t('a', 'to')} ${data.target.A + data.target.B}`)
    slide.addChart(pptx.ChartType.bar, LEVELS.map(l => ({ name: levelName(l), labels: [t('Oggi', 'Today'), t('Obiettivo', 'Target')], values: [data.today[l], data.target[l]] })), {
      x: 0.6, y: 1.6, w: W - 1.2, h: 5.2, barDir: 'bar', barGrouping: 'stacked', chartColors: LEVELS.map(l => LEVEL_COLORS[l]), showLegend: true, legendPos: 'b',
      legendFontFace: FONT, legendColor: C.text, legendFontSize: 12, catAxisLabelColor: C.text, catAxisLabelFontSize: 14, catAxisLabelFontFace: FONT,
      valAxisLabelColor: C.muted, valAxisLabelFontFace: FONT, valGridLine: { color: C.border, size: 0.5 }, showValue: true, dataLabelColor: 'FFFFFF',
      dataLabelFontSize: 12, dataLabelFontFace: FONT, catAxisOrientation: 'maxMin', ...chartText })
  }
  // 4. by area
  {
    const slide = frame(t('Per area · livello obiettivo', 'By area · target level'), (() => {
      const open = [...data.areas].sort((a, b) => (b.target.C + b.target.D + b.target.UNKNOWN) - (a.target.C + a.target.D + a.target.UNKNOWN))[0]
      return open ? `${t('Le decisioni aperte pesano soprattutto su', 'The open decisions weigh mostly on')} ${open.label}` : t('Oggetti per area', 'Objects by area')
    })())
    slide.addChart(pptx.ChartType.bar, LEVELS.map(l => ({ name: levelName(l), labels: data.areas.map(a => a.label), values: data.areas.map(a => a.target[l]) })), {
      x: 0.6, y: 1.6, w: W - 1.2, h: 5.2, barDir: 'bar', barGrouping: 'stacked', chartColors: LEVELS.map(l => LEVEL_COLORS[l]), showLegend: true, legendPos: 'b',
      legendFontFace: FONT, legendColor: C.text, legendFontSize: 12, catAxisLabelColor: C.text, catAxisLabelFontSize: 12, catAxisLabelFontFace: FONT,
      valAxisLabelColor: C.muted, valGridLine: { color: C.border, size: 0.5 }, catAxisOrientation: 'maxMin' })
  }
  // 5. effort by phase
  const phases = data.phases.filter(p => p.units)
  {
    const slide = frame(t('Impegno · tradizionale e con WOLF', 'Effort · traditional and with WOLF'),
      `${t('Con WOLF alle persone restano', 'With WOLF the people keep')} ${data.effort.nova.display} ${t('invece di', 'instead of')} ${data.effort.display}`)
    slide.addChart(pptx.ChartType.bar, [{ name: t('Tradizionale (massimo)', 'Traditional (highest)'), labels: phases.map(p => p.label), values: phases.map(p => p.effort.high) },
      { name: t('Con WOLF (massimo)', 'With WOLF (highest)'), labels: phases.map(p => p.label), values: phases.map(p => p.effort.nova.high) }], {
      x: 0.6, y: 1.6, w: 7.6, h: 5.2, barDir: 'bar', barGrouping: 'clustered', chartColors: ['9C9CA6', C.accent], showLegend: true, legendPos: 'b', legendColor: C.text,
      legendFontFace: FONT, catAxisLabelColor: C.text, catAxisLabelFontFace: FONT, valAxisLabelColor: C.muted, valGridLine: { color: C.border, size: 0.5 },
      showValue: true, dataLabelColor: C.text, dataLabelFontSize: 11, catAxisOrientation: 'maxMin' })
    card(slide, 8.6, 1.7, W - 9.2, 1.9, t('Risparmio con WOLF', 'Saving with WOLF'), data.saving.display, `${t('con WOLF', 'with WOLF')} ${data.effort.nova.display}; ${t('tradizionale', 'traditional')} ${data.effort.display}`)
    slide.addText(data.effort.cost ? `${t('Costo', 'Cost')}: ${data.effort.cost}` : t('Il costo è l\'impegno per la tariffa giornaliera concordata nell\'offerta.', 'The cost is the effort times the daily rate agreed in the offer.'),
      { ...box, x: 8.6, y: 3.9, w: W - 9.2, h: 1.2, fontSize: 12, color: C.text, valign: 'top', fit: 'shrink' })
  }
  // the ATC findings of Clean Core, by group with the designed solution (PO 4/12/2026)
  // the short report after an upgrade (D3) has no findings, decisions nor cards
  if (data.atc?.groups?.length && !data.brief) chunk(data.atc.groups, 6).forEach((rows, i, all) => {
    const slide = frame(`${t('Rilievi ATC Clean Core', 'Clean Core ATC findings')}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`,
      `${data.atc.cleanCore} ${t('rilievi Clean Core su', 'Clean Core findings of')} ${data.atc.total}, ${t('in', 'in')} ${data.atc.groups.length} ${t('gruppi, ognuno con la sua soluzione', 'groups, each with its solution')}`)
    table(slide, [t('Gruppo', 'Group'), t('Rilievi', 'Findings'), t('Quick fix SAP', 'SAP quick fix'), t('Tradizionale', 'Traditional'), t('Con WOLF', 'With WOLF')],
      rows.map(g => [g.title ?? g.id, String(g.findings), String(g.quickfixes), g.effort?.display ?? '', g.effort?.nova?.display ?? '']), { widths: [5.4, 1.2, 1.4, 2.2, 2.0], fontSize: 11 })
  })
  // 6. roadmap
  {
    const slide = frame(t('Roadmap · le fasi in sequenza', 'Roadmap · the phases in sequence'),
      `${data.decisions.length === 1 ? t('Prima la decisione comune, poi', 'First the shared decision, then') : `${t('Prima le', 'First the')} ${data.decisions.length} ${t('decisioni comuni, poi', 'shared decisions, then')}`} ${data.phases.filter(p => p.units).length} ${t('fasi di lavoro', 'phases of work')}`)
    const shown = data.phases.filter(p => p.units || p.phase === 'SETUP')
    const pw = (W - 1.2 - 0.2 * (shown.length - 1)) / shown.length
    shown.forEach((p, i) => {
      const x = 0.6 + i * (pw + 0.2)
      slide.addShape('roundRect', { x, y: 1.8, w: pw, h: 3.6, rectRadius: 0.08, fill: { color: C.card }, line: { color: i === 0 ? C.accent : C.border, width: 1 } })
      slide.addText(String(i + 1).padStart(2, '0'), { ...box, x: x + 0.2, y: 1.95, w: 1, h: 0.6, fontSize: 28, bold: true, color: C.accent })
      slide.addText(p.label, { ...box, x: x + 0.2, y: 2.6, w: pw - 0.4, h: 0.8, fontSize: 16, bold: true, color: C.heading, valign: 'top', fit: 'shrink' })
      slide.addText(p.units ? `${p.units} ${t('unità', 'units')} · ${p.objects} ${p.objects === 1 ? t('oggetto', 'object') : t('oggetti', 'objects')}\n${t('con WOLF', 'with WOLF')} ${p.effort.nova.display}\n${t('tradizionale', 'traditional')} ${p.effort.display}` : `${data.decisions.length} ${t('decisioni comuni', 'shared decisions')}`,
        { ...box, x: x + 0.2, y: 3.5, w: pw - 0.4, h: 1.6, fontSize: 13, color: C.text, valign: 'top', fit: 'shrink' })
    })
    slide.addShape('line', { x: 0.6, y: 5.75, w: W - 1.2, h: 0, line: { color: C.accent, width: 2, endArrowType: 'triangle' } })
    if (parts.roadmap) slide.addText(plain(parts.roadmap).split(/\n+/)[0], { ...box, x: 0.6, y: 5.95, w: W - 1.2, h: 0.9, fontSize: 12, color: C.text, valign: 'top', fit: 'shrink' })
  }
  // 7. decisions
  chunk(data.brief ? [] : data.decisions, 5).forEach((rows, i, all) => {
    if (!rows.length) return
    const slide = frame(`${t('Decisioni da prendere', 'Decisions to take')}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`,
      `${data.decisions.length} ${t('decisioni portano in wave', 'decisions bring into a wave')} ${new Set(data.decisions.flatMap(d => d.unlocks ?? [])).size} ${t('unità', 'units')}`)
    table(slide, [t('Decisione', 'Decision'), t('Raccomandazione', 'Recommendation'), t('Unità', 'Units'), t('In wave dopo', 'Into a wave after')],
      rows.map(d => [d.title, d.recommendation ?? '', String(d.units.length), String(d.unlocks?.length ?? 0)]), { widths: [3.3, 6.2, 0.9, 1.3], fontSize: 11 })
  })
  // 8. one slide per area
  const phaseName = Object.fromEntries(data.phases.map(p => [p.phase, p.label]))
  const approach = { ON_STACK: t('Sullo stack', 'On-stack'), SIDE_BY_SIDE: t('SAP BTP side-by-side', 'SAP BTP side-by-side'), STANDARD: t('Standard', 'Standard'), RETIRE: t('Ritiro', 'Retirement') }
  // in volumes (D5, lotto 6) the summary lists the volumes; the cards are in the PowerPoint of each volume
  if (data.volumes?.length) chunk(data.volumes, 9).forEach((rows, i, all) => {
    const slide = frame(`${t('Volumi per area', 'Volumes by area')}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`,
      t(`Le schede delle unità sono in ${data.volumes.length} volumi, uno per area`, `The unit cards are in ${data.volumes.length} volumes, one per area`))
    table(slide, [t('Volume', 'Volume'), t('Area', 'Area'), t('Unità', 'Units'), t('Oggetti', 'Objects')],
      rows.map(v => [`Volume ${v.number}`, v.label, String(v.units), String(v.objects)]), { widths: [1.6, 6, 1.4, 1.4], fontSize: 12 })
  })
  for (const a of data.brief || data.volumes?.length ? [] : data.areas) {
    const cards = data.cards.filter(c => c.area === a.area)
    chunk(cards, 9).forEach((rows, i, all) => {
      const slide = frame(`${a.label} · ${a.units} ${t('unità', 'units')} · ${a.effort.display}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`,
        `${a.target.A + a.target.B} ${t('oggetti su', 'objects out of')} ${a.objects} ${t('ai livelli A e B dopo il programma', 'at levels A and B after the program')}`)
      table(slide, [t('Unità', 'Unit'), t('Che cosa fa', 'What it does'), t('Livello', 'Level'), t('Raccomandazione', 'Recommendation'), t('Fase', 'Phase'), t('Con WOLF', 'With WOLF')],
        rows.map(c => [c.unit, c.title ?? t('non verificato', 'not verified'), `${c.levelNow === 'UNKNOWN' ? '?' : c.levelNow} → ${c.levelTarget === 'UNKNOWN' ? '?' : c.levelTarget}`,
          c.recommendation ? approach[c.recommendation] ?? c.recommendation : t('non verificato', 'not verified'),
          c.phase === 'AFTER_DECISION' ? `${phaseName[c.phase]} ${c.decision}` : phaseName[c.phase] ?? t('Nessun intervento', 'No change'), c.nova]),
        { widths: [3, 3.6, 1, 2, 2, 1.4], fontSize: 10 })
    })
  }
  // the objects of SAP the code uses and that are not released, in three groups, and the plan of every unit step by step
  // (PO 10/12/2026: the analysis is the executive design of the refactoring)
  for (const g of data.brief || data.volumes?.length ? [] : data.uses ?? []) chunk(g.rows, 9).forEach((rows, i, all) => {
    const slide = frame(`${t('Oggetti SAP usati dal codice', 'SAP objects used by the code')}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`, g.title)
    table(slide, g.head, rows, { widths: [3, 2.2, 3.4, 3.4], fontSize: 10 })
  })
  const num = n => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { maximumFractionDigits: 2 }).format(n)
  const days = (low, high) => (low === null || low === undefined ? '—' : high !== null && high !== undefined && high !== low ? `${num(low)}-${num(high)}` : num(low))
  for (const c of data.brief || data.volumes?.length ? [] : data.cards.filter(x => x.plan)) chunk(c.plan.steps, 6).forEach((rows, i, all) => {
    const slide = frame(`${t('Piano di implementazione', 'Implementation plan')} · ${c.unit}${all.length > 1 ? ` · ${i + 1}/${all.length}` : ''}`,
      // the effort of WOLF, and the days of the steps only when they add up to it (client-report.mjs clientPlanOf): else none
      `${c.title ?? c.unit}: ${t('livello', 'level')} ${c.plan.target ?? '?'}${c.plan.low === null || c.plan.low === undefined ? '' : `, ${days(c.plan.low, c.plan.high)} ${t('giorni persona', 'person-days')}`}`)
    table(slide, [t('Passo', 'Step'), t('Che cosa', 'What'), t('Dove nel codice', 'Where in the code'), t('Tecnica', 'Technique'), t('Giorni', 'Days')],
      rows.map(s => [String(s.n), s.title, s.places || '—', s.technique || '—', days(s.low, s.high)]), { widths: [0.7, 3.2, 3.6, 3.2, 1], fontSize: 10 })
  })
  // 9. AS-IS → TO-BE
  for (const d of data.diagrams ?? []) {
    const slide = frame(t('Architettura', 'Architecture'), `${d.title}: AS-IS → TO-BE`)
    const half = (W - 1.2 - 0.6) / 2
    ;[[d.asIs, 0.6, 'AS-IS'], [d.toBe, 0.6 + half + 0.6, 'TO-BE']].forEach(([file, x, label]) => {
      slide.addText(label, { ...box, x, y: 1.55, w: half, h: 0.35, fontSize: 13, bold: true, color: C.accent })
      const path = resolve(dir, file)
      if (!existsSync(path)) return
      const { width, height } = pngSize(path)
      const maxH = 4.9, scale = Math.min(half / width, maxH / height)
      slide.addShape('rect', { x, y: 1.95, w: half, h: maxH, fill: { color: 'FFFFFF' }, line: { color: C.border, width: 0.75 } })
      slide.addImage({ path: fit(path, width * scale), x: x + (half - width * scale) / 2, y: 1.95 + (maxH - height * scale) / 2, w: width * scale, h: height * scale })
    })
    slide.addShape('line', { x: 0.6 + half + 0.1, y: 4.4, w: 0.4, h: 0, line: { color: C.accent, width: 2.5, endArrowType: 'triangle' } })
  }
  // 10. closing
  if (parts.closing) {
    const slide = frame(t('Prossimi passi', 'Next steps'), t('Che cosa serve per partire', 'What is needed to start'))
    slide.addText(plain(parts.closing).split(/\n+/).slice(0, 6).join('\n\n'), { ...box, x: 0.6, y: 1.7, w: W - 1.2, h: 5, fontSize: 15, color: C.text, valign: 'top', fit: 'shrink' })
  }
  return { buffer: await pptx.write({ outputType: 'nodebuffer' }), slides: count }
}
