# Risposte di nova-researcher per CR_DISCOVER (lette il 2026-12-12)
Dati di rilascio da sap_get_object_details con system_type=private_cloud come proxy di S/4HANA 2025 on-premise: da confermare su S4H.

## Note e livelli
- Nota 3627152 (Note Analyzer, aggiornamenti dei check Clean Core): blog https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 (ago 2025); blog ba-p/14328522: SAP-NOTE-3627152-CHECKED.xml via SNOTE per S/4HANA 2023+ on-prem. Testo della nota (me.sap.com): non letto. Check "Usage of APIs" usa objectClassifications_SAP.json. Esito ATC: nessun finding = A; info = classic B; warning = C; error = D (no API con successore).
- Nota 3578329 (classic API, livello B): DSAG https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ "Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329". Testo nota non letto.
- Nota 3679781: parametro "Only Business Modifications" del check ATC (blog 14186130). Testo non letto.
- Livelli (white paper Clean core extensibility ago 2025, non letto; DSAG e SAP Help Cloud ALM https://help.sap.com/docs/CloudALM/877c96cf971648b09ee0d0a64f7f4fef/eaa61d6ae6744ccdb0d18820fb8998c9.html): A released/ABAP Cloud; B classic API; C "SAP intern", Conditional Clean Core; D "No API", Not Clean Core.
- ABAP Cloud = restricted version https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENRESTRICTED_VERSION_GLOSRY.html . Repo SAP/abap-atc-cr-cv-s4hc: objectReleaseInfo_PCE<release>.json (PCE2025), objectClassifications_SAP.json. Per 2025 FPS01+ variante ATC ABAP_CLEAN_CORE_DEVELOPMENT; nota 3449860 supporto classic API.
- Da verificare: mapping SAP_BASIS 816 / S4CORE 109 -> release/FPS, PCE2025.

## Stato di rilascio (dataset API Release State, proxy private_cloud)
BAPI_ACC_DOCUMENT_POST C notToBeReleased -> I_JOURNALENTRYTP (A); BAPI_MATERIAL_SAVEDATA C -> I_PRODUCTTP_2 (A); BAPI_GOODSMVT_CREATE C -> I_MATERIALDOCUMENTTP (A); BAPI_SALESORDER_CREATEFROMDAT2 C -> I_SALESORDERTP (A); BAPI_BILLINGDOC_CREATEMULTIPLE B classicAPI (nessun successore); CL_GUI_ALV_GRID B; CL_SALV_TABLE B; GUI_UPLOAD B; CL_ABAP_TYPEDESCR A. Non trovati: REUSE_ALV_GRID_DISPLAY, WS_UPLOAD, I_ProductTP, API_SALES_ORDER_SRV (da verificare sul sistema).

## Simplification Item (PDF SIMPL_OP2025 https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf NON letto: ID e note 2025 da verificare)
- KONV -> PRCD_ELEMENTS: "Simplified Data Model in Pricing and Condition Technique" https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 ; pre-check CL_S4_CHECKS_PRICING nota 2188735; successore CDS I_SLSPRCGCONDITIONRECORD; KONV e PRCD_ELEMENTS C notToBeReleased.
- VBUK/VBUP: "S4TWL - SD Simplified Data Models" nota 2267306; stati in VBAK/VBAP, LIKP/LIPS, VBRK.
- MSEG/MKPF -> MATDOC; MSEG -> I_MATERIALDOCUMENTITEM_2, MKPF -> I_MATERIALDOCUMENTHEADER_2 (C notToBeReleased).
- KNKK: note 2270544 (Credit Management), 2217124, 2227014, 2267306, 2518127; successore SAP Credit Management (UKM).
- NAST: "S4TWL - OUTPUT MANAGEMENT" nota 2470711 (lista 1709, da verificare per 2025).
- BSID/BSAK/BSIK/BSAD: indici secondari di BSEG https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; ACDOCA (C).
- BKPF -> I_JOURNALENTRY; BSEG -> I_OPERATIONALACCTGDOCITEM; MARC -> I_PRODUCTPLANTBASIC e altri; MARD -> I_PRODUCTSTORAGELOCATIONBASIC; LFA1 -> I_SUPPLIER; KNA1 -> I_CUSTOMER (nota 2265093 Business Partner); EKKO -> I_PURCHASEORDERAPI01; MBEW: "S4TWL - Material Valuation Data Model Simplification" (SIMPL_OP2022 voce 25.10).

## abap2UI5 e report ALV
- abap2UI5 https://github.com/abap2UI5/abap2UI5 : "Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed"; MIT; installazione con abapGit (NW 7.02 .. ABAP Cloud); progetto community senza supporto SAP; compatibilità con SAP_BASIS 816 non verificata. Su S4H abapGit risulta non disponibile (docs/program/system-info.md): stato «dopo l'installazione da parte di Basis».
- Report: DSAG https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ "reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job". Side-by-side BTP per ALV: nessuna fonte SAP trovata.

