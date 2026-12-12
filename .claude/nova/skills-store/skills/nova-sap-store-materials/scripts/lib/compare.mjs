// `compare`: the sentences of the old generators of a product (their scripts, the .dc.html of the marketing, the HTML
// of the walkthrough) that store-materials.json no longer has, word for word. A migration copies the texts by hand
// (cover, solution, setup, «Not shown», marketing): what is lost or changed on the way shows up here, each with the
// nearest sentence of the data, so that the difference is a decision and not an accident (F14).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const SOURCE = /\.(m?js|cjs|html?|json|md)$/i;
const SKIP = new Set(['node_modules', '.git', '.store-materials']);

const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&middot;/g, '·').replace(/&rarr;/g, '→').replace(/&mdash;/g, '—');
export const normalize = (s) => decode(String(s)).replace(/<[^>]+>/g, ' ').replace(/\*\*|__|`|==/g, '').replace(/\s+/g, ' ').trim();

/** The sentences of a text: split at . ! ? ; and line ends, at least `min` words, no code. */
export function sentences(text, min = 5) {
  // a line (or a block of HTML, which textOf ends with a line) is never joined to the next one
  return decode(String(text)).replace(/<[^>]+>/g, '\n').split(/\n/).map(normalize)
    .flatMap((line) => line.split(/(?<=[.!?;:])\s+/)).map((s) => s.trim())
    .filter((s) => s.split(' ').length >= min && !/[{}=]|=>|\bconst\b|\breturn\b|\bfunction\b|https?:|\.(png|jpe?g|svg|mjs|js)\b/i.test(s));
}

/** The human text of a source: the string literals of a script, the text of an HTML file, the values of a JSON. */
export function textOf(file, content) {
  if (/\.html?$/i.test(file)) return [content.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, '\n')];
  if (/\.json$/i.test(file)) { const out = []; walkJson(JSON.parse(content), out); return out; }
  if (/\.md$/i.test(file)) return [content];
  // a script: its string and template literals, the HTML inside them included
  return [...content.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)]
    .map((m) => (m[1] ?? m[2] ?? m[3]).replace(/\$\{[^}]*\}/g, ' ').replace(/\\n/g, '\n').replace(/\\(.)/g, '$1').replace(/<[^>]+>/g, '\n'));
}

function walkJson(v, out) {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => walkJson(x, out));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => walkJson(x, out));
}

function files(p, out = []) {
  if (!existsSync(p)) throw new Error(`${p} does not exist`);
  if (statSync(p).isFile()) { out.push(p); return out; }
  for (const e of readdirSync(p, { withFileTypes: true }))
    if (e.isDirectory()) { if (!SKIP.has(e.name)) files(path.join(p, e.name), out); } else if (SOURCE.test(e.name)) out.push(path.join(p, e.name));
  return out;
}

const words = (s) => new Set(s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
function similarity(a, b) {
  const A = words(a); const B = words(b);
  let common = 0; for (const w of A) if (B.has(w)) common++;
  return common / Math.max(A.size, B.size, 1);
}

/** The sentences of the sources missing from the data, each with the nearest sentence of the data (changed) or none (lost). */
export function compareTexts(data, sources, { min = 5 } = {}) {
  const own = [];
  walkJson(data, own);
  const target = sentences(own.join('\n'), 1);
  const haystack = normalize(own.join(' ')).toLowerCase();
  const findings = [];
  const seen = new Set();
  for (const file of sources.flatMap((s) => files(s))) {
    for (const chunk of textOf(file, readFileSync(file, 'utf8')))
      for (const s of sentences(chunk, min)) {
        const key = s.toLowerCase();
        if (seen.has(key) || haystack.includes(key)) continue;
        seen.add(key);
        let best = null; let score = 0;
        for (const t of target) { const v = similarity(s, t); if (v > score) { score = v; best = t; } }
        findings.push({ file, sentence: s, kind: score >= 0.5 ? 'changed' : 'lost', nearest: score >= 0.5 ? best : null, score: Number(score.toFixed(2)) });
      }
  }
  return findings;
}
