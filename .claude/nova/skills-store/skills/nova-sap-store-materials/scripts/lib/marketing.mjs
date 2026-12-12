// The three marketing PDFs for the SAP Store's Marketing Materials field, on the Key2Business design system:
// solution brief (2 × A4), architecture (1 × A4 landscape), security and trust (1 × A4).
//
// The layout is the one Nova ALM Bridge's artboards were drawn with on the design canvas (docs/marketing/src/*.dc.html,
// 2026-10-17) and that Nova ArchiveLink Gateway copied: the same six components of the design system (Logo,
// NodeGlyph, Eyebrow, Tag, Checklist, Pipeline), reproduced as plain markup with its tokens as
// scripts/render-marketing.mjs of both repositories does. What changed is where the words come from: the
// product's store-materials.json, so no product keeps its own artboards or renderer.
//
// Fonts are the two OFL fonts in assets/fonts, the design-system files are in assets/key2business: no network.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { esc, md } from './data.mjs';
import { SKILL } from './deps.mjs';
import { renderPdf } from './render.mjs';

const DS = path.join(SKILL, 'assets', 'key2business');
const FONTS = path.join(SKILL, 'assets', 'fonts');

const style = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${v}`)
    .join('; ');

// the brand of the product (scripts/lib/brand.mjs): the wordmark for dark backgrounds and the mark
let BRAND = null;
const logo = (variant, color, height, alt) => {
  const file = variant === 'mark' ? BRAND?.mark ?? BRAND?.logoOnDark : BRAND?.logoOnDark ?? BRAND?.mark;
  const src = file ? `data:image/png;base64,${readFileSync(file).toString('base64')}` : `assets/logo/key2-${variant}-${color}.png`;
  return `<img src="${src}" alt="${esc(alt)}" style="height:${height}px;width:auto;display:block">`;
};

/** The connector pattern, as a CSS mask. Chromium does not apply a mask loaded from file://, so it goes in as data. */
const glyph = ({ opacity, scale, position = 'right top' }) => {
  if (BRAND && !BRAND.pattern) return '';
  const png = readFileSync(BRAND?.pattern ?? path.join(DS, 'assets', 'brand', 'connector-pattern-white.png')).toString('base64');
  const url = `url('data:image/png;base64,${png}')`;
  return `<div aria-hidden="true" style="${style({
    position: 'absolute', inset: 0, pointerEvents: 'none', opacity, backgroundColor: 'var(--accent)',
    WebkitMaskImage: url, maskImage: url, WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat',
    WebkitMaskPosition: position, maskPosition: position, WebkitMaskSize: `${scale}px auto`, maskSize: `${scale}px auto`,
  })}"></div>`;
};

const eyebrow = (text, color = 'var(--text-accent)') =>
  text
    ? `<div style="${style({ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-eyebrow)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--ls-eyebrow)', textTransform: 'uppercase', color, margin: 0 })}">${md(text)}</div>`
    : '';

const TONES = {
  neutral: { color: 'var(--text-secondary)', borderColor: 'var(--border-subtle)', background: 'var(--surface-inset)' },
  amber: { color: 'var(--amber-500)', borderColor: 'var(--amber-tint-24)', background: 'var(--amber-tint-08)' },
  solid: { color: 'var(--on-accent)', borderColor: 'transparent', background: 'var(--accent)' },
};
const tag = (text, tone = 'neutral') =>
  `<span style="${style({ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-micro)', fontWeight: 'var(--fw-medium)', letterSpacing: 'var(--ls-tag)', textTransform: 'uppercase', borderRadius: 'var(--radius-pill)', border: '1px solid', whiteSpace: 'nowrap', ...TONES[tone] })}">${md(text)}</span>`;

