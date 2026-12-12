// The annotated walkthrough the SAP Store accepts in place of a demo video: «annotated screenshots of the Solution
// in action from the perspective of the end customer, annotated in detail; not marketing videos; show the
// integration with SAP modules». A4 landscape: cover, the solution and its SAP components, the scenario and the
// one-time setup, one page per step, the trace from what was configured to where it is seen.
//
// Format of Nova ALM Bridge's docs/store-listing/src/build-walkthrough.mjs (2026-10-28), with the marker checks of
// Nova ArchiveLink Gateway's copy (docs/marketing/src/build-walkthrough.mjs, same day). Only the data differ
// between products, and they live in the product's store-materials.json.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { esc, imageSize, longDate, md, paragraphs } from './data.mjs';
import { mm, renderPdf } from './render.mjs';
import { dataUri as pngUri } from './brand.mjs';

const dataUri = (file) => {
  const ext = path.extname(file).slice(1).toLowerCase();
  const type = ext === 'svg' ? 'image/svg+xml' : ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
  // Data URIs, not file:// URLs: the page can then read the screenshot's pixels for the marker check.
  return `data:${type};base64,${readFileSync(file).toString('base64')}`;
};

const block = (b) => {
  if (b.h !== undefined) return `<h3>${md(b.h)}</h3>`;
  if (b.p !== undefined) return `<p>${md(b.p)}</p>`;
  if (b.small !== undefined) return `<p class="small">${md(b.small)}</p>`;
  if (b.list) return `<ul>${b.list.map((t) => `<li>${md(t)}</li>`).join('')}</ul>`;
  if (b.steps) return `<ol class="plain">${b.steps.map((t) => `<li>${md(t)}</li>`).join('')}</ol>`;
  if (b.box) return `<div class="box">${paragraphs(b.box).map((t) => `<p>${md(t)}</p>`).join('')}</div>`;
  if (b.table) return table(b.table);
  return '';
};

const table = (t) =>
  `<table><tr>${t.columns.map((c, i) => `<th${t.widths?.[i] ? ` style="width:${t.widths[i]}"` : ''}>${md(c)}</th>`).join('')}</tr>${t.rows
    .map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`)
    .join('')}</table>`;

export function walkthroughHtml(d) {
  const w = d.walkthrough;
  const B = d.brand;
  const mark = B.mark ?? B.logoOnDark;
  // every page: the mark, the legal name of the vendor and the footer of the document
  const footer = (extra) =>
    `<footer>${mark ? `<img class="fmark" src="${pngUri(mark)}" alt="${esc(B.company)}">` : ''}<span class="legal">${esc(B.legal)}</span> · ${esc(w.footer)}${extra ? ` · ${esc(extra)}` : ''}</footer>`;

  const figure = (s, file) => {
    const { width, height } = imageSize(file);
    const h = (w.anchorWidth * height) / width;
    const marks = s.markers
      .map(
        (m, i) =>
          `<span class="mark ${w.markerPlacement === 'centre' ? 'centre' : 'left'}" style="left:${((m.x / w.anchorWidth) * 100).toFixed(3)}%;top:${((m.y / h) * 100).toFixed(3)}%">${i + 1}</span>`,
      )
      .join('');
    return { html: `<figure style="--m:${w.markerSize}px"><img src="${dataUri(file)}" data-max="${w.maxImageWidth}">${marks}</figure>`, ratio: height / width };
  };

  const stepPage = (s, n) => {
    const file = path.join(w.screenshotsDir, s.image);
    const f = figure(s, file);
    // A wide, low screenshot takes the page's width, and its legend runs below in two columns, top to bottom;
    // otherwise the legend is one column to the right of the screenshot.
    const wide = f.ratio < 0.4;
    const rows = Math.ceil(s.markers.length / 2);
    const legend = `<ol class="legend"${wide ? ` style="grid-template-rows: repeat(${rows}, auto)"` : ''}>${s.markers
      .map((m) => `<li>${md(m.text)}</li>`)
      .join('')}</ol>`;
    return `
