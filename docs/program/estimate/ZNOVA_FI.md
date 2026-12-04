# ZNOVA_FI - Discover (CR_DISCOVER)

NOVA development "Analisi Interna", simulation, read-only. A-04 Discovery Agent. Evidence read 2026-12-04; register docs/program/objects.json.

## Landscape and release
System S4H, S4CORE 109 SP01 (S/4HANA 2025 FPS01 family), SAP_BASIS 816 SP01, on-premise (systemType onprem). Landscape value for the skill: s4_on_premise. Read-only discovery 2026-12-04 by a copy of the Lead with Nova ARC-1 (user KEY2_DEV); evidence docs/program/discover-raw/landscape.md, calls.md. Target level A: ABAP Cloud is available on stack on this release (docs/program/research/CR_DISCOVER-answers.md Q4), so A is the highest reachable level. Acceptable targets on-premise (sap-clean-core-atc §6): A preferred, B permitted, C only governed exception.

Nova ARC-1 capabilities (SAPManage features): RAP/CDS, AMDP, HANA, CTS transport available; abapGit not available; gCTS/ui5repo/FLP disabled; source text search unsupported. This step wrote nothing to SAP.

## ATC variant
Z_CLEAN_CORE (customer variant in ZNOVA, description "Default ATC variant for ABAP Cloud Development"), run on all 76 objects on 2026-12-04 16:05-16:07Z, every run complete, not truncated (docs/program/discover-raw/atc.json, atc-summary.md). **Degraded evidence** (sap-clean-core-atc §3): the recommended assessment variant ABAP_CLOUD_READINESS exists on the system but was not run (only Z_CLEAN_CORE may be run in this development) and the check list of Z_CLEAN_CORE cannot be read, so coverage equivalence is not proven. The variant is mostly source checks: 0 findings on a DDIC object is not evidence of A. The message "SLIN prerequisites ... time zones TTZCU, Note 481835" (61 objects) is one system message, not about the code. No gate variant identified (which variant gates transports is not established).

## Package, transport and constraints
| Package | Parent | Description | Software component | Transport required | Layer | ABAP language version | SAPTransport check |
|---|---|---|---|---|---|---|---|
| ZNOVA_FI | ZNOVA | Acme - finance | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_FI_DOC_REPORT: locked in S4HK903412 |

All perimeter objects are in the open local request S4HK903412 "NOVA - Setup package" (owner KEY2_ADMIN, no target system: it cannot be transported onward); transport layer of the packages not established; package responsible person not established (docs/program/discover-raw/packages.md). A change in this package needs a new request assigned to it in the development system only (ARC-1, write scope of the wave).

## Logical units (11)
| Unit | Members | levelStart | provisional | levelReachable | Route |
|---|---|---|---|---|---|
| ZNOVA_FI_POSTING | ZNOVA_FI_POSTING, ZNOVA_TT_ACCCR, ZNOVA_TT_ACCGL | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_CREDIT_EXPOSURE | ZCL_NOVA_FI_CREDIT_EXPOSURE | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_CUSTOMER_ITEMS | ZCL_NOVA_FI_CUSTOMER_ITEMS, ZIF_NOVA_FI_ITEMS | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_GL_ACCOUNTS | ZCL_NOVA_FI_GL_ACCOUNTS | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_FI_JOURNAL_READER | ZCL_NOVA_FI_JOURNAL_READER | A | - | A | A_RETAIN |
| ZNOVA_FI_DOC_REPORT | ZNOVA_FI_DOC_REPORT | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_FI_DUNNING_NOTES | ZNOVA_FI_DUNNING_NOTES | D | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_OPEN_ITEMS | ZNOVA_FI_OPEN_ITEMS | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_PAYMENT_LIST | ZNOVA_FI_PAYMENT_LIST | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_FI_VENDOR_AGING | ZNOVA_FI_VENDOR_AGING | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_FI_YEAR_END_CLOSE | ZNOVA_FI_YEAR_END_CLOSE | C | - | B | B_KEEP_PRIVATE |

Units by starting level (this package): A 1, B 0, C 9, D 1, Unknown 0. Objects: 14. A cross-package unit is listed in every package it touches.

