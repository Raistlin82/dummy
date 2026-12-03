# Handoff — development "Test" (Nova WOLF, Claude Managed Agents)

**Status:** answered — resolved by the decision of c.ferraro@key2.it (below). The earlier run stopped before any step because the start check failed: «Ambiente non pronto (MANAGED)».

## What happened
- `node .claude/nova/install.mjs session --managed --anthropic docx,pptx,pdf --mcp sap-developers,sap-docs,nova-arc-1` exited 1.
- The start check is recorded in `.claude/nova/preflight.json` (committed with this handoff, for the configurator). Summary: 104 entries, 93 PRESENT, 5 MISSING, 6 UNVERIFIED; **blocking: cli-sap-odata**.
- No step was run, `install.mjs wait --clear` was not run, nothing was changed on the SAP system. Playbook: 1/32 steps closed, next is TOOLKIT_VERIFY.

## What is needed, from whom, and why
| Missing | Kind | Needed by | From whom | What to do |
|---|---|---|---|---|
| **cli-sap-odata** (CLI `sap-odata` 0.2.0, kts982/sap-odata-explorer) — required, blocking | SYSTEM_TOOL, environment | skill `sap-odata-cli` | Administrator of the managed environment / the person who prepares the run | Add it to the packages of the environment (`wolf managed-setup --packages <file.json>`, e.g. `cargo install sap-odata-cli`, Rust 1.88+), **or** declare the steps that need it as a person's in «Prepare the run». The connection profile (`sap-odata setup`) is set up by the developer; the password stays in the OS keychain. |

This sandbox must not download or install programs, so the tool was not installed here.

## Reported, not blocking (for information)
- MISSING, not required: security-guidance (plugin), claude-security (plugin), cli-drawio, cli-graphify, cli-piper (piper runs only in the customer's CI pipeline).
- UNVERIFIED (claude.ai account skills, not synced here): docx, file-reading, pdf, pdf-reading, pptx, xlsx.
- Not linked in this run: btp-administration, exa.

## To resume
Once cli-sap-odata is available in the environment (or its steps are declared a person's), start a new run: it re-runs the session check and continues from TOOLKIT_VERIFY.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 00549b0e-3285-42dd-94ce-36f7f315ba8c)

> Salta i passi che usano la CLI sap-odata: in questo ambiente non c'è. Leggi i servizi OData con Nova ARC-1 se serve, altrimenti segnali come da fare a mano e prosegui con gli altri passi.

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead) in the next run. Effect:
- cli-sap-odata stays MISSING in this environment; it no longer stops the run.
- The steps that use the sap-odata CLI (skill `sap-odata-cli`) are skipped: where an OData service has to be read, Nova ARC-1 reads it; otherwise the step is marked to be done by hand and the run goes on.
- TOOLKIT_VERIFY records cli-sap-odata in its report under this decision.

---

# Handoff — run after the decision (stopped at CC_USAGE_SETUP)

**Status:** stopped because the next step, **CC_USAGE_SETUP** (Raccolta dell'uso in produzione attiva), is always done by a person in Claude Code.

Closed in this run: TOOLKIT_VERIFY (recorded deviation, by the decision above), SKILLS_DISCOVERY, PROJECT_CONVENTIONS, BRANCH_AND_PR, SOURCES_CHECK. Playbook: 7/32 steps closed.

## What is needed, from whom, and why
- **From Basis (production system), with dates**, for CC_USAGE_SETUP. Removing unused code and analysing usage only make sense with at least one year of production usage data (Custom Code Migration Guide 2025, 1.2):
  - SCMON active in production with daily aggregation, and SUSG collecting its data (/SDF/SCMON on releases without SCMON, SAP Note 2679723);
  - the start date of the collection, to be written in docs/program/usage.md;
  - how the data will arrive, since production is never connected: SUSG snapshots transferred by Basis into the development system S4H (from file or via RFC), or their export in docs/program/exports/, with the date and the period covered.
  - If collection starts now, the program goes on, but CC_USAGE proposes no retirements until 12 months are covered, unless a person accepts a shorter period.
- The developer closes CC_USAGE_SETUP in Claude Code with that evidence (`node .claude/nova/install.mjs done CC_USAGE_SETUP --evidence "..."`).

## Open points found on the way (not blocking now)
- **Transport access through Nova ARC-1 returns HTTP 400** for user KEY2_DEV (SAPTransport list; authProbe transportAccess=false), although the plan expects transport writes. Basis or the ARC-1 admin must fix this before the steps that need a transport (CC_MOD_CLEANUP, CC_RETIRE_*).
- Package **ZNOVA_CLEAN** (an allowed write package) does not exist on S4H; the manifest's tools package is `$ZNOVA`, but the system has ZNOVA_TOOLS. This needs checking at CC_SYSTEM_READY / CC_PERIMETER.
- The system did not confirm the release and client (SAPRead COMPONENTS returned an empty list). CC_SYSTEM_READY should confirm them.
- For the catalog admins: register the SKILLS_DISCOVERY gap for IMPORT_QA_PROD (text in docs/steps/SKILLS_DISCOVERY.md; the configurator could not be reached). Required plan servers that no step uses: mcp-adt-sap and mcp-btp-admin (docs/steps/SOURCES_CHECK.md §5).
- sap-developers can be searched only by the Lead and its copies, while all documentation lookups go to nova-researcher, which does not have that server. Give nova-researcher the server, or accept the describe call as its test.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 6497090a-1f9d-4d2e-9fde-3b509ea63c9c)

> CC_USAGE_SETUP non possiamo farlo e va saltato

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). Effect: CC_USAGE_SETUP is skipped. There is no production usage collection (SCMON/SUSG) for this program, so the usage steps (CC_USAGE, CC_RETIRE_CANDIDATES and the retirement steps after them) have no production usage data. They must not propose retirements on usage evidence. They say so in their reports.

