# Unità FI_YEAR_END_CLOSE — Controllo annuale dei documenti parcheggiati

- **Unità:** FI_YEAR_END_CLOSE
- **Oggetti:** `PROG ZNOVA_FI_YEAR_END_CLOSE`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** C → A (A con I_JournalEntry (ParkedByUser, JournalEntryReprocessingStatus) — semantica del documento parcheggiato da confermare (lacuna BSTAT)) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: BKPF → I_JournalEntry (C1 RELEASED); BSTAT 'V' (parcheggiato, letto nel dominio) → AccountingDocumentCategory = 'V'. Copertura da provare: che I_JournalEntry esponga le testate dei documenti parcheggiati (DDL completo non letto).
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: Successore cambiato: i documenti parcheggiati hanno una vista rilasciata dedicata (I_ParkedOplAcctgDocument, A nel repository) al posto di I_JournalEntry, la cui documentazione non cita i parcheggiati. Vuoto reale: campi e API_STATE di I_ParkedOplAcctgDocument non letti sul sistema (mappa per nomi attesi).
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_YEAR_END_CLOSE.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Report del 2004, eseguito una volta l'anno dal team contabile (31 dicembre, dal commento): elenca i documenti contabili parcheggiati (BKPF-BSTAT = V) di una società e di un esercizio prima della chiusura dell'anno; se non ce ne sono, stampa che l'anno può essere chiuso.

Chi lo usa e quando: team contabile, una volta l'anno (dichiarato nel commento, non verificato: nessun dato d'uso).

Impatti: supporta la chiusura annuale: nella versione nuova serve il corrispondente dei documenti parcheggiati, che in S/4HANA 2025 non ha un campo diretto in I_JournalEntry (ParkedByUser e JournalEntryReprocessingStatus sono i candidati).

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** PROG ZNOVA_FI_YEAR_END_CLOSE (31 righe): PARAMETERS P_BUKRS, P_GJAHR; SELECT su BKPF con BSTAT = V (r. 17–23); controllo lista vuota (r. 25–28); output WRITE (r. 30–32).
- **Tabelle:** BKPF (campi BUKRS, GJAHR, BSTAT, BELNR, BLART, BLDAT, USNAM).
- **Chiamate:** Nessuna.
- **Dimensione:** 32 righe. Cloni: nessuno (cloneOf = null). Touchpoint: BKPF: C; I_JournalEntry: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** Uso annuale dichiarato nel commento (2004-12-20, «run once a year»): non verificato, nessun dato d'uso. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/znova_fi_year_end_close.prog.abap` (31 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).

## Cosa dice SAP (una voce per fonte)

- **[CR] BKPF**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED → I_JournalEntry
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] I_JOURNALENTRY**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 RELEASED (A)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
  - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.
  - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
  - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] Cloudification Repository: BKPF**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: BKPF: notToBeReleased, livello C; successore rilasciato I_JournalEntry (livello A, componente FI-FIO-GL-IS)
  - Perché conta per l'unità: Conferma che la tabella usata dall'unità non è rilasciata e indica il successore da usare.
- **[CR] I_JOURNALENTRY, campi dei documenti parcheggiati (DDL letto nel follow-up)**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: Espone ParkedByUser e JournalEntryReprocessingStatus; nessun campo diretto [**superato:** BSTAT → I_JournalEntry.AccountingDocumentCategory] per BKPF-BSTAT = V.
  - Perché conta per l'unità: Mostra la lacuna di campo da chiudere prima della riscrittura.
- **[NOTE] Nota SAP 3752345 (richiede 3762392), quick fix del check «Usage of APIs»**
  - Fonte e data: citata nel blog ATC ba-p/14186130 del 26/08/2025, letta dal ricercatore il 2026-12-10; la nota su me.sap.com non è leggibile
  - Estratto: Il quick fix copre solo le SELECT dirette su tabelle standard con un CDS successore e tutti i campi mappabili.
  - Perché conta per l'unità: Spiega perché nessun quick fix è stato proposto: senza finding ATC non c'è un campione, e i quick fix provati sugli avvisi di sintassi non hanno dato proposte.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.