## Unit detail: touchpoints, evidence, route and alternatives

### ZNOVA_FI_POSTING
- Members: FUGR:ZNOVA_FI_POSTING, TTYP:ZNOVA_TT_ACCCR, TTYP:ZNOVA_TT_ACCGL
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): BAPI_ACC_DOCUMENT_CHECK / _POST (release state notToBeReleased = C; ATC says classic API, conflict decided by the rule), BAPI_TRANSACTION_COMMIT (released A); TTYP rows BAPIACCR09 / BAPIACGL09 (SAP structures, live API_STATE NOT_RELEASED, no successor; DDIC types are not ATC-classified and not in the dataset, so they are recorded but are not what sets the level).
- Evidence: discover-raw/touchpoints.json apiState BAPI_ACC_DOCUMENT_* C1 NOT_TO_BE_RELEASED; research/CR_DISCOVER-answers.md third lookup (notToBeReleased C); discover-raw/followup/followup.md §2 (BAPIACCR09/GL09 NOT_RELEASED); discover-raw/atc-summary.md §ZNOVA_FI L22/L32 P3 classic API (conflicting) Level C comes from the FUNC release state alone (DDIC type rule: see Method).
- Route: **ANY_TO_RESEARCH**. Justification: Was Unknown (provisional B) (Unknown -> C). The two posting BAPIs are C by release state (rule in this file). The parameter structures are not released and have no successor. No released successor of the posting BAPIs in the sources read, so A is not shown. Route stays with a person.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released posting API replacing BAPI_ACC_DOCUMENT_POST/CHECK and structures BAPIACCR09/BAPIACGL09 (none evidenced); cause of the ATC 'classic API' message. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Touchpoints (SAP objects used, level): BAPI_ACC_DOCUMENT_CHECK / _POST (release state notToBeReleased = C; ATC says classic API, conflict decided below), BAPI_TRANSACTION_COMMIT (released A); TTYP rows BAPIACCR09 / BAPIACGL09 (structures C0/C1 NOT_RELEASED, no successor).
- Missing evidence: released posting API replacing BAPI_ACC_DOCUMENT_POST/CHECK and structures BAPIACCR09/BAPIACGL09 (none evidenced); cause of the ATC 'classic API' message

### ZNOVA_FI_CREDIT_EXPOSURE
- Members: CLAS:ZCL_NOVA_FI_CREDIT_EXPOSURE
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL KNKK read (ATC P2 'not recommended', no successor; not in the repository dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI: L17 P2 DB read not recommended -> KNKK
- Route: **ANY_TO_RESEARCH**. Justification: C on the ATC P2 message. No released successor evidenced for KNKK, so the matrix row is incomplete and A is not shown.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of KNKK (credit data). Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Missing evidence: released successor of KNKK (credit data)

### ZNOVA_FI_CUSTOMER_ITEMS
- Members: CLAS:ZCL_NOVA_FI_CUSTOMER_ITEMS, INTF:ZIF_NOVA_FI_ITEMS
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): VIEW BSID, BSAD (ATC P2 'Usage of internal API'; DDLS BSID_DDL/BSAD_DDL not released per API_STATE).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI: L12/L20 P2 internal API -> BSID, BSAD; discover-raw/touchpoints.json apiState VIEW BSID C3 NOT_RELEASED
- Route: **ANY_TO_RESEARCH**. Justification: C on internal-API usage; class implements ZIF_NOVA_FI_ITEMS, so they change together. Released successor of the open/cleared item views not evidenced (SLIN suggests BSID_VIEW, which is not a release statement).
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of BSID/BSAD. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Missing evidence: released successor of BSID/BSAD

