# Unità FI_OPEN_ITEMS — Partite aperte dei conti di compensazione

- **Unità:** FI_OPEN_ITEMS
- **Oggetti:** `PROG ZNOVA_FI_OPEN_ITEMS`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** Unknown → A (A con I_OperationalAcctgDocItem (o I_GLAccountLineItem, C1 RELEASED secondo il Cloudification Repository)) — livello di partenza provvisorio (ATC non processato) — **Dopo la revisione:** Unknown con peggiore noto provvisorio C (regola unica per i 4 Unknown).
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: BSIS → I_OperationalAcctgDocItem (C1 RELEASED), mappa completa; alternativa I_GLAccountLineItem (C0/C1 RELEASED) letta; l'Unknown di oggi sparisce con la riscrittura.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_OPEN_ITEMS.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Report del 2009 (passo 14 della checklist di chiusura): dati società e conto di mastro, elenca le partite aperte del conto (BSIS: documento, esercizio, posizione, data, segno dare/avere, importo) e calcola il saldo (dare più, avere meno).

Chi lo usa e quando: contabilità, nella chiusura (commento nel sorgente); frequenza non nota; nessuna transazione né SUBMIT, nessun dato d'uso.

Impatti: sola lettura; per la chiusura il risultato deve restare identico dopo la migrazione (saldo e segni).

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** PROG ZNOVA_FI_OPEN_ITEMS (28 righe): PARAMETERS P_BUKRS, P_HKONT; SELECT su BSIS (r. 14–18); saldo con REDUCE (r. 20–22); output WRITE e ULINE (r. 24–29).
- **Tabelle:** BSIS (partite aperte dei conti di mastro).
- **Chiamate:** Nessuna.
- **Dimensione:** 29 righe. Cloni: nessuno (cloneOf = null). Touchpoint: BSIS: Unknown; I_OperationalAcctgDocItem: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** Nessuna transazione/SUBMIT. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/znova_fi_open_items.prog.abap` (28 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate**
  - Fonte e data: https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10.
  - Estratto: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema)
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] BSEG**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED → I_OperationalAcctgDocItem
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BSID**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: nessun contratto API (lista vuota)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BSIS**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: nessun contratto API (lista vuota)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
  - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.
  - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
  - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] Cloudification Repository: BSIS**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: BSIS: nessun record nel dataset di release (stato non determinabile da questa fonte); candidato rilasciato: I_GLAccountLineItem (released, livello A (BSIS/BSAS), componente FI-FIO-GL-IS)
  - Perché conta per l'unità: Il Cloudification Repository non dà un livello per la tabella: il livello resta Unknown, provvisoriamente C.
- **[NOTE] Nota SAP 3752345 (richiede 3762392), quick fix del check «Usage of APIs»**
  - Fonte e data: citata nel blog ATC ba-p/14186130 del 26/08/2025, letta dal ricercatore il 2026-12-10; la nota su me.sap.com non è leggibile
  - Estratto: Il quick fix copre solo le SELECT dirette su tabelle standard con un CDS successore e tutti i campi mappabili.
  - Perché conta per l'unità: Spiega perché nessun quick fix è stato proposto: senza finding ATC non c'è un campione, e i quick fix provati sugli avvisi di sintassi non hanno dato proposte.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.
- **[CR] BSIS — nessuna evidenza di stato di rilascio** — fonte: sistema S4H (nessun contratto API) e Cloudification Repository (nessun record), letto il 2026-12-10. L'avviso SELECT(533) non è uno stato di rilascio. Perché conta: livello Unknown, peggiore noto provvisorio C.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_GLAccountLineItem — letto sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_GLACCOUNTLINEITEM.*
  - Estratto: C0 RELEASED, C1 RELEASED (cloud); chiave SourceLedger, CompanyCode, FiscalYear, AccountingDocument, LedgerGLLineItem, Ledger (una riga per ledger: filtrare il ledger); GLAccount, PostingDate, DebitCreditCode, AmountInCompanyCodeCurrency, IsOpenItemManaged, ClearingDate, ClearingJournalEntry, FinancialAccountType.
  - Perché conta per l'unità: Alternativa rilasciata per le partite del conto di mastro.
- **[GUIDE] Community SAP (fonte secondaria, NON ufficiale): https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: BSID/BSAD/BSIK/BSAK/BSIS: nuovo modello dati FI; ID del SI non ottenuto.
  - Perché conta per l'unità: Conferma secondaria che le tabelle indice FI vanno sostituite dalle viste rilasciate.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità, ma segnala gli avvisi riportati sotto. Quick fix: nessuna proposta (provato sul rilievo di sintassi di questa unità, nessuna proposta; nessun finding ATC).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| PROG ZNOVA_FI_OPEN_ITEMS, r. 15 | Lettura di BSIS: nessun contratto API sul sistema, assente nel Cloudification Repository (stato di rilascio mancante); avviso di sintassi SELECT (533) «Use the associated entity BSIS_VIEW». Quick fix provato: nessuna proposta. Interfaccia classica (PARAMETERS, WRITE). | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: SELECT su I_OperationalAcctgDocItem (GLAccount, PostingDate, DebitCreditCode, AmountInCompanyCodeCurrency) con ClearingDate vuota, oppure su I_GLAccountLineItem. Successori: I_OperationalAcctgDocItem (C1 RELEASED sul sistema); I_GLAccountLineItem (released A secondo il Cloudification Repository). |

### Mappa campo per campo (tabella → successore)

Nota: nel file di stima alcune righe avevano il prefisso BSID/BSEG; il codice legge solo BSIS e le righe sono qui corrette al nome della tabella letta (stesso successore).

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSIS-HKONT | I_OperationalAcctgDocItem.GLAccount (o I_GLAccountLineItem) | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BUDAT | I_OperationalAcctgDocItem.PostingDate | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSIS-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSIS-SHKZG | I_OperationalAcctgDocItem.DebitCreditCode | letto nel DDL (09-followup/fields-all.md) |
| BSIS-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
- **Livello di partenza:** Unknown con peggiore noto provvisorio C; SELECT(533) non è uno stato di rilascio.


## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** BSIS: nessun contratto API sul sistema e assente nel Cloudification Repository → stato di rilascio mancante. Avviso di sintassi SELECT(533) «Use the associated entity BSIS_VIEW» (r. 15). Provvisorio: C. ATC non processato.
2. **Livello oggi: Unknown.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con I_OperationalAcctgDocItem (o I_GLAccountLineItem, C1 RELEASED secondo il Cloudification Repository). Aggiornamento dopo le letture di follow-up: I_OperationalAcctgDocItem ha GLAccount, PostingDate, DebitCreditCode, ClearingDate (letti). Livello di partenza invariato (BSIS senza contratti: Unknown).
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione (regola unica per i 4 Unknown: FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, MM_MASS_CHANGE):** «Unknown (peggiore noto provvisorio C)». BSxx senza contratto API sul sistema e senza record nel Cloudification Repository = nessuna evidenza di stato di rilascio; l'avviso di sintassi SELECT(533) «Use the associated entity X_VIEW» non è uno stato di rilascio. Diverso da MKPF/MSEG/MARD/MBEW (avviso G2L): lì il sistema dà uno stato esplicito → C.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: I_GLAccountLineItem è C0/C1 RELEASED e ha GLAccount, PostingDate, DebitCreditCode, AmountInCompanyCodeCurrency, IsOpenItemManaged, ClearingDate; ha una riga per ledger (chiave Ledger): se usata va filtrato il ledger principale.
2. Scelta: resta I_OperationalAcctgDocItem (una riga per posizione, nessun filtro di ledger) con FinancialAccountType = 'S', GLAccount, CompanyCode e ClearingDate vuota per le partite aperte; I_GLAccountLineItem è l'alternativa.
3. Il livello di oggi Unknown (BSIS senza contratto) non pesa sull'obiettivo.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSIS-HKONT | I_OperationalAcctgDocItem.GLAccount (o I_GLAccountLineItem) | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BUDAT | I_OperationalAcctgDocItem.PostingDate | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSIS-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSIS-SHKZG | I_OperationalAcctgDocItem.DebitCreditCode | letto nel DDL (09-followup/fields-all.md) |
| BSIS-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
| (alternativa) BSIS-* | I_GLAccountLineItem con Ledger = ledger principale (es. 0L, valore da confermare), ClearingDate vuota | docs/program/research/CC_POTENTIAL_REVIEW/I_GLACCOUNTLINEITEM.ddls.txt |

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
  - Livello (4): Cosa dice SAP: I_OperationalAcctgDocItem, I_GLAccountLineItem sono C1 RELEASED, letti sul sistema S4H il 2026-12-10; il framework Z2UI5_* non è rilasciato SAP: il livello A dell'app va provato con l'ATC
  - Impegno (5): Ipotesi: circa 28 righe lette da riscrivere più una nuova interfaccia
  - Rischio (4): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (3): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (2): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte); abap2UI5 è installato solo nei package locali $ABAP2UI5_*, non trasportabili: per la produzione serve Basis
  - Sostenibilità upgrade (3): Fatto: abap2UI5 non è un'API rilasciata SAP (licenza MIT secondo il README); ipotesi sul resto
  - Costo (5): Ipotesi: segue l'impegno
- `ON_STACK_LEVEL_A_RAP_FIORI`:
  - Livello (5): Cosa dice SAP: I_OperationalAcctgDocItem, I_GLAccountLineItem sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (3): Ipotesi: circa 28 righe lette da riscrivere più CDS, servizio e app Fiori elements
  - Rischio (3): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte). Ipotesi: Fiori elements richiede ui5repo/FLP, oggi disattivati da configurazione (probe del 2026-12-05)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (3): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 28 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata con una fonte; ipotesi: FBL3N (partite del conto di mastro) o app Fiori equivalente — fonte non letta: ipotesi.
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** abap2UI5 passa avanti perché costa meno (impegno e costo migliori) per un report interno piccolo, in linea con la raccomandazione della decisione sull'interfaccia dei report; RAP e Fiori elements è migliore sul livello, sulla sostenibilità e sull'impatto per il business. La distanza tra le due è corta: con i pesi fissi del metodo la seconda può superare la prima. Il side-by-side è dietro su impegno, dipendenze e costo.
- **Cosa cambierebbe la classifica:** Se Basis non potesse installare abap2UI5 in un pacchetto trasportabile, o se l'ATC sul codice dell'app non lo desse a livello A, RAP e Fiori elements passerebbe avanti. Se una funzione standard SAP che copre il bisogno fosse provata con una fonte, il ritorno allo standard diventerebbe valutabile e il codice custom andrebbe al decommissioning. Se nascessero requisiti di utenti non SAP, più sistemi o cadenza indipendente, il side-by-side diventerebbe confrontabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello Unknown → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–6 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI»: report di 28 righe; livello oggi Unknown (BSIS senza contratto): partite aperte del conto di mastro da vista rilasciata + saldo; app abap2UI5 al posto di WRITE.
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
- **STANDARD_FIRST (back to standard):** FBL3N (partite del conto di mastro) o app Fiori equivalente — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **Interfaccia abap2UI5 / RAP e Fiori elements:** entrambe sono opzioni punteggiate qui sopra; non è una scelta scartata ma una decisione comune aperta sull'interfaccia dei report.
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- STANDARD_FIRST (FBL3N / app): non punteggiato, nessuna fonte.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.
- **D_UI_REPORTS** — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements (stato: OPEN). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione dell'analisi: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione. Chi decide: Architetto (A-02), Basis e responsabili di processo.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Stato di BSIS_VIEW come DDLS (HTTP 400) e livello di BSIS: non determinabile. **Per verificarlo:** Far leggere lo stato di rilascio da una persona in ADT.
- Parità con FBL3N o un'app Fiori standard per le partite del conto di mastro: ipotesi, nessuna fonte letta. **Per verificarlo:** Chiedere alla contabilità e leggere la documentazione dell'app standard.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** I_OperationalAcctgDocItem ha GLAccount, PostingDate, DebitCreditCode, ClearingDate (letti). Livello di partenza invariato (BSIS senza contratti: Unknown).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessun nuovo dubbio oltre a quelli sopra.