const checklist = (items, columns = 2) =>
  `<ul style="${style({ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0,1fr))`, gap: 'var(--space-3)' })}">${items
    .map(
      (it) =>
        `<li style="${style({ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' })}"><span style="${style({ flex: '0 0 auto', color: 'var(--accent)', fontWeight: 'var(--fw-bold)', fontSize: '15px', lineHeight: 1.5 })}">✓</span><span style="${style({ color: 'var(--text-secondary)', fontSize: 'var(--fs-body)', lineHeight: 'var(--lh-normal)' })}">${md(it)}</span></li>`,
    )
    .join('')}</ul>`;

const pipeline = (stages) =>
  `<div style="${style({ display: 'flex', alignItems: 'stretch', flexWrap: 'wrap', gap: 'var(--space-2)' })}">${stages
    .map((s, i) => {
      const stage = `<div style="${style({ flex: '1 1 0', minWidth: '130px', display: 'flex', flexDirection: 'column', gap: '6px', padding: 'var(--space-4) var(--space-4)', background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)' })}"><span style="${style({ fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-micro)', fontWeight: 'var(--fw-bold)', color: 'var(--text-accent)', letterSpacing: '0.06em' })}">${String(i + 1).padStart(2, '0')}</span><span style="${style({ fontFamily: 'var(--font-display)', fontSize: 'var(--fs-h4)', fontWeight: 'var(--fw-extrabold)', color: 'var(--text-heading)', lineHeight: 1.05 })}">${esc(s.code)}</span>${
        s.label ? `<span style="${style({ fontSize: 'var(--fs-caption)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-normal)' })}">${md(s.label)}</span>` : ''
      }${
        s.caption ? `<span style="${style({ marginTop: '2px', fontFamily: 'var(--font-mono)', fontSize: '10px', fontWeight: 'var(--fw-medium)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' })}">${esc(s.caption)}</span>` : ''
      }</div>`;
      const arrow = i < stages.length - 1 ? `<span style="${style({ flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', fontSize: '15px', padding: '0 2px' })}">▶</span>` : '';
      return stage + arrow;
    })
    .join('')}</div>`;

const PAGE = "box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column; background: #0e0e12; color: #ffffff; font-family: Manrope, -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";
const footerBar = (left, right) =>
  `<div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; padding-top: 16px; border-top: 1px solid #333340; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; letter-spacing: 0.14em; color: #9c9ca6"><span>${esc(left)}</span><span>${right}</span></div>`;
const card = (c, opts = {}) =>
  `<div style="display: flex; flex-direction: column; gap: 8px; padding: ${opts.padding ?? '16px 22px'}; background: ${c.highlight ? 'rgba(255,204,57,0.08)' : '#26262e'}; border: 1px solid ${c.highlight ? 'rgba(255,204,57,0.24)' : '#333340'}; border-radius: 18px">${eyebrow(c.eyebrow)}${
    opts.noTitle ? '' : `<div style="font-size: 18px; line-height: 1.25; font-weight: 700; color: #edece9">${md(c.title)}</div>`
  }<div style="font-size: ${opts.size ?? 14}px; line-height: 1.5; color: #c2c2cb">${md(c.text)}</div></div>`;

