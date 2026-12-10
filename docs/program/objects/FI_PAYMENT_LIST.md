# Unità FI_PAYMENT_LIST — Numero di pagamenti per giorno

- **Unità:** FI_PAYMENT_LIST
- **Oggetti:** `PROG ZNOVA_FI_PAYMENT_LIST`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** C → A (A: SELECT con aggregazione su I_JournalEntry (PostingDate, AccountingDocumentType) — il SQL nativo sparisce) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: EXEC SQL su BKPF → SELECT su I_JournalEntry (C1 RELEASED); i 3 campi usati sono mappati; il possibile D di oggi (SQL nativo) sparisce con la riscrittura.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_PAYMENT_LIST.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Report del 2013 (richiesta dei DBA, SQL nativo «per velocità»): conta i documenti di pagamento (tipo documento ZP) per giorno di registrazione in una società, con un cursore EXEC SQL su BKPF, e stampa data e numero.

Chi lo usa e quando: contabilità/tesoreria (ipotesi); nessuna transazione né SUBMIT, nessun dato d'uso. Versione unica del 2026-11-20 sul sistema.

Impatti: sola lettura; il SQL nativo sparisce con una SELECT con aggregazione.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** PROG ZNOVA_FI_PAYMENT_LIST (50 righe): PARAMETERS P_BUKRS, P_BLART; cursore EXEC SQL OPEN/FETCH/CLOSE su BKPF (r. 18–45) con filtro MANDT manuale; FORM WRITE_LINE (r. 47–51).
- **Tabelle:** BKPF (SQL nativo).
- **Chiamate:** Nessuna.
- **Dimensione:** 51 righe. Cloni: nessuno (cloneOf = null). Touchpoint: EXEC SQL su BKPF: C + istruzione critica; I_JournalEntry: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** Nessuna transazione/SUBMIT. Versione unica del 2026-11-20 (06-versions/PROG-ZNOVA_FI_PAYMENT_LIST.json). Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/znova_fi_payment_list.prog.abap` (50 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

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
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- Nessuna nuova fonte SAP per questa unità in questo passo: le fonti sopra restano valide e bastano alla risposta.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| PROG ZNOVA_FI_PAYMENT_LIST, r. 18–45 | EXEC SQL su BKPF: tabella C1 NOT_TO_BE_RELEASED (successore I_JOURNALENTRY); il SQL nativo è un'istruzione critica dell'ATC (Critical Statements), livello non verificato perché l'ATC non ha processato l'oggetto. Livello provvisorio C. | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: SELECT PostingDate, COUNT(*) FROM I_JournalEntry WHERE CompanyCode e AccountingDocumentType GROUP BY PostingDate; nessun SQL nativo. Successore: I_JournalEntry (C1 RELEASED). Interfaccia classica (WRITE): nuova UI. |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BUDAT | I_JournalEntry.PostingDate | letto nel DDL (09-followup/fields-all.md) |
- **EXEC SQL in sola lettura:** C provvisorio; in ABAP Cloud EXEC SQL è vietato (Critical Statements): se l'ATC lo classifica D l'unità passa a D (volumi da confermare con un ATC riuscito). Righe corrette: r. 18–45 (non 24–40).


## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** EXEC SQL su BKPF (r. 24–40) [**superato:** righe corrette r. 18–45 (non 24–40)]: BKPF C1 NOT_TO_BE_RELEASED, successore I_JOURNALENTRY. Lettura di tabella non rilasciata: warning → C (blog SAP ATC). SQL nativo = istruzione critica dell'ATC (Critical Statements): livello non verificato (ATC non processato). Provvisorio C.
2. **Livello oggi: C.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A: SELECT con aggregazione su I_JournalEntry (PostingDate, AccountingDocumentType) — il SQL nativo sparisce.
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** livello C provvisorio per EXEC SQL in lettura (potrebbe risultare D con l'ATC); righe corrette r. 18–45 (non 24–40).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: campi BUKRS, BLART, BUDAT → CompanyCode, AccountingDocumentType, PostingDate (09-followup).
2. EXEC SQL è vietato in ABAP Cloud: la riscrittura lo elimina; il livello di oggi (C, forse D) non pesa sull'obiettivo.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nel DDL (09-followup/fields-all.md) |
| BKPF-BUDAT | I_JournalEntry.PostingDate | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A_ABAP2UI5`** — On-stack livello A con interfaccia abap2UI5.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A con interfaccia abap2UI5 | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack livello A con RAP e Fiori elements | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A_ABAP2UI5`:
  - Livello (4): Cosa dice SAP: I_JournalEntry sono C1 RELEASED, letti sul sistema S4H il 2026-12-10; il framework Z2UI5_* non è rilasciato SAP: il livello A dell'app va provato con l'ATC
  - Impegno (5): Ipotesi: circa 50 righe lette da riscrivere più una nuova interfaccia
  - Rischio (4): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (3): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (2): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte); abap2UI5 è installato solo nei package locali $ABAP2UI5_*, non trasportabili: per la produzione serve Basis
  - Sostenibilità upgrade (3): Fatto: abap2UI5 non è un'API rilasciata SAP (licenza MIT secondo il README); ipotesi sul resto
  - Costo (5): Ipotesi: segue l'impegno
- `ON_STACK_LEVEL_A_RAP_FIORI`:
  - Livello (5): Cosa dice SAP: I_JournalEntry sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (3): Ipotesi: circa 50 righe lette da riscrivere più CDS, servizio e app Fiori elements
  - Rischio (3): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte). Ipotesi: Fiori elements richiede ui5repo/FLP, oggi disattivati da configurazione (probe del 2026-12-05)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (3): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 50 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** abap2UI5 passa avanti perché costa meno (impegno e costo migliori) per un report interno piccolo, in linea con la raccomandazione della decisione sull'interfaccia dei report; RAP e Fiori elements è migliore sul livello, sulla sostenibilità e sull'impatto per il business. La distanza tra le due è corta: con i pesi fissi del metodo la seconda può superare la prima. Il side-by-side è dietro su impegno, dipendenze e costo.
- **Cosa cambierebbe la classifica:** Se Basis non potesse installare abap2UI5 in un pacchetto trasportabile, o se l'ATC sul codice dell'app non lo desse a livello A, RAP e Fiori elements passerebbe avanti. Se una funzione standard SAP che copre il bisogno fosse provata con una fonte, il ritorno allo standard diventerebbe valutabile e il codice custom andrebbe al decommissioning. Se nascessero requisiti di utenti non SAP, più sistemi o cadenza indipendente, il side-by-side diventerebbe confrontabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–6 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI»: report di 50 righe: cursore EXEC SQL su BKPF (MANDT manuale) → SELECT su vista rilasciata; app abap2UI5; livello C provvisorio (l'ATC potrebbe dire D), significato del tipo documento ZP da confermare.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A con interfaccia abap2UI5 | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack livello A con RAP e Fiori elements | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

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
- **Interfaccia abap2UI5 / RAP e Fiori elements:** entrambe sono opzioni punteggiate qui sopra; non è una scelta scartata ma una decisione comune aperta sull'interfaccia dei report.
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna nuova.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.
- **D_UI_REPORTS** — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements (stato: OPEN). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione dell'analisi: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione. Chi decide: Architetto (A-02), Basis e responsabili di processo.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Livello dell'istruzione EXEC SQL secondo l'ATC: non eseguito. **Per verificarlo:** Una persona verifica l'ATC in transazione ATC.
- Tipo documento ZP: significato e se resta valido dopo la migrazione dei tipi di documento. **Per verificarlo:** Chiedere alla contabilità.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.
- **Dopo la revisione:** Livello C provvisorio: l'ATC potrebbe classificare EXEC SQL come D.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Tipo documento 'ZP' (customizing del cliente) da confermare dopo la migrazione dei tipi di documento: logica, non lacuna.

