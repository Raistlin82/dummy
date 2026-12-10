# Unità MM_PO_UPLOAD — Caricamento da file delle nuove date di consegna sugli ordini d'acquisto

| | |
|---|---|
| Unità | MM_PO_UPLOAD |
| Oggetti | PROG ZNOVA_MM_PO_UPLOAD |
| Package | ZNOVA_MM |
| Livello oggi → raggiungibile | B → A |
| Dettaglio del livello | A con EML su I_PurchaseOrderTP_2 (create/update/delete, _PurchaseOrderItem) — LACUNA da confermare: aggiornamento delle righe di programmazione (date di consegna); upload da file locale non ammesso in ABAP Cloud |
| Strada | ON_STACK_LEVEL_A; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS — **superato:** decisioni comuni ora: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH |
| Prima opzione (firstOption) | ON_STACK_LEVEL_A_ABAP2UI5 |
| Stato nel registro | TO_ADAPT |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → dopo la revisione **A** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_MM.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Report: carica da file CSV del portale fornitori le nuove date di consegna su righe d'ordine d'acquisto, con BAPI_PO_CHANGE (modalità prova di default) e commit.
- **Processo di business, uso e impatti:** Processo: acquisti, conferme dei fornitori (2015). Il report carica da un file CSV del portale fornitori (ordine;posizione;materiale;nuova data) le nuove date di consegna sulle righe d'ordine con BAPI_PO_CHANGE; modalità prova di default, commit finale. Chi lo usa e quando: non noto. Impatto: scrive sugli ordini d'acquisto; il caricamento da file locale non è ammesso in ABAP Cloud.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: BDEF I_PURCHASEORDERTP_2: gestione delle righe di programmazione (schedule line) non verificata; Upload file: sostituto (app di upload/abap2UI5).
- **MATNR a 18 caratteri nel codice** (ty_line-matnr c LENGTH 18, r. 14): aggiunta a D_MATNR_LENGTH.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 73 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_mm/):**
  - PROG ZNOVA_MM_PO_UPLOAD: znova_mm_po_upload.prog.abap (73 righe)
- **Tabelle e oggetti SAP toccati:** BAPI_PO_CHANGE, GUI_UPLOAD, BAPI_TRANSACTION_COMMIT
- **Touchpoint (stato di rilascio):** BAPI_PO_CHANGE: B; GUI_UPLOAD: B; BDEF I_PURCHASEORDERTP_2: C1 RELEASED.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessuna transazione/SUBMIT. Versione unica 2026-11-20. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| EKKO-EBELN | I_PurchaseOrderAPI01.PurchaseOrder (chiave) | letto nel DDL (09-followup/fields-all.md) |
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP

- **[CR] EKKO, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_PurchaseOrderAPI01. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BAPI_PO_CHANGE, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED (CR: classicAPI, B). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] GUI_UPLOAD, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED (CR: classicAPI, B). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BAPI_TRANSACTION_COMMIT, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 RELEASED (A). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate. Perché conta per l'unità: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.** — fonte: riferimento nella voce. Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili). Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] I_PurchaseOrderAPI01 — C0 e C1 RELEASED; BASIC su R_PurchaseOrder (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: PurchaseOrder (chiave), Supplier, PurchaseOrderDate, PurchasingDocumentDeletionCode, PurchasingProcessingStatus. Perché conta per l'unità: successore di EKKO.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.
- **[CR] CONFLITTO tra due fonti — BAPI_PO_CHANGE e GUI_UPLOAD** — fonti: (1) sistema S4H, API_STATE (04-api-state-sap-objects.json), letto il 2026-12-10: BAPI_PO_CHANGE e GUI_UPLOAD: C0/C1 NOT_RELEASED (nessun contratto C1); (2) Cloudification Repository on-premise (CR_DISCOVER-researcher-2-api.md): classicAPI, livello B. Regola del metodo (sap-clean-core-atc §4): per i dati di rilascio si legge il dataset della release del sistema (on-premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con le due fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1: si tiene il livello B del dataset della release, dichiarando il conflitto; livello alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Livello di partenza dell'unità: B con conflitto dichiarato (alternativo C). Perché conta: decide se questi tocchi valgono B o C.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[GUIDE] abap2UI5-addons/ui-toolkit: https://github.com/abap2UI5-addons/ui-toolkit** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: z2ui5_cl_utk_pop_file_ul: caricamento di file dal browser (byte del file, anche binari, i_multiple, i_file_type); addon da installare con abapGit, non nel core. Perché conta per l'unità: l'addon va installato con il framework (attività preliminare, 0,5–1,5 gg, fuori dall'unità); toglie l'incertezza su come l'app gestisce il file o la stampa.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_PurchaseOrdScheduleLineTP_2, I_PurchaseOrderItemTP_2, I_PurOrdScheduleLineAPI01 e R_PurchaseOrderTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_PURCHASEORDSCHEDULELINETP_2.*, I_PURORDSCHEDULELINEAPI01.*, R_PURCHASEORDERTP.bdef.fieldcontrol-scheduleline.txt (r. 625–673)
  - Estratto: C1 RELEASED (cloud); linea di schedulazione con chiavi PurchaseOrder, PurchaseOrderItem, ScheduleLine e ScheduleLineDeliveryDate (mapping eindt); update ammesso; readonly solo chiavi (readonly:update) e PurchaseOrderQuantityUnit.
  - Perché conta per l'unità: La nuova data di consegna si scrive con EML update: BAPI_PO_CHANGE è sostituibile.
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** nessun messaggio. Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** BAPI e GUI_UPLOAD classic API (B).
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** BAPI_PO_CHANGE e GUI_UPLOAD sono classic API (livello B), strutture BAPIMEPOSCHEDULE non rilasciate: EML su I_PurchaseOrderTP_2; ripiego: mantenere il report classico.
- **Tipi DDIC NOT_RELEASED (BAPI*, TLINE, RLGRAP, BDCDATA, BDCMSGCOLL…):** criterio uniforme in tutte le unità: l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130); lo stato è registrato ma NON determina il livello dell'unità (né B né C): il livello viene dagli oggetti eseguibili. (BAPIMEPOSCHEDULE/X, RLGRAP).

