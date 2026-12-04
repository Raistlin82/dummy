# ZNOVA_MM - Discover (CR_DISCOVER)

NOVA development "Analisi Interna", simulation, read-only. A-04 Discovery Agent. Evidence read 2026-12-04; register docs/program/objects.json.

## Landscape and release
System S4H, S4CORE 109 SP01 (S/4HANA 2025 FPS01 family), SAP_BASIS 816 SP01, on-premise (systemType onprem). Landscape value for the skill: s4_on_premise. Read-only discovery 2026-12-04 by a copy of the Lead with Nova ARC-1 (user KEY2_DEV); evidence docs/program/discover-raw/landscape.md, calls.md. Target level A: ABAP Cloud is available on stack on this release (docs/program/research/CR_DISCOVER-answers.md Q4), so A is the highest reachable level. Acceptable targets on-premise (sap-clean-core-atc §6): A preferred, B permitted, C only governed exception.

Nova ARC-1 capabilities (SAPManage features): RAP/CDS, AMDP, HANA, CTS transport available; abapGit not available; gCTS/ui5repo/FLP disabled; source text search unsupported. This step wrote nothing to SAP.

## ATC variant
Z_CLEAN_CORE (customer variant in ZNOVA, description "Default ATC variant for ABAP Cloud Development"), run on all 76 objects on 2026-12-04 16:05-16:07Z, every run complete, not truncated (docs/program/discover-raw/atc.json, atc-summary.md). **Degraded evidence** (sap-clean-core-atc §3): the recommended assessment variant ABAP_CLOUD_READINESS exists on the system but was not run (only Z_CLEAN_CORE may be run in this development) and the check list of Z_CLEAN_CORE cannot be read, so coverage equivalence is not proven. The variant is mostly source checks: 0 findings on a DDIC object is not evidence of A. The message "SLIN prerequisites ... time zones TTZCU, Note 481835" (61 objects) is one system message, not about the code. No gate variant identified (which variant gates transports is not established).

## Package, transport and constraints
| Package | Parent | Description | Software component | Transport required | Layer | ABAP language version | SAPTransport check |
|---|---|---|---|---|---|---|---|
| ZNOVA_MM | ZNOVA | Acme - materials management | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_MM_PO_UPLOAD: locked in S4HK903412 |

All perimeter objects are in the open local request S4HK903412 "NOVA - Setup package" (owner KEY2_ADMIN, no target system: it cannot be transported onward); transport layer of the packages not established; package responsible person not established (docs/program/discover-raw/packages.md). A change in this package needs a new request assigned to it in the development system only (ARC-1, write scope of the wave).

## Logical units (11)
| Unit | Members | levelStart | provisional | levelReachable | Route |
|---|---|---|---|---|---|
| ZNOVA_MM_UTIL | ZNOVA_MM_UTIL | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_MM_MATERIAL | ZCL_NOVA_MM_MATERIAL | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_MM_PURCHASING | ZCL_NOVA_MM_PURCHASING | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_MM_STOCK | ZCL_NOVA_MM_STOCK, ZIF_NOVA_MM_STOCK | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_MM_VALUATION | ZCL_NOVA_MM_VALUATION | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_MM_GOODS_MVT_LIST | ZNOVA_MM_GOODS_MVT_LIST | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_MM_INVENTORY_LIST | ZNOVA_MM_INVENTORY_LIST | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_MM_MASS_CHANGE | ZNOVA_MM_MASS_CHANGE | Unknown | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_MM_MATERIAL_LABELS | ZNOVA_MM_MATERIAL_LABELS | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_MM_MVT_TEXT_FIX | ZNOVA_MM_MVT_TEXT_FIX | D | - | Unknown | ANY_TO_REMOVED |
| ZNOVA_MM_PO_UPLOAD | ZNOVA_MM_PO_UPLOAD | B | - | B | B_KEEP_PRIVATE |

Units by starting level (this package): A 0, B 1, C 8, D 1, Unknown 1. Objects: 12. A cross-package unit is listed in every package it touches.