### ZNOVA_FI_GL_ACCOUNTS
- Members: CLAS:ZCL_NOVA_FI_GL_ACCOUNTS
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL SKAT, SKB1 read (C; successors I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE released A).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L27/L19 P2 (successor available); research/CR_DISCOVER-answers.md 2nd lookup Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: Two table reads with released CDS successors and no other touchpoint: replace by the views, ABAP Cloud on stack, A reachable.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_FI_JOURNAL_READER
- Members: CLAS:ZCL_NOVA_FI_JOURNAL_READER
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): CDS view I_JOURNALENTRY (released A).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI: only the system message (SLIN prereq); research/CR_DISCOVER-answers.md: I_JOURNALENTRY released; source ABAP Doc 'from the released view'
- Route: **A_RETAIN**. Justification: Already A (degraded evidence: Z_CLEAN_CORE, not ABAP_CLOUD_READINESS). ABAP language version is 'standard', not 'ABAP for Cloud Development' (packages.md): a cheap follow-up for A-02, not a level change.
- Alternatives considered: Already at level A: keep. Alternatives not needed. Optional follow-up: set ABAP language version to ABAP for Cloud Development (A-02). No retirement evidence (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_FI_DOC_REPORT
- Members: PROG:ZNOVA_FI_DOC_REPORT
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL BKPF, BSEG read (C; successors I_JOURNALENTRY, I_OPERATIONALACCTGDOCITEM released A); SELECT * x2.
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L19/L28 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_JOURNALENTRY, I_OPERATIONALACCTGDOCITEM (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2007-03-19 first version

### ZNOVA_FI_DUNNING_NOTES
- Members: PROG:ZNOVA_FI_DUNNING_NOTES
- Starting level: **D**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): UPDATE of BKPF (ATC P1 'Updating DDIC database tables is not allowed'); VIEW BSID (internal API P2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L30 P1 DB UPDATE -> BKPF; L20 P2 -> BSID. D mapping from P1 error: community-14437956 (secondary source, research/CR_DISCOVER-answers.md Q2)
- Route: **ANY_TO_RESEARCH**. Justification: D: direct update of an SAP table. No released write API evidenced for the dunning fields, so no automatic route; needs a functional decision (standard dunning, or a released API).
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released API/standard for writing dunning data; successor of BSID. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2011-10-03 collections team
- Missing evidence: released API/standard for writing dunning data; successor of BSID

### ZNOVA_FI_OPEN_ITEMS
- Members: PROG:ZNOVA_FI_OPEN_ITEMS
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): VIEW BSIS (internal API P2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L15 P2 internal API -> BSIS
- Route: **ANY_TO_RESEARCH**. Justification: C on internal API. Released successor of BSIS not evidenced. Part of the closing checklist (step 14): owner involvement.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of BSIS. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2009-01-26 closing checklist, step 14
- Missing evidence: released successor of BSIS

### ZNOVA_FI_PAYMENT_LIST
- Members: PROG:ZNOVA_FI_PAYMENT_LIST
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): EXEC SQL x3 on BKPF (Critical Statements P2; statement itself has no level in the sources read); BKPF C, successor I_JOURNALENTRY.
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L18/28/43 P2 Native SQL Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_JOURNALENTRY (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Native SQL (EXEC SQL x3) must also be rewritten in Open SQL. Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2013-06-17 native SQL for speed (DBA request)

### ZNOVA_FI_VENDOR_AGING
- Members: PROG:ZNOVA_FI_VENDOR_AGING
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): VIEW BSIK, BSAK (internal API P2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L23/L44 P2 internal API -> BSIK, BSAK
- Route: **ANY_TO_RESEARCH**. Justification: C on internal API; released successor of the vendor item views not evidenced.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of BSIK/BSAK. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2012-09-10 treasury
- Missing evidence: released successor of BSIK/BSAK

### ZNOVA_FI_YEAR_END_CLOSE
- Members: PROG:ZNOVA_FI_YEAR_END_CLOSE
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL BKPF read (C; successor I_JOURNALENTRY).
- Evidence: discover-raw/atc-summary.md §ZNOVA_FI L18 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_JOURNALENTRY (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2004-12-20 accounting team, run on December 31

## Touchpoints (summary)
Per unit above; raw data docs/program/discover-raw/touchpoints.json (SAP relation explorer + mirror scan + ATC line mapping + API_STATE), Clean Core level of the SAP objects from docs/program/research/CR_DISCOVER-answers.md (2nd lookup, SAP API Release State repository, system_type private_cloud; on_premise difference TO VERIFY). Not in the dataset (Unknown by the repository, level taken from the ATC message): A004, DD02L, KNKK, MAKT, MBEW, NAST, TFDIR, VBUK, VBUP, BSID/BSAD/BSIK/BSAK/BSIS views, LIST_FREE_MEMORY, MM02. Non-source touchpoints (Key User artifacts, forms, UI adaptations, integration configuration): none discovered (no TRAN/ENHO extends the perimeter programs); not readable: GB03, SWFDEVTYPLINK (perimeter.md).

## Owners
Repository author of every source object: KEY2_ADMIN (loader), 2026-11-20, transport S4HK903412/S4HK903413 (the system records only who loaded the code). Package responsible and business owners: not established; header-comment hints (date, team) are listed per unit and are mirror text, not system data (docs/program/discover-raw/packages.md).

## Missing evidence (package level)
- Usage data (SCMON/SUSG inactive): no "unused" claim is evidenced.
- ATC variant coverage (ABAP_CLOUD_READINESS not run; Z_CLEAN_CORE check list not readable).
- DECISION_MATRIX rows / sap-erp-clean-core-refactor WORKFLOW not available: routes are A-04's reading.
- Unit-specific gaps are in the unit detail.

## Method and rules applied
- Starting level per logical unit (sap-clean-core-atc): worst known level among the evidenced touchpoints (A<B<C<D). ATC "Usage of APIs" mapping (CR_DISCOVER-answers.md Q2/Q5): released = no message = A; classic API = P3 info = B; internal/unclassified/DDIC read "not recommended" = P2 = C; update of an SAP DDIC table = P1 error = D (the D mapping rests on SAP Community posts 14437956/14186130, secondary sources; SAP Note 3578329 and the white paper were not readable).
- Unknown = missing evidence, never D, and is used only where no C/D is already evidenced (Lead's default aggregation rule). `provisionalWorstKnownLevel` is kept in the evidence text.
- Critical statements (EXEC SQL, CALL TRANSACTION, SUBMIT) have no level in the sources read: they do not give a level alone (Unknown) and do not lower a unit that is already C/D.
- SAP data elements/structures used by DDIC objects are not covered by the variant: their release state was read in the follow-up (docs/program/discover-raw/followup/followup.md §2: LGORT_D, WERKS_D, MANDT, TIMESTAMPL, KSCHA, VKORG, KPOSN, KWERT, WAERK = DTEL C1 RELEASED, A; BAPIACCR09/BAPIACGL09 = NOT_RELEASED, no successor). For source objects the Usage-of-APIs check covers type usage.
- Reachable level: the worst level left after the work the route names. Rule for ALL reports (one rule): a classic executable report/dynpro/ALV (selection screen, WRITE, CALL SCREEN, CL_SALV_*) stays a classic report after a table->view swap, so its reachable level is **B** (community 14069752, secondary: an SE38 report on released/classic APIs is B; ABAP-language-version statement list REPORT/PARAMETERS/WRITE/CALL SCREEN TO VERIFY). **A for a report needs a rewrite** (class + RAP/Fiori elements UI, or an application job via CL_APJ_RT_API; not verified in detail): a different, larger effort, to be priced separately in CR_ESTIMATE. Classes and function-module-free logic reach A by the swap alone. "Unknown" = no path to A evidenced.
- Successor views were read: released A (Fourth lookup Q2: I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE, I_PURCHASEORDERAPI01, I_PRODUCTSTORAGELOCATIONBASIC, I_MATERIALDOCUMENTHEADER_2/_ITEM_2, I_CUSTOMER, I_SDDOCUMENTMULTILEVELPROCFLOW, I_BILLINGDOCUMENTBASIC, I_CUSTABAPOBJDIRECTORYENTRY). Document pricing conditions (KONV by KNUMV/KPOSN): pricing element views I_SALESDOCITEMPRICINGELEMENT / I_SALESORDERITEMPRICINGELEMENT / I_BILLINGDOCITEMPRCGELMNTBASIC (released A, fields TO VERIFY), not I_SLSPRCGCONDITIONRECORD (condition master records, unverified for documents).
- SAP DDIC structures/types (BAPI structures BAPISDH1, BAPISDHD1, BAPIACCR09, ..., RLGRAP, TLINE): not ATC-classified and mostly not in the dataset; absence is not 'not released'. One rule for all BAPI units (FI_POSTING, SD_ORDER_API, SD_ORDER_UPLOAD, MM_PO_UPLOAD): the type touchpoints are recorded but do not set the level; the level comes from the FUNC/class/table records; units whose level rests on a classic API with unread types are marked provisional. BAPIACCR09/BAPIACGL09 live API_STATE NOT_RELEASED is recorded.
- BTP: no object is evidenced to need an extension on SAP BTP; where an exposure path is open (ZNOVA_SD_RFC for the e-shop consumer: custom RAP/OData service on stack TO VERIFY or side-by-side on SAP BTP, not verified) it is stated in the unit. A for reports is on stack (RAP/Fiori elements) per the rule above, not verified.
- Callers: a mirror text search finds no caller in the perimeter for ZNOVA_OB_* (except the EDI chain itself), ZNOVA_MM_MVT_TEXT_FIX, Z_NOVA_SD_CHECK_ORDER, ZNOVA_TT_MATKEY/ZNOVA_S_MATKEY, ZCL_NOVA_SD_ORDER_API->SET_CUSTOMER_REFERENCE; ~35 perimeter objects are named by the pilot driver ZCL_NOVA_USAGE_DRIVER plan table (L83-188), a dynamic caller. Neither is production usage (no usage data).
- Conflict rule (sap-clean-core-atc §4, §Protocol 'ATC complements API release evidence'): the level of a touchpoint comes from release state, i.e. live SAPRead API_STATE on S4H together with the official SAP release-state dataset; the ATC message complements it and does not override it. For BAPI_ACC_DOCUMENT_CHECK, BAPI_ACC_DOCUMENT_POST, BAPI_SALESORDER_CREATEFROMDAT2, JOB_OPEN, JOB_CLOSE the live API_STATE (C1 NOT_TO_BE_RELEASED, discover-raw/touchpoints.json) and the dataset (research/CR_DISCOVER-answers.md third lookup: one record each, notToBeReleased, level C, on_premise = private_cloud) agree, so they are level C; the ATC 'classic API' P3 message is recorded as an unexplained conflict (cause TO VERIFY), not used to lower the level. Contradiction between the two release sources would have meant Unknown; there is none.
  Consequences: ZNOVA_FI_POSTING Unknown->C, ZNOVA_USAGE_TOOLING Unknown->C, ZNOVA_SD_ORDER_UPLOAD B->C; no other unit uses these five FUNCs.
- **Route**: DECISION_MATRIX rows not available (WORKFLOW not fetched): routes are A-04's reading of the evidence, missing evidence for the route, not for the level. Rule: ON_STACK_LEVEL_A when classes/logic reach A by replacing touchpoints with evidenced released successors; B_KEEP_PRIVATE when a classic API or classic report technology caps the unit at B (A only by a rewrite or a path to verify); A_RETAIN when already A; ANY_TO_REMOVED for retirement candidates (textual signal, no usage data: docs/program/usage.md); ANY_TO_RESEARCH when evidence is missing or the choice is a person's (single case).
- Clones: no clone candidate in the perimeter (discover-raw/clones.md); no cloneOf/cloneSimilarity set. Limit: only names/headers/structure were checked.
- Effort is not estimated here (CR_ESTIMATE).

## Registration
docs/program/objects.json is updated in place (unit, status, levelStart, levelReachable, route, alternatives, evidence). The registration in the configurator (nova-config.mjs objects <program ID> --file docs/program/objects.json) is **pending**: there is no program ID and the configurator is not reachable here; not attempted.

## Estimate (CR_ESTIMATE)

A-13, simulation, by hand (method, rates and wave parameters: docs/program/estimate/summary.md §2–3, model estimate-model.json). Effort in person-days (PD), baseline route to the reachable level; optional A = report rewrite, not in totals.

| Unit | Route | Start → reachable | Drivers | Effort PD | Confidence (reason) | Optional A PD |
|---|---|---|---|---|---|---|
| ZNOVA_FI_JOURNAL_READER | A_RETAIN | A → A | none (already A) | 0–0 | high (already A) | – |
| ZNOVA_FI_GL_ACCOUNTS | ON_STACK_LEVEL_A | C → A | BASE + 2xSWAP: SKB1->I_GLACCOUNTINCOMPANYCODE, SKAT->I_GLACCOUNTTEXT (released A, read); 27 code lines | 2–3.5 | medium (successors released A read; field mapping (XOPVW, TXT50) not read) | – |
| ZNOVA_FI_DOC_REPORT | B_KEEP_PRIVATE | C → B | BASE + 2xSWAP: BKPF, BSEG (SELECT *) -> I_JOURNALENTRY, I_OPERATIONALACCTGDOCITEM, explicit field lists | 2–3.5 | medium (field mapping not read) | 5–8 (low) |
| ZNOVA_FI_PAYMENT_LIST | B_KEEP_PRIVATE | C → B | BASE + SWAP + NATIVE: EXEC SQL cursor on BKPF -> ABAP SQL GROUP BY on I_JOURNALENTRY | 2–3.5 | medium (native SQL rewrite, field mapping not read) | 5–8 (low) |
| ZNOVA_FI_YEAR_END_CLOSE | B_KEEP_PRIVATE | C → B | BASE + SWAP + TBV: BKPF parked documents (BSTAT='V') -> I_JOURNALENTRY | 2–4 | low (coverage of parked documents by I_JOURNALENTRY not verified) | 4–7 (low) |
| ZNOVA_FI_POSTING | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + EML + 2xMEMBER: BAPI_ACC_DOCUMENT_POST/CHECK (C), BAPIACCR09/GL09 NOT_RELEASED, no successor evidenced; range = a released posting BO found and used by EML, TTYPs re-typed | 4.5–8.5 | low (no successor evidenced: if none exists the unit stays C (governed exception) and only the research part applies) | – |
| ZNOVA_FI_CREDIT_EXPOSURE | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + SWAP + TBV: KNKK (classic credit data), successor not evidenced | 3–6 | low (no successor read; data model change possible) | – |
| ZNOVA_FI_CUSTOMER_ITEMS | ANY_TO_RESEARCH | C → Unknown | SPIKE_C + BASE + MEMBER + 2xSWAP: BSID/BSAD -> I_OPERATIONALACCTGDOCITEM (released A, read) with clearing status; class reaches A if confirmed | 2.75–5 | medium (candidate read; open/cleared semantics TO VERIFY) | – |
| ZNOVA_FI_DUNNING_NOTES | ANY_TO_RESEARCH | D → Unknown | SPIKE_N + BASE + SWAP + DRED: D: UPDATE BKPF-XBLNR -> released API or standard (none evidenced) + BSID swap | 5.5–12.5 | low (D write-back, no released write path evidenced) | 4–7 (low) |
| ZNOVA_FI_OPEN_ITEMS | ANY_TO_RESEARCH | C → Unknown | SPIKE_C + BASE + SWAP: BSIS -> I_OPERATIONALACCTGDOCITEM candidate; report reaches B | 2–3.5 | medium (candidate read; GL open-item semantics TO VERIFY) | 4–7 (low) |
| ZNOVA_FI_VENDOR_AGING | ANY_TO_RESEARCH | C → Unknown | SPIKE_C + BASE + 2xSWAP: BSIK/BSAK -> I_OPERATIONALACCTGDOCITEM candidate; report reaches B | 2.5–4.5 | medium (candidate read; vendor open/cleared semantics TO VERIFY) | 5–8 (low) |

Package sum (units whose main object is here: 11): planned/refactoring 28.25–54.5 PD, decommissioning 0–0 PD, optional A 27–45 PD. Per route: A_RETAIN 1, ON_STACK_LEVEL_A 1, B_KEEP_PRIVATE 3, ANY_TO_RESEARCH 6, ANY_TO_REMOVED 0. Confidence: high 1, medium 6, low 4.
