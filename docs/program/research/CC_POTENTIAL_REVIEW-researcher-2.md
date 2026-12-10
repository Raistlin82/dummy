# CC_POTENTIAL_REVIEW — risposte di nova-researcher, secondo giro (letto 2026-12-10)

Domande di A-02 inoltrate dal Lead (thread sthr_017JRQvQ66fDStz12JYzcKuD). Stato di rilascio da sap_get_object_details / sap_search_objects (repository SAP/abap-atc-cr-cv-s4hc); pagine SAP Help 2025 FPS02 on-premise salvo indicazione.

## 1. EML su Post/Change di I_JournalEntryTP — NON CONFERMATO
- I_JournalEntryTP (BDEF): released, A, S4CORE, AC-INT (private_cloud e on_premise).
- D_JOURNALENTRYPOSTPARAMETER (BDEF e CDS_STOB) e D_JOURNALENTRYCHANGEPARAMETER (BDEF): notToBeReleasedStable, D "No API" (private_cloud; on_premise non verificato in questo giro). D_JOURNALENTRYREVERSEPARAMETER (CDS_STOB): released, A.
- ABENABAP_RELEASE_CONTRACTS https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENABAP_RELEASE_CONTRACTS.html : "This contract ensures a technically stable public interface for system-internal use. Existing visible components, for example parameters, elements, or CDS associations, must not be changed in an incompatible way." Glossari ABENC1_CONTRACT_GLOSRY, ABENRAP_DERIVED_TYPE_GLOSRY, ABENRAP_OUTPUT_DER_TYPE_GLOSRY.
- Nessuna definizione di "notToBeReleasedStable" né regola su oggetti stable come parametri di API rilasciate; nessuna pagina che confermi EML su Post/Change. Da verificare con ATC e nota SAP.

## 2. Categorie di esposizione (FIN-FSCM-CR)
- HELP "Credit Exposure Category" (S/4HANA Cloud 2608.500) https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/4afbe04131d54863868d5afd7c6d6ba3.html : 100 Open Orders; 110 Service Order & Service Contract; 150 Trading Contract; 200 Open Invoices; 300 Special Credit Exposure (anticipi, accantonamenti); 400 Delivery Value; 410 Service Confirmations; 500 Billing Document Value; 550 Agency Document.
- HELP "Liability Categories" on-premise 2025 FPS02 https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/c4cec0e941fb4163959cb7d9916c0256.html : 100, 400, 500, 200, 300. Customizing: FSCM > Credit Management > Credit Risk Monitoring > Credit Exposure Update > Define Liability Categories.
- KNKK: SKFOR = "Total receivables (for credit limit check)"; SSOBL = "Relevant special liability for credit limit check" (BI Content 7.57 https://help.sap.com/docs/BI_CONTENT_757/a8bf810ad0e94bb4a6527e93881dab18/607d895360b93d58e10000000a174cb4.html). Mappatura esplicita non trovata; SAUFT non trovato. Inferenza del ricercatore (non documentata): SKFOR ≈ 200 (+500/400), SSOBL ≈ 300, SAUFT ≈ 100.
- I_CREDITEXPOSUREITEM released A; DTEL UKM_COMM_TYP released A; tabella testi UKMCOMM_TYPEST.

## 3. Output Control (APOC)
- Released A (SAP_ABA, CA-GTF-OC): CL_APOC_OUTPUT_REQUEST_API; DTEL APOC_APPL_OBJECT_TYPE, APOC_OUTPUT_TYPE, APOC_RECEIVER_ID, APOC_CHANNEL…; BAdI APOC_ADD_EMAIL_RECIPIENTS, APOC_RECIPIENT_BASED_DEFAULTS, APOC_SET_OUTPUT_DOCUMENT_NAME; INTF IF_APOC_*.
- APOC_AUTHORITY: non trovato nel repository. Valori di APOC_I_OBJ_TYPE: non trovati. Nota 2791338 citata da https://marianfoo.github.io/DSAG-ABAP-Guide/forms/output-solutions/ (non letta).

## 4. Assegnazione in fatturazione (VBRK-ZUONR) — NESSUN BAdI TROVATO
- BAdI rilasciati SD-BIL trovati: SD_BIL_FLEX_NUMBERING (numerazione flessibile, documentazione non letta), LE_SHP_ICO_BILLINGDATA, BADI_J3RM_RN_BILLING, JVA_BADI_INVOICE_HEADER, FKK_EVENT_*, BADI_SD_UPDATE_PLVAL. Nessuno riguarda l'assegnazione.

## 5. CONVERSION_EXIT_MATN1_INPUT
- CONVERSION_EXIT_MATN1_INPUT e _OUTPUT: classicAPI, B, SAP_ABA, CA-GTF-TS-LO (FUGR OMCV), private_cloud e on_premise (repository). Nota: sul sistema API_STATE dava C1 NOT_RELEASED → conflitto già registrato in CR_DISCOVER.
- Rilasciati A: BADI_MATN1, IF_EX_BADI_MATN1, DOMA/DTEL MATNR, MATNR40, MATNR_EXTERNAL. Nessuna classe/funzione di conversione rilasciata trovata.

## 6. Documenti parcheggiati
- I_JournalEntry released A; HELP https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/bc3ccd578b90a856e10000000a44147b.html : "provides access to all details of an accounting document header (database table BKPF)"; BSTAT/parcheggiati non citati.
- Viste rilasciate A per i parcheggiati (FI-FIO-GL-IS): I_PARKEDOPLACCTGDOCUMENT, I_PARKEDOPLACCTGDOCITEM, I_PARKEDOPLACCTGDOCGLITEM, I_PARKEDOPLACCTGDOCASSETITEM, I_PARKEDOPLACCTGDOCPYBLSITEM, I_PARKEDOPLACCTGDOCRBLSITEM. HELP https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/d339c2b9a6314e308e96e92635ef61f4.html . I_ParkedJournalEntry non esiste nel repository.
- SAP Support Content "Parking tables overview" https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361880236.html : BKPF con BSTAT='V', dati in VBKPF/VBSEG*.
