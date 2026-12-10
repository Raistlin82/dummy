# CR_ESTIMATE — risposte di nova-researcher (letto 2026-12-10)

Domande poste da A-13 (CR_ESTIMATE) e inoltrate dal Lead a nova-researcher (thread sthr_01KVHaQnQmFvj5DPmEew3C8r). Testo della risposta riportato com'è.

1. abap2UI5 — installazione e prerequisiti
- Fonte: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (snippet di ricerca).
- Procedura: abapGit nel sistema; autorizzazione sviluppatore e diritto di creare/attivare un nodo ICF in SICF; pacchetto trasportabile "con Productive Usage"; pull di una release e non di main per uso produttivo; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run; nodo SICF nella Handler List, attivato; verifica con "Test Service".
- ABAP Language Versions: l'handler è l'unico punto dove conta la distinzione Standard/ABAP Cloud; le app sono indipendenti.
- Ruoli specifici e procedura di produzione completa: da verificare. Release SAP_BASIS minima: non trovata (esiste una build "7.02-downported" della release 1.146.0, https://github.com/abap2ui5/abap2ui5/releases/, snippet del 14.12.2025).
- ABAP Cloud on-premise: https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENS4_HANA_CLOUD_ABAP_ENV_GLOSRY.html (snippet).

2. abap2UI5 — upload/download e stampa
- Upload/download: sì, con l'addon abap2UI5-addons/ui-toolkit (https://github.com/abap2UI5-addons/ui-toolkit): z2ui5_cl_utk_pop_file_dl, z2ui5_cl_utk_pop_file_ul (byte del file, anche binari, i_multiple, i_file_type). Addon da installare con abapGit, non nel core.
- Stampa: z2ui5_cl_utk_pop_print (dispositivo di output, copie, stampa immediata). Stampa spool/form/etichette: NON verificata. z2ui5_cl_utk_pop_job: "Standard ABAP only".
- Community: https://community.sap.com/t5/technology-blog-posts-by-members/abap2ui5-4-advanced-functionality-amp-demonstrations/ba-p/13560294 (snippet).

3. Credit Management (FIN-FSCM-CR)
- I_CreditExposureItem: released, Clean Core A, on-premise S4CORE, FIN-FSCM-CR (sap_get_object_details). Help: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/93e5af96e585443b9481349e9fec8545.html (2025.002): "current credit exposure items associated with specific business partners and credit segments". Campi: BusinessPartner, CreditSegment, CreditManagementLineItem, BusinessObjectType, CreditExposureCategory, ExposureAmount, HedgedAmount, Currency, OriginalLiableBusinessPartner. Autorizzazioni: B_BUPA_GRP, B_BUPA_RLT, B_BUP_DCPD, B_BUP_PCPT, F_UKM_SGMT.
- Altre CDS A: I_CreditManagementAccount, I_CreditManagementBP, I_CreditManagementSegment, I_CrdtMAccountCreditLimit, I_CreditAccountAdditionalInfo, I_CreditBlockReason, I_CreditControlArea, I_CreditControlArea2Segment, I_CreditCheckRule.
- Mappa KNKK SKFOR/SSOBL/SAUFT → CreditExposureCategory/ExposureAmount: NON verificata. SI di KNKK: non trovato. Task list conversione FI-AR-CR → FIN-FSCM-CR: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/0bfd0ef8ac604566b03299809b86b10e/3c71a457bc4a6c10e10000000a441470.html (2025 FPS02).

4. Output Control (sostituzione di NAST)
- Nessuna CDS I_OutputRequest/I_OutputRequestItem C1 on-premise trovata (solo I_FLDLOGSSHPTVOYOUTPUTREQUEST, non pertinente).
- CL_APOC_OUTPUT_REQUEST_API: released, Clean Core A, on-premise SAP_ABA, CA-GTF-OC. Metodi e capacità di leggere gli item in errore: NON verificati.
- Guida DSAG: https://marianfoo.github.io/DSAG-ABAP-Guide/forms/output-solutions/ (snippet).

5. I_JournalEntryTP / D_JournalEntryPostParameter
- I_JOURNALENTRYTP (BDEF): released, Clean Core A, on-premise S4CORE, AC-INT.
- D_JOURNALENTRYPOSTPARAMETER: on-premise (BDEF e CDS_STOB) notToBeReleasedStable, Clean Core D "No API"; su public cloud DDLS released A.
- BAPI_ACC_DOCUMENT_POST: notToBeReleased, Clean Core C, FUGR ACC9.
- Help cloud: https://help.sap.com/docs/SAP_S4HANA_CLOUD/ee9ee0ca4c3942068ea584d2f929b5b1/3b7c47d7546642f094ecf6890e373845.html (2602.00).
- BAPIACHE09/BAPIACGL09/BAPIACCR09: non trovate; confronto campo per campo non fatto.

6. Application jobs (IF_APJ_*)
- IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT: released, Clean Core A, on-premise SAP_BASIS, BC-SRV-APS-APJ. Altri A: IF_APJ_DT_DEFAULTS, IF_APJ_RT_RUN, IF_APJ_RT_JOB_NOTIF_EXIT, IF_APJ_RT_VALUE_HELP_EXIT, IF_APJ_TYPES, IF_APJ_JT_CHECK_20, CL_APJ_RT_API, CL_APJ_DT_CREATE_CONTENT, CL_APJ_JT_CHECK_BASE(_20). Deprecati: IF_APJ_JT_CHECK (→ IF_APJ_JT_CHECK_20), CL_APJ_SCP_TOOLS.
- Help BTP: https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/99dcde1a72ed4e7fb0959ead46a7fbf5.html ; https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/e58737f463534a23bff0e9f21f7ee6d0.html (snippet).
- Community: https://community.sap.com/t5/technology-blog-posts-by-sap/transforming-classic-abap-to-abap-cloud-from-background-jobs-to-application/ba-p/13969515 (30.12.2024).
- Release di partenza on-premise e SAJC/SAJT come API: da verificare.
