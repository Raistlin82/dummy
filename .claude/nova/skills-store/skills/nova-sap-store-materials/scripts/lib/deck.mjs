// The overview and technical decks, PPTX and PDF. The approach of Nova ArchiveLink Gateway (docs/presentazioni,
// 2026-10-21): a PPTX generated with PptxGenJS, 16:9, Arial so it renders the same in PowerPoint, Keynote and
// LibreOffice without embedded fonts; the PDF exported from that PPTX with LibreOffice
// (`soffice --headless --convert-to pdf`), so the PDF is exactly the deck. LibreOffice is therefore a requirement of
// this command; without it the PPTX is written and the PDF is reported as missing, never faked.
//
// Colours are the Key2Business tokens (assets/key2business/tokens.css), as in the marketing PDFs.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { imageSize, longDate, plain } from './data.mjs';
import { pptxgenjs, SKILL, soffice } from './deps.mjs';

const C = {
  bg: '0E0E12', card: '26262E', border: '333340', heading: 'EDECE9', text: 'C2C2CB', muted: '9C9CA6',
  amber: 'FFCC39', amberWash: '2A2617', ink: '0E0E12',
};
const FONT = 'Arial';
const W = 13.333;
const H = 7.5;

function frame(pptx, d, s, n, total) {
  const slide = pptx.addSlide();
  slide.background = { color: C.bg };
  if (s.eyebrow && s.type !== 'cover')
    slide.addText(plain(s.eyebrow).toUpperCase(), { x: 0.6, y: 0.45, w: 10, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.amber, charSpacing: 2 });
  if (s.title && s.type !== 'cover')
    slide.addText(plain(s.title), { x: 0.6, y: 0.75, w: 12, h: 0.7, fontFace: FONT, fontSize: 28, bold: true, color: C.heading });
  if (s.subtitle && s.type !== 'cover')
    slide.addText(plain(s.subtitle), { x: 0.6, y: 1.45, w: 12, h: 0.45, fontFace: FONT, fontSize: 14, color: C.text });
  slide.addShape('line', { x: 0.6, y: H - 0.55, w: W - 1.2, h: 0, line: { color: C.border, width: 0.75 } });
  slide.addText(`${d.brand.legal} · ${d.marketing.footer}`, { x: 0.6, y: H - 0.5, w: 9.5, h: 0.3, fontFace: FONT, fontSize: 9, color: C.muted, charSpacing: 1 });
  if (d.brand.mark && s.type !== 'cover') { const { width, height } = imageSize(d.brand.mark); slide.addImage({ path: d.brand.mark, x: W - 0.9, y: 0.45, h: 0.3, w: 0.3 * (width / height) }); }
  slide.addText(`${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, { x: W - 2.6, y: H - 0.5, w: 2, h: 0.3, fontFace: FONT, fontSize: 9, color: C.muted, align: 'right' });
  if (s.notes) slide.addNotes(plain(s.notes));
  return slide;
}

const top = (s) => (s.subtitle ? 2.1 : 1.75);

function cards(slide, list, y, cols, h) {
  const gap = 0.25;
  const w = (W - 1.2 - gap * (cols - 1)) / cols;
  list.forEach((c, i) => {
    const x = 0.6 + (i % cols) * (w + gap);
    const yy = y + Math.floor(i / cols) * (h + gap);
    slide.addShape('roundRect', { x, y: yy, w, h, rectRadius: 0.12, fill: { color: c.highlight ? C.amberWash : C.card }, line: { color: c.highlight ? '6B5A1E' : C.border, width: 0.75 } });
    const parts = [];
    if (c.eyebrow) parts.push({ text: `${plain(c.eyebrow).toUpperCase()}\n`, options: { fontSize: 10, bold: true, color: C.amber, charSpacing: 1.5 } });
    parts.push({ text: `${plain(c.title)}\n`, options: { fontSize: 16, bold: true, color: C.heading } });
    parts.push({ text: plain(c.text), options: { fontSize: 12, color: C.text } });
    slide.addText(parts, { x: x + 0.2, y: yy + 0.15, w: w - 0.4, h: h - 0.3, fontFace: FONT, valign: 'top', paraSpaceAfter: 4 });
  });
}

// What a slide holds against the room it has (F17): the PPTX does not shrink or clip text, so a long table or a card with
// too much text runs over the footer and only the preview shows it. A rough estimate with the room the layout gives: Arial
// is about half an em wide, a line a fifth taller than its size; red above the room, as marketing is.
const CHAR = 0.52;
const linesOf = (text, size, width) => {
  const perLine = Math.max(1, Math.floor((width * 72) / (size * CHAR)));
  return String(text ?? '').split('\n').reduce((n, p) => n + Math.max(1, Math.ceil(plain(p).length / perLine)), 0);
};
const heightOf = (text, size, width) => (linesOf(text, size, width) * size * 1.2) / 72;
const FOOT = H - 0.6; // the line above the footer is at H - 0.55

/** The slides of a deck that hold more than their room: [{ slide, title, what }]. */
export function deckOverflow(deck) {
  const out = [];
  deck.slides.forEach((s, i) => {
    const y = top(s);
    const add = (what) => out.push({ slide: i + 1, title: plain(s.title ?? s.type), what });
    if (s.type === 'bullets') {
      const need = (s.bullets ?? []).reduce((h, b) => h + heightOf(b, 18, 11.5) + 12 / 72, 0);
      if (need > H - y - 0.9) add(`the bullets need about ${need.toFixed(1)} in and the slide has ${(H - y - 0.9).toFixed(1)}: shorten them or split the slide`);
    } else if (s.type === 'cards') {
      const list = s.cards ?? [];
      const cols = s.columns ?? 3;
      const rows = Math.ceil(list.length / cols);
      const h = Math.min(2.6, (H - y - 0.9 - 0.25 * (rows - 1)) / rows);
      const w = (W - 1.2 - 0.25 * (cols - 1)) / cols - 0.4;
      list.forEach((c, k) => {
        const need = (c.eyebrow ? heightOf(c.eyebrow, 10, w) + 4 / 72 : 0) + heightOf(c.title, 16, w) + 4 / 72 + heightOf(c.text, 12, w);
        if (need > h - 0.3) add(`card ${k + 1} («${plain(c.title)}») needs about ${need.toFixed(1)} in and the card has ${(h - 0.3).toFixed(1)}: shorten the text, or use fewer columns and rows`);
      });
    } else if (s.type === 'steps') {
      const list = s.steps ?? [];
      const w = (W - 1.2 - 0.2 * (list.length - 1)) / list.length - 0.36;
      list.forEach((st, k) => {
        const need = 14 * 1.2 / 72 + (st.actor ? 10 * 1.2 / 72 : 0) + heightOf(st.title, 16, w) + (st.text ? heightOf(st.text, 12, w) : 0) + 4 * 4 / 72;
        if (need > 3.3) add(`step ${k + 1} («${plain(st.title)}») needs about ${need.toFixed(1)} in and the box has 3.3: shorten the text, or use fewer steps`);
      });
    } else if (s.type === 'table' && s.table) {
      const cols = s.table.columns.length;
      const w = (W - 1.2) / cols - 0.16;
      const row = (cells, size) => Math.max(...cells.map((c) => heightOf(c, size, w))) + 0.16;
      const need = row(s.table.columns, 11) + s.table.rows.reduce((h, r) => h + row(r, 12), 0);
      if (y + need > FOOT) add(`the table needs about ${need.toFixed(1)} in from ${y.toFixed(2)} and the footer is at ${FOOT.toFixed(1)}: fewer or shorter rows, or two slides`);
    }
  });
  return out;
}

function render(pptx, d, s, n, total) {
  const slide = frame(pptx, d, s, n, total);
  switch (s.type) {
    case 'cover': {
      { const f = d.brand.logoOnDark ?? d.brand.mark; const { width, height } = imageSize(f); slide.addImage({ path: f, x: 0.6, y: 0.55, h: 0.42, w: 0.42 * (width / height) }); }
      if (d.brand.pattern) { const { width, height } = imageSize(d.brand.pattern); slide.addImage({ path: d.brand.pattern, x: 6.2, y: 2.2, w: 8.5, h: 8.5 * (height / width), transparency: 88 }); }
      if (s.eyebrow) slide.addText(plain(s.eyebrow).toUpperCase(), { x: 0.6, y: 2.2, w: 11, h: 0.4, fontFace: FONT, fontSize: 13, bold: true, color: C.amber, charSpacing: 2 });
      slide.addText(plain(s.title ?? d.product.name), { x: 0.6, y: 2.65, w: 11, h: 1.1, fontFace: FONT, fontSize: 44, bold: true, color: C.heading });
      if (s.subtitle) slide.addText(plain(s.subtitle), { x: 0.6, y: 3.8, w: 9.5, h: 1.2, fontFace: FONT, fontSize: 18, color: C.text, valign: 'top' });
      slide.addText(longDate(d.product.date), { x: 0.6, y: 5.6, w: 6, h: 0.35, fontFace: FONT, fontSize: 12, color: C.muted });
      if (d.brand.mark) { const { width, height } = imageSize(d.brand.mark); slide.addImage({ path: d.brand.mark, x: W - 2.4, y: 2.4, w: 1.6 * Math.min(1, width / height), h: 1.6 * Math.min(1, height / width) }); }
      break;
    }
    case 'bullets':
      slide.addText(
        (s.bullets ?? []).map((b) => ({ text: plain(b), options: { bullet: { code: '25B8' }, color: C.text, breakLine: true } })),
        { x: 0.6, y: top(s), w: 11.8, h: H - top(s) - 0.9, fontFace: FONT, fontSize: 18, valign: 'top', paraSpaceAfter: 12 },
      );
      break;
    case 'cards': {
      const cols = s.columns ?? 3;
      const rows = Math.ceil((s.cards ?? []).length / cols);
      cards(slide, s.cards ?? [], top(s), cols, Math.min(2.6, (H - top(s) - 0.9 - 0.25 * (rows - 1)) / rows));
      break;
    }
    case 'steps': {
      const list = s.steps ?? [];
      const gap = 0.2;
      const w = (W - 1.2 - gap * (list.length - 1)) / list.length;
      list.forEach((st, i) => {
        const x = 0.6 + i * (w + gap);
        slide.addShape('roundRect', { x, y: top(s), w, h: 3.6, rectRadius: 0.12, fill: { color: C.card }, line: { color: C.border, width: 0.75 } });
        slide.addText(
          [
            { text: `${String(i + 1).padStart(2, '0')}\n`, options: { fontSize: 14, bold: true, color: C.amber } },
            ...(st.actor ? [{ text: `${plain(st.actor).toUpperCase()}\n`, options: { fontSize: 10, color: C.muted, charSpacing: 1.5 } }] : []),
            { text: `${plain(st.title)}\n`, options: { fontSize: 16, bold: true, color: C.heading } },
            ...(st.text ? [{ text: plain(st.text), options: { fontSize: 12, color: C.text } }] : []),
          ],
          { x: x + 0.18, y: top(s) + 0.15, w: w - 0.36, h: 3.3, fontFace: FONT, valign: 'top', paraSpaceAfter: 4 },
        );
      });
      break;
    }
    case 'table': {
      const t = s.table;
      const head = t.columns.map((c) => ({ text: plain(c).toUpperCase(), options: { bold: true, color: C.amber, fontSize: 11, fill: { color: C.card } } }));
      const rows = t.rows.map((r) => r.map((c, i) => ({ text: plain(c), options: { color: i === 0 ? C.heading : C.text, bold: i === 0, fontSize: 12 } })));
      slide.addTable([head, ...rows], { x: 0.6, y: top(s), w: W - 1.2, fontFace: FONT, border: { type: 'solid', color: C.border, pt: 0.75 }, fill: { color: C.bg }, valign: 'middle', margin: 0.08 });
      break;
    }
    case 'image': {
      const file = d.resolve(s.image);
      const { width, height } = imageSize(file);
      const boxW = W - 1.2;
      const boxH = H - top(s) - (s.caption ? 1.45 : 0.9);
      const scale = Math.min(boxW / width, boxH / height);
      const iw = width * scale;
      const ih = height * scale;
      slide.addImage({ path: file, x: 0.6 + (boxW - iw) / 2, y: top(s), w: iw, h: ih });
      if (s.caption) slide.addText(plain(s.caption), { x: 0.6, y: top(s) + ih + 0.12, w: boxW, h: 0.45, fontFace: FONT, fontSize: 12, color: C.muted, align: 'center' });
      break;
    }
    case 'closing': {
      const c = d.contacts;
      slide.addText(
        [
          { text: `${c.email}\n`, options: { color: C.amber, fontSize: 18, bold: true } },
          ...(c.website ? [{ text: `${c.website.replace(/^https?:\/\//, '')}\n`, options: { color: C.amber, fontSize: 16 } }] : []),
          ...(d.product.vendorLegal ? [{ text: `${d.product.vendorLegal}${d.product.tagline ? ` · ${d.product.tagline}` : ''}`, options: { color: C.muted, fontSize: 12 } }] : []),
        ],
        { x: 0.6, y: 2.4, w: 9, h: 1.6, fontFace: FONT, valign: 'top', paraSpaceAfter: 6 },
      );
      if (s.bullets) slide.addText(s.bullets.map((b) => ({ text: plain(b), options: { bullet: true, color: C.text, breakLine: true } })), { x: 0.6, y: 4.2, w: 9, h: 2, fontFace: FONT, fontSize: 14 });
      if (d.brand.mark) { const { width, height } = imageSize(d.brand.mark); slide.addImage({ path: d.brand.mark, x: W - 2.6, y: 2.2, w: 1.8 * Math.min(1, width / height), h: 1.8 * Math.min(1, height / width) }); }
      break;
    }
    default:
      throw new Error(`slide ${n}: unknown type ${s.type}`);
  }
}

