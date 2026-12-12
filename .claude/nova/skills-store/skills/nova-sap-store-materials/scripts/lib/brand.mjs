// The brand of the materials: the same theme as every other document for the customer and the market (F23), from
// docs/brand/brand.json of the product's repository (profile characteristic BRAND of NOVA: colors and PNG logos), found
// from the data file upwards or given with --brand <dir>. Without it the Key2Business design system of this skill.
// The cover carries the logo and the pattern; every page carries the logo, the vendor and the legal name in its footer.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { SKILL } from './deps.mjs';

const DS = path.join(SKILL, 'assets', 'key2business', 'assets');
const HEX = /^#?[0-9a-f]{6}$/i;

// the colors of brand.json, the same keys as the guides of nova-wolf (scripts/guide/lib/brand.mjs): one file for
// both, checked the same way (an unknown key or a logo that is not a PNG is an error). The dark ones color the covers,
// the deck and the marketing pages; the light ones (accentText, ink, text, muted, rule) the white pages of the walkthrough
export const COLOR_KEYS = ['accent', 'accentText', 'tint', 'ink', 'text', 'muted', 'rule', 'labelFill', 'codeFill', 'note',
  'dark', 'darkCard', 'darkBorder', 'darkHeading', 'darkText', 'darkMuted'];

export const KEY2BUSINESS = {
  source: 'Key2Business (skill)',
  logo: path.join(DS, 'logo', 'key2-wordmark-ink.png'),
  logoOnDark: path.join(DS, 'logo', 'key2-wordmark-white.png'),
  mark: path.join(DS, 'logo', 'key2-mark-amber.png'),
  pattern: path.join(DS, 'brand', 'connector-pattern-white.png'),
  colors: { accent: 'FFCC39', accentText: '0A6ED1', tint: 'EAF3FC', ink: '1D2D3E', text: '1D2D3E', muted: '556B82', rule: 'D9DEE3',
    labelFill: 'F5F6F7', codeFill: 'F1F2F3', note: 'EEF4FB',
    dark: '0E0E12', darkCard: '26262E', darkBorder: '333340', darkHeading: 'EDECE9', darkText: 'C2C2CB', darkMuted: '9C9CA6' },
};

/** docs/brand/brand.json above the data file, up to the root of the repository (the folder with .git). */
export function findBrandDir(from) {
  for (let dir = path.resolve(from); ; dir = path.dirname(dir)) {
    const candidate = path.join(dir, 'docs', 'brand');
    if (existsSync(path.join(candidate, 'brand.json'))) return candidate;
    if (existsSync(path.join(dir, '.git')) || path.dirname(dir) === dir) return null;
  }
}

export function storeBrand(d, brandDir) {
  const dir = brandDir ? path.resolve(brandDir) : findBrandDir(path.dirname(d.file));
  const vendor = d.product.vendor;
  const legal = d.product.vendorLegal ?? vendor;
  if (!dir || !existsSync(path.join(dir, 'brand.json'))) return { ...KEY2BUSINESS, company: vendor, legal, dir: null };
  const b = JSON.parse(readFileSync(path.join(dir, 'brand.json'), 'utf8'));
  const problems = [];
  const asset = (k) => {
    if (!b[k]) return null;
    const p = path.resolve(dir, b[k]);
    if (!existsSync(p)) problems.push(`${k}: ${b[k]} not found in ${dir}`);
    else if (!/\.png$/i.test(p)) problems.push(`${k}: ${b[k]} must be a PNG`);
    return p;
  };
  const colors = { ...KEY2BUSINESS.colors };
  for (const [k, v] of Object.entries(b.colors ?? {})) {
    if (!COLOR_KEYS.includes(k)) problems.push(`colors.${k}: unknown (${COLOR_KEYS.join(', ')})`);
    else if (!HEX.test(String(v))) problems.push(`colors.${k}: ${v} is not a hex color`);
    else colors[k] = String(v).replace('#', '').toUpperCase();
  }
  const brand = {
    source: path.join(dir, 'brand.json'), dir, company: b.company ?? vendor, legal: b.legal ?? legal, colors,
    logo: asset('logo'), mark: asset('mark'), pattern: asset('pattern'),
  };
  // the store pages are dark: the logo for white paper only when there is none for a dark background
  brand.logoOnDark = asset('logoOnDark') ?? brand.logo;
  if (!brand.logoOnDark && !brand.mark) problems.push('no logoOnDark, logo or mark: the cover needs a logo');
  if (problems.length) throw new Error(`${brand.source}:\n  · ${problems.join('\n  · ')}`);
  return brand;
}

export const dataUri = (file) => `data:image/png;base64,${readFileSync(file).toString('base64')}`;