- **[CR] BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory** — fonte: letto sul sistema S4H (elenco campi di I_JOURNALENTRY; in I_OperationalAcctgDocItem l'alias AccountingDocumentCategory ← P_BSEG_COM.h_bstat). Lacuna BSTAT chiusa come mappatura (SUPERATO «nessun campo diretto»); da verificare la semantica del valore 'V' e se i documenti parcheggiati sono esposti da I_JournalEntry. Perché conta: copertura del campo di stato nella riscrittura.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] Dominio BSTAT e I_JournalEntry.AccountingDocumentCategory — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/DOMA-BSTAT.txt; docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt (r. 49, 94)
  - Estratto: Valore fisso V = «Vorerfaßter Beleg» (documento preacquisito/parcheggiato); W e Z altri stati di parcheggio; I_JournalEntry espone AccountingDocumentCategory e ParkedByUser.
  - Perché conta per l'unità: BKPF-BSTAT = 'V' ha un campo nel successore rilasciato.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[CR] Repository SAP/abap-atc-cr-cv-s4hc e SAP Help — I_ParkedOplAcctgDocument e viste di posizione — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/d339c2b9a6314e308e96e92635ef61f4.html; I_JournalEntry — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/bc3ccd578b90a856e10000000a44147b.html; Support Content «Parking tables overview» https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361880236.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6, letto dal ricercatore il 2026-12-10
  - Estratto: Released A (FI-FIO-GL-IS): I_PARKEDOPLACCTGDOCUMENT, I_PARKEDOPLACCTGDOCITEM, …GLITEM, …ASSETITEM, …PYBLSITEM, …RBLSITEM. I_JournalEntry: «all details of an accounting document header (database table BKPF)», i parcheggiati non sono citati. Parcheggiati: BKPF con BSTAT='V', dati in VBKPF/VBSEG*. I_ParkedJournalEntry non esiste.
  - Perché conta per l'unità: Esiste una vista rilasciata dedicata ai documenti parcheggiati: diventa il successore primario di FI_YEAR_END_CLOSE.



## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| PROG ZNOVA_FI_YEAR_END_CLOSE, r. 17–23 | Lettura di BKPF: C1 NOT_TO_BE_RELEASED, successore I_JOURNALENTRY; livello C. BSTAT non ha un campo diretto nel successore [**superato:** BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory (lacuna chiusa come mappatura); resta da verificare la semantica del valore 'V' (documento parcheggiato)]. Interfaccia classica (PARAMETERS, WRITE). | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: SELECT su I_JournalEntry filtrando i documenti parcheggiati con ParkedByUser / JournalEntryReprocessingStatus (semantica da confermare). Successore: I_JournalEntry (C1 RELEASED). |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BKPF-GJAHR | I_JournalEntry.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BSTAT | nessun campo diretto [**superato:** BSTAT → I_JournalEntry.AccountingDocumentCategory]: I_JournalEntry espone ParkedByUser e JournalEntryReprocessingStatus; semantica del documento parcheggiato da verificare | LACUNA reale (DDL letto) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BLDAT | I_JournalEntry.DocumentDate | letto nel DDL (09-followup/fields-all.md) |
| BKPF-USNAM | I_JournalEntry.AccountingDocCreatedByUser | letto nel DDL (09-followup/fields-all.md) |

**Lacune di campo reali:** BKPF-BSTAT → nessun campo diretto [**superato:** BSTAT → I_JournalEntry.AccountingDocumentCategory]: I_JournalEntry espone ParkedByUser e JournalEntryReprocessingStatus; semantica del documento parcheggiato da verificare.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** BKPF: C1 NOT_TO_BE_RELEASED, successore I_JOURNALENTRY. Lettura → C. Nessun errore di sintassi.
2. **Livello oggi: C.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con I_JournalEntry (ParkedByUser, JournalEntryReprocessingStatus) — semantica del documento parcheggiato da confermare (lacuna BSTAT). Aggiornamento dopo le letture di follow-up: Lacuna invariata: nessun campo diretto [**superato:** BSTAT → I_JournalEntry.AccountingDocumentCategory] per BSTAT = V; I_JournalEntry espone ParkedByUser (letto). Semantica del documento parcheggiato da verificare.
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** lacuna BSTAT chiusa (BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory); semantica di 'V' da verificare.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: dominio BSTAT letto: V = documento preacquisito (parcheggiato); I_JournalEntry espone AccountingDocumentCategory (e ParkedByUser): la lacuna di campo è chiusa.
2. Resta una verifica di copertura (non di campo): se la vista filtra i documenti parcheggiati, il report non vede le righe. Il livello A non cambia: la fonte è rilasciata; cambierebbe solo la vista da usare.

**Punti da verificare (il livello resta A):**
- Copertura delle righe: I_JournalEntry restituisce i documenti con AccountingDocumentCategory = 'V' (parcheggiati)? Il DDL completo della vista non è stato letto (solo elenco elementi).

**Impegno nell'evidenza:** Evidenza: lettura della DDLS I_JournalEntry o prova in sviluppo con un documento parcheggiato; in alternativa vista rilasciata dei documenti parcheggiati da cercare. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BKPF-GJAHR | I_JournalEntry.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BSTAT | [discover] nessun campo diretto — **chiusa dalla revisione**: vedi la riga «BKPF-BSTAT = 'V' (revisione)» | lacuna di campo chiusa (DOMA-BSTAT letto); resta la verifica di copertura delle righe |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BLDAT | I_JournalEntry.DocumentDate | letto nel DDL (09-followup/fields-all.md) |
| BKPF-USNAM | I_JournalEntry.AccountingDocCreatedByUser | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BSTAT = 'V' (revisione) | I_JournalEntry.AccountingDocumentCategory = 'V' (valore fisso del dominio BSTAT: «Vorerfaßter Beleg»); copertura delle righe da provare | docs/program/research/CC_POTENTIAL_REVIEW/DOMA-BSTAT.txt; docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt |

**Vuoti reali dopo la lettura:** nessun campo mancante; resta una verifica di copertura: che I_JournalEntry restituisca le testate con AccountingDocumentCategory = 'V'.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: la documentazione di I_JournalEntry parla della testata BKPF e non cita i parcheggiati; esistono viste rilasciate dedicate (I_ParkedOplAcctgDocument e posizioni, FI-FIO-GL-IS, A nel repository). Il successore primario passa a I_ParkedOplAcctgDocument: il report legge solo i parcheggiati, quindi la vista dedicata è la scelta naturale; I_JournalEntry con AccountingDocumentCategory = 'V' resta alternativa.
2. Risposta invariata (TO_CONFIRM, livello A), ma il punto cambia: non più la copertura di I_JournalEntry, bensì la lettura dei campi e dello stato sul sistema della nuova vista (non letti: mappa per nomi attesi, ipotesi).

**Punti da verificare aggiornati (il livello resta A):**
- Leggere sul sistema S4H DDL e API_STATE di I_ParkedOplAcctgDocument (campi attesi: CompanyCode, FiscalYear, AccountingDocument, AccountingDocumentType, DocumentDate, utente che ha parcheggiato) e confermare che copra BKPF con BSTAT = 'V'.

**Impegno nell'evidenza aggiornato:** Evidenza: SAPRead della DDLS I_ParkedOplAcctgDocument e del suo API_STATE su S4H; mappa campo per campo aggiornata.

#### Mappa campo per campo — righe aggiunte nel secondo giro (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF (BSTAT = 'V') | I_ParkedOplAcctgDocument (vista dei soli documenti parcheggiati; filtro BSTAT implicito — da verificare nel DDL) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6 |
| BKPF-BUKRS / GJAHR | I_ParkedOplAcctgDocument.CompanyCode / FiscalYear — nome atteso, DDL non letto (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6 |
| BKPF-BELNR | …AccountingDocument — nome atteso (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6 |
| BKPF-BLART / BLDAT | …AccountingDocumentType / DocumentDate — nomi attesi (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6 |
| BKPF-USNAM | utente che ha parcheggiato — nome del campo non noto (LACUNA da chiudere con la lettura del DDL) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §6 |
| (alternativa) BKPF-BSTAT = 'V' | I_JournalEntry.AccountingDocumentCategory = 'V' (copertura non documentata) | docs/program/research/CC_POTENTIAL_REVIEW/DOMA-BSTAT.txt |



## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A_ABAP2UI5`** — On-stack livello A con interfaccia abap2UI5.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A con interfaccia abap2UI5 | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack livello A con RAP e Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A_ABAP2UI5`:
  - Livello (4): Cosa dice SAP: I_JournalEntry sono C1 RELEASED, letti sul sistema S4H il 2026-12-10; il framework Z2UI5_* non è rilasciato SAP: il livello A dell'app va provato con l'ATC
  - Impegno (4): Ipotesi: circa 31 righe lette da riscrivere più una nuova interfaccia
  - Rischio (4): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (3): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (2): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte); abap2UI5 è installato solo nei package locali $ABAP2UI5_*, non trasportabili: per la produzione serve Basis
  - Sostenibilità upgrade (3): Fatto: abap2UI5 non è un'API rilasciata SAP (licenza MIT secondo il README); ipotesi sul resto
  - Costo (4): Ipotesi: segue l'impegno
- `ON_STACK_LEVEL_A_RAP_FIORI`:
  - Livello (5): Cosa dice SAP: I_JournalEntry sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (2): Ipotesi: circa 31 righe lette da riscrivere più CDS, servizio e app Fiori elements
  - Rischio (3): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte). Ipotesi: Fiori elements richiede ui5repo/FLP, oggi disattivati da configurazione (probe del 2026-12-05)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (2): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 31 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata con una fonte; ipotesi: FBV0 (gestione documenti parcheggiati) — fonte non letta: ipotesi.
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** abap2UI5 passa avanti perché costa meno (impegno e costo migliori) per un report interno piccolo, in linea con la raccomandazione della decisione sull'interfaccia dei report; RAP e Fiori elements è migliore sul livello, sulla sostenibilità e sull'impatto per il business. La distanza tra le due è corta: con i pesi fissi del metodo la seconda può superare la prima. Il side-by-side è dietro su impegno, dipendenze e costo.
- **Cosa cambierebbe la classifica:** Se Basis non potesse installare abap2UI5 in un pacchetto trasportabile, o se l'ATC sul codice dell'app non lo desse a livello A, RAP e Fiori elements passerebbe avanti. Se una funzione standard SAP che copre il bisogno fosse provata con una fonte, il ritorno allo standard diventerebbe valutabile e il codice custom andrebbe al decommissioning. Se nascessero requisiti di utenti non SAP, più sistemi o cadenza indipendente, il side-by-side diventerebbe confrontabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–8 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI»: report di 31 righe: BKPF → I_JournalEntry (BSTAT → AccountingDocumentCategory, mappatura chiusa dalla revisione); resta da verificare la semantica del valore V (documento parcheggiato) e se i documenti parcheggiati sono esposti dalla vista rilasciata (estremo alto); app abap2UI5; uso annuale non confermato.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A con interfaccia abap2UI5 | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack livello A con RAP e Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** FBV0 (gestione documenti parcheggiati) — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **Interfaccia abap2UI5 / RAP e Fiori elements:** entrambe sono opzioni punteggiate qui sopra; non è una scelta scartata ma una decisione comune aperta sull'interfaccia dei report.
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- STANDARD_FIRST (FBV0): non punteggiato, nessuna fonte.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.
- **D_UI_REPORTS** — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements (stato: OPEN). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione dell'analisi: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione. Chi decide: Architetto (A-02), Basis e responsabili di processo.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Dove vivono i documenti parcheggiati in S/4HANA 2025 e quale vista li espone (lacuna su BSTAT = V). **Per verificarlo:** Leggere sul sistema la documentazione dei documenti parcheggiati e il DDL di I_JournalEntry per ParkedByUser/JournalEntryReprocessingStatus; chiedere alla contabilità un caso di prova.
- Parità con FBV0 (gestione documenti parcheggiati): ipotesi, nessuna fonte letta. **Per verificarlo:** Chiedere alla contabilità e leggere la documentazione dell'app standard.
- Uso annuale dichiarato nel commento del 2004: nessun dato d'uso lo conferma. **Per verificarlo:** Attivare SCMON/SUSG in produzione (Basis) e confrontare dopo la chiusura annuale.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** Lacuna invariata: nessun campo diretto [**superato:** BSTAT → I_JournalEntry.AccountingDocumentCategory] per BSTAT = V; I_JournalEntry espone ParkedByUser (letto). Semantica del documento parcheggiato da verificare.
- **Dopo la revisione:** Semantica del valore 'V' (documento parcheggiato) e se i documenti parcheggiati sono esposti da I_JournalEntry.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Copertura dei documenti parcheggiati in I_JournalEntry.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- DDL e API_STATE di I_ParkedOplAcctgDocument non letti sul sistema S4H (solo repository e SAP Help).


