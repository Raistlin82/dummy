// The Store diagrams derived from the project's diagrams (F27): each output is made from its source by the project's
// script (for example translate-diagrams.py), never corrected by hand. `diagrams` records, after the translation, a
// receipt with the hash of the source and of the output; the store check is red when the source changed after the
// receipt (the output is behind) or when the output no longer matches it (it was changed by hand, and the next
// translation would lose the change). The text of the sources and of the receipts is checked too (F28): what a
// diagram says reaches the PDFs as an image, which no text check of a PDF reads.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { inflateRawSync } from 'node:zlib';

const sha = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');

/** The labels of a draw.io file, compressed diagrams included. */
export function drawioText(xml) {
  const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#xa;|&#10;/gi, '\n').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const parts = [String(xml)];
  for (const [, body] of String(xml).matchAll(/<diagram\b[^>]*>([^<]+)<\/diagram>/g)) {
    try { parts.push(decodeURIComponent(inflateRawSync(Buffer.from(body.trim(), 'base64')).toString('utf8'))); } catch { /* not compressed */ }
  }
  const out = [];
  for (const part of parts)
    for (const [, attr] of part.matchAll(/\b(?:value|label|tooltip)="([^"]*)"/g)) {
      const text = decode(decode(attr)).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/[ \t]+/g, ' ').trim();
      if (text) out.push(text);
    }
  return out.join('\n');
}

/** The text of a JSON receipt: its string values that are not paths, hashes or dates. */
export function receiptText(json) {
  const out = [];
  const walk = (v, key = '') => {
    if (typeof v === 'string') { if (!/(path|file|source|output|receipt|hash|sha|url|at|date|command)$/i.test(key)) out.push(v); }
    else if (Array.isArray(v)) v.forEach((x) => walk(x, key));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, k);
  };
  walk(typeof json === 'string' ? JSON.parse(json) : json);
  return out.join('\n');
}

// the receipt of a Store diagram: its own suffix, apart from the validation receipt of a .drawio (<file>.receipt.json, from
// validate_diagram.py), which has another format. A receipt written before (<output>.receipt.json with sourceHash) is
// still read, and `diagrams` moves it
export const RECEIPT = '.store-receipt.json';
const LEGACY = '.receipt.json';

export function diagramEntries(d) {
  return (d.diagrams ?? []).map((x) => {
    const output = d.resolve(x.output);
    const receipt = x.receipt ? d.resolve(x.receipt) : `${output}${RECEIPT}`;
    const legacy = !x.receipt && !existsSync(receipt) && isStoreReceipt(`${output}${LEGACY}`) ? `${output}${LEGACY}` : null;
    return { source: d.resolve(x.source), output, receipt, legacy, command: x.command };
  });
}

function isStoreReceipt(file) {
  try { return existsSync(file) && 'sourceHash' in JSON.parse(readFileSync(file, 'utf8')); } catch { return false; }
}

/** `diagrams`: the receipts, after the project's script made the outputs. */
export function recordDiagrams(d, { now = new Date() } = {}) {
  const lines = [];
  const problems = [];
  for (const e of diagramEntries(d)) {
    const rel = (f) => path.relative(d.base, f);
    if (!existsSync(e.source)) { problems.push(`${rel(e.source)}: the source does not exist`); continue; }
    if (!existsSync(e.output)) { problems.push(`${rel(e.output)}: not made yet${e.command ? ` (${e.command})` : ''}`); continue; }
    const receipt = { source: rel(e.source), sourceHash: sha(e.source), output: rel(e.output), outputHash: sha(e.output), at: now.toISOString(),
      ...(e.command ? { command: e.command } : {}) };
    mkdirSync(path.dirname(e.receipt), { recursive: true });
    writeFileSync(e.receipt, JSON.stringify(receipt, null, 2) + '\n');
    if (e.legacy) { rmSync(e.legacy); lines.push(`  · ${rel(e.legacy)} replaced by ${rel(e.receipt)}`); }
    lines.push(`  ✓ ${rel(e.receipt)}: ${rel(e.output)} from ${rel(e.source)}`);
  }
  return { lines, problems };
}

/** The store check of the diagrams: receipts current, outputs not edited, and the text of sources and receipts. */
export function diagramsCheck(d, findTerms, terms) {
  const red = [];
  const lines = [];
  for (const e of diagramEntries(d)) {
    const rel = (f) => path.relative(process.cwd(), f);
    const remake = e.command ? `: ${e.command}, then store-materials.mjs diagrams` : ': make it again from the source, then store-materials.mjs diagrams';
    if (!existsSync(e.source)) { red.push(`diagram ${rel(e.output)}: its source ${rel(e.source)} does not exist`); continue; }
    if (!existsSync(e.output)) { red.push(`diagram ${rel(e.output)}: not made${remake}`); continue; }
    const at = existsSync(e.receipt) ? e.receipt : e.legacy;
    if (!at) { red.push(`diagram ${rel(e.output)}: no receipt (${rel(e.receipt)})${remake}`); continue; }
    if (at === e.legacy) lines.push(`  · ${rel(e.legacy)}: a receipt of the earlier format, store-materials.mjs diagrams moves it to ${rel(e.receipt)}`);
    const r = JSON.parse(readFileSync(at, 'utf8'));
    if (r.sourceHash !== sha(e.source)) red.push(`diagram ${rel(e.output)}: ${rel(e.source)} changed after it was made${remake}`);
    if (r.outputHash !== sha(e.output)) red.push(`diagram ${rel(e.output)}: changed by hand after it was made from ${rel(e.source)}; the next translation would lose it: correct the source${remake}`);
    const texts = [[at, receiptText(r)]];
    if (/\.drawio$/i.test(e.source)) texts.push([e.source, drawioText(readFileSync(e.source, 'utf8'))]);
    if (/\.drawio$/i.test(e.output)) texts.push([e.output, drawioText(readFileSync(e.output, 'utf8'))]);
    for (const [file, text] of texts) for (const t of findTerms(text, terms)) red.push(`${rel(file)}: «${t.term}» in the diagram: ${t.context}`);
    lines.push(`  · diagram ${rel(e.output)}: receipt of ${String(r.at).slice(0, 10)}`);
  }
  return { red, lines };
}
