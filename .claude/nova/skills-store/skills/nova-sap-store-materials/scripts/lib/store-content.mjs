// The sections of SAP Store Content in store-materials.json (store.listing), against SAP's documentation
// (references/sap-store-limits.json storeContent, read on SAP Help on 2026-11-04), and the name of the product against
// the SAP trademark rules. Only what the data has is checked; a missing section is a note, not red: the listing is
// written in Solution Hub, and the data keeps what the materials and the check need.
import { existsSync, statSync } from 'node:fs';
import { imageSize, plain } from './data.mjs';

const MB = 1024 * 1024;
const len = (s) => plain(String(s ?? '')).length;

/** The name of a product against the trademark rules: no "SAP" and no SAP offering in it, but after «for». */
export function trademarkProblems(name, offerings, company) {
  if (!name) return [];
  const problems = [];
  const [own, environment] = String(name).split(/\s+for\s+/i);
  for (const o of offerings) {
    const re = new RegExp(`(^|[^\\p{L}\\p{N}])${o.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}([^\\p{L}\\p{N}]|$)`, 'iu');
    if (re.test(own)) problems.push(`«${name}»: «${o}» is an SAP name: a partner product name may name the SAP environment only after «for» (… for SAP S/4HANA)`);
  }
  if (environment !== undefined && /^SAP\W*$/i.test(environment.trim())) problems.push(`«${name}»: do not say only «for SAP»: name the SAP environment (for SAP S/4HANA)`);
  if (environment !== undefined && company && !new RegExp(company.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), 'i').test(own))
    problems.push(`«${name}»: a name that mentions the SAP environment includes the company or brand name (${company})`);
  return problems;
}

/** The days from `now` to an ISO date (negative when past). */
const daysTo = (iso, now) => Math.floor((Date.parse(`${iso}T00:00:00Z`) - now.getTime()) / 86400000);

