# CR_ESTIMATE — Estimate of the whole perimeter (summary)

NOVA development "Analisi Interna" (Nova WOLF) — **SIMULATION, read-only**. A-13 Program & Wave Planner Agent, step CR_ESTIMATE. Nothing was read from or written to SAP in this step: it reuses CR_DISCOVER (docs/program/objects.json, docs/program/estimate/<package>.md, discover-summary.md), the accepted challenge (docs/program/challenges/CR_DISCOVER-explain-abap-code.md), research (docs/program/research/CR_DISCOVER-answers.md), usage (docs/program/usage.md) and the source mirror (.nova-work/abap-mirror/S4H/src, read-only, for code-line counts and touchpoint counts).

System: S4H, S/4HANA 2025 on-premise (S4CORE 109 SP01, SAP_BASIS 816), ABAP Cloud available, target level A. Perimeter: packages ZNOVA_STR, ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_SD, ZNOVA_OBSOLETE, ZNOVA_TOOLS, ZNOVA_CLEAN — 76 objects, 54 logical units (ZNOVA_STR and ZNOVA_CLEAN: 0 units, 0 PD).

**Method status:** sap-erp-clean-core-refactor (estimate mode) and its WORKFLOW were not available: the estimate is **by hand**, with the explicit unit model below, so a person can reproduce or recalibrate it. Levels and routes are those of CR_DISCOVER; the architect review (CC_POTENTIAL_REVIEW) has not happened yet and may lower levels.

## 1. Volumes (step result)

| Volume | Value | Definition |
|---|---|---|
| UNITS_PLANNED | **40** | units that need work: automatic waves (9 ON_STACK_LEVEL_A + 13 B_KEEP_PRIVATE) + 18 single cases (ANY_TO_RESEARCH). Excluded: 5 A_RETAIN (already A) and 9 retirement candidates (own decommissioning line) |
| EFFORT_LOW_PD | **109** | sum of the unit efforts of the 40 planned units, baseline route (to the reachable level of CR_DISCOVER), person-days |
| EFFORT_HIGH_PD | **211** | same, high end |

Not in EFFORT_*: wave overhead (10–15 PD), decommissioning (7.25–14.5 PD), program one-off work (4–8 PD), and the **optional** A rewrite of classic reports (103–185 PD). With overhead, decommissioning and one-off work the **program total at the baseline route is 130.25–248.5 PD** (section 6). Overall confidence: **low–medium** (units: high 5, medium 17, low 18).

## 2. Method (reproducible)

Effort of a unit = sum of driver rates × count, low and high separately (person-days, PD; 1 PD = one developer day). The drivers come from the discover evidence of the unit (route, touchpoints and their successors, report/dynpro technology, D write-backs, Unknown gaps) and the size of the source in the mirror. **All rates are ASSUMPTIONS** (not calibrated on team history): replace them and re-sum. The full model is in docs/program/estimate/estimate-model.json.

| Driver | Low PD | High PD | Applies when |
|---|---|---|---|
| BASE | 1 | 1.5 | base per unit: analysis, own transport, ATC re-run (Z_CLEAN_CORE + ABAP_CLOUD_READINESS), before/after test for semantic equivalence (no ABAP Unit test exists in the mirror), documentation |
| SWAP | 0.5 | 1 | per SAP table/view replaced by a released CDS view (field mapping included) |
| NATIVE | 0.5 | 1 | per object with EXEC SQL or a DB hint rewritten in ABAP SQL |
| SIG | 0.5 | 1.5 | public signature typed on SAP tables re-typed (callers adapted) |
| MEMBER | 0.25 | 0.5 | per extra source/DDIC member of the unit |
| VERIFY | 0.5 | 1 | read the release state of unchecked BAPI types (provisional B) and record it |
| EML | 2 | 4 | classic BAPI replaced by EML on a released RAP BO |
| TBV | 0.5 | 1.5 | field coverage of the successor TO VERIFY (also lowers confidence) |
| SPIKE_C | 0.5 | 1 | single case: research/decision file, a released candidate is already read |
| SPIKE_N | 1 | 2 | single case: research/decision file, no candidate read |
| DRED | 3 | 8 | D write-back to an SAP table redesigned (released API or standard) |
| EXPO | 3 | 8 | exposure for an external consumer redesigned (service + consumer switch) |
| BADI | 1 | 2 | user-exit logic moved to a released BAdI implementation |
| SIZE | 1 | 2 | per 100 code lines above 100 in the unit (mirror) |
| DYN | 2 | 4 | dynamic calls / syntax error redesign |
| APJ | 1 | 2 | JOB_OPEN/JOB_CLOSE replaced by CL_APJ_RT_API |

Rules per route:
- **ON_STACK_LEVEL_A** (automatic waves): BASE + SWAP per table + NATIVE/SIG/MEMBER/TBV where the evidence shows them. Result: level A (class logic on released views, ABAP Cloud language version).
- **B_KEEP_PRIVATE** (automatic waves): baseline = reach **B** (table → released view swap; the classic report/dynpro/ALV stays). Units already at B with provisional types (ZNOVA_SD_ORDER_API, ZNOVA_MM_PO_UPLOAD) get only VERIFY. ZNOVA_SD_ORDER_UPLOAD needs EML on I_SALESORDERTP to leave C. **Optional A** = rewrite (RAP + Fiori elements or application job via CL_APJ_RT_API): its own column, never in EFFORT_* (ASSUMPTION ranges: simple list 4–7 PD, list with aggregation/ALV/object page 5–8 PD, file/print/upload 6–12 PD, upload with BAPI→EML 8–16 PD).
- **ANY_TO_RESEARCH** (single cases): SPIKE (research/decision file for A-02 and a person) + the implementation of the most likely candidate route; the range spans the plausible candidates. A person decides the route; retirement as the outcome would lower the effort. Report-type single cases also show the optional A rewrite.
- **ANY_TO_REMOVED** (retirement): not estimated as refactoring; decommissioning per unit = owner/usage confirmation, where-used, source backup, deletion in a transport, syntax/ATC check of the package: 0.5–1 PD per unit (0.25–0.5 for a trivial test program) + 0.25–0.5 PD per extra object + specific checks (log table data, external RFC consumer).
- **A_RETAIN**: 0 PD. Optional: ABAP language version 'ABAP for Cloud Development' (0.25–0.5 PD per unit) — required before an A unit can use them is TO VERIFY; included in the program setup for ZNOVA_KEYS_DDIC and ZNOVA_LOGGER.
- **Size**: every source in the mirror is small (5–77 code lines per object) except ZCL_NOVA_USAGE_DRIVER (251): SIZE applies only to ZNOVA_USAGE_TOOLING.
- **Confidence**: high = 1 touchpoint, released successor read, small source; medium = several touchpoints or a field mapping/equivalence point not read, or a released candidate read for a single case; low = successor or field coverage TO VERIFY, D write-back, Unknown, external consumer, or no candidate read.
- **Included in BASE**: semantic-equivalence test (no ABAP Unit test exists in the mirror: tests are built, not reused), ATC with Z_CLEAN_CORE and ABAP_CLOUD_READINESS (not run so far), transport in the development system. **Not included**: business acceptance tests by the functional referent, quality/production deployment, hypercare.