<section class="page step">
  <header><span class="part">${esc(w.parts[s.part] ?? s.part)}</span><span class="no">Step ${n}</span></header>
  <h2>${md(s.title)}</h2>
  <p class="intro">${md(s.intro)}</p>
  <div class="body ${wide ? 'wide' : ''}">${f.html}${legend}</div>
  ${footer(s.image)}
</section>`;
  };

  const solution = w.solution
    ? `
<section class="page">
  <header><span class="part">The solution</span></header>
  <h2>${md(w.solution.title)}</h2>
  <div class="cols">
    <div>
      ${w.solution.diagram ? `<img class="diagram" src="${dataUri(d.resolve(w.solution.diagram))}">` : ''}
      ${w.solution.caption ? `<p class="small" style="margin-top:3mm">${md(w.solution.caption)}</p>` : ''}
    </div>
    <div>${table({
      columns: w.solution.columns ?? ['SAP solution', 'Role in the walkthrough'],
      rows: d.sapSolutions.map((s) => [
        s.notRequired ? s.name : `**${s.name}**${s.qualifier ? `, ${s.qualifier}` : ''}`,
        s.role,
      ]),
    })}</div>
  </div>
  ${footer()}
</section>`
    : '';

  const setup = w.setup
    ? `
<section class="page setup">
  <header><span class="part">${esc(w.setup.header ?? 'Before step 1')}</span></header>
  <h2>${md(w.setup.title)}</h2>
  <div class="cols">${w.setup.columns.map((c) => `<div>${c.map(block).join('')}</div>`).join('')}</div>
  ${footer()}
</section>`
    : '';

  const ns = w.notShown;
  const trace = w.trace
    ? `
<section class="page">
  <header><span class="part">${esc(w.trace.header ?? 'End to end')}</span></header>
  <h2>${md(w.trace.title)}</h2>
  ${table({ columns: w.trace.columns, rows: w.trace.rows, widths: ['42%'] })}
  ${
    ns
      ? `<div class="box"><strong>${esc(ns.title ?? 'Not shown in this document.')}</strong> ${ns.text ? md(ns.text) : ''}${
          ns.items ? `<ul style="margin-top:1.5mm">${ns.items.map((t) => `<li>${md(t)}</li>`).join('')}</ul>` : ''
        }</div>`
      : ''
  }
  ${footer()}
