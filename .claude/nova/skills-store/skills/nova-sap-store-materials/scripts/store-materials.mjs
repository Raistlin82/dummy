#!/usr/bin/env node
// The SAP Store materials of a NOVA product, from its store-materials.json. One engine for every product: the
// project keeps only its data and its screenshots.
//
//   node store-materials.mjs <command> [--data store-materials.json] [--base <dir>] [--out <dir>] [--preview <dir>] [--brand <dir>] [--force]
//
// Commands:
//   validate      the JSON against the schema, and the files it names (screenshots, sizes, markers in the image)
//   walkthrough   the annotated walkthrough PDF (the SAP Store's Solution Demo), with its marker checks
//   marketing     the three marketing PDFs on the Key2Business design system: solution brief, architecture, security
//   deck          the overview and technical decks, PPTX and (with LibreOffice) PDF
//   diagrams      the receipts of the Store diagrams derived from the project's (store-materials.json diagrams), to run
//                 after the project's script made them: the hash of the source and of the output
//   check         the store check: SAP Store upload limits, wording, personal data, image sizes, brand, diagrams up to
//                 date with their source and not edited by hand. Exit 1 when red
//   all           validate, walkthrough, marketing, deck, check
//   init          writes a starting store-materials.json (from the example) where --data points
//   compare       --sources <dir or file>[,...]: the sentences of the old generators of the product (scripts, .dc.html)
//                 that store-materials.json does not have word for word: lost, or changed (with the nearest one)
//   selftest      the engine's own tests, without a browser
//
// Every PDF also gets one PNG per page in the preview folder: look at each page before publishing.
import { copyFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { checkFiles, load } from './lib/data.mjs';
import { launchChromium, SKILL } from './lib/deps.mjs';

const argv = process.argv.slice(2);
const command = argv[0] && !argv[0].startsWith('--') ? argv.shift() : 'help';
const opt = {};
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--force') opt.force = true;
  else if (a.startsWith('--')) opt[a.slice(2)] = argv[++i];
  else throw new Error(`unexpected argument ${a}`);
}
const dataFile = opt.data ?? 'store-materials.json';

function header(s) {
  console.log(`\n── ${s} ${'─'.repeat(Math.max(0, 70 - s.length))}`);
}

function report(r) {
  for (const p of r.problems ?? []) console.log(`  ✗ ${p}`);
  if (r.written) {
    for (const f of r.files) console.log(`  ✓ ${path.relative(process.cwd(), f)}`);
    console.log(`    ${r.summary}; preview: ${path.relative(process.cwd(), r.preview)} (${r.pages} pages, look at every one)`);
  } else console.log(`  ✗ ${r.name}: NOT written`);
  return r.written && (!r.problems?.length || opt.force);
}

async function main() {
  if (command === 'help') {
    const text = (await import('node:fs')).readFileSync(new URL(import.meta.url), 'utf8');
    console.log(text.split('\n').slice(1, 20).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
    return 0;
  }
  if (command === 'selftest') return (await import('./lib/selftest.mjs')).selftest();
  if (command === 'init') {
    if (existsSync(dataFile)) throw new Error(`${dataFile} exists: init does not overwrite`);
    copyFileSync(path.join(SKILL, 'templates', 'store-materials.json'), dataFile);
    console.log(`${dataFile}: written from the template. Fill it, then: validate.`);
    return 0;
  }

  if (command === 'compare') {
    if (!opt.sources) throw new Error('compare needs --sources <dir or file>[,...]: the old generators of the product');
    const { compareTexts } = await import('./lib/compare.mjs');
    const findings = compareTexts(JSON.parse((await import('node:fs')).readFileSync(dataFile, 'utf8')), opt.sources.split(','));
    for (const f of findings) {
      console.log(`  ${f.kind === 'lost' ? '✗ lost   ' : '~ changed'} ${path.relative(process.cwd(), f.file)}: «${f.sentence}»`);
      if (f.nearest) console.log(`              now: «${f.nearest}» (${Math.round(f.score * 100)} % of the words)`);
    }
    console.log(findings.length ? `${findings.length} sentences of the sources are not in ${dataFile} word for word: ` +
      'keep each difference on purpose, or copy the sentence' : `Every sentence of the sources is in ${dataFile}.`);
    return findings.length ? 1 : 0;
  }

  const d = load(dataFile, opt);
  let ok = true;
  // without a marketing section the file describes a walkthrough alone: there is nothing to sell and no listing to check
  if (d.walkthroughOnly && ['marketing', 'deck', 'check'].includes(command))
    throw new Error(`${command} needs the marketing section of ${dataFile}: this file describes a walkthrough alone`);
  const steps = command !== 'all' ? [command] : d.walkthroughOnly ? ['validate', 'walkthrough']
    : ['validate', 'walkthrough', 'marketing', 'deck', 'check'];
  let browser;
  try {
    for (const step of steps) {
      if (step === 'validate') {
        header('validate');
        const problems = checkFiles(d);
        for (const p of problems) console.log(`  ✗ ${p}`);
        if (problems.length) {
          ok = false;
          if (command === 'all') break;
        } else console.log(`  ✓ ${path.relative(process.cwd(), d.file)} follows the schema, every file it names is there`);
      } else if (step === 'walkthrough' || step === 'marketing') {
        header(step);
        browser ??= await launchChromium(d.base);
        if (step === 'walkthrough') {
          const { buildWalkthrough } = await import('./lib/walkthrough.mjs');
          ok = report(await buildWalkthrough(d, browser, opt)) && ok;
        } else {
          const { buildMarketing } = await import('./lib/marketing.mjs');
          for (const r of await buildMarketing(d, browser, opt)) ok = report(r) && ok;
        }
      } else if (step === 'deck') {
        header('deck');
        const { buildDecks } = await import('./lib/deck.mjs');
        const r = await buildDecks(d);
        for (const line of r.lines) console.log(line);
        ok = r.ok && ok;
      } else if (step === 'diagrams') {
        header('diagrams');
        const { recordDiagrams } = await import('./lib/diagrams.mjs');
        const r = recordDiagrams(d);
        for (const line of r.lines) console.log(line);
        for (const p of r.problems) console.log(`  ✗ ${p}`);
        if (!r.lines.length && !r.problems.length) console.log('  no diagrams in store-materials.json');
        ok = !r.problems.length && ok;
      } else if (step === 'check') {
        header('store check');
        const { storeCheck } = await import('./lib/check.mjs');
        const r = storeCheck(d);
        for (const line of r.lines) console.log(line);
        ok = r.green && ok;
      } else throw new Error(`unknown command ${step}: see \`node store-materials.mjs help\``);
    }
  } finally {
    await browser?.close();
  }
  // the store check reads the PDFs on disk: after a document NOT written they are those of an earlier build, so its
  // GREEN alone says nothing about this one
  if (command === 'all' && !ok)
    console.log('\n  NOT DONE: a step above failed (✗), and a document it should have written is the one of an earlier build.');
  return ok ? 0 : 1;
}

main().then(
  (code) => process.exit(code),
  (e) => {
    console.error(e.message);
    process.exit(2);
  },
);
