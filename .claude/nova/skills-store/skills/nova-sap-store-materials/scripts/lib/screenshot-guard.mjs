// THE CHECKS OF A SCREENSHOT THAT WILL BE PUBLISHED, for the project's own capture script (Playwright). Each product
// drives its own application to take its screenshots (the path through the app is the product's), but what a
// publishable screenshot must not show is the same everywhere, so it lives here:
//  · Italian words on an English screen (the visible text only: an Object Page draws every section);
//  · labels that look like variable names (snake_case, camelCase, lower-case initial);
//  · raw ISO 8601 instants («2026-09-10T08:14:22Z»), which Fiori shows only when a type is declared wrongly;
//  · personal data: the names of the project's people and any e-mail address;
//  · interaction state: an open popover, toast, tooltip or dialog that is not part of the shot, and a focus ring;
//  · the shell's avatar and notification icons, unless blanked.
// From Nova ArchiveLink Gateway, amministrazione/scripts/scatta-schermate.js, _lingua.js, _etichette.js and
// _istanti.js (2026-10-21 and 2026-10-28). Usage, in an ES module or with import() from CommonJS:
//
//   import { quiet, blank, guardShot } from '<skill>/scripts/lib/screenshot-guard.mjs';
//   await blank(page);                                  // the avatar and notification icons, nothing added
//   const problems = await guardShot(page, 'screenshots/01-home.png', { personalNames: ['…'] });
//   // the PNG is written only when problems is empty
//
// A browser bar never appears: Playwright captures the page, not the window.

/** Function words that say «this is Italian»; «per» and «a» are left out, they are English too. */
export const ITALIAN_WORDS = [
  'il', 'gli', 'lo', 'di', 'del', 'della', 'delle', 'dello', 'degli', 'dei', 'nel', 'nella', 'nelle', 'nello',
  'sul', 'sulla', 'sulle', 'dal', 'dalla', 'dalle', 'alla', 'alle', 'allo', 'agli', 'con', 'che', 'non', 'una',
  'sono', 'è', 'già', 'più', 'perché', 'anche', 'ancora', 'oppure', 'nessun', 'nessuna', 'questa', 'questo',
  'riga', 'righe', 'documento', 'documenti', 'versione', 'esito', 'motivo', 'cartella', 'stato', 'chiave',
  'prima', 'dopo', 'quando', 'dove', 'chi', 'cosa',
];
// `_` and digits belong to the word: NON_VALIDA and MODIFICATA_DOPO are codes, not Italian sentences.
const ITALIAN_RE = new RegExp(`(^|[^\\p{L}\\p{N}_])(${ITALIAN_WORDS.join('|')})(?=$|[^\\p{L}\\p{N}_-])`, 'giu');

export function italianIn(lines, allowed = []) {
  const out = [];
  for (const l of lines) {
    const line = String(l).trim();
    if (!line || allowed.some((re) => re.test(line))) continue;
    const words = [...new Set([...line.matchAll(ITALIAN_RE)].map((m) => m[2].toLowerCase()))];
    if (words.length) out.push({ line: line.slice(0, 120), words });
  }
  return out;
}

/** A label that reads as a variable name. The technical name in brackets is allowed: «Document (docId)». */
export function looksLikeVariable(label) {
  const bare = String(label).replace(/\([^)]*\)/g, ' ').trim();
  if (bare === '') return true;
  if (/\s/.test(bare)) return false;
  return /_/.test(bare) || /^[a-z]/.test(bare) || /[a-z][A-Z]/.test(bare);
}

const ISO_INSTANT = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})/g;
export const rawIsoInstants = (text) => [...new Set(String(text).match(ISO_INSTANT) ?? [])];

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

/** The selectors of what a publishable shot must not show: the user's avatar, the notification icons. */
export const PRIVATE_SELECTORS = [
  '.sapFAvatar', '.sapMAvatar', 'ui5-avatar', '[id$="meAreaHeaderButton"]', '[id$="NotificationsCountButton"]',
  '[id$="notificationsCountButton"]', '.sapUshellShellHeadItmCntnt .sapUshellShellAvatar',
];
const NOISE = '.sapMPopover:not([data-shot-keep]), .sapMMessageToast, [role="tooltip"], .sapMPopup-CTX:not([data-shot-keep])';

/** Hides what must not appear, leaving the space empty: nothing is drawn in its place. */
export async function blank(page, selectors = PRIVATE_SELECTORS) {
  await page.addStyleTag({ content: `${selectors.join(', ')} { visibility: hidden !important; }` });
}

