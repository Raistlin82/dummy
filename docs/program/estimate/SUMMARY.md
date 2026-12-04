# Discover summary (CR_DISCOVER), after the follow-up and the challenge review

Units by starting level: CC_LEVEL_A 6, CC_LEVEL_B 2, CC_LEVEL_C 41, CC_LEVEL_D 4, CC_LEVEL_UNKNOWN 1 (total 54 logical units, 76 objects, 8 packages).

Reachable level of the units: A 17, B 15, Unknown 22. Objects per route: A_RETAIN 14, B_KEEP_PRIVATE 14, ANY_TO_RESEARCH 24, ON_STACK_LEVEL_A 11, ANY_TO_REMOVED 13.

**For CR_ESTIMATE:** B_KEEP_PRIVATE reports reach B by a view swap; reaching A for a report needs a rewrite (class + RAP/Fiori elements UI or application job): a larger effort to price separately. ZNOVA_SD_ORDER_ENTRY (dynpro) needs a new UI. ZNOVA_SD_RFC: the exposure path (on-stack RAP/OData service vs SAP BTP) is open.

Changes since the first run (old -> new): follow-up: ZNOVA_MATKEY_DDIC Unknown -> A; ZNOVA_LOGGER Unknown -> A; ZNOVA_FI_POSTING Unknown -> C; ZNOVA_USAGE_TOOLING Unknown -> C; ZNOVA_SD_ORDER_UPLOAD B -> C. Challenge: 8 report units ON_STACK_LEVEL_A/reachable A -> B_KEEP_PRIVATE/reachable B (FI_DOC_REPORT, FI_PAYMENT_LIST, FI_YEAR_END_CLOSE, MM_GOODS_MVT_LIST, MM_INVENTORY_LIST, SD_ORDER_ENTRY, SD_PRICE_LIST, SD_PRICING_REPORT); ZNOVA_SD_RFC reachable A -> Unknown; ZNOVA_OB_UNUSED_RFC reachable A -> Unknown; ZNOVA_OB_MIGRATION_1999 and ZNOVA_OB_MATNR_CONVERT reachable A -> B. Start levels unchanged by the challenge.

## A_RETAIN (5 units)
ZNOVA_MATKEY_DDIC, ZNOVA_KEYS_DDIC, ZNOVA_LOGGER, ZNOVA_FI_JOURNAL_READER, ZNOVA_SD_ORDER_READER

## B_KEEP_PRIVATE (13 units)
ZNOVA_SD_PRICE_LIST, ZNOVA_FI_DOC_REPORT, ZNOVA_FI_PAYMENT_LIST, ZNOVA_FI_YEAR_END_CLOSE, ZNOVA_MM_UTIL, ZNOVA_MM_GOODS_MVT_LIST, ZNOVA_MM_INVENTORY_LIST, ZNOVA_MM_PO_UPLOAD, ZNOVA_SD_ORDER_API, ZNOVA_SD_ORDER_ENTRY, ZNOVA_SD_ORDER_MONITOR, ZNOVA_SD_ORDER_UPLOAD, ZNOVA_SD_PRICING_REPORT

## ANY_TO_RESEARCH (18 units)
ZNOVA_FI_POSTING, ZNOVA_FI_CREDIT_EXPOSURE, ZNOVA_FI_CUSTOMER_ITEMS, ZNOVA_FI_DUNNING_NOTES, ZNOVA_FI_OPEN_ITEMS, ZNOVA_FI_VENDOR_AGING, ZNOVA_MM_VALUATION, ZNOVA_MM_MASS_CHANGE, ZNOVA_MM_MATERIAL_LABELS, ZNOVA_SD_RFC, ZNOVA_SD_EXIT, ZNOVA_SD_BILLING_RUN, ZNOVA_SD_CREDIT_CHECK, ZNOVA_SD_DELIVERY_DUE, ZNOVA_SD_ORDER_STATUS, ZNOVA_SD_OUTPUT_MONITOR, ZNOVA_USAGE_TOOLING, ZNOVA_PILOT_PREFLIGHT

## ON_STACK_LEVEL_A (9 units)
ZNOVA_FI_GL_ACCOUNTS, ZNOVA_MM_MATERIAL, ZNOVA_MM_PURCHASING, ZNOVA_MM_STOCK, ZNOVA_SD_CUSTOMER, ZNOVA_SD_DOC_FLOW, ZNOVA_SD_ORDER_DAO, ZNOVA_SD_PRICING, ZNOVA_SD_TOP_CUSTOMERS

## ANY_TO_REMOVED (9 units)
ZNOVA_MM_MVT_TEXT_FIX, ZNOVA_OB_EDI, ZNOVA_OB_UNUSED_RFC, ZNOVA_OB_OLD_PRICING, ZNOVA_OB_KONV_FIX_2014, ZNOVA_OB_MATNR_CONVERT, ZNOVA_OB_MIGRATION_1999, ZNOVA_OB_STATUS_REPAIR, ZNOVA_OB_TEST_JSB

Level notes: Unknown: ZNOVA_MM_MASS_CHANGE. D units: ZNOVA_FI_DUNNING_NOTES, ZNOVA_MM_MVT_TEXT_FIX, ZNOVA_OB_KONV_FIX_2014, ZNOVA_SD_BILLING_RUN.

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