### Why the run stops again at CC_USAGE_SETUP
The decision is recorded above as c.ferraro@key2.it's. The run's guard refused to apply it from this sandbox: `install.mjs skip CC_USAGE_SETUP` was refused with «step CC_USAGE_SETUP is decided by a person, in Claude Code». The skip therefore has to be recorded by a person in Claude Code. The next run then continues from CC_MOD_INVENTORY:

```
node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "CC_USAGE_SETUP cannot be done (no SCMON/SUSG production usage collection): skipped by decision of c.ferraro@key2.it"
```

Needed from: c.ferraro@key2.it, or the developer of the program, in Claude Code.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 3dcd3e3a-f71b-4e62-8d7d-30af4d133a6d)

> Programma solo Clean Core: l'import in QA e produzione non riguarda questo programma, è manuale. Registra la lacuna se serve e prosegui verso i passi Clean Core.

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). Effect:
- **IMPORT_QA_PROD** does not concern this Clean Core-only program. The import into QA and production is manual, outside the program, and the step is skipped by this decision.
- The **gap** of IMPORT_QA_PROD (no skill in the ecosystem, docs/steps/SKILLS_DISCOVERY.md) is recorded as an open task for the catalog admin (`ask` on SKILLS_DISCOVERY). The configurator cannot be reached from the sandbox, so it is registered there when someone logs in.

IMPORT_QA_PROD was skipped in this run, `--by "c.ferraro@key2.it"`, with this decision as the reason.

### Still stopped at CC_USAGE_SETUP
The skip of **CC_USAGE_SETUP**, which c.ferraro@key2.it decided in the previous answer, has not been recorded yet: the playbook still names it as the next step. The run's guard allows it only from Claude Code, by a person. Needed from c.ferraro@key2.it or the program's developer, in Claude Code:

```
node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "CC_USAGE_SETUP cannot be done (no SCMON/SUSG production usage collection): skipped by decision of c.ferraro@key2.it"
```

Then commit and push `.claude/nova/progress.json`. The next run continues from CC_MOD_INVENTORY.


---

# Handoff — run of 2026-12-03 15:13 UTC (stopped before any step)

**Status:** stopped before any step. Two reasons, either of which stops the run:

