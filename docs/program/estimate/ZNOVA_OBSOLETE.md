# ZNOVA_OBSOLETE - Discover (CR_DISCOVER)

NOVA development "Analisi Interna", simulation, read-only. A-04 Discovery Agent. Evidence read 2026-12-04; register docs/program/objects.json.

## Landscape and release
System S4H, S4CORE 109 SP01 (S/4HANA 2025 FPS01 family), SAP_BASIS 816 SP01, on-premise (systemType onprem). Landscape value for the skill: s4_on_premise. Read-only discovery 2026-12-04 by a copy of the Lead with Nova ARC-1 (user KEY2_DEV); evidence docs/program/discover-raw/landscape.md, calls.md. Target level A: ABAP Cloud is available on stack on this release (docs/program/research/CR_DISCOVER-answers.md Q4), so A is the highest reachable level. Acceptable targets on-premise (sap-clean-core-atc §6): A preferred, B permitted, C only governed exception.

Nova ARC-1 capabilities (SAPManage features): RAP/CDS, AMDP, HANA, CTS transport available; abapGit not available; gCTS/ui5repo/FLP disabled; source text search unsupported. This step wrote nothing to SAP.

## ATC variant
Z_CLEAN_CORE (customer variant in ZNOVA, description "Default ATC variant for ABAP Cloud Development"), run on all 76 objects on 2026-12-04 16:05-16:07Z, every run complete, not truncated (docs/program/discover-raw/atc.json, atc-summary.md). **Degraded evidence** (sap-clean-core-atc §3): the recommended assessment variant ABAP_CLOUD_READINESS exists on the system but was not run (only Z_CLEAN_CORE may be run in this development) and the check list of Z_CLEAN_CORE cannot be read, so coverage equivalence is not proven. The variant is mostly source checks: 0 findings on a DDIC object is not evidence of A. The message "SLIN prerequisites ... time zones TTZCU, Note 481835" (61 objects) is one system message, not about the code. No gate variant identified (which variant gates transports is not established).

## Package, transport and constraints
| Package | Parent | Description | Software component | Transport required | Layer | ABAP language version | SAPTransport check |
|---|---|---|---|---|---|---|---|
| ZNOVA_OBSOLETE | ZNOVA | Acme - old programs, never executed | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_OB_TEST_JSB: locked in S4HK903412 |

All perimeter objects are in the open local request S4HK903412 "NOVA - Setup package" (owner KEY2_ADMIN, no target system: it cannot be transported onward); transport layer of the packages not established; package responsible person not established (docs/program/discover-raw/packages.md). A change in this package needs a new request assigned to it in the development system only (ARC-1, write scope of the wave).

## Logical units (8)
| Unit | Members | levelStart | provisional | levelReachable | Route |
|---|---|---|---|---|---|
| ZNOVA_OB_EDI | ZNOVA_OB_EDI, ZNOVA_OBEDILOG, ZCL_NOVA_OB_EDI_MAPPER, ZIF_NOVA_OB_EDI_FORMAT, ZNOVA_OB_EDI_EXPORT | C | - | Unknown | ANY_TO_REMOVED |
| ZNOVA_OB_UNUSED_RFC | ZNOVA_OB_UNUSED_RFC | C | - | Unknown | ANY_TO_REMOVED |
| ZNOVA_OB_OLD_PRICING | ZCL_NOVA_OB_OLD_PRICING | C | - | A | ANY_TO_REMOVED |
| ZNOVA_OB_KONV_FIX_2014 | ZNOVA_OB_KONV_FIX_2014 | D | - | Unknown | ANY_TO_REMOVED |
| ZNOVA_OB_MATNR_CONVERT | ZNOVA_OB_MATNR_CONVERT | C | - | B | ANY_TO_REMOVED |
| ZNOVA_OB_MIGRATION_1999 | ZNOVA_OB_MIGRATION_1999 | C | - | B | ANY_TO_REMOVED |
| ZNOVA_OB_STATUS_REPAIR | ZNOVA_OB_STATUS_REPAIR | C | - | Unknown | ANY_TO_REMOVED |
| ZNOVA_OB_TEST_JSB | ZNOVA_OB_TEST_JSB | A | - | A | ANY_TO_REMOVED |

Units by starting level (this package): A 1, B 0, C 6, D 1, Unknown 0. Objects: 12. A cross-package unit is listed in every package it touches.

## Unit detail: touchpoints, evidence, route and alternatives

