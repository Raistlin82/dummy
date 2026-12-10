# Stima Clean Core — package ZNOVA_MM

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura · passo CR_DISCOVER · letture SAP del 2026-12-10. Livello obiettivo: A dove possibile (ABAP Cloud è disponibile su questa release), altrimenti B.

Descrizione: Logistica materiali: giacenze, valorizzazione, movimenti, acquisti, anagrafica, caricamenti.

Oggetti del package nel perimetro: 13; unità logiche con oggetto principale in questo package: 11. Contesto: docs/program/system-info.md, docs/program/research/CR_DISCOVER/sap-reads-summary.md.

**Limiti che valgono per tutte le unità.** (1) ATC lanciato con ABAP_CLEAN_CORE_DEVELOPMENT ma SAP non ha processato alcun oggetto (ATC_NO_OBJECTS_PROCESSED): i finding sono SCONOSCIUTI, non zero; i livelli di partenza sono stimati dallo stato di rilascio sul sistema (API_STATE) e dal controllo di sintassi, quindi provvisori. (2) Nessun dato d'uso (SCMON/SUSG non attivi). (3) Cloni dello standard: nessuno. (4) Ricerca nel sorgente non supportata dal backend: chiamanti dentro modifiche non esclusi. (5) Il livello di partenza dei singoli oggetti è quello della loro unità.

**Correzioni dopo la revisione indipendente (docs/program/challenges/CR_DISCOVER-explain-abap-code.md) — valgono per tutte le unità del package; dove un testo sotto è superato è marcato «SUPERATO» accanto alla correzione.**
- **Conflitto tra fonti (rilievo 1):** dove API_STATE sul sistema (NOT_RELEASED = nessun contratto C1) e il Cloudification Repository (classicAPI → B) differiscono (BAPI_PO_CHANGE, GUI_UPLOAD, GUI_DOWNLOAD, READ_TEXT, BAPI_SALESORDER_CHANGE, CONVERSION_EXIT_MATN1_INPUT) si scrive «conflitto» con le due fonti; per la regola della skill sap-clean-core-atc si tiene il livello del dataset della release (B), dichiarando il conflitto; stato della nota 3627152 sul sistema NON letto (punto non controllato). Candidato alternativo: C.
- **Tipi DDIC NOT_RELEASED (BAPI*, TLINE, RLGRAP, BDCDATA…):** criterio uniforme: l'ATC non li controlla, lo stato è registrato ma non determina il livello (né B né C).
- **Unknown vs C:** Unknown solo dove manca ogni stato di rilascio (BSID/BSAD/BSIK/BSAK/BSIS senza contratti e senza record nel CR; transazione MM02 non letta; OB_TEST_JSB senza misura ATC); sempre con il «peggiore noto provvisorio» (C). SELECT(533) non è uno stato di rilascio; l'avviso G2L accompagna oggetti con stato esplicito (NOT_TO_BE_RELEASED/NOT_RELEASED) → C.
- **EXEC SQL in sola lettura:** C provvisorio; in ABAP Cloud è vietato (Critical Statements): se l'ATC lo classifica D, FI_PAYMENT_LIST, MM_STOCK_QTY e OB_MIGRATION_1999 passano a D. Volumi provvisori fino a un ATC riuscito.
- **Simplification Item e nota 3627152 non letti:** ID e testo dei SI e lo stato della nota 3627152 sul sistema restano punti non controllati (assumptions.json); i livelli C/D che poggiano sul blog SAP ATC sono provvisori.
- **Candidati al ritiro:** i segnali sono deboli e non discriminanti (vedi la sezione di ogni candidato).
- **Strumenti NOVA:** ZNOVA_USAGE_DRIVER e i job NOVA_USAGE_* chiamano dinamicamente 38 unità «affinché risultino usate»: i dati SCMON/SUSG di quegli oggetti sarebbero falsati.
- **Elementi di dati classici** (BELNR_D, BLART, VBELN_VA, MANDT, KSCHA, KWERT…): non verificati con API_STATE (solo WERKS_D e LGORT_D letti); attributo «remote-enabled» dei moduli funzione non verificato (TFDIR non leggibile).

## Riepilogo

