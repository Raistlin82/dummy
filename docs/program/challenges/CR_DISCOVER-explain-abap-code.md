# CR_DISCOVER — challenge review (challenger: explain-abap-code)

Reviewer: read-only. Method: all ABAP sources of the mirror (/workspace/dummy/.nova-work/abap-mirror/S4H/src, 90 files, every source object and include) read against docs/program/objects.json, estimate/*.md, discover-raw/atc-summary.md, touchpoints.json, followup.md, research/CR_DISCOVER-answers.md. Callers checked with a text search of every object name in the mirror. No documentation searched, nothing changed, no git.

## What checks out
- Spot-checked in every package (in practice all objects): ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_SD, ZNOVA_OBSOLETE, ZNOVA_TOOLS. ZNOVA_STR and ZNOVA_CLEAN have no object in the mirror: consistent with the register.
- ATC line numbers attributed to objects match the source (ZNOVA_FI_OPEN_ITEMS L15 BSIS; ZNOVA_FI_VENDOR_AGING L23 BSIK, L44 BSAK; ZNOVA_FI_PAYMENT_LIST L18/28/43 EXEC SQL; billing run f01 L22 UPDATE VBRK; Z_NOVA_SD_CHECK_ORDER func L18 KNA1).
- All four D units are real direct writes to SAP tables: ZNOVA_FI_DUNNING_NOTES UPDATE BKPF (znova_fi_dunning_notes.prog.abap:30), ZNOVA_SD_BILLING_RUN UPDATE VBRK (znova_sd_billing_run_f01.prog.abap:22), ZNOVA_MM_MVT_TEXT_FIX UPDATE MSEG (znova_mm_mvt_text_fix.prog.abap:22), ZNOVA_OB_KONV_FIX_2014 UPDATE KONV (znova_ob_konv_fix_2014.prog.abap:16). A search of every UPDATE/INSERT/MODIFY/DELETE finds no other write to an SAP table (the others hit ZNOVA_RUNLOG and ZNOVA_OBEDILOG, customer tables). No D missing, none wrong.
- No ENHANCEMENT, IN PROGRAM, GENERATE/INSERT REPORT, SYSTEM-CALL or SAP include modification in any source: no implicit enhancement or modification missed. The only user-exit link is the comment in Z_NOVA_SD_CHECK_ORDER (func:12-13), correctly recorded as "caller not established".
- The only Unknown unit (ZNOVA_MM_MASS_CHANGE) is Unknown for a real reason (CALL TRANSACTION has no level) and is never D. See M3 for what it lacks.
- No clone of SAP standard seen in the sources (small, own layout, no SAP include or PERFORM IN PROGRAM). Agree with clones.md.
- Retirement candidates (ZNOVA_MM_MVT_TEXT_FIX and all ZNOVA_OB_*): none is referenced by another object of the perimeter nor by the plan table of ZCL_NOVA_USAGE_DRIVER (zcl_nova_usage_driver.clas.abap:83-188). Only the EDI chain references itself (ZNOVA_OB_EDI_EXPORT -> Z_NOVA_OB_EDI_BUILD/SEND -> ZCL_NOVA_OB_EDI_MAPPER, ZNOVA_OBEDILOG). So "unused-looking" holds inside the perimeter; production use stays unevidenced, as the output says.
- Counts in discover-summary.md agree with objects.json (54 units, 76 objects; routes 14/20/24/5/13 objects).

## Findings

### H1 — HIGH — reachable A for classic reports and a dynpro program is asserted without evidence
- Objects: ZNOVA_FI_DOC_REPORT, ZNOVA_FI_PAYMENT_LIST, ZNOVA_FI_YEAR_END_CLOSE, ZNOVA_MM_GOODS_MVT_LIST, ZNOVA_MM_INVENTORY_LIST, ZNOVA_SD_ORDER_ENTRY, ZNOVA_SD_PRICE_LIST, ZNOVA_SD_PRICING_REPORT (all ON_STACK_LEVEL_A, reachable A).
- Output says: reachable A, "Table reads with a released successor only"; alternatives: "released successors work on stack in ABAP Cloud ... Level B: fallback only, A is reachable".
- Code shows: executable reports with PARAMETERS/SELECT-OPTIONS, WRITE lists, INITIALIZATION and classic Open SQL (e.g. znova_fi_doc_report.prog.abap:9-38, znova_mm_inventory_list.prog.abap:9-30). ZNOVA_SD_ORDER_ENTRY is a dynpro program: CALL SCREEN 100 with PBO/PAI modules (znova_sd_order_entry.prog.abap:16-39). A view swap removes only the P2 message; the report/list/dynpro technology stays. The output caps ZNOVA_SD_ORDER_MONITOR at B because of CL_SALV_TABLE (classic UI) but applies no cap to WRITE lists or dynpro in the other programs: inconsistent rule. The only A evidence (research Q4) says ABAP Cloud has a restricted language version with released APIs only; nothing says reports or dynpro are allowed in it.
- Correction: do not present A as reachable by view swap. Set levelReachable to Unknown / "TO VERIFY: report and dynpro technology must be re-implemented (class + job, released UI) to reach A", or B for the swap and A only with a rewrite (ORDER_ENTRY needs a new UI, a different effort). See Q1.

### M1 — MEDIUM — "released successor" taken from the successor column, release state of the successor not read
- Units: ZNOVA_FI_GL_ACCOUNTS (I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE), ZNOVA_MM_PURCHASING (I_PURCHASEORDERAPI01), ZNOVA_MM_STOCK and ZNOVA_OB_UNUSED_RFC (I_PRODUCTSTORAGELOCATIONBASIC), ZNOVA_MM_GOODS_MVT_LIST (I_MATERIALDOCUMENTHEADER_2/_ITEM_2), ZNOVA_SD_CUSTOMER and ZNOVA_OB_MIGRATION_1999 (I_CUSTOMER), ZNOVA_SD_DOC_FLOW (I_SDDOCUMENTMULTILEVELPROCFLOW).
- Output says: "released successors (...) work on stack in ABAP Cloud"; method: "touchpoint that has an evidenced released successor".
- Evidence: research second lookup names these views only in the "successor" column of the TABL rows. The DDLS rows with state "released" cover only I_JOURNALENTRY, I_SALESDOCUMENTITEM, I_SALESDOCUMENT, I_PRODUCT, I_OPERATIONALACCTGDOCITEM, I_SLSPRCGCONDITIONRECORD, I_SALESORDERTP.
- Correction: read the release state of those views and cite it, or mark reachable A as "successor named, release state not read".

### M2 — MEDIUM — KONV -> I_SLSPRCGCONDITIONRECORD is not shown to be like-for-like for the document pricing read
- Units: ZNOVA_SD_PRICING (+ZIF_NOVA_SD_PRICING), ZNOVA_SD_PRICING_REPORT (both ON_STACK, A), ZNOVA_SD_RFC (A), ZNOVA_OB_OLD_PRICING (A), ZNOVA_OB_EDI (KONV part).
- Code shows: they read the pricing result of an order document: join VBAK-KNUMV = KONV-KNUMV and use KPOSN, KSCHL, KWERT per item (zcl_nova_sd_pricing.clas.abap:11-16, 19-24; znova_sd_pricing_report.prog.abap:31-44; znova_sd_rfc.z_nova_sd_get_order_price.func.abap:25-30; zcl_nova_ob_old_pricing.clas.abap:13-16). I_SLSPRCGCONDITIONRECORD is the dataset's named successor of KONV, but by its name it is the condition-record view; that it returns KWERT by KNUMV/KPOSN is not evidenced. ZNOVA_PILOT_PREFLIGHT:23 lists PRCD_ELEMENTS next to KONV, a hint that the document-level source is another object.
- Correction: do not count it as an evidenced equivalent; set reachable Unknown / TO VERIFY or add the document pricing-element source with its release state. See Q3.

### M3 — MEDIUM — ZNOVA_MM_MASS_CHANGE: touchpoints incomplete, provisional level B unsupported
- Output says: touchpoint TRAN MM02 only; provisionalWorstKnownLevel B.
- Code shows: batch input on SAP dynpros by hard-coded screen and field names: SAPLMGMM 0060/0070/4004, RMMG1-MATNR, MSICHTAUSW-KZSEL(01), MARA-MATKL (znova_mm_mass_change.prog.abap:21-29), a dependency on SAP-internal screen content that writes the material master. None of this is a listed touchpoint, and no source gives B (MM02 is "not in dataset").
- Correction: add the SAPLMGMM screens/fields and MARA-MATKL as touchpoints; drop or flag the provisional B. Unknown for the unit stays correct.

### M4 — MEDIUM — "no released successor" for BAPI_SALESORDER_CHANGE / BAPI_PO_CHANGE contradicts the treatment of the create BAPI
- Units: ZNOVA_SD_ORDER_API (B -> B, B_KEEP_PRIVATE), ZNOVA_MM_PO_UPLOAD (B -> B).
- Output says: for ZNOVA_SD_ORDER_UPLOAD the create BAPI is swapped to I_SALESORDERTP (A); for ZNOVA_SD_ORDER_API "BAPI_SALESORDER_CHANGE ... no released successor evidenced".
- Code shows: zcl_nova_sd_order_api.clas.abap:19-41 changes the customer reference of an existing order via BAPI_SALESORDER_CHANGE; the sales-order BDEF I_SALESORDERTP is already evidenced A, but nobody looked for it as the change path. The research file never queried a successor for the two change BAPIs (their "–" is the dataset row, not a search). Same for BAPI_PO_CHANGE (znova_mm_po_upload.prog.abap:58-65).
- Correction: run the successor lookup (BDEF side) before fixing B_KEEP_PRIVATE; until then write "successor not searched", not "no released successor in the sources read". See Q4.

### M5 — MEDIUM — BAPI/SAP structure types count for FI_POSTING but are ignored for the other BAPI units
- Output says: BAPIACCR09/BAPIACGL09 (NOT_RELEASED) are evidence of C for ZNOVA_FI_POSTING; ZNOVA_SD_ORDER_API, ZNOVA_SD_ORDER_UPLOAD, ZNOVA_MM_PO_UPLOAD stay B / reachable B.
- Code shows: they use the same family of types: BAPISDH1/BAPISDH1X/BAPIRET2_T/TLINE (zcl_nova_sd_order_api.clas.abap:8,20-21,44), BAPISDHD1/BAPISDITM/BAPIPARNR/BAPISCHDL (znova_sd_order_upload.prog.abap:59-63), BAPIMEPOSCHEDULE/BAPIMEPOSCHEDULX (znova_mm_po_upload.prog.abap:49-51), RLGRAP-FILENAME. Their release state was not read (followup §2 read 9 data elements and the 2 FI structures). If they are NOT_RELEASED like BAPIACCR09, the same rule gives C.
- Correction: read their API_STATE, or mark the B levels "provisional: types not checked". If the Usage-of-APIs check is said to cover type usage, cite where it reports them (the P3 messages on these objects list only the FUNC calls).

### M6 — MEDIUM — ZNOVA_SD_RFC and ZNOVA_SD_EXIT: reachable A while route is ANY_TO_RESEARCH; "no BTP needed" not supported
- Output says: reachable A for both; SUMMARY: "No object needs an extension on SAP BTP to reach A"; the route stays open for lack of the consumer / extension point.
- Code shows: Z_NOVA_SD_GET_ORDER_PRICE has VALUE/TABLES parameters and is "called by the e-shop middleware" (znova_sd_rfc.z_nova_sd_get_order_price.func.abap:1-12); Z_NOVA_SD_CHECK_ORDER is a classic function module with TABLES and an exception, meant for a user exit (znova_sd_exit.z_nova_sd_check_order.func.abap:1-13). Whether a function-module interface or user exit can exist at level A, and whether an external consumer is served on stack or needs a BTP integration, is exactly what the request asks to state, and no source answers it.
- Correction: reachable Unknown (or "A, exposure path to decide: on stack service vs BTP"), and drop the blanket "no BTP" sentence for these two units. See Q6.

### M7 — MEDIUM — ZNOVA_USAGE_TOOLING: the known A path for JOB_OPEN/JOB_CLOSE is not recorded
- Code/evidence: znova_usage_job.prog.abap:45,57,65 uses JOB_OPEN / SUBMIT / JOB_CLOSE; research third lookup: successor CL_APJ_RT_API, released, A. Unknown can stay for the dynamic SUBMIT (zcl_nova_usage_driver.clas.abap:221), dynamic CALL FUNCTION (:241), CREATE OBJECT / CALL METHOD by name (:257-261), LIST_FREE_MEMORY (:223) and the syntax error at L221.
- Correction: split the reasons in the unit evidence: "JOB_OPEN/JOB_CLOSE -> CL_APJ_RT_API (A); Unknown remains for dynamic calls and LIST_FREE_MEMORY".

### L1 — LOW — stale text for ZNOVA_SD_EXIT in objects.json
- Alternatives say "level of dependency ZNOVA_LOGGER (Unknown)". The function calls NEW zcl_nova_logger( ) (znova_sd_exit.z_nova_sd_check_order.func.abap:25) and the unit ZNOVA_LOGGER is A after the follow-up (SUMMARY; ZNOVA_SD.md). Remove the clause.

### L2 — LOW — ZNOVA_SD_TOP_CUSTOMERS: Oracle hint missing from the adaptation note
- zcl_nova_sd_top_customers.clas.abap:28: %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")'. The ATC finding is in the evidence but the alternatives say only "view swap". Add "remove the DB hint".

### L3 — LOW — callers inside the perimeter not recorded
- ZNOVA_OB_OLD_PRICING says "incoming callers not read (relations were outgoing only)". A text search of the mirror finds no reference to it, to the other ZNOVA_OB_* objects (apart from the EDI chain) or to ZNOVA_MM_MVT_TEXT_FIX. Conversely ZCL_NOVA_USAGE_DRIVER names about 35 perimeter objects in its plan table (:83-188), a dynamic caller not shown in relations. Record both ("no caller in the perimeter, mirror text search" / "named by the pilot driver"), with the caveat that neither is production usage.

### L4 — LOW — unused-looking objects not flagged
- ZNOVA_TT_MATKEY / ZNOVA_S_MATKEY (unit ZNOVA_MATKEY_DDIC, A_RETAIN) are referenced by nothing in the perimeter except each other. Z_NOVA_SD_CHECK_ORDER has no caller (only a comment on an unmodified SAP include). Z_NOVA_MM_MATNR_INPUT and Z_NOVA_MM_PLANT_STOCK are called only by the pilot driver (:129-133). ZCL_NOVA_SD_ORDER_API->SET_CUSTOMER_REFERENCE has no caller (only GET_HEADER_NOTE is in the plan, :110). The register says "no retirement evidence" for all; list "no caller found in the perimeter" so the person deciding retirement has the signal. Not a level error.

### L5 — LOW — ZNOVA_OB_UNUSED_RFC: possible external caller not noted
- znova_ob_unused_rfc.z_nova_ob_get_stock_old.func.abap:1-10: VALUE() parameters and the comment "Stock for the old WMS interface (RFC destination ACME_WMS_OLD)". The retirement signal in the register is the name only; add the comment as a caution (possible external consumer), as done for Z_NOVA_SD_GET_ORDER_PRICE.

## QUESTIONS (not searched)
- Q1. In the ABAP for Cloud Development language version (S/4HANA 2025 on-premise), are executable reports (REPORT, PARAMETERS, WRITE) and dynpro (CALL SCREEN, modules) allowed, and what level does note 3578329 give to classic reports/dynpro/ALV? (decides H1)
- Q2. Release state of I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE, I_PURCHASEORDERAPI01, I_PRODUCTSTORAGELOCATIONBASIC, I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2, I_CUSTOMER, I_SDDOCUMENTMULTILEVELPROCFLOW, I_BILLINGDOCUMENTBASIC. (M1)
- Q3. Which released view/API returns the document-level pricing conditions (KNUMV, KPOSN, KSCHL, KWERT; KONV/PRCD_ELEMENTS)? Does I_SLSPRCGCONDITIONRECORD? (M2)
- Q4. Is there a released BDEF/API for changing a sales order header (BAPI_SALESORDER_CHANGE -> I_SALESORDERTP?) and a purchase order schedule line (BAPI_PO_CHANGE)? (M4)
- Q5. Release state of BAPISDH1, BAPISDH1X, BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL, BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, BAPIRET2_T, TLINE, RLGRAP. (M5)
- Q6. Which released extension point replaces the MV45AFZZ save-prepare exit, and how can an external consumer call an order-price service from an on-stack ABAP Cloud system (on stack or via BTP)? (M6)

## Count
HIGH 1 · MEDIUM 7 · LOW 5 · total 13.
