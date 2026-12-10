# Unità MM_STOCK_QTY — Giacenza libera totale di uno stabilimento

| | |
|---|---|
| Unità | MM_STOCK_QTY |
| Oggetti | CLAS ZCL_NOVA_MM_STOCK, INTF ZIF_NOVA_MM_STOCK |
| Package | ZNOVA_MM |
| Livello oggi → raggiungibile | C → A |
| Dettaglio del livello | A con I_MaterialStock_2 / I_StockQuantityCurrentValue_2 (C1 RELEASED); LACUNA: il campo quantità non è visibile nei file estratti; I_ProductStorageLocationBasic NON ha quantità → to_confirm |
| Strada | ON_STACK_LEVEL_A; decisioni comuni: D_ABAP_CLOUD_TARGET |
| Prima opzione (firstOption) | ON_STACK_LEVEL_A |
| Stato nel registro | TO_ADAPT |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → dopo la revisione **A** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_MM.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Giacenza libera totale di uno stabilimento (somma LABST su MARD) letta con SQL nativo (commento: velocità, 2016).
- **Processo di business, uso e impatti:** Processo: gestione scorte di magazzino. La classe somma la giacenza libera di tutti i materiali di uno stabilimento e la restituisce a chi la chiama; il commento dice che nel 2016 si leggeva dal database con SQL nativo perché la versione in ABAP SQL era lenta su un vecchio sistema Oracle (ipotesi: oggi su HANA non vale più). Chi la usa e quando: non noto (nessun chiamante statico, nessun dato d'uso). Impatto: un cambio di fonte dati cambia i totali di giacenza letti da chi la chiama; nessun processo noto dipende da una scrittura.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Nome del campo quantità libera in I_MaterialStock_2 (SAPRead DDLS dei sorgenti, non il parser); Ragione prestazionale originale (Oracle) non più valida su HANA: ipotesi.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** classe 24 righe, interfaccia 7. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_mm/):**
  - CLAS ZCL_NOVA_MM_STOCK: zcl_nova_mm_stock.clas.abap (24 righe)
  - INTF ZIF_NOVA_MM_STOCK: zif_nova_mm_stock.intf.abap (7 righe)
- **Tabelle e oggetti SAP toccati:** MARD (EXEC SQL, righe 13-17)
- **Touchpoint (stato di rilascio):** EXEC SQL su MARD: C + istruzione critica; I_MaterialStock_2: C1 RELEASED.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** ZIF_NOVA_MM_STOCK ← ZCL_NOVA_MM_STOCK; nessun chiamante della classe. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
- **Superato:** «campo quantità non visibile»: il campo è MatlWrhsStkQtyInMatlBaseUnit.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP

- **[SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH. Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] MARD, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] I_MaterialStock_2 — C1 RELEASED; COMPOSITE, view entity su I_MaterialStock_Aggr (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Quantità MatlWrhsStkQtyInMatlBaseUnit; granulare per data di registrazione (da sommare, filtro InventoryStockType); nessun campo valore. Perché conta per l'unità: è il successore delle quantità di MARD.
- **[CR] I_StockQuantityCurrentValue_2 — C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: StockValueInDisplayCurrency (valore di stock). Perché conta per l'unità: possibile fonte del valore di magazzino al posto di MBEW-SALK3.
- **[CR] I_ProductStorageLocationBasic — C0 e C1 RELEASED; BASIC su P_ProductStorageLocationBasic (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Chiavi Product, Plant, StorageLocation; nessuna quantità di stock. Perché conta per l'unità: successore indicato dal sistema per MARD (non per le quantità).

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_InventoryStockType e dominio NSDM_LBBSA — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_INVENTORYSTOCKTYPE.*, DOMA-NSDM_LBBSA.txt
  - Estratto: C1 RELEASED; valori fissi '01' Unrestricted-Use Stock, '02' Stock in Quality Inspection, '07' Blocked Stock.
  - Perché conta per l'unità: Conferma i valori del tipo di stock per sostituire MARD-LABST (01) e MARD-INSME (02) su I_MaterialStock_2.
- **[SIMPLIFICATION_ITEM] MARD/MBEW (dati di stock e valorizzazione) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167795.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Pagina di supporto sul nuovo modello dei dati di stock; viste di compatibilità non verificate.
  - Perché conta per l'unità: I valori di stock vanno letti dalle viste rilasciate di stock, non dalle tabelle.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** nessun messaggio. Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** EXEC SQL su MARD; MARD non rilasciata.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Lettura di MARD con SQL nativo (istruzione critica): ABAP SQL su I_MaterialStock_2 con aggregazione; nessun quick fix SAP disponibile (nessuna proposta sugli avvisi provati).
- **EXEC SQL in sola lettura:** C provvisorio; in ABAP Cloud EXEC SQL è vietato (Critical Statements): se l'ATC lo classifica D l'unità passa a D (volumi da confermare con un ATC riuscito). Righe corrette: r. 14–19 (non 13–17).

## Ragionamento

- **Livello di partenza — evidenza:** EXEC SQL su MARD (r. 13–17) [**superato:** righe corrette r. 14–19 (non 13–17)]: MARD C1 NOT_TO_BE_RELEASED (successore I_PRODUCTSTORAGELOCATIONBASIC); avviso G2L per MARD nel controllo di sintassi non è per questa classe ma per MM_UTIL (vedi); SQL nativo: istruzione critica, livello non verificato. Provvisorio C.
- **Strada — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** Letto I_MaterialStock_2: la quantità è MatlWrhsStkQtyInMatlBaseUnit, la vista è granulare per data di registrazione (chiavi Material, Plant, StorageLocation, Batch, … MatlDocLatestPostgDate): va SOMMATA filtrando InventoryStockType (libero utilizzo). La lacuna «campo quantità» è chiusa; resta da confermare il valore di InventoryStockType per il libero utilizzo.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è A e la strada è ON_STACK_LEVEL_A. La strada on-stack a livello A presuppone un pacchetto ABAP Cloud approvato e la prova della versione linguistica (ipotesi, decisione comune ancora aperta).
- **Dopo la revisione:** livello C provvisorio per EXEC SQL in lettura (potrebbe risultare D con l'ATC); righe corrette r. 14–19 (non 13–17).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: I_InventoryStockType C1 RELEASED e dominio NSDM_LBBSA letto: '01' = libero utilizzo. Il campo quantità (MatlWrhsStkQtyInMatlBaseUnit) era già letto (09-followup).
2. Equivalenza con MARD-LABST: somma su tutte le date di registrazione (la vista è granulare per MatlDocLatestPostgDate) con InventoryStockType = '01' e InventorySpecialStockType vuoto (sola scorta propria, come MARD). Il filtro sulla scorta speciale è una scelta di disegno da provare nei test, non un campo mancante.
3. Il possibile D di oggi (EXEC SQL) sparisce con la riscrittura.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-WERKS | I_MaterialStock_2.Plant (chiave) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md (I_MATERIALSTOCK_2) |
| MARD-LABST | SUM(I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit) con InventoryStockType = '01' e InventorySpecialStockType = '' (scorta propria; filtro da provare nei test) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/DOMA-NSDM_LBBSA.txt |
| (unità di misura) | I_MaterialStock_2.MaterialBaseUnit (chiave: somma per unità di base) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ON_STACK_LEVEL_A** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze (ipotesi da confermare)
  - Rischio = 4 — ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze (ipotesi da confermare)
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
- **Impegno:** 3–6 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: EXEC SQL su MARD → I_MaterialStock_2 con somma e filtro InventoryStockType (valore da confermare); classe 24 + interfaccia 7 righe; livello oggi C provvisorio (l'ATC potrebbe dire D).
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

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

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna nuova.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- Nome del campo quantità libera in I_MaterialStock_2 (SAPRead DDLS dei sorgenti, non il parser).
- Ragione prestazionale originale (Oracle) non più valida su HANA: ipotesi.
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Livello C provvisorio: l'ATC potrebbe classificare EXEC SQL come D.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Scorte speciali: MARD-LABST è solo scorta propria; il filtro InventorySpecialStockType = '' va provato sui dati.

