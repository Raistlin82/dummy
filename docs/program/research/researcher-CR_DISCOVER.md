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


## Seconda tornata (2026-12-12): Cloudification Repository on_premise, FUNC/CLAS/DDLS
Fonte: sap_get_object_details system_type=on_premise (dataset SAP/abap-atc-cr-cv-s4hc; release esatta non dichiarata: corrispondenza con S4CORE 109/SAP_BASIS 816 da verificare).
- FUNC: BAPI_ACC_DOCUMENT_CHECK C notToBeReleased senza successore; BAPI_ACC_DOCUMENT_POST C senza successore; BAPI_SALESORDER_CHANGE B classicAPI; BAPI_SALESORDER_CREATEFROMDAT2 C -> BDEF I_SALESORDERTP (A); BAPI_PO_CHANGE B; BAPI_TRANSACTION_COMMIT A released; GUI_UPLOAD B; GUI_DOWNLOAD B; READ_TEXT B; CONVERSION_EXIT_MATN1_INPUT B; JOB_OPEN C -> CL_APJ_RT_API (A); JOB_CLOSE C -> CL_APJ_RT_API (A); LIST_FREE_MEMORY non trovato.
- CLAS: CL_SALV_TABLE B; CX_SALV_MSG B; CL_SYSTEM_UUID A; CX_UUID_ERROR A; CL_ABAP_CLASSDESCR A; CL_ABAP_OBJECTDESCR A.
- DDLS: I_SALESDOCUMENTPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT, I_CREDITMANAGEMENTACCOUNT, I_MATERIALSTOCK: A released (S4CORE).

## Terza tornata (2026-12-12): note, Simplification Item, abap2UI5
- Note 3627152 e 3578329: testo NON letto (me.sap.com non accessibile; community senza risultati). 3627152 = aggiornamenti/fix dei check ATC Clean Core (blog https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130, 26/08/2025). Mapping SAP_BASIS 816/S4CORE 109 -> FPS/PCE2025 non trovato. Simplification List 2025 (FPS1 / Private Cloud 2025 FPS2): https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf , non leggibile (url_not_allowed): ID item NON verificati.
- abapGit issue #7479 https://github.com/abapGit/abapGit/issues/7479 (16/12/2025): da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit.
- MARA/MATNR 40 caratteri: "the field length of the MATNR field on the database has been extended from 18 to 40 characters" (Simplification List 2025, snippet); Help 2025.002 https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (Field Length Extension).
- MSEG/MKPF -> MATDOC: https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-members/new-mm-tables-in-sap-s4hana/ba-p/13974217 .
- VBUK/VBUP: stati in VBAK/VBAP; https://community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099 ; Learning https://learning.sap.com/courses/functions-innovations-in-sap-s-4hana-sales/identifying-data-model-simplifications-in-sap-s-4hana_fd1c3867-7016-40f1-9e98-3d44a5e81f25 (VBUK/VBUP presenti ma non riempite alla creazione ordine).
- BSID/BSAD/BSIK/BSAK: viste di compatibilità su BKPF/BSEG: https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021 .
- KONV: resta come struttura di comunicazione (Learning, sopra). KNKK, NAST, MBEW: nessuna evidenza specifica letta in questa tornata (vedi prima tornata: note 2270544, 2470711, SIMPL_OP2022 25.10).
- abap2UI5: https://github.com/abap2UI5/abap2UI5 : CI su Standard ABAP e ABAP Cloud, ramo 702 = downport per NW 7.02; per S/4HANA 2025 candidato il ramo main; compatibilità esplicita con SAP_BASIS 816 non trovata; versione di Z2UI5 installata non verificata.

## Quarta tornata (2026-12-12): successori di scrittura, NAST, KNKK (dataset private_cloud, proxy)
- BKPF (XBLNR): notToBeReleased C -> I_JOURNALENTRY (A, sola lettura); I_JournalEntryTP released A (AC-INT), modifica di XBLNR non verificata.
- MSEG (SGTXT): C -> I_MATERIALDOCUMENTITEM_2 (A, lettura); I_MaterialDocumentTP released A (MM-IM-GF); SAP Help 2025.002: API_MATERIAL_DOCUMENT_SRV con POST di creazione e storno, nessuna modifica del testo riga trovata.
- KONV / PRCD_ELEMENTS (KBETR): C -> I_SLSPRCGCONDITIONRECORD (A, condition record master data, non importo del documento); nessun successore di scrittura del documento trovato.
- VBRK (ZUONR): C -> I_BILLINGDOCUMENTBASIC; I_BillingDocumentTP released A (SD-BIL); API_BILLING_DOCUMENT_SRV (SAP Help 2025.002): lettura, storno, PDF, pro forma; modifica di ZUONR non trovata.
- NAST: non nel dataset; Output Management BRF+ / Adobe Forms (SAP Help Best Practices Cloud Public 2608; non pagina on-premise 2025): successore on-prem 2025 non verificato.
- KNKK: non nel dataset; UKMBP_CMS_SGM (C) -> I_CREDITMANAGEMENTACCOUNT (A, FIN-FSCM-CR); UKM_*/API_CREDIT_* non trovati.
- Conclusione: i successori del dataset sono di sola lettura; le scritture dirette richiedono un'API di modifica da verificare caso per caso.

