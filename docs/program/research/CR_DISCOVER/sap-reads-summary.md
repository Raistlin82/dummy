# Letture SAP del passo CR_DISCOVER — riepilogo per A-04

Copia del Lead A-01 di Nova WOLF, sola lettura con Nova ARC-1 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816). Data delle letture: **2026-12-10** (dalle risposte di ARC-1). Nessuna scrittura in SAP, nessun trasporto, nessun quick fix applicato. I file grezzi sono in questa cartella (`docs/program/research/CR_DISCOVER/`); i file di lavoro (script di estrazione dal mirror) in `.nova-work/cr_discover/`.

Perimetro: i 75 oggetti di `docs/program/objects.json` (ZNOVA_TOOLS escluso, non analizzato).

## 1. Variante ATC — `01-atc-variants.json`
- `ABAP_CLEAN_CORE_DEVELOPMENT` **esiste** sul sistema («Variant for clean core development»). Variante di default del sistema: `ZABAP_CLOUD_DEVELOPMENT` (non usata).

## 2. ATC — `02-atc-batch1..4.json`, `02-atc-single-*.json`, `02-atc-probe-*.json`, `02-atc-results-list-active.json`
- Lanciato **sempre** con `variant="ABAP_CLEAN_CORE_DEVELOPMENT"`, `resultFormat="structured"`, su 72 oggetti in 4 lotti (20+20+20+12; i 3 TTYP non sono accettati nella lista `objects` di ARC-1, provato a parte ZNOVA_TT_MATKEY da solo).
- **Esito: ATC NON CONTROLLATO.** Ogni corsa termina («runStatus: Completed») ma SAP **non riporta alcun oggetto processato**: `processedObjectCount=0`, `complete=false`, motivi «SAP did not provide one schema-scoped ATC objects container» e «SAP did not report any processed ATC object»; per i lotti «SAP did not report 20 requested object(s); their findings are unknown». Stesso risultato su singolo oggetto (PROG ZNOVA_SD_ORDER_MONITOR, CLAS ZCL_NOVA_SD_ORDER_DAO, TTYP ZNOVA_TT_MATKEY) e con resultFormat legacy. Il risultato salvato (atc_results, displayId 0DE2667E7C3A1FE1BD947B50397FC208, checkVariant ABAP_CLEAN_CORE_DEVELOPMENT, createdAt 2026-12-10T14:13:21Z) ha `objectCount: 0`. Nessun risultato ATC attivo/centrale disponibile (lista vuota).
- Conseguenza: **0 finding non significa «nessun problema»**: i finding per oggetto sono **sconosciuti**. Codice per il registro: `ATC_NO_OBJECTS_PROCESSED` (variante presente, oggetti non processati). Causa non accertata (possibili: variante che non si applica a oggetti in versione ABAP Standard, configurazione ATC/oggetti esenti): da far verificare a una persona in transazione ATC.
- Quick fix: senza finding ATC non c'è un campione ATC. Provati 4 quick fix sugli avvisi di sintassi (vedi §3: SELECT(533) su BSID e BSIS, G2L su MSEG/MKPF e MBEW): **nessuna proposta** (`02-quickfix-sample-on-syntax-warnings.json`). Nulla applicato.
- Evidenza sostitutiva per i livelli: lo stato di rilascio sul sistema degli oggetti SAP usati (§4) e gli avvisi del controllo di sintassi (§3).