## Unit detail: touchpoints, evidence, route and alternatives

### ZNOVA_MM_UTIL
- Members: FUGR:ZNOVA_MM_UTIL
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MARA, MARD (C; successors I_PRODUCT*, I_PRODUCTSTORAGELOCATIONBASIC); CONVERSION_EXIT_MATN1_INPUT (classic API B, no successor evidenced); own DTEL ZNOVA_MATNR18.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L15 P3 classic API, L27/L14 P2; research/CR_DISCOVER-answers.md 2nd lookup Calls from the pilot driver only (Z_NOVA_MM_MATNR_INPUT, Z_NOVA_MM_PLANT_STOCK): no other caller in the perimeter (mirror search, not production usage).
- Route: **B_KEEP_PRIVATE**. Justification: C through the tables; after replacing them with the released views the classic conversion exit remains (B): reachable B on evidence, A would need a released replacement of the conversion exit.
- Alternatives considered: Level A not shown: CONVERSION_EXIT_MATN1_INPUT (classic API) has no released successor in the sources read. Wrapper (WRAPPER_CLASSIC): isolate the classic call to reach A for the rest, not first, adds a layer for no evidenced gain. Side-by-side BTP: not first, no cross-system need. Standard first/Key User: not evidenced. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_MM_MATERIAL
- Members: CLAS:ZCL_NOVA_MM_MATERIAL
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL MARA read (C; successor I_PRODUCT); own DTEL ZNOVA_DOC_KEY, ZNOVA_MATNR18.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L36 P2 (successor available) Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: One table read with a released successor.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_PRODUCT) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_MM_PURCHASING
- Members: CLAS:ZCL_NOVA_MM_PURCHASING
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL EKKO read (C; successor I_PURCHASEORDERAPI01); FOR ALL ENTRIES hint.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L23 P2 (successor available) Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: One table read with a released successor.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_PURCHASEORDERAPI01) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_MM_STOCK
- Members: CLAS:ZCL_NOVA_MM_STOCK, INTF:ZIF_NOVA_MM_STOCK
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): EXEC SQL on MARD (Critical Statements P2); MARD C, successor I_PRODUCTSTORAGELOCATIONBASIC.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L14 P2 Native SQL Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: Native SQL on MARD: rewrite in Open SQL on the released view. Class and its interface change together.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_PRODUCTSTORAGELOCATIONBASIC) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_MM_VALUATION
- Members: CLAS:ZCL_NOVA_MM_VALUATION
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL MBEW read (ATC P2 'not recommended', no successor; not in the repository dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L23 P2 -> MBEW
- Route: **ANY_TO_RESEARCH**. Justification: C on the ATC message; successor of MBEW (valuation) not evidenced.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of MBEW. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Missing evidence: released successor of MBEW

### ZNOVA_MM_GOODS_MVT_LIST
- Members: PROG:ZNOVA_MM_GOODS_MVT_LIST
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MKPF, MSEG read (C; successors I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L19/L20 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2 (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2009-08-21 first version (warehouse audit)

### ZNOVA_MM_INVENTORY_LIST
- Members: PROG:ZNOVA_MM_INVENTORY_LIST
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MARA read (C; successor I_PRODUCT); ATC P1 WHERE analysis on large table MARA (performance, not a level).
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L20 P2 (successor available); L20 P1 is a performance finding Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_PRODUCT (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2010-11-15 first version

### ZNOVA_MM_MASS_CHANGE
- Members: PROG:ZNOVA_MM_MASS_CHANGE
- Starting level: **Unknown**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): CALL TRANSACTION 'MM02' with BDC (Critical Statements P3; MM02 not in the dataset, API_STATE answers no TRAN); batch input on SAP dynpros by fixed screen and field names: SAPLMGMM screens 0060/0070/4004, fields RMMG1-MATNR, MSICHTAUSW-KZSEL(01), MARA-MATKL (writes the material master through SAP-internal screen content); structures BDCDATA, BDCMSGCOLL.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L31 P3 Call Transaction 'MM02'; discover-raw/touchpoints.json TRAN MM02 readError Challenge M3: screen/field touchpoints added; no provisional B (nothing gives B).
- Route: **ANY_TO_RESEARCH**. Justification: Unknown: BDC on SAP-internal dynpros has no level in the sources read; no provisional B without support. Never D.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: level of CALL TRANSACTION/BDC on SAPLMGMM screens. Candidates: released product API/BDEF for mass change (not searched), standard mass maintenance (standard first), Key User, retirement. None discarded.
- Owner hint: header: 2008-02-11 master data team
- Missing evidence: Clean Core level of CALL TRANSACTION/BDC and of MM02 (note 3578329 not readable); released product-maintenance API

### ZNOVA_MM_MATERIAL_LABELS
- Members: PROG:ZNOVA_MM_MATERIAL_LABELS
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL MARD (C, successor I_PRODUCTSTORAGELOCATIONBASIC), MAKT (P2 no successor, not in dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L15/L16 P2
- Route: **ANY_TO_RESEARCH**. Justification: C; MAKT has no evidenced released successor (product description view not evidenced).
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of MAKT. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2005-04-04 first version
- Missing evidence: released successor of MAKT

### ZNOVA_MM_MVT_TEXT_FIX
- Members: PROG:ZNOVA_MM_MVT_TEXT_FIX
- Starting level: **D**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): UPDATE of MSEG (ATC P1); MSEG read (C, successor I_MATERIALDOCUMENTITEM_2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L22 P1 DB UPDATE -> MSEG; L16 P2 Callers: none in the perimeter by mirror text search and not named by the pilot driver plan table; not production usage.
- Route: **ANY_TO_REMOVED**. Justification: D (direct update of an SAP table). Header says one-off correction after the 2010 inventory: retirement candidate, not estimated as refactoring. Not evidenced by usage.
- Alternatives considered: Retirement candidate: header: '2011-02-09 one-off correction after the inventory 2010' (text only; no usage data). No usage data (SCMON/SUSG inactive): confirm owner/callers before deleting. If still needed: level B; standard first.
- Owner hint: header: 2011-02-09
- Retirement signal: header: '2011-02-09 one-off correction after the inventory 2010' (text only; no usage data)

### ZNOVA_MM_PO_UPLOAD
- Members: PROG:ZNOVA_MM_PO_UPLOAD
- Starting level: **B**. Reachable: **B**.
- Touchpoints (SAP objects used, level): GUI_UPLOAD (classic B), BAPI_PO_CHANGE (classicAPI B, no successor in the dataset; successor NOT searched), BAPI_TRANSACTION_COMMIT (A); types BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, RLGRAP not read (DDIC types). Classic report.
- Evidence: discover-raw/atc-summary.md §ZNOVA_MM L30/L58 P3 classic API; research/CR_DISCOVER-answers.md 2nd lookup Provisional: BAPI structure types not checked. A path candidate: BDEF I_PURCHASEORDERTP_2 (released A; schedule-line coverage TO VERIFY). Classic report: A needs a rewrite.
- Route: **B_KEEP_PRIVATE**. Justification: B (classic APIs, classic report). Successor of BAPI_PO_CHANGE was not searched in the dataset; I_PURCHASEORDERTP_2 is an A path candidate only. Reachable B on evidence.
- Alternatives considered: A path candidate: BDEF I_PURCHASEORDERTP_2 (released A), schedule-line change coverage TO VERIFY; GUI_UPLOAD has no released replacement found; report technology needs a rewrite for A. Wrapper: isolate the BAPI, not first. Side-by-side/Key User/standard first: not evidenced. Retirement: named by the pilot driver; no usage data.
- Owner hint: header: 2015-05-05 purchasing, file from the suppliers' portal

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
| ZNOVA_MM_MATERIAL | ON_STACK_LEVEL_A | C → A | BASE + SWAP: MARA->I_PRODUCT (released A); uses ZNOVA_DOC_KEY/ZNOVA_MATNR18 (unit ZNOVA_KEYS_DDIC, dependency); 31 code lines | 1.5–2.5 | high (one touchpoint, successor released A read, small source) | – |
| ZNOVA_MM_PURCHASING | ON_STACK_LEVEL_A | C → A | BASE + SWAP: EKKO->I_PURCHASEORDERAPI01; FOR ALL ENTRIES on a possibly empty table (reads all orders) | 1.5–2.5 | medium (behaviour with empty input must be decided for semantic equivalence) | – |
| ZNOVA_MM_STOCK | ON_STACK_LEVEL_A | C → A | BASE + MEMBER + SWAP + NATIVE + TBV: EXEC SQL on MARD -> ABAP SQL on I_PRODUCTSTORAGELOCATIONBASIC; interface ZIF_NOVA_MM_STOCK | 2.75–5.5 | low (stock quantity (LABST) on the successor view not verified; another released stock view may be needed) | – |
| ZNOVA_MM_UTIL | B_KEEP_PRIVATE | C → B | BASE + MEMBER + 2xSWAP + TBV: MARA->I_PRODUCT, MARD->stock view; CONVERSION_EXIT_MATN1_INPUT stays (classic API, caps at B); 2 FMs; uses ZNOVA_MATNR18 | 2.75–5.5 | low (stock quantity field coverage TO VERIFY; optional A not estimable (no released successor of the conversion exit evidenced)) | n/a (no A path evidenced) |
| ZNOVA_MM_GOODS_MVT_LIST | B_KEEP_PRIVATE | C → B | BASE + 2xSWAP: MKPF/MSEG join -> I_MATERIALDOCUMENTHEADER_2/_ITEM_2 | 2–3.5 | medium (field mapping not read) | 5–8 (low) |
| ZNOVA_MM_INVENTORY_LIST | B_KEEP_PRIVATE | C → B | BASE + SWAP: MARA->I_PRODUCT; ATC P1 performance finding fixed with the swap | 1.5–2.5 | high (one touchpoint, released successor read, 16 code lines) | 4–7 (low) |
| ZNOVA_MM_PO_UPLOAD | B_KEEP_PRIVATE | B → B | VERIFY: already B; read the API_STATE of BAPIMEPOSCHEDULE/X (provisional B, challenge M5) | 0.5–1 | medium (if the types are NOT_RELEASED the unit is C and needs EML (+2-4 PD, contingent, not in the range)) | 8–16 (low) |
| ZNOVA_MM_VALUATION | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + SWAP + TBV: MBEW, no successor read | 3–6 | low (no successor read) | – |
| ZNOVA_MM_MASS_CHANGE | ANY_TO_RESEARCH | Unknown → Unknown | SPIKE_N + BASE + EML: BDC on MM02 screens (SAPLMGMM 0060/0070/4004) -> EML on a released product BO (not searched) or standard mass maintenance (then retirement) | 4–7.5 | low (Unknown start level; product BO not searched) | 4–7 (low) |
| ZNOVA_MM_MATERIAL_LABELS | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + 2xSWAP: MARD, MAKT -> released views (MAKT successor not read); print list stays B | 3–5.5 | low (MAKT successor not read) | 6–12 (low) |
| ZNOVA_MM_MVT_TEXT_FIX | ANY_TO_REMOVED | D → Unknown | decommissioning: 1 PROG, D (UPDATE MSEG); header 'one-off correction after the inventory 2010' | 0.5–1 | medium (decommissioning; retirement decision needs usage data) | – |

Package sum (units whose main object is here: 11): planned/refactoring 22.5–42 PD, decommissioning 0.5–1 PD, optional A 27–50 PD. Per route: A_RETAIN 0, ON_STACK_LEVEL_A 3, B_KEEP_PRIVATE 4, ANY_TO_RESEARCH 3, ANY_TO_REMOVED 1. Confidence: high 2, medium 4, low 5.