## Quinta tornata (2026-12-12): Cloudification Repository on_premise, TABL e strutture (release del dataset non dichiarata)
- Trovate, tutte notToBeReleased livello C con successore CDS: BKPF->I_JOURNALENTRY; BSEG->I_OPERATIONALACCTGDOCITEM; SKB1->I_GLACCOUNTINCOMPANYCODE; SKAT->I_GLACCOUNTTEXT; MARA->I_PRODUCT e altri; MARD->I_PRODUCTSTORAGELOCATIONBASIC; MKPF->I_MATERIALDOCUMENTHEADER_2; MSEG->I_MATERIALDOCUMENTITEM_2; EKKO->I_PURCHASEORDERAPI01; KONV, KONP->I_SLSPRCGCONDITIONRECORD; VBAK->I_SALESDOCUMENT; VBAP->I_SALESDOCUMENTITEM; VBFA->I_SDDOCUMENTMULTILEVELPROCFLOW; VBRK->I_BILLINGDOCUMENTBASIC; KNA1->I_CUSTOMER; TADIR->I_CUSTABAPOBJDIRECTORYENTRY. BAPIRET2: A released.
- Non trovate nel dataset (non è prova di assenza): BSID, BSAD, BSIS, BSIK, BSAK, MAKT, MBEW, A004, VBUK, VBUP, NAST, DD02L, TFDIR, KNKK; strutture BAPIACHE09, BAPIACGL09, BAPIACCR09, BAPISDH1, BAPISDH1X, BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL, BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, TLINE, BDCDATA, BDCMSGCOLL, RSPARAMS.

## Sesta tornata (2026-12-12): BDEF TP, credito, NAST, BAdI ordine (sap_get_object_details on_premise)
- Released A (S4CORE): I_JOURNALENTRYTP (AC-INT), I_SALESORDERTP (SD-SLS-API), I_BILLINGDOCUMENTTP (SD-BIL), I_PRODUCTTP_2 (LO-MD-MM), I_PURCHASEORDERTP_2 (MM-PUR-PO), I_MATERIALDOCUMENTTP (MM-IM-GF). Campi (XBLNR, ZUONR, MATKL, BSTKD, date di schedulazione) e azioni modificabili: NON letti (il tool non espone le BDEF): da verificare in ADT. BAPI_ACC_DOCUMENT_POST C notToBeReleased; BAPI_SALESORDER_CHANGE B; BAPI_PO_CHANGE B; successore da verificare.
- Credito: I_CREDITMANAGEMENTACCOUNT, I_CREDITMANAGEMENTBP, I_CREDITMANAGEMENTSEGMENT, I_CREDITMANAGEMENTSEGMENTTXT released A (FIN-FSCM-CR). I_CREDITMANAGEMENTEXPOSURE / I_CREDITEXPOSURE non trovate; SKFOR, SSOBL, SAUFT non verificati come oggetti.
- Output: I_OutputRequest, API_OUTPUT_REQUEST_SRV non trovati; nessun successore rilasciato di NAST trovato; CL_APOC_OUTPUT_REQUEST_API (CA-GTF-OC, released A, SAP_ABA) rilasciata ma sostituto di NAST non verificato. DD02L e TFDIR non nel dataset. CL_ABAP_TYPEDESCR released A.
- BAdI ordine cliente: BADI_SD_SALES, BADI_SD_SALES_DOC non trovati; nessun BAdI SD pertinente ai controlli al salvataggio; I_SALESDOCUMENT e I_SALESDOCUMENTITEM released A (SD-SLS). Key User extensibility: nessun oggetto trovato.

## Settima tornata (2026-12-12): app standard per il back to standard (SAP Help 2025.002 dove indicato)
- "Display Line Items in General Ledger" F2217: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/5866bce8a9694933b4ef1f50f7acd83f/484056a8a72343f69e31c61a3164b275.html?version=2025.002 (letta intera, 2025 FPS02). "Manage Journal Entries - New Version" F0717A (stessa pagina); l'app standalone «Display Journal Entry»/FB03: non trovata, da verificare.
- "Display G/L Account Balances - Summary/Journal Entry Views" F2141: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/91ff4cde197c4db0b4a322f74b1cd6c8/f90ca257107aa30be10000000a44147b.html?version=2025.002 (verificata; filtri diversi da Display Line Items).
- "Display Customer Balances" F0703: deprecata dal 2022.002, successore F0703A (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f5d3e1005efd4e86acf9a65abf428082/cf8363bb7c3248199713f56b3c9dd5f1.html?version=2022.002, snippet). "Display Supplier Balances" F0701: deprecata, successore F0701A (…/1d66668944e6462b9a3325cd0a861864.html?version=2022.002, snippet). "Manage Payment Blocks" F0593 -> F0593A (deprecata 2022.002).
- Credito: "Display Credit Exposure", "Display Credit Master Data", "Manage Documented Credit Decisions" eliminate dal launchpad da S/4HANA 2021 (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e296651f454c4284ade361292c633d69/3490dc3c142648479bbafd378ac5438f.html?version=2021.000, snippet); successore 2025 da verificare.
- Stock - Multiple Materials: documentata 2021 (…/59983f796784482296672f560f34e166.html?version=2021.000, snippet); ID e pagina 2025 da verificare.
- NON trovati/da verificare (nessuna app confermata): Manage Customer/Supplier Line Items, Supplier Payment Aging, Material Documents Overview, Material Valuation, Manage Sales Orders (ID), Sales Order Fulfillment, Manage Output Items, Manage Dunning / Dunning Proposal. Nessun back to standard va scritto per queste funzioni senza conferma (Fiori Apps Reference Library).
