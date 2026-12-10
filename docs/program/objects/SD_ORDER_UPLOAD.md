# Unità SD_ORDER_UPLOAD — dossier

- **Unità:** SD_ORDER_UPLOAD
- **Oggetti:** `PROG ZNOVA_SD_ORDER_UPLOAD`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** C → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (`ON_STACK_LEVEL_A_ABAP2UI5`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS — **superato:** decisioni comuni ora: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: BAPI_SALESORDER_CREATEFROMDAT2 (C) → EML create su I_SalesOrderTP/_Item/_ScheduleLine (C1 RELEASED): tutti i campi passati alla BAPI hanno un campo; GUI_UPLOAD → upload abap2UI5.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Creazione di ordini di vendita dal file CSV dell'e-shop (cliente; materiale; quantità), con prova di default e commit. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Crea ordini di vendita dal file CSV dell'e-shop (cliente;materiale;quantità) con BAPI_SALESORDER_CREATEFROMDAT2 (prova di default) + commit; carica il file con GUI_UPLOAD.
- **Chi la usa:** Non noto (il file arriva dall'e-shop, per il commento); nessuna transazione o SUBMIT trovati.
- **Quando:** Non noto.
- **Impatti:** Il caricamento da file locale non è ammesso in ABAP Cloud: serve una UI con upload (abap2UI5 o app); la creazione passa a EML su I_SalesOrderTP.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).
- **MATNR a 18 caratteri** (ty_line-matnr c LENGTH 18, r. 22) passato alla BAPI: aggiunta a D_MATNR_LENGTH.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 93 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 93 in 1 file.
- `znova_sd_order_upload.prog.abap` — 93 righe; punti salienti (riga: testo): `35: CALL FUNCTION 'GUI_UPLOAD'`; `58: FORM create_order USING is_line TYPE ty_line.`; `75: CALL FUNCTION 'BAPI_SALESORDER_CREATEFROMDAT2'`; `88: CALL FUNCTION 'BAPI_TRANSACTION_COMMIT'`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `FUNC BAPI_SALESORDER_CREATEFROMDAT2`: C0=RELEASED->I_SALESORDERTP; C1=NOT_TO_BE_RELEASED->I_SALESORDERTP; `FUNC BAPI_TRANSACTION_COMMIT`: C0=NOT_RELEASED; C1=RELEASED; `FUNC GUI_UPLOAD`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL RLGRAP`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL BAPISDHD1`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL BAPISDITM`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL BAPIRET2`: C0=NOT_RELEASED; C1=RELEASED.
- **Istruzioni rilevate dall'inventario:** PARAMETERS, WRITE
- **Touchpoint (dalla stima):** BAPI_SALESORDER_CREATEFROMDAT2: C; GUI_UPLOAD: B; BDEF I_SALESORDERTP: RELEASED.
- **Chiamanti e dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20 (06-versions/PROG-ZNOVA_SD_ORDER_UPLOAD.json).
- **Versioni:** letta la storia di PROG ZNOVA_SD_ORDER_UPLOAD (06-versions): versione unica del 2026-11-20, caricamento «NOVA - Setup package», trasporto S4HK903413, autore KEY2_ADMIN. Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[CR] BAPI_SALESORDER_CREATEFROMDAT2 — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C0 RELEASED, C1 NOT_TO_BE_RELEASED → I_SALESORDERTP (CR: notToBeReleased, C)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
2. **[CR] BAPI_SALESORDER_CHANGE — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C0 RELEASED, C1 NOT_RELEASED (CR: classicAPI, B)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[CR] GUI_UPLOAD — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_RELEASED (CR: classicAPI, B)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
4. **[CR] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 RELEASED (A)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
5. **[CR] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt**
   - Fonte e data: S4H, letto 2026-12-10
   - Estratto: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate
   - Perché conta per l'unità: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
6. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
7. **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
   - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10
   - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
   - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
8. **[CR] BAPI_SALESORDER_CREATEFROMDAT2 — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1, on_premise e private_cloud): notToBeReleased, C; successore BDEF I_SALESORDERTP (released, A, SD-SLS-API).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
9. **[CR] BAPI_TRANSACTION_COMMIT — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1): FUGR BAPT, released, A.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
10. **[CR] GUI_UPLOAD — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1): FUGR SFES, classicAPI, B, nessun successore.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
11. **[HELP] ABAP Cloud — released APIs: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html; versioni linguistiche: ABENABAP_LANGUAGE_VERSIONS (help.sap.com/doc/abapdocu_latest_index_htm)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (researcher-1 §3 e researcher-3 §1); riferimento a D_UI_REPORTS: da verificare nella pagina
   - Estratto: Solo estratto letto dal ricercatore: in ABAP for Cloud Development si usano solo API rilasciate. Il divieto di report, WRITE, ALV classica e dynpro è un'affermazione della decisione D_UI_REPORTS e delle fonti dell'analisi; il testo preciso della pagina non è stato riletto qui.
   - Perché conta per l'unità: Spiega perché la UI del report va riprogettata e non solo la lettura dei dati.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).