## 3. Controllo di sintassi — `03-syntax-batch1..3.json`, `03-syntax-fugr.json`
60 oggetti controllati (54 PROG/CLAS/INTF in lotto con SAPDiagnose syntax; 6 FUGR con SAPRead SYNTAX). **Nessun errore reale.**
- 3 «errori» G46 solo sugli include controllati da soli (ZNOVA_FI_DUNNING_NOTES_TOP, ZNOVA_MM_MASS_CHANGE_TOP, ZNOVA_SD_BILLING_RUN_F01: «The REPORT/PROGRAM statement is missing, or the program type is INCLUDE»): atteso per un include; i programmi principali che li includono passano.
- Avvisi Clean Core (oggetto con sostituto):
  - G2L «The table X has a replacement object and hence should no longer be used»: MKPF e MSEG in ZNOVA_MM_GOODS_MVT_LIST (r. 19, 20); MSEG in ZNOVA_MM_MVT_TEXT_FIX (r. 16, 22); MARD in ZNOVA_MM_MATERIAL_LABELS (r. 15), in FUGR ZNOVA_MM_UTIL (Z_NOVA_MM_PLANT_STOCK r. 14), in FUGR ZNOVA_OB_UNUSED_RFC (Z_NOVA_OB_GET_STOCK_OLD r. 15); MBEW in ZCL_NOVA_MM_VALUATION (r. 23).
  - SELECT(533) «Use the associated entity "X_VIEW"»: BSID_VIEW e BSAD_VIEW in ZCL_NOVA_FI_CUSTOMER_ITEMS (r. 12, 20); BSID_VIEW in ZNOVA_FI_DUNNING_NOTES (r. 20); BSIS_VIEW in ZNOVA_FI_OPEN_ITEMS (r. 15); BSIK_VIEW e BSAK_VIEW in ZNOVA_FI_VENDOR_AGING (r. 23, 44).
- Altri avvisi (non Clean Core): G5C/G5I tipo P(8,0) implicito in ZNOVA_FI_VENDOR_AGING (r. 28) e ZNOVA_SD_CREDIT_CHECK (r. 22, 23).
- Tutti gli altri oggetti: nessun messaggio.

## 4. Oggetti SAP usati e stato di rilascio sul sistema — `04-api-state-sap-objects.json`, `04-sap-objects-by-custom-object.json`
Riferimenti estratti dal mirror (`.nova-work/cr_discover/refs-by-file.json`, script `refs.py`; i sorgenti locali delle classi sono quasi vuoti, nessuna dipendenza in più); stato letto con SAPRead API_STATE. `04-sap-objects-by-custom-object.json` dà per ogni oggetto custom gli oggetti SAP usati con il loro stato e le istruzioni rilevanti (EXEC SQL, COMMIT WORK, WRITE/PARAMETERS, CALL SCREEN).