1. **Start check not ready.** `node .claude/nova/install.mjs session --managed --anthropic docx,pptx,pdf --mcp sap-developers,sap-docs,nova-arc-1` exited 1: «Ambiente non pronto (MANAGED): 1 missing … cli-sap-odata». The check is in `.claude/nova/preflight.json` (committed with this handoff): 104 entries, 93 PRESENT, 5 MISSING, 6 UNVERIFIED. c.ferraro@key2.it already decided that the steps using the sap-odata CLI are skipped (decision above), but the start check of the managed environment still counts cli-sap-odata as blocking, and the run's rules stop at a failed start check.
2. **The next step is a person's.** `node .claude/nova/install.mjs wait --clear`: no step waits outside the run. `status`: 7/32 steps closed, 1 deviation; next is **CC_USAGE_SETUP** (Raccolta dell'uso in produzione attiva, gate). It is always run by a person in Claude Code. c.ferraro@key2.it decided to skip it, but the run's guard refuses `skip` for this step from the sandbox, so the skip is still not recorded.

Nothing was changed on the SAP system, no step was started, no agent was given work.

## What is needed, from whom, and why
| # | What | From whom | Why |
|---|---|---|---|
| 1 | Record the skip of CC_USAGE_SETUP in Claude Code: `node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "CC_USAGE_SETUP cannot be done (no SCMON/SUSG production usage collection): skipped by decision of c.ferraro@key2.it"`, then commit and push `.claude/nova/progress.json` and `.claude/nova/PLAYBOOK.md` on feature/test. | c.ferraro@key2.it, or the program's developer, in Claude Code | Only a person in Claude Code may close or skip CC_USAGE_SETUP; without it every run stops here. |
| 2 | Make the start check pass for cli-sap-odata: add the CLI `sap-odata` 0.2.0 to the packages of the managed environment (`wolf managed-setup --packages <file.json>`), **or** declare the steps that use the skill `sap-odata-cli` as a person's in «Prepare the run», so that the check no longer blocks. | Administrator of the managed environment / the person who prepares the run | The person's decision to skip those steps is recorded in this file, but the start check of the managed environment still reports cli-sap-odata as missing and blocking; this sandbox must not install it. |

## Reported, not blocking (for information)
- MISSING, not blocking in the managed check: security-guidance (plugin; listed as required by `session`), cli-drawio, cli-graphify, cli-piper.
- UNVERIFIED (claude.ai account skills, not synced here): docx, file-reading, pdf, pdf-reading, pptx, xlsx.
- Not linked in this run: btp-administration, exa.
- The open points of the earlier handoff stay open (Nova ARC-1 transport access HTTP 400 for KEY2_DEV; package ZNOVA_CLEAN missing on S4H; release and client not confirmed).

## To resume
After points 1 and 2, start a new run: it re-runs the session check and continues from CC_MOD_INVENTORY.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 5d7840b2-59ef-4d76-9435-d48fa662aafe)

> non devi prendere lo usage quindi non va fatto

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). Effect: production usage is not collected for this program, so **CC_USAGE_SETUP is not to be done**; it is skipped by this decision. The usage-based steps after it have no production usage data and must not propose retirements on usage evidence.

### Still stopped at CC_USAGE_SETUP (third time)
The decision is recorded above as c.ferraro@key2.it's. Applying it was refused again by the run's guard: `install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" ...` → «step CC_USAGE_SETUP is decided by a person, in Claude Code. Write docs/handoff.md and stop.» A decision given as an answer to a HANDOFF cannot close or skip this step from the managed run: the skip must be **run by a person in Claude Code**. Further answers through the HANDOFF will hit the same refusal.

Needed from c.ferraro@key2.it, or the program's developer, in Claude Code on branch feature/test:

```
node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "Production usage is not collected for this program (no SCMON/SUSG): not to be done, by decision of c.ferraro@key2.it"
git add .claude/nova/progress.json .claude/nova/PLAYBOOK.md && git commit -m "nova(CC_USAGE_SETUP): skipped by decision of c.ferraro@key2.it" && git push origin feature/test
```

Alternatively, declare CC_USAGE_SETUP no longer a person's step in «Prepare the run», so the team can record it. The start check (cli-sap-odata, point 2 of the previous section) is still to be resolved by the environment administrator. The next run then continues from CC_MOD_INVENTORY.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run cc3e54e9-d26d-4e2c-bfda-13fe04dc94f0)