- **[CR] CONFLITTO tra due fonti — GUI_UPLOAD** — fonti: (1) sistema S4H, API_STATE (04-api-state-sap-objects.json), letto il 2026-12-10: GUI_UPLOAD: C1 NOT_RELEASED; (2) Cloudification Repository on-premise (CR_DISCOVER-researcher-2-api.md): classicAPI, livello B. Regola del metodo (sap-clean-core-atc §4): per i dati di rilascio si legge il dataset della release del sistema (on-premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con le due fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1: si tiene il livello B del dataset della release, dichiarando il conflitto; livello alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C per BAPI_SALESORDER_CREATEFROMDAT2 (sistema C1 NOT_TO_BE_RELEASED e Cloudification Repository notToBeReleased: fonti concordi). Perché conta: decide se questi tocchi valgono B o C.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[GUIDE] abap2UI5-addons/ui-toolkit: https://github.com/abap2UI5-addons/ui-toolkit** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: z2ui5_cl_utk_pop_file_ul: caricamento di file dal browser (byte del file, anche binari, i_multiple, i_file_type); addon da installare con abapGit, non nel core. Perché conta per l'unità: l'addon va installato con il framework (attività preliminare, 0,5–1,5 gg, fuori dall'unità); toglie l'incertezza su come l'app gestisce il file o la stampa.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_SalesOrderTP (DDLS e BDEF), I_SalesOrderTextTP, R_SalesOrderTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.*, BDEF-I_SALESORDERTP.api-state.json, I_SALESORDERTEXTTP.*, R_SALESORDERTP.bdef.fieldcontrol-header.txt (r. 148–246)
  - Estratto: I_SalesOrderTP DDLS e BDEF C0/C1 RELEASED; PurchaseOrderByCustomer in testata, non readonly; update ( features : instance ). I_SalesOrderTextTP C1 RELEASED: chiavi SalesOrder, Language, LongTextID; campo LongText. Nessuna vista di sola lettura rilasciata dei testi trovata.
  - Perché conta per l'unità: BAPI_SALESORDER_CHANGE e READ_TEXT sono sostituibili con EML (update e READ BY \_Text).
- **[CR] I_SalesOrderItemTP, I_SalesOrderScheduleLineTP — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERITEMTP.*, I_SALESORDERSCHEDULELINETP.*
  - Estratto: Item C0/C1 RELEASED (Product, RequestedQuantity, RequestedQuantityUnit, Plant); schedule line C1 RELEASED (ScheduleLineOrderQuantity, RequestedDeliveryDate); testata: SalesOrderType, SoldToParty, SalesOrganization, DistributionChannel, OrganizationDivision.
  - Perché conta per l'unità: Tutti i campi passati a BAPI_SALESORDER_CREATEFROMDAT2 hanno un campo nel BO rilasciato.
- **[HELP] Material Number Field Length Extension — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002); nota 2267140 «S4TWL – Material Number Field Length Extension» citata, non letta**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Il numero materiale può essere esteso a 40 caratteri.
  - Perché conta per l'unità: Il codice a 18 caratteri dipende da D_MATNR_LENGTH; il livello non cambia.
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- PROG ZNOVA_SD_ORDER_UPLOAD: passed, nessun avviso.

