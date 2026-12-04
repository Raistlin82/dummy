# ZNOVA_SD - Discover (CR_DISCOVER)

NOVA development "Analisi Interna", simulation, read-only. A-04 Discovery Agent. Evidence read 2026-12-04; register docs/program/objects.json.

## Landscape and release
System S4H, S4CORE 109 SP01 (S/4HANA 2025 FPS01 family), SAP_BASIS 816 SP01, on-premise (systemType onprem). Landscape value for the skill: s4_on_premise. Read-only discovery 2026-12-04 by a copy of the Lead with Nova ARC-1 (user KEY2_DEV); evidence docs/program/discover-raw/landscape.md, calls.md. Target level A: ABAP Cloud is available on stack on this release (docs/program/research/CR_DISCOVER-answers.md Q4), so A is the highest reachable level. Acceptable targets on-premise (sap-clean-core-atc §6): A preferred, B permitted, C only governed exception.

Nova ARC-1 capabilities (SAPManage features): RAP/CDS, AMDP, HANA, CTS transport available; abapGit not available; gCTS/ui5repo/FLP disabled; source text search unsupported. This step wrote nothing to SAP.

## ATC variant
Z_CLEAN_CORE (customer variant in ZNOVA, description "Default ATC variant for ABAP Cloud Development"), run on all 76 objects on 2026-12-04 16:05-16:07Z, every run complete, not truncated (docs/program/discover-raw/atc.json, atc-summary.md). **Degraded evidence** (sap-clean-core-atc §3): the recommended assessment variant ABAP_CLOUD_READINESS exists on the system but was not run (only Z_CLEAN_CORE may be run in this development) and the check list of Z_CLEAN_CORE cannot be read, so coverage equivalence is not proven. The variant is mostly source checks: 0 findings on a DDIC object is not evidence of A. The message "SLIN prerequisites ... time zones TTZCU, Note 481835" (61 objects) is one system message, not about the code. No gate variant identified (which variant gates transports is not established).

## Package, transport and constraints
| Package | Parent | Description | Software component | Transport required | Layer | ABAP language version | SAPTransport check |
|---|---|---|---|---|---|---|---|
| ZNOVA_SD | ZNOVA | Acme - sales and distribution | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_SD_ORDER_STATUS: locked in S4HK903412 |

All perimeter objects are in the open local request S4HK903412 "NOVA - Setup package" (owner KEY2_ADMIN, no target system: it cannot be transported onward); transport layer of the packages not established; package responsible person not established (docs/program/discover-raw/packages.md). A change in this package needs a new request assigned to it in the development system only (ARC-1, write scope of the wave).

## Logical units (19)
| Unit | Members | levelStart | provisional | levelReachable | Route |
|---|---|---|---|---|---|
| ZNOVA_SD_EXIT | ZNOVA_SD_EXIT | C | - | A | ANY_TO_RESEARCH |
| ZNOVA_SD_RFC | ZNOVA_SD_RFC, ZNOVA_S_COND | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_CUSTOMER | ZCL_NOVA_SD_CUSTOMER | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_SD_DOC_FLOW | ZCL_NOVA_SD_DOC_FLOW | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_SD_ORDER_API | ZCL_NOVA_SD_ORDER_API | B | - | B | B_KEEP_PRIVATE |
| ZNOVA_SD_ORDER_DAO | ZCL_NOVA_SD_ORDER_DAO | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_SD_ORDER_READER | ZCL_NOVA_SD_ORDER_READER | A | - | A | A_RETAIN |
| ZNOVA_SD_PRICING | ZCL_NOVA_SD_PRICING, ZIF_NOVA_SD_PRICING | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_SD_TOP_CUSTOMERS | ZCL_NOVA_SD_TOP_CUSTOMERS | C | - | A | ON_STACK_LEVEL_A |
| ZNOVA_SD_BILLING_RUN | ZNOVA_SD_BILLING_RUN | D | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_CREDIT_CHECK | ZNOVA_SD_CREDIT_CHECK | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_DELIVERY_DUE | ZNOVA_SD_DELIVERY_DUE | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_ORDER_ENTRY | ZNOVA_SD_ORDER_ENTRY | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_SD_ORDER_MONITOR | ZNOVA_SD_ORDER_MONITOR | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_SD_ORDER_STATUS | ZNOVA_SD_ORDER_STATUS | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_ORDER_UPLOAD | ZNOVA_SD_ORDER_UPLOAD | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_SD_OUTPUT_MONITOR | ZNOVA_SD_OUTPUT_MONITOR | C | - | Unknown | ANY_TO_RESEARCH |
| ZNOVA_SD_PRICE_LIST | ZNOVA_SD_PRICE_LIST, ZNOVA_PRCACHE | C | - | B | B_KEEP_PRIVATE |
| ZNOVA_SD_PRICING_REPORT | ZNOVA_SD_PRICING_REPORT | C | - | B | B_KEEP_PRIVATE |

