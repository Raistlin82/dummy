# CR_DISCOVER — documentation answers (nova-researcher, read 2026-12-04)

Asked by the Lead for the A-04 Discovery Agent. Verbatim summary of nova-researcher's reply (it has no file tool; the Lead wrote this file).

Unreachable sources: community.sap.com direct fetch (read via sap-docs community-* ids), me.sap.com (SAP Note 3578329 not opened), sap.com/documents (white paper "Clean core extensibility" not opened), GitHub Raistlin82/arc-1-fork (fetch refused: url_not_in_prior_context).

## Q1 — sap-erp-clean-core-refactor WORKFLOW / DECISION_MATRIX — NOT VERIFIED
https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md could not be fetched. No DECISION_MATRIX rows, route conditions or AEM signals are reported (they would be from memory). The route IDs available are those listed in the step instruction.

## Q2 — Clean core levels (secondary sources; white paper not read directly)
- SAP Community "ABAP Extensibility Guide – Clean Core ... August 2025 Update" (ba-p/14175399): A = on-stack ABAP Cloud or side-by-side on BTP; B–D = classic ABAP. B = follows SAP recommendations for classic technologies and frameworks offered as classic APIs; C = uses arbitrary SAP internal objects; D = modifications, non-recommended objects/technologies (e.g. implicit enhancements). C can become "conditionally clean" with pre-upgrade changelog checks.
- DSAG ABAP Leitfaden https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/#solution-approach: A = ABAP Cloud equivalent; B = classic technologies (IDoc, ALV Grid) of note 3578329 plus "Classic API" objects of the Cloudification Repository; C = SAP internal, not released nor forbidden; D = "No API" objects.
- SAP Community "Clean Core Levels A–D" (community-14437956, 2026-07-15, third party): A = released APIs, no ATC message; B = classic API, ATC P3 info; C = internal API, P2 warning; D = modifications / implicit enhancements, P1 error.
- SAP Community ATC recommendations community-14186130 (SAP, 2025-08-26), "Usage of APIs": released → no message; classic → info; unclassified (internal) → warning; "no API" → error with successor if any.
Cloudification Repository state → level (community-14350668, 2026-03-20): Released → A; Deprecated → B (P3); Classic API → B (P3); Not to be Released → C (P2) "depending on context"; No API → P1 (D per 14437956); stable/internal unclassified → C (warning). Released+Classic → A; Classic+Not-to-be-released → B.
TO VERIFY in the white paper (sap.com/documents/2024/09/20aece06-d87e-0010-bca6-c68f7e60039b.html, not reachable).

## Q3 — SAP Note 3578329 — NOT VERIFIED directly
SAP Help "Step 3: Extension Technology Mapping" https://help.sap.com/docs/SAP_APPLICATION_EXTENSION_METHODOLOGY/2f804cb5e53d4279879009100a2b2082/f1d84c5bcd8a4057b22d51faa4f3ead1.html: the note is the source of truth for clean core levels of building blocks; DSAG: it lists the level-B technologies (e.g. IDoc = level B).

## Q4 — ABAP Cloud on S/4HANA 2025 on-premise (SAP_BASIS 816)
Yes: community-14289979 (2025-12-14): S/4HANA 2025 (8 Oct 2025) on ABAP Platform 2025; ABAP Cloud is the recommended model for new custom extensions on private cloud and on-premise (level A). Restricted ABAP language version: only released APIs (https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENRESTRICTED_VERSION_GLOSRY.html, ABENABAP_LANGUAGE_VERSIONS.html). Highest reachable level on stack: A.

