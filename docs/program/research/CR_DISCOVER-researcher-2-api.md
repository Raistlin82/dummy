# CR_DISCOVER — risposta di nova-researcher (2/3, moduli funzione, classi, API di scrittura)

Thread sthr_01RxzGD2u8hHo7SPb33LH1wA · fonti lette il 2026-12-10 · testo integrale della risposta, salvato dal Lead.
Sistema: "private_cloud" (Cloudification Repository, usato come proxy di S/4HANA 2025 on-premise); dove indicato, anche "on_premise". Fonte principale: sap_get_object_details / sap_search_objects (SAP API Release State, repository SAP/abap-atc-cr-cv-s4hc). Il campo "state" è quello del repository; "cleanCoreLevel" quello restituito dallo strumento.

## 1) Stato / Clean Core / successore (private_cloud; uguali su on_premise dove verificato)
- BAPI_TRANSACTION_COMMIT (FUGR BAPT, SAP_BASIS BC-MID-API): released, A.
- GUI_UPLOAD, GUI_DOWNLOAD (FUGR SFES, BC-FES-GUI): classicAPI, B. Nessun successore. On_premise: classicAPI, B.
- READ_TEXT (FUGR STXD, BC-SRV-SCR): classicAPI, B. Nessun successore. On_premise: classicAPI, B.
- LIST_FREE_MEMORY: found=false nel repository (non classificato): da verificare.
- JOB_OPEN, JOB_CLOSE (FUGR BTCH, BC-CCM-BTC): notToBeReleased, C. Successore: CLAS CL_APJ_RT_API (released, A, BC-SRV-APS-APJ). On_premise: stesso esito.
- CONVERSION_EXIT_MATN1_INPUT (FUGR OMCV, SAP_ABA CA-GTF-TS-LO): classicAPI, B. Nessun successore indicato.
- BAPI_SALESORDER_CREATEFROMDAT2 (FUGR 2032, S4CORE SD-SLS-GF): notToBeReleased, C. Successore: BDEF I_SALESORDERTP (released, A, SD-SLS-API). On_premise: stesso esito.
- BAPI_SALESORDER_CHANGE (FUGR 2032): classicAPI, B, nessun successore. Nota: stesso gruppo funzioni della CREATEFROMDAT2 ma classificazione diversa (C vs B).
- BAPI_PO_CHANGE (FUGR 2012, MM-PUR-PO): classicAPI, B. Nessun successore.
- BAPI_ACC_DOCUMENT_POST e BAPI_ACC_DOCUMENT_CHECK (FUGR ACC9, AC-INT): notToBeReleased, C. Nessun successore indicato. On_premise POST: stesso esito.
- I_SalesDocumentItem (DDLS, SD-SLS): released, A.
- I_JournalEntry (DDLS, FI-FIO-GL-IS): released, A.

## 2) BDEF (private_cloud e on_premise, S4CORE)
- I_SALESORDERTP (SD-SLS-API): released, A.
- I_PURCHASEORDERTP_2 (MM-PUR-PO): released, A.
- I_JOURNALENTRYTP (AC-INT): released, A.
- Operazioni (create/update/Post), azioni e limiti: NON verificati.
- Indizio (solo snippet, pagina non letta): sap-help-3b7c47d7546642f094ecf6890e373845 (S/4HANA Cloud Public Edition 2602, "API for Invoice and Down Payment Posting"): I_JOURNALENTRYTP per registrare fatture e acconti. Non confermato.

## 3) User exit MV45AFZZ / USEREXIT_SAVE_DOCUMENT_PREPARE
- Non è nel repository (è una FORM nell'include MV45AFZZ di SAPMV45A): nessun livello dal repository.
- SAP Help, "SAP S/4HANA Implicit Enhancements", sap-help-1bd718a0d75d4f99a8041c60fce8b814 (versione 2023): riporta USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ) come punto dell'implicit enhancement /SLCE/EHI_ORDER_CONFIG. Non è un punto di estensione rilasciato.
- Deduzione: una user exit classica non è un'API rilasciata; la sua modifica non è A/B. C o D non verificato.
- Punto di estensione rilasciato: SAP Help "Business Add-Ins (BAdIs) for Sales Documents", sap-help-66a2f4107e754be68a458408eb332d91, versione 2025 FPS02, letta 2026-12-10: SD_SLS_CHECK_HEAD (check header), SD_SLS_CHECK_ITEM (check item), SD_SLS_CHECK_BEFORE_SAVE ("Check of Sales Documents Before Saving: check sales document data or item data before saving, or cancel saving").
- Stato (ES_SD_SLS_EXTEND, S4CORE, SD-SLS-EXT): SD_SLS_CHECK_HEAD released A (private_cloud e on_premise); SD_SLS_CHECK_ITEM released A (on_premise); SD_SLS_CHECK_BEFORE_SAVE released A (on_premise). Non verificato su private_cloud; copertura del flusso BAPI non verificata.

## 4) ABAP SQL su tabelle non rilasciate (private_cloud: notToBeReleased → cleanCoreLevel C "Internal / Stable")
- MARA (→ I_PRODUCT, I_PRODUCTSALES…), VBAK (→ I_SALESDOCUMENT), VBAP (→ I_SALESDOCUMENTITEM), BSEG (→ I_OPERATIONALACCTGDOCITEM), BKPF (→ I_JOURNALENTRY), EKKO (→ I_PURCHASEORDERAPI01): tutte C.
- Lo strumento non assegna D alle tabelle notToBeReleased; D (noAPI) non verificato su un oggetto in questa sessione.

## Non verificato / da verificare
LIST_FREE_MEMORY; operazioni delle tre BDEF; livello della user exit classica; SD_SLS_CHECK_BEFORE_SAVE su private_cloud e copertura delle BAPI; successori di GUI_*, READ_TEXT, CONVERSION_EXIT_MATN1_INPUT, BAPI_PO_CHANGE, BAPI_ACC_DOCUMENT_*; incoerenza BAPI_SALESORDER_CREATEFROMDAT2 (C) / BAPI_SALESORDER_CHANGE (B); pagina sap-help-3b7c47... non letta.
