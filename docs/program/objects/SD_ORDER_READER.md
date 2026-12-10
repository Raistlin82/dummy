# Unità SD_ORDER_READER — dossier

- **Unità:** SD_ORDER_READER
- **Oggetti:** `CLAS ZCL_NOVA_SD_ORDER_READER`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** A → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `A_RETAIN`
- **Prima opzione (firstOption):** Nessuna azione: già al livello A (`A_RETAIN`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: Già A: unica lettura su I_SalesDocumentItem (C1 RELEASED).
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Lettura delle posizioni d'ordine (documento, posizione, materiale) dalla vista rilasciata I_SalesDocumentItem. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Posizioni d'ordine lette dalla vista rilasciata I_SalesDocumentItem (documento, posizione, materiale).
- **Chi la usa:** Nessun chiamante statico trovato: utenti non noti.
- **Quando:** Non noto.
- **Impatti:** Nessuna modifica prevista: è già scritta con API rilasciate; resta da provare con l'ATC e con la versione linguistica ABAP for Cloud Development.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 28 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 28 in 1 file.
- `zcl_nova_sd_order_reader.clas.abap` — 28 righe; punti salienti (riga: testo): `1: CLASS zcl_nova_sd_order_reader DEFINITION PUBLIC FINAL CREATE PUBLIC.`; `12: METHODS get_items`; `18: CLASS zcl_nova_sd_order_reader IMPLEMENTATION.`; `20: METHOD get_items.`; `21: SELECT salesdocument, salesdocumentitem, material`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `DDLS I_SALESDOCUMENTITEM`: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** nessuna di rilievo
- **Touchpoint (dalla stima):** I_SalesDocumentItem: RELEASED.
- **Chiamanti e dipendenze:** Nessun chiamante statico.
- Where-used di CLAS ZCL_NOVA_SD_ORDER_READER (07-usages, 6 riferimenti, non un inventario completo): CLAS/OC ZCL_NOVA_SD_ORDER_READER [ZNOVA_SD]; DEVC/K ZNOVA [ZNOVA]; DEVC/K ZNOVA_SD [ZNOVA_SD]; DEVC/K ZNOVA_STR [ZNOVA_STR]
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[CR] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C0 e C1 RELEASED (A)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
2. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- CLAS ZCL_NOVA_SD_ORDER_READER: passed, nessun avviso.

**Rilievi dal codice (non ATC, dalla stima):** Nessun finding noto.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| DDLS I_SALESDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | nessun rilievo (rilasciato) | già rilasciata (A) | Nessuna azione |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.
- **Elementi di dati classici NON verificati:** il sorgente usa VBELN_VA, POSNR_VA, MATNR come tipi (r. 4–7) mentre «tocca solo I_SalesDocumentItem»; non letti con API_STATE. Il livello A resta provvisorio.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (A):** Tocca solo I_SalesDocumentItem (C0 e C1 RELEASED). Nessun errore di sintassi. Provvisorio: ATC non processato; versione linguistica ABAP Cloud non provata.
2. **Strada:** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale).
3. **Livello raggiungibile (A):** già A
- **Dopo la revisione:** livello A provvisorio (elementi di dati classici non verificati).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: SELECT su I_SalesDocumentItem, rilasciata. Prova del livello con ATC e versione linguistica in wave.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| (nessuna tabella SAP) | I_SalesDocumentItem (già usata): SalesDocument, SalesDocumentItem, Material | docs/program/research/CR_DISCOVER/09-followup/fields-all.md (I_SALESDOCUMENT…) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Nessuna azione: già al livello A (A_RETAIN) | 5 | 5 | 5 | 5 | 3 | 4 | 5 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Nessuna azione: già al livello A (A_RETAIN)**
  - Livello = 5 — CR: già A (provvisorio, ATC pendente) (sezione Cosa dice SAP)
  - Impegno = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (28 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 5 — ipotesi da confermare
  - Impatto business = 5 — ipotesi da confermare
  - Dipendenze = 3 — fatto: D_ABAP_CLOUD_TARGET per provarlo (sezione Decisione comune)
  - Sostenibilità upgrade = 4 — ipotesi da confermare (nessuna modifica: resta esposta ai cambi di SAP sulle API usate)
  - Costo = 5 — ipotesi da confermare: ipotesi dell'analisi su dimensione (28 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Nessuna azione: già al livello A (A_RETAIN).
- **Side-by-side su SAP BTP:** non punteggiata.
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Una sola opzione punteggiata (Nessuna azione: già al livello A (A_RETAIN)): la seconda strada (side-by-side) è punteggiata solo in via di ipotesi.

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** A_RETAIN — livello A → A, percorso `A_RETAIN`.
- **Impegno:** 0,1–0,5 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K1 · Già A: prova del livello, nessuna riscrittura.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «No action/document (0,1–0,5)»: nessuna riscrittura: classe di 28 righe che legge solo I_SalesDocumentItem (RELEASED); l'impegno è la prova del livello A (ATC, versione linguistica) e la documentazione.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `A_RETAIN` — Nessuna azione: già al livello A | 5 | 5 | 5 | 5 | 3 | 4 | 5 |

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
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

Alternative scartate nel registro (objects.json): Nessuna: già A. Da provare con ATC e versione linguistica.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET (prova del livello).
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- ATC sull'unità. Servirebbe: un ATC riuscito con la variante ABAP_CLEAN_CORE_DEVELOPMENT.
- Prova della versione linguistica ABAP for Cloud Development. Servirebbe: la decisione D_ABAP_CLOUD_TARGET e un pacchetto in ABAP for Cloud Development.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Elementi di dati classici NON verificati: livello A provvisorio.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessun nuovo dubbio oltre a quelli sopra.


## Mappa campo per campo (tabella → successore)

Non applicabile: nessuna tabella SAP da sostituire con un successore per questa unità.
