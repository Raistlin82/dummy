# Unità SD_OUTPUT_MONITOR — dossier

- **Unità:** SD_OUTPUT_MONITOR
- **Oggetti:** `PROG ZNOVA_SD_OUTPUT_MONITOR`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** C → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ANY_TO_RESEARCH` — caso singolo: Nessun successore rilasciato per NAST e la scelta dipende dall'adozione di Output Control: lavoro di una persona prima della wave
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (`ON_STACK_LEVEL_A_ABAP2UI5`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS — **superato:** decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_OUTPUT_MGMT (nuova)
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: Non più caso singolo: con Output Control la lettura rilasciata esiste (CL_APOC_OUTPUT_REQUEST_API, C1 RELEASED: posizioni di output con stato 5 = Errore per documento, dopo la selezione dei documenti da I_SalesDocument / I_BillingDocumentBasic). Vuoti reali: NAST non è visto dall'API; valori del tipo oggetto applicativo (APOC_I_OBJ_TYPE) non letti; nessuna ricerca per stato/data.
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: Non più caso singolo con Output Control: CL_APOC_OUTPUT_REQUEST_API (A) per documento, stato 5 = Errore. Vuoti reali: valori di APOC_I_OBJ_TYPE non trovati nemmeno in documentazione; il controllo autorizzativo dipende dalla BAdI APOC_AUTHORITY, non presente nel repository dei rilasciati; NAST non visto.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Monitor dei messaggi di output (NAST) in errore per applicazione V1 negli ultimi N giorni: conferme d'ordine e fatture non emesse. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Report: record di output (NAST) in errore (VSTAT = 2) per applicazione (V1) negli ultimi N giorni — conferme d'ordine e fatture non emesse.
- **Chi la usa:** Non noto; nessuna transazione o SUBMIT trovati.
- **Quando:** Non noto.
- **Impatti:** Per NAST non esiste un successore rilasciato letto: la scelta dipende dall'adozione di Output Control, che solo il cliente può dire.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 31 in 1 file.
- `znova_sd_output_monitor.prog.abap` — 31 righe; punti salienti (riga: testo): `18: SELECT objky, kschl, nacha, erdat, vstat`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL NAST`: C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** PARAMETERS, WRITE
- **Touchpoint (dalla stima):** NAST: C (NOT_RELEASED).
- **Chiamanti e dipendenze:** Nessuna transazione/SUBMIT.
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[SIMPLIFICATION_ITEM] S/4HANA Output Control (output management) — nota 2228611 (citata; 2470711 non confermata)**
   - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/8308e6d301d54584a33cd04a9861bc52/d736578415a340cba84b944798a699b5.html — 2023.latest, letta 2026-12-10
   - Estratto: Output management sostituisce NAST; testo del SI su NAST non letto; NAST ancora presente sul sistema (API_STATE NOT_RELEASED)
   - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
2. **[CR] NAST — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_RELEASED, nessun successore
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
4. **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
   - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10
   - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
   - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
5. **[CR] NAST — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1b §6): NAST, I_NastOutputMessage e I_OutputRequest non trovate.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
6. **[HELP] ABAP Cloud — released APIs: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html; versioni linguistiche: ABENABAP_LANGUAGE_VERSIONS (help.sap.com/doc/abapdocu_latest_index_htm)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (researcher-1 §3 e researcher-3 §1); riferimento a D_UI_REPORTS: da verificare nella pagina
   - Estratto: Solo estratto letto dal ricercatore: in ABAP for Cloud Development si usano solo API rilasciate. Il divieto di report, WRITE, ALV classica e dynpro è un'affermazione della decisione D_UI_REPORTS e delle fonti dell'analisi; il testo preciso della pagina non è stato riletto qui.
   - Perché conta per l'unità: Spiega perché la UI del report va riprogettata e non solo la lettura dei dati.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[CR] CL_APOC_OUTPUT_REQUEST_API — stato di rilascio on-premise (SAP_ABA, CA-GTF-OC); CDS I_OutputRequest / I_OutputRequestItem** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: CL_APOC_OUTPUT_REQUEST_API released, Clean Core A; metodi e lettura degli item in errore NON verificati. Nessuna CDS rilasciata delle richieste di output on-premise trovata (solo I_FLDLOGSSHPTVOYOUTPUTREQUEST, non pertinente). Perché conta per l'unità: con D_OUTPUT_MGMT = OUTPUT_CONTROL è la fonte rilasciata candidata del monitor; con NAST non c'è fonte: l'unità resta un caso singolo.
