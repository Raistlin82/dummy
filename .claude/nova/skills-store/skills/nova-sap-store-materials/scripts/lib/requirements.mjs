// OPEN REQUIREMENTS: the materials must not claim what the product does not do yet. A requirement decided in
// docs/specification.md (or still in the backlog) but not done is not a feature of the product: a text of
// store-materials.json that names it (R-13) or says it in its own words (its distinctive phrases) turns the store
// check red. Requirements are read from the specification and the backlog of the product's repository (found from
// the data file upwards, or listed in checks.requirements.files); a requirement whose state the files do not say is
// a note, not a verdict.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ID_SOURCE = String.raw`\bR-0*(\d{1,4})\b`;
const idsIn = (text) => [...text.matchAll(new RegExp(ID_SOURCE, 'g'))];
const hasId = (text) => new RegExp(ID_SOURCE).test(text);
const startsWithId = (text) => new RegExp(`^${ID_SOURCE}`).test(text);
const idOf = (n) => `R-${String(Number(n)).padStart(2, '0')}`;

// how a specification or a backlog says where a requirement stands, in English and in Italian. The open words are
// looked for first, so that "decided, not implemented" is open and not done.
const OPEN = [
  'not implemented', 'not done', 'not started', 'not yet implemented', 'non implementato', 'non implementata', 'non fatto',
  'to do', 'todo', 'open', 'planned', 'pending', 'in progress', 'wip', 'backlog', 'decided', 'approved', 'accepted',
  'deferred', 'postponed', 'proposed', 'draft', 'blocked', 'next', 'later', 'da fare', 'aperto', 'aperta', 'aperti',
  'pianificato', 'pianificata', 'deciso', 'decisa', 'approvato', 'approvata', 'in corso', 'rinviato', 'rinviata',
  'proposto', 'proposta', 'bloccato', 'bloccata', '⏳', '🚧', '❌', '⬜',
];
const DONE = [
  'done', 'implemented', 'completed', 'complete', 'delivered', 'released', 'shipped', 'closed', 'resolved', 'verified',
  'fatto', 'fatta', 'fatti', 'implementato', 'implementata', 'completato', 'completata', 'rilasciato', 'rilasciata',
  'chiuso', 'chiusa', 'consegnato', 'consegnata', 'verificato', 'verificata', '✅', '✔', '☑',
];
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
const wordRe = (w) => new RegExp(/^[\p{L}]/u.test(w) ? `(?<![\\p{L}\\p{N}_])${escapeRe(w)}(?![\\p{L}\\p{N}_])` : escapeRe(w), 'iu');

/** What a short piece of text (a status cell, a marker, a section title) says: open, done, or nothing (null). */
export function classify(text) {
  for (const w of OPEN) if (wordRe(w).test(text)) return { status: 'open', word: w };
  for (const w of DONE) if (wordRe(w).test(text)) return { status: 'done', word: w };
  return null;
}

/**
 * Where a requirement stands, from the places a file can say it without reading its description: a "Status:" (or
 * "Stato:") field, the checkbox of a list item, the status emoji of its line, a marker on its line in brackets,
 * parentheses, bold or code, or after a dash at its end.
 */