Units by starting level (this package): A 1, B 1, C 16, D 1, Unknown 0. Objects: 21. A cross-package unit is listed in every package it touches.

## Unit detail: touchpoints, evidence, route and alternatives

### ZNOVA_SD_EXIT
- Members: FUGR:ZNOVA_SD_EXIT
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL KNA1 read (C; I_CUSTOMER released A); VBAK/VBAP as parameter types; calls ZCL_NOVA_LOGGER (unit ZNOVA_LOGGER, A); classic FM with TABLES and an exception, comment says called from USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ): no caller found in the mirror, caller not established.
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L18 P2 (successor available); perimeter.md §3 A path: released BAdI SD_SLS_CHECK_BEFORE_SAVE (IF_SD_SLS_CHECK_BEFORE_SAVE, A, research/CR_DISCOVER-answers.md (Fourth lookup) Q6); SAP Note 3589866 on user exits TO VERIFY.
- Route: **ANY_TO_RESEARCH**. Justification: C. The evidenced A path is a re-implementation in the released BAdI SD_SLS_CHECK_BEFORE_SAVE (not a view swap); the caller of the FM is still not established. Route stays with a person.
- Alternatives considered: Route open: caller not established. Candidate: released BAdI SD_SLS_CHECK_BEFORE_SAVE (A) with the customer check on I_CUSTOMER (ON_STACK_LEVEL_A). Standard first (customer block already in standard): not evidenced. Key User: not evidenced. Retirement: FM has no caller in the mirror; no usage data. None discarded.
- Owner hint: KEY2_ADMIN (loader); business owner not established
- Missing evidence: caller of the function module (none found); fit of the BAdI to the check logic

### ZNOVA_SD_RFC
- Members: FUGR:ZNOVA_SD_RFC, TABL:ZNOVA_S_COND
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL VBAK read (C; I_SALESDOCUMENT released A); KONV (C; pricing element views I_SALESDOCITEMPRICINGELEMENT/I_SALESORDERITEMPRICINGELEMENT released A, fields TO VERIFY); remote-enabled Z_NOVA_SD_GET_ORDER_PRICE called by the e-shop middleware (comment; no caller in the perimeter); ZNOVA_S_COND data elements KPOSN, KSCHA, KWERT, WAERK (A).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L18/L26 P2 (successor available); perimeter.md §3 (remote-enabled) Reachable Unknown: no released pricing-calculation API found (BAPI_PRICES_CONDITIONS not found); A path for the external consumer = custom RAP/OData service on stack (TO VERIFY) or side-by-side on SAP BTP (not verified) (research/CR_DISCOVER-answers.md (Fourth lookup) Q6).
- Route: **ANY_TO_RESEARCH**. Justification: C; reachable Unknown, not A: a classic remote-enabled FM cannot simply be swapped; the exposure path for the e-shop consumer (on-stack RAP/OData service vs side-by-side on SAP BTP) is open and decides the effort.
- Alternatives considered: Route open: exposure for the external e-shop consumer. Candidates: custom RAP/OData service on stack reading the released views (TO VERIFY), side-by-side on SAP BTP (not verified), hybrid; no released pricing-calculation API found. Back to standard/Key User: not evidenced. Retirement: no usage data; caller not visible. None discarded.
- Owner hint: KEY2_ADMIN (loader); external e-shop middleware (not established)
- Missing evidence: external caller and contract of the RFC; exposure path (on-stack service vs SAP BTP)