| Unità | Oggetti | Oggi | Raggiungibile | Percorso | Stato registro |
|---|---|---|---|---|---|
| MM_STOCK_QTY | 2 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_UTIL | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_MATERIAL | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_PURCHASING | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_VALUATION | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_GOODS_MVT_LIST | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_INVENTORY_LIST | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_MASS_CHANGE | 2 | Unknown | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_MATERIAL_LABELS | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| MM_MVT_TEXT_FIX | 1 | D | Removed | ANY_TO_REMOVED | — |
| MM_PO_UPLOAD | 1 | B | A | ON_STACK_LEVEL_A | TO_ADAPT |

**Casi singoli:** nessuno.

**Candidati al ritiro (segnale di non uso, per il decommissioning):** MM_MVT_TEXT_FIX.

## Unità logiche

### Unità MM_STOCK_QTY

- **Oggetti:** `CLAS ZCL_NOVA_MM_STOCK`, `INTF ZIF_NOVA_MM_STOCK`
- **Livello oggi → raggiungibile:** C → A — A con I_MaterialStock_2 / I_StockQuantityCurrentValue_2 (C1 RELEASED); SUPERATO (campo quantità letto: MatlWrhsStkQtyInMatlBaseUnit, da sommare; I_ProductStorageLocationBasic NON ha quantità)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Giacenza libera totale di uno stabilimento (somma LABST su MARD) letta con SQL nativo (commento: velocità, 2016).

**Dimensione:** classe 24 righe, interfaccia 7. Cloni: nessuno (cloneOf = null).

**Touchpoint:** EXEC SQL su MARD: C + istruzione critica; I_MaterialStock_2: C1 RELEASED.

**Chiamanti / dipendenze:** ZIF_NOVA_MM_STOCK ← ZCL_NOVA_MM_STOCK; nessun chiamante della classe.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Nome del campo quantità libera in I_MaterialStock_2 (SAPRead DDLS dei sorgenti, non il parser); Ragione prestazionale originale (Oracle) non più valida su HANA: ipotesi.

**Livello di partenza (C) — evidenza:** EXEC SQL su MARD (r. 14–19; SUPERATO «13–17»): MARD C1 NOT_TO_BE_RELEASED (successore I_PRODUCTSTORAGELOCATIONBASIC); avviso G2L per MARD nel controllo di sintassi non è per questa classe ma per MM_UTIL (vedi); SQL nativo: istruzione critica, livello non verificato. Provvisorio C.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** EXEC SQL su MARD; MARD non rilasciata. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (classe 24 righe, interfaccia 7) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |


