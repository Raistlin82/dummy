# Unità FI_CUSTOMER_ITEMS — Partite aperte e compensate dei clienti

- **Unità:** FI_CUSTOMER_ITEMS
- **Oggetti:** `CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS`, `INTF ZIF_NOVA_FI_ITEMS`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** Unknown → A (A con I_OperationalAcctgDocItem (ClearingDate, Customer, AmountInCompanyCodeCurrency)) — livello di partenza provvisorio (ATC non processato) — **Dopo la revisione:** Unknown con peggiore noto provvisorio C (regola unica per i 4 Unknown).
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: I_OperationalAcctgDocItem (C1 RELEASED) copre tutti i campi di BSID/BSAD; il livello di oggi Unknown dipende da BSID/BSAD, che la riscrittura elimina.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_CUSTOMER_ITEMS.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

La classe implementa l'interfaccia ZIF_NOVA_FI_ITEMS e restituisce le partite di un cliente in una società: le partite aperte (da BSID) e quelle compensate negli ultimi due anni (da BSAD), con un indicatore «aperta».

Chi la usa e quando: owner e utenti non noti; nessun chiamante della classe (l'interfaccia ha come unica implementazione la classe). Ipotesi: contabilità clienti / recupero crediti.

Impatti: la lettura delle partite compensate usa l'anno solare (SY-DATUM meno uno) come filtro sull'esercizio (r. 18): equivale all'esercizio solo se l'esercizio coincide con l'anno solare — da verificare con il responsabile contabilità.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS (26 righe): metodo ZIF_NOVA_FI_ITEMS~GET_ITEMS con due SELECT (BSID r. 11–15, BSAD r. 19–24).
- **Struttura:** INTF ZIF_NOVA_FI_ITEMS (15 righe): tipo TY_ITEM (BELNR, GJAHR, BUZEI, DMBTR, OPEN) e metodo GET_ITEMS (IV_BUKRS, IV_ACCOUNT → TY_ITEMS).
- **Tabelle:** BSID (partite aperte clienti), BSAD (partite compensate clienti).
- **Chiamate:** Nessuna.
- **Dimensione:** classe 27 righe, interfaccia 16. Cloni: nessuno (cloneOf = null). Touchpoint: BSID, BSAD: nessun contratto (Unknown); I_OperationalAcctgDocItem: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** L'interfaccia ZIF_NOVA_FI_ITEMS ha come unica implementazione la classe; nessun chiamante della classe (07-usages). Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/zcl_nova_fi_customer_items.clas.abap` (26 righe); `znova_fi/zif_nova_fi_items.intf.abap` (15 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate**
  - Fonte e data: https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10.
  - Estratto: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema)
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] BSID**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: nessun contratto API (lista vuota)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BSAD**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: nessun contratto API (lista vuota)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] Cloudification Repository: BSID, BSAD**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: BSID, BSAD: nessun record nel dataset di release (stato non determinabile da questa fonte); candidato rilasciato: I_OperationalAcctgDocItem (released, livello A, componente FI-FIO-GL-IS)
  - Perché conta per l'unità: Il Cloudification Repository non dà un livello per la tabella: il livello resta Unknown, provvisoriamente C.
- **[CR] I_OPERATIONALACCTGDOCITEM, campi di compensazione (DDL letto nel follow-up)**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: ClearingAccountingDocument e ClearingDocFiscalYear sono presenti ma DEPRECATI; successori ClearingJournalEntry e ClearingJournalEntryFiscalYear. Presenti ClearingDate (← AUGDT), Customer (← KUNNR), IsOpenItemManaged.
  - Perché conta per l'unità: Orienta la mappatura dei campi di compensazione.