/** No interaction state in the shot: focus removed, pointer out of the page, toasts gone. */
export async function quiet(page) {
  await page.evaluate(() => document.activeElement?.blur?.());
  const v = page.viewportSize() ?? { width: 1600, height: 900 };
  await page.mouse.move(v.width - 2, v.height - 2);
  await page
    .waitForFunction(() => document.querySelectorAll('.sapMMessageToast').length === 0, null, { timeout: 10_000 })
    .catch(() => {});
  await page.waitForTimeout(800);
}

/** The text inside the viewport: the visible text nodes whose box meets it. */
export async function visibleText(page) {
  return page.evaluate(() => {
    const out = [];
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const t = n.textContent.trim();
      if (!t || !n.parentElement) continue;
      const s = getComputedStyle(n.parentElement);
      if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) === 0) continue;
      const r = document.createRange();
      r.selectNodeContents(n);
      if ([...r.getClientRects()].some((q) => q.width > 0 && q.height > 0 && q.bottom > 0 && q.right > 0 && q.top < innerHeight && q.left < innerWidth))
        out.push(t);
    }
    return out;
  });
}

/**
 * Checks the page, then writes the screenshot only if nothing is wrong. Options: `personalNames` (names of the
 * project's people), `allowedEmails`, `extraWords` (Italian words of the product's own domain), `allowedLines`
 * (RegExps of lines that stay Italian on purpose, each with its reason in the project), `valueLabels` (values Fiori
 * draws inside a label, e.g. a status «saved»), `english` (default true), `clip` (a region, to crop to the rows).
 */
export async function guardShot(page, file, opts = {}) {
  const problems = [];
  await quiet(page);
  const visible = await visibleText(page);
  if (opts.english !== false) {
    const extra = (opts.extraWords ?? []).filter((w) => visible.some((l) => l.includes(w)));
    for (const w of extra) problems.push(`the Italian «${w}» is on screen`);
    for (const f of italianIn(visible, opts.allowedLines)) problems.push(`Italian on screen: «${f.line}» (${f.words.join(', ')})`);
  }
  const body = await page.evaluate(() => document.body.innerText);
  for (const name of opts.personalNames ?? [])
    if (new RegExp(`(?<![\\p{L}])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'iu').test(body))
      problems.push(`a person's name is on the page: «${name}»`);
  const ok = new Set((opts.allowedEmails ?? []).map((e) => e.toLowerCase()));
  for (const e of new Set(body.match(EMAIL) ?? [])) if (!ok.has(e.toLowerCase())) problems.push(`an e-mail address is on the page: ${e}`);
  const labels = await page.evaluate(() => {
    const out = new Set();
    for (const sel of ['.sapMLabel', '.sapMColumnHeader', '.sapUiTableHeaderCell span', '.sapMSelectListItemText'])
      for (const e of document.querySelectorAll(sel)) {
        const t = (e.innerText || '').replace(/\s+/g, ' ').replace(/:$/, '').trim();
        if (t) out.add(t);
      }
    return [...out];
  });
  const values = new Set(opts.valueLabels ?? []);
  const vars = labels.filter((l) => !values.has(l) && looksLikeVariable(l));
  if (vars.length) problems.push(`labels that are variable names: ${vars.join(', ')}`);
  const iso = rawIsoInstants(body);
  if (iso.length) problems.push(`raw ISO instants: ${iso.join(', ')}`);
  const noise = await page.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => e.offsetParent !== null).length, NOISE);
  if (noise) problems.push(`${noise} popover, toast or tooltip open (mark a popover that belongs to the shot with data-shot-keep)`);
  const focus = await page.evaluate(() => {
    const a = document.activeElement;
    return a && a !== document.body && getComputedStyle(a).outlineStyle !== 'none' ? a.tagName : null;
  });
  if (focus) problems.push(`a focus ring on ${focus}`);
  const priv = await page.evaluate(
    (sels) => sels.filter((s) => [...document.querySelectorAll(s)].some((e) => e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden')),
    PRIVATE_SELECTORS,
  );
  if (priv.length) problems.push(`the avatar or the notifications are visible (${priv.join(', ')}): call blank(page) first`);
  if (!problems.length) await page.screenshot({ path: file, ...(opts.clip ? { clip: opts.clip } : {}) });
  return problems.map((p) => `${file}: ${p}`);
}
