# Unità SD_PRICE_LIST — dossier

- **Unità:** SD_PRICE_LIST
- **Oggetti:** `PROG ZNOVA_SD_PRICE_LIST`, `TABL ZNOVA_PRCACHE`
- **Package:** ZNOVA_SD (oggetti in altri package: PROG ZNOVA_SD_PRICE_LIST, TABL ZNOVA_PRCACHE (package ZNOVA))
- **Livello oggi → raggiungibile:** C → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (`ON_STACK_LEVEL_A_ABAP2UI5`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: MARA → I_Product (C1 RELEASED): Product e CreationDate; ZNOVA_PRCACHE è tabella propria; download → abap2UI5.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Listino per gli agenti in un file a formato fisso (materiale 18 + organizzazione commerciale 4 + prezzo 15), dalla tabella cache ZNOVA_PRCACHE, con in coda i materiali creati oggi. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Listino per gli agenti in file a formato fisso (materiale 18 + org. commerciale 4 + prezzo 15) dalla tabella cache ZNOVA_PRCACHE; aggiunge in coda i materiali creati oggi (MARA-ERSDA).
- **Chi la usa:** Gli agenti (destinatari del file, dal codice); utenti del report non noti.
- **Quando:** Non noto.
- **Impatti:** Il formato fisso a 18 caratteri dipende da D_MATNR_LENGTH; la cache non ha scrittori nel perimetro.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 49 righe; tabella 15. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 49 in 1 file.
- `znova_sd_price_list.prog.abap` — 49 righe; punti salienti (riga: testo): `21: SELECT matnr18, vkorg, kbetr`; `37: SELECT matnr FROM mara`
- La tabella TABL ZNOVA_PRCACHE è nel package ZNOVA (non nel package ZNOVA_SD): sorgente in znova/znova_prcache.tabl.xml, non riletta in questo passo (vedi Dubbi).
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL MARA`: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** PARAMETERS, WRITE
- **Touchpoint (dalla stima):** MARA: C; ZNOVA_PRCACHE: custom.
- **Chiamanti e dipendenze:** ZNOVA_PRCACHE ← ZNOVA_SD_PRICE_LIST. Nessuna transazione/SUBMIT.
- Where-used di TABL ZNOVA_PRCACHE (07-usages, 4 riferimenti, non un inventario completo): DEVC/K ZNOVA [ZNOVA]; DEVC/K ZNOVA_SD [ZNOVA_SD]; DEVC/K ZNOVA_STR [ZNOVA_STR]; PROG/P ZNOVA_SD_PRICE_LIST [ZNOVA_SD]
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Findings per oggetto:** ZNOVA_PRCACHE non referenzia MARA (il «MARA non rilasciata» appartiene al report): usa MANDT, VKORG, KSCHA, CUKY e il tipo custom ZNOVA_MATNR18, il cui stato di rilascio non è verificato; livello C = livello dell'unità. MATNR a 18 caratteri già in D_MATNR_LENGTH.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata)**
   - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10
   - Estratto: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT
   - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
2. **[CR] MARA — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
4. **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
   - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10
   - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
   - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
5. **[CR] MARA — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1/3 §2): notToBeReleased, C; successori I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 (released, A, LO-MD-MM).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
6. **[HELP] ABAP Cloud — released APIs: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html; versioni linguistiche: ABENABAP_LANGUAGE_VERSIONS (help.sap.com/doc/abapdocu_latest_index_htm)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (researcher-1 §3 e researcher-3 §1); riferimento a D_UI_REPORTS: da verificare nella pagina
   - Estratto: Solo estratto letto dal ricercatore: in ABAP for Cloud Development si usano solo API rilasciate. Il divieto di report, WRITE, ALV classica e dynpro è un'affermazione della decisione D_UI_REPORTS e delle fonti dell'analisi; il testo preciso della pagina non è stato riletto qui.
   - Perché conta per l'unità: Spiega perché la UI del report va riprogettata e non solo la lettura dei dati.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[GUIDE] abap2UI5-addons/ui-toolkit: https://github.com/abap2UI5-addons/ui-toolkit** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: z2ui5_cl_utk_pop_file_dl: scaricamento di file dal browser; addon da installare con abapGit, non nel core. Perché conta per l'unità: l'addon va installato con il framework (attività preliminare, 0,5–1,5 gg, fuori dall'unità); toglie l'incertezza su come l'app gestisce il file o la stampa.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_PRODUCT*.api-state.json
  - Estratto: C0 e C1 RELEASED (cloud); campi non letti (nessun campo della mappa li usa).
  - Perché conta per l'unità: Successori di MARA indicati dal sistema: nessun campo usato dall'unità li richiede.
- **[HELP] Material Number Field Length Extension — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002); nota 2267140 «S4TWL – Material Number Field Length Extension» citata, non letta**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Il numero materiale può essere esteso a 40 caratteri.
  - Perché conta per l'unità: Il codice a 18 caratteri dipende da D_MATNR_LENGTH; il livello non cambia.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- PROG ZNOVA_SD_PRICE_LIST: passed, nessun avviso.

**Rilievi dal codice (non ATC, dalla stima):** MARA non rilasciata; MATNR a 18 caratteri; cache senza scrittore nel perimetro.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | I_Product (e viste correlate) | SELECT su I_Product (CreationDate al posto di ERSDA) |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** MARA: C1 NOT_TO_BE_RELEASED (successore I_Product.CreationDate); tabella custom ZNOVA_PRCACHE con ZNOVA_MATNR18 (A). Livello C.
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
3. **Livello raggiungibile (A):** A con I_Product (CreationDate); file a formato fisso su stampa/output da riprogettare
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: mappa completa (09-followup).
2. Chi alimenta ZNOVA_PRCACHE non è nel perimetro: fatto funzionale, non di livello. Formato fisso a 18: D_MATNR_LENGTH.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATNR | I_Product.Product | letto nel DDL (09-followup/fields-all.md) |
| MARA-ERSDA | I_Product.CreationDate | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 2 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5)**
  - Livello = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (sezione Cosa dice SAP)
  - Impegno = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)
  - Rischio = 4 — ipotesi da confermare
  - Impatto business = 3 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 2 — fatto: installazione Basis per la produzione (sezione Decisione comune)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)
  - Rischio = 3 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5); Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) è prima di Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) (ordine della stima): vince su Impegno, Rischio, Costo; perde su Livello, Impatto business, Dipendenze, Sostenibilità upgrade. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–7 giorni persona (rivisto dopo le risposte del ricercatore, era 4–8; tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI»: report di 49 righe + tabella ZNOVA_PRCACHE: file a formato fisso da produrre come download dell'app abap2UI5; chi alimenta ZNOVA_PRCACHE non è noto; MARA → vista prodotto; numero materiale a 18 (D_MATNR_LENGTH).
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 2): lo scaricamento del file c'è con l'addon abap2UI5-addons/ui-toolkit (z2ui5_cl_utk_pop_file_dl), da installare con il framework (attività preliminare). Resta ignoto chi alimenta ZNOVA_PRCACHE. Intervallo ridotto da 4–8 a 3–7.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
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

Alternative scartate nel registro (objects.json): Scartate: KEY_USER (nessun punto di estensione pertinente), SIDE_BY_SIDE_BTP (consistenza locale, nessun utente non SAP, costo alto), HYBRID (nessuna parte side-by-side), WRAPPER/B_KEEP (nessuna classic API per i tocchi C). UI: abap2UI5 (pronta in sviluppo, produzione dopo installazione Basis) o RAP+Fiori.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo)
  - Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis.
  - Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- **D_MATNR_LENGTH — Numero materiale esteso (40 caratteri)** (stato OPEN; decide: Responsabile dati base materiali con l'architetto)
  - Domanda: Il numero materiale esteso sarà attivato (MATNR_EXTERNAL)? Il dominio custom ZNOVA_MATNR18 e il codice a 18 caratteri andrebbero allargati.
  - Raccomandazione: STAY_18 finché non c'è un requisito di business; documentare il vincolo.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- Chi popola ZNOVA_PRCACHE (nessuno nel perimetro scrive la tabella: è alimentata fuori?). Servirebbe: la ricerca degli scrittori fuori dal perimetro (job, interfacce) e la conferma del responsabile dei listini.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Alimentazione di ZNOVA_PRCACHE fuori dal perimetro.


## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATNR | I_Product.Product | letto nel DDL (09-followup/fields-all.md) |
| MARA-ERSDA | I_Product.CreationDate | letto nel DDL (09-followup/fields-all.md) |