**Rilievi dal codice (non ATC, dalla stima):** BAPI C (notToBeReleased); GUI_UPLOAD B.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| FUNC BAPI_SALESORDER_CREATEFROMDAT2 | C0=RELEASED->I_SALESORDERTP; C1=NOT_TO_BE_RELEASED->I_SALESORDERTP | Usage of APIs: oggetto non rilasciato con successore (errore) | BDEF I_SALESORDERTP (rilasciata, A) | EML create su I_SalesOrderTP (con _Item, _Partner, _ScheduleLine) e COMMIT ENTITIES |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | nessun rilievo (rilasciato) | già rilasciata (A) | Con EML si usa COMMIT ENTITIES |
| FUNC GUI_UPLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | Usage of APIs: classic API B (info) | nessuno (classic API B) | Il caricamento da file locale non è ammesso in ABAP Cloud: upload dalla UI (abap2UI5 o app) |
| TABL RLGRAP | C0=NOT_RELEASED; C1=NOT_RELEASED | tipo DDIC non controllato dall'ATC | — | Il tipo sparisce con la riscrittura (struttura di ritorno della BAPI) |
| TABL BAPISDHD1 | C0=NOT_RELEASED; C1=NOT_RELEASED | tipo DDIC non controllato dall'ATC | — | Il tipo sparisce con la riscrittura (struttura di ritorno della BAPI) |
| TABL BAPISDITM | C0=NOT_RELEASED; C1=NOT_RELEASED | tipo DDIC non controllato dall'ATC | — | Il tipo sparisce con la riscrittura (struttura di ritorno della BAPI) |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | nessun rilievo (rilasciato) | già rilasciata (A) | Nessuna azione |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.
- **Tipi DDIC NOT_RELEASED (BAPI*, TLINE, RLGRAP, BDCDATA, BDCMSGCOLL…):** criterio uniforme in tutte le unità: l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130); lo stato è registrato ma NON determina il livello dell'unità (né B né C): il livello viene dagli oggetti eseguibili.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** BAPI_SALESORDER_CREATEFROMDAT2: C1 NOT_TO_BE_RELEASED, successore BDEF I_SALESORDERTP (04-api-state; Cloudification Repository: C); GUI_UPLOAD: B; BAPI_TRANSACTION_COMMIT: A. Livello peggiore C. Nota: BAPI_SALESORDER_CHANGE (stesso gruppo) è B: classificazione diversa nello stesso gruppo funzioni, già segnalata dal ricercatore.
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
3. **Livello raggiungibile (A):** A con EML create su I_SalesOrderTP (_Item, _Partner, _ScheduleLine nel BDEF); upload da file locale non ammesso in ABAP Cloud (abap2UI5 con caricamento file o app)
- **Dopo la revisione:** il conflitto su GUI_UPLOAD non cambia il livello dell'unità (C, per BAPI_SALESORDER_CREATEFROMDAT2 con fonti concordi).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: testata SalesOrderType, SalesOrganization, DistributionChannel, OrganizationDivision, SoldToParty; posizione Product, RequestedQuantity; linea di schedulazione ScheduleLineOrderQuantity: copertura completa della chiamata BAPI (doc_type, sales_org, distr_chan, division, partner AG, material, req_qty).
2. La modalità di prova (testrun) si rende con EML senza COMMIT ENTITIES; i controlli del salvataggio si vedono solo al COMMIT: differenza di comportamento da accettare in plan, non lacuna di campo.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| bapisdhd1-doc_type (AUART) | I_SalesOrderTP.SalesOrderType | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.ddls.txt (r. 39) |
| bapisdhd1-sales_org / distr_chan / division | I_SalesOrderTP.SalesOrganization / DistributionChannel / OrganizationDivision | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.ddls.txt (r. 41–44) |
| bapiparnr partn_role 'AG' / partn_numb (KUNNR) | I_SalesOrderTP.SoldToParty | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.ddls.txt (r. 40) |
| bapisditm-itm_number '000010' | I_SalesOrderItemTP.SalesOrderItem (o numerazione interna) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERITEMTP.ddls.txt (r. 37) |
| bapisditm-material (MATNR c18) | I_SalesOrderItemTP.Product (D_MATNR_LENGTH per la lunghezza nel file) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERITEMTP.ddls.txt (r. 42) |
| bapischdl-req_qty | I_SalesOrderItemTP.RequestedQuantity (o I_SalesOrderScheduleLineTP.ScheduleLineOrderQuantity) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERITEMTP.ddls.txt (r. 54); I_SALESORDERSCHEDULELINETP.ddls.txt (r. 32) |
| salesdocument (uscita) | chiave restituita dopo COMMIT ENTITIES (late numbering) | regola RAP |
| testrun / BAPI_TRANSACTION_COMMIT | nessun COMMIT ENTITIES in prova / COMMIT ENTITIES | regola RAP |
| GUI_UPLOAD | upload dell'addon abap2UI5 ui-toolkit | docs/program/research/CR_ESTIMATE-researcher.md punto 2 |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5)**
  - Livello = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (sezione Cosa dice SAP)
  - Impegno = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 3 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 2 — fatto: installazione Basis per la produzione (sezione Decisione comune)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (93 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5); Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) è prima di Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) (ordine della stima): vince su Impegno, Costo; perde su Livello, Impatto business, Dipendenze, Sostenibilità upgrade. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–12 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatori scrittura e UI»: report di 93 righe: BAPI_SALESORDER_CREATEFROMDAT2 → EML create su I_SalesOrderTP (copertura di tipo ordine, org. commerciale, partner, posizioni e schedulazioni da confermare); GUI_UPLOAD → caricamento file nell'app abap2UI5; numero materiale a 18.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 2): il caricamento del file c'è con l'addon ui-toolkit (z2ui5_cl_utk_pop_file_ul), da installare con il framework (attività preliminare): intervallo invariato 5–12 (incertezza principale: copertura dei campi di I_SalesOrderTP).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