> Sistema di test: SCMON/SUSG non attivi e nessun dato d'uso disponibile. Scrivi in docs/program/usage.md che la raccolta non è attiva e prosegui: l'analisi d'uso e il ritiro del codice inutile restano da fare quando Basis consegnerà i dati.

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). Done in this run:
- **docs/program/usage.md** written (the output of CC_USAGE_SETUP): collection not active, no start date, 0 months observed, delivery by Basis not defined; usage analysis and retirement wait for Basis's data. The decision is quoted there.
- `install.mjs wait CC_USAGE_SETUP --for "Basis" ...` → refused by the installer: «CC_USAGE_SETUP cannot wait while the others go on: when it needs a person, stop with HANDOFF».
- `install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" ...` → refused by the run's guard: «step CC_USAGE_SETUP is decided by a person, in Claude Code».
- `done` was not used: its check (SCMON and SUSG active in production, with a start date) has not passed, and closing it would be false evidence.

### Still stopped at CC_USAGE_SETUP (fourth time) — this cannot be resolved by an answer to a HANDOFF
The managed run is not allowed to close, skip or park this step, whatever the decision says. Only one of these unblocks the program:
1. **A person in Claude Code** (c.ferraro@key2.it or the program's developer), on feature/test, after `git pull origin feature/test`:
   ```
   node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "Test system: SCMON/SUSG not active, no usage data (docs/program/usage.md); usage analysis and retirement left until Basis delivers the data"
   git add .claude/nova && git commit -m "nova(CC_USAGE_SETUP): skipped by decision of c.ferraro@key2.it" && git push origin feature/test
   ```
2. Or, in «Prepare the run», remove CC_USAGE_SETUP from the steps that are always a person's, so the team can record the skip.

Point 2 of the section of 2026-12-03 15:13 (start check: cli-sap-odata) is still for the environment administrator. The next run then continues from CC_MOD_INVENTORY.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 45ffae1e-cc82-40ce-b5fd-ffb349a90048)

> CC_USAGE_SETUP fatto da una persona

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead).

### What the repository shows
- `git fetch` / `git pull origin feature/test`: already up to date; there is **no commit by a person** after 5fa33b0.
- `.claude/nova/progress.json`: CC_USAGE_SETUP has only `started` (2026-12-03T14:54:44Z), no `status`. `install.mjs status`: 7/32 steps closed, next is still CC_USAGE_SETUP.
- So the step may have been done by a person, but **its closing was not recorded on the branch**. Perhaps it was run in a local clone and not pushed, or only marked in the configurator, which this sandbox cannot reach.
- I tried to record it as c.ferraro@key2.it's: `install.mjs done CC_USAGE_SETUP --by "c.ferraro@key2.it" --evidence "..."`. The run's guard refused it: «step CC_USAGE_SETUP is decided by a person, in Claude Code. Write docs/handoff.md and stop.»

### What is needed (fifth stop at this step)
From c.ferraro@key2.it, or whoever did it, in Claude Code: **push the closing of CC_USAGE_SETUP to origin/feature/test**. Pull first, since the branch has moved (last commit 5fa33b0 and this handoff). For example:
```
git pull origin feature/test
node .claude/nova/install.mjs done CC_USAGE_SETUP --by "c.ferraro@key2.it" --evidence "<evidence>"   # or: skip CC_USAGE_SETUP --by ... --reason ...
git add .claude/nova && git commit -m "nova(CC_USAGE_SETUP): closed by c.ferraro@key2.it" && git push origin feature/test
```
Then check that `node .claude/nova/install.mjs status` names CC_MOD_INVENTORY as next. The run picks up from there. The start check (cli-sap-odata) is still for the environment administrator.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 61e4f290-3060-45b9-b877-b62e3bdab7d7)

> step ignorato

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). Their decision is that CC_USAGE_SETUP is skipped (ignored). The state it leaves is in docs/program/usage.md.

### Sixth stop at CC_USAGE_SETUP — the run cannot apply this decision
- `git pull origin feature/test`: already up to date (last commit ffe10e0). `progress.json`: CC_USAGE_SETUP is only `started`. `status`: 7/32, next CC_USAGE_SETUP.
- `install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "Step ignored by decision of c.ferraro@key2.it ..."` → refused by the run's guard: «step CC_USAGE_SETUP is decided by a person, in Claude Code. Write docs/handoff.md and stop.»

