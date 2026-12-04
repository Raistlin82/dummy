# Handoff · Analisi Interna (run of 2026-12-04, Lead A-01, Claude Managed Agents)

## Where the playbook stands
5 of 7 steps are closed: SOURCES_CHECK, CC_PERIMETER, CR_DISCOVER, CR_ESTIMATE and CC_POTENTIAL_REVIEW.
**CC_POTENTIAL_REPORT** has its output ready, but the step is not closed. After it, IMPORT_QA_PROD is a gate for a person.

## What a person must do, and why

### 1. Register the potential: CC_POTENTIAL_REPORT
**Who:** the NOVA configurator administrator, or the owner of the analysis.

**What is ready:** `docs/program/potential.json`, written by A-07 and checked by the Lead.
- It covers 76 objects in 54 units.
- Today's level: A 15, B 2, C 54, D 4, Unknown 1.
- Reachable level after A-02's review: A 23, B 14, C 34, D 4, Unknown 1.
- Effort: 130.25–248.5 PD for the program, confidence "bassa".
- It is marked as SIMULAZIONE.
- Notes for the registration are in `docs/program/potential-notes.md`.

**What is needed:** run `node .claude/skills/nova-wolf/scripts/nova-config.mjs potential <analysis ID> --file docs/program/potential.json`. Then close the step with `node .claude/nova/install.mjs done CC_POTENTIAL_REPORT`.

**Why this run could not do it:**
- The configurator cannot be reached from this sandbox.
- This run has no analysis ID and no configurator login.
- The installed `nova-config.mjs` has no `potential` command. Pin a newer nova-wolf skill in the configurator and apply it.
- The installer does not let this step wait while the others go on ("stop with HANDOFF").

**What to check when registering:**
- If the configurator rejects them, drop the extra fields: `releaseDetail`, `simulation`, `notes` at the top level, and `effortScope`, `confidence`, `optionalA*` on each object.
- `release` is set to "S4_ONPREM-2025". Confirm that this is the configurator's release ID.

Then a person reviews and approves the customer report, in Word and PDF, before it is delivered.

### 2. IMPORT_QA_PROD (gate, phase E)
**Who:** Basis / release manager.

The analysis changed nothing in SAP, so there is no transport to import. A person decides whether to skip this gate, giving that reason.

## Tasks recorded for a person (they do not block)
**CC_PERIMETER, for Basis / the perimeter owner:**
- Confirm the perimeter: the ZNOVA* packages are in, ZNOVA_TOOLS is in, the $TMP HR code is out.
- Provide the table data this run could not read, because the session's permission check refused table reads:
  - TRNSPACE: owner, vendor and version of the 232 /XXX/ namespaces.
  - GB03.
  - The PDWS/PDTS/SWE2 workflows.
  - T77S0/HRP1000: whether HR is active.
  - TADIR proof that ZNOVA_CLEAN is empty.

**CR_ESTIMATE, for the program owner:**
- Confirm or replace the assumed wave parameters and set DAY_RATE (see `docs/program/estimate/summary.md`).
- Decide whether the Nova pilot tooling stays in scope.

## Decisions for the Clean Core refactoring program (CRW_APPROVE)
28 units (39 objects) stay at today's level until a person decides. They are listed in `docs/program/potential-review.md` §6, and §7 groups them into 9 shared decisions.

Before any retirement decision:
- Collect usage data. SCMON/SUSG are not active.
- Filter out the NOVA_USAGE_* pilot jobs, which call about 35 objects of the perimeter.


## Decision of c.ferraro@key2.it (run 8aee4590-1593-40c9-8528-5b0b13d82d0f): «procedi»
Answer to this handoff, recorded as their decision. It covers:
- **CC_POTENTIAL_REPORT:** the step closes with `docs/program/potential.json` ready but **not registered** in the configurator. Nothing changed that would allow the registration: no analysis ID, no configurator access, and still no `potential` command in the installed nova-config.mjs. Registration stays a task for a person, recorded with `install.mjs ask`. After it, a person approves the customer report.
- **IMPORT_QA_PROD:** decided as proposed above. The step is skipped because the read-only simulation created no transport. Request S4HK903412 (setup by KEY2_ADMIN) predates this development and is not its to import or release.

Item 1 is answered and item 2 is decided; the tasks remain in «Da decidere».
