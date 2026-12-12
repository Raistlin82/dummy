// HTML → PDF with the system Chromium, plus one PNG preview per page to look at before publishing.
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Renders `html` to `pdf`. `pages` is the CSS selector of one page; each is also written as pNN.png in `previewDir`
 * (the folder is emptied first, so no stale page survives a shorter document). `before(page)` runs on the loaded
 * document and may return problems: then nothing is written unless `force`.
 */
export async function renderPdf(browser, html, { pdf, previewDir, pages = '.page', width, height, before, force = false }) {
  const work = mkdtempSync(path.join(tmpdir(), 'nova-store-'));
  try {
    const file = path.join(work, 'document.html');
    writeFileSync(file, html);
    const page = await browser.newPage({ viewport: { width: Math.ceil(width), height: Math.ceil(height) }, deviceScaleFactor: 2 });
    // Only local files: a request to the network is a defect of the template, not something to wait for.
    await page.route(/^https?:/, (route) => route.abort());
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await page.evaluate('document.fonts.ready.then(() => true)');
    await page.evaluate(`Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))`);
    const broken = await page.evaluate(`[...document.images].filter((i) => !i.naturalWidth).map((i) => i.src.slice(0, 80))`);
    const problems = broken.map((src) => `image not loaded: ${src}`);
    // a text marked data-fit that leaves its box (data-fit-box): it would touch what is next to it, which no text check sees
    const overflow = await page.evaluate(`[...document.querySelectorAll('[data-fit]')].filter((el) => {
      const box = el.closest('[data-fit-box]'); if (!box) return false;
      const a = el.getBoundingClientRect(); const b = box.getBoundingClientRect();
      return a.left < b.left - 0.5 || a.right > b.right + 0.5 || el.scrollWidth > el.clientWidth + 1;
    }).map((el) => el.textContent.trim().slice(0, 60))`);
    problems.push(...overflow.map((t) => `text out of its column: «${t}»: shorten it`));
    if (before) problems.push(...(await before(page)));
    if (problems.length && !force) return { written: false, problems, pages: 0 };
    mkdirSync(path.dirname(pdf), { recursive: true });
    await page.pdf({ path: pdf, width: `${width}px`, height: `${height}px`, printBackground: true, preferCSSPageSize: true });
    const count = await page.locator(pages).count();
    if (previewDir) {
      mkdirSync(previewDir, { recursive: true });
      for (const f of readdirSync(previewDir)) if (/^p\d+\.png$/.test(f)) rmSync(path.join(previewDir, f));
      for (let i = 0; i < count; i++)
        await page.locator(pages).nth(i).screenshot({ path: path.join(previewDir, `p${String(i + 1).padStart(2, '0')}.png`) });
    }
    await page.close();
    return { written: true, problems, pages: count };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** mm → CSS px at 96 dpi. */
export const mm = (v) => (v * 96) / 25.4;
