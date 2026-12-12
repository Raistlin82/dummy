// The engine's own tests, without a browser and without a product: the schema, the text rules of the store check,
// the screenshot rules. `node scripts/store-materials.mjs selftest`.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { brandProblems, findEmails, findTerms, IMMATURE, LIMITS, termRe } from './check.mjs';
import { findBrandDir, KEY2BUSINESS, storeBrand } from './brand.mjs';
import { diagramsCheck, recordDiagrams } from './diagrams.mjs';
import { compareTexts } from './compare.mjs';
import { deckOverflow } from './deck.mjs';
import { storeContentCheck, trademarkProblems } from './store-content.mjs';
import { classify, readRequirements, requirementFiles, requirementsCheck, statusOf } from './requirements.mjs';
import { imageSize, md, plain, SCHEMA, validate } from './data.mjs';
import { SKILL } from './deps.mjs';
import { italianIn, looksLikeVariable, rawIsoInstants } from './screenshot-guard.mjs';

const tests = [];
const test = (name, fn) => tests.push([name, fn]);
const json = (f) => JSON.parse(readFileSync(path.join(SKILL, f), 'utf8'));

test('the example and the template follow the schema', () => {
  assert.deepEqual(validate(json('references/example.nova-alm-bridge.store-materials.json')), []);
  assert.deepEqual(validate(json('templates/store-materials.json')), []);
});

test('a code span keeps its asterisks', () => {
  assert.equal(md('The perimeter `Z*, Y*` and *this*'), 'The perimeter <code>Z*, Y*</code> and <em>this</em>');
  assert.equal(md('**bold** `a*b*c`'), '<strong>bold</strong> <code>a*b*c</code>');
});

test('a walkthrough alone needs no marketing and no listing', () => {
  const d = json('templates/store-materials.json');
  delete d.marketing;
  delete d.store;
  delete d.decks;
  assert.deepEqual(validate(d), []);
});

test('the schema refuses what it must refuse', () => {
  const d = json('references/example.nova-alm-bridge.store-materials.json');
  delete d.walkthrough.cover.imagesNote;
  d.product.slug = 'Nova ALM';
  d.walkthrough.steps[0].markers[0] = [1, 2];
  d.unknown = true;
  const e = validate(d).join('\n');
  assert.match(e, /cover: missing "imagesNote"/);
  assert.match(e, /product\.slug/);
  assert.match(e, /markers\[0\]/);
  assert.match(e, /unknown property "unknown"/);
});

test('the store check finds immaturity as whole words, across line breaks', () => {
  const t = findTerms('Business traffic is\nnever proxied. A pilot-\nless run. Spiked. Not\nyet available.', IMMATURE);
  assert.deepEqual(t.map((x) => x.term).sort(), ['never', 'not yet']);
  assert.equal(termRe('PoC').test('a poc here'), true);
  assert.equal(termRe('beta').test('alphabetical betas'), false);
});