function briefPage1(d) {
  const b = d.marketing.brief.page1;
  const items = b.does.items
    .map((it, i) => {
      const hi = it.highlight;
      return `<div style="display: flex; gap: 24px; align-items: flex-start; padding: 20px 24px; background: #26262e; border: 1px solid ${hi ? 'rgba(255,204,57,0.24)' : '#333340'}; border-radius: 18px">
<div style="flex: 0 0 auto; width: 44px; height: 44px; border-radius: 10px; background: ${hi ? '#ffcc39' : 'rgba(255,204,57,0.14)'}; color: ${hi ? '#0e0e12' : '#ffcc39'}; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 15px; font-weight: 700">${String(i + 1).padStart(2, '0')}</div>
<div style="display: flex; flex-direction: column; gap: 6px"><div style="font-size: 19px; line-height: 1.25; font-weight: 700; color: #edece9">${md(it.title)}</div><div style="font-size: 15px; line-height: 1.5; color: #c2c2cb">${md(it.text)}</div></div></div>`;
    })
    .join('');
  return `<div class="sheet" style="width: 794px; height: 1123px; padding: 56px 56px 40px; gap: 28px; ${PAGE}">
<div style="position: absolute; left: 380px; top: 0; width: 414px; height: 520px; overflow: hidden">${glyph({ opacity: 0.12, scale: 420 })}</div>
<div style="position: relative; display: flex; justify-content: space-between; align-items: center">${logo('wordmark', 'white', 30, `${d.product.vendor}Business`)}${tag(b.tag ?? 'Solution brief', 'amber')}</div>
<div style="position: relative; display: flex; flex-direction: column; gap: 16px; padding-top: 12px">${eyebrow(b.eyebrow)}
<h1 style="margin: 0; font-size: 60px; line-height: 1.05; font-weight: 800; letter-spacing: -0.02em; color: #edece9">${md(b.headline ?? d.product.name)}</h1>
<p style="margin: 0; max-width: 600px; font-size: 26px; line-height: 1.25; font-weight: 700; letter-spacing: -0.01em; color: #edece9; text-wrap: balance">${md(b.subhead)}</p>
<p style="margin: 0; max-width: 580px; font-size: 18px; line-height: 1.5; color: #c2c2cb; text-wrap: pretty">${md(b.lead)}</p></div>
<div style="display: flex; flex-direction: column; gap: 12px; padding-top: 8px; border-top: 1px solid #333340"><div style="padding-top: 20px">${eyebrow(b.challenge.eyebrow ?? 'The challenge', 'var(--text-muted)')}</div>
<p style="margin: 0; font-size: 16px; line-height: 1.6; color: #c2c2cb; text-wrap: pretty">${md(b.challenge.text)}</p></div>
<div style="display: flex; flex-direction: column; gap: 16px">${eyebrow(b.does.eyebrow ?? `What ${d.product.name} does`, 'var(--text-muted)')}<div style="display: flex; flex-direction: column; gap: 12px">${items}</div></div>
${footerBar(d.marketing.footer, '<span style="color: #ffcc39">01</span> / 02')}
</div>`;
}

