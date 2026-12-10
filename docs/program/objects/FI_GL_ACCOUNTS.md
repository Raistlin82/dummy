# Unità FI_GL_ACCOUNTS — Conto di mastro: partite aperte e testo

- **Unità:** FI_GL_ACCOUNTS
- **Oggetti:** `CLAS ZCL_NOVA_FI_GL_ACCOUNTS`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** C → A (A con I_GLAccountInCompanyCode.IsOpenItemManaged e I_GLAccountText.GLAccountName) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: SKB1/SKAT → I_GLAccountInCompanyCode / I_GLAccountText (C1 RELEASED, indicati dal sistema come successori); mappa completa.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_GL_ACCOUNTS.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

La classe dice se un conto di mastro è gestito a partite aperte in una società (SKB1-XOPVW, metodo IS_OPEN_ITEM_MANAGED) e restituisce il testo del conto nella lingua di accesso (SKAT-TXT50, metodo GET_TEXT).

Chi la usa e quando: owner e utenti non noti, nessun chiamante statico, nessun dato d'uso. Ipotesi: servizio di utilità per report o controlli contabili.

Impatti: contenuti, nessuna scrittura; i successori rilasciati coprono tutti i campi letti.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** CLAS ZCL_NOVA_FI_GL_ACCOUNTS (33 righe): due metodi pubblici, ognuno con una SELECT SINGLE (SKB1 r. 19, SKAT r. 27).
- **Tabelle:** SKB1 (dati del conto per società), SKAT (testi dei conti).
- **Chiamate:** Nessuna.
- **Dimensione:** 34 righe. Cloni: nessuno (cloneOf = null). Touchpoint: SKB1: C; SKAT: C; I_GLAccountInCompanyCode, I_GLAccountText: C1 RELEASED.
- **Chiamanti e dipendenze (where-used):** Nessun chiamante statico. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/zcl_nova_fi_gl_accounts.clas.abap` (33 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[CR] SKB1**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED → I_GLAccountInCompanyCode
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] SKAT**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED → I_GLAccountText
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] Cloudification Repository: SKB1**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: SKB1: notToBeReleased, livello C; successore rilasciato I_GLAccountInCompanyCode (livello A, componente FI-GL-GL-N)
  - Perché conta per l'unità: Conferma che la tabella usata dall'unità non è rilasciata e indica il successore da usare.
- **[CR] Cloudification Repository: SKAT**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: SKAT: notToBeReleased, livello C; successore rilasciato I_GLAccountText (livello A, componente FI-GL-GL-N)
  - Perché conta per l'unità: Conferma che la tabella usata dall'unità non è rilasciata e indica il successore da usare.
- **[NOTE] Nota SAP 3752345 (richiede 3762392), quick fix del check «Usage of APIs»**
  - Fonte e data: citata nel blog ATC ba-p/14186130 del 26/08/2025, letta dal ricercatore il 2026-12-10; la nota su me.sap.com non è leggibile
  - Estratto: Il quick fix copre solo le SELECT dirette su tabelle standard con un CDS successore e tutti i campi mappabili.
  - Perché conta per l'unità: Spiega perché nessun quick fix è stato proposto: senza finding ATC non c'è un campione, e i quick fix provati sugli avvisi di sintassi non hanno dato proposte.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- Nessuna nuova fonte SAP per questa unità in questo passo: le fonti sopra restano valide e bastano alla risposta.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS, r. 19 e 27 | Lettura di SKB1 e SKAT: C1 NOT_TO_BE_RELEASED con successori indicati dal sistema (I_GLACCOUNTINCOMPANYCODE, I_GLACCOUNTTEXT); Cloudification Repository: notToBeReleased, livello C. | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: sostituire le SELECT con SELECT su I_GLAccountInCompanyCode (IsOpenItemManaged) e I_GLAccountText (GLAccountName, filtro su Language). Successori: I_GLAccountInCompanyCode e I_GLAccountText (C1 RELEASED). Candidato al quick fix SAP (SELECT diretta su tabella con CDS successore e campi mappabili), non proposto dal sistema. |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| SKB1-XOPVW | I_GLAccountInCompanyCode.IsOpenItemManaged | letto nel DDL (09-followup/fields-all.md) |
| SKAT-TXT50 | I_GLAccountText.GLAccountName | letto nel DDL (09-followup/fields-all.md) |
| SKAT-SPRAS | I_GLAccountText.Language | letto nel DDL (09-followup/fields-all.md) |
| SKAT-KTOPL | I_GLAccountText.ChartOfAccounts | letto nel DDL (09-followup/fields-all.md) |
| SKAT-SAKNR | I_GLAccountText.GLAccount | letto nel DDL (09-followup/fields-all.md) |


## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** SKB1 e SKAT: C1 NOT_TO_BE_RELEASED con successori I_GLACCOUNTINCOMPANYCODE e I_GLACCOUNTTEXT (04-api-state); Cloudification Repository: C. Nessun errore di sintassi.
2. **Livello oggi: C.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con I_GLAccountInCompanyCode.IsOpenItemManaged e I_GLAccountText.GLAccountName.
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: successori indicati dal sistema stesso (C1 NOT_TO_BE_RELEASED → I_GLACCOUNTINCOMPANYCODE, I_GLACCOUNTTEXT) e campi letti nel DDL (09-followup): IsOpenItemManaged, GLAccountName, Language, ChartOfAccounts, GLAccount.
2. Nessuna lacuna, nessuna scrittura, nessuna dipendenza da altre unità.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| SKB1-XOPVW | I_GLAccountInCompanyCode.IsOpenItemManaged | letto nel DDL (09-followup/fields-all.md) |
| SKAT-TXT50 | I_GLAccountText.GLAccountName | letto nel DDL (09-followup/fields-all.md) |
| SKAT-SPRAS | I_GLAccountText.Language | letto nel DDL (09-followup/fields-all.md) |
| SKAT-KTOPL | I_GLAccountText.ChartOfAccounts | letto nel DDL (09-followup/fields-all.md) |
| SKAT-SAKNR | I_GLAccountText.GLAccount | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A`** — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate | 5 | 4 | 4 | 4 | 3 | 5 | 4 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A`:
  - Livello (5): Cosa dice SAP: I_GLAccountInCompanyCode, I_GLAccountText sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (4): Ipotesi: circa 33 righe lette da riscrivere
  - Rischio (4): Ipotesi: nessun test né dato d'uso disponibili
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud di destinazione non approvato (decisione aperta)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (4): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 33 righe lette da rifare)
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

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 2–4 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: estremo basso: classe di 33 righe, 2 SELECT SINGLE su SKB1/SKAT → viste rilasciate dei conti (mappa nel dossier); nessun dubbio tecnico oltre ai limiti generali.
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
- Nessuna.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Solo D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Nessun dubbio tecnico ulteriore oltre ai limiti generali.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessun nuovo dubbio oltre a quelli sopra.