**An answer to a HANDOFF, whatever it says, does not move this step**: the managed run is configured to refuse `done`, `skip` and `wait` on CC_USAGE_SETUP. The decision has been given five times. What is missing is the **command run by a person**, not the decision. One of these is needed:
1. c.ferraro@key2.it (or the developer) opens the repository in **Claude Code** (not by answering the HANDOFF) and runs:
   ```
   git pull origin feature/test
   node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "Step ignored: usage collection not active on the test system (docs/program/usage.md)"
   git add .claude/nova && git commit -m "nova(CC_USAGE_SETUP): skipped by c.ferraro@key2.it" && git push origin feature/test
   ```
2. Or the person who prepares the run removes CC_USAGE_SETUP from the steps «always run by a person in Claude Code» in «Prepare the run» (and in the run's guard), so the team can record the skip.

The next run then continues from CC_MOD_INVENTORY. The start check (cli-sap-odata) is still for the environment administrator.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 814af4c1-aa60-478d-87df-262cd2e49daf)

> step salatato riparti!

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). They state that CC_USAGE_SETUP was skipped and the run should restart.

**The skip is not in the repository.** After `git pull origin feature/test` the branch was already up to date (last commit d5d9027). `progress.json` still shows CC_USAGE_SETUP as only `started`, and `status` reports 7/32 with CC_USAGE_SETUP next. The skip may have been made in the configurator, which this sandbox cannot reach, or in a local clone that was not pushed. The run cannot record it itself: the guard refuses `done`, `skip` and `wait` on this step. That has been tried five times and was not retried, since the block is deliberate.

Start check re-run in this run: EXIT=1 / Ambiente non pronto (MANAGED): 1 missing, nothing runs until it is there: cli-sap-odata (sap-odata is not installed: CLI sap-odata 0.2.0 da kts982/sap-odata-explorer: cargo install sap-odata-cli (Rust 1.88+), scoop install sap-odata o sap-odata.exe dalla release su Windows. Profili con sap-.

**Needed:**
- **c.ferraro@key2.it:** open the repository in **Claude Code**, then `git pull origin feature/test`, `node .claude/nova/install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "..."`, commit `.claude/nova` and `git push origin feature/test`. Check that `status` names CC_MOD_INVENTORY.
- **Whoever configures the run or the executor:** an answer to a HANDOFF cannot close this step. Either remove CC_USAGE_SETUP from the steps «always run by a person in Claude Code», or tell the person that it must be typed in Claude Code. Otherwise every run loops here.
- **Environment administrator:** cli-sap-odata still fails the start check. The next run stops before any step until it is available, or until its steps are declared a person's in «Prepare the run».

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 4fdbc441-3d2b-407a-be25-b78cf6cb4a06)

> riprova a ripartire il passo è opzionale!

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead). The step is optional and is to be skipped.

I retried as asked. `git pull` returned already up to date (9b8a694), and `status` still reports 7/32 with CC_USAGE_SETUP next. `install.mjs skip CC_USAGE_SETUP --by "c.ferraro@key2.it" --reason "Optional step, skipped by decision of c.ferraro@key2.it ..."` was **refused again** by the run's guard: «step CC_USAGE_SETUP is decided by a person, in Claude Code. Write docs/handoff.md and stop.» The guard refuses it even though the step is optional, because the run's configuration lists CC_USAGE_SETUP among the steps «always run by a person in Claude Code».

**What is needed is unchanged:** either c.ferraro@key2.it types the `skip` in Claude Code and pushes it (see the sections above), or whoever configures the run takes CC_USAGE_SETUP off that list. Also, cli-sap-odata, for the environment administrator.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run cab836e3-5fb1-49f5-bc3f-30005e380b68)

> riprova lo step è opzionale

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead).