### ZNOVA_OB_EDI
- Members: FUGR:ZNOVA_OB_EDI, TABL:ZNOVA_OBEDILOG, CLAS:ZCL_NOVA_OB_EDI_MAPPER, INTF:ZIF_NOVA_OB_EDI_FORMAT, PROG:ZNOVA_OB_EDI_EXPORT
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL KONP, KONV (C; successor I_SLSPRCGCONDITIONRECORD), A004 (P2, not in dataset), GUI_DOWNLOAD (classic B); ZNOVA_OBEDILOG uses MANDT.
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE (FUGR L16/L17 P2, L14 P3; EDI_EXPORT L27 P2) Callers: none in the perimeter by mirror text search except inside the EDI chain itself and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: C. The five objects call each other (export program -> function group -> mapper/interface/log table) and form one EDI chain whose portal was switched off in 2019 per header: retirement candidate. Not evidenced by usage.
- Alternatives considered: Retirement candidate: EDI_EXPORT header: '2019-01-31 portal switched off (do not schedule)' (text only). No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: level B; standard first.
- Owner hint: header: 2006-05-02 first version; 2019-01-31 portal switched off
- Retirement signal: EDI_EXPORT header: '2019-01-31 portal switched off (do not schedule)' (text only)

### ZNOVA_OB_UNUSED_RFC
- Members: FUGR:ZNOVA_OB_UNUSED_RFC
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL MARD read (C; successor I_PRODUCTSTORAGELOCATIONBASIC); own DTEL ZNOVA_MATNR18.
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L15 P2 Z_NOVA_OB_GET_STOCK_OLD has VALUE() parameters and the comment 'Stock for the old WMS interface (RFC destination ACME_WMS_OLD)': a possible external consumer; no caller in the perimeter. Reachable Unknown: a classic remote FM has no evidenced A path.
- Route: **ANY_TO_REMOVED**. Justification: C. Weak retirement signal (naming only): external RFC callers cannot be excluded without usage data.
- Alternatives considered: Retirement candidate by name and no caller in the perimeter, with a caution: possible external consumer through RFC destination ACME_WMS_OLD (comment). No usage data: confirm with the owner. If still needed: a released service on stack (TO VERIFY), standard first. Level B/wrapper: not evidenced.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Retirement signal: name 'UNUSED_RFC', no caller in the perimeter (mirror text search); BUT remote-enabled with comment 'RFC destination ACME_WMS_OLD' = possible external consumer; package text only, no usage data

### ZNOVA_OB_OLD_PRICING
- Members: CLAS:ZCL_NOVA_OB_OLD_PRICING
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL KONV read by KNUMV/KSCHL (C; document pricing elements: I_SALESDOCITEMPRICINGELEMENT/I_SALESORDERITEMPRICINGELEMENT released A, fields TO VERIFY; I_SLSPRCGCONDITIONRECORD not shown to be like-for-like).
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L13 P2 Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage. (replaces the 'callers not read' note)
- Route: **ANY_TO_REMOVED**. Justification: C. Replaced by ZCL_NOVA_SD_PRICING per ABAP Doc: retirement candidate; callers to confirm.
- Alternatives considered: Retirement candidate: ABAP Doc: 'replaced in 2017 by ZCL_NOVA_SD_PRICING'; incoming callers not read (relations were outgoing only). No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: ON_STACK_LEVEL_A with I_SLSPRCGCONDITIONRECORD; standard first.
- Owner hint: ABAP Doc: replaced 2017
- Retirement signal: ABAP Doc: 'replaced in 2017 by ZCL_NOVA_SD_PRICING'; no caller in the perimeter (mirror text search; not production usage)

### ZNOVA_OB_KONV_FIX_2014
- Members: PROG:ZNOVA_OB_KONV_FIX_2014
- Starting level: **D**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): UPDATE of KONV (ATC P1).
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L16 P1 DB UPDATE -> KONV Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: D (direct update of conditions). One-off repair: retirement candidate, not refactored.
- Alternatives considered: Retirement candidate: header: one-off repair, ticket 2014-0311 (text only). No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: level B; standard first.
- Owner hint: header: ticket 2014-0311
- Retirement signal: header: one-off repair, ticket 2014-0311 (text only)