## Ragionamento

- **Livello di partenza — evidenza:** BAPI_PO_CHANGE: classicAPI B (Cloudification Repository, CR_DISCOVER-researcher-2-api.md §1; C1 NOT_RELEASED sul sistema: coerente con una classic API); GUI_UPLOAD: classicAPI B; BAPI_TRANSACTION_COMMIT: A; strutture BAPIMEPOSCHEDULE/X: NOT_RELEASED (tipi DDIC non controllati dall'ATC). Livello peggiore B. Report classico (PARAMETERS, WRITE).
- **Strada — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** I_PURCHASEORDERTP_2: ScheduleLine ha update, creata via PurchaseOrderItem; il controllo dei campi aggiornabili (es. delivery date) è nella BDEF base R_PurchaseOrderTP, NON letta: A resta to_confirm per questo. B_KEEP_PRIVATE resta il ripiego.
- **Dai fatti al livello e alla strada:** il livello oggi è B (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è A e la strada è ON_STACK_LEVEL_A. La strada on-stack a livello A presuppone un pacchetto ABAP Cloud approvato e la prova della versione linguistica (ipotesi, decisione comune ancora aperta).
- **Dopo la revisione — livello di partenza:** B con conflitto dichiarato (sistema C1 NOT_RELEASED, Cloudification Repository classicAPI B); si tiene B, alternativo C; provvisorio (nota 3627152 non letta, ATC non processato).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: la linea di schedulazione della BDEF base ammette update, readonly solo chiavi e unità; ScheduleLineDeliveryDate è mappata su eindt. La chiamata BAPI usa solo po_item, sched_line '0001' e delivery_date: tutti coperti.
2. Oggi B (con conflitto dichiarato); l'obiettivo A è raggiungibile e confermato.
3. Il numero materiale a 18 caratteri è solo stampato (non scritto): D_MATNR_LENGTH non tocca la scrittura.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BAPI_PO_CHANGE purchaseorder (EBELN) | I_PurchaseOrdScheduleLineTP_2.PurchaseOrder (chiave) | docs/program/research/CC_POTENTIAL_REVIEW/I_PURCHASEORDSCHEDULELINETP_2.ddls.txt |
| poschedule-po_item (EBELP) | …PurchaseOrderItem (chiave) | docs/program/research/CC_POTENTIAL_REVIEW/I_PURCHASEORDSCHEDULELINETP_2.ddls.txt |
| poschedule-sched_line '0001' (ETENR) | …ScheduleLine (chiave; valore fisso 0001 come oggi) | docs/program/research/CC_POTENTIAL_REVIEW/I_PURCHASEORDSCHEDULELINETP_2.ddls.txt |
| poschedule-delivery_date (EINDT) | …ScheduleLineDeliveryDate (mapping eindt; aggiornabile) | docs/program/research/CC_POTENTIAL_REVIEW/R_PURCHASEORDERTP.bdef.fieldcontrol-scheduleline.txt (r. 640, 665–668) |
| testrun / BAPI_TRANSACTION_COMMIT | nessun COMMIT ENTITIES in prova / COMMIT ENTITIES | regola RAP |
| GUI_UPLOAD | upload dell'addon abap2UI5 ui-toolkit (z2ui5_cl_utk_pop_file_ul) | docs/program/research/CR_ESTIMATE-researcher.md punto 2 |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ON_STACK_LEVEL_A_ABAP2UI5** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | **ON_STACK_LEVEL_A_RAP_FIORI** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | **B_KEEP_PRIVATE** — Resta classica, livello B (classic API) | 3 | 5 | 5 | 5 | 5 | 3 | 5 |
| 4 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A_ABAP2UI5**
  - Livello Clean Core raggiunto = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 2 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 3 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 2 — fatto: installazione Basis per la produzione
  - Sostenibilità negli upgrade = 3 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
- **ON_STACK_LEVEL_A_RAP_FIORI**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 1 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 2 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (73 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Costo = 1 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
- **B_KEEP_PRIVATE**
  - Livello Clean Core raggiunto = 3 — CR: BAPI/FM classic API (CR) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 5 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 5 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 5 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (73 righe) e dipendenze
  - Sostenibilità negli upgrade = 3 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
  - Costo = 5 — ipotesi dell'analisi su dimensione (73 righe) e dipendenze (ipotesi da confermare)
- **SIDE_BY_SIDE_BTP**
  - Livello Clean Core raggiunto = 4 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Impegno = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Rischio = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Impatto sul business = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Dipendenze e prerequisiti = 1 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Sostenibilità negli upgrade = 4 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Costo = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)

Strade non punteggiate:
- **ANY_TO_REMOVED (ritiro):** non candidato: nessun segnale di non uso significativo e nessun dato d'uso (SCMON/SUSG non attivi).
- **STANDARD_FIRST (back to standard):** nessuna funzione standard identificata con app, transazione o processo, release e fonte SAP: non punteggiato.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello B → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–12 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatori scrittura e UI»: report di 73 righe: BAPI_PO_CHANGE → EML su I_PurchaseOrderTP_2 (campi aggiornabili e righe di programmazione non letti); GUI_UPLOAD → caricamento file nell'app abap2UI5; numero materiale a 18 (D_MATNR_LENGTH); impegno e rischio alti dichiarati.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 2): il caricamento del file c'è con l'addon ui-toolkit (z2ui5_cl_utk_pop_file_ul, anche binari), da installare con il framework (attività preliminare): intervallo invariato 5–12 (incertezza principale: campi aggiornabili di I_PurchaseOrderTP_2).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | `B_KEEP_PRIVATE` — Resta classica, livello B (classic API) | 3 | 5 | 5 | 5 | 5 | 3 | 5 |
| 4 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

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
- **B_KEEP_PRIVATE (livello B):** Valida on-premise e senza lavoro; non è la prima perché l'obiettivo è A e un BDEF rilasciato copre l'operazione (copertura da confermare: se non confermata questa diventa la scelta).
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- B_KEEP_PRIVATE: resta valida on-premise ma non è la prima (A raggiungibile).


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.
- **D_MATNR_LENGTH — Numero materiale esteso (40 caratteri)** (stato OPEN; decide: Responsabile dati base materiali con l'architetto). Domanda: Il numero materiale esteso sarà attivato (MATNR_EXTERNAL)? Il dominio custom ZNOVA_MATNR18 e il codice a 18 caratteri andrebbero allargati. Anche il codice di MM_PO_UPLOAD (ty_line-matnr c18), SD_ORDER_UPLOAD (matnr c18 passato alla BAPI) e MM_MATERIAL_LABELS (colonne fisse da 18) assume 18 caratteri. Raccomandazione: STAY_18 finché non c'è un requisito di business; documentare il vincolo. [aggiunta dopo la revisione]
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH (solo stampa).
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- BDEF I_PURCHASEORDERTP_2: gestione delle righe di programmazione (schedule line) non verificata.
- Upload file: sostituto (app di upload/abap2UI5).
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Linea di schedulazione fissa '0001' come oggi: se le righe hanno più linee, la logica va confermata (non è una lacuna di API).