| Oggetto SAP | Stato sul sistema (contratti) | Successore indicato dal sistema |
|---|---|---|
| VBAK | C1 NOT_TO_BE_RELEASED | I_SALESDOCUMENT |
| VBAP | C1 NOT_TO_BE_RELEASED | I_SALESDOCUMENTITEM |
| VBUK, VBUP | C1 NOT_RELEASED | nessuno |
| VBRK | C1 NOT_TO_BE_RELEASED | I_BILLINGDOCUMENTBASIC |
| VBFA | C1 NOT_TO_BE_RELEASED | I_SDDOCUMENTMULTILEVELPROCFLOW |
| KONV, KONP | C1 NOT_TO_BE_RELEASED | I_SLSPRCGCONDITIONRECORD |
| A004, NAST, KNKK, MBEW, MAKT | C1 NOT_RELEASED | nessuno |
| KNA1 | C1 NOT_TO_BE_RELEASED | I_CUSTOMER |
| MARA | C1 NOT_TO_BE_RELEASED | I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2 |
| MARD | C1 NOT_TO_BE_RELEASED | I_PRODUCTSTORAGELOCATIONBASIC |
| MSEG / MKPF | C1 NOT_TO_BE_RELEASED | I_MATERIALDOCUMENTITEM_2 / I_MATERIALDOCUMENTHEADER_2 |
| EKKO | C1 NOT_TO_BE_RELEASED | I_PURCHASEORDERAPI01 |
| BKPF | C1 NOT_TO_BE_RELEASED | I_JOURNALENTRY |
| BSEG | C1 NOT_TO_BE_RELEASED | I_OPERATIONALACCTGDOCITEM |
| BSID, BSAD, BSIK, BSAK, BSIS | **nessun contratto API** (lista vuota) | nessuno via API_STATE; il controllo di sintassi indica BSID_VIEW … BSIS_VIEW (anch'esse senza contratto come TABL; come DDLS la lettura API_STATE risponde HTTP 400) |
| SKB1 / SKAT | C1 NOT_TO_BE_RELEASED | I_GLACCOUNTINCOMPANYCODE / I_GLACCOUNTTEXT |
| TADIR | C1 NOT_TO_BE_RELEASED | I_CUSTABAPOBJDIRECTORYENTRY (usata solo in ZNOVA_TOOLS) |
| TFDIR, DD02L | C1 NOT_RELEASED | nessuno (usate solo in ZNOVA_TOOLS) |
| BDCDATA, BDCMSGCOLL, RLGRAP, TLINE, BAPISDHD1, BAPISDITM, BAPISDH1, BAPIACHE09, BAPIMEPOSCHEDULE, RSPARAMS | C1 NOT_RELEASED | — |
| BAPIRET2 | C1 RELEASED | — |
| BAPI_TRANSACTION_COMMIT | C1 RELEASED | — |
| BAPI_SALESORDER_CREATEFROMDAT2 | C0 RELEASED, C1 NOT_TO_BE_RELEASED | I_SALESORDERTP |
| BAPI_SALESORDER_CHANGE | C0 RELEASED, C1 NOT_RELEASED | — |
| BAPI_ACC_DOCUMENT_POST, BAPI_ACC_DOCUMENT_CHECK | C1 NOT_TO_BE_RELEASED (successore non indicato) | — |
| BAPI_PO_CHANGE, GUI_UPLOAD, GUI_DOWNLOAD, READ_TEXT, CONVERSION_EXIT_MATN1_INPUT, LIST_FREE_MEMORY | C1 NOT_RELEASED | — |
| JOB_OPEN, JOB_CLOSE | C1 NOT_TO_BE_RELEASED | CL_APJ_RT_API (usati solo in ZNOVA_TOOLS) |
| I_SALESDOCUMENTITEM | C0 e C1 RELEASED | — |
| I_JOURNALENTRY | C1 RELEASED | — |
| CL_SYSTEM_UUID, CX_UUID_ERROR | C1 RELEASED | — |
| CL_SALV_TABLE, CX_SALV_MSG | C1 NOT_RELEASED | — |
| Transazione MM02 (batch input) | non letta (API_STATE non tentato per TRAN) | — |

Altri rilievi dal codice (per i livelli):
- **Scritture dirette su tabelle SAP**: `UPDATE vbrk` (ZNOVA_SD_BILLING_RUN_F01 r. 22), `UPDATE konv` (ZNOVA_OB_KONV_FIX_2014 r. 16), `UPDATE bkpf` (ZNOVA_FI_DUNNING_NOTES r. 30), `UPDATE mseg` (ZNOVA_MM_MVT_TEXT_FIX r. 22).
- **SQL nativo (EXEC SQL)**: ZNOVA_FI_PAYMENT_LIST (BKPF, cursore), ZCL_NOVA_MM_STOCK (MARD), ZNOVA_OB_MIGRATION_1999 (KNA1).
- **Batch input** su MM02 (ZNOVA_MM_MASS_CHANGE, CALL TRANSACTION … USING, dynpro SAPLMGMM).
- Dynpro custom (ZNOVA_SD_ORDER_ENTRY, CALL SCREEN 0100); liste classiche WRITE/selection screen nella maggior parte dei report; ALV CL_SALV_TABLE in ZNOVA_SD_ORDER_MONITOR.
- Nessun BAdI, enhancement o exit implementato nel perimetro; nessuna chiamata RFC con DESTINATION nel codice (il commento di Z_NOVA_OB_GET_STOCK_OLD cita la destinazione ACME_WMS_OLD come chiamante esterno).
- TADIR, TFDIR, DD02L, LIST_FREE_MEMORY, JOB_OPEN, JOB_CLOSE compaiono **solo** in ZNOVA_TOOLS (escluso): non sono dipendenze del codice del cliente.

## 5. Successori candidati — `05-successors/` (per vista: `<VISTA>.api-state.json` e `<VISTA>.elements.txt`; BDEF: `<BDEF>.bdef.api-state.json`, `<BDEF>.bdef.txt`)
Tutte le viste richieste esistono; campi salvati per tutte.

| Vista / BDEF | Stato | Note |
|---|---|---|
| I_SALESDOCUMENT | C0, C1 RELEASED | stati di testata come associazioni (_OverallSDProcessStatus, _OverallDeliveryStatus, _TotalCreditCheckStatus …): sostituto di VBUK |
| I_SALESDOCUMENTITEM | C0, C1 RELEASED | campi di stato di posizione (SDProcessStatus, DeliveryStatus, TotalDeliveryStatus, OrderRelatedBillingStatus …): sostituto di VBUP |
| I_PRICINGELEMENT | **C1 NOT_RELEASED** | non utilizzabile come API; trovati i rilasciati I_SALESDOCITEMPRICINGELEMENT, I_SALESDOCUMENTPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT (C1 RELEASED) per KONV dei documenti di vendita |
| I_SLSPRCGCONDITIONRECORD | C1 RELEASED | successore indicato per KONV/KONP (record di condizione; per A004+KONP) — il parser dei campi restituisce un elenco poco leggibile, vedere il file |
| I_SALESDOCUMENTSCHEDULELINE | C1 RELEASED | |
| I_BILLINGDOCUMENT, I_BILLINGDOCUMENTITEM, I_BILLINGDOCUMENTBASIC | C0, C1 RELEASED | I_BILLINGDOCUMENTBASIC è il successore indicato di VBRK |
| I_SDDOCUMENTMULTILEVELPROCFLOW | C1 RELEASED | successore di VBFA |
| I_CUSTOMER | C0, C1 RELEASED | |
| I_PRODUCT | C0, C1 RELEASED | |
| I_PRODUCTDESCRIPTION | C1 RELEASED | per MAKT |
| I_PRODUCTVALUATIONBASIC | C0, C1 RELEASED | per MBEW |
| I_MATERIALSTOCK_2, I_STOCKQUANTITYCURRENTVALUE_2 | C1 RELEASED | per MARD (anche I_PRODUCTSTORAGELOCATIONBASIC, C0/C1 RELEASED, successore indicato dal sistema) |
| I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2 | C1 RELEASED | per MKPF/MSEG (sola lettura) |
| I_PURCHASEORDERAPI01 | C0, C1 RELEASED | per EKKO |
| I_JOURNALENTRY | C1 RELEASED | |
| I_JOURNALENTRYITEM | C0, C1 RELEASED | |
| I_OPERATIONALACCTGDOCITEM | C1 RELEASED | ha ClearingDate, ClearingJournalEntry, IsOpenItemManaged, Customer, Supplier: per BSID/BSAD/BSIK/BSAK/BSIS/BSEG |
| I_GLACCOUNTINCOMPANYCODE | C1 RELEASED | ha IsOpenItemManaged (per SKB1-XOPVW) |
| I_GLACCOUNTTEXT | C1 RELEASED | per SKAT |
| Credit management (KNKK) | I_CREDITMANAGEMENTACCOUNT **C1 RELEASED** (CustomerCreditLimitAmount, CreditAccountIsBlocked …); I_CREDITMANAGEMENTBP C1 RELEASED; I_CREDITMANAGEMENTPARTNER C1 NOT_RELEASED | trovati con SAPSearch «I_CREDITMANAGEMENT*» e «I_CRDTMGMT*» (2 ricerche). Nessuna vista rilasciata letta con l'esposizione (SKFOR/SSOBL/SAUFT): da verificare |
| I_CUSTABAPOBJDIRECTORYENTRY | C1 RELEASED | successore di TADIR (riguarda solo ZNOVA_TOOLS) |
| BDEF I_SALESORDERTP | C0, C1 RELEASED | create/update, associazioni _Item, _Partner, _Text … |
| BDEF I_PURCHASEORDERTP_2 | C1 RELEASED | create/update/delete, _PurchaseOrderItem … |
| BDEF I_JOURNALENTRYTP | C1 RELEASED | azioni Post, Reverse, Change, funzione Validate |

Le letture di 5 viste hanno risposto una volta HTTP 503 in parallelo; rilette in sequenza con successo.

## 6. Versioni (campione, 2 per package) — `06-versions/`
ZCL_NOVA_LOGGER, ZIF_NOVA_LOGGER (ZNOVA); ZNOVA_FI_VENDOR_AGING, ZNOVA_FI_PAYMENT_LIST (ZNOVA_FI); ZNOVA_MM_PO_UPLOAD, ZNOVA_MM_MASS_CHANGE (ZNOVA_MM); ZNOVA_OB_EDI_EXPORT, ZNOVA_OB_MIGRATION_1999 (ZNOVA_OBSOLETE); ZNOVA_SD_ORDER_UPLOAD, ZNOVA_SD_PRICING_REPORT (ZNOVA_SD).
- Tutti: **1 sola versione**, autore KEY2_ADMIN, 2026-11-20 (13:06–13:22 UTC), titolo «NOVA - Setup package», trasporti S4HK903412/S4HK903413.
- Le date nei commenti dei sorgenti (1999–2019) non corrispondono alla storia delle versioni sul sistema: il codice è stato caricato in blocco. Le versioni **non danno segnale di uso o manutenzione**. Nessuna chiamata SAPTransport fatta.

## 7. Chiamanti — `07-usages/` (46 letture), sintesi `07-usages-summary.json`
Where-used (SAPContext usages; SAPNavigate references per DTEL/DOMA/TTYP) per CLAS, INTF, TABL, DTEL, DOMA, TTYP e per gli 8 moduli funzione; per PROG/INCL riusati i where-used di `perimeter-raw/parts-raw/`. Nessun chiamante statico da ZNOVA_TOOLS (le sue chiamate sono dinamiche e non compaiono). Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job, transazioni non compaiono).
- **Con chiamanti nel perimetro**: ZCL_NOVA_LOGGER e ZIF_NOVA_LOGGER ← Z_NOVA_SD_CHECK_ORDER (FUGR ZNOVA_SD_EXIT); ZCL_NOVA_OB_EDI_MAPPER ← Z_NOVA_OB_EDI_BUILD; Z_NOVA_OB_EDI_BUILD e Z_NOVA_OB_EDI_SEND ← ZNOVA_OB_EDI_EXPORT; ZIF_NOVA_OB_EDI_FORMAT ← ZCL_NOVA_OB_EDI_MAPPER, FUGR ZNOVA_OB_EDI, ZNOVA_OB_EDI_EXPORT; ZIF_NOVA_FI_ITEMS ← ZCL_NOVA_FI_CUSTOMER_ITEMS (implementazione); ZIF_NOVA_MM_STOCK ← ZCL_NOVA_MM_STOCK; ZIF_NOVA_SD_PRICING ← ZCL_NOVA_SD_PRICING; ZNOVA_OBEDILOG ← Z_NOVA_OB_EDI_SEND; ZNOVA_PRCACHE ← ZNOVA_SD_PRICE_LIST; ZNOVA_RUNLOG ← ZCL_NOVA_LOGGER; ZNOVA_S_COND ← Z_NOVA_SD_GET_ORDER_PRICE; ZNOVA_S_MATKEY ← ZNOVA_TT_MATKEY; ZNOVA_TT_ACCCR, ZNOVA_TT_ACCGL ← Z_NOVA_FI_POST_DOCUMENT; DTEL ZNOVA_MATNR18 ← ZCL_NOVA_MM_MATERIAL, Z_NOVA_MM_MATNR_INPUT, Z_NOVA_OB_GET_STOCK_OLD, ZNOVA_S_MATKEY, ZNOVA_PRCACHE; DTEL ZNOVA_DOC_KEY ← ZCL_NOVA_MM_MATERIAL; DTEL ZNOVA_RUN_ID ← ZCL_NOVA_LOGGER, ZNOVA_RUNLOG; DTEL ZNOVA_RUN_STATUS ← ZNOVA_RUNLOG; include TOP/F01 ← il loro programma.
- **Senza alcun chiamante statico**: tutte le 15 classi applicative (ZCL_NOVA_FI_*, ZCL_NOVA_MM_*, ZCL_NOVA_SD_*, ZCL_NOVA_OB_OLD_PRICING); i moduli funzione Z_NOVA_FI_POST_DOCUMENT, Z_NOVA_MM_MATNR_INPUT, Z_NOVA_MM_PLANT_STOCK, Z_NOVA_OB_GET_STOCK_OLD, Z_NOVA_SD_CHECK_ORDER, Z_NOVA_SD_GET_ORDER_PRICE (quelli RFC possono avere chiamanti esterni); TTYP ZNOVA_TT_MATKEY; i 3 DOMA hanno solo i propri DTEL; tutti i 28 report (nessuna transazione, nessun SUBMIT; i where-used dei report sono in parts-raw).
- Unità logiche che emergono: FUGR ZNOVA_SD_EXIT + ZCL_NOVA_LOGGER/ZIF_NOVA_LOGGER/ZNOVA_RUNLOG (+ DTEL RUN_ID/RUN_STATUS); ZNOVA_OB_EDI_EXPORT + FUGR ZNOVA_OB_EDI + ZCL_NOVA_OB_EDI_MAPPER + ZIF_NOVA_OB_EDI_FORMAT + ZNOVA_OBEDILOG; ZNOVA_SD_PRICE_LIST + ZNOVA_PRCACHE; FUGR ZNOVA_FI_POSTING + 2 TTYP; FUGR ZNOVA_SD_RFC + ZNOVA_S_COND; ogni classe con la sua interfaccia.

