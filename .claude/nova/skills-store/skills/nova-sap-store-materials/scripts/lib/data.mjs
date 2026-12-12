// The product's store-materials.json: loaded, validated against references/store-materials.schema.json and
// completed with the defaults. The validator covers the subset of JSON Schema the schema uses, so the engine needs
// no validation library.
import { storeBrand } from './brand.mjs';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { SKILL } from './deps.mjs';

export const SCHEMA = JSON.parse(
  readFileSync(path.join(SKILL, 'references', 'store-materials.schema.json'), 'utf8'),
);

const typeOf = (v) => (Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v);

/** The errors of `value` against `schema`, each with its JSON path. */
export function validate(value, schema = SCHEMA, at = '$', root = SCHEMA) {
  if (schema.$ref) {
    const target = schema.$ref.replace(/^#\//, '').split('/').reduce((o, k) => o[k], root);
    return validate(value, { ...target, ...schema, $ref: undefined }, at, root);
  }
  const errors = [];
  if (schema.anyOf) {
    const each = schema.anyOf.map((s) => validate(value, s, at, root));
    if (each.every((e) => e.length > 0)) {
      const best = each.reduce((a, b) => (a.length <= b.length ? a : b));
      errors.push(...best);
    }
    return errors;
  }
  if (schema.enum && !schema.enum.includes(value))
    return [`${at}: ${JSON.stringify(value)} is not one of ${schema.enum.map((v) => JSON.stringify(v)).join(', ')}`];
  const t = typeOf(value);
  if (schema.type) {
    const ok = schema.type === t || (schema.type === 'number' && t === 'number');
    if (!ok) return [`${at}: expected ${schema.type}, found ${t}`];
  }
  if (t === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) errors.push(`${at}: empty or too short`);
    if (schema.maxLength !== undefined && value.length > schema.maxLength)
      errors.push(`${at}: ${value.length} characters, at most ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value))
      errors.push(`${at}: "${value}" does not match ${schema.pattern}`);
  }
  if (t === 'array') {
    if (schema.minItems !== undefined && value.length < schema.minItems)
      errors.push(`${at}: ${value.length} items, at least ${schema.minItems}`);
    if (schema.maxItems !== undefined && value.length > schema.maxItems)
      errors.push(`${at}: ${value.length} items, at most ${schema.maxItems}`);
    if (Array.isArray(schema.items))
      schema.items.forEach((s, i) => i < value.length && errors.push(...validate(value[i], s, `${at}[${i}]`, root)));
    else if (schema.items) value.forEach((v, i) => errors.push(...validate(v, schema.items, `${at}[${i}]`, root)));
  }
  if (t === 'object') {
    for (const k of schema.required ?? []) if (!(k in value)) errors.push(`${at}: missing "${k}"`);
    for (const [k, v] of Object.entries(value)) {
      if (schema.properties && k in schema.properties) errors.push(...validate(v, schema.properties[k], `${at}.${k}`, root));
      else if (schema.additionalProperties === false) errors.push(`${at}: unknown property "${k}"`);
      else if (typeof schema.additionalProperties === 'object')
        errors.push(...validate(v, schema.additionalProperties, `${at}.${k}`, root));
    }
  }
  return errors;
}

/** Width and height of a PNG or JPEG, read from its header. */
export function imageSize(file) {
  const b = readFileSync(file);
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return { type: 'png', width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length - 9; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return { type: 'jpeg', width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  if (/\.svg$/i.test(file)) {
    const s = b.toString('utf8', 0, 4096);
    const vb = /viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/.exec(s);
    const w = /\swidth="([\d.]+)/.exec(s);
    const h = /\sheight="([\d.]+)/.exec(s);
    return { type: 'svg', width: Number(w?.[1] ?? vb?.[1]), height: Number(h?.[1] ?? vb?.[2]) };
  }
  throw new Error(`${file}: not a PNG, JPEG or SVG`);
}

/**
 * Loads, validates and completes the data. Throws with every problem at once. `base` resolves the relative paths
 * from another folder than the file's own (to run a JSON kept elsewhere against a product repository); `out` and
 * `preview` override output.dir and output.preview.
 */
export function load(file, { base: baseOverride, out: outOverride, preview: previewOverride, brand: brandDir } = {}) {
  const absolute = path.resolve(file);
  let data;
  try {
    data = JSON.parse(readFileSync(absolute, 'utf8'));
  } catch (e) {
    throw new Error(`${file}: ${e.message}`);
  }
  const errors = validate(data);
  if (errors.length) throw new Error(`${file} does not follow the schema:\n  · ${errors.join('\n  · ')}`);

  const base = path.resolve(baseOverride ?? path.dirname(absolute));
  const resolve = (p) => (p === undefined ? undefined : path.resolve(base, p));
  const p = data.product;
  const w = data.walkthrough;
  const out = outOverride ? path.resolve(outOverride) : resolve(data.output.dir);
  const titleCase = p.name.replace(/\s+/g, '-');

  const d = {
    ...data,
    file: absolute,
    base,
    resolve,
    out,
    preview: previewOverride ? path.resolve(previewOverride) : resolve(data.output.preview ?? '.store-materials/preview'),
    checks: data.checks ?? {},
    decks: data.decks ?? {},
    store: data.store ?? {},
  };
  d.product = { documentVersion: '1.0', ...p };
  d.walkthrough = {
    anchorWidth: 2000,
    markerPlacement: 'left-of-anchor',
    markerCheck: 'strict',
    markerSize: 18,
    maxImageWidth: 1600,
    footer: `${p.name} · Solution walkthrough`,
    ...w,
    file: path.join(out, w.file ?? `${p.slug}-solution-walkthrough.pdf`),
    screenshotsDir: resolve(w.screenshots),
    steps: w.steps.map((s) => ({
      ...s,
      markers: s.markers.map((m) => (Array.isArray(m) ? { x: m[0], y: m[1], text: m[2] } : m)),
    })),
  };
  // a walkthrough alone (the material of a function, not a listing) has no marketing section: marketing, deck and
  // check then are not run (store-materials.mjs)
  d.walkthroughOnly = !data.marketing;
  const files = data.marketing?.files ?? {};
  d.marketing = {
    footer: `${p.vendor.toUpperCase()}BUSINESS · ${p.name.toUpperCase()}`,
    ...data.marketing,
    files: {
      brief: path.join(out, files.brief ?? `${p.slug}-solution-brief.pdf`),
      architecture: path.join(out, files.architecture ?? `${p.slug}-architecture.pdf`),
      security: path.join(out, files.security ?? `${p.slug}-security-and-trust.pdf`),
    },
  };
  for (const [kind, deck] of Object.entries(d.decks)) {
    const name = deck.file ?? `${titleCase}-${kind}`;
    deck.pptx = path.join(out, `${name}.pptx`);
    deck.pdf = path.join(out, `${name}.pdf`);
  }
  d.brand = storeBrand(d, brandDir);
  return d;
}

/** Checks that need the files: screenshots and images exist, and match their declared size. */
export function checkFiles(d) {
  const problems = [];
  const exists = (f) => {
    try {
      return statSync(f).isFile();
    } catch {
      return false;
    }
  };
  d.walkthrough.steps.forEach((s, i) => {
    const f = path.join(d.walkthrough.screenshotsDir, s.image);
    if (!exists(f)) return problems.push(`walkthrough step ${i + 1}: ${s.image} not found in ${d.walkthrough.screenshots}`);
    const { width, height } = imageSize(f);
    const at = Math.round((d.walkthrough.anchorWidth * height) / width);
    if (s.size && (Math.abs(s.size[0] - d.walkthrough.anchorWidth) > 1 || Math.abs(s.size[1] - at) > 2))
      problems.push(`walkthrough step ${i + 1}: size [${s.size}] declared, the image is ${width}×${height}, i.e. [${d.walkthrough.anchorWidth}, ${at}]`);
    s.markers.forEach((m, j) => {
      if (m.x < 0 || m.y < 0 || m.x > d.walkthrough.anchorWidth || m.y > at)
        problems.push(`walkthrough step ${i + 1}, marker ${j + 1}: (${m.x}, ${m.y}) is outside the image (${d.walkthrough.anchorWidth}×${at})`);
    });
  });
  if (d.walkthrough.solution?.diagram && !exists(d.resolve(d.walkthrough.solution.diagram)))
    problems.push(`walkthrough.solution.diagram: ${d.walkthrough.solution.diagram} not found`);
  for (const [kind, deck] of Object.entries(d.decks))
    deck.slides.forEach((s, i) => {
      if (s.image && !exists(d.resolve(s.image))) problems.push(`decks.${kind} slide ${i + 1}: ${s.image} not found`);
    });
  return problems;
}

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The only markup a text field may carry: `code`, **bold**, *italics*, ==highlight==, and \n as a line break. */
export const md = (s) => {
  // a code span is taken as it is: `Z*, Y*` keeps its asterisks, which would otherwise open an emphasis
  const spans = [];
  return esc(s)
    .replace(/`([^`]+)`/g, (_, code) => `\u0000${spans.push(code) - 1}\u0000`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/==([^=]+)==/g, '<mark>$1</mark>')
    .replace(/\n/g, '<br>')
    .replace(/\u0000(\d+)\u0000/g, (_, n) => `<code>${spans[n]}</code>`);
};

/** The same text without its markup, for PPTX and for the checks. */
export const plain = (s) =>
  String(s)
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/==([^=]+)==/g, '$1');

export const paragraphs = (v) => (Array.isArray(v) ? v : [v]);

/** "2026-10-28" → "28 October 2026". */
export const longDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