## Q5 — ATC for clean core on S/4HANA 2025 on-premise
- ABAP_CLOUD_DEVELOPMENT_DEFAULT (SAP Help ATC Check Set Up https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/da0a010242104ab9b5cfbe2f02c6f01e.html); also ABAP_CLOUD_DEVELOPMENT_3TIER.
- ABAP_CLEAN_CORE_DEVELOPMENT (community-14186130): default for ATC on BTP and S/4HANA >= 2025 FPS01 on-prem/private; ABAP_CLEAN_CORE_READINESS for legacy code. Notes 3565942 (2023), 3627152 (check updates).
- Clean Core checks: Allowed SAP enhancement technologies; Usage of APIs; Search for customer modifications (note 3679781); Critical statements.
- "Usage of APIs" messages: released → none; classic → info (P3, B); internal/unclassified → warning (P2, C); no API → error (P1, D). DDIC table read → warning, write → error.
- Changelog checks (community-14509473, notes 3693326, 3758771) flag deletions between 2023 and 2025 as warnings: used to validate C.
- Aggregation rule for an object with several messages: not in the sources — TO VERIFY (reasonable reading: the lowest level of its findings).
- Classification data: https://github.com/SAP/abap-atc-cr-cv-s4hc (objectClassifications_SAP.json), https://sap.github.io/abap-atc-cr-cv-s4hc/.


---

# Second lookup — Clean Core level of the SAP objects used (nova-researcher, read 2026-12-04)

Source: sap-docs sap_get_object_details (SAP API Release State repository, SAP/abap-atc-cr-cv-s4hc), system_type private_cloud; for objects not found there, on_premise (no record) and sap_search_objects level D exact name (no hit). Whether on_premise would give different levels: TO VERIFY.

type | name | state | level | successor
--- | --- | --- | --- | ---
TABL | BKPF | notToBeReleased | C | I_JOURNALENTRY
TABL | BSEG | notToBeReleased | C | I_OPERATIONALACCTGDOCITEM
TABL | EKKO | notToBeReleased | C | I_PURCHASEORDERAPI01
TABL | KNA1 | notToBeReleased | C | I_CUSTOMER
TABL | KONP | notToBeReleased | C | I_SLSPRCGCONDITIONRECORD
TABL | KONV | notToBeReleased | C | I_SLSPRCGCONDITIONRECORD
TABL | MARA | notToBeReleased | C | I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2
TABL | MARD | notToBeReleased | C | I_PRODUCTSTORAGELOCATIONBASIC
TABL | MKPF | notToBeReleased | C | I_MATERIALDOCUMENTHEADER_2
TABL | MSEG | notToBeReleased | C | I_MATERIALDOCUMENTITEM_2
TABL | SKAT | notToBeReleased | C | I_GLACCOUNTTEXT
TABL | SKB1 | notToBeReleased | C | I_GLACCOUNTINCOMPANYCODE
TABL | TADIR | notToBeReleased | C | I_CUSTABAPOBJDIRECTORYENTRY
TABL | VBAK | notToBeReleased | C | I_SALESDOCUMENT
TABL | VBAP | notToBeReleased | C | I_SALESDOCUMENTITEM
TABL | VBFA | notToBeReleased | C | I_SDDOCUMENTMULTILEVELPROCFLOW
TABL | VBRK | notToBeReleased | C | I_BILLINGDOCUMENTBASIC
TABL | A004, DD02L, KNKK, MAKT, MBEW, NAST, TFDIR, VBUK, VBUP | not in dataset | unknown | –
VIEW | BSAD, BSAK, BSID, BSIK, BSIS | not in dataset | unknown | –
FUNC | BAPI_ACC_DOCUMENT_CHECK | notToBeReleased | C | –
FUNC | BAPI_ACC_DOCUMENT_POST | notToBeReleased | C | –
FUNC | BAPI_PO_CHANGE | classicAPI | B | –
FUNC | BAPI_SALESORDER_CHANGE | classicAPI | B | –
FUNC | BAPI_SALESORDER_CREATEFROMDAT2 | notToBeReleased | C | I_SALESORDERTP
FUNC | BAPI_TRANSACTION_COMMIT | released | A | –
FUNC | CONVERSION_EXIT_MATN1_INPUT | classicAPI | B | –
FUNC | GUI_DOWNLOAD | classicAPI | B | –
FUNC | GUI_UPLOAD | classicAPI | B | –
FUNC | JOB_OPEN, JOB_CLOSE | notToBeReleased | C | CL_APJ_RT_API (A)
FUNC | READ_TEXT | classicAPI | B | –
FUNC | LIST_FREE_MEMORY | not in dataset | unknown | –
CLAS | CL_SALV_TABLE, CL_SALV_FUNCTIONS, CL_SALV_FUNCTIONS_LIST, CX_SALV_MSG | classicAPI | B | –
CLAS | CL_SYSTEM_UUID, CX_UUID_ERROR, CL_ABAP_CLASSDESCR, CL_ABAP_OBJECTDESCR, CX_ROOT, CL_APJ_RT_API | released | A | –
DDLS | I_JOURNALENTRY, I_SALESDOCUMENTITEM, I_SALESDOCUMENT, I_PRODUCT, I_OPERATIONALACCTGDOCITEM, I_SLSPRCGCONDITIONRECORD, I_SALESORDERTP | released | A | –
DDLS | BSID_DDL, BSAD_DDL, BSIK_DDL, BSAK_DDL, BSIS_DDL | not in dataset | unknown | –
TRAN | MM02 | not in dataset | unknown | –