export async function buildDecks(d) {
  // the colors of the brand (scripts/lib/brand.mjs): Key2Business unless docs/brand/brand.json says otherwise
  const k = d.brand.colors;
  Object.assign(C, { bg: k.dark, card: k.darkCard, border: k.darkBorder, heading: k.darkHeading, text: k.darkText, muted: k.darkMuted, amber: k.accent, ink: k.dark });
  const lines = [];
  let ok = true;
  const decks = Object.entries(d.decks);
  if (!decks.length) return { ok: true, lines: ['  · no decks in the data: nothing to do'] };
  const PptxGenJS = pptxgenjs(d.base);
  const office = soffice();
  for (const [kind, deck] of decks) {
    const pptx = new PptxGenJS();
    pptx.layout = 'LAYOUT_WIDE';
    pptx.author = d.product.vendorLegal ?? d.product.vendor;
    pptx.company = d.product.vendorLegal ?? d.product.vendor;
    pptx.title = deck.title;
    const over = deckOverflow(deck);
    for (const o of over) lines.push(`  ✗ ${kind}: slide ${o.slide} («${o.title}»): ${o.what}`);
    if (over.length) ok = false;
    deck.slides.forEach((s, i) => render(pptx, d, s, i + 1, deck.slides.length));
    mkdirSync(path.dirname(deck.pptx), { recursive: true });
    await pptx.writeFile({ fileName: deck.pptx });
    lines.push(`  ✓ ${path.relative(process.cwd(), deck.pptx)} (${deck.slides.length} slides)`);
    if (!office) {
      ok = false;
      lines.push(`  ✗ ${kind}: PDF not written, LibreOffice not found (install it, or set NOVA_SOFFICE to soffice)`);
      continue;
    }
    // A profile of its own, so a LibreOffice already open on the workstation does not swallow the conversion.
    const work = mkdtempSync(path.join(tmpdir(), 'nova-deck-'));
    try {
      const r = spawnSync(
        office.cmd,
        [`-env:UserInstallation=${pathToFileURL(path.join(work, 'profile')).href}`, '--headless', '--convert-to', 'pdf', '--outdir', work, deck.pptx],
        { encoding: 'utf8', timeout: 180_000 },
      );
      const pdf = readdirSync(work).find((f) => f.endsWith('.pdf'));
      if (r.status !== 0 || !pdf) {
        ok = false;
        lines.push(`  ✗ ${kind}: LibreOffice did not convert the deck: ${(r.stderr || r.stdout || '').trim().slice(0, 300)}`);
      } else {
        copyFileSync(path.join(work, pdf), deck.pdf);
        lines.push(`  ✓ ${path.relative(process.cwd(), deck.pdf)} (${office.version}, ${(statSync(deck.pdf).size / 1e6).toFixed(2)} MB)`);
      }
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
    // The PDF pages as PNG, to look at: with pdftoppm when it is there.
    const preview = path.join(d.preview, `deck-${kind}`);
    if (existsSync(deck.pdf)) {
      rmSync(preview, { recursive: true, force: true });
      mkdirSync(preview, { recursive: true });
      const r = spawnSync('pdftoppm', ['-r', '60', '-png', deck.pdf, path.join(preview, 'p')], { encoding: 'utf8' });
      if (r.error) lines.push(`    preview: pdftoppm not found, open ${path.relative(process.cwd(), deck.pdf)} to look at it`);
      else lines.push(`    preview: ${path.relative(process.cwd(), preview)} (${readdirSync(preview).length} pages, look at every one)`);
    }
  }
  return { ok, lines };
}
