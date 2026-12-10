# Unità OB_UNUSED_RFC — Modulo RFC di giacenza per il vecchio WMS

| | |
|---|---|
| Unità | OB_UNUSED_RFC |
| Oggetti | FUGR ZNOVA_OB_UNUSED_RFC |
| Package | ZNOVA_OBSOLETE |
| Livello oggi → raggiungibile | C → Removed |
| Dettaglio del livello | ritiro (candidato) con cautela: modulo RFC, chiamante esterno non visibile; se mantenuto: A con I_MaterialStock_2 (lacuna campo quantità) |
| Strada | ANY_TO_REMOVED (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA, D_RFC_CONSUMERS |
| Prima opzione (firstOption) | ANY_TO_REMOVED |
| Stato nel registro | nessuno (lo decide il percorso) |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto Ritirato (candidato) → dopo la revisione **Ritirato (candidato al decommissioning; se mantenuto: A (tipo di stock '01' confermato))** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_OBSOLETE.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Modulo funzione Z_NOVA_OB_GET_STOCK_OLD: giacenza libera (SUM LABST da MARD) per il vecchio WMS, via destinazione RFC ACME_WMS_OLD (citata nel commento come chiamante esterno).
- **Processo di business, uso e impatti:** Processo: integrazione con il vecchio sistema di magazzino. Il modulo Z_NOVA_OB_GET_STOCK_OLD restituisce la giacenza libera (somma LABST da MARD); il commento cita la destinazione RFC ACME_WMS_OLD come chiamante esterno. Chi lo chiama: non noto, un sistema esterno non è visibile al where-used. Impatto: un ritiro senza aver censito i consumatori potrebbe interrompere un'integrazione (decisione D_RFC_CONSUMERS).
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Esistenza e uso della destinazione RFC ACME_WMS_OLD (SM59, non letta); Dati d'uso SUSG.
- **Segnali di non uso (non prova):** Segnali di non uso: nessun chiamante statico (07-usages: FUNC-Z_NOVA_OB_GET_STOCK_OLD.json); il nome del gruppo («UNUSED_RFC») e il commento «old WMS» sono solo testo, non prova; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso. Cautela: un modulo RFC può essere chiamato da sistemi esterni che il where-used non vede (destinazione ACME_WMS_OLD).
- **Segnali di non uso — correzione dopo la revisione:** i segnali sono DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Resta un'ipotesi da verificare nel decommissioning, non un esito. Segnali specifici veri: solo il nome del gruppo e il commento «old WMS»: segnale debole; un modulo RFC può avere chiamanti esterni.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 19 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_obsolete/):**
  - FUGR ZNOVA_OB_UNUSED_RFC: znova_ob_unused_rfc.fugr.lznova_ob_unused_rfctop.abap (3 righe); znova_ob_unused_rfc.fugr.lznova_ob_unused_rfcuxx.abap (6 righe); z_nova_ob_get_stock_old.func.abap (19 righe)
- **Tabelle e oggetti SAP toccati:** MARD; destinazione RFC ACME_WMS_OLD (commento)
- **Touchpoint (stato di rilascio):** MARD: C; Interfaccia RFC verso ACME_WMS_OLD (livello di integrazione da classificare con sap-migration-dossier: non letto).
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessun chiamante statico; chiamante esterno possibile. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
- **Dopo la revisione:** Il modulo è RFC secondo il commento («old WMS interface (RFC destination ACME_WMS_OLD)»): attributo di richiamo remoto non verificato (TFDIR non leggibile); un modulo RFC può avere chiamanti esterni.

## Cosa dice SAP

- **[SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH. Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] MARD, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] I_MaterialStock_2 — C1 RELEASED; COMPOSITE, view entity su I_MaterialStock_Aggr (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Quantità MatlWrhsStkQtyInMatlBaseUnit; granulare per data di registrazione (da sommare, filtro InventoryStockType); nessun campo valore. Perché conta per l'unità: è il successore delle quantità di MARD.
- **[CR] I_ProductStorageLocationBasic — C0 e C1 RELEASED; BASIC su P_ProductStorageLocationBasic (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Chiavi Product, Plant, StorageLocation; nessuna quantità di stock. Perché conta per l'unità: successore indicato dal sistema per MARD (non per le quantità).
- **[GUIDE] SAP Custom Code Migration Guide for SAP S/4HANA 2025.000 (help.sap.com, PDF 2025-10-08) e learning.sap.com «Collecting Usage Data for Custom Code»** — fonte: letto il 2026-12-10 (solo snippet di ricerca: il PDF non è stato aperto). Estratto: Lo scope del custom code si basa su dati d'uso (SUSG, oppure Solution Manager 7.2 SP8+); SAP raccomanda di attivare SUSG in produzione; l'app Custom Code Migration può generare il trasporto di cancellazione. Perché conta per l'unità: senza dati d'uso non c'è prova di non uso: il ritiro si decide con lo scope, non dall'assenza di dati.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_InventoryStockType e dominio NSDM_LBBSA — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_INVENTORYSTOCKTYPE.*, DOMA-NSDM_LBBSA.txt
  - Estratto: C1 RELEASED; valori fissi '01' Unrestricted-Use Stock, '02' Stock in Quality Inspection, '07' Blocked Stock.
  - Perché conta per l'unità: Conferma i valori del tipo di stock per sostituire MARD-LABST (01) e MARD-INSME (02) su I_MaterialStock_2.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** G2L su MARD (Z_NOVA_OB_GET_STOCK_OLD, riga 15). Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** MARD non rilasciata; RFC con chiamante esterno ignoto.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Lettura di MARD (G2L riga 15): I_MaterialStock_2 / I_ProductStorageLocationBasic; interfaccia RFC verso sistema esterno da classificare.

## Ragionamento

- **Livello di partenza — evidenza:** MARD: C1 NOT_TO_BE_RELEASED, successore I_ProductStorageLocationBasic; G2L r. 15. Usa il tipo custom ZNOVA_MATNR18.
- **Strada — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Segnali di non uso:** Segnali di non uso: nessun chiamante statico (07-usages: FUNC-Z_NOVA_OB_GET_STOCK_OLD.json); il nome del gruppo («UNUSED_RFC») e il commento «old WMS» sono solo testo, non prova; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso. Cautela: un modulo RFC può essere chiamato da sistemi esterni che il where-used non vede (destinazione ACME_WMS_OLD).
- **Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** Letto I_MaterialStock_2: quantità MatlWrhsStkQtyInMatlBaseUnit (da sommare). Se mantenuto, la lacuna di campo è chiusa.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è Removed e la strada è ANY_TO_REMOVED. Il ritiro è un candidato alla verifica nel programma di decommissioning: i segnali di non uso non sono una prova e nessun dato d'uso (SCMON/SUSG) è disponibile.
- **Dopo la revisione:** candidato al ritiro con segnali deboli esplicitati; l'elenco dei candidati è un'ipotesi da verificare nel decommissioning.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto Ritirato (candidato) → livello dopo la revisione Ritirato (candidato al decommissioning; se mantenuto: A (tipo di stock '01' confermato)).**

1. La risposta riguarda il ritiro: il candidato resta un segnale di non uso (nessun dato SCMON/SUSG), da verificare nel programma di decommissioning con quarantena e ripristino (D_USAGE_DATA); non è un ritiro provato.
2. Interfaccia esposta (asse di integrazione, nota 3690029): il ritiro richiede prima il censimento del consumatore esterno (D_RFC_CONSUMERS).
3. Novità per l'alternativa «se mantenuto»: valore '01' (libero utilizzo) confermato nel dominio NSDM_LBBSA.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
| MARD-LABST (revisione) | SUM(I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit) con InventoryStockType = '01' (valore confermato) e InventorySpecialStockType = '' | docs/program/research/CC_POTENTIAL_REVIEW/DOMA-NSDM_LBBSA.txt |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ANY_TO_REMOVED** — Ritiro (senza punteggio) | — | — | — | — | — | — | — |
| 2 | **ON_STACK_LEVEL_A** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 4 | 3 | 4 | 3 | 5 | 4 |
| 3 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 4 — ipotesi dell'analisi su dimensione (19 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 3 — ipotesi dell'analisi su dimensione (19 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (19 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (19 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (19 righe) e dipendenze (ipotesi da confermare)
  - Costo = 4 — ipotesi dell'analisi su dimensione (19 righe) e dipendenze (ipotesi da confermare)
- **SIDE_BY_SIDE_BTP**
  - Livello Clean Core raggiunto = 4 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Impegno = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Rischio = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Impatto sul business = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Dipendenze e prerequisiti = 1 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Sostenibilità negli upgrade = 4 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Costo = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)

Strade non punteggiate:
- **ANY_TO_REMOVED (ritiro):** senza punteggio, candidato alla verifica nel programma di decommissioning (verifica d'uso, quarantena, ripristino). Segnali di non uso: vedi «Analisi funzionale». Nessun dato d'uso lo prova.
- **STANDARD_FIRST (back to standard):** nessuna funzione standard identificata con app, transazione o processo, release e fonte SAP: non punteggiato.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ANY_TO_REMOVED — livello C → ritiro (Removed), percorso `ANY_TO_REMOVED`.
- **Impegno:** 1–3 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K7 · Candidati al ritiro (decommissioning).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Retirement (0,5–5)»: modulo RFC di 19 righe per il vecchio WMS: oltre alla conferma d'uso serve la verifica della destinazione ACME_WMS_OLD (SM59) e del consumatore esterno (D_RFC_CONSUMERS); segnale di non uso debole (solo nome e commento).
- **Se il ritiro non fosse confermato** (livello se mantenuta: A): impegno indicativo 4–10 giorni persona, non nel totale del programma.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_USAGE_DATA, D_RFC_CONSUMERS); il cambio dei consumatori esterni dell'RFC (fuori perimetro).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ANY_TO_REMOVED` — Ritiro (senza punteggio) | non punteggiato | | | | | | |
| 2 | `ON_STACK_LEVEL_A` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 4 | 3 | 4 | 3 | 5 | 4 |
| 3 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato. Resta la prima strada (candidato al decommissioning); la riscrittura è l'alternativa se il ritiro non è confermato.


## Alternative scartate (e perché)

- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **Riscrittura on-stack:** non scartata: resta il piano di riserva, subordinato all'esito della verifica d'uso.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Riscrittura (se mantenuto) con servizio rilasciato al posto della RFC.


## Decisione comune

- **D_USAGE_DATA — Dati d'uso per confermare i candidati al ritiro** (stato OPEN; decide: Basis (raccolta) e responsabili di processo (conferma uso)). Domanda: Senza SCMON/SUSG nessun candidato al ritiro è provato. Si attivano la raccolta d'uso in produzione e il confronto prima del decommissioning? Raccomandazione: ACTIVATE_SUSG, poi decommissioning con quarantena; mai ritiro sulla sola assenza di dati.
- **D_RFC_CONSUMERS — Consumatori esterni delle RFC** (stato OPEN; decide: Owner dei sistemi consumatori con l'architetto). Domanda: Chi chiama Z_NOVA_SD_GET_ORDER_PRICE (middleware e-shop) e Z_NOVA_OB_GET_STOCK_OLD (destinazione ACME_WMS_OLD)? Un servizio rilasciato richiede che il consumatore cambi: è fuori dal perimetro. Raccomandazione: INVENTORY_CONSUMERS prima di qualsiasi riscrittura; la RFC del WMS vecchio va al decommissioning se nessuno la usa.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_USAGE_DATA, D_RFC_CONSUMERS.
- Candidato al ritiro: va al programma di decommissioning (D_USAGE_DATA), non a una wave di riscrittura.


## Dubbi

- Esistenza e uso della destinazione RFC ACME_WMS_OLD (SM59, non letta).
- Dati d'uso SUSG.
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Attributo «remote-enabled»: dichiarato solo dal commento, non verificato (TFDIR non leggibile).
- **Dopo la revisione:** Segnali di non uso deboli e non discriminanti (vedi la correzione dopo la revisione): il candidato al ritiro è un'ipotesi da verificare.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Destinazione RFC ACME_WMS_OLD e attributo remote-enabled non letti.