</section>`
    : '';

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(d.product.name)} - solution walkthrough</title>
<style>
  @page { size: A4 landscape; margin: 0; }
  :root { --blue: #${d.brand.colors.accentText}; --ink: #${d.brand.colors.ink}; --muted: #${d.brand.colors.muted}; --rule: #${d.brand.colors.rule}; --brand-dark: #${d.brand.colors.dark}; --brand-accent: #${d.brand.colors.accent}; --brand-heading: #${d.brand.colors.darkHeading}; --brand-text: #${d.brand.colors.darkText}; --brand-muted: #${d.brand.colors.darkMuted}; --brand-border: #${d.brand.colors.darkBorder}; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10.5pt/1.42 "Helvetica Neue", Arial, "Liberation Sans", sans-serif; color: var(--ink); background: #fff; }
  .page { width: 297mm; height: 210mm; padding: 12mm 14mm 10mm; page-break-after: always; position: relative; overflow: hidden; }
  .page:last-child { page-break-after: auto; }
  h1 { font-size: 28pt; line-height: 1.15; margin: 0 0 4mm; }
  h2 { font-size: 15pt; margin: 1mm 0 1.5mm; }
  h3 { font-size: 11.5pt; margin: 4mm 0 1.5mm; }
  p { margin: 0 0 2.5mm; }
  code { font: 9pt "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace; background: #eef3f8; padding: 0 2px; border-radius: 2px; }
  mark { background: none; color: var(--blue); font-weight: 700; }
  header { display: flex; gap: 4mm; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .06em; color: var(--muted); }
  header .no { color: var(--blue); font-weight: 700; }
  footer { position: absolute; left: 14mm; right: 14mm; bottom: 6mm; font-size: 7.5pt; color: var(--muted); border-top: 1px solid var(--rule); padding-top: 1.5mm; display: flex; align-items: center; gap: 1.5mm; white-space: pre; }
  footer .fmark { height: 3.2mm; width: auto; }
  footer .legal { color: var(--ink); font-weight: 600; }
  .intro { color: var(--muted); max-width: 262mm; }
  .body { display: grid; grid-template-columns: 192mm 1fr; gap: 6mm; align-items: start; margin-top: 2mm; }
  .body.wide { grid-template-columns: 1fr; }
  .body.wide .legend { display: grid; grid-template-columns: 1fr 1fr; grid-auto-flow: column; column-gap: 8mm; }
  figure { position: relative; margin: 0 0 0 3mm; border: 1px solid var(--rule); border-radius: 3px; }
  figure img { display: block; width: 100%; }
  .mark { --m: 18px; position: absolute; width: var(--m); height: var(--m); border-radius: 50%; background: var(--blue); color: #fff; font: 700 calc(var(--m) * .55)/var(--m) Arial, "Liberation Sans", sans-serif; text-align: center; box-shadow: 0 0 0 2.5px #fff, 0 1px 4px rgba(0,0,0,.45); }
  figure .mark { --m: inherit; }
  /* left of the anchor: the circle ends 4 px before the point, so a label that starts there stays readable */
  .mark.left { margin: calc(var(--m) / -2) 0 0 calc(var(--m) * -1 - 4px); }
  .mark.centre { margin: calc(var(--m) / -2) 0 0 calc(var(--m) / -2); }
  .legend { margin: 0; padding: 0; list-style: none; counter-reset: m; font-size: 9.4pt; }
  .legend li { counter-increment: m; position: relative; padding-left: 8mm; margin-bottom: 2.1mm; break-inside: avoid; }
  .legend li::before { content: counter(m); position: absolute; left: 0; top: .5mm; width: 5.2mm; height: 5.2mm; border-radius: 50%; background: var(--blue); color: #fff; font: 700 8pt/5.2mm Arial, "Liberation Sans", sans-serif; text-align: center; }
  table { border-collapse: collapse; width: 100%; font-size: 9.2pt; }
  th, td { text-align: left; vertical-align: top; padding: 1.6mm 2.4mm; border-bottom: 1px solid var(--rule); }
  th { color: var(--muted); font-weight: 600; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .04em; }
  .cover { display: flex; flex-direction: column; justify-content: center; padding: 18mm 24mm; background: var(--brand-dark); color: var(--brand-heading); }
  .cover .brandlogo { position: absolute; left: 24mm; top: 16mm; height: 11mm; width: auto; }
  .cover .pattern { position: absolute; right: -40mm; bottom: -20mm; width: 190mm; opacity: .14; }
  .cover .kicker { color: var(--brand-accent); font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 10pt; margin-bottom: 3mm; position: relative; }
  .cover h1 { color: var(--brand-heading); position: relative; }
  .cover .lead { font-size: 13pt; color: var(--brand-text); max-width: 230mm; position: relative; }
  .cover .box { background: rgba(255,255,255,.06); border-left-color: var(--brand-accent); color: var(--brand-text); position: relative; }
  .cover code { background: rgba(255,255,255,.12); color: inherit; }
  .cover .when { margin-top: 6mm; color: var(--brand-muted); font-size: 9pt; position: relative; }
  .cover footer { color: var(--brand-muted); border-top-color: var(--brand-border); }
  .cover footer .legal { color: var(--brand-heading); }
  .box { border-left: 3px solid var(--blue); background: #f5f8fb; padding: 3mm 4mm; margin-top: 5mm; max-width: 250mm; font-size: 9.5pt; }
  .box p:last-child { margin-bottom: 0; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
  .diagram { width: 100%; border: 1px solid var(--rule); border-radius: 3px; }
  .small { color: var(--muted); font-size: 9pt; }
  ul, ol.plain { margin: 0 0 2mm; padding-left: 5mm; }
  li { margin-bottom: 1mm; }
  .setup ol.plain li { margin-bottom: 1.4mm; }
</style></head><body>

<section class="page cover">
  ${d.brand.pattern ? `<img class="pattern" src="${pngUri(d.brand.pattern)}" alt="" aria-hidden="true">` : ''}
  ${d.brand.logoOnDark ?? d.brand.mark ? `<img class="brandlogo" src="${pngUri(d.brand.logoOnDark ?? d.brand.mark)}" alt="${esc(d.brand.company)}">` : ''}
  <div class="kicker">${md(w.cover.kicker)}</div>
  <h1>${md(w.cover.title)}</h1>
  <p class="lead">${md(w.cover.lead)}</p>
  <div class="box">${paragraphs(w.cover.imagesNote).map((t) => `<p>${md(t)}</p>`).join('')}</div>
  <p class="when">Version ${esc(w.cover.version ?? d.product.documentVersion)} · ${esc(longDate(d.product.date))}</p>
  ${footer()}
</section>
${solution}
${setup}
${w.steps.map((s, i) => stepPage(s, i + 1)).join('')}
${trace}
</body></html>`;
}