test('the brand: docs/brand/brand.json above the data, Key2Business without it, and on every page', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'nova-brand-'));
  try {
    mkdirSync(path.join(root, '.git'));
    mkdirSync(path.join(root, 'docs', 'brand'), { recursive: true });
    mkdirSync(path.join(root, 'docs', 'store-listing'), { recursive: true });
    const d = { file: path.join(root, 'docs', 'store-listing', 'store-materials.json'), product: { vendor: 'Acme', vendorLegal: 'Acme S.p.A.' } };
    assert.equal(storeBrand(d).logoOnDark, KEY2BUSINESS.logoOnDark, 'no brand.json: the design system of the skill');
    writeFileSync(path.join(root, 'docs', 'brand', 'logo.png'), readFileSync(KEY2BUSINESS.mark));
    writeFileSync(path.join(root, 'docs', 'brand', 'brand.json'), JSON.stringify({ company: 'Acme', legal: 'Acme S.p.A.', logoOnDark: 'logo.png', colors: { accent: '#00AA88' } }));
    assert.equal(findBrandDir(path.dirname(d.file)), path.join(root, 'docs', 'brand'));
    const b = storeBrand(d);
    assert.deepEqual([b.company, b.colors.accent, b.pattern, path.basename(b.logoOnDark)], ['Acme', '00AA88', null, 'logo.png']);
    assert.deepEqual(brandProblems('w.pdf', ['cover\nA c m e  S . p . A .', 'step 1'], 0, b),
      ['w.pdf: no logo on the first page (no image): the cover carries the brand', 'w.pdf: page 2 without Acme S.p.A. in the footer']);
    assert.deepEqual(brandProblems('w.pdf', ['ACME · product', 'acme s.p.a.'], 1, b), []);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the Store diagrams: a receipt per output, red when the source moved on or the output was edited, and what they say', () => {
  const base = mkdtempSync(path.join(tmpdir(), 'nova-diagrams-'));
  try {
    const d = { base, resolve: (p) => path.resolve(base, p), checks: {},
      diagrams: [{ source: 'docs/architecture/L0.drawio', output: 'store/L0.png', command: 'python3 translate-diagrams.py' }] };
    mkdirSync(path.join(base, 'docs', 'architecture'), { recursive: true });
    mkdirSync(path.join(base, 'store'), { recursive: true });
    const src = path.join(base, 'docs', 'architecture', 'L0.drawio');
    const out = path.join(base, 'store', 'L0.png');
    writeFileSync(src, '<mxfile><diagram><mxGraphModel><root><mxCell value="Setup job"/></root></mxGraphModel></diagram></mxfile>');
    writeFileSync(out, 'png 1');
    const terms = [...IMMATURE, 'migration'];
    assert.match(diagramsCheck(d, findTerms, terms).red.join(), /no receipt .*translate-diagrams\.py/);
    assert.deepEqual(recordDiagrams(d).problems, []);
    assert.deepEqual(diagramsCheck(d, findTerms, terms).red, []);
    writeFileSync(src, '<mxfile><diagram><mxGraphModel><root><mxCell value="Migration job"/></root></mxGraphModel></diagram></mxfile>');
    const red = diagramsCheck(d, findTerms, terms).red.join('\n');
    assert.match(red, /L0\.drawio changed after it was made/);
    assert.match(red, /«migration» in the diagram/);
    recordDiagrams(d);
    writeFileSync(out, 'png 2, corrected by hand');
    assert.match(diagramsCheck(d, findTerms, terms).red.join(), /changed by hand .* correct the source/);
    // its own suffix, apart from the validation receipt of a .drawio; a receipt of the earlier format is read and moved
    assert.ok(existsSync(`${out}.store-receipt.json`));
    renameSync(`${out}.store-receipt.json`, `${out}.receipt.json`);
    writeFileSync(src, '<mxfile><diagram><mxGraphModel><root><mxCell value="Setup job"/></root></mxGraphModel></diagram></mxfile>');
    writeFileSync(out, 'png 3');
    recordDiagrams(d);
    renameSync(`${out}.store-receipt.json`, `${out}.receipt.json`);
    const legacy = diagramsCheck(d, findTerms, terms);
    assert.deepEqual(legacy.red, []);
    assert.match(legacy.lines.join(), /earlier format/);
    assert.match(recordDiagrams(d).lines.join(), /replaced by/);
    assert.ok(!existsSync(`${out}.receipt.json`) && existsSync(`${out}.store-receipt.json`));
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test('compare: the sentences of the old generators lost or changed in the data (F14)', () => {
  const base = mkdtempSync(path.join(tmpdir(), 'nova-compare-'));
  try {
    writeFileSync(path.join(base, 'build-walkthrough.mjs'), [
      "const cover = `<h1>Nova Gateway</h1><p>The gateway stores the documents of SAP S/4HANA in SharePoint Online.</p>`;",
      "const setup = '<p>The administrator assigns the role collection to the users in the subaccount.</p>';",
      "const notShown = 'Archived documents older than seven years are not migrated by the gateway.';",
      "const code = files.map((f) => f.name).filter(Boolean);",
    ].join('\n'));
    const data = { walkthrough: { cover: { lead: 'The gateway stores the documents of SAP S/4HANA in SharePoint Online.' },
      setup: [{ p: 'The administrator assigns the role collections to the users of the subaccount.' }] } };
    const f = compareTexts(data, [base]);
    assert.deepEqual(f.map((x) => [x.kind, x.sentence]), [
      ['changed', 'The administrator assigns the role collection to the users in the subaccount.'],
      ['lost', 'Archived documents older than seven years are not migrated by the gateway.']]);
    assert.match(f[0].nearest, /role collections to the users of the subaccount/);
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
});

test('SAP Store Content: sections, editions and their validity, https resources, contacts, SAP names (H4, H5, H8)', () => {
  const long = 'x'.repeat(160);
  const item = (t) => ({ title: t, description: long });
  const d = { resolve: (p) => p, product: { name: 'Nova ArchiveLink Gateway', vendor: 'Key2' }, checks: {}, store: { listing: {
    solutionName: 'Key2 Document Gateway for SAP S/4HANA',
    benefits: [item('Reduce storage costs'), item('Keep documents compliant.')],
    features: [item('Archive documents'), item('Search'), item('Retrieve')],
    editions: [{ name: 'Trial', plan: 'FREE_TRIAL' }, { name: 'Standard', plan: 'RECURRING', validTo: '2026-11-20' }],
    processing: { shortDescription: 'y'.repeat(121) },
    resources: [{ type: 'PDF', title: 'Installation guide', description: 'How to install', url: 'http://example.com/guide.pdf' }],
    privacyUrl: 'https://key2.it/privacy', termsUrl: 'http://key2.it/terms',
    contacts: { dealProcessing: true, marketing: true, businessDevelopment: true },
  } } };
  const { red } = storeContentCheck(d, LIMITS, { now: new Date('2026-11-04T10:00:00Z') });
  const all = red.join('\n');
  assert.match(all, /Benefits: 2, the SAP Store asks at least 3/);
  assert.match(all, /Benefits 2: the title does not end with a period/);
  assert.match(all, /every valid fixed price edition ends by 2026-11-20 \(in 15 days\)/);
  assert.match(all, /Processing Content: short description of 121 characters, at most 120/);
  assert.match(all, /Resources 1: http:\/\/example\.com\/guide\.pdf is not a public https address/);
  assert.match(all, /termsUrl must start with https:\/\//);
  assert.match(all, /no person yet for eSigner/);
  assert.match(all, /«Nova ArchiveLink Gateway»: «ArchiveLink» is an SAP name/);
  assert.ok(!/Key2 Document Gateway/.test(all), 'an SAP environment after «for» is allowed');
  // a free trial alone needs a fixed price edition
  d.store.listing.editions = [{ name: 'Trial', plan: 'FREE_TRIAL' }];
  assert.match(storeContentCheck(d, LIMITS).red.join(), /needs at least one edition with a fixed price/);
  // a name SAP allowed in writing
  d.checks.sapNamesCleared = ['ArchiveLink'];
  assert.ok(!/ArchiveLink» is an SAP name/.test(storeContentCheck(d, LIMITS).red.join()));
  assert.deepEqual(trademarkProblems('Nova Gateway for SAP', ['SAP'], 'Key2').length, 2);
  assert.deepEqual(trademarkProblems('Nova ALM Bridge', LIMITS.storeContent.trademark.offerings, 'Key2'), []);
});

test('the store check allows the role addresses only', () => {
  assert.deepEqual(findEmails('write to management.sap@key2.it or mario.rossi@example.com', ['management.sap@key2.it']), ['mario.rossi@example.com']);
});

test('the SAP Store limits are those read on SAP Help', () => {
  assert.equal(LIMITS.fields.marketingMaterials.maxItems, 3);
  assert.equal(LIMITS.fields.marketingMaterials.maxMB, 4);
  assert.equal(LIMITS.fields.solutionDemo.maxItems, 3);
  assert.equal(LIMITS.fields.screenshots.width, 1280);
  assert.equal(LIMITS.text.headline.max, 90);
  assert.match(LIMITS.source, /help\.sap\.com/);
});

test('text markup: only code, bold, italics, highlight; everything else escaped', () => {
  assert.equal(md('**a** *b* `c` ==d== <x>'), '<strong>a</strong> <em>b</em> <code>c</code> <mark>d</mark> &lt;x&gt;');
  assert.equal(plain('**a** ==d== `c`'), 'a d c');
});

test('screenshot rules: Italian, variable names, raw instants', () => {
  assert.equal(italianIn(['The version is active', 'Lo stato della versione']).length, 1);
  assert.equal(italianIn(['NON_VALIDA']).length, 0);
  assert.equal(looksLikeVariable('contRep'), true);
  assert.equal(looksLikeVariable('Document (docId)'), false);
  assert.equal(looksLikeVariable('Content repository'), false);
  assert.deepEqual(rawIsoInstants('at 2026-09-10T08:14:22Z, file registro-2026-09-19.jsonl'), ['2026-09-10T08:14:22Z']);
});

test('image sizes are read from the header', () => {
  const s = imageSize(path.join(SKILL, 'assets', 'key2business', 'assets', 'logo', 'key2-mark-amber.png'));
  assert.equal(s.type, 'png');
  assert.ok(s.width > 0 && s.height > 0);
});

// a product repository: a specification with a table and headings, a backlog with sections and checkboxes
const SPEC = `# Specification

## Requirements

| ID | Requirement | Priority | Status |
|---|---|---|---|
| R-01 | Archive documents from SAP S/4HANA in the content repository | Must | Done |
| R-02 | Open the archived document from the business object | Must | Implemented |
| R-13 | Automatic retry of failed transfers with exponential backoff | Should | Decided |
| R-14 | Export the audit trail as CSV | Could | |

### R-20 Bulk migration of legacy archives (decided, not implemented)

The migration reads the old \`ArchiveLink tables\` and moves them.

### R-21 Single sign-on with SAP Cloud Identity Services

Status: implemented
`;
const BACKLOG = `# Backlog

## Done

- R-14 Export the audit trail as CSV

## To do

- [ ] R-22 Notifications by e-mail on failed transfers
- [x] R-23 Health check endpoint
`;

function requirementsProject(store, checks = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'nova-store-req-'));
  mkdirSync(path.join(root, 'docs', 'store-listing'), { recursive: true });
  writeFileSync(path.join(root, '.git'), 'gitdir: elsewhere\n');
  writeFileSync(path.join(root, 'docs', 'specification.md'), SPEC);
  writeFileSync(path.join(root, 'docs', 'backlog.md'), BACKLOG);
  const file = path.join(root, 'docs', 'store-listing', 'store-materials.json');
  writeFileSync(file, JSON.stringify({ ...store, checks }));
  return { root, d: { file, base: path.dirname(file), checks } };
}

test('the requirements and their state are read from the specification and the backlog', () => {
  const { root, d } = requirementsProject({});
  try {
    assert.deepEqual(requirementFiles(d), [path.join(root, 'docs', 'specification.md'), path.join(root, 'docs', 'backlog.md')]);
    const read = readRequirements(requirementFiles(d).map((file) => ({ file, text: readFileSync(file, 'utf8') })));
    assert.deepEqual(Object.fromEntries(read.map((r) => [r.id, r.status])), {
      'R-01': 'done', 'R-02': 'done', 'R-13': 'open', 'R-14': 'done', 'R-20': 'open', 'R-21': 'done', 'R-22': 'open', 'R-23': 'done',
    });
    assert.equal(read.find((r) => r.id === 'R-13').title, 'Automatic retry of failed transfers with exponential backoff');
    assert.equal(read.find((r) => r.id === 'R-20').title, 'Bulk migration of legacy archives');
    // a word of the description is not a state: R-02 opens a document, and is done
    assert.equal(statusOf({ text: '- R-30 Open the order list' }).status, 'unknown');
    assert.equal(classify('decided, not implemented').status, 'open');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the store check is red when the materials claim an open requirement, by id or by its words', () => {
  const store = {
    marketing: { brief: { features: [
      'Documents are archived from SAP S/4HANA and opened from the business object (R-01, R-02).',
      'Failed transfers are retried automatically: automatic retry of failed transfers keeps the archive complete.',
      'Legacy archives move in one bulk migration.',
      'Every failure is reported: R-22.',
      'Reads the ArchiveLink tables directly.',
    ] } },
    checks: { personalNames: ['R-13 here is configuration, not a claim'] },
  };
  const { root, d } = requirementsProject(store, { requirements: { phrases: { 'R-20': ['bulk migration'] } } });
  try {
    const r = requirementsCheck(d);
    const reasons = r.red.join('\n');
    assert.equal(r.red.length, 4, reasons);
    assert.match(reasons, /\$\.marketing\.brief\.features\[1\] says «automatic retry failed»: R-13 «Automatic retry of failed transfers with exponential backoff» is not done \(decided, .*specification\.md:9\)/);
    assert.match(reasons, /features\[2\] says «bulk migration»: R-20/);
    assert.match(reasons, /features\[3\] names R-22: R-22 «Notifications by e-mail on failed transfers» is not done \(\[ \], .*backlog\.md:9\)/);
    assert.match(reasons, /features\[4\] says «ArchiveLink tables»: R-20/);
    assert.doesNotMatch(reasons, /features\[0\]|checks/);
    // the requirements whose state is not written are said, not judged
    writeFileSync(path.join(root, 'docs', 'backlog.md'), '# Backlog\n');
    assert.match(requirementsCheck(d).notes.join('\n'), /do not say \(not checked\): R-14/);
    // the files listed in the data take the place of the ones found
    const listed = { ...d, checks: { requirements: { files: ['../nothing.md'] } } };
    assert.match(requirementsCheck(listed).notes.join('\n'), /nothing\.md: not found/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('without a specification the open requirements are a note, not a verdict', () => {
  const root = mkdtempSync(path.join(tmpdir(), 'nova-store-req-'));
  try {
    writeFileSync(path.join(root, '.git'), 'gitdir: elsewhere\n');
    const file = path.join(root, 'store-materials.json');
    writeFileSync(file, '{}');
    const r = requirementsCheck({ file, base: root, checks: {} });
    assert.deepEqual(r.red, []);
    assert.match(r.notes[0], /no docs\/specification\.md found/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('the deck: a table, a card, a step or a list with more text than room is red (F17)', () => {
  const fits = { slides: [
    { type: 'bullets', title: 'Why', bullets: ['One short line', 'Another short line'] },
    { type: 'cards', title: 'Cards', cards: [{ title: 'A', text: 'Short text.' }, { title: 'B', text: 'Short text.' }, { title: 'C', text: 'Short text.' }] },
    { type: 'steps', title: 'Steps', steps: [{ title: 'Open', text: 'Open the app.' }, { title: 'Pick', text: 'Pick a row.' }] },
    { type: 'table', title: 'Table', table: { columns: ['Name', 'Value'], rows: [['a', 'b'], ['c', 'd']] } },
  ] };
  assert.deepEqual(deckOverflow(fits), []);
  const long = 'word '.repeat(120);
  const over = deckOverflow({ slides: [
    { type: 'bullets', title: 'Why', bullets: Array(12).fill('A bullet of a fair length that goes on for a while to take a line or two of the slide.') },
    { type: 'cards', title: 'Cards', cards: [{ title: 'A', text: long }, { title: 'B', text: 'ok' }] },
    { type: 'steps', title: 'Steps', steps: [{ title: 'Open', text: long }, { title: 'Pick', text: 'ok' }, { title: 'Go', text: 'ok' }, { title: 'End', text: 'ok' }] },
    { type: 'table', title: 'Table', table: { columns: ['Name', 'Value'], rows: Array(14).fill(['a name', 'a value that is not so short that it fits one line, it does not at all']) } },
    { type: 'table', subtitle: 's', title: 'Wide', table: { columns: ['Name', 'Value'], rows: [['a', 'b']] } },
  ] });
  assert.deepEqual(over.map((o) => o.slide), [1, 2, 3, 4]);
  assert.match(over[1].what, /card 1 \(«A»\)/);
});

test('the schema file is valid JSON with its $defs', () => {
  for (const k of ['walkthrough', 'marketing', 'deck', 'store', 'checks', 'marker']) assert.ok(SCHEMA.$defs[k], k);
});

export function selftest() {
  let failed = 0;
  for (const [name, fn] of tests) {
    try {
      fn();
      console.log(`  ✓ ${name}`);
    } catch (e) {
      failed++;
      console.log(`  ✗ ${name}\n    ${e.message.split('\n').join('\n    ')}`);
    }
  }
  console.log(failed ? `\n${failed} of ${tests.length} failed` : `\n${tests.length} passed`);
  return failed ? 1 : 0;
}