### ZNOVA_SD_CUSTOMER
- Members: CLAS:ZCL_NOVA_SD_CUSTOMER
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL KNA1 read x2 (C; successor I_CUSTOMER).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L25/L32 P2 (successor available) Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: Table reads with a released successor only.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_CUSTOMER) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_DOC_FLOW
- Members: CLAS:ZCL_NOVA_SD_DOC_FLOW
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL VBFA read (C; successor I_SDDOCUMENTMULTILEVELPROCFLOW).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L28 P2 (successor available) Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: One table read with a released successor.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_SDDOCUMENTMULTILEVELPROCFLOW) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_ORDER_API
- Members: CLAS:ZCL_NOVA_SD_ORDER_API
- Starting level: **B**. Reachable: **B**.
- Touchpoints (SAP objects used, level): BAPI_SALESORDER_CHANGE (classicAPI B, no successor in the dataset; successor NOT searched), READ_TEXT (classicAPI B), BAPI_TRANSACTION_COMMIT (A); types BAPISDH1, BAPISDH1X, BAPIRET2_T, TLINE not read (DDIC types: not ATC-classified, not in the dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L27/L48 P3 classic API; research/CR_DISCOVER-answers.md 2nd lookup Provisional: B from the FUNC records; BAPI structure types not checked. A path candidate: BDEF I_SALESORDERTP (released A; coverage of order header change TO VERIFY), not an evidenced successor.
- Route: **B_KEEP_PRIVATE**. Justification: B (classic APIs). Successor for BAPI_SALESORDER_CHANGE was not searched in the dataset (none listed); I_SALESORDERTP is only an A path candidate. Reachable B on evidence, A to verify.
- Alternatives considered: A path candidate: BDEF I_SALESORDERTP (released A) for the header change, coverage TO VERIFY; READ_TEXT has no released replacement found. Wrapper (WRAPPER_CLASSIC): isolate the BAPI, not first. Side-by-side/Key User/standard first: not evidenced. Retirement: SET_CUSTOMER_REFERENCE has no caller in the mirror (GET_HEADER_NOTE named by the pilot driver); no usage data.
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_ORDER_DAO
- Members: CLAS:ZCL_NOVA_SD_ORDER_DAO
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL VBAK, VBAP read (C; successors I_SALESDOCUMENT, I_SALESDOCUMENTITEM).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L19/L25 P2 (successor available) Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ON_STACK_LEVEL_A**. Justification: Two table reads with released successors.
- Alternatives considered: Standard first: no standard equivalent evidenced (key user to confirm). Key User: not for ABAP source logic. Side-by-side BTP: not first, released successors (I_SALESDOCUMENT, I_SALESDOCUMENTITEM) work on stack in ABAP Cloud, no cross-system need. Hybrid/wrapper: not needed, successors exist. Level B: fallback only, A is reachable. Retirement: not evidenced (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_ORDER_READER
- Members: CLAS:ZCL_NOVA_SD_ORDER_READER
- Starting level: **A**. Reachable: **A**.
- Touchpoints (SAP objects used, level): CDS view I_SALESDOCUMENTITEM (released A).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD: only the system message (SLIN prereq); research/CR_DISCOVER-answers.md: I_SALESDOCUMENTITEM released
- Route: **A_RETAIN**. Justification: Already A (degraded evidence). Language version 'standard'; follow-up for A-02, not a level change.
- Alternatives considered: Already at level A: keep. Alternatives not needed. Optional follow-up: set ABAP language version to ABAP for Cloud Development (A-02). No retirement evidence (no usage data).
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_PRICING
- Members: CLAS:ZCL_NOVA_SD_PRICING, INTF:ZIF_NOVA_SD_PRICING
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL VBAK read (C; successor I_SALESDOCUMENT, released A); KONV read by KNUMV/KPOSN/KSCHL/KWERT (C; document pricing elements: I_SALESDOCITEMPRICINGELEMENT / I_SALESORDERITEMPRICINGELEMENT released A, fields TO VERIFY; I_SLSPRCGCONDITIONRECORD not shown to be like-for-like).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L12/L13 P2 (successor available) Successor release state: released A; field coverage of the pricing element views TO VERIFY (research/CR_DISCOVER-answers.md (Fourth lookup) Q3).
- Route: **ON_STACK_LEVEL_A**. Justification: Two table reads with released successors; class and interface change together. ZCL_NOVA_OB_OLD_PRICING was replaced by this class (ABAP Doc).
- Alternatives considered: Standard first: no standard equivalent evidenced. Key User: not for class logic. Side-by-side BTP: not first, released views work on stack. Wrapper/hybrid: not needed. Level B: fallback. Retirement: no usage data; named by the pilot driver plan table. Condition source: pricing element views (fields TO VERIFY), not the condition-record view.
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_TOP_CUSTOMERS
- Members: CLAS:ZCL_NOVA_SD_TOP_CUSTOMERS
- Starting level: **C**. Reachable: **A**.
- Touchpoints (SAP objects used, level): TABL VBAK read (C; successor I_SALESDOCUMENT); Oracle database hint %_HINTS (Critical Statements P2).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L23 P2; L28 P2 Oracle hint Successor release state: I_SALESDOCUMENT released A.
- Route: **ON_STACK_LEVEL_A**. Justification: Table read with a released successor plus an Oracle hint (meaningless on HANA): remove the hint, read the view.
- Alternatives considered: Standard first: no standard equivalent evidenced. Key User: not for class logic. Side-by-side BTP: not first, I_SALESDOCUMENT works on stack. Remove the Oracle database hint and swap VBAK for the view. Level B: fallback. Retirement: no usage data; named by the pilot driver.
- Owner hint: KEY2_ADMIN (loader); business owner not established

### ZNOVA_SD_BILLING_RUN
- Members: PROG:ZNOVA_SD_BILLING_RUN
- Starting level: **D**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): UPDATE of VBRK (ATC P1); VBRK read (C; successor I_BILLINGDOCUMENTBASIC); includes ZNOVA_SD_BILLING_RUN_F01.
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L22 P1 DB UPDATE -> VBRK; L6 P2 Successor views read: released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2).
- Route: **ANY_TO_RESEARCH**. Justification: D: direct update of billing documents. Header says '2015-03-30 fallback': function and a released alternative (standard billing) need a business decision.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released billing API / standard billing; business function of the fallback. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2008-10-01 consulting team; 2015-03-30 fallback
- Missing evidence: released billing API / standard billing; business function of the fallback

