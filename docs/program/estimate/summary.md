# Stima del perimetro — riepilogo (CR_ESTIMATE)

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura: nessuna lettura né scrittura SAP in questo passo, nessun trasporto · skill sap-erp-clean-core-refactor in modalità estimate (WORKFLOW.md §2; modello d'impegno PATTERNS.md §13) · fonti: discover CR_DISCOVER (docs/program/units.json, docs/program/objects/<UNITÀ>.md/.json, docs/program/estimate/<package>.md, docs/program/decisions.json, docs/program/assumptions.json) e risposte del ricercatore a questo passo (docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10).

## Volumi del programma

| Volume | Valore | Come si conta |
|---|---|---|
| UNITS_PLANNED | **51** | Tutte le unità logiche del perimetro (75 oggetti), ognuna con la stima della sua scelta primaria: 36 in wave automatiche, 1 caso singolo, 10 candidati al ritiro, 4 già A (solo prova del livello). |
| EFFORT_LOW_PD | **126,9** | Somma degli estremi bassi delle 51 unità, in giorni persona. |
| EFFORT_HIGH_PD | **293** | Somma degli estremi alti delle 51 unità, in giorni persona. |

L'attività preliminare abap2UI5 (2–5 giorni persona, una volta per sistema: framework 1,5–3,5 + addon ui-toolkit 0,5–1,5) è **fuori dalle unità e fuori da questi totali** (sezione «Attività preliminare»): con essa il programma vale 128,9–298 giorni persona. I volumi restano la somma delle unità perché devono coincidere con la somma per oggetto del potenziale (CC_POTENTIAL_REPORT).

**Confidenza complessiva: bassa** — il 64% dell'estremo alto viene da unità a confidenza bassa; nessuna unità ha confidenza alta perché l'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti (livelli provvisori) e non ci sono dati d'uso.

## Aggiornamento dopo le risposte del ricercatore (docs/program/research/CR_ESTIMATE-researcher.md)

| Punto | Esito della ricerca | Effetto sulla stima |
|---|---|---|
| 1. Installazione di abap2UI5 per la produzione | Procedura documentata: abapGit, pull di una release (non main) in un pacchetto trasportabile, classe handler (if_http_service_extension → z2ui5_cl_ui5_http_handler=>run), nodo SICF attivato, «Test Service». Ruoli e SAP_BASIS minimo non documentati. | Attività preliminare divisa: framework 1,5–3,5 gg. |
| 2. Upload/download e stampa | Addon separato abap2UI5-addons/ui-toolkit: z2ui5_cl_utk_pop_file_ul / _file_dl, popup di stampa z2ui5_cl_utk_pop_print; stampa spool/modulo/etichette NON verificata; z2ui5_cl_utk_pop_job «Standard ABAP only». | Addon nell'attività preliminare (0,5–1,5 gg), serve a MM_PO_UPLOAD, SD_ORDER_UPLOAD (upload), SD_PRICE_LIST (download: 4–8 → 3–7), MM_MATERIAL_LABELS (stampa: invariata 4–8). |
| 3. Esposizione di credito | I_CreditExposureItem rilasciata (A) on-premise (FIN-FSCM-CR), CreditExposureCategory / ExposureAmount per business partner e segmento; mappa da KNKK SKFOR/SSOBL/SAUFT non verificata. | FI_CREDIT_EXPOSURE 4–10 → 3–8; SD_CREDIT_CHECK 4–10 → 3–8 (con il punto 6). |
| 4. Output Control | Nessuna CDS rilasciata delle richieste di output on-premise; CL_APOC_OUTPUT_REQUEST_API rilasciata (A), metodi non verificati. | SD_OUTPUT_MONITOR invariata 4–12, resta caso singolo. |
| 5. I_JournalEntryTP, azione Post | BDEF rilasciato (A) on-premise, ma il parametro D_JournalEntryPostParameter è notToBeReleasedStable on-premise (D, «No API»); BAPI_ACC_DOCUMENT_POST notToBeReleased (C). | FI_POSTING 5–12 → 5–15 (A da confermare, nessuna B disponibile); FI_DUNNING_NOTES 5–10 → 5–12 (parametro Change non letto). |
| 6. Application job | IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT, CL_APJ_RT_API rilasciate (A) on-premise. | Il job notturno di SD_CREDIT_CHECK ha una strada rilasciata (vedi punto 3). |

Prima delle risposte i totali erano 129,9–293; ora 126,9–293 (estremo basso −3; estremo alto invariato: +5 su FI_POSTING e FI_DUNNING_NOTES, −5 su FI_CREDIT_EXPOSURE, SD_CREDIT_CHECK, SD_PRICE_LIST). Nessun livello e nessun percorso cambiano: il livello lo decide la revisione A-02 (CC_POTENTIAL_REVIEW).

## Parametri del programma (dal messaggio della run, usati come sono)

| Impostazione | Valore | Effetto sulla stima |
|---|---|---|
| cleancore.personDayRate | **NON impostata** | La stima resta in giorni persona: **manca la tariffa**, nessun costo in valuta in questo riepilogo. |
| cleancore.waveDays | **NON impostato** | Nessuna durata in giorni: il tempo resta in giri di wave, calcolato dal configuratore dal potenziale registrato. |
| waves.maxObjects | 150 oggetti per wave | Non usato per formare wave in questo passo: il configuratore calcola costo e tempo per percorso. Solo come fatto: il percorso automatico ha 46 oggetti. |
| runs.parallelWavesPerSystem | 2 wave in parallelo per sistema | Usato dal configuratore per il tempo; nessun calcolo qui. |
| runs.waveCapUsd | 500 USD per wave | Tetto di costo di esecuzione di una wave di WOLF: non entra nei giorni persona. |

Nessun altro parametro di wave (oggetti per wave, giorni, persone in parallelo) è stato inventato.

## Metodo

- **Unità, non righe di TADIR.** Una stima per unità logica (51), con le bande base di PATTERNS.md §13: *No action/document* 0,1–0,5 · *Rewrite on-stack* 2–20 · *Release custom API* 1–8 · *Retirement* 0,5–5 giorni persona. Le unità sono piccole (12–93 righe), quindi stanno nella parte bassa delle bande; i moltiplicatori applicati sono quelli della tabella §13: UI da riprogettare (report → abap2UI5), scrittura di dati SAP tramite BO rilasciato, incertezza sul successore (lacuna di campo o API non rilasciata), livello oggi Unknown o D, interfaccia esterna. Il moltiplicatore fan-in non è stato applicato: nessun chiamante statico nel perimetro (07-usages), chiamate dinamiche ed esterne non escluse (confidenza abbassata).
- **Scelta primaria, anche da confermare.** Ogni unità è stimata sulla sua scelta primaria (firstOption della scheda): A in 41 unità, il ritiro per 10 candidati. Un impegno alto è detto e stimato, non abbassa il livello; la riscrittura verso A entra nel totale. Le unità D che scrivono dati SAP (FI_DUNNING_NOTES, SD_BILLING_RUN) e le scritture tramite BAPI (FI_POSTING, MM_PO_UPLOAD, SD_ORDER_UPLOAD, SD_ORDER_API, MM_MASS_CHANGE) sono stimate sulla scrittura rilasciata (EML sul BO rilasciato), con impegno e rischio alti dichiarati e la copertura dei campi come ipotesi. Per FI_POSTING il parametro dell'azione Post non è rilasciato on-premise (punto 5): resta A da confermare, con l'estremo alto più largo.
- **Cosa comprende l'impegno di un'unità:** riscrittura in ABAP Cloud (o ritiro), UI abap2UI5 dove è la scelta primaria, test tecnici e di regressione, ATC, documentazione. **Non comprende:** le decisioni comuni e le loro attività (D_ABAP_CLOUD_TARGET: creazione del pacchetto ABAP Cloud; D_CREDIT_MGMT: adozione di FSCM; D_OUTPUT_MGMT: adozione di Output Control; D_MATNR_LENGTH: opzione EXTEND_40; D_RFC_CONSUMERS: cambio dei consumatori esterni; D_USAGE_DATA: attivazione di SCMON/SUSG), l'indagine sull'ATC che non processa oggetti, il collaudo dei responsabili di processo, l'installazione di abap2UI5 e dell'addon ui-toolkit per la produzione (a parte).
- **Confidenza:** *media* dove i successori sono letti e la mappa dei campi è completa; *bassa* con livello oggi Unknown o D, lacuna reale di campo o mappa non verificata, scrittura con campi o parametri non rilasciati o non letti, consumatore esterno o caso singolo; *alta* per nessuna unità (ATC 0 oggetti, nessun dato d'uso, nessun owner).
- **Resolver non eseguito:** runtime/resolve-plan.mjs non è stato lanciato (nessuna shell per A-13); percorsi e scelte primarie sono quelli del discover, le bande quelle di PATTERNS.md §13.

## Somma per percorso

| Percorso | Unità | Oggetti | Impegno (gg persona) |
|---|---|---|---|
| Wave automatiche (ON_STACK_LEVEL_A) | 36 | 46 | 116–256 |
| Casi singoli (ANY_TO_RESEARCH) | 1 | 1 | 4–12 |
| Ritiro → programma di decommissioning (ANY_TO_REMOVED) | 10 | 14 | 6,5–23 |
| Già A, nessuna riscrittura (A_RETAIN) | 4 | 14 | 0,4–2 |
| **Totale** | **51** | **75** | **126,9–293** |

- Wave automatiche: entrano in wave dopo le decisioni comuni (D_ABAP_CLOUD_TARGET per tutte; D_UI_REPORTS per i 20 report del percorso; D_CREDIT_MGMT, D_MATNR_LENGTH, D_RFC_CONSUMERS dove indicato in decisions.json).
- Caso singolo: SD_OUTPUT_MONITOR (NAST senza vista rilasciata né classic API; con Output Control la fonte candidata è CL_APOC_OUTPUT_REQUEST_API, metodi non verificati; dipende da D_OUTPUT_MGMT).
- Ritiro: 10 candidati con soli segnali di non uso (nessun dato SCMON/SUSG): l'impegno è quello del ritiro nel programma di decommissioning, non una prova di non uso. Se il decommissioning non confermasse il ritiro, le stesse unità resterebbero da riscrivere verso A con un impegno indicativo di 32,5–72 giorni persona (non nel totale; dettaglio per unità sotto).

## Somma per livello

Livello oggi (provvisorio: stato di rilascio sul sistema + controllo di sintassi; ATC 0 oggetti processati):

| Livello oggi | Unità | Oggetti | Impegno (gg persona) |
|---|---|---|---|
| A | 4 | 14 | 0,4–2 |
| B | 2 | 2 | 8–20 |
| C | 36 | 46 | 93–212 |
| D | 4 | 6 | 11–28 |
| Unknown | 5 | 7 | 14,5–31 |
| **Totale** | **51** | **75** | **126,9–293** |

Livello raggiungibile (scelta primaria):

| Livello raggiungibile | Unità | Oggetti | Impegno (gg persona) |
|---|---|---|---|
| A | 41 | 61 | 120,4–270 |
| Ritirato (Removed) | 10 | 14 | 6,5–23 |
| **Totale** | **51** | **75** | **126,9–293** |

Nessuna unità ha B come scelta primaria: le 2 unità B di oggi (MM_PO_UPLOAD, SD_ORDER_API) sono stimate sulla riscrittura verso A.

## Somma per cluster

Cluster = tipo di lavoro della scelta primaria (unità con lo stesso schema di riscrittura).

| Cluster | Descrizione | Unità | Oggetti | Impegno (gg persona) | Unità |
|---|---|---|---|---|---|
| K1 | Già A: prova del livello, nessuna riscrittura | 4 | 14 | 0,4–2 | LOGGER, LEGACY_MATNR_TYPES, FI_JOURNAL_READER, SD_ORDER_READER |
| K2 | Classi e moduli di lettura → viste CDS rilasciate | 13 | 16 | 32–69 | SD_ORDER_DAO, SD_CUSTOMER, SD_DOC_FLOW, SD_TOP_CUSTOMERS, FI_GL_ACCOUNTS, MM_MATERIAL, MM_PURCHASING, SD_PRICING, MM_STOCK_QTY, MM_VALUATION, FI_CUSTOMER_ITEMS, MM_UTIL, FI_CREDIT_EXPOSURE |
| K3 | Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio) | 3 | 6 | 13–35 | FI_POSTING, SD_ORDER_API, SD_ORDER_PRICE_RFC |
| K4 | Report di lettura → classe ABAP Cloud + UI abap2UI5 | 15 | 16 | 47–94 | FI_DOC_REPORT, FI_OPEN_ITEMS, FI_PAYMENT_LIST, FI_VENDOR_AGING, FI_YEAR_END_CLOSE, MM_GOODS_MVT_LIST, MM_INVENTORY_LIST, MM_MATERIAL_LABELS, SD_DELIVERY_DUE, SD_ORDER_ENTRY, SD_ORDER_MONITOR, SD_ORDER_STATUS, SD_PRICE_LIST, SD_PRICING_REPORT, SD_CREDIT_CHECK |
| K5 | Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 5 | 8 | 24–58 | FI_DUNNING_NOTES, SD_BILLING_RUN, MM_MASS_CHANGE, MM_PO_UPLOAD, SD_ORDER_UPLOAD |
| K6 | Caso singolo (output NAST) | 1 | 1 | 4–12 | SD_OUTPUT_MONITOR |
| K7 | Candidati al ritiro (decommissioning) | 10 | 14 | 6,5–23 | MM_MVT_TEXT_FIX, OB_EDI_CATALOGUE, OB_OLD_PRICING, OB_UNUSED_RFC, OB_KONV_FIX_2014, OB_MATNR_CONVERT, OB_MIGRATION_1999, OB_STATUS_REPAIR, OB_TEST_JSB, SD_CHECK_ORDER_EXIT |
| **Totale** | | **51** | **75** | **126,9–293** | |

## Somma per package

Per package dell'oggetto principale dell'unità (la tabella ZNOVA_PRCACHE del package ZNOVA è nell'unità SD_PRICE_LIST: ZNOVA conta qui 12 oggetti invece di 13, ZNOVA_SD 23 invece di 22).

| Package | Unità | Oggetti | Impegno (gg persona) | Stima del package |
|---|---|---|---|---|
| ZNOVA | 2 | 12 | 0,2–1 | docs/program/estimate/ZNOVA.md, sezione «Stima CR_ESTIMATE» |
| ZNOVA_FI | 11 | 15 | 34,1–78,5 | docs/program/estimate/ZNOVA_FI.md, sezione «Stima CR_ESTIMATE» |
| ZNOVA_MM | 11 | 13 | 32,5–71 | docs/program/estimate/ZNOVA_MM.md, sezione «Stima CR_ESTIMATE» |
| ZNOVA_SD | 19 | 23 | 55,1–124,5 | docs/program/estimate/ZNOVA_SD.md, sezione «Stima CR_ESTIMATE» |
| ZNOVA_OBSOLETE | 8 | 12 | 5–18 | docs/program/estimate/ZNOVA_OBSOLETE.md, sezione «Stima CR_ESTIMATE» |
| **Totale** | **51** | **75** | **126,9–293** |

## Somma per confidenza

| Confidenza | Unità | Oggetti | Impegno (gg persona) |
|---|---|---|---|
| alta | 0 | 0 | 0 |
| media | 29 | 40 | 50,9–106 |
| bassa | 22 | 35 | 76–187 |
| **Totale** | **51** | **75** | **126,9–293** |

## Attività preliminare (fuori dalle unità): abap2UI5 e addon ui-toolkit per la produzione

- **Perché:** 21 unità hanno abap2UI5 come scelta primaria (FI_DOC_REPORT, FI_OPEN_ITEMS, FI_PAYMENT_LIST, FI_VENDOR_AGING, FI_YEAR_END_CLOSE, MM_GOODS_MVT_LIST, MM_INVENTORY_LIST, MM_MATERIAL_LABELS, SD_DELIVERY_DUE, SD_ORDER_ENTRY, SD_ORDER_MONITOR, SD_ORDER_STATUS, SD_PRICE_LIST, SD_PRICING_REPORT, SD_CREDIT_CHECK, FI_DUNNING_NOTES, SD_BILLING_RUN, MM_MASS_CHANGE, MM_PO_UPLOAD, SD_ORDER_UPLOAD, SD_OUTPUT_MONITOR). Sul sistema abap2UI5 è presente solo nei package locali $ABAP2UI5_* (non trasportabili; ricerca a tetto di 50 oggetti: completezza non provata — docs/program/system-info.md, research/CR_DISCOVER/10-abap2ui5-search-Z2UI5.json): per la produzione **non è installato**. L'addon ui-toolkit non risulta cercato sul sistema: trattato come non installato.
- **Framework abap2UI5 — 1,5–3,5 giorni persona, confidenza media:** procedura documentata (docs/program/research/CR_ESTIMATE-researcher.md, punto 1): abapGit, pull di una release (non main) in un pacchetto trasportabile «con Productive Usage», classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (l'unico punto dove conta Standard/ABAP Cloud), nodo SICF nella Handler List attivato e provato con «Test Service»; poi trasporto verso qualità e produzione. Ruoli/autorizzazioni e SAP_BASIS minimo non documentati (816 è recente: rischio basso, non verificato).
- **Addon abap2UI5-addons/ui-toolkit — 0,5–1,5 giorni persona, confidenza bassa:** serve per upload (MM_PO_UPLOAD, SD_ORDER_UPLOAD: z2ui5_cl_utk_pop_file_ul), download (SD_PRICE_LIST: z2ui5_cl_utk_pop_file_dl) e popup di stampa (MM_MATERIAL_LABELS: z2ui5_cl_utk_pop_print; stampa spool/modulo/etichette non verificata); installazione con abapGit nello stesso modo (docs/program/research/CR_ESTIMATE-researcher.md, punto 2). z2ui5_cl_utk_pop_job è «Standard ABAP only»: per i job si usano gli application job rilasciati (punto 6).
- **Totale: 2–5 giorni persona, una volta per sistema, da Basis**, prima della prima wave con un report. Non è attribuito ad alcuna unità e non è nei volumi.
- Il livello Clean Core delle app abap2UI5 lo misura l'ATC sul codice dell'app: il framework non lo alza da solo (decisione D_UI_REPORTS).

## Dettaglio per unità

| Unità | Package | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza | Banda PATTERNS §13 |
|---|---|---|---|---|---|---|---|---|---|
| LOGGER | ZNOVA | K1 | 6 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media | No action/document (0,1–0,5) |
| LEGACY_MATNR_TYPES | ZNOVA | K1 | 6 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media | No action/document (0,1–0,5) |
| FI_JOURNAL_READER | ZNOVA_FI | K1 | 1 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media | No action/document (0,1–0,5) |
| SD_ORDER_READER | ZNOVA_SD | K1 | 1 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media | No action/document (0,1–0,5) |
| SD_ORDER_DAO | ZNOVA_SD | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| SD_CUSTOMER | ZNOVA_SD | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| SD_DOC_FLOW | ZNOVA_SD | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| SD_TOP_CUSTOMERS | ZNOVA_SD | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| FI_GL_ACCOUNTS | ZNOVA_FI | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| MM_MATERIAL | ZNOVA_MM | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| MM_PURCHASING | ZNOVA_MM | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media | Rewrite on-stack (2–20) |
| SD_PRICING | ZNOVA_SD | K2 | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | media | Rewrite on-stack (2–20) |
| MM_STOCK_QTY | ZNOVA_MM | K2 | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | bassa | Rewrite on-stack (2–20) |
| MM_VALUATION | ZNOVA_MM | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 | bassa | Rewrite on-stack (2–20) |
| FI_CUSTOMER_ITEMS | ZNOVA_FI | K2 | 2 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | bassa | Rewrite on-stack (2–20) |
| MM_UTIL | ZNOVA_MM | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–7 | bassa | Rewrite on-stack (2–20) |
| FI_CREDIT_EXPOSURE | ZNOVA_FI | K2 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 (era 4–10) | bassa | Rewrite on-stack (2–20) |
| FI_POSTING | ZNOVA_FI | K3 | 3 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 5–15 (era 5–12) | bassa | Rewrite on-stack (2–20) |
| SD_ORDER_API | ZNOVA_SD | K3 | 1 | B → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 | media | Rewrite on-stack (2–20) |
| SD_ORDER_PRICE_RFC | ZNOVA_SD | K3 | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 5–12 | bassa | Rewrite on-stack (2–20) + Release custom API (1–8) |
| FI_DOC_REPORT | ZNOVA_FI | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| FI_OPEN_ITEMS | ZNOVA_FI | K4 | 1 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| FI_PAYMENT_LIST | ZNOVA_FI | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| FI_VENDOR_AGING | ZNOVA_FI | K4 | 1 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–8 | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| FI_YEAR_END_CLOSE | ZNOVA_FI | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–8 | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| MM_GOODS_MVT_LIST | ZNOVA_MM | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| MM_INVENTORY_LIST | ZNOVA_MM | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| MM_MATERIAL_LABELS | ZNOVA_MM | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–8 | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_DELIVERY_DUE | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_ORDER_ENTRY | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_ORDER_MONITOR | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_ORDER_STATUS | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_PRICE_LIST | ZNOVA_SD | K4 | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–7 (era 4–8) | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_PRICING_REPORT | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media | Rewrite on-stack (2–20) con moltiplicatore UI |
| SD_CREDIT_CHECK | ZNOVA_SD | K4 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–8 (era 4–10) | bassa | Rewrite on-stack (2–20) con moltiplicatore UI |
| FI_DUNNING_NOTES | ZNOVA_FI | K5 | 2 | D → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 (era 5–10) | bassa | Rewrite on-stack (2–20) con moltiplicatori scrittura e UI |
| SD_BILLING_RUN | ZNOVA_SD | K5 | 2 | D → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa | Rewrite on-stack (2–20) con moltiplicatori scrittura e UI |
| MM_MASS_CHANGE | ZNOVA_MM | K5 | 2 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–10 | bassa | Rewrite on-stack (2–20) con moltiplicatori scrittura e UI |
| MM_PO_UPLOAD | ZNOVA_MM | K5 | 1 | B → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa | Rewrite on-stack (2–20) con moltiplicatori scrittura e UI |
| SD_ORDER_UPLOAD | ZNOVA_SD | K5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa | Rewrite on-stack (2–20) con moltiplicatori scrittura e UI |
| SD_OUTPUT_MONITOR | ZNOVA_SD | K6 | 1 | C → A | ANY_TO_RESEARCH | ON_STACK_LEVEL_A_ABAP2UI5 | 4–12 | bassa | Rewrite on-stack (2–20) con moltiplicatore UI + ricerca |
| MM_MVT_TEXT_FIX | ZNOVA_MM | K7 | 1 | D → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_EDI_CATALOGUE | ZNOVA_OBSOLETE | K7 | 5 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–4 | bassa | Retirement (0,5–5) |
| OB_OLD_PRICING | ZNOVA_OBSOLETE | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_UNUSED_RFC | ZNOVA_OBSOLETE | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–3 | bassa | Retirement (0,5–5) |
| OB_KONV_FIX_2014 | ZNOVA_OBSOLETE | K7 | 1 | D → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_MATNR_CONVERT | ZNOVA_OBSOLETE | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_MIGRATION_1999 | ZNOVA_OBSOLETE | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_STATUS_REPAIR | ZNOVA_OBSOLETE | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media | Retirement (0,5–5) |
| OB_TEST_JSB | ZNOVA_OBSOLETE | K7 | 1 | Unknown → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–1 | media | Retirement (0,5–5) |
| SD_CHECK_ORDER_EXIT | ZNOVA_SD | K7 | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–3 | bassa | Retirement (0,5–5) |
| **Totale** | | | **75** | | | | **126,9–293** | | |

La base di ogni intervallo è scritta nel dossier dell'unità (docs/program/objects/<UNITÀ>.md, sezione «Stima CR_ESTIMATE») e nel campo `estimate` della scheda <UNITÀ>.json.

## Candidati al ritiro: impegno se il ritiro non fosse confermato (non nel totale)

| Unità | Ritiro (gg persona) | Se mantenuta, verso A (indicativo) |
|---|---|---|
| MM_MVT_TEXT_FIX | 0,5–2 | 4–10 |
| OB_EDI_CATALOGUE | 1–4 | 6–14 |
| OB_OLD_PRICING | 0,5–2 | 2–4 |
| OB_UNUSED_RFC | 1–3 | 4–10 |
| OB_KONV_FIX_2014 | 0,5–2 | 4–10 |
| OB_MATNR_CONVERT | 0,5–2 | 3–5 |
| OB_MIGRATION_1999 | 0,5–2 | 3–5 |
| OB_STATUS_REPAIR | 0,5–2 | 3–5 |
| OB_TEST_JSB | 0,5–1 | 0,5–1 |
| SD_CHECK_ORDER_EXIT | 1–3 | 3–8 |
| **Totale** | **6,5–23** | **32,5–72** |

## Ipotesi e punti non controllati di questo passo

1. Modello d'impegno: bande base di PATTERNS.md §13 per unità logica con i moltiplicatori della stessa tabella; giorni persona tradizionali (senza WOLF); nessuna calibrazione da esecuzioni reali.
2. Stima sulla scelta primaria di ogni unità, anche da confermare; per i 21 report la scelta primaria della scheda è abap2UI5 (non RAP + Fiori elements, che costerebbe di più).
3. UNITS_PLANNED conta tutte le 51 unità (anche le 4 già A e i 10 candidati al ritiro); EFFORT_LOW_PD/EFFORT_HIGH_PD sono la somma delle unità, senza l'attività preliminare abap2UI5.
4. abap2UI5 e addon ui-toolkit trattati come non installati per la produzione: attività preliminare di Basis 2–5 giorni persona (framework 1,5–3,5, addon 0,5–1,5), una volta per sistema.
5. Candidati al ritiro stimati sul ritiro (banda Retirement); l'impegno se mantenuti è indicativo e non entra nel totale.
6. Fan-in non misurato con find_references (total): il moltiplicatore fan-in non è applicato; chiamanti dinamici ed esterni non esclusi.
7. Fuori stima: attività delle decisioni comuni (pacchetto ABAP Cloud, FSCM, Output Control, EXTEND_40, consumatori RFC, SCMON/SUSG), indagine ATC_NO_OBJECTS_PROCESSED, collaudo dei responsabili di processo.
8. Resolver runtime/resolve-plan.mjs non eseguito: percorsi del discover e bande di PATTERNS.md §13 applicati a mano.
9. Tariffa e giorni di wave non impostati: nessun costo e nessuna durata in questo riepilogo; runs.waveCapUsd non entra nei giorni persona.
10. FI_POSTING: il parametro dell'azione Post di I_JournalEntryTP (D_JournalEntryPostParameter) è notToBeReleasedStable on-premise e BAPI_ACC_DOCUMENT_POST è C: la scelta primaria resta A da confermare (nessuna B disponibile), con l'estremo alto alzato a 15; che EML Post con quel parametro passi il controllo ABAP Cloud su 2025 on-premise non è verificato. Il livello lo decide la revisione A-02.
11. FI_DUNNING_NOTES: lo stato on-premise del parametro dell'azione Change di I_JournalEntryTP non è stato letto; per analogia con Post l'estremo alto è alzato a 12.
12. FI_CREDIT_EXPOSURE e SD_CREDIT_CHECK: I_CreditExposureItem (A) è la fonte dell'esposizione; la mappa SKFOR/SSOBL/SAUFT → CreditExposureCategory non è verificata.
13. SD_OUTPUT_MONITOR: con Output Control la fonte candidata è CL_APOC_OUTPUT_REQUEST_API (A), metodi non verificati; intervallo invariato.
14. MM_MATERIAL_LABELS: la stampa di etichette tramite il popup di stampa dell'addon ui-toolkit non è verificata; intervallo invariato.

## Rilievi

Nessun nuovo testo nei dati letti chiede di fare qualcosa. Resta valido il rilievo del discover: ZNOVA_USAGE_DRIVER e i job NOVA_USAGE_* (package ZNOVA_TOOLS) chiamano dinamicamente 38 unità «affinché risultino usate»: i dati d'uso futuri di quegli oggetti vanno letti escludendoli (D_USAGE_DATA). Non cambia la stima.

## Evidenze

- docs/program/units.json, docs/program/objects/<UNITÀ>.json e .md (51 unità: livelli, percorsi, scelte primarie, dimensioni, tocchi, dubbi) — CR_DISCOVER.
- docs/program/decisions.json (7 decisioni comuni), docs/program/assumptions.json, docs/program/system-info.md (abap2UI5, ATC), docs/program/usage.md (nessun dato d'uso).
- docs/program/research/CR_ESTIMATE-researcher.md: risposte del ricercatore a questo passo (abap2UI5 e ui-toolkit, I_CreditExposureItem, CL_APOC_OUTPUT_REQUEST_API, I_JournalEntryTP / D_JournalEntryPostParameter, application job), lette il 2026-12-10.
- .claude/skills/sap-erp-clean-core-refactor/PATTERNS.md §13 (bande d'impegno), SKILL.md «Assessment target», WORKFLOW.md §2.
- Lavoro del passo (non versionato): .nova-work/CR_ESTIMATE/estimate-units.json (modello per unità).

## Aggiornamento CC_POTENTIAL_REPORT (2026-12-10, A-07)

Allineamento dei volumi al potenziale registrato (docs/program/potential.json) dopo la revisione dell'architetto (docs/program/potential-review.md). Le sezioni sopra restano come erano; dove differiscono, valgono questi numeri.

| Volume | Valore | Prima |
|---|---|---|
| UNITS_PLANNED | **51** | 51 |
| EFFORT_LOW_PD | **127,9** | 126,9 |
| EFFORT_HIGH_PD | **293** | 293 |

- **Ricalcolo** solo dove la revisione ha cambiato la scelta primaria: **SD_BILLING_RUN 5–12 → 6–14** (la scrittura dell'assegnazione passa alla posizione cliente del documento contabile della fattura, EML Change su I_JournalEntryTP, decisione D_JE_ACTION_PARAMS; conferma dello scopo e collaudo vendite/contabilità); **SD_OUTPUT_MONITOR 4–12 → 4–10** (fonte rilasciata individuata, CL_APOC_OUTPUT_REQUEST_API: niente più ricerca della fonte). Le altre 49 unità invariate. Base nelle schede (estimate.revisedFromLowPd/HighPd, estimate.reviewUpdate) e nei dossier delle due unità.
- **Nessun caso singolo:** SD_OUTPUT_MONITOR passa a ON_STACK_LEVEL_A ed entra in wave dopo D_OUTPUT_MGMT (Output Control); con KEEP_NAST tornerebbe caso singolo.
- L'attività preliminare abap2UI5 (2–5 giorni persona) resta fuori dai totali.

**Somma per percorso (dopo la revisione)**

| Percorso | Unità | Oggetti | Impegno (gg persona) |
|---|---|---|---|
| Wave dopo le decisioni comuni (ON_STACK_LEVEL_A) | 37 | 47 | 121–268 |
| Casi singoli (ANY_TO_RESEARCH) | 0 | 0 | 0 |
| Ritiro → decommissioning (ANY_TO_REMOVED) | 10 | 14 | 6,5–23 |
| Già A (A_RETAIN) | 4 | 14 | 0,4–2 |
| **Totale** | **51** | **75** | **127,9–293** |

**Somma per livello di oggi:** A 14 oggetti 0,4–2 · B 2 oggetti 8–20 · C 46 oggetti 93–210 · D 6 oggetti 12–30 · Unknown 7 oggetti 14,5–31 · totale 127,9–293.

**Livello raggiungibile:** A 41 unità / 61 oggetti 121,4–270 (16 oggetti da confermare) · ritiro 10 unità / 14 oggetti 6,5–23. Nel registro (objects.json) e nel potenziale il codice da ritirare porta il livello di oggi (nessun livello obiettivo), come lo registra il configuratore; in units.json resta «Removed».

**Somma per cluster:** K1 0,4–2 · K2 32–69 · K3 13–35 · K4 16 unità / 17 oggetti 51–104 (con SD_OUTPUT_MONITOR, prima K6) · K5 25–60 · K6 0 · K7 6,5–23.

**Somma per package:** ZNOVA 0,2–1 · ZNOVA_FI 34,1–78,5 · ZNOVA_MM 32,5–71 · **ZNOVA_SD 56,1–124,5** (era 55,1–124,5) · ZNOVA_OBSOLETE 5–18.

**Somma per confidenza:** media 29 unità 50,9–106 · bassa 22 unità 77–187.