function briefPage2(d) {
  const b = d.marketing.brief.page2;
  const c = d.contacts;
  const planes = b.planes?.length
    ? `<div style="display: grid; grid-template-columns: repeat(${b.planes.length}, minmax(0, 1fr)); gap: 16px">${b.planes.map((p) => card(p, { noTitle: true, size: 15, padding: '22px 24px' })).join('')}</div>`
    : '';
  const tags = b.needs.tags.map((t) => (typeof t === 'string' ? tag(t) : tag(t.text, t.tone))).join('');
  return `<div class="sheet" style="width: 794px; height: 1123px; padding: 56px 56px 40px; gap: 32px; ${PAGE}">
<div style="display: flex; flex-direction: column; gap: 12px">${eyebrow(b.how.eyebrow ?? 'How it works')}<h2 style="margin: 0; font-size: 34px; line-height: 1.12; font-weight: 800; letter-spacing: -0.01em; color: #edece9">${md(b.how.title)}</h2></div>
${pipeline(b.how.stages)}
${planes}
<div style="display: flex; flex-direction: column; gap: 16px">${eyebrow(b.benefits.eyebrow ?? 'Why it fits your landscape', 'var(--text-muted)')}${checklist(b.benefits.items, 2)}</div>
<div style="display: flex; flex-direction: column; gap: 12px">${eyebrow(b.needs.eyebrow ?? 'What you need', 'var(--text-muted)')}<div style="display: flex; flex-wrap: wrap; gap: 8px">${tags}</div></div>
<div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 24px 28px; background: #26262e; border: 1px solid #333340; border-radius: 18px">
<div style="display: flex; flex-direction: column; gap: 6px">${eyebrow(b.cta.eyebrow ?? 'Talk to us')}<div style="font-size: 20px; line-height: 1.3; font-weight: 700; color: #edece9">${md(b.cta.title)}</div>
<div style="display: flex; gap: 16px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 14px"><a href="mailto:${esc(c.email)}" style="text-decoration: none">${esc(c.email)}</a>${c.website ? `<a href="https://${esc(c.website.replace(/^https?:\/\//, ''))}" style="text-decoration: none">${esc(c.website.replace(/^https?:\/\//, ''))}</a>` : ''}${c.phone ? `<span style="color:#c2c2cb">${esc(c.phone)}</span>` : ''}</div>
${d.product.vendorLegal ? `<div style="font-size: 13px; line-height: 1.4; color: #9c9ca6">${esc(d.product.vendorLegal)}${d.product.tagline ? ` · ${esc(d.product.tagline)}` : ''}</div>` : ''}</div>
${logo('mark', 'amber', 72, `${d.product.vendor} mark`)}</div>
${footerBar(d.marketing.footer, '<span style="color: #ffcc39">02</span> / 02').replace('margin-top: auto; ', '')}
</div>`;
}

function security(d) {
  const s = d.marketing.security;
  return `<div class="sheet" style="width: 794px; height: 1123px; padding: 56px 56px 40px; gap: 20px; ${PAGE}">
<div style="position: absolute; left: 420px; top: 0; width: 374px; height: 300px; overflow: hidden">${glyph({ opacity: 0.1, scale: 360 })}</div>
<div style="position: relative; display: flex; justify-content: space-between; align-items: center">${logo('wordmark', 'white', 30, `${d.product.vendor}Business`)}${tag(s.tag ?? 'Security and trust', 'amber')}</div>
<div style="position: relative; display: flex; flex-direction: column; gap: 14px">${eyebrow(s.eyebrow ?? `${d.product.name} · Data protection`)}
<h1 style="margin: 0; font-size: 42px; line-height: 1.08; font-weight: 800; letter-spacing: -0.02em; color: #edece9; text-wrap: balance">${md(s.title)}</h1>
<p style="margin: 0; max-width: 600px; font-size: 17px; line-height: 1.55; color: #c2c2cb; text-wrap: pretty">${md(s.lead)}</p></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px">${s.principles.map((p) => card(p)).join('')}</div>
${
  s.identity
    ? `<div style="display: flex; gap: 20px; align-items: center; padding: 20px 24px; background: rgba(255,204,57,0.08); border: 1px solid rgba(255,204,57,0.24); border-radius: 18px">${logo('mark', 'amber', 48, `${d.product.vendor} mark`)}<div style="display: flex; flex-direction: column; gap: 6px">${eyebrow(s.identity.eyebrow ?? 'Identity and access')}<div style="font-size: 15px; line-height: 1.5; color: #c2c2cb">${md(s.identity.text)}</div></div></div>`
    : ''
}
${footerBar(d.marketing.footer, esc(d.contacts.email.toUpperCase()))}
</div>`;
}

/** The architecture page: a grid of lanes joined by arrows, instead of the canvas's absolute positions. */
function architecture(d) {
  const a = d.marketing.architecture;
  const lanes = a.lanes;
  const zone = (label, highlight, inner, extra = '') =>
    `<div style="position: relative; box-sizing: border-box; padding: 34px 16px 16px; background: ${highlight ? 'rgba(255,204,57,0.08)' : '#131319'}; border: 1px dashed ${highlight ? 'rgba(255,204,57,0.24)' : '#45454f'}; border-radius: 18px; display: flex; flex-direction: column; gap: 16px; justify-content: center; ${extra}"><div style="position: absolute; left: 16px; top: 10px; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; line-height: 16px; letter-spacing: 0.1em; text-transform: uppercase; color: ${highlight ? '#ffcc39' : '#9c9ca6'}">${esc(label)}</div>${inner}</div>`;
  const box = (b, opts = {}) =>
    `<div style="box-sizing: border-box; padding: ${b.big ? '16px' : '10px 12px'}; display: flex; align-items: center; justify-content: center; text-align: center; background: #26262e; border: 1px solid ${opts.amber || b.big ? 'rgba(255,204,57,0.24)' : '#333340'}; border-radius: 14px; font-size: 15px; line-height: ${b.big ? 24 : 21}px; min-height: ${b.big ? 160 : b.detail ? 64 : 48}px; ${b.big ? 'flex: 1;' : ''}"><span>${
      b.detail || b.accent || b.big ? `<b style="${b.big ? 'font-size: 18px' : ''}">${md(b.title)}</b>` : `<b>${md(b.title)}</b>`
    }${b.detail ? `<br><span style="color: #9c9ca6">${md(b.detail)}</span>` : ''}${b.accent ? `<br><span style="color: #ffcc39">${md(b.accent)}</span>` : ''}</span></div>`;
  const arrowCol = (labels) =>
    // the label wraps inside its column (it must not reach the lane next to it, F13); the render refuses what still overflows
    `<div data-fit-box style="display: flex; flex-direction: column; justify-content: space-around; padding: 34px 4px 0; min-width: 0">${(labels.length ? labels : ['']).map(
      (l) => `<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 0">${l ? `<span data-fit style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: 0.06em; color: #ffcc39; white-space: normal; text-align: center; overflow-wrap: anywhere; max-width: 100%">${esc(l)}</span>` : ''}${hArrow('#ffcc39')}</div>`,
    ).join('')}</div>`;
  const cols = lanes.length === 3 ? '200px 1fr 400px 1fr 210px' : '1fr 96px 1fr';
  const grid = [];
  lanes.forEach((l, i) => {
    grid.push(zone(l.label, l.highlight, l.boxes.map((b) => box(b)).join('')));
    if (i < lanes.length - 1) grid.push(arrowCol(a.flows?.[i] ?? ['']));
  });
  const t = a.top;
  let top = '';
  if (t) {
    const cells = [];
    cells.push(t.actor ? `<div style="display:flex;align-items:center;padding-top:36px">${box(t.actor)}</div>` : '<div></div>');
    cells.push(
      t.actor
        ? `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:36px;gap:2px"><span style="font-size:13px;color:#c2c2cb">${esc(t.actorLink ?? '')}</span>${hArrow('#ffcc39')}</div>`
        : '<div></div>',
    );
    cells.push(t.provider ? zone(t.provider.label, false, box(t.provider.box)) : '<div></div>');
    cells.push('<div></div>');
    cells.push(
      t.note
        ? `<div style="display:flex;align-items:center;padding-top:36px"><div style="box-sizing: border-box; width: 100%; padding: 14px 16px; text-align: center; background: rgba(255,204,57,0.14); border: 1px solid rgba(255,204,57,0.24); border-radius: 14px; font-size: 14px; line-height: 20px; color: #edece9">${md(t.note).replace(/<mark>/g, '<b style="color:#ffcc39">').replace(/<\/mark>/g, '</b>')}</div></div>`
        : '<div></div>',
    );
    top = `<div style="display: grid; grid-template-columns: ${cols}; gap: 0 0; align-items: stretch">${lanes.length === 3 ? cells.join('') : cells.slice(0, 3).join('')}</div>`;
    if (t.provider && (t.down || t.up)) {
      const link = `<div style="display: flex; justify-content: center; gap: 56px; height: 72px; align-items: center">
<div style="display:flex;align-items:center;gap:10px"><span style="font-size:13px;line-height:16px;color:#c2c2cb;text-align:right">${md(t.down ?? '')}</span>${vArrow('down')}</div>
<div style="display:flex;align-items:center;gap:10px">${vArrow('up')}<span style="font-size:13px;line-height:16px;color:#c2c2cb">${md(t.up ?? '')}</span></div></div>`;
      const before = '<div></div><div></div>';
      top += `<div style="display: grid; grid-template-columns: ${cols}">${before}${link}</div>`;
    }
  }
  return `<div class="sheet" style="width: 1123px; height: 794px; padding: 56px 72px 40px; gap: 0; ${PAGE}; color: #edece9">
<div style="display: flex; justify-content: space-between; align-items: center"><div style="font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 13px; line-height: 18px; letter-spacing: 0.14em; text-transform: uppercase; color: #ffcc39">${esc(a.eyebrow ?? 'Architecture · at a glance')}</div>${logo('wordmark', 'white', 22, `${d.product.vendor}Business`)}</div>
<div style="margin-top: 8px; font-size: 32px; line-height: 38px; font-weight: 800; letter-spacing: -0.01em; color: #edece9">${md(a.title)}</div>
${a.subtitle ? `<div style="margin-top: 6px; width: 700px; font-size: 16px; line-height: 24px; color: #c2c2cb">${md(a.subtitle)}</div>` : ''}
<div style="margin-top: 22px; display: flex; flex-direction: column">${top}
<div style="display: grid; grid-template-columns: ${cols}; min-height: 236px">${grid.join('')}</div></div>
${a.caption ? `<div style="margin-top: 26px; font-size: 14px; line-height: 22px; color: #9c9ca6">${md(a.caption)}</div>` : ''}
<div style="margin-top: auto; display: flex; justify-content: space-between; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 12px; line-height: 16px; letter-spacing: 0.14em; color: #9c9ca6"><span>${esc(d.marketing.footer)}</span><span>${esc(a.footerRight ?? (d.contacts.website ?? '').replace(/^https?:\/\//, '').toUpperCase())}</span></div>
</div>`;
}

const hArrow = (color) =>
  `<svg width="56" height="10" viewBox="0 0 64 10" preserveAspectRatio="none" aria-hidden="true" style="display:block;overflow:visible"><path d="M 2 5 L 56 5" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path d="M 54 1 L 62 5 L 54 9 Z" fill="${color}"/></svg>`;
const vArrow = (dir) =>
  `<svg width="10" height="64" viewBox="0 0 10 64" aria-hidden="true" style="display:block;overflow:visible">${
    dir === 'down'
      ? '<path d="M 5 2 L 5 56" stroke="#9c9ca6" stroke-width="2" stroke-linecap="round"/><path d="M 1 54 L 5 62 L 9 54 Z" fill="#9c9ca6"/>'
      : '<path d="M 5 62 L 5 8" stroke="#9c9ca6" stroke-width="2" stroke-linecap="round"/><path d="M 1 10 L 5 2 L 9 10 Z" fill="#9c9ca6"/>'
  }</svg>`;

function documentHtml(sheets, w, h) {
  const fonts = pathToFileURL(FONTS).href;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<base href="${pathToFileURL(DS).href}/">
<link rel="stylesheet" href="tokens.css">
<style>
@font-face { font-family: Manrope; src: url('${fonts}/Manrope-latin.woff2') format('woff2'); font-weight: 200 800; }
@font-face { font-family: 'JetBrains Mono'; src: url('${fonts}/JetBrainsMono-latin.woff2') format('woff2'); font-weight: 100 800; }
@page { size: ${w}px ${h}px; margin: 0; }
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; background: #0e0e12; -webkit-font-smoothing: antialiased; }
p { margin: 0; }
a { color: #ffcc39; }
code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: .9em; }
mark { background: none; color: #ffcc39; }
.sheet { break-after: page; }
.sheet:last-child { break-after: auto; }
</style></head><body>
${sheets.join('\n')}
</body></html>`;
}

/** A sheet whose content is taller than the sheet: the text does not fit and must be shortened. */
async function overflow(page) {
  return page.evaluate(() =>
    [...document.querySelectorAll('.sheet')].flatMap((s, i) => {
      const r = s.getBoundingClientRect();
      const below = [...s.querySelectorAll('*')].filter((e) => {
        const q = e.getBoundingClientRect();
        // decorations (the connector pattern) are clipped by the sheet on purpose
        return e.getClientRects().length && !e.closest('[aria-hidden]') && (q.bottom > r.bottom + 0.5 || q.right > r.right + 0.5);
      });
      const what = below.slice(0, 2).map((e) => `«${(e.textContent || e.tagName).trim().slice(0, 40)}»`).join(', ');
      return below.length ? [`page ${i + 1}: the content does not fit the page (it runs past the bottom or the right edge${what ? `: ${what}` : ''}): shorten the text`] : [];
    }),
  );
}

export async function buildMarketing(d, browser, { force = false } = {}) {
  BRAND = d.brand;
  const jobs = [
    { name: 'solution brief', key: 'brief', sheets: [briefPage1(d), briefPage2(d)], w: 794, h: 1123 },
    { name: 'architecture', key: 'architecture', sheets: [architecture(d)], w: 1123, h: 794 },
    { name: 'security and trust', key: 'security', sheets: [security(d)], w: 794, h: 1123 },
  ];
  const results = [];
  for (const j of jobs) {
    const preview = path.join(d.preview, `marketing-${j.key}`);
    const r = await renderPdf(browser, documentHtml(j.sheets, j.w, j.h), {
      pdf: d.marketing.files[j.key],
      previewDir: preview,
      pages: '.sheet',
      width: j.w,
      height: j.h,
      force,
      before: overflow,
    });
    results.push({ ...r, name: j.name, files: [d.marketing.files[j.key]], preview, summary: `${j.sheets.length} page(s), ${j.w}×${j.h} px` });
  }
  return results;
}