## 3. Wave parameters (ASSUMPTION — the development's configuration defines none)

| Parameter | Value | Note |
|---|---|---|
| Units per wave | 5 (max) | an object and its parts always in the same wave; cross-package unit ZNOVA_SD_PRICE_LIST (PROG in ZNOVA_SD + TABL ZNOVA_PRCACHE in ZNOVA) moves whole |
| Wave overhead | 2–3 PD per wave | wave plan, transport request of the wave, ATC delta, regression run, documentation, approval |
| Cost of a wave | sum of its units + overhead | see section 5 |
| Waves in parallel | 2 | two streams |
| Developers per wave | 2 | duration of a wave (working days) = wave cost / 2 |
| Single cases | 2 developers, one stream | after the route decision of a person; waiting time for decisions not counted |
| Retirement | 1 developer, one decommissioning wave, overhead 1–2 PD | only after usage evidence (SUSG/SCMON) |
| Program setup (one-off) | 3–6 PD | target package/software component (ZNOVA_CLEAN is in ZCUSTOM_DEVELOPMENT and empty), language version of ZNOVA_KEYS_DDIC/ZNOVA_LOGGER, ATC gate variant + ABAP_CLOUD_READINESS baseline, test approach (CDS test doubles), transport route (today's request S4HK903412 is local with no target) |
| Usage analysis (one-off) | 1–2 PD | SUSG/SCMON snapshots when Basis delivers them (usage.md) |
| Day rate | **DAY_RATE — not set** | parameter for a person: money cost = PD × DAY_RATE. No customer price is assumed here |

## 4. Estimate per unit

Columns: start → reachable (CR_DISCOVER), effort = baseline route in PD, optional A = rewrite to reach A (not in totals). Drivers name the counted components (section 2).

### 4.1 ON_STACK_LEVEL_A — automatic waves (target A)

| Unit | Cluster | Package(s) | Objects | Start → reachable | Drivers (counted) | Effort PD | Confidence (reason) |
|---|---|---|---|---|---|---|---|
| ZNOVA_FI_GL_ACCOUNTS | FI | ZNOVA_FI | CLAS ZCL_NOVA_FI_GL_ACCOUNTS | C → A | BASE + 2xSWAP: SKB1->I_GLACCOUNTINCOMPANYCODE, SKAT->I_GLACCOUNTTEXT (released A, read); 27 code lines | 2–3.5 | medium (successors released A read; field mapping (XOPVW, TXT50) not read) |
| ZNOVA_MM_MATERIAL | MM | ZNOVA_MM | CLAS ZCL_NOVA_MM_MATERIAL | C → A | BASE + SWAP: MARA->I_PRODUCT (released A); uses ZNOVA_DOC_KEY/ZNOVA_MATNR18 (unit ZNOVA_KEYS_DDIC, dependency); 31 code lines | 1.5–2.5 | high (one touchpoint, successor released A read, small source) |
| ZNOVA_MM_PURCHASING | MM | ZNOVA_MM | CLAS ZCL_NOVA_MM_PURCHASING | C → A | BASE + SWAP: EKKO->I_PURCHASEORDERAPI01; FOR ALL ENTRIES on a possibly empty table (reads all orders) | 1.5–2.5 | medium (behaviour with empty input must be decided for semantic equivalence) |
| ZNOVA_MM_STOCK | MM | ZNOVA_MM | CLAS ZCL_NOVA_MM_STOCK, INTF ZIF_NOVA_MM_STOCK | C → A | BASE + MEMBER + SWAP + NATIVE + TBV: EXEC SQL on MARD -> ABAP SQL on I_PRODUCTSTORAGELOCATIONBASIC; interface ZIF_NOVA_MM_STOCK | 2.75–5.5 | low (stock quantity (LABST) on the successor view not verified; another released stock view may be needed) |
| ZNOVA_SD_CUSTOMER | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_CUSTOMER | C → A | BASE + SWAP: KNA1 (2 reads)->I_CUSTOMER | 1.5–2.5 | medium (block fields AUFSD/SPERR mapping not read) |
| ZNOVA_SD_DOC_FLOW | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_DOC_FLOW | C → A | BASE + SWAP: VBFA->I_SDDOCUMENTMULTILEVELPROCFLOW | 1.5–2.5 | medium (document category codes (VBTYP_N 'M') mapping to verify) |
| ZNOVA_SD_ORDER_DAO | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_ORDER_DAO | C → A | BASE + 2xSWAP + SIG: VBAK, VBAP (SELECT *) -> I_SALESDOCUMENT, I_SALESDOCUMENTITEM; public types TYPE vbak/vbap re-typed (caller: pilot driver) | 2.5–5 | medium (signature change; only the pilot driver is a known caller) |
| ZNOVA_SD_PRICING | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_PRICING, INTF ZIF_NOVA_SD_PRICING | C → A | BASE + MEMBER + 2xSWAP + TBV: VBAK+KONV join -> I_SALESDOCUMENT + pricing element view; interface ZIF_NOVA_SD_PRICING | 2.75–5.5 | low (pricing element view fields TO VERIFY (challenge M2)) |
| ZNOVA_SD_TOP_CUSTOMERS | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_TOP_CUSTOMERS | C → A | BASE + SWAP + NATIVE: VBAK->I_SALESDOCUMENT; remove %_HINTS ORACLE | 2–3.5 | high (one touchpoint, successor released A read) |
| **Sum (9 units)** | | | | | | **18–33** | |

### 4.2 B_KEEP_PRIVATE — automatic waves (target B; A only with the optional rewrite)

| Unit | Cluster | Package(s) | Objects | Start → reachable | Drivers (counted) | Effort PD | Confidence (reason) | Optional A PD (conf.) |
|---|---|---|---|---|---|---|---|---|
| ZNOVA_SD_PRICE_LIST | SD | ZNOVA, ZNOVA_SD | TABL ZNOVA_PRCACHE, PROG ZNOVA_SD_PRICE_LIST | C → B | BASE + MEMBER + SWAP: MARA->I_PRODUCT; ZNOVA_PRCACHE (package ZNOVA) moves with it; classic report stays (B) | 1.75–3 | high (one touchpoint, released successor read) | 6–12 (low): application job + output channel for the agents' fixed-format file; file output in ABAP Cloud not verified (possible SAP BTP/document service) |
| ZNOVA_FI_DOC_REPORT | FI | ZNOVA_FI | PROG ZNOVA_FI_DOC_REPORT | C → B | BASE + 2xSWAP: BKPF, BSEG (SELECT *) -> I_JOURNALENTRY, I_OPERATIONALACCTGDOCITEM, explicit field lists | 2–3.5 | medium (field mapping not read) | 5–8 (low): RAP + Fiori elements object page (header + items) |
| ZNOVA_FI_PAYMENT_LIST | FI | ZNOVA_FI | PROG ZNOVA_FI_PAYMENT_LIST | C → B | BASE + SWAP + NATIVE: EXEC SQL cursor on BKPF -> ABAP SQL GROUP BY on I_JOURNALENTRY | 2–3.5 | medium (native SQL rewrite, field mapping not read) | 5–8 (low): RAP query + Fiori elements list with aggregation |
| ZNOVA_FI_YEAR_END_CLOSE | FI | ZNOVA_FI | PROG ZNOVA_FI_YEAR_END_CLOSE | C → B | BASE + SWAP + TBV: BKPF parked documents (BSTAT='V') -> I_JOURNALENTRY | 2–4 | low (coverage of parked documents by I_JOURNALENTRY not verified) | 4–7 (low): Fiori elements list or application job |
| ZNOVA_MM_UTIL | MM | ZNOVA_MM | FUGR ZNOVA_MM_UTIL | C → B | BASE + MEMBER + 2xSWAP + TBV: MARA->I_PRODUCT, MARD->stock view; CONVERSION_EXIT_MATN1_INPUT stays (classic API, caps at B); 2 FMs; uses ZNOVA_MATNR18 | 2.75–5.5 | low (stock quantity field coverage TO VERIFY; optional A not estimable (no released successor of the conversion exit evidenced)) | n/a (no A path evidenced) |
| ZNOVA_MM_GOODS_MVT_LIST | MM | ZNOVA_MM | PROG ZNOVA_MM_GOODS_MVT_LIST | C → B | BASE + 2xSWAP: MKPF/MSEG join -> I_MATERIALDOCUMENTHEADER_2/_ITEM_2 | 2–3.5 | medium (field mapping not read) | 5–8 (low): RAP + Fiori elements list report |
| ZNOVA_MM_INVENTORY_LIST | MM | ZNOVA_MM | PROG ZNOVA_MM_INVENTORY_LIST | C → B | BASE + SWAP: MARA->I_PRODUCT; ATC P1 performance finding fixed with the swap | 1.5–2.5 | high (one touchpoint, released successor read, 16 code lines) | 4–7 (low): Fiori elements list report |
| ZNOVA_MM_PO_UPLOAD | MM | ZNOVA_MM | PROG ZNOVA_MM_PO_UPLOAD | B → B | VERIFY: already B; read the API_STATE of BAPIMEPOSCHEDULE/X (provisional B, challenge M5) | 0.5–1 | medium (if the types are NOT_RELEASED the unit is C and needs EML (+2-4 PD, contingent, not in the range)) | 8–16 (low): EML on I_PURCHASEORDERTP_2 (schedule lines TO VERIFY) + replacement of GUI_UPLOAD (none released found: RAP/Fiori upload or SAP BTP, TO VERIFY) + report rewrite |
| ZNOVA_SD_ORDER_API | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_ORDER_API | B → B | VERIFY: already B; read the API_STATE of BAPISDH1/X, TLINE (provisional B) | 0.5–1 | medium (if the types are NOT_RELEASED the unit is C and needs EML (+2-4 PD, contingent, not in the range)) | 3–7 (low): EML on I_SALESORDERTP for the header change + replacement of READ_TEXT (none released found) |
| ZNOVA_SD_ORDER_ENTRY | SD | ZNOVA_SD | PROG ZNOVA_SD_ORDER_ENTRY | C → B | BASE + SWAP: VBAK->I_SALESDOCUMENT; dynpro 100 stays (B) | 1.5–2.5 | high (one touchpoint, released successor read) | 4–8 (low): new UI (Fiori elements object page) or a standard app (standard first not evidenced) |
| ZNOVA_SD_ORDER_MONITOR | SD | ZNOVA_SD | PROG ZNOVA_SD_ORDER_MONITOR | C → B | BASE + 2xSWAP: KNA1, VBAK -> I_CUSTOMER, I_SALESDOCUMENT; CL_SALV_TABLE stays (classic, B) | 2–3.5 | medium (field mapping not read; BINARY SEARCH on an unsorted table to keep or fix (equivalence)) | 5–8 (low): Fiori elements list/analytical list |
| ZNOVA_SD_ORDER_UPLOAD | SD | ZNOVA_SD | PROG ZNOVA_SD_ORDER_UPLOAD | C → B | BASE + EML + VERIFY: BAPI_SALESORDER_CREATEFROMDAT2 (C) -> EML on I_SALESORDERTP (released A) to reach B; GUI_UPLOAD and report stay; BAPI types read | 3.5–6.5 | low (create coverage of I_SALESORDERTP TO VERIFY) | 6–12 (low): upload through RAP/Fiori or job with a file source (TO VERIFY; possible SAP BTP) |
| ZNOVA_SD_PRICING_REPORT | SD | ZNOVA_SD | PROG ZNOVA_SD_PRICING_REPORT | C → B | BASE + 2xSWAP + TBV: VBAK, KONV -> I_SALESDOCUMENT + pricing element view | 2.5–5 | low (pricing element view fields TO VERIFY (challenge M2)) | 5–8 (low): RAP + Fiori elements list report |
| **Sum (13 units)** | | | | | | **24.5–45** | | **60–109** (12 units) |

### 4.3 ANY_TO_RESEARCH — single cases (route decided by a person)

| Unit | Cluster | Package(s) | Objects | Start → reachable | Drivers (counted) | Effort PD | Confidence (reason) | Optional A PD (conf.) |
|---|---|---|---|---|---|---|---|---|
| ZNOVA_FI_POSTING | FI | ZNOVA_FI | TTYP ZNOVA_TT_ACCCR, TTYP ZNOVA_TT_ACCGL, FUGR ZNOVA_FI_POSTING | C → Unknown | SPIKE_N + BASE + EML + 2xMEMBER: BAPI_ACC_DOCUMENT_POST/CHECK (C), BAPIACCR09/GL09 NOT_RELEASED, no successor evidenced; range = a released posting BO found and used by EML, TTYPs re-typed | 4.5–8.5 | low (no successor evidenced: if none exists the unit stays C (governed exception) and only the research part applies) | – |
| ZNOVA_FI_CREDIT_EXPOSURE | FI | ZNOVA_FI | CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE | C → Unknown | SPIKE_N + BASE + SWAP + TBV: KNKK (classic credit data), successor not evidenced | 3–6 | low (no successor read; data model change possible) | – |
| ZNOVA_FI_CUSTOMER_ITEMS | FI | ZNOVA_FI | CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS, INTF ZIF_NOVA_FI_ITEMS | C → Unknown | SPIKE_C + BASE + MEMBER + 2xSWAP: BSID/BSAD -> I_OPERATIONALACCTGDOCITEM (released A, read) with clearing status; class reaches A if confirmed | 2.75–5 | medium (candidate read; open/cleared semantics TO VERIFY) | – |
| ZNOVA_FI_DUNNING_NOTES | FI | ZNOVA_FI | PROG ZNOVA_FI_DUNNING_NOTES | D → Unknown | SPIKE_N + BASE + SWAP + DRED: D: UPDATE BKPF-XBLNR -> released API or standard (none evidenced) + BSID swap | 5.5–12.5 | low (D write-back, no released write path evidenced) | 4–7 (low): report rewrite (Fiori elements or job) |
| ZNOVA_FI_OPEN_ITEMS | FI | ZNOVA_FI | PROG ZNOVA_FI_OPEN_ITEMS | C → Unknown | SPIKE_C + BASE + SWAP: BSIS -> I_OPERATIONALACCTGDOCITEM candidate; report reaches B | 2–3.5 | medium (candidate read; GL open-item semantics TO VERIFY) | 4–7 (low): Fiori elements list report |
| ZNOVA_FI_VENDOR_AGING | FI | ZNOVA_FI | PROG ZNOVA_FI_VENDOR_AGING | C → Unknown | SPIKE_C + BASE + 2xSWAP: BSIK/BSAK -> I_OPERATIONALACCTGDOCITEM candidate; report reaches B | 2.5–4.5 | medium (candidate read; vendor open/cleared semantics TO VERIFY) | 5–8 (low): Fiori elements analytical list (standard aging app not evidenced) |
| ZNOVA_MM_VALUATION | MM | ZNOVA_MM | CLAS ZCL_NOVA_MM_VALUATION | C → Unknown | SPIKE_N + BASE + SWAP + TBV: MBEW, no successor read | 3–6 | low (no successor read) | – |
| ZNOVA_MM_MASS_CHANGE | MM | ZNOVA_MM | PROG ZNOVA_MM_MASS_CHANGE | Unknown → Unknown | SPIKE_N + BASE + EML: BDC on MM02 screens (SAPLMGMM 0060/0070/4004) -> EML on a released product BO (not searched) or standard mass maintenance (then retirement) | 4–7.5 | low (Unknown start level; product BO not searched) | 4–7 (low): report rewrite (Fiori elements action or job) |
| ZNOVA_MM_MATERIAL_LABELS | MM | ZNOVA_MM | PROG ZNOVA_MM_MATERIAL_LABELS | C → Unknown | SPIKE_N + BASE + 2xSWAP: MARD, MAKT -> released views (MAKT successor not read); print list stays B | 3–5.5 | low (MAKT successor not read) | 6–12 (low): label output through output management/form |
| ZNOVA_SD_RFC | SD | ZNOVA_SD | TABL ZNOVA_S_COND, FUGR ZNOVA_SD_RFC | C → Unknown | SPIKE_N + BASE + MEMBER + 2xSWAP + TBV + EXPO: VBAK, KONV swap + exposure for the e-shop middleware: custom RAP/OData service on stack (TO VERIFY) or side-by-side on SAP BTP (not verified) | 6.75–15.5 | low (consumer and exposure path open; pricing element fields TO VERIFY; may reach A only with an SAP BTP extension (not verified)) | – |
| ZNOVA_SD_EXIT | SD | ZNOVA_SD | FUGR ZNOVA_SD_EXIT | C → A | SPIKE_C + BASE + SWAP + BADI: released BAdI SD_SLS_CHECK_BEFORE_SAVE (A, read) + KNA1->I_CUSTOMER; uses ZNOVA_LOGGER (A) | 3–5.5 | medium (caller not established: with no caller it becomes a retirement candidate) | – |
| ZNOVA_SD_BILLING_RUN | SD | ZNOVA_SD | PROG ZNOVA_SD_BILLING_RUN | D → Unknown | SPIKE_N + BASE + SWAP + DRED: D: UPDATE VBRK-ZUONR -> released API or standard copy control (none evidenced) + VBRK->I_BILLINGDOCUMENTBASIC | 5.5–12.5 | low (D write-back, no released write path evidenced) | 4–7 (low): report rewrite (job) |
| ZNOVA_SD_CREDIT_CHECK | SD | ZNOVA_SD | PROG ZNOVA_SD_CREDIT_CHECK | C → Unknown | SPIKE_N + BASE + SWAP + TBV: KNKK, successor not evidenced | 3–6 | low (no successor read) | 4–7 (low): Fiori elements list or job |
| ZNOVA_SD_DELIVERY_DUE | SD | ZNOVA_SD | PROG ZNOVA_SD_DELIVERY_DUE | C → Unknown | SPIKE_C + BASE + 2xSWAP: VBAP, VBUP -> I_SALESDOCUMENTITEM (released A, read) | 2.5–4.5 | medium (status field coverage TO VERIFY) | 4–7 (low): Fiori elements list report |
| ZNOVA_SD_ORDER_STATUS | SD | ZNOVA_SD | PROG ZNOVA_SD_ORDER_STATUS | C → Unknown | SPIKE_C + BASE + 3xSWAP: VBAK, VBUK, VBUP -> I_SALESDOCUMENT/_ITEM status fields | 3–5.5 | medium (status field coverage TO VERIFY) | 4–7 (low): Fiori elements list report |
| ZNOVA_SD_OUTPUT_MONITOR | SD | ZNOVA_SD | PROG ZNOVA_SD_OUTPUT_MONITOR | C → Unknown | SPIKE_N + BASE + SWAP + TBV: NAST, successor not evidenced (output management model TO VERIFY) | 3–6 | low (no successor read) | 4–7 (low): Fiori elements list report |
| ZNOVA_USAGE_TOOLING | TOOLS | ZNOVA_TOOLS | CLAS ZCL_NOVA_USAGE_DRIVER, PROG ZNOVA_USAGE_DRIVER, PROG ZNOVA_USAGE_JOB | C → Unknown | SPIKE_C + BASE + 2xMEMBER + SIZE + DYN + APJ: Nova pilot tooling: ZCL_NOVA_USAGE_DRIVER 251 code lines + 2 reports; syntax error L221, dynamic calls; JOB_OPEN/CLOSE -> CL_APJ_RT_API (A) | 6–11.5 | low (a person may exclude it as pilot tooling (then decommissioning 0.5-1 PD); calls ~35 perimeter objects dynamically, so it follows all their signature changes) | – |
| ZNOVA_PILOT_PREFLIGHT | TOOLS | ZNOVA_TOOLS | PROG ZNOVA_PILOT_PREFLIGHT | C → Unknown | SPIKE_C + BASE + 3xSWAP + TBV: Nova pilot tooling: DD02L, TFDIR, TADIR -> I_CUSTABAPOBJDIRECTORYENTRY (read A); DD02L/TFDIR no successor read | 3.5–7 | low (pilot tooling, a person may exclude it) | – |
| **Sum (18 units)** | | | | | | **66.5–133** | | **43–76** (10 units) |

### 4.4 A_RETAIN — already A (no effort)

| Unit | Cluster | Package | Objects | Start → reachable | Effort PD | Confidence | Note |
|---|---|---|---|---|---|---|---|
| ZNOVA_KEYS_DDIC | CORE | ZNOVA | DOMA ZNOVA_DOC_KEY, DOMA ZNOVA_MATNR18, DTEL ZNOVA_DOC_KEY, DTEL ZNOVA_MATNR18 | A → A | 0 | high | used by ZNOVA_MM_MATERIAL (W2), ZNOVA_MM_UTIL and ZNOVA_PRCACHE (W4), ZNOVA_OB_UNUSED_RFC; optional language version switch 0.25–0.5 PD |
| ZNOVA_MATKEY_DDIC | CORE | ZNOVA | TTYP ZNOVA_TT_MATKEY, TABL ZNOVA_S_MATKEY | A → A | 0 | high | no caller in the perimeter (signal only); optional language version switch 0.25–0.5 PD |
| ZNOVA_LOGGER | CORE | ZNOVA | DOMA ZNOVA_RUN_STATUS, DTEL ZNOVA_RUN_ID, DTEL ZNOVA_RUN_STATUS, TABL ZNOVA_RUNLOG, CLAS ZCL_NOVA_LOGGER, INTF ZIF_NOVA_LOGGER | A → A | 0 | high | used by ZNOVA_SD_EXIT (single case); optional language version switch 0.25–0.5 PD |
| ZNOVA_FI_JOURNAL_READER | FI | ZNOVA_FI | CLAS ZCL_NOVA_FI_JOURNAL_READER | A → A | 0 | high | reads I_JOURNALENTRY; optional language version switch 0.25–0.5 PD |
| ZNOVA_SD_ORDER_READER | SD | ZNOVA_SD | CLAS ZCL_NOVA_SD_ORDER_READER | A → A | 0 | high | reads I_SALESDOCUMENTITEM; optional language version switch 0.25–0.5 PD |

### 4.5 ANY_TO_REMOVED — retirement candidates (decommissioning line, not refactoring)

Signals from code/comments/package text only: **no usage data** (docs/program/usage.md, SCMON/SUSG inactive). No caller in the perimeter by mirror text search, not named by the pilot driver (challenge, 'What checks out').

| Unit | Cluster | Objects | Start → reachable if kept | Decommissioning drivers | Effort PD | Confidence | Note |
|---|---|---|---|---|---|---|---|
| ZNOVA_MM_MVT_TEXT_FIX | MM | PROG ZNOVA_MM_MVT_TEXT_FIX | D → Unknown | 1 PROG, D (UPDATE MSEG); header 'one-off correction after the inventory 2010' | 0.5–1 | medium | if kept: D redesign ~4-9 PD (contingent, not in totals) |
| ZNOVA_OB_EDI | OBSOLETE | TABL ZNOVA_OBEDILOG, FUGR ZNOVA_OB_EDI, CLAS ZCL_NOVA_OB_EDI_MAPPER, INTF ZIF_NOVA_OB_EDI_FORMAT, PROG ZNOVA_OB_EDI_EXPORT | C → Unknown | 5 objects (FUGR, CLAS, INTF, PROG, TABL ZNOVA_OBEDILOG with data): 0.5-1 + 4 x 0.25-0.5 + decision on the log data 0.5-1 | 2–4 | medium | portal switched off 2019 (header) |
| ZNOVA_OB_UNUSED_RFC | OBSOLETE | FUGR ZNOVA_OB_UNUSED_RFC | C → Unknown | 1 FUGR, remote-enabled: 0.5-1 + check of the external consumer (RFC destination ACME_WMS_OLD) 0.5-1 | 1–2 | low | possible external consumer |
| ZNOVA_OB_OLD_PRICING | OBSOLETE | CLAS ZCL_NOVA_OB_OLD_PRICING | C → A | 1 CLAS, 'replaced in 2017 by ZCL_NOVA_SD_PRICING' | 0.5–1 | medium | no caller in the perimeter |
| ZNOVA_OB_KONV_FIX_2014 | OBSOLETE | PROG ZNOVA_OB_KONV_FIX_2014 | D → Unknown | 1 PROG, D (UPDATE KONV), one-off repair 2014 | 0.5–1 | medium | if kept: D redesign ~4-9 PD (contingent, not in totals) |
| ZNOVA_OB_MATNR_CONVERT | OBSOLETE | PROG ZNOVA_OB_MATNR_CONVERT | C → B | 1 PROG, 2002 marketing catalogue | 0.5–1 | medium | – |
| ZNOVA_OB_MIGRATION_1999 | OBSOLETE | PROG ZNOVA_OB_MIGRATION_1999 | C → B | 1 PROG, 1999 data migration (EXEC SQL) | 0.5–1 | medium | – |
| ZNOVA_OB_STATUS_REPAIR | OBSOLETE | PROG ZNOVA_OB_STATUS_REPAIR | C → Unknown | 1 PROG, 2003 support tool | 0.5–1 | medium | – |
| ZNOVA_OB_TEST_JSB | OBSOLETE | PROG ZNOVA_OB_TEST_JSB | A → A | 1 PROG, 'test program - do not transport', 3 statements | 0.25–0.5 | medium | – |
| **Sum (9 units, 13 objects)** | | | | | **6.25–12.5** | | + decommissioning wave overhead 1–2 = **7.25–14.5 PD** |

Confidence of the effort is medium; confidence of the **retirement decision** is low until usage data exists: each candidate is a decision of a person (owner confirmation), and a candidate that turns out to be used goes back to a refactoring route (contingent effort noted for the D units).

## 5. Sums

### 5.1 Per cluster (cluster = functional domain of the unit; CORE = shared DDIC/logger in ZNOVA, OBSOLETE = ZNOVA_OBSOLETE, TOOLS = Nova pilot tooling in ZNOVA_TOOLS)

| Cluster | Units | A_RETAIN | Waves | Single cases | Retirement | Effort planned PD | Decommissioning PD | Optional A PD |
|---|---|---|---|---|---|---|---|---|
| CORE | 3 | 3 | 0 | 0 | 0 | 0–0 | 0–0 | 0–0 |
| FI | 11 | 1 | 4 | 6 | 0 | 28.25–54.5 | 0–0 | 27–45 |
| MM | 11 | 0 | 7 | 3 | 1 | 22.5–42 | 0.5–1 | 27–50 |
| SD | 19 | 1 | 11 | 7 | 0 | 48.75–96 | 0–0 | 49–90 |
| TOOLS | 2 | 0 | 0 | 2 | 0 | 9.5–18.5 | 0–0 | 0–0 |
| OBSOLETE | 8 | 0 | 0 | 0 | 8 | 0–0 | 5.75–11.5 | 0–0 |
| **Total** | **54** | 5 | 22 | 18 | 9 | **109–211** | **6.25–12.5** | **103–185** |

### 5.2 Per package (unit counted once, in the package of its main object; ZNOVA_SD_PRICE_LIST counted in ZNOVA_SD, it also touches ZNOVA)

| Package | Units | Effort planned PD | Decommissioning PD | Optional A PD |
|---|---|---|---|---|
| ZNOVA_STR | 0 | 0–0 | 0–0 | 0–0 |
| ZNOVA | 3 | 0–0 | 0–0 | 0–0 |
| ZNOVA_FI | 11 | 28.25–54.5 | 0–0 | 27–45 |
| ZNOVA_MM | 11 | 22.5–42 | 0.5–1 | 27–50 |
| ZNOVA_SD | 19 | 48.75–96 | 0–0 | 49–90 |
| ZNOVA_OBSOLETE | 8 | 0–0 | 5.75–11.5 | 0–0 |
| ZNOVA_TOOLS | 2 | 9.5–18.5 | 0–0 | 0–0 |
| ZNOVA_CLEAN | 0 | 0–0 | 0–0 | 0–0 |

### 5.3 Per starting level (unit level of CR_DISCOVER)

| Start level | Units | of which planned | Effort planned PD | Retirement units | Decommissioning PD | Optional A PD |
|---|---|---|---|---|---|---|
| A | 6 | 0 | 0–0 | 1 | 0.25–0.5 | 0–0 |
| B | 2 | 2 | 1–2 | 0 | 0–0 | 11–23 |
| C | 41 | 35 | 93–176.5 | 6 | 5–10 | 80–141 |
| D | 4 | 2 | 11–25 | 2 | 1–2 | 8–14 |
| Unknown | 1 | 1 | 4–7.5 | 0 | 0–0 | 4–7 |
| **Total** | **54** | 40 | **109–211** | 9 | **6.25–12.5** | **103–185** |

Reachable level after the baseline route (planned units): A 10, B 13, Unknown 17 (CR_DISCOVER values; ZNOVA_SD_EXIT is A once its route is decided).

### 5.4 Per route

| Route | Kind | Units | Objects | Effort PD (units) | + overhead | Cost of the route PD | Optional A PD |
|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A | automatic waves (W1, W2) | 9 | 11 | 18–33 | 2 waves × 2–3 | **22–39** | – |
| B_KEEP_PRIVATE | automatic waves (W3–W5) | 13 | 14 | 24.5–45 | 3 waves × 2–3 | **30.5–54** | 60–109 |
| ANY_TO_RESEARCH | single cases | 18 | 24 | 66.5–133 | included (SPIKE + BASE) | **66.5–133** | 43–76 |
| ANY_TO_REMOVED | retirement (decommissioning) | 9 | 13 | 6.25–12.5 | 1 wave × 1–2 | **7.25–14.5** | – |
| A_RETAIN | none | 5 | 14 | 0 | – | 0 | – |
| Program one-off | setup + usage analysis | – | – | – | – | **4–8** | – |
| **Total** | | **54** | **76** | | | **130.25–248.5** | **103–185** |

Sensitivity (decisions that move the volumes): if a person excludes the Nova pilot tooling (ZNOVA_USAGE_TOOLING, ZNOVA_PILOT_PREFLIGHT) from the program, UNITS_PLANNED becomes 38 and the planned effort 99.5–192.5 PD (+ about 1–2 PD of decommissioning). If ZNOVA_SD_ORDER_API and ZNOVA_MM_PO_UPLOAD turn out C (BAPI types not released, challenge M5), add 2–4 PD each. If single cases end in retirement or standard, their effort falls to the SPIKE plus decommissioning.

## 6. Cost and time per route (from the wave parameters)

Time = working days of effort divided by the staffing of the stream (no calendar dates, no waiting time for decisions, approvals or business tests). Money cost = PD × DAY_RATE (not set).

### 6.1 Wave plan (dependency-aware)

| Wave | Route | Units | Effort PD | Cost PD (+overhead) | Duration WD (2 devs) | Stream | Starts after | Why grouped |
|---|---|---|---|---|---|---|---|---|
| W1 | ON_STACK_LEVEL_A | ZNOVA_SD_CUSTOMER, ZNOVA_SD_DOC_FLOW, ZNOVA_SD_ORDER_DAO, ZNOVA_SD_TOP_CUSTOMERS, ZNOVA_SD_PRICING | 10.25–19 | 12.25–22 | 6.13–11 | 1 | W0 (setup) | SD classes; ZNOVA_SD_PRICING builds the KONV -> pricing element mapping reused by W5 |
| W2 | ON_STACK_LEVEL_A | ZNOVA_FI_GL_ACCOUNTS, ZNOVA_MM_MATERIAL, ZNOVA_MM_PURCHASING, ZNOVA_MM_STOCK | 7.75–14 | 9.75–17 | 4.88–8.5 | 2 | W0 (setup; ZNOVA_KEYS_DDIC usable from ABAP Cloud) | FI/MM classes; ZNOVA_MM_STOCK builds the MARD -> stock view mapping reused by ZNOVA_MM_UTIL in W4 |
| W3 | B_KEEP_PRIVATE | ZNOVA_FI_DOC_REPORT, ZNOVA_FI_PAYMENT_LIST, ZNOVA_FI_YEAR_END_CLOSE, ZNOVA_MM_GOODS_MVT_LIST, ZNOVA_MM_INVENTORY_LIST | 9.5–17 | 11.5–20 | 5.75–10 | 1 | W1 | FI/MM reports, table -> view swaps |
| W4 | B_KEEP_PRIVATE | ZNOVA_MM_UTIL, ZNOVA_MM_PO_UPLOAD, ZNOVA_SD_PRICE_LIST, ZNOVA_SD_ORDER_ENTRY, ZNOVA_SD_ORDER_MONITOR | 8.5–15.5 | 10.5–18.5 | 5.25–9.25 | 2 | W2 (stock mapping) | MM/SD; ZNOVA_SD_PRICE_LIST with ZNOVA_PRCACHE (package ZNOVA) in the same wave |
| W5 | B_KEEP_PRIVATE | ZNOVA_SD_ORDER_API, ZNOVA_SD_ORDER_UPLOAD, ZNOVA_SD_PRICING_REPORT | 6.5–12.5 | 8.5–15.5 | 4.25–7.75 | 2 | W4 and W1 (pricing element mapping) | SD units on I_SALESORDERTP and the pricing element views |

Dependencies used (mirror text search and discover evidence): ZNOVA_KEYS_DDIC (A_RETAIN) is used by ZNOVA_MM_MATERIAL, ZNOVA_MM_UTIL, ZNOVA_PRCACHE → its language version/usability from ABAP Cloud is settled in W0 (setup) before W2/W4 (TO VERIFY whether required). ZNOVA_LOGGER (A) is used by ZNOVA_SD_EXIT. Interface + class pairs (ZIF/ZCL) are one unit. ZNOVA_SD_PRICING (W1) and ZNOVA_SD_PRICING_REPORT (W5) share the pricing-element mapping; ZNOVA_SD_ORDER_API and ZNOVA_SD_ORDER_UPLOAD share I_SALESORDERTP (W5). ZNOVA_USAGE_TOOLING calls ~35 perimeter objects dynamically: if kept, it goes last, after all signature changes (e.g. ZNOVA_SD_ORDER_DAO). No other cross-unit call in the perimeter.

### 6.2 Cost and time per route

| Route | Cost PD | Staffing | Time WD (route alone) | In the combined plan |
|---|---|---|---|---|
| ON_STACK_LEVEL_A | 22–39 | 2 waves in parallel × 2 devs | 6.13–11 | W1 ∥ W2 |
| B_KEEP_PRIVATE | 30.5–54 | 2 streams × 2 devs | 10–17.75 (W3+W5 ∥ W4) | W3 after W1; W4, W5 after W2 |
| Automatic waves together | 52.5–93 | 2 streams × 2 devs (4 devs) | **14.38–25.5** | stream 1: W1→W3 = 11.88–21; stream 2: W2→W4→W5 = 14.38–25.5 |
| Single cases | 66.5–133 | 1 stream × 2 devs | 33.25–66.5 | in parallel with the waves if staffed (a 3rd stream), each case after its route decision |
| Retirement | 7.25–14.5 | 1 dev | 7.25–14.5 | after the usage analysis; independent of the waves |
| Program one-off | 4–8 | – | – | setup before W1/W2; usage analysis before retirement |
| **Program, baseline route** | **130.25–248.5** | | | critical path = the longer of the waves (14.38–25.5 WD) and the single cases (33.25–66.5 WD), after setup |
| Optional A rewrite (reports) | 103–185 | to be planned as extra waves | – | only if a person chooses A over B for the reports |

## 7. Decommissioning line (retirement candidates)

9 units / 13 objects (ZNOVA_MM_MVT_TEXT_FIX and the 8 ZNOVA_OB_* units): decommissioning **6.25–12.5 PD + 1–2 PD wave overhead = 7.25–14.5 PD**, plus the usage analysis 1–2 PD (one-off, shared). For the roadmap: a separate decommissioning program ('Crea decommissioning'), started only after SUSG/SCMON evidence and owner confirmation; ZNOVA_OB_UNUSED_RFC also needs the RFC destination ACME_WMS_OLD / external consumer checked; ZNOVA_OB_EDI includes the decision on the data in ZNOVA_OBEDILOG. Not estimated as refactoring.

## 8. SAP BTP

No unit is evidenced to need an extension on SAP BTP. Open where the exposure or a file/upload channel is involved (not verified, stated in the unit): ZNOVA_SD_RFC (e-shop consumer: on-stack RAP/OData service or side-by-side on SAP BTP); for the optional A rewrite only, ZNOVA_SD_PRICE_LIST (file output), ZNOVA_SD_ORDER_UPLOAD and ZNOVA_MM_PO_UPLOAD (GUI_UPLOAD has no released replacement found). Nova ARC-1 reports ui5repo/FLP disabled (discover landscape): the deployment path of Fiori elements apps for the optional rewrite is TO VERIFY.

## 9. What lowers the confidence (missing evidence)

1. No skill/WORKFLOW/DECISION_MATRIX: method and rates by hand, not calibrated on team history (all rates ASSUMPTION).
2. ATC: ABAP_CLOUD_READINESS not run; the check list of Z_CLEAN_CORE not readable (discover-raw/atc-summary.md) — more findings may appear, mostly on DDIC.
3. Successor field coverage not read: pricing element views for KONV (ZNOVA_SD_PRICING, ZNOVA_SD_PRICING_REPORT, ZNOVA_SD_RFC), stock quantities on I_PRODUCTSTORAGELOCATIONBASIC (ZNOVA_MM_STOCK, ZNOVA_MM_UTIL), parked documents in I_JOURNALENTRY (ZNOVA_FI_YEAR_END_CLOSE), VBUK/VBUP status fields (ZNOVA_SD_ORDER_STATUS, ZNOVA_SD_DELIVERY_DUE), I_OPERATIONALACCTGDOCITEM for open/cleared items (FI single cases).
4. No successor read at all: KNKK, MBEW, MAKT, NAST, DD02L/TFDIR, BAPI_ACC_DOCUMENT_POST, product BO for MM02, write paths for BKPF-XBLNR and VBRK-ZUONR.
5. BAPI structure release state not read (challenge M5): ZNOVA_SD_ORDER_API, ZNOVA_MM_PO_UPLOAD, ZNOVA_SD_ORDER_UPLOAD may be C.
6. Report A path (ABAP Cloud statement list, RAP/Fiori elements, CL_APJ_RT_API) not verified in detail: the optional A ranges are low confidence.
7. No usage data (usage.md): retirement candidates unconfirmed; more units may be retireable (only the pilot driver calls ~35 objects); the single cases with no known caller (ZNOVA_SD_EXIT) may become retirement.
8. No ABAP Unit tests in the mirror: equivalence tests are built from scratch (inside BASE).
9. Transport route not established (request S4HK903412 local, no target); package responsible and business owners not established.
10. CC_POTENTIAL_REVIEW (A-02) pending: a LOWERED or PERSON answer changes route and effort of that unit.

## 10. Open points for a person / the Lead

- Set the wave parameters (units per wave, overhead, parallel waves, developers) and DAY_RATE, or confirm the ASSUMPTIONS above; the numbers re-sum from estimate-model.json.
- Decide whether the Nova pilot tooling (ZNOVA_USAGE_TOOLING, ZNOVA_PILOT_PREFLIGHT) is in the refactoring scope.
- Decide per report whether B (baseline) is the target or the optional A rewrite is wanted.
- Single-case route decisions (18 units), retirement confirmations (9 units) after usage data.

## 11. Files written by this step

- docs/program/estimate/summary.md (this file)
- docs/program/estimate/estimate-model.json (rates, parameters, unit components: the reproducible model)
- section '## Estimate (CR_ESTIMATE)' appended to each package file docs/program/estimate/<package>.md
- docs/program/objects.json: per object effortLowPD, effortHighPD, effortScope, confidence (+ optionalALowPD/optionalAHighPD); the unit effort is on the **main object of the unit** (first PROG/CLAS/FUGR, else first object; effortScope UNIT, UNIT_DECOMMISSIONING or UNIT_NONE), the other members carry 0 with effortScope 'IN_UNIT <main object>', so a sum over objects equals the sum over units (planned 109–211 + decommissioning 6.25–12.5 = 115.25–223.5 PD). Existing fields unchanged.
