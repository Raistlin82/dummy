// Where the engine finds its executables. Every one is pinned: Playwright and PptxGenJS at the exact versions of
// the skill's package.json (installed with `npm ci --ignore-scripts` in the skill folder), Chromium and LibreOffice
// from the system. Nothing is downloaded at run time.
import { existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PINNED = createRequire(path.join(SKILL, 'package.json'))('./package.json').dependencies;

// The skill's own node_modules first: its versions are the pinned ones. Then the project, then the global install
// of the container (Claude Code cloud sessions have Playwright there), then PLAYWRIGHT_MODULE / PPTXGENJS_MODULE.
function load(name, envVar, project) {
  const tried = [];
  const candidates = [
    process.env[envVar],
    path.join(SKILL, 'node_modules', name),
    project && path.join(project, 'node_modules', name),
    path.join('/opt/node22/lib/node_modules', name),
  ].filter(Boolean);
  for (const where of candidates) {
    try {
      const req = createRequire(path.join(where, 'package.json'));
      const version = req('./package.json').version;
      const mod = req(where);
      return { mod, version, where };
    } catch (e) {
      tried.push(`${where} (${e.code ?? e.message})`);
    }
  }
  throw new Error(
    `${name} not found. Install the pinned version once with \`npm ci --ignore-scripts\` in ${SKILL}, ` +
      `or set ${envVar}. Tried: ${tried.join('; ')}`,
  );
}

/** Playwright, with a warning when the copy found is not the pinned one. */
export function playwright(project) {
  const p = load('playwright', 'PLAYWRIGHT_MODULE', project);
  if (p.version !== PINNED.playwright)
    console.warn(`! playwright ${p.version} from ${p.where}, the skill pins ${PINNED.playwright}`);
  return p.mod;
}

export function pptxgenjs(project) {
  const p = load('pptxgenjs', 'PPTXGENJS_MODULE', project);
  if (p.version !== PINNED.pptxgenjs)
    console.warn(`! pptxgenjs ${p.version} from ${p.where}, the skill pins ${PINNED.pptxgenjs}`);
  return p.mod.default ?? p.mod;
}

/**
 * The system Chromium: NOVA_CHROMIUM, else the newest chromium-NNNN of the Playwright browsers folder
 * (/opt/pw-browsers in the container, ~/Library/Caches/ms-playwright on a Mac), else Playwright's own default.
 */
export function chromiumExecutable() {
  if (process.env.NOVA_CHROMIUM) return process.env.NOVA_CHROMIUM;
  const base =
    process.env.PLAYWRIGHT_BROWSERS_PATH ??
    (process.platform === 'darwin'
      ? path.join(homedir(), 'Library', 'Caches', 'ms-playwright')
      : '/opt/pw-browsers');
  if (!existsSync(base)) return undefined;
  const dir = readdirSync(base)
    .filter((d) => /^chromium-\d+$/.test(d))
    .sort((a, b) => Number(a.split('-')[1]) - Number(b.split('-')[1]))
    .pop();
  if (!dir) return undefined;
  const mac = 'Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
  return [
    path.join(base, dir, 'chrome-linux64', 'chrome'),
    path.join(base, dir, 'chrome-linux', 'chrome'),
    path.join(base, dir, 'chrome-mac-arm64', mac),
    path.join(base, dir, 'chrome-mac', mac),
  ].find((p) => existsSync(p));
}

export async function launchChromium(project) {
  const { chromium } = playwright(project);
  const executablePath = chromiumExecutable();
  // No network: every page is a local file with local fonts and images.
  return chromium.launch(executablePath ? { executablePath } : {});
}

/** LibreOffice, for the PDF of a deck. A requirement of `deck`, not of the other commands. */
export function soffice() {
  for (const cmd of [process.env.NOVA_SOFFICE, 'soffice', 'libreoffice',
    '/Applications/LibreOffice.app/Contents/MacOS/soffice'].filter(Boolean)) {
    const r = spawnSync(cmd, ['--version'], { encoding: 'utf8' });
    if (r.status === 0) return { cmd, version: r.stdout.trim() };
  }
  return null;
}

/** pdftotext and pdfinfo (poppler-utils), for the store check. */
export function poppler() {
  const ok = (c) => spawnSync(c, ['-v'], { encoding: 'utf8' }).error === undefined;
  return ok('pdftotext') && ok('pdfinfo');
}