### ZNOVA_SD_CREDIT_CHECK
- Members: PROG:ZNOVA_SD_CREDIT_CHECK
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL KNKK read (P2, no successor; not in the dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L16 P2 -> KNKK
- Route: **ANY_TO_RESEARCH**. Justification: C; successor of KNKK not evidenced; nightly job of the credit department (header).
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of KNKK. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2010-01-18 credit department, nightly job
- Missing evidence: released successor of KNKK

### ZNOVA_SD_DELIVERY_DUE
- Members: PROG:ZNOVA_SD_DELIVERY_DUE
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL VBAP (C, successor I_SALESDOCUMENTITEM), VBUP (P2, no successor, not in dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L14 P2, L26 P2
- Route: **ANY_TO_RESEARCH**. Justification: C; VBUP (item status) has no evidenced released successor.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of VBUP. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2010-07-07 warehouse planning
- Missing evidence: released successor of VBUP

### ZNOVA_SD_ORDER_ENTRY
- Members: PROG:ZNOVA_SD_ORDER_ENTRY
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL VBAK read (C; successor I_SALESDOCUMENT).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L24 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_SALESDOCUMENT (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Dynpro program (CALL SCREEN 100): needs a new UI for A. Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2007-06-14 call center

### ZNOVA_SD_ORDER_MONITOR
- Members: PROG:ZNOVA_SD_ORDER_MONITOR
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL KNA1, VBAK read (C; successors I_CUSTOMER, I_SALESDOCUMENT); CL_SALV_TABLE, CL_SALV_FUNCTIONS(_LIST), CX_SALV_MSG (classic API B).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L26/L30 P2, L52/L56 P3; research/CR_DISCOVER-answers.md 2nd lookup Same rule as the other reports: classic report + SALV (classic API, B) caps at B; A only with a rewrite.
- Route: **B_KEEP_PRIVATE**. Justification: C through the tables; after the swap the SALV classes remain (B). No released ALV replacement evidenced, so B reachable on evidence.
- Alternatives considered: Level A not shown: CL_SALV_* ALV classes (classic API) has no released successor in the sources read. Wrapper (WRAPPER_CLASSIC): isolate the classic call to reach A for the rest, not first, adds a layer for no evidenced gain. Side-by-side BTP: not first, no cross-system need. Standard first/Key User: not evidenced. Retirement: not evidenced (no usage data).
- Owner hint: header: 2014-02-27 replaces the old list ZSDL001

### ZNOVA_SD_ORDER_STATUS
- Members: PROG:ZNOVA_SD_ORDER_STATUS
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL VBAK (C, successor), VBUK, VBUP (P2, no successor, not in dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L19, L31, L38 P2
- Route: **ANY_TO_RESEARCH**. Justification: C; VBUK/VBUP (document status) have no evidenced released successor. Customer service dashboard (header).
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of VBUK/VBUP. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2011-05-20 customer service dashboard
- Missing evidence: released successor of VBUK/VBUP

### ZNOVA_SD_ORDER_UPLOAD
- Members: PROG:ZNOVA_SD_ORDER_UPLOAD
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): GUI_UPLOAD (classic B), BAPI_SALESORDER_CREATEFROMDAT2 (notToBeReleased = C; successor I_SALESORDERTP released A), BAPI_TRANSACTION_COMMIT (A); types BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL, RLGRAP not read (DDIC types: not ATC-classified, not in the dataset). Classic report with selection screen.
- Evidence: discover-raw/touchpoints.json apiState CREATEFROMDAT2 C1 NOT_TO_BE_RELEASED, successor I_SALESORDERTP; research/CR_DISCOVER-answers.md third lookup (C); discover-raw/atc-summary.md §ZNOVA_SD L35 P3, L75 P3 (conflicting) Provisional: BAPI structure types not checked. Classic report: A needs a rewrite (H1 rule).
- Route: **B_KEEP_PRIVATE**. Justification: Was B (B -> C). The create BAPI is C by release state; after replacing it with I_SALESORDERTP (released A) the classic GUI_UPLOAD (no released replacement evidenced) remains: reachable B. Route stays B_KEEP_PRIVATE.
- Alternatives considered: Level A: create BAPI -> BDEF I_SALESORDERTP (released A, coverage TO VERIFY); GUI_UPLOAD has no released replacement found; report technology also needs a rewrite (new UI/job). Wrapper: isolate the upload, not first. Side-by-side BTP: not evidenced. Retirement: named by the pilot driver; no usage data.
- Owner hint: header: 2012-04-03 first version; 2018-06-11 test mode
- Touchpoints (SAP objects used, level): GUI_UPLOAD (classic B), BAPI_SALESORDER_CREATEFROMDAT2 (notToBeReleased = C; successor I_SALESORDERTP released A; ATC says classic API, conflict decided below), BAPI_TRANSACTION_COMMIT (A).
### ZNOVA_SD_OUTPUT_MONITOR
- Members: PROG:ZNOVA_SD_OUTPUT_MONITOR
- Starting level: **C**. Reachable: **Unknown**.
- Touchpoints (SAP objects used, level): TABL NAST read (P2, no successor, not in dataset).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L19 P2 -> NAST
- Route: **ANY_TO_RESEARCH**. Justification: C; message-control table, successor not evidenced.
- Alternatives considered: Route open, matrix row not available and evidence incomplete: released successor of NAST. Candidates once evidenced: ON_STACK_LEVEL_A, WRAPPER_CLASSIC, B_KEEP_PRIVATE, standard first, Key User, side-by-side, retirement. None discarded yet.
- Owner hint: header: 2013-09-02 helpdesk request 4711
- Missing evidence: released successor of NAST

### ZNOVA_SD_PRICE_LIST
- Members: PROG:ZNOVA_SD_PRICE_LIST, TABL:ZNOVA_PRCACHE (some members are in another package)
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL MARA read (C; successor I_PRODUCT); own cache table ZNOVA_PRCACHE (data elements KSCHA, MANDT, VKORG C1 RELEASED, A; package ZNOVA).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L37 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping I_PRODUCT (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2006-12-01; 2012-02-14 price cache table

### ZNOVA_SD_PRICING_REPORT
- Members: PROG:ZNOVA_SD_PRICING_REPORT
- Starting level: **C**. Reachable: **B**.
- Touchpoints (SAP objects used, level): TABL VBAK read (C; successor I_SALESDOCUMENT, released A); KONV read by KNUMV/KPOSN/KSCHL/KWERT (C; document pricing conditions: released A candidates I_SALESDOCITEMPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT, fields TO VERIFY; the dataset successor I_SLSPRCGCONDITIONRECORD is not shown to cover document conditions).
- Evidence: discover-raw/atc-summary.md §ZNOVA_SD L32/L41 P2 (successor available) Reachable B by view swap only: classic report (selection screen/WRITE) stays; A needs a rewrite (new UI/job). Successors released A (research/CR_DISCOVER-answers.md (Fourth lookup) Q2/Q3).
- Route: **B_KEEP_PRIVATE**. Justification: Reachable B, not A: the table->view swap removes the P2 findings but the classic report technology stays (H1 of the challenge, accepted). A only with a rewrite as class + RAP/Fiori elements UI or application job; the effort differs from a swap.
- Alternatives considered: Level A only by rewrite (class + RAP/Fiori elements UI or application job via CL_APJ_RT_API; restricted-version statement list TO VERIFY): other effort, decide with A-02. Swapping pricing element views I_SALESDOCITEMPRICINGELEMENT/I_SALESORDERITEMPRICINGELEMENT (fields TO VERIFY), I_SALESDOCUMENT (released A) brings the unit to B (classic report on released/classic APIs: community 14069752, secondary). Side-by-side/Key User/standard first: not evidenced. Retirement: no usage data.
- Owner hint: header: 2009-03-12 sales controlling; 2016-11-02 condition type filter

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
| ZNOVA_SD_ORDER_READER | A_RETAIN | A → A | none (already A) | 0–0 | high (already A) | – |
| ZNOVA_SD_CUSTOMER | ON_STACK_LEVEL_A | C → A | BASE + SWAP: KNA1 (2 reads)->I_CUSTOMER | 1.5–2.5 | medium (block fields AUFSD/SPERR mapping not read) | – |
| ZNOVA_SD_DOC_FLOW | ON_STACK_LEVEL_A | C → A | BASE + SWAP: VBFA->I_SDDOCUMENTMULTILEVELPROCFLOW | 1.5–2.5 | medium (document category codes (VBTYP_N 'M') mapping to verify) | – |
| ZNOVA_SD_ORDER_DAO | ON_STACK_LEVEL_A | C → A | BASE + 2xSWAP + SIG: VBAK, VBAP (SELECT *) -> I_SALESDOCUMENT, I_SALESDOCUMENTITEM; public types TYPE vbak/vbap re-typed (caller: pilot driver) | 2.5–5 | medium (signature change; only the pilot driver is a known caller) | – |
| ZNOVA_SD_PRICING | ON_STACK_LEVEL_A | C → A | BASE + MEMBER + 2xSWAP + TBV: VBAK+KONV join -> I_SALESDOCUMENT + pricing element view; interface ZIF_NOVA_SD_PRICING | 2.75–5.5 | low (pricing element view fields TO VERIFY (challenge M2)) | – |
| ZNOVA_SD_TOP_CUSTOMERS | ON_STACK_LEVEL_A | C → A | BASE + SWAP + NATIVE: VBAK->I_SALESDOCUMENT; remove %_HINTS ORACLE | 2–3.5 | high (one touchpoint, successor released A read) | – |
| ZNOVA_SD_PRICE_LIST (cross-package: ZNOVA + ZNOVA_SD; counted in ZNOVA_SD) | B_KEEP_PRIVATE | C → B | BASE + MEMBER + SWAP: MARA->I_PRODUCT; ZNOVA_PRCACHE (package ZNOVA) moves with it; classic report stays (B) | 1.75–3 | high (one touchpoint, released successor read) | 6–12 (low) |
| ZNOVA_SD_ORDER_API | B_KEEP_PRIVATE | B → B | VERIFY: already B; read the API_STATE of BAPISDH1/X, TLINE (provisional B) | 0.5–1 | medium (if the types are NOT_RELEASED the unit is C and needs EML (+2-4 PD, contingent, not in the range)) | 3–7 (low) |
| ZNOVA_SD_ORDER_ENTRY | B_KEEP_PRIVATE | C → B | BASE + SWAP: VBAK->I_SALESDOCUMENT; dynpro 100 stays (B) | 1.5–2.5 | high (one touchpoint, released successor read) | 4–8 (low) |
| ZNOVA_SD_ORDER_MONITOR | B_KEEP_PRIVATE | C → B | BASE + 2xSWAP: KNA1, VBAK -> I_CUSTOMER, I_SALESDOCUMENT; CL_SALV_TABLE stays (classic, B) | 2–3.5 | medium (field mapping not read; BINARY SEARCH on an unsorted table to keep or fix (equivalence)) | 5–8 (low) |
| ZNOVA_SD_ORDER_UPLOAD | B_KEEP_PRIVATE | C → B | BASE + EML + VERIFY: BAPI_SALESORDER_CREATEFROMDAT2 (C) -> EML on I_SALESORDERTP (released A) to reach B; GUI_UPLOAD and report stay; BAPI types read | 3.5–6.5 | low (create coverage of I_SALESORDERTP TO VERIFY) | 6–12 (low) |
| ZNOVA_SD_PRICING_REPORT | B_KEEP_PRIVATE | C → B | BASE + 2xSWAP + TBV: VBAK, KONV -> I_SALESDOCUMENT + pricing element view | 2.5–5 | low (pricing element view fields TO VERIFY (challenge M2)) | 5–8 (low) |
| ZNOVA_SD_RFC | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + MEMBER + 2xSWAP + TBV + EXPO: VBAK, KONV swap + exposure for the e-shop middleware: custom RAP/OData service on stack (TO VERIFY) or side-by-side on SAP BTP (not verified) | 6.75–15.5 | low (consumer and exposure path open; pricing element fields TO VERIFY; may reach A only with an SAP BTP extension (not verified)) | – |
| ZNOVA_SD_EXIT | ANY_TO_RESEARCH | C → A | SPIKE_C + BASE + SWAP + BADI: released BAdI SD_SLS_CHECK_BEFORE_SAVE (A, read) + KNA1->I_CUSTOMER; uses ZNOVA_LOGGER (A) | 3–5.5 | medium (caller not established: with no caller it becomes a retirement candidate) | – |
| ZNOVA_SD_BILLING_RUN | ANY_TO_RESEARCH | D → Unknown | SPIKE_N + BASE + SWAP + DRED: D: UPDATE VBRK-ZUONR -> released API or standard copy control (none evidenced) + VBRK->I_BILLINGDOCUMENTBASIC | 5.5–12.5 | low (D write-back, no released write path evidenced) | 4–7 (low) |
| ZNOVA_SD_CREDIT_CHECK | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + SWAP + TBV: KNKK, successor not evidenced | 3–6 | low (no successor read) | 4–7 (low) |
| ZNOVA_SD_DELIVERY_DUE | ANY_TO_RESEARCH | C → Unknown | SPIKE_C + BASE + 2xSWAP: VBAP, VBUP -> I_SALESDOCUMENTITEM (released A, read) | 2.5–4.5 | medium (status field coverage TO VERIFY) | 4–7 (low) |
| ZNOVA_SD_ORDER_STATUS | ANY_TO_RESEARCH | C → Unknown | SPIKE_C + BASE + 3xSWAP: VBAK, VBUK, VBUP -> I_SALESDOCUMENT/_ITEM status fields | 3–5.5 | medium (status field coverage TO VERIFY) | 4–7 (low) |
| ZNOVA_SD_OUTPUT_MONITOR | ANY_TO_RESEARCH | C → Unknown | SPIKE_N + BASE + SWAP + TBV: NAST, successor not evidenced (output management model TO VERIFY) | 3–6 | low (no successor read) | 4–7 (low) |

Package sum (units whose main object is here: 19): planned/refactoring 48.75–96 PD, decommissioning 0–0 PD, optional A 49–90 PD. Per route: A_RETAIN 1, ON_STACK_LEVEL_A 5, B_KEEP_PRIVATE 6, ANY_TO_RESEARCH 7, ANY_TO_REMOVED 0. Confidence: high 4, medium 8, low 7.