**Resolved.** The branch now has the person's commit 81d60ef «Clean Core: dati d'uso facoltativi, sap-odata non necessaria» (Gabriele Rendina, 2026-12-03 17:19 +0100). It records in progress.json that CC_USAGE_SETUP, CC_USAGE, CC_RETIRE_CANDIDATES, CC_RETIRE_CONFIRM, CC_RETIRE_QUARANTINE, CC_RETIRE_USAGE, CC_RETIRE_DELETE and CC_RETIRE_RELEASED are skipped, decided by c.ferraro@key2.it («Dati d'uso facoltativi: non disponibili»). It also updates the manifest so that sap-odata is no longer needed. The run's own `skip` of CC_USAGE_SETUP was refused again, as expected, but it is no longer needed.

The start check, re-run: **«Ambiente pronto (MANAGED)»**, exit 0, 104 entries checked; preflight.json committed. Playbook: 15/32 steps closed. The run continues from **CC_MOD_INVENTORY**.


---

# Handoff — run after the decision of run cab836e3 (stopped at CC_MOD_INVENTORY)

**Status:** CC_USAGE_SETUP is resolved, skipped by the person (commit 81d60ef). The start check is ready. Playbook: 15/32 steps closed. **CC_MOD_INVENTORY was started and run, but it is left open** because its inventory could not be made.

## What was done in CC_MOD_INVENTORY
- nova-researcher answered the documentation questions: docs/research/CC_MOD_INVENTORY-research.md, read 2026-12-03.
- A copy of the Lead, acting as A-04, worked read-only through Nova ARC-1. Its result is in docs/program/modifications.md, with an empty registry in docs/program/registry/mod-inventory.json. Each point below was checked on the system:
  - ATC variants: ABAP_CLEAN_CORE_DEVELOPMENT and Z_CLEAN_CORE exist.
  - ATC with Z_CLEAN_CORE on the 7 ZNOVA* packages ran complete, with no finding from a modification check. These runs cover only Z objects, so they cannot show modifications to SAP objects.
  - ATC with ABAP_CLEAN_CORE_DEVELOPMENT processed 0 objects.
- **SMODILOG / SMODISRC could not be read.** SAPRead TABLE_QUERY was refused by the run's guard three times: twice in the step's thread, once from the Lead. The message was «table data is read only in the steps that declare it (CC_MOD_INVENTORY, …), not in a step not known». The step was started (progress.json, committed in 34ca137) and staged, but the guard did not link the calls of the step's thread to CC_MOD_INVENTORY.
- MODIFICATIONS_FOUND and SAP_NOTES_FOUND are therefore **not known**, which is not the same as zero. The step is not closed: closing it would mean volumes or an inventory without evidence.

The next step, **CC_MOD_DECISION**, is always run by a person in Claude Code, so the run would stop there in any case.

## What is needed, from whom, and why
| # | What | From whom | Why |
|---|---|---|---|
| 1 | The data the step asks from a person, in SAP GUI on S4H, saved with the date in docs/program/exports/: the **SE95 export** of all modified SAP objects (type, name, package, with or without Modification Assistant, DDIC, last change, user, request); the **SPDD and SPAU entries still open**, with their objects; the **SNOTE notes** with their status (obsolete, to adjust, DDIC objects created by hand, Note 2513585); optionally an **SE16 extract of SMODILOG** with INACTIVE = space. | Developer or Basis of S4H | Without them, or without SMODILOG, the inventory has no source and the volumes are unknown. |
| 2 | Confirm in SCI/ADT whether the ATC variant **Z_CLEAN_CORE** contains «Search for customer modifications» and its parameter «Only Business Modifications» (Note 3679781). Also say why ABAP_CLEAN_CORE_DEVELOPMENT processes 0 objects through ADT. | Developer / ATC administrator | So that modifications can be counted, and business modifications counted apart. |
| 3 | Make the run's guard recognise the calls of a step thread (brief «Step CC_MOD_INVENTORY: …») as that step. Otherwise SMODILOG can never be read in an unattended run. | Whoever configures the run / the executor | The step declares the table reads, but the guard refused them as «not in a step not known». |
| 4 | Then, in Claude Code: complete CC_MOD_INVENTORY from the exports, or let the next run do it, and decide CC_MOD_DECISION (a person's step). | c.ferraro@key2.it / the program's developer | CC_MOD_DECISION is always a person's. |

Still open from before: Nova ARC-1 transport access returns HTTP 400 for KEY2_DEV; package ZNOVA_CLEAN does not exist on S4H.
