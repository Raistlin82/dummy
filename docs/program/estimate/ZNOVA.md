# ZNOVA - Discover (CR_DISCOVER)

NOVA development "Analisi Interna", simulation, read-only. A-04 Discovery Agent. Evidence read 2026-12-04; register docs/program/objects.json.

## Landscape and release
System S4H, S4CORE 109 SP01 (S/4HANA 2025 FPS01 family), SAP_BASIS 816 SP01, on-premise (systemType onprem). Landscape value for the skill: s4_on_premise. Read-only discovery 2026-12-04 by a copy of the Lead with Nova ARC-1 (user KEY2_DEV); evidence docs/program/discover-raw/landscape.md, calls.md. Target level A: ABAP Cloud is available on stack on this release (docs/program/research/CR_DISCOVER-answers.md Q4), so A is the highest reachable level. Acceptable targets on-premise (sap-clean-core-atc §6): A preferred, B permitted, C only governed exception.

Nova ARC-1 capabilities (SAPManage features): RAP/CDS, AMDP, HANA, CTS transport available; abapGit not available; gCTS/ui5repo/FLP disabled; source text search unsupported. This step wrote nothing to SAP.

## ATC variant
Z_CLEAN_CORE (customer variant in ZNOVA, description "Default ATC variant for ABAP Cloud Development"), run on all 76 objects on 2026-12-04 16:05-16:07Z, every run complete, not truncated (docs/program/discover-raw/atc.json, atc-summary.md). **Degraded evidence** (sap-clean-core-atc §3): the recommended assessment variant ABAP_CLOUD_READINESS exists on the system but was not run (only Z_CLEAN_CORE may be run in this development) and the check list of Z_CLEAN_CORE cannot be read, so coverage equivalence is not proven. The variant is mostly source checks: 0 findings on a DDIC object is not evidence of A. The message "SLIN prerequisites ... time zones TTZCU, Note 481835" (61 objects) is one system message, not about the code. No gate variant identified (which variant gates transports is not established).

## Package, transport and constraints
| Package | Parent | Description | Software component | Transport required | Layer | ABAP language version | SAPTransport check |
|---|---|---|---|---|---|---|---|
| ZNOVA | ZNOVA_STR | NOVA - Sviluppi ABAP legacy | HOME | yes | not returned | classes: standard | check modify CLAS ZCL_NOVA_LOGGER: locked in S4HK903412 (task S4HK903413, KEY2_ADMIN) |

All perimeter objects are in the open local request S4HK903412 "NOVA - Setup package" (owner KEY2_ADMIN, no target system: it cannot be transported onward); transport layer of the packages not established; package responsible person not established (docs/program/discover-raw/packages.md). A change in this package needs a new request assigned to it in the development system only (ARC-1, write scope of the wave).

## Logical units (4)
| Unit | Members | levelStart | provisional | levelReachable | Route |
|---|---|---|---|---|---|
| ZNOVA_KEYS_DDIC | ZNOVA_DOC_KEY (DOMA), ZNOVA_MATNR18 (DOMA), ZNOVA_DOC_KEY (DTEL), ZNOVA_MATNR18 (DTEL) | A | - | A | A_RETAIN |
| ZNOVA_MATKEY_DDIC | ZNOVA_S_MATKEY, ZNOVA_TT_MATKEY | A | - | A | A_RETAIN |
| ZNOVA_LOGGER | ZCL_NOVA_LOGGER, ZIF_NOVA_LOGGER, ZNOVA_RUNLOG, ZNOVA_RUN_ID (DTEL), ZNOVA_RUN_STATUS (DTEL), ZNOVA_RUN_STATUS (DOMA) | A | - | A | A_RETAIN |
| ZNOVA_SD_PRICE_LIST | ZNOVA_SD_PRICE_LIST, ZNOVA_PRCACHE | C | - | B | B_KEEP_PRIVATE |

Units by starting level (this package): A 3, B 0, C 1, D 0, Unknown 0. Objects: 13. A cross-package unit is listed in every package it touches.

## Unit detail: touchpoints, evidence, route and alternatives

