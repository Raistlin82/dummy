#!/usr/bin/env node
// From a product's own copy of build-walkthrough.mjs (Nova ALM Bridge or Nova ArchiveLink Gateway, 2026-10-28) to
// the `walkthrough` section of store-materials.json: the steps with their markers, and the trace. The cover, the
// solution page, the setup page and the «Not shown» box are HTML in those scripts: copy their text by hand, then run
// `compare --sources <old scripts>` (no sentence lost on the way) and `validate`.
//
//   node migrate-walkthrough.mjs <path to build-walkthrough.mjs> > walkthrough.json
//
// Only the array literals `const steps = [...]` and `const trace = [...]` are evaluated, never the script itself.
// Format detected: ALM Bridge (markers are anchors, `size` at 2000 px) → markerPlacement left-of-anchor,
// anchorWidth 2000; ArchiveLink (`const SIZE = [w, h]`, markers are centres) → markerPlacement centre, anchorWidth w.
import { readFileSync } from 'node:fs';

const USAGE = 'usage: node migrate-walkthrough.mjs <build-walkthrough.mjs> > walkthrough.json';
const file = process.argv[2];
if (file === '--help' || file === '-h') {
  console.log(USAGE);
  process.exit(0);
}
if (!file) {
  console.error(USAGE);
  process.exit(2);
}
let src;
try {
  src = readFileSync(file, 'utf8');
} catch (error) {
  // a file that is not there or not readable: one line and the usage, not a stack trace
  console.error(`cannot read ${file} (${error.code ?? error.message})\n${USAGE}`);
  process.exit(2);
}
const literal = (name) => {
  const start = src.indexOf(`const ${name} = [`);
  if (start < 0) return undefined;
  // the literal ends at the first `];` at the start of a line
  const end = src.indexOf('\n];', start);
  return Function(`"use strict"; return ${src.slice(src.indexOf('[', start), end + 2)}`)();
};
const steps = literal('steps');
if (!steps) {
  console.error(`${file}: no \`const steps = [\``);
  process.exit(1);
}
const trace = literal('trace') ?? [];
const size = /const SIZE = \[(\d+),\s*(\d+)\]/.exec(src);
const centre = Boolean(size);
const parts = {};
for (const m of src.matchAll(/const PART = \{([^}]*)\}/g))
  for (const p of m[1].matchAll(/(\w+):\s*'([^']*)'/g)) parts[p[1]] = p[2];

// the folder of the screenshots, when the script names it in a string (relative to the script: to check against the data)
const shots = /['"`]([^'"`\n]*screenshots?[^'"`\n]*)['"`]/i.exec(src)?.[1];
// the header of the trace table, when the script has one: the <th> cells after the word trace
const traceHtml = src.slice(Math.max(0, src.search(/trace/i)));
const ths = [...traceHtml.matchAll(/<th[^>]*>([^<]*)<\/th>/g)].slice(0, 2).map((m) => m[1].trim());
const traceTitle = /<h[12][^>]*>([^<$]*(?:trace|configur)[^<$]*)<\/h[12]>/i.exec(src)?.[1]?.trim();

const out = {
  screenshots: shots ?? '<folder of the screenshots, relative to store-materials.json>',
  anchorWidth: centre ? Number(size[1]) : 2000,
  markerPlacement: centre ? 'centre' : 'left-of-anchor',
  markerSize: centre ? 16 : 18,
  parts: Object.keys(parts).length ? parts : Object.fromEntries([...new Set(steps.map((s) => s.part))].map((p) => [p, `<label of part ${p}>`])),
  steps: steps.map((s) => ({
    part: s.part,
    title: s.title,
    image: s.file,
    ...(s.size ? { size: s.size } : {}),
    intro: s.intro,
    markers: s.marks,
  })),
  trace: { title: traceTitle ?? '<title of the trace page>', columns: ths.length === 2 ? ths : ['<configured>', '<where it is seen>'], rows: trace },
};
process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
console.error(`${steps.length} steps, ${steps.reduce((n, s) => n + s.marks.length, 0)} markers, ${trace.length} trace rows; markers as ${out.markerPlacement}, anchorWidth ${out.anchorWidth}`);
// what is still to write by hand: the placeholders left, and the texts of the HTML pages
const left = JSON.stringify(out).match(/<[a-z][^<>"]*>/g) ?? [];
if (left.length) console.error(`still to write: ${[...new Set(left)].join(', ')}`);
if (shots) console.error(`screenshots: ${shots}, as the script names it: make it relative to store-materials.json`);
console.error('cover, solution, setup and «Not shown» are HTML in the script: copy their text, then check that nothing was ' +
  'lost with: store-materials.mjs compare --sources <the old scripts and docs/marketing/src>');
