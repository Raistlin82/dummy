# Unità MM_VALUATION — Quantità e valore a magazzino di un'area di valutazione

| | |
|---|---|
| Unità | MM_VALUATION |
| Oggetti | CLAS ZCL_NOVA_MM_VALUATION |
| Package | ZNOVA_MM |
| Livello oggi → raggiungibile | C → A |
| Dettaglio del livello | A con I_ProductValuationBasic o viste di stock valorizzato (I_StockQuantityCurrentValue_2: StockValueInDisplayCurrency) — LACUNA: campi quantità/valore non visibili nei file; comportamento di LBKUM/SALK3 dopo NSDM da verificare |
| Strada | ON_STACK_LEVEL_A; decisioni comuni: D_ABAP_CLOUD_TARGET |
| Prima opzione (firstOption) | ON_STACK_LEVEL_A |
| Stato nel registro | TO_ADAPT |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → dopo la revisione **A** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_MM.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Quantità e valore a magazzino dei materiali di un'area di valutazione, da MBEW (LBKUM, SALK3).
- **Processo di business, uso e impatti:** Processo: valorizzazione scorte (contabilità di magazzino). La classe legge da MBEW quantità (LBKUM) e valore (SALK3) dei materiali di un'area di valutazione. Chi la usa: non noto (nessun chiamante statico). Impatto: il valore del magazzino è un dato contabile: serve la parità con la fonte attuale prima di cambiare.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Campi quantità e valore di I_ProductValuationBasic; Note 2206980/2238690 non lette: validità di MBEW-LBKUM/SALK3.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 29 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_mm/):**
  - CLAS ZCL_NOVA_MM_VALUATION: zcl_nova_mm_valuation.clas.abap (29 righe)
- **Tabelle e oggetti SAP toccati:** MBEW (LBKUM, SALK3)
- **Touchpoint (stato di rilascio):** MBEW: C (NOT_RELEASED); I_ProductValuationBasic: RELEASED.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessun chiamante statico. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MBEW-MATNR | I_ProductValuationBasic.Product | letto nel DDL (09-followup/fields-all.md) |
| MBEW-BWKEY | I_ProductValuationBasic.ValuationArea | letto nel DDL (09-followup/fields-all.md) |
| MBEW-LBKUM | LACUNA reale: I_ProductValuationBasic non espone quantità valorizzata; quantità da I_MaterialStock_2 (somma) | LACUNA reale (DDL letto) |
| MBEW-SALK3 | LACUNA reale: nessun valore totale in I_ProductValuationBasic (ha StandardPrice, MovingAveragePrice); valore da I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency o quantità × prezzo | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** MBEW-LBKUM → LACUNA reale: I_ProductValuationBasic non espone quantità valorizzata; quantità da I_MaterialStock_2 (somma); MBEW-SALK3 → LACUNA reale: nessun valore totale in I_ProductValuationBasic (ha StandardPrice, MovingAveragePrice); valore da I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency o quantità × prezzo.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP

- **[SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH. Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] MBEW, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED, nessun successore (I_ProductValuationBasic candidato). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] I_MaterialStock_2 — C1 RELEASED; COMPOSITE, view entity su I_MaterialStock_Aggr (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Quantità MatlWrhsStkQtyInMatlBaseUnit; granulare per data di registrazione (da sommare, filtro InventoryStockType); nessun campo valore. Perché conta per l'unità: è il successore delle quantità di MARD.
- **[CR] I_StockQuantityCurrentValue_2 — C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: StockValueInDisplayCurrency (valore di stock). Perché conta per l'unità: possibile fonte del valore di magazzino al posto di MBEW-SALK3.
- **[CR] I_ProductValuationBasic — C0 e C1 RELEASED; BASIC (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: StandardPrice, MovingAveragePrice, InventoryValuationProcedure, ValuationClass; NON espone quantità né valore totale. Perché conta per l'unità: candidato per MBEW: lacuna reale su LBKUM/SALK3.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[SIMPLIFICATION_ITEM] MARD/MBEW (dati di stock e valorizzazione) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167795.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Pagina di supporto sul nuovo modello dei dati di stock; viste di compatibilità non verificate.
  - Perché conta per l'unità: I valori di stock vanno letti dalle viste rilasciate di stock, non dalle tabelle.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** G2L su MBEW (riga 23): «The table MBEW has a replacement object and hence should no longer be used». Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** MBEW non rilasciata; avviso G2L.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Lettura di MBEW (G2L riga 23): nessun successore indicato dal sistema; candidati I_ProductValuationBasic e I_StockQuantityCurrentValue_2 con lacuna di campo.

## Ragionamento

- **Livello di partenza — evidenza:** MBEW: C1 NOT_RELEASED sul sistema, nessun successore indicato; assente nel Cloudification Repository; avviso G2L (r. 23). Successore candidato: I_ProductValuationBasic (RELEASED).
- **Strada — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** Lacuna reale confermata: I_ProductValuationBasic ha StandardPrice, MovingAveragePrice, InventoryValuationProcedure ma NON quantità né valore totale (LBKUM/SALK3). Quantità: I_MaterialStock_2 (somma); valore: I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency (visto nel file precedente) o quantità × prezzo. Copertura funzionale (valore a costo medio/standard) da confermare: A resta to_confirm per questo.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è A e la strada è ON_STACK_LEVEL_A. La strada on-stack a livello A presuppone un pacchetto ABAP Cloud approvato e la prova della versione linguistica (ipotesi, decisione comune ancora aperta).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti: I_ProductValuationBasic (C1 RELEASED) ha prezzi (StandardPrice, MovingAveragePrice) ma non quantità né valore totale; I_StockQuantityCurrentValue_2 (C1 RELEASED) ha StockValueInDisplayCurrency (elenco elementi: campo calcolato con valuta di visualizzazione). Nessuna nuova lettura in questo passo.
2. I campi che mancano: un equivalente provato di SALK3 e di LBKUM. Il livello resta A perché le fonti candidate sono rilasciate; l'equivalenza è un punto da verificare sui dati.

**Punti da verificare (il livello resta A):**
- MBEW-SALK3: equivalenza di I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency (vista con parametro di valuta; DDL completo e parametri non letti) con il valore valorizzato della valutazione.
- MBEW-LBKUM: somma di I_MaterialStock_2 sui tipi di stock valorizzati; area di valutazione = stabilimento (BWKEY → Plant: ipotesi da verificare sul customizing).

**Impegno nell'evidenza:** Evidenza: lettura della DDLS I_StockQuantityCurrentValue_2 (parametri e calcolo) e confronto sui dati di sviluppo con MBEW per un campione di materiali. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MBEW-MATNR | I_ProductValuationBasic.Product | letto nel DDL (09-followup/fields-all.md) |
| MBEW-BWKEY | I_ProductValuationBasic.ValuationArea | letto nel DDL (09-followup/fields-all.md) |
| MBEW-LBKUM | LACUNA reale: I_ProductValuationBasic non espone quantità valorizzata; quantità da I_MaterialStock_2 (somma) | LACUNA reale (DDL letto) |
| MBEW-SALK3 | LACUNA reale: nessun valore totale in I_ProductValuationBasic (ha StandardPrice, MovingAveragePrice); valore da I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency o quantità × prezzo | LACUNA reale (DDL letto) |
| MBEW-SALK3 (revisione) | I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency (parametro valuta = valuta della società) — equivalenza da provare | docs/program/research/CR_DISCOVER/05-successors/I_STOCKQUANTITYCURRENTVALUE_2.elements.txt |
| MBEW-BWKEY (revisione) | I_ProductValuationBasic.ValuationArea; per le viste di stock: Plant (area di valutazione = stabilimento: ipotesi) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |

**Vuoti reali dopo la lettura:** MBEW-LBKUM; MBEW-SALK3.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ON_STACK_LEVEL_A** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (29 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 4 — ipotesi dell'analisi su dimensione (29 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (29 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (29 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (29 righe) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (29 righe) e dipendenze (ipotesi da confermare)
- **SIDE_BY_SIDE_BTP**
  - Livello Clean Core raggiunto = 4 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Impegno = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Rischio = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Impatto sul business = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Dipendenze e prerequisiti = 1 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Sostenibilità negli upgrade = 4 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Costo = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)

Strade non punteggiate:
- **ANY_TO_REMOVED (ritiro):** non candidato: nessun segnale di non uso significativo e nessun dato d'uso (SCMON/SUSG non attivi).
- **STANDARD_FIRST (back to standard):** nessuna funzione standard identificata con app, transazione o processo, release e fonte SAP: non punteggiato.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–8 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: MBEW (LBKUM, SALK3) → lacuna reale in I_ProductValuationBasic: quantità e valore da I_MaterialStock_2 / I_StockQuantityCurrentValue_2 (da verificare); moltiplicatore incertezza sul successore.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A su viste di stock e valorizzazione rilasciate | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A`: Livello (5): Cosa dice SAP: I_ProductValuationBasic, I_MaterialStock_2, I_StockQuantityCurrentValue_2 C1 RELEASED; Impegno (3): ipotesi; Rischio (3): ipotesi: equivalenza del valore non provata; Impatto business (4): ipotesi; Dipendenze (3): ipotesi; Sostenibilità upgrade (5): Cosa dice SAP: C1 RELEASED; Costo (3): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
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

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- LOWERED a B: nessuna classic API di lettura di MBEW e nessun motivo (fonti rilasciate esistono).


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Campi quantità e valore di I_ProductValuationBasic.
- Note 2206980/2238690 non lette: validità di MBEW-LBKUM/SALK3.
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Equivalenza SALK3 / LBKUM sui dati.