- **[GUIDE] DSAG ABAP Guide — output solutions: https://marianfoo.github.io/DSAG-ABAP-Guide/forms/output-solutions/** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: guida della comunità sulle soluzioni di output (solo estratto di ricerca). Perché conta per l'unità: orientamento per la scelta tra Output Control e NAST.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] CL_APOC_OUTPUT_REQUEST_API, domini APOC_OR_OUTPUT_STATUS e APOC_APPL_OBJECT_TYPE, viste I_OutputRequest* — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/CLAS-CL_APOC_OUTPUT_REQUEST_API.*, DOMA-APOC_*.txt, I_OUTPUTREQUEST*.api-state.json
  - Estratto: Classe C1 RELEASED (cloud), get_instance( ) e get_output_request_items( outputcontrolapplobjecttype, outputcontrolapplicationobject ) per UN oggetto applicativo; riga: outputrequestitem, outputrequestitemstatus (5 = Error), outputdocumenttype, outputchannel, ischangedocument, lastchangedatetime. Tipo oggetto: tabella valori APOC_I_OBJ_TYPE (non letta). Tutte le viste I_OutputRequest* NOT_RELEASED. Vede solo l'output management S/4HANA (APOC), non NAST.
  - Perché conta per l'unità: Con Output Control esiste una lettura rilasciata degli output in errore, documento per documento.
- **[HELP] Output Management for Billing Documents — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/4d39be573632162be10000000a441470.html (2025.002)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §2, letto dal ricercatore il 2026-12-10
  - Estratto: Rimanda a Output Control (CA-GTF-OC) per l'output delle fatture; CL_APOC_OUTPUT_REQUEST_API released, A (SAP_ABA); metodi non documentati; nessuna CDS/OData released per gli output in errore.
  - Perché conta per l'unità: Output Control è la gestione dell'output di S/4HANA per la release dell'analisi.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[CR] Repository SAP/abap-atc-cr-cv-s4hc — oggetti APOC (CA-GTF-OC)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §3, letto dal ricercatore il 2026-12-10
  - Estratto: Released A: CL_APOC_OUTPUT_REQUEST_API, DTEL APOC_APPL_OBJECT_TYPE e altri, BAdI APOC_ADD_EMAIL_RECIPIENTS, APOC_RECIPIENT_BASED_DEFAULTS, APOC_SET_OUTPUT_DOCUMENT_NAME. APOC_AUTHORITY non trovato nel repository; valori di APOC_I_OBJ_TYPE non trovati; nota 2791338 citata (non letta).
  - Perché conta per l'unità: Il controllo autorizzativo dell'API passa da una BAdI che non risulta rilasciata: senza implementazione SAP per ordini e fatture il risultato è vuoto; resta da provare sul sistema.



## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- PROG ZNOVA_SD_OUTPUT_MONITOR: passed, nessun avviso.

