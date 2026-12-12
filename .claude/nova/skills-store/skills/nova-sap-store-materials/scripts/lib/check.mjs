// THE STORE CHECK: red, with every reason, or green. It reads the files that go to the SAP Store listing and every
// PDF the engine writes, and checks:
//  1. the upload limits of each listing field, from SAP's documentation (references/sap-store-requirements.md):
//     Solution Demo and Marketing Materials at most 3 items, 4 MB per file; Architecture Diagram at most 3, 4 MB;
//     screenshots at most 10, PNG/JPG/SVG, 16:9 at 1280 × 720, 4 MB; icon 150 × 150; and the length of the text
//     fields (name 108, headline 90, short description at least 150, solution description 1050, works with 10);
//  2. no word of immaturity in the text of the PDFs (references/content-rules.md, configurable per product);
//  3. no personal data in the text: e-mail addresses other than the declared role addresses, and the names of the
//     project's people;
//  4. the size of the walkthrough's screenshots: wide enough to be read;
//  7. the Store diagrams derived from the project's (store-materials.json diagrams, F27): the receipt current with
//     the source, the output not changed by hand; the text of the diagram sources and receipts with the same rules as
//     the PDFs (F28), and the superseded names (checks.supersededTerms) in both;
//  6. the brand on every document the engine writes (F23): the logo on the first page (an image), and the vendor's
//     name or legal name in the text of every page (the footer); the brand is docs/brand/brand.json or Key2Business;
//  8. the sections of SAP Store Content the data has (benefits, features, editions and their validity, processing
//     content, publisher, resources at https, contact roles) and the product name against the SAP trademark rules
//     (scripts/lib/store-content.mjs);
//  5. no claim of an open requirement: a text of store-materials.json that names a requirement (R-13) the
//     specification or the backlog of the product says is not done, or says it with its distinctive phrases
//     (scripts/lib/requirements.mjs).
// The text of a PDF is read with pdftotext (poppler-utils). Text drawn inside a screenshot is not text of the PDF:
// the screenshots are checked when they are taken (scripts/lib/screenshot-guard.mjs).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { imageSize, plain } from './data.mjs';
import { poppler, SKILL } from './deps.mjs';
import { requirementsCheck } from './requirements.mjs';
import { diagramsCheck } from './diagrams.mjs';
import { storeContentCheck } from './store-content.mjs';

const MB = 1024 * 1024;
export const LIMITS = JSON.parse(readFileSync(path.join(SKILL, 'references', 'sap-store-limits.json'), 'utf8'));