### ZNOVA_KEYS_DDIC
- Members: DOMA:ZNOVA_DOC_KEY, DOMA:ZNOVA_MATNR18, DTEL:ZNOVA_DOC_KEY, DTEL:ZNOVA_MATNR18
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): No SAP dependency (domains on built-in types, data elements on own domains).
- Evidence: no SAP touchpoint in discover-raw/touchpoints.json (relations); ATC 0 findings but the variant does not check DDIC (structural evidence only, discover-raw/atc-summary.md Coverage)
- Route: **A_RETAIN**. Justification: Already A: own types, no SAP object used. Shared by ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL, ZNOVA_OB_UNUSED_RFC and ZNOVA_PRCACHE (unit ZNOVA_SD_PRICE_LIST).
- Alternatives considered: Already at level A: keep. Alternatives not needed. Optional follow-up: set ABAP language version to ABAP for Cloud Development (A-02). No retirement evidence (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_MATKEY_DDIC
- Members: TABL:ZNOVA_S_MATKEY, TTYP:ZNOVA_TT_MATKEY
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): SAP data elements LGORT_D, WERKS_D (released state not read).
- Evidence: discover-raw/followup/followup.md §2: LGORT_D, WERKS_D C1 RELEASED; ZNOVA_S_MATKEY = ZNOVA_MATNR18 + WERKS_D + LGORT_D; research/CR_DISCOVER-answers.md third lookup (released A); ATC 0 findings (DDIC not covered) Referenced by nothing in the perimeter except each other (ZNOVA_TT_MATKEY / ZNOVA_S_MATKEY): no caller found (retirement signal only; no usage data).
- Route: **A_RETAIN**. Justification: Was Unknown (old->new: Unknown -> A). The release state of the two SAP data elements is now read: released, A (live API_STATE and dataset agree). Customer types are A. Already A.
- Alternatives considered: Already at level A: keep. Alternatives not needed. Optional follow-up: set ABAP language version to ABAP for Cloud Development (A-02). No retirement evidence (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Touchpoints (SAP objects used, level): SAP data elements LGORT_D, WERKS_D (DTEL C1 RELEASED, A); own DTEL ZNOVA_MATNR18 (A).
### ZNOVA_LOGGER
- Members: CLAS:ZCL_NOVA_LOGGER, INTF:ZIF_NOVA_LOGGER, TABL:ZNOVA_RUNLOG, DTEL:ZNOVA_RUN_ID, DTEL:ZNOVA_RUN_STATUS, DOMA:ZNOVA_RUN_STATUS
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): CL_SYSTEM_UUID, CX_UUID_ERROR (released, A: research/CR_DISCOVER-answers.md); SAP data elements MANDT, TIMESTAMPL of ZNOVA_RUNLOG (state not read); MODIFY on own table ZNOVA_RUNLOG.
- Evidence: discover-raw/atc-summary.md §ZNOVA: only the system message; discover-raw/followup/followup.md §2: MANDT, TIMESTAMPL C1 RELEASED; research/CR_DISCOVER-answers.md: CL_SYSTEM_UUID/CX_UUID_ERROR released
- Route: **A_RETAIN**. Justification: Was Unknown (Unknown -> A). All touchpoints are now evidenced A. Used by Z_NOVA_SD_CHECK_ORDER (unit ZNOVA_SD_EXIT), whose dependency on it is now A.
- Alternatives considered: Already at level A: keep. Alternatives not needed. Optional follow-up: set ABAP language version to ABAP for Cloud Development (A-02). No retirement evidence (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Touchpoints (SAP objects used, level): CL_SYSTEM_UUID, CX_UUID_ERROR (released, A); DTEL MANDT, TIMESTAMPL of ZNOVA_RUNLOG (C1 RELEASED, A); MODIFY on own table ZNOVA_RUNLOG.
### ZNOVA_SD_PRICE_LIST
- Members: PROG:ZNOVA_SD_PRICE_LIST, TABL:ZNOVA_PRCACHE (some members are in another package)
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MARA read (C; successor I_PRODUCT); own cache table ZNOVA_PRCACHE (data elements KSCHA, MANDT, VKORG C1 RELEASED, A; package ZNOVA).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L37 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_PRODUCT (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2006-12-01; 2012-02-14 price cache table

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
| ZNOVA_KEYS_DDIC | A_RETAIN | A → A | none (already A) | 0–0 | high (already A) | – |
| ZNOVA_MATKEY_DDIC | A_RETAIN | A → A | none (already A) | 0–0 | high (already A) | – |
| ZNOVA_LOGGER | A_RETAIN | A → A | none (already A) | 0–0 | high (already A) | – |
| ZNOVA_SD_PRICE_LIST (cross-package: ZNOVA + ZNOVA_SD; counted in ZNOVA_SD) | B_KEEP_PRIVATE | C → B | BASE + MEMBER + SWAP: MARA->I_PRODUCT; ZNOVA_PRCACHE (package ZNOVA) moves with it; classic report stays (B) | 1.75–3 | high (one touchpoint, released successor read) | 6–12 (low) |

Package sum (units whose main object is here: 3): planned/refactoring 0–0 PD, decommissioning 0–0 PD, optional A 0–0 PD. Per route: A_RETAIN 3, ON_STACK_LEVEL_A 0, B_KEEP_PRIVATE 0, ANY_TO_RESEARCH 0, ANY_TO_REMOVED 0. Confidence: high 3, medium 0, low 0.