- **[NOTE] Nota SAP 3752345 (richiede 3762392), quick fix del check «Usage of APIs»**
  - Fonte e data: citata nel blog ATC ba-p/14186130 del 26/08/2025, letta dal ricercatore il 2026-12-10; la nota su me.sap.com non è leggibile
  - Estratto: Il quick fix copre solo le SELECT dirette su tabelle standard con un CDS successore e tutti i campi mappabili.
  - Perché conta per l'unità: Spiega perché nessun quick fix è stato proposto: senza finding ATC non c'è un campione, e i quick fix provati sugli avvisi di sintassi non hanno dato proposte.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.
- **[CR] BSID/BSAD — nessuna evidenza di stato di rilascio** — fonte: sistema S4H (nessun contratto API) e Cloudification Repository (nessun record), letto il 2026-12-10. L'avviso SELECT(533) non è uno stato di rilascio. Perché conta: livello Unknown, peggiore noto provvisorio C.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[GUIDE] Community SAP (fonte secondaria, NON ufficiale): https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: BSID/BSAD/BSIK/BSAK/BSIS: nuovo modello dati FI; ID del SI non ottenuto.
  - Perché conta per l'unità: Conferma secondaria che le tabelle indice FI vanno sostituite dalle viste rilasciate.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità, ma segnala gli avvisi riportati sotto. Quick fix: nessuna proposta (provato sul rilievo di sintassi di questa unità, nessuna proposta; nessun finding ATC).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS, r. 12 e 20 | Controllo di sintassi, avviso SELECT (533): «Use the associated entity BSID_VIEW» / «BSAD_VIEW». BSID e BSAD senza contratto API sul sistema e assenti nel Cloudification Repository: stato di rilascio mancante. Quick fix provato su r. 12: nessuna proposta. | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: SELECT su I_OperationalAcctgDocItem con filtro Customer e ClearingDate vuota (aperte) o valorizzata (compensate). Successore: I_OperationalAcctgDocItem (C1 RELEASED). Per la compensazione usare ClearingJournalEntry/ClearingJournalEntryFiscalYear (i campi ClearingAccountingDocument/ClearingDocFiscalYear sono deprecati). |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-KUNNR | I_OperationalAcctgDocItem.Customer | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSID-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
| BSID-* | I_OperationalAcctgDocItem con ClearingDate vuota (partite aperte); compensazione: ClearingJournalEntry (ClearingAccountingDocument è DEPRECATO) | letto nel DDL (09-followup/fields-all.md) |
| BSAD-* | I_OperationalAcctgDocItem con ClearingDate valorizzata; usare ClearingJournalEntry e ClearingJournalEntryFiscalYear (i campi ClearingAccountingDocument/ClearingDocFiscalYear sono deprecati) | letto nel DDL (09-followup/fields-all.md) |
- **Livello di partenza:** Unknown con peggiore noto provvisorio C; SELECT(533) non è uno stato di rilascio.


## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** BSID e BSAD: nessun contratto API sul sistema (lista vuota) e assenti nel Cloudification Repository → stato di rilascio mancante, non è un D. Il controllo di sintassi indica «Use the associated entity BSID_VIEW / BSAD_VIEW» (SELECT 533, r. 12 e 20). Livello peggiore noto provvisorio: C. ATC non processato.
2. **Livello oggi: Unknown.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con I_OperationalAcctgDocItem (ClearingDate, Customer, AmountInCompanyCodeCurrency). Aggiornamento dopo le letture di follow-up: Partite compensate: usare ClearingJournalEntry/ClearingJournalEntryFiscalYear; ClearingAccountingDocument e ClearingDocFiscalYear sono DEPRECATI nella vista. Il livello di partenza resta Unknown (BSID/BSAD senza contratti API).
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione (regola unica per i 4 Unknown: FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, MM_MASS_CHANGE):** «Unknown (peggiore noto provvisorio C)». BSxx senza contratto API sul sistema e senza record nel Cloudification Repository = nessuna evidenza di stato di rilascio; l'avviso di sintassi SELECT(533) «Use the associated entity X_VIEW» non è uno stato di rilascio. Diverso da MKPF/MSEG/MARD/MBEW (avviso G2L): lì il sistema dà uno stato esplicito → C.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: mappa completa (09-followup): CompanyCode, Customer, AccountingDocument, FiscalYear, AccountingDocumentItem, AmountInCompanyCodeCurrency; aperte = ClearingDate vuota, compensate = ClearingDate valorizzata con ClearingJournalEntry (i campi ClearingAccountingDocument sono deprecati).
2. Il livello di oggi Unknown (BSID/BSAD senza contratto) non pesa sull'obiettivo: i due tocchi spariscono con la riscrittura; i tocchi di arrivo sono tutti C1 RELEASED.
3. Nessuna dipendenza da altre unità (interfaccia ZIF_NOVA_FI_ITEMS propria).

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-KUNNR | I_OperationalAcctgDocItem.Customer | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSID-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
| BSID-* | I_OperationalAcctgDocItem con ClearingDate vuota (partite aperte); compensazione: ClearingJournalEntry (ClearingAccountingDocument è DEPRECATO) | letto nel DDL (09-followup/fields-all.md) |
| BSAD-* | I_OperationalAcctgDocItem con ClearingDate valorizzata; usare ClearingJournalEntry e ClearingJournalEntryFiscalYear (i campi ClearingAccountingDocument/ClearingDocFiscalYear sono deprecati) | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A`** — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate | 5 | 4 | 4 | 4 | 3 | 5 | 4 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A`:
  - Livello (5): Cosa dice SAP: I_OperationalAcctgDocItem sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (4): Ipotesi: circa 41 righe lette da riscrivere
  - Rischio (4): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud di destinazione non approvato (decisione aperta)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (4): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 41 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** L'on-stack batte il side-by-side perché i dati sono in S/4HANA e serve consistenza locale: il side-by-side costa di più in impegno, dipendenze e costo e non c'è nessun requisito che lo giustifichi.
- **Cosa cambierebbe la classifica:** Se nascessero requisiti di utenti non SAP, più sistemi o cadenza di rilascio indipendente (oggi nessuna evidenza), il side-by-side diventerebbe confrontabile. Se la decisione sul pacchetto ABAP Cloud non creasse un pacchetto dedicato, l'on-stack a livello A non sarebbe dimostrabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello Unknown → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–6 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: livello oggi Unknown (BSID/BSAD senza contratto API); 2 SELECT → vista rilasciata delle partite (I_OperationalAcctgDocItem): semantica aperte/compensate e filtro sull'esercizio da verificare; classe 26 + interfaccia 15 righe.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate | 5 | 4 | 4 | 4 | 3 | 5 | 4 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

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
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna nuova alternativa.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Solo D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Livello di BSID/BSAD: nessun contratto API; BSID_VIEW/BSAD_VIEW come DDLS rispondono HTTP 400 alla lettura dello stato di rilascio, come TABL nessun contratto. **Per verificarlo:** Far leggere lo stato di rilascio da una persona in ADT (API State) o riprovare l'ATC dopo aver chiarito perché processa 0 oggetti.
- Comportamento di una SELECT su BSID/BSAD in S/4HANA 2025 (viste di compatibilità su ACDOCA): non verificato; ID e testo del Simplification Item non letti. **Per verificarlo:** Leggere la Simplification List 2025 e le note 2332030 (citata) e correlate su me.sap.com.
- Filtro sull'esercizio come anno solare (r. 18). **Per verificarlo:** Chiedere al responsabile contabilità la variante di esercizio fiscale usata.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** Partite compensate: usare ClearingJournalEntry/ClearingJournalEntryFiscalYear; ClearingAccountingDocument e ClearingDocFiscalYear sono DEPRECATI nella vista. Il livello di partenza resta Unknown (BSID/BSAD senza contratti API).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Filtro sull'esercizio come anno solare (r. 18): logica da preservare nei test di regressione (non è una lacuna di campo).