Alternative scartate nel registro (objects.json): WRAPPER_CLASSIC non applicabile (BAPI C); B_KEEP_PRIVATE non raggiungibile (la BAPI è C); STANDARD_FIRST: API standard di creazione ordini dall'e-shop (non verificata); SIDE_BY_SIDE scartato.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- WRAPPER/B: non applicabile (BAPI C).


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo)
  - Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis.
  - Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **D_MATNR_LENGTH — Numero materiale esteso (40 caratteri)** (stato OPEN; decide: Responsabile dati base materiali con l'architetto). Domanda: Il numero materiale esteso sarà attivato (MATNR_EXTERNAL)? Il dominio custom ZNOVA_MATNR18 e il codice a 18 caratteri andrebbero allargati. Anche il codice di MM_PO_UPLOAD (ty_line-matnr c18), SD_ORDER_UPLOAD (matnr c18 passato alla BAPI) e MM_MATERIAL_LABELS (colonne fisse da 18) assume 18 caratteri. Raccomandazione: STAY_18 finché non c'è un requisito di business; documentare il vincolo. [aggiunta dopo la revisione]
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- Copertura campi della BAPI nel BDEF (tipo ordine, org. commerciale, partner AG, posizioni, schedulazioni): da confermare in plan. Servirebbe: la lettura del BDEF I_SalesOrderTP e una prova in fase di piano.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Comportamento della modalità di prova (simulazione BAPI contro EML senza commit).


## Mappa campo per campo (tabella → successore)

Non applicabile: nessuna tabella SAP da sostituire con un successore per questa unità.