/**
 * THE MARKERS AND THE PAGES, CHECKED ON THE RENDERED DOCUMENT (from Nova ArchiveLink Gateway, 2026-10-28). Defects a
 * reader sees at once and a script does not:
 *  · two circles that touch or overlap;
 *  · a circle over content, read from the screenshot's own pixels under the circle and a 1.5 px margin: more than
 *    1 % dark grey (text, icons, a field's border; Fiori's greys are bluish, so «grey» allows some tint) or more
 *    than 20 % solid blue (a button). Only the part of the circle inside the screenshot counts: with left-of-anchor
 *    a circle may hang over the screenshot's left edge, into the figure's margin;
 *  · a page whose content runs into its footer.
 * NOT caught, as measured there: a circle over a radio button or a checkbox, and a ring that only grazes a line of
 * small grey text. Every page is still looked at in the preview before publishing.
 */
function checkPage({ anchorWidth, placement, size }) {
  const problems = [];
  document.querySelectorAll('section.page').forEach((sec, p) => {
    const foot = sec.querySelector('footer');
    if (foot) {
      const limit = foot.getBoundingClientRect().top;
      const bottom = Math.max(...[...sec.querySelectorAll('h1,h2,h3,p,table,figure,li,.box')].map((e) => e.getBoundingClientRect().bottom));
      if (bottom > limit + 1) problems.push(`page ${p + 1}: the content runs ${Math.round(bottom - limit)} px into the footer`);
    }
  });
  document.querySelectorAll('section.step').forEach((sec, n) => {
    const step = `step ${n + 1}`;
    const fig = sec.querySelector('figure');
    const img = fig.querySelector('img');
    const box = img.getBoundingClientRect();
    const scale = img.naturalWidth / box.width;
    // From the circle's centre back to the anchor of the data, in anchor units: what a suggestion prints.
    const toAnchor = anchorWidth / img.naturalWidth;
    const offset = placement === 'centre' ? 0 : (size / 2 + 4) * scale; // .mark.left: centre size/2 + 4 px left of the anchor
    const marks = [...fig.querySelectorAll('.mark')].map((m) => {
      const r = m.getBoundingClientRect();
      return {
        n: m.textContent,
        x: (r.left + r.width / 2 - box.left) * scale,
        y: (r.top + r.height / 2 - box.top) * scale,
        radius: (r.width / 2 + 2.5) * scale,
        margin: 1.5 * scale,
      };
    });
    const gap = 4 * scale;
    const overlaps = (m, x, y) =>
      marks.filter((o) => o !== m && Math.hypot(o.x - x, o.y - y) < o.radius + m.radius + gap);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const under = (m, cx, cy) => {
      const R = m.radius + m.margin;
      const x0 = Math.max(0, Math.floor(cx - R));
      const y0 = Math.max(0, Math.floor(cy - R));
      const x1 = Math.min(canvas.width, Math.ceil(cx + R));
      const y1 = Math.min(canvas.height, Math.ceil(cy + R));
      if (x1 <= x0 || y1 <= y0) return { outside: true, ink: 0, blue: 0 };
      const px = ctx.getImageData(x0, y0, x1 - x0, y1 - y0).data;
      let inside = 0;
      let ink = 0;
      let blue = 0;
      for (let yy = y0; yy < y1; yy++)
        for (let xx = x0; xx < x1; xx++) {
          if (Math.hypot(xx - cx, yy - cy) > R) continue;
          inside++;
          const i = ((yy - y0) * (x1 - x0) + (xx - x0)) * 4;
          const [r, g, b] = [px[i], px[i + 1], px[i + 2]];
          const light = 0.299 * r + 0.587 * g + 0.114 * b;
          const tint = Math.max(r, g, b) - Math.min(r, g, b);
          if (light < 150 && tint < 70) ink++;
          if (b > 150 && b - r > 100) blue++;
        }
      return { outside: false, ink: inside ? ink / inside : 0, blue: inside ? blue / inside : 0 };
    };
    const clear = (m, cx, cy) => {
      const u = under(m, cx, cy);
      return !u.outside && u.ink <= 0.01 && u.blue <= 0.2 && cy > 0 && cy < canvas.height && overlaps(m, cx, cy).length === 0;
    };
    // The nearest free place on the same line first, then a little above or below.
    const suggest = (m) => {
      const stride = 4 * scale;
      for (let r = 1; r <= 60; r++)
        for (const [dx, dy] of [[-r, 0], [r, 0], [-r, -1], [r, -1], [-r, 1], [r, 1], [0, -r / 4], [0, r / 4]]) {
          const cx = m.x + dx * stride;
          const cy = m.y + dy * stride;
          if (clear(m, cx, cy))
            return `try [${Math.round((cx + offset) * toAnchor)}, ${Math.round(cy * toAnchor)}]`;
        }
      return 'no free place nearby: choose another point';
    };
    for (let a = 0; a < marks.length; a++)
      for (let b = a + 1; b < marks.length; b++) {
        const dist = Math.hypot(marks[a].x - marks[b].x, marks[a].y - marks[b].y);
        if (dist < marks[a].radius + marks[b].radius + gap)
          problems.push(`${step}: markers ${marks[a].n} and ${marks[b].n} overlap (centres ${Math.round(dist / scale)} px apart on the page); for ${marks[b].n} ${suggest(marks[b])}`);
      }
    for (const m of marks) {
      const u = under(m, m.x, m.y);
      const at = `at [${Math.round((m.x + offset) * toAnchor)}, ${Math.round(m.y * toAnchor)}]`;
      if (u.outside) {
        if (m.x > canvas.width || m.y > canvas.height || m.y < 0) problems.push(`${step}: marker ${m.n} falls outside the screenshot`);
        continue;
      }
      if (u.ink > 0.01) problems.push(`${step}: marker ${m.n} ${at} covers text or an icon, ${(100 * u.ink).toFixed(1)} % of the circle; ${suggest(m)}`);
      if (u.blue > 0.2) problems.push(`${step}: marker ${m.n} ${at} covers a button or a link, ${Math.round(100 * u.blue)} % of the circle; ${suggest(m)}`);
    }
  });
  return problems;
}

