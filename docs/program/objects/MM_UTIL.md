# Unità MM_UTIL — Moduli di utilità: giacenza per stabilimento e conversione numero materiale

| | |
|---|---|
| Unità | MM_UTIL |
| Oggetti | FUGR ZNOVA_MM_UTIL |
| Package | ZNOVA_MM |
| Livello oggi → raggiungibile | C → A |
| Dettaglio del livello | A: stock da I_MaterialStock_2 (lacuna campo quantità), esistenza materiale da I_Product; conversione materiale: sostituto da definire per ABAP Cloud (nessun successore indicato) |
| Strada | ON_STACK_LEVEL_A; decisioni comuni: D_ABAP_CLOUD_TARGET, D_MATNR_LENGTH |
| Prima opzione (firstOption) | ON_STACK_LEVEL_A |
| Stato nel registro | TO_ADAPT |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → dopo la revisione **A** |
| Revisione A-02 (secondo giro, 2026-12-10) | risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: Stock coperto (I_MaterialStock_2 '01'/'02'). Conversione del numero materiale: nessun successore A (nessuna classe/funzione di conversione rilasciata; BADI_MATN1 è un punto di estensione, non un'API di conversione); ripiego B: CONVERSION_EXIT_MATN1_INPUT è classicAPI B nel repository, in «conflitto» con il sistema (C1 NOT_RELEASED). Primaria A con template ALPHA = IN se il formato lo permette, altrimenti A consumer + B wrapper. |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_MM.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Due moduli funzione: Z_NOVA_MM_PLANT_STOCK (stock libero e in controllo qualità di materiale+stabilimento da MARD) e Z_NOVA_MM_MATNR_INPUT (conversione numero materiale dal formato dei lettori, controllo su MARA).
- **Processo di business, uso e impatti:** Processo: magazzino con lettori/scanner. Z_NOVA_MM_PLANT_STOCK restituisce giacenza libera e in controllo qualità di un materiale in uno stabilimento; Z_NOVA_MM_MATNR_INPUT converte il numero materiale dal formato esterno degli scanner (18 cifre) e verifica che esista in MARA. Chi li chiama: non noto (nessun chiamante statico; i moduli non sono remote-enabled nel sorgente letto [**superato:** l'attributo di richiamo remoto dei moduli non è verificato (TFDIR non leggibile, il sorgente non lo riporta)], ma chiamanti dinamici o esterni non sono visibili). Impatto: il formato del numero materiale (18 contro 40 caratteri) dipende dalla decisione D_MATNR_LENGTH.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Chi chiama i moduli (scanner dei magazzinieri? commento del 2º modulo: «formato esterno degli scanner»); Comportamento di CONVERSION_EXIT_MATN1_INPUT con MATNR a 18/40 (SI long material number).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 18 + 34 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_mm/):**
  - FUGR ZNOVA_MM_UTIL: znova_mm_util.fugr.lznova_mm_utiltop.abap (3 righe); znova_mm_util.fugr.lznova_mm_utiluxx.abap (8 righe); z_nova_mm_plant_stock.func.abap (18 righe); z_nova_mm_matnr_input.func.abap (34 righe)
- **Tabelle e oggetti SAP toccati:** MARD, MARA; CONVERSION_EXIT_MATN1_INPUT; tipo ZNOVA_MATNR18
- **Touchpoint (stato di rilascio):** MARD, MARA: C; CONVERSION_EXIT_MATN1_INPUT: B (classic API); ZNOVA_MATNR18: tipo custom.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessun chiamante statico dei due moduli (07-usages); non sono remote-enabled nel sorgente letto [**superato:** l'attributo di richiamo remoto dei moduli non è verificato (TFDIR non leggibile, il sorgente non lo riporta)]: chiamanti dinamici/RFC non visibili. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-INSME | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = controllo qualità (valore del tipo di stock da confermare) | letto nel DDL (09-followup/fields-all.md) |
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
| MARA-MATNR | I_Product.Product | letto nel DDL (09-followup/fields-all.md) |
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP

- **[SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH. Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT. Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] MARA, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] MARD, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] CONVERSION_EXIT_MATN1_INPUT, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED (CR: classicAPI, B). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] I_MaterialStock_2 — C1 RELEASED; COMPOSITE, view entity su I_MaterialStock_Aggr (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Quantità MatlWrhsStkQtyInMatlBaseUnit; granulare per data di registrazione (da sommare, filtro InventoryStockType); nessun campo valore. Perché conta per l'unità: è il successore delle quantità di MARD.
- **[CR] I_ProductStorageLocationBasic — C0 e C1 RELEASED; BASIC su P_ProductStorageLocationBasic (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Chiavi Product, Plant, StorageLocation; nessuna quantità di stock. Perché conta per l'unità: successore indicato dal sistema per MARD (non per le quantità).
- **[CR] I_Product — C0 e C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Product, ProductType, ProductGroup, IsMarkedForDeletion, ProductOldID. Perché conta per l'unità: successore di MARA.
- **[CR] DTEL WERKS_D e LGORT_D — C1 RELEASED (09-followup/02-api-state-DTEL-*.txt)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Utilizzabili in sviluppo cloud e key user, nessun successore. Perché conta per l'unità: i tipi di stabilimento e magazzino usati dai moduli sono rilasciati.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.
- **[CR] CONFLITTO tra due fonti — CONVERSION_EXIT_MATN1_INPUT** — fonti: (1) sistema S4H, API_STATE (04-api-state-sap-objects.json), letto il 2026-12-10: CONVERSION_EXIT_MATN1_INPUT: C1 NOT_RELEASED; (2) Cloudification Repository on-premise (CR_DISCOVER-researcher-2-api.md): classicAPI, livello B. Regola del metodo (sap-clean-core-atc §4): per i dati di rilascio si legge il dataset della release del sistema (on-premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con le due fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1: si tiene il livello B del dataset della release, dichiarando il conflitto; livello alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C (per MARD/MARA). Perché conta: decide se questi tocchi valgono B o C.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_InventoryStockType e dominio NSDM_LBBSA — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_INVENTORYSTOCKTYPE.*, DOMA-NSDM_LBBSA.txt
  - Estratto: C1 RELEASED; valori fissi '01' Unrestricted-Use Stock, '02' Stock in Quality Inspection, '07' Blocked Stock.
  - Perché conta per l'unità: Conferma i valori del tipo di stock per sostituire MARD-LABST (01) e MARD-INSME (02) su I_MaterialStock_2.
- **[HELP] Material Number Field Length Extension — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002); nota 2267140 «S4TWL – Material Number Field Length Extension» citata, non letta**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Il numero materiale può essere esteso a 40 caratteri.
  - Perché conta per l'unità: Il codice a 18 caratteri dipende da D_MATNR_LENGTH; il livello non cambia.
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[CR] Repository SAP/abap-atc-cr-cv-s4hc — CONVERSION_EXIT_MATN1_INPUT/_OUTPUT (FUGR OMCV), BADI_MATN1, MATNR40**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §5, letto dal ricercatore il 2026-12-10
  - Estratto: CONVERSION_EXIT_MATN1_INPUT e _OUTPUT: classicAPI, livello B (private_cloud e on_premise). Released A: BADI_MATN1, IF_EX_BADI_MATN1, DOMA/DTEL MATNR, MATNR40, MATNR_EXTERNAL. Nessuna classe o funzione di conversione rilasciata.
  - Perché conta per l'unità: «Conflitto» con il sistema (API_STATE C1 NOT_RELEASED): il ripiego B esiste secondo il repository; nessun successore A.



## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** G2L su MARD (Z_NOVA_MM_PLANT_STOCK, riga 14): «The table MARD has a replacement object and hence should no longer be used». Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** MARD/MARA non rilasciate; conversion exit B; G2L su MARD.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Lettura di MARD e MARA (G2L su MARD, riga 14): successori I_MaterialStock_2 / I_ProductStorageLocationBasic / I_Product; conversion exit classic API (B) senza successore rilasciato: sostituto da progettare.

## Ragionamento

- **Livello di partenza — evidenza:** MARD e MARA: C1 NOT_TO_BE_RELEASED (successori noti); G2L su MARD (r. 14, 03-syntax-fugr.json). CONVERSION_EXIT_MATN1_INPUT: classicAPI B (Cloudification Repository), C1 NOT_RELEASED sul sistema, nessun successore. Livello peggiore: C.
- **Strada — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** Letto I_MaterialStock_2 (MatlWrhsStkQtyInMatlBaseUnit, da sommare, filtro InventoryStockType per libero e qualità): lacuna quantità chiusa. WERKS_D/LGORT_D rilasciati. Livello e percorso invariati.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è A e la strada è ON_STACK_LEVEL_A. La strada on-stack a livello A presuppone un pacchetto ABAP Cloud approvato e la prova della versione linguistica (ipotesi, decisione comune ancora aperta).
- **Dopo la revisione:** il conflitto su CONVERSION_EXIT_MATN1_INPUT non cambia il livello dell'unità (C).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: valori '01' (libero) e '02' (controllo qualità) del tipo di stock confermati nel dominio NSDM_LBBSA: la parte di stock (MARD-LABST, MARD-INSME) è coperta da I_MaterialStock_2.
2. Il campo/funzione che manca: la conversione del numero materiale dal formato esterno (CONVERSION_EXIT_MATN1_INPUT). Nessun successore rilasciato è stato letto; il Cloudification Repository la dà classicAPI (B), il sistema NOT_RELEASED («conflitto» già dichiarato nel discover). La nota 3627152 non risolve il conflitto (non è una nota di stato di rilascio).
3. Il livello resta A: la conversione si può fare in codice ABAP Cloud se il formato è numerico non lessicografico; se non lo è, la strada è A consumer + B wrapper (composito), non un livello C o D.

**Punti da verificare (il livello resta A):**
- Sostituto rilasciato della conversione CONVERSION_EXIT_MATN1_INPUT: equivalenza del template di stringa ALPHA = IN con il formato del numero materiale del sistema (customizing del formato, non letto) e con D_MATNR_LENGTH; altrimenti A consumer + B wrapper (la conversion exit è classicAPI per il Cloudification Repository, NOT_RELEASED sul sistema: conflitto).
- Chiamanti dei moduli (scanner dei magazzinieri?) e attributo remote-enabled: se sono chiamati via RFC, l'interfaccia è un asse di integrazione a parte.

**Impegno nell'evidenza:** Evidenza: lettura del customizing del formato del numero materiale e test di conversione su un campione di codici degli scanner; censimento dei chiamanti. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | SUM(I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit) con InventoryStockType = '01' | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/DOMA-NSDM_LBBSA.txt |
| MARD-INSME | SUM(I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit) con InventoryStockType = '02' (valore confermato) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/DOMA-NSDM_LBBSA.txt |
| MARD-MATNR / WERKS | I_MaterialStock_2.Material / Plant (chiavi) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| MARA-MATNR (controllo di esistenza) | I_Product.Product | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| CONVERSION_EXIT_MATN1_INPUT | LACUNA reale: nessuna API rilasciata di conversione letta; ipotesi: template di stringa /{ … ALPHA = IN }/ (equivalente solo per numeri non lessicografici); ripiego: wrapper B | docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json (NOT_RELEASED); CR_DISCOVER-researcher-2-api.md (classicAPI) |

**Vuoti reali dopo la lettura:** CONVERSION_EXIT_MATN1_INPUT.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: il repository conferma CONVERSION_EXIT_MATN1_INPUT classicAPI (B) — «conflitto» con l'API_STATE del sistema (C1 NOT_RELEASED), da dichiarare con le due fonti; nessuna classe o funzione di conversione rilasciata; BADI_MATN1 (A) serve a implementare una conversione propria, non a chiamarla.
2. Scelta invariata: A con conversione in codice ABAP Cloud se i numeri materiale non sono lessicografici; altrimenti A consumer + B wrapper su CONVERSION_EXIT_MATN1_INPUT (composito, ammesso on-premise; il livello B del wrapper vale secondo il repository, mentre il sistema lo dà non rilasciato). Risposta: TO_CONFIRM, livello A.



## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ON_STACK_LEVEL_A** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 4 — ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze (ipotesi da confermare)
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
- **Impegno:** 3–7 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: gruppo di funzioni con 2 moduli (18 + 34 righe) da portare in classe ABAP Cloud; MARD/MARA → viste rilasciate; CONVERSION_EXIT_MATN1_INPUT da sostituire (conflitto di livello B/C); chiamanti (scanner?) e attributo remote-enabled non noti.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_MATNR_LENGTH); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A (conversione in codice ABAP Cloud) | 5 | 3 | 3 | 4 | 2 | 5 | 3 |
| 2 | `WRAPPER_CLASSIC` — A consumer + B wrapper su CONVERSION_EXIT_MATN1_INPUT | 4 | 3 | 4 | 4 | 3 | 3 | 3 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A`: Livello (5): Cosa dice SAP: I_MaterialStock_2, I_InventoryStockType, I_Product C1 RELEASED; Impegno (3): ipotesi: 18+34 righe; Rischio (3): ipotesi: equivalenza della conversione non provata; Impatto business (4): ipotesi; Dipendenze (2): Fatto: D_MATNR_LENGTH e D_ABAP_CLOUD_TARGET aperte; chiamanti non noti; Sostenibilità upgrade (5): Cosa dice SAP: C1 RELEASED; Costo (3): ipotesi
- `WRAPPER_CLASSIC`: Livello (4): Cosa dice SAP: classicAPI B nel Cloudification Repository (conflitto con il sistema: NOT_RELEASED); Impegno (3): ipotesi; Rischio (4): ipotesi; Impatto business (4): ipotesi; Dipendenze (3): ipotesi: pacchetto separato per il wrapper; Sostenibilità upgrade (3): ipotesi; Costo (3): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.

**Aggiunta della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):** WRAPPER_CLASSIC (ripiego dichiarato): A consumer + B wrapper su CONVERSION_EXIT_MATN1_INPUT — Livello 4 (Cosa dice SAP: classicAPI B nel repository, docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §5; «conflitto» con API_STATE del sistema C1 NOT_RELEASED), Impegno 3 (ipotesi), Rischio 4 (ipotesi), Impatto business 4 (ipotesi), Dipendenze 3 (ipotesi: pacchetto separato per il wrapper), Sostenibilità upgrade 3 (ipotesi), Costo 3 (ipotesi). Punteggi invariati; cambia solo la fonte del livello.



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
- WRAPPER_CLASSIC (A+B): ripiego, non scelta primaria; resta disponibile on-premise.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_MATNR_LENGTH — Numero materiale esteso (40 caratteri)** (stato OPEN; decide: Responsabile dati base materiali con l'architetto). Domanda: Il numero materiale esteso sarà attivato (MATNR_EXTERNAL)? Il dominio custom ZNOVA_MATNR18 e il codice a 18 caratteri andrebbero allargati. Raccomandazione: STAY_18 finché non c'è un requisito di business; documentare il vincolo.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_MATNR_LENGTH (formato e lunghezza del numero materiale).
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Chi chiama i moduli (scanner dei magazzinieri? commento del 2º modulo: «formato esterno degli scanner»).
- Comportamento di CONVERSION_EXIT_MATN1_INPUT con MATNR a 18/40 (SI long material number).
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Attributo «remote-enabled» dei moduli: non verificato (TFDIR non leggibile).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Formato del numero materiale (lessicografico o no) non letto.
- Chiamanti e attributo remote-enabled dei moduli.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- «Conflitto» su CONVERSION_EXIT_MATN1_INPUT (repository classicAPI B / sistema C1 NOT_RELEASED): da registrare nel wrapper se scelto.