Statements/technologies: EXEC SQL, CALL TRANSACTION, SUBMIT — no level found in reachable sources (ABAP keyword doc ABAPEXEC_SQL_SHORTREF/ABENNATIVESQL gives none). SAP Note 3578329 not readable (me.sap.com); a community post cites it for IDoc = level B (secondary). TO VERIFY.

Aggregation rule (one level for an object with findings at several levels): no SAP source defines it. Community blog 14437956 classifies each dependency and suggests starting from the worst; SAP ATC blog 14186130 describes messages per finding only. TO VERIFY. Lead's default for this simulation: the starting level of an object (and of a logical unit) is the lowest (worst) level among its evidenced findings and dependencies; it is Unknown only where the evidence that would fix it is missing (e.g. a dependency not in the dataset and no other dependency already at C or D). A-04 records the exact rule it applied in the estimate files.


---

# Third lookup — cross-check (nova-researcher, read 2026-12-04)

Source: SAP API Release State dataset (SAP/abap-atc-cr-cv-s4hc) via sap_get_object_details (target_clean_core_level B) and sap_search_objects (level D, on_premise).

Q1. BAPI_ACC_DOCUMENT_CHECK, BAPI_ACC_DOCUMENT_POST, BAPI_SALESORDER_CREATEFROMDAT2 (successor BDEF I_SALESORDERTP, A), JOB_OPEN, JOB_CLOSE (successor CL_APJ_RT_API, A): on_premise and private_cloud identical — one record per exact name, notToBeReleased, level C, non_compliant with B. No classicAPI record for these names (classicAPI B records exist for other names: FP_JOB_OPEN, BAPI_XBP_JOB_OPEN, FP_JOB_CLOSE, BAPI_XBP_JOB_CLOSE). The live ATC "classic API" message on S4H conflicts with the dataset; the reason is TO VERIFY (no other contract found).

Q2. DTEL LGORT_D, WERKS_D, MANDT, MATNR, TIMESTAMPL, KSCHA, VKORG, KPOSN, KWERT, WAERK: released, level A (both system types). BAPIACCR09, BAPIACGL09: not in dataset (as DTEL or TABL). TABL A004, KNKK, MAKT, MBEW, NAST, VBUK, VBUP, TFDIR, DD02L: not in dataset in on_premise either (only TABL type queried).


---

# Fourth lookup — challenge questions (nova-researcher, read 2026-12-04)

Sources: sap_get_object_details / sap_search_objects (on_premise unless stated), help.sap.com via sap-docs, community as cited.

