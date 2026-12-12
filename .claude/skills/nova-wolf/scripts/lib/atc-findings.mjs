// The ATC findings of a Clean Core analysis in the client report (PO 4/12/2026, point 5 of the Main): only the Clean
// Core ones (the use of SAP APIs, the release of the APIs, the critical statements, the deprecated objects), never the
// readiness of a conversion nor quality and performance. Each group of findings has its designed solution, written by the
// agent in docs/program/atc-solutions.json: the pattern, the SAP quick fix, the released successor, the effort per
// finding and the SAP reference. The document counts, sums and checks; it never writes a solution itself.
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export const FINDINGS = 'docs/program/atc-findings.json'
export const SOLUTIONS = 'docs/program/atc-solutions.json'
export const REFERENCE_TYPES = ['HELP', 'NOTE', 'SIMPLIFICATION_ITEM', 'CR', 'API_HUB', 'GUIDE']

// the checks of the ABAP Cloud and Clean Core variants about the use of SAP; the others (extended program check, ORDER BY,
// SELECT *, buffer, the compatibility views of a conversion) are quality, performance or readiness
const CLEAN_CORE = /usage of (released |classic |internal )?apis?|api release|released api|critical statement|deprecat|decommission|cloudif|abap cloud|language version|clean core/i
export const isCleanCore = finding => CLEAN_CORE.test(String(finding?.check ?? ''))

const readJson = file => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null
const has = value => typeof value === 'string' ? value.trim().length > 0 : Boolean(value)
const contains = (text, part) => !has(part) || String(text ?? '').toLowerCase().includes(String(part).toLowerCase())

/** The group of a finding: the first of the solutions whose check and message (parts of the text) and SAP objects match. */
export function groupOf(finding, solutions) {
  return solutions.find(g => contains(finding.check, g.match?.check) && contains(finding.message, g.match?.message) &&
    (!Array.isArray(g.match?.sapObjects) || g.match.sapObjects.includes(finding.sapObject))) ?? null
}

/** The findings of the analysis and their groups: { present, total, outside, findings, groups, ungrouped, byObject }. */
// `rows` are the findings already read (the worklist of an adaptation), and `all` takes every finding, not only those of
// Clean Core: an adaptation groups every finding of its worklist with the solution CC_TRIAGE designs (PO 5/12/2026, D8)
export function atcOf(root, { share = 0.35, lang = 'it', rows = null, all: every = false } = {}) {
  const raw = rows ? { findings: rows } : readJson(resolve(root, FINDINGS))
  const solutions = (readJson(resolve(root, SOLUTIONS))?.groups ?? []).filter(g => g && typeof g === 'object')
  if (!raw) return { present: false, total: 0, outside: 0, findings: [], groups: [], ungrouped: [], solutions, byObject: new Map() }
  const all = (raw.findings ?? []).filter(f => f && typeof f === 'object')
  const findings = all.filter(f => every || isCleanCore(f)).map(f => ({ ...f, group: groupOf(f, solutions)?.id ?? null }))
  const days = lang === 'it' ? 'giorni persona' : 'person-days'
  const number = value => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-US', { maximumFractionDigits: 1 }).format(value)
  const range = (low, high) => `${low === high ? number(low) : `${number(low)}–${number(high)}`} ${days}`
  const tenth = x => Math.round(x * 10 + 1e-9) / 10
  const groups = solutions.map(g => {
    const list = findings.filter(f => f.group === g.id)
    const [perLow, perHigh] = Array.isArray(g.effortPd) ? g.effortPd.map(Number) : [NaN, NaN]
    const low = tenth(list.length * perLow), high = tenth(list.length * perHigh)
    const effort = Number.isFinite(low) && Number.isFinite(high) ? { low, high, display: range(low, high),
      nova: { low: tenth(low * share), high: tenth(high * share), display: range(tenth(low * share), tenth(high * share)) } } : null
    const sapObjects = [...new Set(list.map(f => f.sapObject).filter(Boolean))].sort()
    return { ...g, findings: list.length, objects: new Set(list.map(f => f.object)).size, quickfixes: list.filter(f => f.quickfix).length,
      sapObjects, effort }
  })
  const byObject = new Map()
  for (const f of findings) { const key = String(f.object ?? '').toUpperCase(); if (!byObject.has(key)) byObject.set(key, []); byObject.get(key).push(f) }
  return { present: true, variant: raw.variant ?? null, total: all.length, outside: all.length - findings.length, findings, groups,
    ungrouped: findings.filter(f => !f.group), solutions, byObject }
}

/** What is missing for a client: a Clean Core finding without a designed solution, a solution not complete. */
export function atcProblems(atc, { objectsWithFindings = 0 } = {}) {
  const problems = []
  if (!atc.present) {
    if (objectsWithFindings) problems.push(`${FINDINGS}: missing: export the ATC findings of the analysis (nova-config.mjs findings <analysis> --export ${FINDINGS})`)
    return problems
  }
  if (atc.findings.length && !atc.solutions.length) problems.push(`${SOLUTIONS}: missing: the designed solution of every group of Clean Core findings`)
  const loose = new Map()
  for (const f of atc.ungrouped) { const key = `${f.check} / ${f.message}`; loose.set(key, (loose.get(key) ?? 0) + 1) }
  for (const [key, n] of loose) problems.push(`${SOLUTIONS}: ${n} Clean Core finding(s) without a designed solution: ${key}`)
  for (const g of atc.groups) {
    const where = `${SOLUTIONS}: group ${g.id ?? '(no id)'}`
    if (!has(g.id) || !has(g.title)) problems.push(`${where}: an id and a title`)
    if (!has(g.pattern)) problems.push(`${where}: the pattern of the correction`)
    if (!has(g.successor) && !has(g.quickfix)) problems.push(`${where}: the released successor or API, or the SAP quick fix`)
    if (!g.effort) problems.push(`${where}: effortPd, the effort of one finding [from, to] in person-days`)
    const refs = Array.isArray(g.references) ? g.references : []
    if (!refs.some(r => REFERENCE_TYPES.includes(r?.type) && has(r?.ref) && has(r?.says)))
      problems.push(`${where}: at least one SAP reference with type (${REFERENCE_TYPES.join(', ')}), ref and what it says`)
    if (!g.findings) problems.push(`${where}: no Clean Core finding matches it (match.check, match.message)`)
  }
  return problems
}