export function statusOf(block) {
  const field = /\b(?:status|state|stato)\s*\**\s*[:=]\s*\**\s*([^\n|]+)/i.exec(block.text);
  if (field) {
    const c = classify(field[1]);
    if (c) return c;
  }
  const first = block.text.split('\n')[0];
  const box = /^\s*(?:[-*+]|\d+\.)\s+\[([ xX])\]/.exec(first);
  if (box) return box[1] === ' ' ? { status: 'open', word: '[ ]' } : { status: 'done', word: '[x]' };
  const emoji = [...OPEN, ...DONE].filter((w) => !/^[\p{L}[]/u.test(w)).find((w) => first.includes(w));
  if (emoji) return classify(emoji);
  const markers = [...first.matchAll(/\(([^)]{1,40})\)|\[([^\]]{1,40})\]|\*\*([^*]{1,40})\*\*|`([^`]{1,40})`|[—–-]\s+([^—–-]{1,30})\s*$/g)]
    .map((m) => m.slice(1).find(Boolean));
  for (const m of markers) {
    const c = classify(m);
    if (c) return c;
  }
  return { status: 'unknown', word: null };
}

/**
 * The places where a Markdown file defines a requirement: a heading that names it (up to the next heading of the
 * same level or higher), a table row with it in its first cells (its state from the column Status/Stato), a list
 * item that starts with it (with its continuation lines), or a line that starts with it. A line that only mentions
 * a requirement in passing is not a definition. A list or a line under a section titled with a state ("## Done",
 * "## Da fare") takes that state. Each place: { id, line, title, text, status, word }.
 */
export function requirementBlocks(text) {
  const lines = text.split('\n');
  const blocks = [];
  let section = null;
  let table = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!/^\s*\|/.test(line)) table = null;
    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    const ids = idsIn(line);
    if (heading && !ids.length) {
      const title = heading[2].replace(/[*_`#]/g, ' ').trim();
      section = title.split(/\s+/).length <= 4 ? classify(title) : null;
      continue;
    }
    if (/^\s*\|/.test(line) && !table) {
      // the header of a table, and the column that says the state
      const header = line.split('|').slice(1, -1).map((c) => c.trim().toLowerCase());
      table = { status: header.findIndex((c) => /^(status|state|stato|esito)\b/.test(c.replace(/[*_`]/g, ''))) };
      continue;
    }
    if (!ids.length) continue;
    const lead = line.replace(/^\s*(?:[-*+]|\d+\.)\s+(?:\[[ xX]\]\s+)?/, '').replace(/^[*_`\s]+/, '');
    let body = [line];
    let status = null;
    if (heading) {
      if (ids[0].index > heading[1].length + 1 + 12) continue;
      let j = i + 1;
      for (; j < lines.length; j++) {
        const h = /^(#{1,6})\s/.exec(lines[j]);
        if (h && h[1].length <= heading[1].length) break;
      }
      body = lines.slice(i, j);
    } else if (table) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (!cells.slice(0, 2).some(hasId)) continue;
      const cell = table.status >= 0 ? cells[table.status] ?? '' : '';
      status = classify(cell) ?? { status: 'unknown', word: null };
    } else if (/^\s*(?:[-*+]|\d+\.)\s/.test(line)) {
      if (!startsWithId(lead)) continue;
      const indent = /^\s*/.exec(line)[0].length;
      let j = i + 1;
      for (; j < lines.length && lines[j].trim() && /^\s*/.exec(lines[j])[0].length > indent; j++);
      body = lines.slice(i, j);
    } else if (!startsWithId(lead)) continue;
    const id = idOf(ids[0][1]);
    const block = { id, line: i + 1, title: titleOf(line, id), text: body.join('\n') };
    status ??= statusOf(block);
    if (status.status === 'unknown' && section && !heading) status = section;
    blocks.push({ ...block, ...status });
  }
  return blocks;
}

/** The words of a requirement's own line, without its id, its state, its markup. */
function titleOf(line, id) {
  let t = line.replace(/^#{1,6}\s+/, '');
  if (/^\s*\|/.test(t))
    // the longest cell of a table row is its text
    t = t.split('|').map((c) => c.trim()).filter((c) => c && !hasId(c)).sort((a, b) => b.length - a.length)[0] ?? '';
  t = t.replace(new RegExp(ID_SOURCE, 'g'), ' ').replace(/^\s*(?:[-*+]|\d+\.)\s+(?:\[[ xX]\]\s+)?/, '')
    .replace(/\(([^)]{1,40})\)|\[([^\]]{1,40})\]/g, (m, a, b) => (classify(a ?? b) ? ' ' : m))
    .replace(/[*_`#[\]()|]/g, ' ');
  return t.replace(/\s+[—–-]\s+[^—–-]{1,30}$/, (m) => (classify(m) ? '' : m))
    .replace(/^[\s:.–—-]+|[\s:.–—-]+$/g, '').replace(/\s+/g, ' ').trim() || id;
}

const STOP = new Set(`a an the and or of to in on for with by from at as is are be can will may must shall should that this
these those it its into via per each every all any not no yes than then when which who what how also only more most
il lo la i gli le un uno una di da in con su per tra fra e o ed che chi non del della dei delle dello degli al alla ai
alle allo agli dal dalla dai dalle nel nella nei nelle sul sulla sui sulle come anche se più deve devono può possono
essere viene vengono sono è ogni tutti tutte suo sua loro questo questa quello quella user users utente utenti system
sistema app application applicazione requirement requisito should`.split(/\s+/));

/** The content words of a text, lower case, without the plural s: what a distinctive phrase is made of. */
export const contentWords = (text) =>
  (text.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}-]*/gu) ?? [])
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w));

/**
 * The distinctive phrases of a requirement: every three content words in a row of its title, the terms it writes in
 * backticks or quotes, and those the product lists for it in checks.requirements.phrases.
 */
export function phrasesOf(requirement, configured = []) {
  const words = contentWords(requirement.title);
  const phrases = [];
  for (let i = 0; i + 3 <= words.length; i++) phrases.push({ words: words.slice(i, i + 3), text: words.slice(i, i + 3).join(' ') });
  const quoted = [...requirement.text.matchAll(/`([^`\n]{6,80})`|"([^"\n]{6,80})"|«([^»\n]{6,80})»/g)].map((m) => m[1] ?? m[2] ?? m[3]);
  for (const q of [...quoted, ...configured]) {
    const w = contentWords(q);
    if (w.length) phrases.push({ words: w, text: q, exact: true });
  }
  return phrases;
}

const contains = (haystack, needle) => {
  for (let i = 0; i + needle.length <= haystack.length; i++) if (needle.every((w, k) => haystack[i + k] === w)) return true;
  return false;
};

/**
 * The requirements of the files, each with its state: open when a file says it is not done (the backlog, listed
 * after the specification, has the last word), done when one says it is done, unknown when none says.
 */
export function readRequirements(files) {
  const all = new Map();
  for (const { file, text } of files)
    for (const b of requirementBlocks(text)) {
      const r = all.get(b.id) ?? { id: b.id, title: b.title, text: '', status: 'unknown', where: null };
      if (r.title === r.id || r.title.length < b.title.length) r.title = b.title;
      r.text += `\n${b.text}`;
      if (b.status !== 'unknown') Object.assign(r, { status: b.status, where: { file, line: b.line, word: b.word } });
      all.set(b.id, r);
    }
  return [...all.values()];
}

/** Every string of the data, with its JSON path, but the settings of the checks and the output folders. */
export function textsOf(data, at = '$', out = []) {
  if (typeof data === 'string') out.push({ at, text: data });
  else if (Array.isArray(data)) data.forEach((v, i) => textsOf(v, `${at}[${i}]`, out));
  else if (data && typeof data === 'object')
    for (const [k, v] of Object.entries(data)) if (!(at === '$' && (k === 'checks' || k === 'output' || k === '$schema'))) textsOf(v, `${at}.${k}`, out);
  return out;
}

/** The texts that claim an open requirement: by its id, or by one of its distinctive phrases. */
export function claimsOf(data, requirements, configured = {}) {
  const open = requirements.filter((r) => r.status === 'open');
  const claims = [];
  for (const { at, text } of textsOf(data)) {
    const words = contentWords(text);
    const named = new Set(idsIn(text).map((m) => idOf(m[1])));
    for (const r of open) {
      if (named.has(r.id)) {
        claims.push({ at, id: r.id, how: `names ${r.id}`, text });
        continue;
      }
      const phrase = phrasesOf(r, configured[r.id] ?? []).find((p) => contains(words, p.words));
      if (phrase) claims.push({ at, id: r.id, how: `says «${phrase.text}»`, text });
    }
  }
  return claims;
}

/** The specification and backlog of the product: those the data lists, or those found from its folder upwards. */
export function requirementFiles(d) {
  const listed = d.checks.requirements?.files;
  if (listed) return listed.map((f) => path.resolve(path.dirname(d.file), f));
  let dir = d.base;
  for (;;) {
    const spec = path.join(dir, 'docs', 'specification.md');
    if (existsSync(spec)) {
      const backlogs = [dir, path.join(dir, 'docs')].flatMap((folder) => {
        try {
          return readdirSync(folder).filter((f) => /^backlog.*\.md$/i.test(f)).map((f) => path.join(folder, f));
        } catch {
          return [];
        }
      });
      return [spec, ...backlogs.sort()];
    }
    if (existsSync(path.join(dir, '.git')) || path.dirname(dir) === dir) return [];
    dir = path.dirname(dir);
  }
}

/** The check of the store: the claims of open requirements are red, with their reasons. */
export function requirementsCheck(d, raw = JSON.parse(readFileSync(d.file, 'utf8'))) {
  const red = [];
  const notes = [];
  const files = requirementFiles(d);
  const rel = (f) => path.relative(process.cwd(), f);
  if (!files.length) {
    notes.push('no docs/specification.md found from the data file up to the repository: open requirements not checked');
    return { red, notes, requirements: [] };
  }
  const read = [];
  for (const f of files) {
    if (!existsSync(f)) notes.push(`${rel(f)}: not found, its requirements not checked`);
    else read.push({ file: f, text: readFileSync(f, 'utf8') });
  }
  const requirements = readRequirements(read);
  const unknown = requirements.filter((r) => r.status === 'unknown');
  if (unknown.length)
    notes.push(`requirements whose state ${read.map((f) => rel(f.file)).join(' and ')} do not say (not checked): ${unknown.map((r) => r.id).join(', ')}`);
  for (const c of claimsOf(raw, requirements, d.checks.requirements?.phrases ?? {})) {
    const r = requirements.find((x) => x.id === c.id);
    const context = c.text.length > 120 ? `${c.text.slice(0, 117)}…` : c.text;
    red.push(`${c.at} ${c.how}: ${r.id} «${r.title}» is not done (${r.where.word}, ${rel(r.where.file)}:${r.where.line}), ` +
      `the materials must not claim it: ${context}`);
  }
  return { red, notes, requirements };
}