/** The default list of words that show a product as immature. Matched as whole words, ignoring case. */
export const IMMATURE = [
  'not yet', 'yet to be', 'not tested', 'untested', 'never', 'pilot', 'spike', 'not captured', 'prototype',
  'proof of concept', 'PoC', 'beta', 'alpha', 'preview release', 'experimental', 'work in progress', 'WIP', 'TODO', 'TBD',
  'coming soon', 'in development', 'under development', 'roadmap', 'not supported yet', 'to be confirmed', 'placeholder',
];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
/** A term as a whole word or phrase, across line breaks and hyphenation. */
export const termRe = (term) => new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(term)}(?![\\p{L}\\p{N}_])`, 'giu');

/** Where each term occurs in the text, with a little context. */
export function findTerms(text, terms) {
  const found = [];
  const flat = text.replace(/-\n(?=\p{Ll})/gu, '').replace(/\s+/g, ' ');
  for (const term of terms)
    for (const m of flat.matchAll(termRe(term))) {
      const from = Math.max(0, m.index - 40);
      found.push({ term, context: `…${flat.slice(from, m.index + m[0].length + 40).trim()}…` });
    }
  return found;
}

export function findEmails(text, allowed) {
  const ok = new Set(allowed.map((e) => e.toLowerCase()));
  return [...new Set(text.match(EMAIL) ?? [])].filter((e) => !ok.has(e.toLowerCase()));
}

function pdfText(file) {
  const r = spawnSync('pdftotext', ['-layout', '-enc', 'UTF-8', file, '-'], { encoding: 'utf8', maxBuffer: 64 * MB });
  if (r.status !== 0) throw new Error(`${file}: pdftotext failed: ${r.stderr}`);
  return r.stdout;
}

/** The number of images on a page (pdfimages -list). */
export function pageImages(file, page) {
  const r = spawnSync('pdfimages', ['-list', '-f', String(page), '-l', String(page), file], { encoding: 'utf8' });
  return r.status === 0 ? Math.max(0, r.stdout.trim().split('\n').length - 2) : -1;
}

/** Brand problems of a PDF from its text (pages split by form feeds) and the image count of its first page. */
export function brandProblems(name, pagesText, coverImages, brand) {
  const problems = [];
  if (coverImages === 0) problems.push(`${name}: no logo on the first page (no image): the cover carries the brand`);
  // without any white space: a letter-spaced footer comes out of pdftotext as «K ey 2 S . r. l .»
  const squeeze = (t) => t.toLowerCase().replace(/\s+/g, '');
  const who = [brand.company, brand.legal].filter(Boolean).map(squeeze);
  const missing = pagesText.map((t, i) => [squeeze(t), i + 1]).filter(([t]) => t.trim() && !who.some((w) => t.includes(w))).map(([, n]) => n);
  if (missing.length) problems.push(`${name}: page${missing.length > 1 ? 's' : ''} ${missing.join(', ')} without ${brand.legal || brand.company} in the footer`);
  return problems;
}

function pdfPages(file) {
  const r = spawnSync('pdfinfo', [file], { encoding: 'utf8' });
  return Number(/Pages:\s+(\d+)/.exec(r.stdout)?.[1] ?? 0);
}

export function storeCheck(d) {
  const red = [];
  const notes = [];
  const lines = [];
  const rel = (f) => path.relative(process.cwd(), f);
  const uploads = d.store.uploads ?? {};
  const fields = {
    solutionDemo: (uploads.solutionDemo ?? [path.relative(d.base, d.walkthrough.file)]).map(d.resolve),
    marketingMaterials: (uploads.marketingMaterials ?? Object.values(d.marketing.files).map((f) => path.relative(d.base, f))).map(d.resolve),
    architectureDiagrams: (uploads.architectureDiagrams ?? []).map(d.resolve),
    screenshots: (uploads.screenshots ?? []).map(d.resolve),
  };

  // 1. The upload limits of each field
  for (const [field, files] of Object.entries(fields)) {
    const lim = LIMITS.fields[field];
    if (files.length > lim.maxItems) red.push(`${lim.label}: ${files.length} files, the SAP Store takes at most ${lim.maxItems}`);
    if (lim.required && files.length === 0) red.push(`${lim.label}: no file, the SAP Store requires at least one`);
    for (const f of files) {
      if (!existsSync(f)) {
        red.push(`${lim.label}: ${rel(f)} does not exist (build it first)`);
        continue;
      }
      const size = statSync(f).size;
      const ext = path.extname(f).slice(1).toLowerCase();
      if (size > lim.maxMB * MB) red.push(`${lim.label}: ${rel(f)} is ${(size / MB).toFixed(2)} MB, at most ${lim.maxMB} MB`);
      if (lim.types && !lim.types.includes(ext)) red.push(`${lim.label}: ${rel(f)} is .${ext}, the field takes ${lim.types.join(', ')}`);
      if (lim.width && ext !== 'pdf') {
        const { width, height } = imageSize(f);
        if (width !== lim.width || height !== lim.height)
          red.push(`${lim.label}: ${rel(f)} is ${width}×${height}, the SAP Store asks ${lim.width}×${lim.height}`);
      }
      lines.push(`  · ${lim.label}: ${rel(f)}, ${(size / MB).toFixed(2)} MB${ext === 'pdf' ? `, ${pdfPages(f)} pages` : ''}`);
    }
  }
  if (uploads.icon) {
    const f = d.resolve(uploads.icon);
    const lim = LIMITS.fields.icon;
    if (!existsSync(f)) red.push(`${lim.label}: ${rel(f)} does not exist`);
    else {
      const { width, height } = imageSize(f);
      if (width !== lim.width || height !== lim.height) red.push(`${lim.label}: ${rel(f)} is ${width}×${height}, the SAP Store asks ${lim.width}×${lim.height}`);
      if (statSync(f).size > lim.maxMB * MB) red.push(`${lim.label}: ${rel(f)} is over ${lim.maxMB} MB`);
    }
  }
  const listing = d.store.listing ?? {};
  for (const [key, lim] of Object.entries(LIMITS.text)) {
    const v = listing[key];
    if (v === undefined) {
      notes.push(`${lim.label}: not in store.listing, not checked`);
      continue;
    }
    const n = Array.isArray(v) ? v.length : plain(v).length;
    if (lim.max !== undefined && n > lim.max) red.push(`${lim.label}: ${n} ${lim.unit}, at most ${lim.max}`);
    if (lim.min !== undefined && n < lim.min) red.push(`${lim.label}: ${n} ${lim.unit}, at least ${lim.min}`);
  }
  if (listing.shortDescription && listing.solutionName && listing.shortDescription.includes(listing.solutionName))
    red.push(`Short Description repeats the solution name, which SAP's guidelines ask not to do`);
  // the eight sections of SAP Store Content, the validity of the price editions and the name against the SAP marks
  const content = storeContentCheck(d, LIMITS);
  red.push(...content.red);
  notes.push(...content.notes);

  // 2-3. The text of every PDF: the uploads, the walkthrough, the marketing PDFs, the decks, the extra documents
  const pdfs = new Set(
    [
      ...fields.solutionDemo, ...fields.marketingMaterials, ...fields.architectureDiagrams,
      d.walkthrough.file, ...Object.values(d.marketing.files),
      ...Object.values(d.decks).map((k) => k.pdf),
      ...(d.checks.extraDocuments ?? []).map(d.resolve),
    ].filter((f) => f.toLowerCase().endsWith('.pdf')),
  );
  const conf = d.checks.immatureTerms ?? {};
  const removed = new Set((conf.remove ?? []).map((t) => t.toLowerCase()));
  const terms = [...IMMATURE.filter((t) => !removed.has(t.toLowerCase())), ...(conf.extra ?? []), ...(d.checks.supersededTerms ?? [])];
  if (removed.size) notes.push(`immaturity terms not checked for this product: ${[...removed].join(', ')}`);
  const allowedEmails = [d.contacts.email, ...(d.checks.allowedEmails ?? [])];
  const names = d.checks.personalNames ?? [];
  if (!poppler()) red.push('pdftotext/pdfinfo (poppler-utils) not found: the text of the PDFs cannot be checked');
  else
    for (const f of pdfs) {
      if (!existsSync(f)) {
        notes.push(`${rel(f)}: not built, its text not checked`);
        continue;
      }
      const text = pdfText(f);
      // the documents the engine writes carry the brand; an extra document or an upload of another origin may not
      const own = [d.walkthrough.file, ...Object.values(d.marketing.files), ...Object.values(d.decks).map((k) => k.pdf)].includes(f);
      if (own) red.push(...brandProblems(rel(f), text.split('\f').filter((p, i, a) => i < a.length - 1 || p.trim()), pageImages(f, 1), d.brand));
      for (const t of findTerms(text, terms)) red.push(`${rel(f)}: «${t.term}» shows the product as immature: ${t.context}`);
      for (const e of findEmails(text, allowedEmails)) red.push(`${rel(f)}: an e-mail address that is not a declared role address: ${e}`);
      for (const t of findTerms(text, names)) red.push(`${rel(f)}: the name of a person: ${t.context}`);
      lines.push(`  · text of ${rel(f)}: ${text.length} characters read`);
    }

  // 4. The walkthrough's screenshots
  const min = d.checks.screenshotMinWidth ?? 1600;
  for (const s of d.walkthrough.steps) {
    const f = path.join(d.walkthrough.screenshotsDir, s.image);
    if (!existsSync(f)) {
      red.push(`walkthrough screenshot ${s.image}: not found`);
      continue;
    }
    const { width, height } = imageSize(f);
    if (width < min) red.push(`walkthrough screenshot ${s.image}: ${width} px wide, at least ${min} to be readable`);
    if (height / width > 0.75) notes.push(`walkthrough screenshot ${s.image}: ${width}×${height} is taller than 4:3, check it fits the page`);
  }
  if (!d.checks.personalNames?.length) notes.push('checks.personalNames is empty: no person\'s name is looked for');

  // 7. The diagrams derived from the project's, and what their sources say
  const diagrams = diagramsCheck(d, findTerms, [...terms, ...names]);
  red.push(...diagrams.red);
  lines.push(...diagrams.lines);

  // 5. Open requirements: decided, or in the backlog, but not done
  const requirements = requirementsCheck(d);
  red.push(...requirements.red);
  notes.push(...requirements.notes);
  const open = requirements.requirements.filter((r) => r.status === 'open');
  if (requirements.requirements.length)
    lines.push(`  · requirements: ${requirements.requirements.length} read, ${open.length} not done${open.length ? ` (${open.map((r) => r.id).join(', ')})` : ''}`);

  for (const n of notes) lines.push(`  ! ${n}`);
  for (const r of red) lines.push(`  ✗ ${r}`);
  lines.push(`  · brand: ${d.brand.source}`);
  lines.push(red.length ? `\n  RED: ${red.length} problem(s). Nothing goes to the SAP Store until they are fixed.` : '\n  GREEN: limits, wording, personal data, image sizes and open requirements as required. Now look at every preview page.');
  return { green: red.length === 0, red, notes, lines };
}
