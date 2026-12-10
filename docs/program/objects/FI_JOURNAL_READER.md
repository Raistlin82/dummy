# Unità FI_JOURNAL_READER — Lettura delle registrazioni contabili

- **Unità:** FI_JOURNAL_READER
- **Oggetti:** `CLAS ZCL_NOVA_FI_JOURNAL_READER`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** A → A (già A) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `A_RETAIN` (mantenere com'è)
- **Stato nel registro:** NO_CHANGE
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: Già A: unica lettura su I_JournalEntry (C1 RELEASED).
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_JOURNAL_READER.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

La classe legge le registrazioni contabili di una società e di un esercizio (numero documento, tipo, data di registrazione) dalla vista rilasciata I_JournalEntry, le prime 100 in ordine di numero documento.

Chi la usa e quando: owner e utenti non noti, nessun chiamante statico, nessun dato d'uso.

Impatti: nessuno oggi; è già scritta su API rilasciata ed è un esempio del modo corretto di leggere i documenti contabili.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** CLAS ZCL_NOVA_FI_JOURNAL_READER (30 righe): tipo TY_ENTRY/TY_ENTRIES e metodo GET_ENTRIES con una SELECT su I_JOURNALENTRY (r. 22–28), UP TO 100 ROWS.
- **Tabelle:** Nessuna tabella: solo la vista CDS rilasciata I_JournalEntry.
- **Chiamate:** Nessuna.
- **Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null). Touchpoint: I_JournalEntry: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** Nessun chiamante statico. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/zcl_nova_fi_journal_reader.clas.abap` (30 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[CR] I_JOURNALENTRY**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 RELEASED (A)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

Nessun rilievo dal codice: l'unità usa solo oggetti propri e API rilasciate (livello A provvisorio).
- **Elementi di dati classici NON verificati:** il sorgente usa BELNR_D, BLART, BUDAT, BUKRS, GJAHR come tipi (r. 4–7) mentre «tocca solo I_JournalEntry»; solo WERKS_D e LGORT_D sono stati letti con API_STATE. Il livello A resta provvisorio.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** Tocca solo I_JournalEntry (C1 RELEASED sul sistema). Nessun errore di sintassi. Provvisorio: ATC non processato; versione linguistica ABAP Cloud non provata.
2. **Livello oggi: A.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** già A.
4. **Strada.** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale). (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** livello A provvisorio (elementi di dati classici non verificati).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: una SELECT su I_JournalEntry, vista C1 RELEASED (CR_DISCOVER/05-successors/I_JOURNALENTRY.api-state.json). Nessuna tabella SAP.
2. Prova del livello in wave: ATC con la variante di Clean Core su un oggetto in versione linguistica ABAP for Cloud Development nel pacchetto di D_ABAP_CLOUD_TARGET (oggi l'ATC processa 0 oggetti).

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| (nessuna tabella SAP) | I_JournalEntry (già usata): CompanyCode, FiscalYear, AccountingDocument, AccountingDocumentType, PostingDate | docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `A_RETAIN`** — Mantenere com'è (già livello A, nessuna azione).

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `A_RETAIN` — Mantenere com'è (già livello A, nessuna azione) | 5 | 5 | 5 | 5 | 3 | 4 | 5 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `A_RETAIN`:
  - Livello (5): Già A secondo lo stato di rilascio letto sul sistema S4H il 2026-12-10; provvisorio: ATC non processato e versione linguistica ABAP Cloud non provata
  - Impegno (5): Nessuna azione (fatto)
  - Rischio (5): Ipotesi: nessuna modifica
  - Impatto business (5): Ipotesi: nessuna modifica, nessun impatto
  - Dipendenze (3): Fatto: per dichiararlo A serve provarlo in un pacchetto ABAP for Cloud Development (decisione sul pacchetto aperta)
  - Sostenibilità upgrade (4): Ipotesi: oggetti e API con contratto stabile; il livello resta da provare
  - Costo (5): Ipotesi: nessun lavoro

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** È l'unica opzione applicabile: l'unità è già a livello A, quindi mantenerla non costa nulla; le altre strade non portano un livello migliore.
- **Cosa cambierebbe la classifica:** Se l'ATC (quando funzionerà) o la prova della versione linguistica ABAP for Cloud Development trovassero rilievi, l'unità passerebbe all'on-stack.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** A_RETAIN — livello A → A, percorso `A_RETAIN`.
- **Impegno:** 0,1–0,5 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K1 · Già A: prova del livello, nessuna riscrittura.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «No action/document (0,1–0,5)»: nessuna riscrittura: classe di 30 righe che legge solo I_JournalEntry (rilasciata); l'impegno è la prova del livello A (ATC, versione linguistica) e la documentazione.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `A_RETAIN` — Mantenere com'è (già livello A, nessuna azione) | 5 | 5 | 5 | 5 | 3 | 4 | 5 |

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

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; dipende dalla decisione solo per provare il livello A.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET solo per la prova del livello.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Livello A non provato: l'ATC non ha processato oggetti e la classe è in ABAP Standard, non in ABAP for Cloud Development. **Per verificarlo:** Una persona verifica l'ATC in transazione ATC; provare la classe in un pacchetto con versione linguistica ABAP for Cloud Development.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.
- **Dopo la revisione:** Elementi di dati classici NON verificati: livello A provvisorio.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Elementi di dati classici usati come tipi (BELNR_D, BLART, BUDAT…): da verificare con il controllo di sintassi in versione ABAP for Cloud Development (impegno nell'evidenza: esito in wave).