**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Nome del campo quantità libera in I_MaterialStock_2 (SAPRead DDLS dei sorgenti, non il parser); Ragione prestazionale originale (Oracle) non più valida su HANA: ipotesi.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letto I_MaterialStock_2: la quantità è MatlWrhsStkQtyInMatlBaseUnit, la vista è granulare per data di registrazione (chiavi Material, Plant, StorageLocation, Batch, … MatlDocLatestPostgDate): va SOMMATA filtrando InventoryStockType (libero utilizzo). La lacuna «campo quantità» è chiusa; resta da confermare il valore di InventoryStockType per il libero utilizzo.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Righe corrette: EXEC SQL alle r. 14–19 (non 13–17). EXEC SQL in lettura: C provvisorio (stessa regola di FI_PAYMENT_LIST: potrebbe risultare D con l'ATC). SUPERATO il testo «LACUNA: campo quantità non visibile»: il campo è MatlWrhsStkQtyInMatlBaseUnit (aggiornamento 09-followup).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_UTIL

- **Oggetti:** `FUGR ZNOVA_MM_UTIL`
- **Livello oggi → raggiungibile:** C → A — A: stock da I_MaterialStock_2 (lacuna campo quantità), esistenza materiale da I_Product; conversione materiale: sostituto da definire per ABAP Cloud (nessun successore indicato)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Due moduli funzione: Z_NOVA_MM_PLANT_STOCK (stock libero e in controllo qualità di materiale+stabilimento da MARD) e Z_NOVA_MM_MATNR_INPUT (conversione numero materiale dal formato dei lettori, controllo su MARA).

**Dimensione:** 18 + 34 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARD, MARA: C; CONVERSION_EXIT_MATN1_INPUT: B (classic API); ZNOVA_MATNR18: tipo custom.

**Chiamanti / dipendenze:** Nessun chiamante statico dei due moduli (07-usages); attributo di richiamo remoto NON verificato (SUPERATA l'affermazione «non remote-enabled»); chiamanti dinamici/RFC non visibili.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Chi chiama i moduli (scanner dei magazzinieri? commento del 2º modulo: «formato esterno degli scanner»); Comportamento di CONVERSION_EXIT_MATN1_INPUT con MATNR a 18/40 (SI long material number).

**Livello di partenza (C) — evidenza:** MARD e MARA: C1 NOT_TO_BE_RELEASED (successori noti); G2L su MARD (r. 14, 03-syntax-fugr.json). CONVERSION_EXIT_MATN1_INPUT: classicAPI B (Cloudification Repository), C1 NOT_RELEASED sul sistema, nessun successore. Livello peggiore: C.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MARD/MARA non rilasciate; conversion exit B; G2L su MARD. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (18 + 34 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-INSME | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = controllo qualità (valore del tipo di stock da confermare) | letto nel DDL (09-followup/fields-all.md) |
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
| MARA-MATNR | I_Product.Product | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |


**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10. Estratto/sintesi: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] MARD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] CONVERSION_EXIT_MATN1_INPUT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Chi chiama i moduli (scanner dei magazzinieri? commento del 2º modulo: «formato esterno degli scanner»); Comportamento di CONVERSION_EXIT_MATN1_INPUT con MATNR a 18/40 (SI long material number).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letto I_MaterialStock_2 (MatlWrhsStkQtyInMatlBaseUnit, da sommare, filtro InventoryStockType per libero e qualità): lacuna quantità chiusa. WERKS_D/LGORT_D rilasciati. Livello e percorso invariati.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CONFLITTO tra due fonti: CONVERSION_EXIT_MATN1_INPUT. Sistema (API_STATE, 04-api-state-sap-objects.json): C1 NOT_RELEASED. Cloudification Repository on_premise (CR_DISCOVER-researcher-2-api.md): classicAPI, B. Regola della skill sap-clean-core-atc (§4): per i dati di rilascio si legge il dataset per l'edizione/release del sistema (on_premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con entrambe le fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1 (un oggetto classicAPI non è rilasciato per C1 per definizione): si tiene il livello B del dataset della release, dichiarando il conflitto; livello candidato alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C per MARD/MARA.
- Remote-enabled: l'attributo di richiamo remoto dei moduli NON è verificato (TFDIR non leggibile, il file sorgente non lo riporta): SUPERATA l'affermazione «non sono remote-enabled nel sorgente letto».
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_MATERIAL

- **Oggetti:** `CLAS ZCL_NOVA_MM_MATERIAL`
- **Livello oggi → raggiungibile:** C → A — A con I_Product.ProductType; la gestione a 18 caratteri resta un rischio funzionale finché non si decide D_MATNR_LENGTH
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Chiave materiale del vecchio WMS (stabilimento 4 + materiale 18) in costruzione/scomposizione e tipo materiale (MTART da MARA).

**Dimensione:** 41 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARA: C; Tipi custom a 18 caratteri.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Se il numero materiale esteso sarà attivato (troncamento a 18 nel codice r. 33–35).

**Livello di partenza (C) — evidenza:** MARA: C1 NOT_TO_BE_RELEASED, successori I_Product…; uso dei tipi custom ZNOVA_MATNR18 / ZNOVA_DOC_KEY. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MARA non rilasciata; MATNR a 18 caratteri nel codice. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (41 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATNR | I_Product.Product | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-MTART | I_Product.ProductType | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10. Estratto/sintesi: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Se il numero materiale esteso sarà attivato (troncamento a 18 nel codice r. 33–35).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_PURCHASING

- **Oggetti:** `CLAS ZCL_NOVA_MM_PURCHASING`
- **Livello oggi → raggiungibile:** C → A — A con I_PurchaseOrderAPI01 (PurchaseOrderDate, PurchasingDocumentDeletionCode visti; chiavi PurchaseOrder e Supplier non visibili nel file)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Ordini d'acquisto aperti (non cancellati, categoria F) di un elenco di fornitori, da EKKO con FOR ALL ENTRIES.

**Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** EKKO: C; I_PurchaseOrderAPI01: C0/C1 RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Nomi dei campi chiave di I_PurchaseOrderAPI01 (il parser li omette).

**Livello di partenza (C) — evidenza:** EKKO: C1 NOT_TO_BE_RELEASED, successore I_PURCHASEORDERAPI01 (04-api-state). Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** EKKO non rilasciata. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (31 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| EKKO-EBELN | I_PurchaseOrderAPI01.PurchaseOrder (chiave) | letto nel DDL (09-followup/fields-all.md) |
| EKKO-LIFNR | I_PurchaseOrderAPI01.Supplier | letto nel DDL (09-followup/fields-all.md) |
| EKKO-BEDAT | I_PurchaseOrderAPI01.PurchaseOrderDate | letto nel DDL (09-followup/fields-all.md) |
| EKKO-LOEKZ | I_PurchaseOrderAPI01.PurchasingDocumentDeletionCode | letto nel DDL (09-followup/fields-all.md) |
| EKKO-BSTYP | non necessario: I_PurchaseOrderAPI01 contiene solo ordini d'acquisto | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [API_HUB] EKKO — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_PurchaseOrderAPI01 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Nomi dei campi chiave di I_PurchaseOrderAPI01 (il parser li omette).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti PurchaseOrder (chiave), Supplier, PurchaseOrderDate, PurchasingDocumentDeletionCode. La vista contiene solo ordini d'acquisto: il filtro BSTYP non serve. Nessuna lacuna.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Rilievo di codice: SELECT … FOR ALL ENTRIES IN @it_vendors senza guardia (r. 22–27): con it_vendors vuota SAP ignora la condizione e legge tutti gli ordini aperti (comportamento e prestazioni). Nella riscrittura usare WHERE lifnr IN (SELECT… ) / JOIN sulla vista rilasciata e trattare l'elenco vuoto esplicitamente.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_VALUATION

- **Oggetti:** `CLAS ZCL_NOVA_MM_VALUATION`
- **Livello oggi → raggiungibile:** C → A — A con I_ProductValuationBasic o viste di stock valorizzato (I_StockQuantityCurrentValue_2: StockValueInDisplayCurrency) — LACUNA: campi quantità/valore non visibili nei file; comportamento di LBKUM/SALK3 dopo NSDM da verificare
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Quantità e valore a magazzino dei materiali di un'area di valutazione, da MBEW (LBKUM, SALK3).

**Dimensione:** 29 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MBEW: C (NOT_RELEASED); I_ProductValuationBasic: RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Campi quantità e valore di I_ProductValuationBasic; Note 2206980/2238690 non lette: validità di MBEW-LBKUM/SALK3.

**Livello di partenza (C) — evidenza:** MBEW: C1 NOT_RELEASED sul sistema, nessun successore indicato; assente nel Cloudification Repository; avviso G2L (r. 23). Successore candidato: I_ProductValuationBasic (RELEASED).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MBEW non rilasciata; avviso G2L. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (29 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MBEW-MATNR | I_ProductValuationBasic.Product | letto nel DDL (09-followup/fields-all.md) |
| MBEW-BWKEY | I_ProductValuationBasic.ValuationArea | letto nel DDL (09-followup/fields-all.md) |
| MBEW-LBKUM | LACUNA reale: I_ProductValuationBasic non espone quantità valorizzata; quantità da I_MaterialStock_2 (somma) | LACUNA reale (DDL letto) |
| MBEW-SALK3 | LACUNA reale: nessun valore totale in I_ProductValuationBasic (ha StandardPrice, MovingAveragePrice); valore da I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency o quantità × prezzo | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** MBEW-LBKUM → LACUNA reale: I_ProductValuationBasic non espone quantità valorizzata; quantità da I_MaterialStock_2 (somma); MBEW-SALK3 → LACUNA reale: nessun valore totale in I_ProductValuationBasic (ha StandardPrice, MovingAveragePrice); valore da I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency o quantità × prezzo.

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MBEW — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore (I_ProductValuationBasic candidato) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Campi quantità e valore di I_ProductValuationBasic; Note 2206980/2238690 non lette: validità di MBEW-LBKUM/SALK3.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Lacuna reale confermata: I_ProductValuationBasic ha StandardPrice, MovingAveragePrice, InventoryValuationProcedure ma NON quantità né valore totale (LBKUM/SALK3). Quantità: I_MaterialStock_2 (somma); valore: I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency (visto nel file precedente) o quantità × prezzo. Copertura funzionale (valore a costo medio/standard) da confermare: A resta to_confirm per questo.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_GOODS_MVT_LIST

- **Oggetti:** `PROG ZNOVA_MM_GOODS_MVT_LIST`
- **Livello oggi → raggiungibile:** C → A — A con le due viste _2 (GoodsMovementType, MaterialBaseUnit visti; quantità e data di registrazione attesi, non visibili)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: movimenti merce di uno stabilimento per tipo movimento e periodo (join MKPF/MSEG) — audit di magazzino.

**Dimensione:** 29 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MKPF, MSEG: C; I_MaterialDocumentHeader_2/Item_2: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Parità con MB51 (ipotesi).

**Livello di partenza (C) — evidenza:** MKPF e MSEG: C1 NOT_TO_BE_RELEASED, successori I_MaterialDocumentHeader_2 e I_MaterialDocumentItem_2; avvisi G2L r. 19 e 20. Interfaccia classica (WRITE).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MKPF/MSEG non rilasciate; G2L. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (29 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (29 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** MB51 (lista documenti materiale) o app Fiori «Material Documents Overview» — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MKPF-MBLNR | I_MaterialDocumentHeader_2.MaterialDocument | letto nel DDL (09-followup/fields-all.md) |
| MKPF-MJAHR | I_MaterialDocumentHeader_2.MaterialDocumentYear | letto nel DDL (09-followup/fields-all.md) |
| MKPF-BUDAT | I_MaterialDocumentHeader_2.PostingDate | letto nel DDL (09-followup/fields-all.md) |
| MSEG-ZEILE | I_MaterialDocumentItem_2.MaterialDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| MSEG-MATNR | I_MaterialDocumentItem_2.Material | letto nel DDL (09-followup/fields-all.md) |
| MSEG-MENGE | I_MaterialDocumentItem_2.QuantityInBaseUnit (anche QuantityInEntryUnit) | letto nel DDL (09-followup/fields-all.md) |
| MSEG-MEINS | I_MaterialDocumentItem_2.MaterialBaseUnit | letto nel DDL (09-followup/fields-all.md) |
| MSEG-BWART | I_MaterialDocumentItem_2.GoodsMovementType | letto nel DDL (09-followup/fields-all.md) |
| MSEG-WERKS | I_MaterialDocumentItem_2.Plant | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MSEG — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_MaterialDocumentItem_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] MKPF — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_MaterialDocumentHeader_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Parità con MB51 (ipotesi).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti i campi: MaterialDocument, MaterialDocumentYear, PostingDate (testata e posizione), MaterialDocumentItem, Material, Plant, GoodsMovementType, QuantityInBaseUnit, MaterialBaseUnit. Mappa completa, nessuna lacuna.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_INVENTORY_LIST

- **Oggetti:** `PROG ZNOVA_MM_INVENTORY_LIST`
- **Livello oggi → raggiungibile:** C → A — A con I_Product (ProductType, ProductGroup, IsMarkedForDeletion)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: gruppi merce con materiali (MARA per tipo materiale, non cancellati) per l'inventario. Rilievo: DELETE ADJACENT DUPLICATES senza ordinamento (il commento dà la lista «ordinata per gruppo»; la SELECT non ordina).


**Dimensione:** 30 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARA: C; I_Product: C0/C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** MARA: C1 NOT_TO_BE_RELEASED, successore I_Product. Nessun errore di sintassi.


**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MARA non rilasciata; ordinamento mancante prima di DELETE ADJACENT DUPLICATES. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (30 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (30 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATKL | I_Product.ProductGroup | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-MATNR | I_Product.Product | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-MTART | I_Product.ProductType | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-LVORM | I_Product.IsMarkedForDeletion | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_MASS_CHANGE

- **Oggetti:** `PROG ZNOVA_MM_MASS_CHANGE`, `PROG ZNOVA_MM_MASS_CHANGE_TOP`
- **Livello oggi → raggiungibile:** Unknown → A — A solo se esiste un business object rilasciato di scrittura sul prodotto: NON letto → to_confirm; il batch input non è ammesso in ABAP Cloud
- **Percorso:** `ON_STACK_LEVEL_A` (era ANY_TO_RESEARCH prima delle letture 09-followup); decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report di aggiornamento del gruppo merce di un materiale tramite batch input sulla transazione MM02 (dynpro SAPLMGMM 0060/0070/4004); modalità prova di default.

**Dimensione:** 51 + 6 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MM02 (batch input): stato non letto; BDCDATA, BDCMSGCOLL: NOT_RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20 (06-versions/PROG-ZNOVA_MM_MASS_CHANGE.json).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: API_STATE della transazione MM02; BDEF rilasciato del prodotto per la scrittura del gruppo merce (nessuna lettura — SUPERATO: I_PRODUCTTP_2 letta); Modifica in massa standard che copra il bisogno.

**Livello di partenza (Unknown) — evidenza:** CALL TRANSACTION 'MM02' USING bdcdata: dipendenza da dynpro SAP; stato di rilascio della transazione MM02 NON letto (API_STATE per TRAN non tentato) → evidenza mancante. Tipi BDCDATA/BDCMSGCOLL: C1 NOT_RELEASED. Provvisorio: C. ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); dati S/4 in locale; estensione di un'applicazione S/4; nessun utente non SAP; nessun hub multi-sistema; nessuna cadenza di rilascio indipendente → on-stack. Prima di 60: STANDARD_FIRST (parità non provata), ANY_TO_REMOVED (nessuna prova di non uso), KEY_USER_LEVEL_A (nessun punto di estensione), A_RETAIN (non è A), CUSTOM_API_RELEASE (no). La scrittura rilasciata ora è evidenziata (09-followup); restano ipotesi il pacchetto ABAP Cloud (D_ABAP_CLOUD_TARGET) e il resolver non eseguito.

**Rilievi dal codice / ATC:** Batch input MM02; stato transazione non letto. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 3 | 2 | 3 | 2 | 3 | 3 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 1 | 2 | 4 | 3 | 5 | 1 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** app standard di modifica in massa dei materiali (nome non verificato): ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATKL | I_Product.ProductGroup | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-MATNR | I_Product.Product | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** API_STATE della transazione MM02; BDEF rilasciato del prodotto per la scrittura del gruppo merce (nessuna lettura); Modifica in massa standard che copra il bisogno.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** AGGIORNAMENTO DI PERCORSO. Letta I_PRODUCTTP_2 (C1 RELEASED): create/update su Product e update su tutti i nodi figli (Plant, ProductPlantStorageLocation, Valuation, MRP…). Il gruppo merce (MARA-MATKL → ProductGroup) si scrive con EML update su I_ProductTP_2: il batch input su MM02 si sostituisce. Percorso da ANY_TO_RESEARCH a ON_STACK_LEVEL_A (TO_ADAPT); non è più un caso singolo. Livello di partenza resta Unknown: API_STATE della transazione MM02 rifiutata da SAP (HTTP 400), non riprovata. Resta to_confirm: che ProductGroup sia aggiornabile (controllo campo non letto) e la parità dei dati di vista. Decisioni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Unknown con livello peggiore noto provvisorio C (CALL TRANSACTION su dynpro SAP senza API: ipotesi); l'Unknown poggia sul fatto che l'API_STATE della transazione MM02 è stato rifiutato (HTTP 400). I tipi BDCDATA/BDCMSGCOLL NON contribuiscono (criterio uniforme: Tipi DDIC (BAPI*/TLINE/RLGRAP/BDCDATA/BDCMSGCOLL…) NOT_RELEASED: criterio uniforme in tutte le unità — l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP…). SUPERATO il testo «Provvisorio: C» basato su BDCDATA.
- SUPERATO: «Mancano: BDEF rilasciato del prodotto… (nessuna lettura)» — I_PRODUCTTP_2 è stata letta (vedi aggiornamento 09-followup).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_MATERIAL_LABELS

- **Oggetti:** `PROG ZNOVA_MM_MATERIAL_LABELS`
- **Livello oggi → raggiungibile:** C → A — A con I_ProductStorageLocationBasic (chiavi Product/Plant/StorageLocation) + I_ProductDescription; stampa etichette da riprogettare (modulo/Adobe Form o app)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: etichette scaffale a colonne fisse (stampante ad aghi, 80 colonne): materiale e descrizione per stabilimento e magazzino (join MARD/MAKT).

**Dimensione:** 28 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARD: C; MAKT: C (NOT_RELEASED); I_ProductStorageLocationBasic, I_ProductDescription: RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Se la stampante ad aghi è ancora in uso (processo di magazzino).

**Livello di partenza (C) — evidenza:** MARD e MAKT: C1 (MARD NOT_TO_BE_RELEASED con successore; MAKT NOT_RELEASED, nessun successore dal sistema); G2L su MARD (r. 15). Interfaccia: WRITE a posizioni fisse.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MARD/MAKT non rilasciate; output a posizioni fisse. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (28 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (28 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |
| MARD-LGORT | I_ProductStorageLocationBasic.StorageLocation (associazione _StorageLocation) | letto nel DDL (09-followup/fields-all.md) |
| MAKT-MAKTX | I_ProductDescription.ProductDescription | letto nell'elenco campi (05-successors/I_PRODUCTDESCRIPTION.elements.txt) |
| MAKT-SPRAS | I_ProductDescription.Language | letto nell'elenco campi (05-successors/I_PRODUCTDESCRIPTION.elements.txt) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MAKT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (I_ProductDescription candidato) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] MARD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Se la stampante ad aghi è ancora in uso (processo di magazzino).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- MATNR a 18 caratteri a colonne fisse (2(18) ls_label-matnr, r. 27): aggiunta a D_MATNR_LENGTH.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità MM_MVT_TEXT_FIX

- **Oggetti:** `PROG ZNOVA_MM_MVT_TEXT_FIX`
- **Livello oggi → raggiungibile:** D → Removed — ritiro (candidato); se il decommissioning non conferma: A solo se esiste un'API rilasciata di modifica del testo del documento materiale (non letta: i documenti materiale sono immutabili per progetto, ipotesi)
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Correzione una tantum del testo di posizione (SGTXT) di un documento materiale dopo l'inventario 2010: UPDATE diretto su MSEG con checkbox di aggiornamento.

**Dimensione:** 27 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** UPDATE MSEG: D; I_MaterialDocumentItem_2: sola lettura.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Dati d'uso (SUSG) per confermare il non uso.

**Livello di partenza (D) — evidenza:** UPDATE mseg SET sgtxt (r. 22): scrittura diretta su tabella SAP (MSEG C1 NOT_TO_BE_RELEASED, successore I_MaterialDocumentItem_2 in sola lettura). Regola ATC scrittura→errore (blog SAP ATC, deduzione D); avvisi G2L su MSEG (r. 16, 22). ATC non processato: conferma pendente.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** UPDATE diretto su MSEG (D); candidato al ritiro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 3 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 2 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MSEG-SGTXT | I_MaterialDocumentItem_2.MaterialDocumentItemText (sola lettura: nessuna scrittura rilasciata letta) | letto nel DDL (09-followup/fields-all.md) |
| MSEG-MBLNR | I_MaterialDocumentItem_2.MaterialDocument | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MSEG — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_MaterialDocumentItem_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «2011-02-09 one-off correction after the inventory 2010»; nessun chiamante/transazione/SUBMIT; versione unica 2026-11-20 (caricamento in blocco, nessun segnale di manutenzione; non campionata: stesso caricamento del package, ipotesi); nessun dato SCMON/SUSG. Il sistema non dà prova di non uso.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** Dati d'uso (SUSG) per confermare il non uso.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: intestazione «one-off correction after the inventory 2010». L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità MM_PO_UPLOAD

- **Oggetti:** `PROG ZNOVA_MM_PO_UPLOAD`
- **Livello oggi → raggiungibile:** B → A — A con EML su I_PurchaseOrderTP_2 (create/update/delete, _PurchaseOrderItem) — LACUNA da confermare: aggiornamento delle righe di programmazione (date di consegna); upload da file locale non ammesso in ABAP Cloud
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: carica da file CSV del portale fornitori le nuove date di consegna su righe d'ordine d'acquisto, con BAPI_PO_CHANGE (modalità prova di default) e commit.

**Dimensione:** 73 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BAPI_PO_CHANGE: B; GUI_UPLOAD: B; BDEF I_PURCHASEORDERTP_2: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: BDEF I_PURCHASEORDERTP_2: gestione delle righe di programmazione (schedule line) non verificata; Upload file: sostituto (app di upload/abap2UI5).

**Livello di partenza (B) — evidenza:** BAPI_PO_CHANGE: classicAPI B (Cloudification Repository, CR_DISCOVER-researcher-2-api.md §1; C1 NOT_RELEASED sul sistema: NON «coerente»: CONFLITTO dichiarato (vedi correzione)); GUI_UPLOAD: classicAPI B; BAPI_TRANSACTION_COMMIT: A; strutture BAPIMEPOSCHEDULE/X: NOT_RELEASED (tipi DDIC non controllati dall'ATC). Livello peggiore B. Report classico (PARAMETERS, WRITE).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BAPI e GUI_UPLOAD classic API (B). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 3 | 2 | 3 | 2 | 3 | 3 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (73 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 1 | 2 | 4 | 3 | 5 | 1 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (73 righe) e dipendenze |
| B_KEEP_PRIVATE (resta classica, B) | 3 | 5 | 5 | 5 | 5 | 3 | 5 | livello: BAPI/FM classic API (CR); altri criteri: ipotesi dell'analisi su dimensione (73 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **B_KEEP_PRIVATE (livello B):** Valida on-premise e senza lavoro; non è la prima perché l'obiettivo è A e un BDEF rilasciato copre l'operazione (copertura da confermare: se non confermata questa diventa la scelta).
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| EKKO-EBELN | I_PurchaseOrderAPI01.PurchaseOrder (chiave) | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [API_HUB] EKKO — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_PurchaseOrderAPI01 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_PO_CHANGE — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] GUI_UPLOAD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** BDEF I_PURCHASEORDERTP_2: gestione delle righe di programmazione (schedule line) non verificata; Upload file: sostituto (app di upload/abap2UI5).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** I_PURCHASEORDERTP_2: ScheduleLine ha update, creata via PurchaseOrderItem; il controllo dei campi aggiornabili (es. delivery date) è nella BDEF base R_PurchaseOrderTP, NON letta: A resta to_confirm per questo. B_KEEP_PRIVATE resta il ripiego.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CONFLITTO tra due fonti: BAPI_PO_CHANGE e GUI_UPLOAD. Sistema (API_STATE, 04-api-state-sap-objects.json): C0/C1 NOT_RELEASED (nessun contratto C1 rilasciato). Cloudification Repository on_premise (CR_DISCOVER-researcher-2-api.md): classicAPI, B. Regola della skill sap-clean-core-atc (§4): per i dati di rilascio si legge il dataset per l'edizione/release del sistema (on_premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con entrambe le fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1 (un oggetto classicAPI non è rilasciato per C1 per definizione): si tiene il livello B del dataset della release, dichiarando il conflitto; livello candidato alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio.
- Tipi DDIC (BAPI*/TLINE/RLGRAP/BDCDATA/BDCMSGCOLL…) NOT_RELEASED: criterio uniforme in tutte le unità — l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130), il loro stato è registrato ma NON determina il livello dell'unità (né B né C); il livello viene dagli oggetti eseguibili. (BAPIMEPOSCHEDULE/X, RLGRAP).
- Livello di partenza: B con conflitto dichiarato (volumi: B).
- MATNR a 18 caratteri nel codice (ty_line-matnr c LENGTH 18, r. 14): aggiunta a D_MATNR_LENGTH.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

## Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

Aggiunta dal passo CR_ESTIMATE (A-13, skill sap-erp-clean-core-refactor in modalità estimate, bande di PATTERNS.md §13), senza nuove letture SAP: riusa il discover sopra. Stima sulla scelta primaria di ogni unità; un impegno alto non abbassa il livello. Tariffa (cleancore.personDayRate) non impostata: solo giorni persona. Somme del programma, metodo, ipotesi e attività preliminare abap2UI5 (fuori dalle unità) in docs/program/estimate/summary.md; la base di ogni intervallo è nel dossier dell'unità.

| Unità | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza |
|---|---|---|---|---|---|---|---|
| MM_MATERIAL | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| MM_PURCHASING | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| MM_STOCK_QTY | K2 · Classi e moduli di lettura → viste CDS rilasciate | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | bassa |
| MM_VALUATION | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 | bassa |
| MM_UTIL | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–7 | bassa |
| MM_GOODS_MVT_LIST | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media |
| MM_INVENTORY_LIST | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media |
| MM_MATERIAL_LABELS | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–8 | bassa |
| MM_MASS_CHANGE | K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 2 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–10 | bassa |
| MM_PO_UPLOAD | K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 1 | B → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa |
| MM_MVT_TEXT_FIX | K7 · Candidati al ritiro (decommissioning) | 1 | D → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| **Totale package** | | **13** | | | | **32,5–71** | |