Q1 Reports/dynpro. ABAP Cloud restricted version: limited language, only released APIs (ABENABAP_LANGUAGE_VERSIONS, ABENRESTRICTED_VERSION_GLOSRY); the explicit list of forbidden statements (REPORT, PARAMETERS, WRITE, CALL SCREEN) NOT read — TO VERIFY. Community blog 14069752 (Apr 2025, secondary): an SE38 report is level B as long as it uses only released or classic APIs. CL_SALV_TABLE, SAPGUI_PROGRESS_INDICATOR, BAPI_SALESORDER_CHANGE, BAPI_PO_CHANGE: classicAPI, B. Level A for batch: CL_APJ_RT_API (BTP help "Maintaining Application Jobs Using an API", sap-docs /btp-cloud-platform/30-development/maintaining-application-jobs-using-an-api-1491e6c); CL_APJ_RT_API, CL_APJ_DT_CREATE_CONTENT, CL_APJ_JT_CHECK_BASE(_20) released A on_premise. Note 3578329 not read directly; secondary sources (GitHub likweitan/abap-skills clean-core-levels.md; manukapur/sap-clean-core-skill citing v21 of 05.08.2026): ALV in dynpro and Web Dynpro = classic, level B. Level A UI = RAP + Fiori elements: not verified on a specific source.

Q2 released, level A (on_premise): I_GLACCOUNTTEXT, I_GLACCOUNTINCOMPANYCODE, I_PURCHASEORDERAPI01, I_PRODUCTSTORAGELOCATIONBASIC, I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2, I_CUSTOMER, I_SDDOCUMENTMULTILEVELPROCFLOW, I_BILLINGDOCUMENTBASIC, I_CUSTABAPOBJDIRECTORYENTRY.

Q3 Document pricing conditions: I_SALESDOCITEMPRICINGELEMENT (SD-SLS) and I_SALESORDERITEMPRICINGELEMENT (SD-SLS-SO) released A; I_BILLINGDOCITEMPRCGELMNTBASIC released A (I_BILLINGDOCITEMPRCGELMNT not found). KONV and PRCD_ELEMENTS: notToBeReleased C, dataset successor I_SLSPRCGCONDITIONRECORD (released A) — whether that view exposes document conditions (KNUMV/KPOSN/KSCHL/KWERT) or only condition master records is NOT verified; the pricing element views are the natural candidates for document conditions (fields to verify).

Q4 BAPI_SALESORDER_CHANGE, BAPI_PO_CHANGE: classicAPI B, no successor in the dataset. BDEF I_SALESORDERTP released A (SD-SLS-API); BDEF I_PURCHASEORDERTP_2 released A (MM-PUR-PO). Whether they cover SO header change / PO schedule line change: TO VERIFY on the BDEF.

Q5 BAPIRET2 TABL released A. Not in dataset: BAPISDH1, BAPISDH1X, BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL, BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, TLINE, RLGRAP; BAPIRET2_T not found as TABL (not searched as TTYP). Secondary: DDIC structures/types are not classified by ATC, absence from the dataset is not "not released". BAPI_TLINE DTEL released A.

Q6 BAdI SD_SLS_CHECK_BEFORE_SAVE (BADI_DEF, ES_SD_SLS_EXTEND) and IF_SD_SLS_CHECK_BEFORE_SAVE: released A (on_premise and private_cloud). SAP Help "Custom Logic: Sales Document Check Before Save" seen only in a snippet. Community (secondary): SAP Note 3589866 would consider SAPMV45A user exits clean-core compatible — TO VERIFY. External consumer of an order price: no released pricing-calculation API found (BAPI_PRICES_CONDITIONS not found); read candidates at level A: I_SALESORDERTP and pricing element views via a custom RAP/OData service on stack (TO VERIFY); side-by-side on SAP BTP not verified.