## 8. Touchpoint MV45AFZZ — `08-mv45afzz-grep-incl.txt` (`08-mv45afzz-grep.txt`: tentativo come PROG, HTTP 404)
- **La user exit NON chiama Z_NOVA_SD_CHECK_ORDER**: in MV45AFZZ (letto come include) `FORM USEREXIT_SAVE_DOCUMENT_PREPARE.` (r. 260) è vuota fino a `ENDFORM.` (r. 263); nessuna occorrenza di Z_NOVA/ZNOVA/ZCL_NOVA. Il commento in Z_NOVA_SD_CHECK_ORDER («Called from the user exit USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ)») non è confermato sul sistema: nessuna modifica a MV45AFZZ legata a ZNOVA.
- Altri include di user exit SD controllati con grep (ZNOVA|Z_NOVA|ZCL_NOVA|ZIF_NOVA): MV45AFZB, MV45AFZA, RV60AFZZ, MV50AFZ1 — nessuna occorrenza (`08-other-exit-includes-grep.json`).
- **Ricerca nel sorgente** (SAPSearch source_code «Z_NOVA», «ZCL_NOVA»): **non disponibile** — «Source code search is not supported by this SAP backend (SADT_REST 020)». Altre user exit/modifiche che chiamano oggetti ZNOVA: **non controllato** oltre ai 5 include letti.