/** Scales the screenshots wider than data-max down, so the PDF stays small. After the checks, on the same page. */
function shrinkImages() {
  return Promise.all(
    [...document.querySelectorAll('figure img[data-max]')].map((img) => {
      const max = Number(img.dataset.max);
      if (img.naturalWidth <= max) return 0;
      const c = document.createElement('canvas');
      c.width = max;
      c.height = Math.round((img.naturalHeight * max) / img.naturalWidth);
      const ctx = c.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return new Promise((r) => {
        img.onload = r;
        img.src = c.toDataURL('image/png');
      });
    }),
  );
}

export async function buildWalkthrough(d, browser, { force = false } = {}) {
  const w = d.walkthrough;
  const preview = path.join(d.preview, 'walkthrough');
  const result = await renderPdf(browser, walkthroughHtml(d), {
    pdf: w.file,
    previewDir: preview,
    width: mm(297),
    height: mm(210),
    force: force || w.markerCheck === 'warn',
    before: async (page) => {
      const problems = await page.evaluate(checkPage, { anchorWidth: w.anchorWidth, placement: w.markerPlacement, size: w.markerSize });
      await page.evaluate(shrinkImages);
      return problems;
    },
  });
  return {
    ...result,
    name: 'walkthrough',
    files: [w.file],
    preview,
    summary: `${w.steps.length} steps, ${w.steps.reduce((n, s) => n + s.markers.length, 0)} markers`,
  };
}
