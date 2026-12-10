# Unità SD_ORDER_API — dossier

- **Unità:** SD_ORDER_API
- **Oggetti:** `CLAS ZCL_NOVA_SD_ORDER_API`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** B → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (`ON_STACK_LEVEL_A`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: BAPI_SALESORDER_CHANGE e READ_TEXT (B) → EML su I_SalesOrderTP: PurchaseOrderByCustomer aggiornabile; nota 0001 letta con READ BY _Text su I_SalesOrderTextTP (C1 RELEASED): la lacuna dei testi è chiusa.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Aggiornamento del riferimento ordine cliente (BSTKD) su un ordine di vendita (simulazione di default, poi commit) e lettura della nota di testata. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Imposta il riferimento ordine cliente (BSTKD) su un ordine di vendita con BAPI_SALESORDER_CHANGE (simulazione di default) + commit; legge la nota di testata (testo 0001, oggetto VBBK) con READ_TEXT.
- **Chi la usa:** Nessun chiamante statico trovato: utenti non noti.
- **Quando:** Non noto.
- **Impatti:** È una scrittura sul documento di vendita: il passaggio a EML (BDEF I_SalesOrderTP) cambia il modo di simulare e di leggere il testo; nessun chiamante statico noto.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 66 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 66 in 1 file.
- `zcl_nova_sd_order_api.clas.abap` — 66 righe; punti salienti (riga: testo): `1: CLASS zcl_nova_sd_order_api DEFINITION PUBLIC FINAL CREATE PUBLIC.`; `4: METHODS set_customer_reference`; `11: METHODS get_header_note`; `17: CLASS zcl_nova_sd_order_api IMPLEMENTATION.`; `19: METHOD set_customer_reference.`; `27: CALL FUNCTION 'BAPI_SALESORDER_CHANGE'`; `37: CALL FUNCTION 'BAPI_TRANSACTION_COMMIT'`; `43: METHOD get_header_note.`; `48: CALL FUNCTION 'READ_TEXT'`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `FUNC BAPI_SALESORDER_CHANGE`: C0=RELEASED; C1=NOT_RELEASED; `FUNC BAPI_TRANSACTION_COMMIT`: C0=NOT_RELEASED; C1=RELEASED; `FUNC READ_TEXT`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL BAPISDH1`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL TLINE`: C0=NOT_RELEASED; C1=NOT_RELEASED; `TABL BAPIRET2`: C0=NOT_RELEASED; C1=RELEASED.
- **Istruzioni rilevate dall'inventario:** nessuna di rilievo
- **Touchpoint (dalla stima):** BAPI_SALESORDER_CHANGE: B; READ_TEXT: B; BDEF I_SALESORDERTP: C0/C1 RELEASED (create, update; _Text, _Item, _Partner).
- **Chiamanti e dipendenze:** Nessun chiamante statico.
- Where-used di CLAS ZCL_NOVA_SD_ORDER_API (07-usages, 7 riferimenti, non un inventario completo): CLAS/OC ZCL_NOVA_SD_ORDER_API [ZNOVA_SD]; DEVC/K ZNOVA [ZNOVA]; DEVC/K ZNOVA_SD [ZNOVA_SD]; DEVC/K ZNOVA_STR [ZNOVA_STR]
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[CR] BAPI_SALESORDER_CHANGE — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C0 RELEASED, C1 NOT_RELEASED (CR: classicAPI, B)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
2. **[CR] READ_TEXT — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_RELEASED (CR: classicAPI, B)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[CR] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 RELEASED (A)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
4. **[CR] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt**
   - Fonte e data: S4H, letto 2026-12-10
   - Estratto: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate
   - Perché conta per l'unità: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
5. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
6. **[CR] BAPI_SALESORDER_CHANGE — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1): FUGR 2032, classicAPI, B, nessun successore; stesso gruppo funzioni di BAPI_SALESORDER_CREATEFROMDAT2, che invece è C (classificazione incoerente segnalata dal ricercatore).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
7. **[CR] BAPI_TRANSACTION_COMMIT — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1): FUGR BAPT, released, A.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
8. **[CR] READ_TEXT — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 2/3 §1): FUGR STXD, classicAPI, B, nessun successore.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).
- **[CR] CONFLITTO tra due fonti — BAPI_SALESORDER_CHANGE e READ_TEXT** — fonti: (1) sistema S4H, API_STATE (04-api-state-sap-objects.json), letto il 2026-12-10: BAPI_SALESORDER_CHANGE: C0 RELEASED / C1 NOT_RELEASED; READ_TEXT: C1 NOT_RELEASED; (2) Cloudification Repository on-premise (CR_DISCOVER-researcher-2-api.md): classicAPI, livello B. Regola del metodo (sap-clean-core-atc §4): per i dati di rilascio si legge il dataset della release del sistema (on-premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con le due fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1: si tiene il livello B del dataset della release, dichiarando il conflitto; livello alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Livello di partenza dell'unità: B con conflitto dichiarato (alternativo C). Perché conta: decide se questi tocchi valgono B o C.
- **[CR] BAPI_SALESORDER_CREATEFROMDAT2 — fonti concordi su C** — sistema: C0 RELEASED / C1 NOT_TO_BE_RELEASED; Cloudification Repository: notToBeReleased (C). Nello stesso gruppo di funzioni di BAPI_SALESORDER_CHANGE: incoerenza di classificazione già segnalata dal ricercatore, non un conflitto tra fonti. Perché conta: qui nessun conflitto, livello C.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_SalesOrderTP (DDLS e BDEF), I_SalesOrderTextTP, R_SalesOrderTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.*, BDEF-I_SALESORDERTP.api-state.json, I_SALESORDERTEXTTP.*, R_SALESORDERTP.bdef.fieldcontrol-header.txt (r. 148–246)
  - Estratto: I_SalesOrderTP DDLS e BDEF C0/C1 RELEASED; PurchaseOrderByCustomer in testata, non readonly; update ( features : instance ). I_SalesOrderTextTP C1 RELEASED: chiavi SalesOrder, Language, LongTextID; campo LongText. Nessuna vista di sola lettura rilasciata dei testi trovata.
  - Perché conta per l'unità: BAPI_SALESORDER_CHANGE e READ_TEXT sono sostituibili con EML (update e READ BY \_Text).
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- CLAS ZCL_NOVA_SD_ORDER_API: passed, nessun avviso.

**Rilievi dal codice (non ATC, dalla stima):** BAPI e READ_TEXT classic API (B).

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| FUNC BAPI_SALESORDER_CHANGE | C0=RELEASED; C1=NOT_RELEASED | Usage of APIs: classic API B (info) | nessuno (classic API B); alternativa A: EML su I_SalesOrderTP | EML modify (update del campo PurchaseOrderByCustomer) + COMMIT ENTITIES |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | nessun rilievo (rilasciato) | già rilasciata (A) | Con EML si usa COMMIT ENTITIES |
| FUNC READ_TEXT | C0=NOT_RELEASED; C1=NOT_RELEASED | Usage of APIs: classic API B (info) | nessuno (classic API B) | Testi del documento via associazione _Text di I_SalesOrderTP (vista di lettura dei testi non letta) |
| TABL BAPISDH1 | C0=NOT_RELEASED; C1=NOT_RELEASED | tipo DDIC non controllato dall'ATC | — | Il tipo sparisce con la riscrittura (struttura di ritorno della BAPI) |
| TABL TLINE | C0=NOT_RELEASED; C1=NOT_RELEASED | tipo DDIC non controllato dall'ATC | — | Il tipo sparisce con la riscrittura (struttura di ritorno della BAPI) |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | nessun rilievo (rilasciato) | già rilasciata (A) | Nessuna azione |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.
- **Tipi DDIC NOT_RELEASED (BAPI*, TLINE, RLGRAP, BDCDATA, BDCMSGCOLL…):** criterio uniforme in tutte le unità: l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130); lo stato è registrato ma NON determina il livello dell'unità (né B né C): il livello viene dagli oggetti eseguibili. (BAPISDH1/X, TLINE).

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (B):** BAPI_SALESORDER_CHANGE: classicAPI B (Cloudification Repository; sul sistema C0 RELEASED, C1 NOT_RELEASED: coerente con una classic API); READ_TEXT: classicAPI B; BAPI_TRANSACTION_COMMIT: A; BAPISDH1/BAPISDH1X/TLINE: NOT_RELEASED (tipi DDIC, non controllati dall'ATC). Livello peggiore B.
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
3. **Livello raggiungibile (A):** A con EML modify su I_SalesOrderTP (campo PurchaseOrderByCustomer, update) + COMMIT ENTITIES; lettura nota via testi del documento (_Text; vista non letta)
- **Dopo la revisione — livello di partenza:** B con conflitto dichiarato su BAPI_SALESORDER_CHANGE e READ_TEXT (si tiene B, alternativo C); BAPI_SALESORDER_CREATEFROMDAT2 concorde su C. Provvisorio.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: I_SalesOrderTextTP rilasciata con chiavi SalesOrder, Language, LongTextID e il campo LongText: la lettura del testo 0001 (oggetto VBBK) è coperta. PurchaseOrderByCustomer è in testata e non è readonly (update con features : instance).
2. Oggi B; l'obiettivo A è confermato. La modalità di simulazione si rende con EML senza COMMIT ENTITIES (ROLLBACK ENTITIES).

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BAPI_SALESORDER_CHANGE salesdocument (VBELN) | I_SalesOrderTP.SalesOrder (chiave) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.ddls.txt (r. 37) |
| order_header_in-purch_no_c (VBKD-BSTKD) | I_SalesOrderTP.PurchaseOrderByCustomer (aggiornabile) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTP.ddls.txt (r. 48); R_SALESORDERTP.bdef.fieldcontrol-header.txt |
| simulation / BAPI_TRANSACTION_COMMIT | nessun COMMIT ENTITIES in prova / COMMIT ENTITIES | regola RAP |
| READ_TEXT TDOBJECT 'VBBK', TDNAME = VBELN | I_SalesOrderTextTP.SalesOrder (READ ENTITIES … BY \_Text) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTEXTTP.ddls.txt (r. 26) |
| READ_TEXT TDID '0001' | I_SalesOrderTextTP.LongTextID = '0001' | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTEXTTP.ddls.txt (r. 29) |
| READ_TEXT TDSPRAS | I_SalesOrderTextTP.Language | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTEXTTP.ddls.txt (r. 28) |
| TLINE-TDLINE (righe) | I_SalesOrderTextTP.LongText (testo unico: righe da ricomporre) | docs/program/research/CC_POTENTIAL_REVIEW/I_SALESORDERTEXTTP.ddls.txt (r. 37) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 2 | Resta com'è, classic API (livello B) (B_KEEP_PRIVATE) | 3 | 5 | 5 | 5 | 5 | 3 | 5 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 3 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)

- **Resta com'è, classic API (livello B) (B_KEEP_PRIVATE)** (livello B)
  - Livello = 3 — CR: BAPI/FM classic API (CR) (sezione Cosa dice SAP)
  - Impegno = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 5 — ipotesi da confermare
  - Impatto business = 5 — ipotesi da confermare
  - Dipendenze = 5 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (nessuna modifica: resta esposta ai cambi di SAP sulle API usate)
  - Costo = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (66 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A); Resta com'è, classic API (livello B) (B_KEEP_PRIVATE).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) è prima di Resta com'è, classic API (livello B) (B_KEEP_PRIVATE) (ordine della stima): vince su Livello, Sostenibilità upgrade; perde su Impegno, Rischio, Impatto business, Dipendenze, Costo. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello B → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–8 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: classe di 66 righe: BAPI_SALESORDER_CHANGE → EML update su I_SalesOrderTP (C1 RELEASED, letto); READ_TEXT → testo tramite _Text o vista testi (non letta); la simulazione (iv_test) va rifatta con validate/PREPARE.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 2 | `B_KEEP_PRIVATE` — Resta com'è, classic API (livello B) | 3 | 5 | 5 | 5 | 5 | 3 | 5 |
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
- **B_KEEP_PRIVATE (livello B):** Valida on-premise e senza lavoro; non è la prima perché l'obiettivo è A e un BDEF rilasciato copre l'operazione (copertura da confermare: se non confermata questa diventa la scelta).
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

Alternative scartate nel registro (objects.json): B_KEEP_PRIVATE: resta B (nessun lavoro) — alternativa valida e accettata dalla release on-premise; non è la prima perché l'obiettivo è A e il BDEF rilasciato copre l'aggiornamento. SIDE_BY_SIDE scartato (consistenza locale); WRAPPER non necessario (le BAPI sono già B).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- B_KEEP_PRIVATE: valida on-premise ma non la prima: A raggiungibile e coperto.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- Lettura del testo 0001 con un'API rilasciata (vista testi non letta). Servirebbe: lettura della vista rilasciata dei testi del documento di vendita.
- Comportamento di simulazione (iv_test) con EML: modalità prova → validate/PREPARE. Servirebbe: prova dell'EML in modalità prova su un sistema di sviluppo.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Formattazione del testo (righe TLINE contro stringa LongText): da trattare nella firma di get_header_note.


## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| TLINE-TDLINE | testi del documento di vendita: associazione _Text di I_SalesOrderTP (scrittura) / lettura via vista testi non letta | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** TLINE-TDLINE → testi del documento di vendita: associazione _Text di I_SalesOrderTP (scrittura) / lettura via vista testi non letta.