export function storeContentCheck(d, limits, { now = new Date() } = {}) {
  const red = [];
  const notes = [];
  const L = d.store?.listing ?? {};
  const S = limits.storeContent;
  const rel = (f) => f;

  for (const key of ['benefits', 'features']) {
    const lim = S[key];
    const items = L[key];
    if (!items) { notes.push(`${lim.label}: not in store.listing, not checked`); continue; }
    if (items.length < lim.minItems) red.push(`${lim.label}: ${items.length}, the SAP Store asks at least ${lim.minItems}`);
    items.forEach((it, i) => {
      if (len(it.title) > lim.titleMax) red.push(`${lim.label} ${i + 1}: title of ${len(it.title)} characters, at most ${lim.titleMax}`);
      if (/\.\s*$/.test(it.title)) red.push(`${lim.label} ${i + 1}: the title does not end with a period`);
      if (len(it.description) < lim.descriptionMin) red.push(`${lim.label} ${i + 1}: description of ${len(it.description)} characters, at least ${lim.descriptionMin}`);
      if (key === 'features' && it.screenshot) {
        const f = d.resolve(it.screenshot);
        if (!existsSync(f)) red.push(`${lim.label} ${i + 1}: ${rel(it.screenshot)} does not exist`);
        else {
          const { width, height } = imageSize(f);
          if (width !== lim.screenshot.width || height !== lim.screenshot.height) red.push(`${lim.label} ${i + 1}: screenshot ${width}×${height}, the SAP Store asks ${lim.screenshot.width}×${lim.screenshot.height}`);
          if (statSync(f).size > lim.screenshot.maxMB * MB) red.push(`${lim.label} ${i + 1}: screenshot over ${lim.screenshot.maxMB} MB`);
          if (!it.screenshotLabel) red.push(`${lim.label} ${i + 1}: a screenshot needs its label`);
        }
      }
    });
  }

  const E = S.editions;
  if (!L.editions) notes.push(`${E.label}: no editions in store.listing, their validity not checked`);
  else {
    const today = now.toISOString().slice(0, 10);
    for (const e of L.editions) {
      if (len(e.name) > E.nameMax) red.push(`${E.label}: edition «${e.name}» of ${len(e.name)} characters, at most ${E.nameMax}`);
      for (const f of e.features ?? []) if (len(f) > E.featureMax) red.push(`${E.label}: «${e.name}», a feature of ${len(f)} characters, at most ${E.featureMax}`);
    }
    if (L.editions.some((e) => E.needFixedPrice.includes(e.plan)) && !L.editions.some((e) => E.fixedPrice.includes(e.plan)))
      red.push(`${E.label}: a Free Trial or Price upon request edition needs at least one edition with a fixed price`);
    // with a Free Trial or a Price upon request edition, what must stay valid is a fixed price one
    const needsFixed = L.editions.some((e) => E.needFixedPrice.includes(e.plan));
    const pool = needsFixed ? L.editions.filter((e) => E.fixedPrice.includes(e.plan)) : L.editions;
    const valid = pool.filter((e) => (!e.validFrom || e.validFrom <= today) && (!e.validTo || e.validTo >= today));
    if (!valid.length) red.push(`${E.label}: no ${needsFixed ? 'fixed price ' : ''}edition is valid today: ${E.note}`);
    else if (valid.every((e) => e.validTo)) {
      const last = valid.map((e) => e.validTo).sort().pop();
      const days = daysTo(last, now);
      if (days <= E.expiryWarningDays) red.push(`${E.label}: every valid ${needsFixed ? 'fixed price ' : ''}edition ends by ${last} (in ${days} days): renew one, or the solution leaves the SAP Store`);
      else notes.push(`${E.label}: the last valid edition ends on ${last}: renew it in Solution Hub before then`);
    }
  }

  const P = S.processing;
  if (L.processing) {
    if (len(L.processing.shortDescription) > P.shortMax) red.push(`${P.label}: short description of ${len(L.processing.shortDescription)} characters, at most ${P.shortMax}`);
    if (len(L.processing.longDescription) > P.longMax) red.push(`${P.label}: long description of ${len(L.processing.longDescription)} characters, at most ${P.longMax}`);
  } else notes.push(`${P.label}: not in store.listing, not checked`);

  const U = S.publisher;
  if (L.publisher) {
    if (len(L.publisher.description) > U.descriptionMax) red.push(`${U.label}: description of ${len(L.publisher.description)} characters, at most ${U.descriptionMax}`);
    if (L.publisher.logo) {
      const f = d.resolve(L.publisher.logo);
      if (!existsSync(f)) red.push(`${U.label}: logo ${L.publisher.logo} does not exist`);
      else {
        const { width, height } = imageSize(f);
        if (width !== U.logo.width || height !== U.logo.height) red.push(`${U.label}: logo ${width}×${height}, the SAP Store asks ${U.logo.width}×${U.logo.height}`);
      }
    }
  } else notes.push(`${U.label}: not in store.listing, not checked`);

  const R = S.resources;
  for (const k of R.httpsFields) {
    if (L[k] === undefined) notes.push(`${R.label}: ${k} not in store.listing, not checked`);
    else if (!/^https:\/\//.test(L[k])) red.push(`${R.label}: ${k} must start with https:// (${L[k]})`);
  }
  for (const [i, r] of (L.resources ?? []).entries()) {
    if (len(r.title) > R.titleMax) red.push(`${R.label} ${i + 1}: title of ${len(r.title)} characters, at most ${R.titleMax}`);
    if (len(r.description) > R.descriptionMax) red.push(`${R.label} ${i + 1}: description of ${len(r.description)} characters, at most ${R.descriptionMax}`);
    if (!/^https:\/\//.test(r.url)) red.push(`${R.label} ${i + 1}: ${r.url} is not a public https address: the customer opens it from the SAP Store`);
  }
  if (!L.resources?.length) notes.push(`${R.label}: no resource: the customer guides (PDF at a public https address) go there`);

  const C = S.contacts;
  if (L.contacts) {
    const missing = C.required.filter((k) => L.contacts[k] !== true);
    if (missing.length) red.push(`${C.label}: no person yet for ${missing.join(', ')} (the authorized e-signer included)`);
  } else notes.push(`${C.label}: not in store.listing, not checked`);

  // the name of the product and of the listing against the SAP trademark rules
  // a name SAP allowed in writing (checks.sapNamesCleared, with who and when in the README) is a note, not red
  const cleared = new Set((d.checks?.sapNamesCleared ?? []).map((n) => n.toLowerCase()));
  const offerings = [...S.trademark.offerings, ...(d.checks?.sapOfferingNames ?? [])].filter((o) => !cleared.has(o.toLowerCase()));
  if (cleared.size) notes.push(`SAP names cleared for the product name: ${[...cleared].join(', ')}: keep SAP's written consent with the evidence`);
  const names = new Set([d.product?.name, L.solutionName].filter(Boolean));
  for (const n of names) red.push(...trademarkProblems(n, offerings, d.product?.vendor));
  return { red, notes };
}