### ZNOVA_OB_MATNR_CONVERT
- Members: PROG:ZNOVA_OB_MATNR_CONVERT
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MARA read (C; successor I_PRODUCT).
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L16 P2 Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: C. Weak signal (package text, age): conversion helper possibly one-off.
- Alternatives considered: Retirement candidate: ZNOVA_OBSOLETE description 'old programs, never executed' (packages.md): package text only, no usage data (usage.md); header 2002-03-01 marketing. No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: ON_STACK_LEVEL_A with I_PRODUCT; standard first.
- Owner hint: header: 2002-03-01 marketing
- Retirement signal: ZNOVA_OBSOLETE description 'old programs, never executed' (packages.md): package text only, no usage data (usage.md); header 2002-03-01 marketing

### ZNOVA_OB_MIGRATION_1999
- Members: PROG:ZNOVA_OB_MIGRATION_1999
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): EXEC SQL on KNA1 (Critical Statements P2); KNA1 C, successor I_CUSTOMER.
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L20 P2 Native SQL, L29 P2 Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: C. Migration program of 1999: retirement candidate.
- Alternatives considered: Retirement candidate: header: 1999-10-04 data migration from R/3 4.5B (text only). No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: ON_STACK_LEVEL_A with I_CUSTOMER; standard first.
- Owner hint: header: 1999-10-04
- Retirement signal: header: 1999-10-04 data migration from R/3 4.5B (text only)

### ZNOVA_OB_STATUS_REPAIR
- Members: PROG:ZNOVA_OB_STATUS_REPAIR
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL VBAK (C, successor), VBUK (P2, no successor).
- Evidence: discover-raw/atc-summary.md §ZNOVA_OBSOLETE L14/L15 P2 Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: C. Weak signal: support repair tool, may still be used by support.
- Alternatives considered: Retirement candidate: ZNOVA_OBSOLETE description 'old programs, never executed' (packages.md): package text only, no usage data (usage.md); header 2003-07-15 support tool. No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: level B; standard first.
- Owner hint: header: 2003-07-15 support tool
- Retirement signal: ZNOVA_OBSOLETE description 'old programs, never executed' (packages.md): package text only, no usage data (usage.md); header 2003-07-15 support tool

### ZNOVA_OB_TEST_JSB
- Members: PROG:ZNOVA_OB_TEST_JSB
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): No SAP touchpoint (WRITE of a text with sy fields).
- Evidence: source read (mirror): 3 statements; discover-raw/atc-summary.md §ZNOVA_OBSOLETE only SLIN findings Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: A (nothing to adapt) but a test program that says it must not be transported: retirement candidate, no estimate.
- Alternatives considered: Retirement candidate: header: "test program - do not transport". No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: level B; standard first.
- Owner hint: header: test program
- Retirement signal: header: "test program - do not transport"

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
| ZNOVA_OB_EDI | ANY_TO_REMOVED | C → Unknown | decommissioning: 5 objects (FUGR, CLAS, INTF, PROG, TABL ZNOVA_OBEDILOG with data): 0.5-1 + 4 x 0.25-0.5 + decision on the log data 0.5-1 | 2–4 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_UNUSED_RFC | ANY_TO_REMOVED | C → Unknown | decommissioning: 1 FUGR, remote-enabled: 0.5-1 + check of the external consumer (RFC destination ACME_WMS_OLD) 0.5-1 | 1–2 | low (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_OLD_PRICING | ANY_TO_REMOVED | C → A | decommissioning: 1 CLAS, 'replaced in 2017 by ZCL_NOVA_SD_PRICING' | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_KONV_FIX_2014 | ANY_TO_REMOVED | D → Unknown | decommissioning: 1 PROG, D (UPDATE KONV), one-off repair 2014 | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_MATNR_CONVERT | ANY_TO_REMOVED | C → B | decommissioning: 1 PROG, 2002 marketing catalogue | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_MIGRATION_1999 | ANY_TO_REMOVED | C → B | decommissioning: 1 PROG, 1999 data migration (EXEC SQL) | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_STATUS_REPAIR | ANY_TO_REMOVED | C → Unknown | decommissioning: 1 PROG, 2003 support tool | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |
| ZNOVA_OB_TEST_JSB | ANY_TO_REMOVED | A → A | decommissioning: 1 PROG, 'test program - do not transport', 3 statements | 0.25–0.5 | medium (decommissioning; retirement decision needs usage data) | – |

Package sum (units whose main object is here: 8): planned/refactoring 0–0 PD, decommissioning 5.75–11.5 PD, optional A 0–0 PD. Per route: A_RETAIN 0, ON_STACK_LEVEL_A 0, B_KEEP_PRIVATE 0, ANY_TO_RESEARCH 0, ANY_TO_REMOVED 8. Confidence: high 0, medium 7, low 1.