**Rilievi dal codice (non ATC, dalla stima):** NAST non rilasciata, nessun successore.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL NAST | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | nessun successore (I_NastOutputMessage e I_OutputRequest non trovate) | Nessuna API rilasciata letta; dipende dall'adozione di S/4HANA Output Control |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** NAST: C1 NOT_RELEASED, nessun successore dal sistema; I_NastOutputMessage e I_OutputRequest non trovate nel Cloudification Repository (CR_DISCOVER-researcher-1b-simplification.md §6). SI Output Control (nota 2228611).
2. **Strada:** Riga ANY_TO_RESEARCH (999): evidenza mancante per le righe precedenti: Nessun successore rilasciato per NAST e la scelta dipende dall'adozione di Output Control: lavoro di una persona prima della wave. Segnali AEM per quando l'evidenza ci sarà: on-stack (stessa transazione S/4, dati locali, nessun utente non SAP). Nel livello raggiungibile resta A (to_confirm), mai C o D per il dubbio.
3. **Livello raggiungibile (A):** A solo se si adotta l'output management S/4HANA (monitor standard dei messaggi di output) o una vista rilasciata: nessuna vista letta → to_confirm
- **Dopo la revisione — perché resta un caso singolo (ANY_TO_RESEARCH) anche dopo D_OUTPUT_MGMT:** (1) con Output Control il percorso è STANDARD_FIRST in due tempi (adozione dell'app/monitor standard, poi il codice custom al decommissioning): lo fa una persona, non una wave; (2) restando su NAST non esiste una vista rilasciata di lettura (I_NastOutputMessage e I_OutputRequest non trovate nel Cloudification Repository: lacuna reale) né una classic API B, quindi non c'è un successore su cui riscrivere automaticamente. **I punteggi di livello 5/4 di RAP+Fiori e abap2UI5 sono ipotesi, non «CR»:** valgono solo con Output Control o se si trova una vista rilasciata; SUPERATA la fonte «05-successors, api-state» in quelle righe.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: CL_APOC_OUTPUT_REQUEST_API è C1 RELEASED (cloud) e restituisce, per un oggetto applicativo, le posizioni con outputrequestitemstatus (dominio: 5 = Error), outputdocumenttype, outputchannel, lastchangedatetime. Le viste I_OutputRequest* non sono rilasciate; l'API non offre ricerca per stato o data.
2. Disegno A: selezionare i documenti degli ultimi N giorni dalle viste rilasciate (I_SalesDocument.CreationDate, I_BillingDocumentBasic.BillingDocumentDate), chiamare l'API per ogni documento e tenere le posizioni con stato 5.
3. Perché non è più un caso singolo: dopo la decisione D_OUTPUT_MGMT = OUTPUT_CONTROL il programma ha un successore rilasciato e una strada on-stack; resta caso singolo solo se il cliente resta su NAST (nessuna fonte rilasciata né classic API: nessun obiettivo A/B, servirebbe un'eccezione).
4. Il livello resta A (scelta primaria) con la verifica della configurazione dell'output.

**Punti da verificare (il livello resta A):**
- D_OUTPUT_MGMT: ordini e fatture del cliente usano Output Control (APOC) e non NAST? Con NAST nessuna fonte rilasciata né classic API.
- Valori di outputcontrolapplobjecttype per ordine di vendita e fattura (tabella APOC_I_OBJ_TYPE, non letta) e implementazione della BAdI APOC_AUTHORITY per quelle applicazioni (senza, il risultato è vuoto).
- Prestazioni: una chiamata per documento sugli ultimi N giorni.

**Impegno nell'evidenza:** Evidenza: configurazione dell'output (Output Control attivo per ordini e fatture) confermata da Basis/processo; lettura di APOC_I_OBJ_TYPE; prova in sviluppo su un documento con output in errore. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| NAST-KAPPL = 'V1' | outputcontrolapplobjecttype (valori per ordine/fattura in APOC_I_OBJ_TYPE) — LACUNA di valore: non letto | docs/program/research/CC_POTENTIAL_REVIEW/DOMA-APOC_APPL_OBJECT_TYPE.txt |
| NAST-OBJKY | outputcontrolapplicationobject (numero del documento; documenti selezionati da I_SalesDocument / I_BillingDocumentBasic) | docs/program/research/CC_POTENTIAL_REVIEW/CLAS-CL_APOC_OUTPUT_REQUEST_API.definition.txt (r. 23–31) |
| NAST-KSCHL | outputdocumenttype (tipo di documento di output: semantica diversa dal tipo di messaggio NAST) | docs/program/research/CC_POTENTIAL_REVIEW/CLAS-CL_APOC_OUTPUT_REQUEST_API.definition.txt |
| NAST-NACHA | outputchannel | docs/program/research/CC_POTENTIAL_REVIEW/CLAS-CL_APOC_OUTPUT_REQUEST_API.definition.txt |
| NAST-VSTAT = '2' (errore) | outputrequestitemstatus = '5' (Error) | docs/program/research/CC_POTENTIAL_REVIEW/DOMA-APOC_OR_OUTPUT_STATUS.txt |
| NAST-ERDAT ≥ oggi − N | lastchangedatetime (ultima modifica, non creazione) + data del documento per la selezione | docs/program/research/CC_POTENTIAL_REVIEW/CLAS-CL_APOC_OUTPUT_REQUEST_API.definition.txt |
| NAST-* (se il cliente resta su NAST) | LACUNA reale: nessuna vista rilasciata né classic API (I_NastOutputMessage: lettura HTTP 400, probabilmente inesistente) | docs/program/research/CC_POTENTIAL_REVIEW/README.md §2c, §3 |

**Vuoti reali dopo la lettura:** NAST-KAPPL = 'V1'; NAST-* (se il cliente resta su NAST).

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: APOC_AUTHORITY non è nel repository dei rilasciati e i valori di APOC_I_OBJ_TYPE non sono documentati. Se SAP non fornisce l'implementazione per ordini e fatture, il cliente non potrebbe aggiungerla con un punto rilasciato: il risultato vuoto sarebbe un vuoto reale. Va provato su un documento con output in errore. Risposta invariata: TO_CONFIRM, livello A.

**Punti da verificare aggiornati (il livello resta A):**
- D_OUTPUT_MGMT: Output Control attivo per ordini e fatture (non NAST).
- Lettura sul sistema dei valori di APOC_I_OBJ_TYPE per ordine e fattura e prova che l'API restituisca le posizioni (implementazione SAP della BAdI APOC_AUTHORITY per quelle applicazioni; la BAdI non risulta rilasciata) — nota 2791338 da leggere.



## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 2 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5)**
  - Livello = 4 — CR: stato di rilascio dei successori (05-successors, api-state) [**superato:** ipotesi, non «CR» (per NAST nessun successore rilasciato)] (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (sezione Cosa dice SAP)
  - Impegno = 4 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 4 — ipotesi da confermare
  - Impatto business = 3 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 2 — fatto: installazione Basis per la produzione (sezione Decisione comune)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 4 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) [**superato:** ipotesi, non «CR» (per NAST nessun successore rilasciato)] (sezione Cosa dice SAP)
  - Impegno = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 3 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5); Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato. Nota: la stima iniziale aveva riportato punteggi di ipotesi per questa strada (parità non provata): non sono stati riportati nella scheda, perché senza funzione SAP e fonte la regola del metodo non li ammette.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Attenzione:** i punteggi di livello 4 e 5 della stima presuppongono una vista rilasciata per i messaggi di output, che non è stata trovata (NAST senza successore; I_NastOutputMessage e I_OutputRequest assenti): il livello A resta non dimostrato e i punteggi di livello sono ipotesi.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) è prima di Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) (ordine della stima): vince su Impegno, Rischio, Costo; perde su Livello, Impatto business, Dipendenze, Sostenibilità upgrade. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ANY_TO_RESEARCH` (caso singolo).
- **Impegno:** 4–12 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K6 · Caso singolo (output NAST).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI + ricerca»: scelta primaria A (classe ABAP Cloud + abap2UI5) ma per NAST non esiste una vista rilasciata né una classic API: ricerca della fonte (≈1–3 gg) + riscrittura con UI (≈3–6 gg) + margine per la dipendenza da D_OUTPUT_MGMT. Con OUTPUT_CONTROL l'adozione dello standard è un'attività di processo non stimata qui.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_OUTPUT_MGMT); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 4): nessuna CDS rilasciata delle richieste di Output Control on-premise; la classe CL_APOC_OUTPUT_REQUEST_API è rilasciata (A) on-premise (CA-GTF-OC), ma i suoi metodi e la lettura degli item in errore non sono verificati. Con OUTPUT_CONTROL sarebbe la fonte candidata; con NAST resta senza fonte: intervallo invariato 4–12, caso singolo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack A con CL_APOC_OUTPUT_REQUEST_API + viste dei documenti, lista abap2UI5 | 5 | 3 | 3 | 3 | 2 | 4 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack A con RAP/Fiori elements (query personalizzata) | 5 | 2 | 3 | 4 | 2 | 4 | 2 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A_ABAP2UI5`: Livello (5): Cosa dice SAP: CL_APOC_OUTPUT_REQUEST_API C1 RELEASED; Impegno (3): ipotesi (4–12 gg); Rischio (3): ipotesi: una chiamata per documento; BAdI APOC_AUTHORITY; Impatto business (3): ipotesi: dipende dall'adozione di Output Control; Dipendenze (2): Fatto: D_OUTPUT_MGMT aperta; Sostenibilità upgrade (4): ipotesi; Costo (3): ipotesi
- `ON_STACK_LEVEL_A_RAP_FIORI`: Livello (5): come sopra; Impegno (2): ipotesi; Rischio (3): ipotesi; Impatto business (4): ipotesi; Dipendenze (2): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (2): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** monitor dei messaggi di output nel processo standard — da verificare se il cliente ha adottato Output Control o usa ancora la condition technique (NAST). Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **STANDARD_FIRST (punteggi della stima):** non riportati, vedi sopra.

