# CC_POTENTIAL_REVIEW — risposte di nova-researcher (letto 2026-12-10)

Domande poste dal Lead (thread sthr_01KYndNCiReF9Gaxg843LiYn). Testo della risposta riportato com'è, in sintesi fedele.

Nota metodologica: stato di rilascio da sap_get_object_details / sap_search_objects (repository SAP/abap-atc-cr-cv-s4hc). Simplification List 2025 (SIMPL_OP2025.pdf) non leggibile (url_not_allowed): citazioni dalla 1511 e da fonti secondarie. Community = fonte non ufficiale.

## 1. EML su I_JournalEntryTP
- BDEF I_JournalEntryTP: released, A, S4CORE, AC-INT (on-premise e private cloud).
- D_JOURNALENTRYPOSTPARAMETER (CDS_STOB): notToBeReleasedStable, D, No API on-premise. Anche D_JOURNALENTRYPOSTCURRENCYAMTP, D_JOURNALENTRYPOSTGLITEMP, D_JOURNALENTRYPOSTAPITEMP: notToBeReleasedStable, D.
- Change: D_JOURNALENTRYCHANGEPARAMETER (BDEF), D_JOURNALENTRYCHANGEGLITEMP, D_JOURNALENTRYCHANGEAPARITEMP: notToBeReleasedStable, D on-premise. Nessuna alternativa released trovata per testo di testata, XBLNR, blocco/chiave di sollecito su riga: da verificare.
- BAPI_ACC_DOCUMENT_POST: notToBeReleased, C. BAPI_ACC_DOCUMENT_CHECK: notToBeReleased, C. BAPI_ACC_DOCUMENT_REV_POST, BAPI_ACC_DOCUMENTS_RECORD, BAPI_ACC_DOCUMENT_REV_CHECK: classicAPI, B. BAPI_ACC_DOCUMENT_DISPLAY: noAPI, D.
- Community (non ufficiale): https://community.sap.com/t5/technology-q-a/abap-rap-and-bapis/qaq-p/12600309 ; https://community.sap.com/t5/technology-q-a/released-api-for-f-07-fb01-f-44-equivalent-posting-in-sap-s-4hana-public/qaq-p/14346227 ("I_JournalEntryTP is the correct business object … but its operations are limited in the public cloud").
- Nessuna nota SAP ufficiale trovata sul posting da ABAP Cloud on-premise: da verificare. Comportamento ATC non verificato.

## 2. CL_APOC_OUTPUT_REQUEST_API
- Released, A, SAP_ABA, CA-GTF-OC. Metodi: non trovati nella documentazione.
- Oggetti released A collegati: DTEL APOC_OR_OUTPUT_STATUS, APOC_OR_ITEM_ID, APOC_OR_DISPATCH_TIME, APOC_APPL_OBJECT_ID, APOC_OUTPUT_TYPE, APOC_CHANNEL, APOC_RECEIVER_ID, APOC_CREATED_AT, APOC_LCHANGED_AT; BAdI APOC_ADD_EMAIL_RECIPIENTS, APOC_RECIPIENT_BASED_DEFAULTS, APOC_SET_OUTPUT_DOCUMENT_NAME; interfacce IF_APOC_ADD_EMAIL_RECIPIENTS, IF_APOC_RECIPIENT_BASED_DEF, IF_APOC_SET_OUTPUT_DOC_NAME.
- IF_APOC_OUTPUT_REQUEST_C citata in https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/troubleshooting-the-new-output-management-in-inventory-management/ba-p/13579200 : stato non verificato.
- Nessuna CDS/OData released per output falliti trovata (solo I_FLDLOGSSHPTVOYOUTPUTREQUEST, non pertinente).
- HELP "Output Management for Billing Documents" https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/4d39be573632162be10000000a441470.html (2025.002): rimanda a output control CA-GTF-OC.
- SI per NAST/output in SD: non trovato (Simplification Item Catalog dietro login).

## 3. Credit Management
- I_CreditExposureItem: released, A, FIN-FSCM-CR, S4CORE. Altri A: I_CreditManagementAccount, I_CreditManagementBP, I_CreditManagementSegment, I_CreditManagementSegmentTxt — HELP "CDS Views for Receivables Management" https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/ef6799c84da64eb3aa51ba8b4eed8d3c.html?version=2025.002
- Mappa KNKK-SKFOR/SSOBL/SAUFT → categorie di esposizione: non trovata.
- Simplification List 1511 FPS02 https://help.sap.com/doc/pdfa4322f56824ae221e10000000a4450e5/1511%20002/en-US/SIMPL_OP1511_FPS02.pdf : "Credit Management (FI-AR-CR) is not available as part of SAP S/4HANA. The functional equivalent in SAP S/4HANA is SAP Credit Management (FIN-FSCM-CR)."
- Nota 2270544 "S4TWL - Credit Management" (citata dalla community, non letta). Task list conversione: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/0bfd0ef8ac604566b03299809b86b10e/3c71a457bc4a6c10e10000000a441470.html

## 4. Simplification Item
- KONV → PRCD_ELEMENTS: https://help.sap.com/docs/SLTOOLSET/a882504353b1407da13a271cf9dfcaf5/92b9d8271fcc4ca2b690b8579b702021.html ("KONV … in target release replaced by PRCD_ELEMENTS"). ID: da verificare.
- VBUK/VBUP: Simplification List 1511 FPS02 "Elimination of status tables VBUK, VBUP: Status fields have been moved to the corresponding header…". ID: da verificare.
- MKPF/MSEG → MATDOC: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/75bcb6531de6b64ce10000000a174cb4.html (2025.002) "a new single table MATDOC instead of the existing tables MKPF and MSEG"; https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html
- MARD/MBEW: https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167795.html ; viste di compatibilità non verificate.
- BSID/BSAD/BSIK/BSAK/BSIS: solo fonte secondaria https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021
- MATNR 40: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002); nota 2267140 "S4TWL – Material Number Field Length Extension" (citata in https://help.sap.com/docs/SUPPORT_CONTENT/ficontrolling/3361878146.html).
- Nota 3627152: dalla community (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 ; https://community.sap.com/t5/artificial-intelligence-blogs-posts/assessing-clean-core-a-hands-on-atc-kernseife-walkthrough-series-3-part-2/ba-p/14481667) fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; non è una nota di release state. Testo ufficiale non letto.

## 5. Billing
- I_BillingDocumentTP (BDEF e CDS_STOB): released, A, SD-BIL. Operazioni/campi aggiornabili: non verificati dalla documentazione.
- C_BILLINGDOCUMENTITEMBASICDEX deprecated → C_BILLINGDOCITEMBASICDEX_1.

## 6. I_ProductTP_2
- BDEF e CDS_STOB released, A, LO-MD-MM. Copertura plant/storage location/valutazione: non verificata dalla documentazione. Community (non ufficiale) https://community.sap.com/t5/technology-blog-posts-by-members/creating-material-master-data-in-sap-s-4hana-using-rap-and-eml/ba-p/14300852 usa MODIFY ENTITIES OF I_ProductTP_2 PRIVILEGED.