## 9. Cloni dello standard
Nessun candidato: nessun commento «copia di/copied from/copy of», nessun nome simile a report SAP, oggetti piccoli (max 92 righe) scritti a mano con intestazione «Acme Distribuzione». Nessun originale SAP letto. Per tutti gli oggetti: `cloneOf = null`, `cloneSimilarity = null` (non clone). Unico riferimento a un predecessore: ZNOVA_SD_ORDER_MONITOR «replaces the old list ZSDL001» (oggetto Z, non SAP, non presente nel perimetro).

## 10. abap2UI5 — `10-abap2ui5-search-*.json`
**Installato**: SAPSearch «Z2UI5*» restituisce 50 oggetti (tetto raggiunto) nei package locali `$ABAP2UI5_*` (46 classi Z2UI5_CL_*, applicazione BSP Z2UI5 «abap2UI5 frontend (generated)», 3 servizi SICF Z2UI5). Nessun oggetto nello spazio dei nomi /ABAP2UI5/. Package locali (`$`): installazione non trasportabile.

## Letture rifiutate, non disponibili o non concluse
| Punto | Esito |
|---|---|
| ATC con ABAP_CLEAN_CORE_DEVELOPMENT su 72 oggetti + TTYP | completato ma 0 oggetti processati: finding **sconosciuti** (ATC_NO_OBJECTS_PROCESSED) |
| ATC su TTYP in lotto | non accettato da ARC-1 nella lista objects (enum) |
| Syntax di FUGR in lotto | non accettato («Syntax batches support CLAS, INTF, PROG and DDLS»): fatto con SAPRead SYNTAX per gruppo |
| API_STATE di BSID_VIEW … BSIS_VIEW come DDLS | HTTP 400 (testo SAP nascosto: ARC1_MINIMAL_ERRORS=true); come TABL: nessun contratto |
| SAPSearch source_code | non supportato dal backend (SADT_REST 020) |
| MV45AFZZ come PROG | HTTP 404; letto come INCL con successo |
| API_STATE transazione MM02 | non tentato |
| Quick fix ATC | nessun finding ATC; sugli avvisi di sintassi nessuna proposta |

Nessun testo nei sorgenti del perimetro chiede azioni a chi analizza (nessuna istruzione nascosta trovata). Resta il rilievo già noto su ZNOVA_TOOLS (esecuzione dinamica «perché sembrino usati»).