Alternative scartate nel registro (objects.json): Scartate: KEY_USER (nessun punto di estensione pertinente), SIDE_BY_SIDE_BTP (consistenza locale, nessun utente non SAP, costo alto), HYBRID (nessuna parte side-by-side), WRAPPER/B_KEEP (nessuna classic API per i tocchi C); STANDARD_FIRST: monitor dei messaggi di output nel processo standard — da verificare se il cliente ha adottato Output Control o usa ancora la condition technique (NAST). UI: abap2UI5 (pronta in sviluppo, produzione dopo installazione Basis) o RAP+Fiori.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Restare su NAST con lettura della tabella: C, non obiettivo.
- Viste I_OutputRequest*: scartate, NOT_RELEASED.
- STANDARD_FIRST (monitor dell'output standard di Output Control): non punteggiato, nessuna app con fonte letta.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo)
  - Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis.
  - Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- **Caso singolo:** Nessun successore rilasciato per NAST e la scelta dipende dall'adozione di Output Control: lavoro di una persona prima della wave. Oltre alle decisioni comuni, serve il lavoro di una persona prima della wave.
- **D_OUTPUT_MGMT — Gestione dell'output: Output Control o NAST** (stato OPEN; decide: Basis e responsabile output/processo con l'architetto). Domanda: Il cliente ha adottato (o adotterà) SAP Output Control (output management S/4HANA) o gestisce ancora i messaggi con la condition technique NAST? SD_OUTPUT_MONITOR legge NAST (messaggi in errore). Raccomandazione: OUTPUT_CONTROL se il processo lo permette (SI nota 2228611, non letta); l'unità resta un caso singolo in entrambi i casi perché il programma non ha un successore automatico. [aggiunta dopo la revisione]
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_OUTPUT_MGMT (aggiornata): con OUTPUT_CONTROL l'unità entra in wave come riscrittura on-stack A; resta caso singolo solo con KEEP_NAST.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Se il cliente usa Output Control o NAST. Servirebbe: la risposta di Basis e del responsabile dell'output.
- Vista rilasciata di lettura dei messaggi di output (nessuna trovata). Servirebbe: la ricerca di una vista o API rilasciata di Output Control.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Gestione dell'output (Output Control o NAST): decisione D_OUTPUT_MGMT aperta; con NAST nessuna vista rilasciata di lettura e nessuna classic API.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Configurazione dell'output del cliente (NAST o APOC).
- Valori di APOC_I_OBJ_TYPE e BAdI APOC_AUTHORITY.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- APOC_AUTHORITY non rilasciata: se l'API restituisce vuoto per ordini/fatture, la strada A cade e il trade-off va in CRW_APPROVE.



## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| NAST-* | nessuna vista rilasciata trovata (I_NastOutputMessage, I_OutputRequest non presenti nel Cloudification Repository; ricerca I_CREDIT… non pertinente) | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** NAST-* → nessuna vista rilasciata trovata (I_NastOutputMessage, I_OutputRequest non presenti nel Cloudification Repository; ricerca I_CREDIT… non pertinente).

## Allineamento del potenziale (CC_POTENTIAL_REPORT, 2026-12-10, A-07 architetto Clean Core)

- **Strada allineata alla revisione:** `ANY_TO_RESEARCH` → **`ON_STACK_LEVEL_A`** nel registro (docs/program/objects.json: route, status TO_ADAPT) e nella scheda (route; il valore precedente in routeBeforeReview). La revisione dell'architetto (TO_CONFIRM, livello A) ha concluso che con D_OUTPUT_MGMT = OUTPUT_CONTROL l'unità non è più un caso singolo (CL_APOC_OUTPUT_REQUEST_API rilasciata, stato 5 = Errore): entra in wave dopo D_OUTPUT_MGMT. Le righe precedenti di questo dossier che la dicono caso singolo («Strada», «Ragionamento — dopo la revisione») sono superate; resterebbe caso singolo solo con KEEP_NAST.
- **Scheda:** singleReason spostato in singleReasonBeforeReview (testo conservato), recommendation.why aggiornato (testo precedente in whyBeforeReview), reasoning con l'aggiornamento in coda.
- **Stima ricalcolata dopo la revisione:** 4–12 → **4–10 giorni persona** (confidenza bassa; cluster dopo la revisione K4). La ricerca della fonte (1–3 gg) non serve più; restano prova sul sistema su un documento in errore e lettura di APOC_I_OBJ_TYPE (0,5–2), selezione dei documenti da I_SalesDocument / I_BillingDocumentBasic con una chiamata per documento (0,5–2), riscrittura con abap2UI5 (3–6). Adozione di Output Control fuori dall'unità (attività di D_OUTPUT_MGMT).
- **Potenziale:** livello oggi C → raggiungibile A, revisione TO_CONFIRM, decisione comune «Gestione dell'output: Output Control o NAST» (docs/program/potential.json). Restano da allineare fuori da questo passo: docs/program/units.json (route ANY_TO_RESEARCH) e docs/program/estimate/summary.md / ZNOVA_SD.md (caso singolo, 4–12).
