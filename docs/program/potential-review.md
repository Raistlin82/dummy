# Revisione dell'architetto del livello raggiungibile (CC_POTENTIAL_REVIEW)

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · revisione di A-02 (architetto tecnico SAP) del 2026-12-10 · **simulazione in sola lettura**: nessuna modifica in SAP né nel registro (docs/program/objects.json e units.json invariati) · skill sap-erp-clean-core-refactor (SKILL.md «Assessment target», DECISION_MATRIX.md, PATTERNS.md §2–§7, §13).

## Fonti e metodo

- **Proposta rivista:** discover e stima (docs/program/units.json, docs/program/estimate/*.md, docs/program/estimate/summary.md, schede e dossier docs/program/objects/<UNITÀ>.json/.md).
- **Letture SAP nuove (2026-12-10, fatte dal Lead con Nova ARC-1 in sola lettura):** docs/program/research/CC_POTENTIAL_REVIEW/ (README.md e 137 file grezzi: DDL .ddls.txt, BDEF, API_STATE, domini). I campi sono presi dai sorgenti DDL, non dal parser degli elementi.
- **Documentazione:** docs/program/research/CC_POTENTIAL_REVIEW-researcher.md (repository SAP/abap-atc-cr-cv-s4hc, SAP Help 2025.002, Simplification List 1511; Simplification List 2025 non leggibile).
- **Regole applicate:** per ogni unità una risposta CONFIRMED, LOWERED o TO_CONFIRM; livello sempre A o B tranne il ritiro; TO_CONFIRM solo con un vuoto reale dopo la lettura (campo, copertura, area sensibile, livello di oggi D con scrittura) e con il punto da verificare e l'impegno nell'evidenza; un D che scrive dati SAP ha come scelta primaria la scrittura rilasciata ad A con impegno e rischio alti. Il livello di oggi Unknown non rende da confermare un'unità quando la riscrittura elimina il tocco e i tocchi di arrivo sono tutti rilasciati e mappati (ipotesi H2).
- **Resolver:** runtime/resolve-plan.mjs non eseguito (A-02 non ha una shell): righe della matrice applicate a mano, come nei passi precedenti.
- **Dossier aggiornati:** tutti i 51 dossier (docs/program/objects/<UNITÀ>.md: riga «Revisione A-02», «Cosa dice SAP», «Ragionamento» con la mappa campo per campo dopo la revisione, «Opzioni», «Alternative scartate», «Decisione comune», «Dubbi») e le 51 schede (campo `review`).

## Una riga per unità

| Unità | Package | Oggetti | Oggi | Proposto | Risposta | Dopo la revisione | Motivo |
|---|---|---|---|---|---|---|---|
| LOGGER | ZNOVA | 6 | A | A | **CONFIRMED** | A | Già A: tocchi SAP solo CL_SYSTEM_UUID e CX_UUID_ERROR (C1 RELEASED) e una tabella propria; nessun successore da cercare. |
| LEGACY_MATNR_TYPES | ZNOVA | 6 | A | A | **CONFIRMED** | A | Già A: solo tipi propri ed elementi di dati SAP WERKS_D, LGORT_D (C1 RELEASED); la lunghezza a 18 è una scelta funzionale (D_MATNR_LENGTH), non di livello. |
| FI_POSTING | ZNOVA_FI | 3 | C | A | **TO_CONFIRM** | A | A con EML Post/Validate su I_JournalEntryTP (BDEF C1 RELEASED); i campi BAPI hanno tutti un campo nel parametro Post, ma il parametro D_JournalEntryPostParameter è in «conflitto» (sistema: NOT_TO_BE_RELEASED_STABLE utilizzabile in ABAP Cloud; repository: D «No API» on-premise). Nessuna B disponibile. *(aggiornato nel secondo giro)* |
| FI_CREDIT_EXPOSURE | ZNOVA_FI | 1 | C | A | **TO_CONFIRM** | A | A con I_CreditManagementAccount + somma di I_CreditExposureItem (C1 RELEASED). Categorie standard documentate (100, 200, 300, 400, 500); mappatura KNKK → categorie non documentata: ipotesi SKFOR ≈ 200 (eventualmente +400/500), SSOBL ≈ 300, da confermare sul customizing UKMCOMM_TYPES. *(aggiornato nel secondo giro)* |
| FI_CUSTOMER_ITEMS | ZNOVA_FI | 2 | Unknown | A | **CONFIRMED** | A | I_OperationalAcctgDocItem (C1 RELEASED) copre tutti i campi di BSID/BSAD; il livello di oggi Unknown dipende da BSID/BSAD, che la riscrittura elimina. |
| FI_GL_ACCOUNTS | ZNOVA_FI | 1 | C | A | **CONFIRMED** | A | SKB1/SKAT → I_GLAccountInCompanyCode / I_GLAccountText (C1 RELEASED, indicati dal sistema come successori); mappa completa. |
| FI_JOURNAL_READER | ZNOVA_FI | 1 | A | A | **CONFIRMED** | A | Già A: unica lettura su I_JournalEntry (C1 RELEASED). |
| FI_DOC_REPORT | ZNOVA_FI | 1 | C | A | **CONFIRMED** | A | BKPF/BSEG → I_JournalEntry / I_OperationalAcctgDocItem (C1 RELEASED), mappa completa; la UI passa da WRITE a abap2UI5 o RAP (D_UI_REPORTS), senza effetto sul livello. |
| FI_DUNNING_NOTES | ZNOVA_FI | 2 | D | A | **TO_CONFIRM** | A | Oggi D (UPDATE diretto di BKPF-XBLNR). A con EML Change su I_JournalEntryTP: DocumentReferenceID (xblnr1) è nel parametro Change; resta il «conflitto» sullo stato di D_JournalEntryChangeParameter (sistema NTBR-S cloud / repository D) e la modificabilità a runtime del riferimento su documenti registrati. *(aggiornato nel secondo giro)* |
| FI_OPEN_ITEMS | ZNOVA_FI | 1 | Unknown | A | **CONFIRMED** | A | BSIS → I_OperationalAcctgDocItem (C1 RELEASED), mappa completa; alternativa I_GLAccountLineItem (C0/C1 RELEASED) letta; l'Unknown di oggi sparisce con la riscrittura. |
| FI_PAYMENT_LIST | ZNOVA_FI | 1 | C | A | **CONFIRMED** | A | EXEC SQL su BKPF → SELECT su I_JournalEntry (C1 RELEASED); i 3 campi usati sono mappati; il possibile D di oggi (SQL nativo) sparisce con la riscrittura. |
| FI_VENDOR_AGING | ZNOVA_FI | 1 | Unknown | A | **CONFIRMED** | A | BSIK/BSAK → I_OperationalAcctgDocItem (C1 RELEASED); DueCalculationBaseDate e CashDiscount1Days riproducono ZFBDT + ZBD1T; l'Unknown di oggi sparisce con la riscrittura. |
| FI_YEAR_END_CLOSE | ZNOVA_FI | 1 | C | A | **TO_CONFIRM** | A | Successore cambiato: i documenti parcheggiati hanno una vista rilasciata dedicata (I_ParkedOplAcctgDocument, A nel repository) al posto di I_JournalEntry, la cui documentazione non cita i parcheggiati. Vuoto reale: campi e API_STATE di I_ParkedOplAcctgDocument non letti sul sistema (mappa per nomi attesi). *(aggiornato nel secondo giro)* |
| MM_STOCK_QTY | ZNOVA_MM | 2 | C | A | **CONFIRMED** | A | EXEC SQL su MARD → somma di I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType '01' (valore ora confermato nel dominio NSDM_LBBSA); vista C1 RELEASED. |
| MM_UTIL | ZNOVA_MM | 1 | C | A | **TO_CONFIRM** | A | Stock coperto (I_MaterialStock_2 '01'/'02'). Conversione del numero materiale: nessun successore A (nessuna classe/funzione di conversione rilasciata; BADI_MATN1 è un punto di estensione, non un'API di conversione); ripiego B: CONVERSION_EXIT_MATN1_INPUT è classicAPI B nel repository, in «conflitto» con il sistema (C1 NOT_RELEASED). Primaria A con template ALPHA = IN se il formato lo permette, altrimenti A consumer + B wrapper. *(aggiornato nel secondo giro)* |
| MM_MATERIAL | ZNOVA_MM | 1 | C | A | **CONFIRMED** | A | MARA → I_Product (C1 RELEASED): Product e ProductType letti; la chiave a 18 caratteri dipende da D_MATNR_LENGTH, non dal livello. |
| MM_PURCHASING | ZNOVA_MM | 1 | C | A | **CONFIRMED** | A | EKKO → I_PurchaseOrderAPI01 (C0/C1 RELEASED), mappa completa; se «aperto» va a livello posizione, I_PurchaseOrderItemAPI01 (rilasciata) ha i campi. |
| MM_VALUATION | ZNOVA_MM | 1 | C | A | **TO_CONFIRM** | A | MBEW → viste rilasciate: Product e ValuationArea coperti; vuoto reale su MBEW-SALK3 (valore totale valorizzato: nessun campo equivalente letto, solo StockValueInDisplayCurrency calcolato in I_StockQuantityCurrentValue_2) e su LBKUM (quantità valorizzata da ricostruire sommando I_MaterialStock_2). |
| MM_GOODS_MVT_LIST | ZNOVA_MM | 1 | C | A | **CONFIRMED** | A | MKPF/MSEG → I_MaterialDocumentHeader_2 / I_MaterialDocumentItem_2 (C1 RELEASED), mappa completa. |
| MM_INVENTORY_LIST | ZNOVA_MM | 1 | C | A | **CONFIRMED** | A | MARA → I_Product (C1 RELEASED): ProductGroup, Product, ProductType, IsMarkedForDeletion. |
| MM_MASS_CHANGE | ZNOVA_MM | 2 | Unknown | A | **CONFIRMED** | A | Batch input su MM02 → EML update di I_ProductTP_2 (C0/C1 RELEASED): ProductGroup non è readonly nella BDEF base; l'Unknown di oggi (MM02) sparisce con la riscrittura. |
| MM_MATERIAL_LABELS | ZNOVA_MM | 1 | C | A | **TO_CONFIRM** | A | MARD/MAKT → I_ProductStorageLocationBasic / I_ProductDescription (C1 RELEASED): campi coperti. Vuoto reale sull'uscita: la stampa a colonne fisse su stampante ad aghi (WRITE/spool) non ha una strada rilasciata letta in ABAP Cloud. |
| MM_MVT_TEXT_FIX | ZNOVA_MM | 1 | D | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (da confermare: update ( features : instance, precheck ) su documenti registrati)) | Candidato al ritiro confermato (correzione una tantum del 2011, UPDATE diretto su MSEG): va al decommissioning (D_USAGE_DATA). Se mantenuto: A con EML update di I_MaterialDocumentItemTP (testo di posizione aggiornabile, controllo a runtime da provare). |
| MM_PO_UPLOAD | ZNOVA_MM | 1 | B | A | **CONFIRMED** | A | BAPI_PO_CHANGE (B) → EML update su I_PurchaseOrdScheduleLineTP_2 (C1 RELEASED): ScheduleLineDeliveryDate (= eindt) aggiornabile, chiavi coperte; GUI_UPLOAD → upload abap2UI5 (D_UI_REPORTS). |
| SD_CHECK_ORDER_EXIT | ZNOVA_SD | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (da confermare: stato di rilascio della BAdI SD_SLS_CHECK_BEFORE_SAVE non letto)) | Candidato al ritiro confermato: la user exit MV45AFZZ non chiama il modulo (where-used); va al decommissioning (D_USAGE_DATA). Se mantenuto: A con I_Customer.OrderIsBlockedForCustomer; il punto d'aggancio (BAdI SD_SLS_CHECK_BEFORE_SAVE) non è controllato (lettura HTTP 400). |
| SD_ORDER_PRICE_RFC | ZNOVA_SD | 2 | C | A | **TO_CONFIRM** | A | La logica (VBAK/KONV → I_SalesDocument + elementi di prezzo C1 RELEASED) è coperta campo per campo; il punto aperto è l'interfaccia esposta: una RFC verso il middleware dell'e-shop non si crea in ABAP Cloud e il consumatore esterno deve accettare un servizio rilasciato (D_RFC_CONSUMERS). |
| SD_ORDER_DAO | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK/VBAP → I_SalesDocument / I_SalesDocumentItem (C1 RELEASED); la firma con i tipi VBAK/VBAP si riprogetta sulle viste (nessun chiamante statico). |
| SD_ORDER_READER | ZNOVA_SD | 1 | A | A | **CONFIRMED** | A | Già A: unica lettura su I_SalesDocumentItem (C1 RELEASED). |
| SD_ORDER_API | ZNOVA_SD | 1 | B | A | **CONFIRMED** | A | BAPI_SALESORDER_CHANGE e READ_TEXT (B) → EML su I_SalesOrderTP: PurchaseOrderByCustomer aggiornabile; nota 0001 letta con READ BY _Text su I_SalesOrderTextTP (C1 RELEASED): la lacuna dei testi è chiusa. |
| SD_CUSTOMER | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | KNA1 → I_Customer (C0/C1 RELEASED): tutti i campi usati hanno un campo (OrderIsBlockedForCustomer, PostingIsBlocked…). |
| SD_DOC_FLOW | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBFA → I_SDDocumentMultiLevelProcFlow (C1 RELEASED, cloud), mappa completa; l'alternativa monolivello I_SDDocumentProcessFlow è solo key user e resta scartata. |
| SD_PRICING | ZNOVA_SD | 2 | C | A | **CONFIRMED** | A | VBAK/KONV → I_SalesDocument + I_SalesDocItemPricingElement (C1 RELEASED): KPOSN, KSCHL, KWERT, KINAK coperti; il join per KNUMV si riscrive per numero documento di vendita. |
| SD_TOP_CUSTOMERS | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK → I_SalesDocument (C1 RELEASED), mappa completa; l'hint Oracle sparisce. |
| SD_BILLING_RUN | ZNOVA_SD | 2 | D | A | **TO_CONFIRM** | A | Oggi D. VBRK-ZUONR non è scrivibile con API rilasciate (AssignmentReference readonly) e nessuna BAdI rilasciata della fatturazione riguarda l'assegnazione (secondo giro): resta una sola strada A, l'assegnazione sulla posizione cliente del documento contabile (EML Change su I_JournalEntryTP, «conflitto» sul parametro); lo scopo di business va confermato. *(aggiornato nel secondo giro)* |
| SD_CREDIT_CHECK | ZNOVA_SD | 1 | C | A | **TO_CONFIRM** | A | A con I_CreditManagementAccount + somma di I_CreditExposureItem e application job (C1 RELEASED). Categorie standard documentate; mappatura non documentata: ipotesi SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100 (+400/500) — totale = somma delle categorie non statistiche; da confermare sul customizing. *(aggiornato nel secondo giro)* |
| SD_DELIVERY_DUE | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAP/VBUP → I_SalesDocumentItem (C1 RELEASED): ABGRU e LFSTA hanno un campo diretto. |
| SD_ORDER_ENTRY | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK → I_SalesDocument (C1 RELEASED); dynpro 0100 → abap2UI5 o RAP (D_UI_REPORTS). |
| SD_ORDER_MONITOR | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK/KNA1 → I_SalesDocument / I_Customer (C1 RELEASED); CL_SALV_TABLE (non rilasciata) → abap2UI5 o RAP. |
| SD_ORDER_STATUS | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK/VBUK/VBUP → I_SalesDocument / I_SalesDocumentItem (C1 RELEASED): GBSTK, LFSTK, GBSTA hanno campi diretti. |
| SD_ORDER_UPLOAD | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | BAPI_SALESORDER_CREATEFROMDAT2 (C) → EML create su I_SalesOrderTP/_Item/_ScheduleLine (C1 RELEASED): tutti i campi passati alla BAPI hanno un campo; GUI_UPLOAD → upload abap2UI5. |
| SD_OUTPUT_MONITOR | ZNOVA_SD | 1 | C | A | **TO_CONFIRM** | A | Non più caso singolo con Output Control: CL_APOC_OUTPUT_REQUEST_API (A) per documento, stato 5 = Errore. Vuoti reali: valori di APOC_I_OBJ_TYPE non trovati nemmeno in documentazione; il controllo autorizzativo dipende dalla BAdI APOC_AUTHORITY, non presente nel repository dei rilasciati; NAST non visto. *(aggiornato nel secondo giro)* |
| SD_PRICE_LIST | ZNOVA_SD | 2 | C | A | **CONFIRMED** | A | MARA → I_Product (C1 RELEASED): Product e CreationDate; ZNOVA_PRCACHE è tabella propria; download → abap2UI5. |
| SD_PRICING_REPORT | ZNOVA_SD | 1 | C | A | **CONFIRMED** | A | VBAK/KONV → I_SalesDocument + elementi di prezzo (C1 RELEASED): KSCHL, KBETR, KWERT coperti. |
| OB_EDI_CATALOGUE | ZNOVA_OBSOLETE | 5 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (lacuna A004 chiusa; GUI_DOWNLOAD → download abap2UI5)) | Candidato al ritiro confermato (portale spento nel 2019 secondo il commento): decommissioning. Se mantenuto: A, ora senza lacune di lettura — la chiave A004 è coperta da I_SlsPrcgCndnRecdValidityTP_2 (C1 RELEASED). |
| OB_OLD_PRICING | ZNOVA_OBSOLETE | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A) | Candidato al ritiro confermato (sostituito nel 2017 da ZCL_NOVA_SD_PRICING secondo il commento): decommissioning. Se mantenuto: A con gli elementi di prezzo rilasciati (mappa completa). |
| OB_UNUSED_RFC | ZNOVA_OBSOLETE | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (tipo di stock '01' confermato)) | Candidato al ritiro confermato, ma solo dopo D_RFC_CONSUMERS: è una RFC verso il vecchio WMS (ACME_WMS_OLD) e un'interfaccia esposta non si ritira sul solo livello di estensibilità. Se mantenuto: A con I_MaterialStock_2, InventoryStockType '01' ora confermato. |
| OB_KONV_FIX_2014 | ZNOVA_OBSOLETE | 1 | D | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (da confermare: controllo dei campi di _PricingElement non letto)) | Candidato al ritiro confermato (riparazione una tantum del 2014, UPDATE diretto su KONV): decommissioning. Se mantenuto: A con scrittura degli elementi di prezzo tramite I_SalesOrderTP (_PricingElement), campi aggiornabili non letti. |
| OB_MATNR_CONVERT | ZNOVA_OBSOLETE | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A) | Candidato al ritiro confermato (catalogo marketing 2002): decommissioning. Se mantenuto: A con I_Product.ProductOldID (C0/C1 RELEASED). |
| OB_MIGRATION_1999 | ZNOVA_OBSOLETE | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (semantica AddressSearchTerm1 da confermare)) | Candidato al ritiro confermato (mappatura della migrazione 1999): decommissioning. Se mantenuto: A con I_Customer (AddressSearchTerm1, semantica di SORTL da confermare). |
| OB_STATUS_REPAIR | ZNOVA_OBSOLETE | 1 | C | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A) | Candidato al ritiro confermato (strumento di supporto del 2003): decommissioning. Se mantenuto: A con I_SalesDocument.OverallSDProcessStatus (campo diretto). |
| OB_TEST_JSB | ZNOVA_OBSOLETE | 1 | Unknown | Ritirato | **CONFIRMED** | Ritirato (candidato; se mantenuto A (nessun tocco SAP; livello da misurare con l'ATC)) | Candidato al ritiro confermato (programma di prova, nessun tocco SAP): decommissioning. Se mantenuto: A o B secondo l'ATC (nessun oggetto SAP usato). |

## Unità da confermare: il punto e l'impegno nell'evidenza

- **FI_POSTING** (A): Conflitto sullo stato di D_JournalEntryPostParameter / D_JournalEntryPostGLItemP / D_JournalEntryPostCurrencyAmtP: provare che una classe in versione ABAP for Cloud Development nel pacchetto di D_ABAP_CLOUD_TARGET che chiama MODIFY ENTITIES OF I_JournalEntryTP … EXECUTE Post (e Validate) passi controllo di sintassi e ATC con la variante di Clean Core (decisione comune D_JE_ACTION_PARAMS). Definizione dei tipi tabella ZNOVA_TT_ACCGL / ZNOVA_TT_ACCCR e campi BAPI effettivamente valorizzati dal modulo (sorgente del modulo non nella copia locale). — *Evidenza:* Evidenza da produrre in CRW_APPROVE/plan: esito del controllo di sintassi e dell'ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, risultato con complete=true) su una classe di prova; mappa dei campi realmente usati dal modulo. *(aggiornato nel secondo giro)*
- **FI_CREDIT_EXPOSURE** (A): Confermare sul customizing del cliente (Define Liability Categories / UKMCOMM_TYPES) l'ipotesi SKFOR ≈ 200 (eventualmente +400/500) e SSOBL ≈ 300, e le categorie statistiche; FSCM attivo; KKBER → CreditSegment. — *Evidenza:* Evidenza da produrre: lettura del customizing UKMCOMM_TYPES (e testi) sul sistema di sviluppo e conferma del responsabile credito; tabella KKBER → CreditSegment approvata. *(aggiornato nel secondo giro)*
- **FI_DUNNING_NOTES** (A): Conflitto sullo stato di D_JournalEntryChangeParameter / D_JournalEntryChangeAPARItemP: prova di sintassi e ATC su una classe ABAP Cloud che esegue l'azione Change (decisione comune D_JE_ACTION_PARAMS). Modificabilità di DocumentReferenceID su documenti già registrati (regole di modifica dei documenti del customizing FI) e scopo della marcatura «DUN<data>» rispetto alla cronologia standard dei solleciti (team incassi). — *Evidenza:* Evidenza: esito sintassi/ATC della classe di prova; prova in sviluppo di Change su un documento registrato; conferma scritta del team incassi sullo scopo della marcatura. *(aggiornato nel secondo giro)*
- **FI_YEAR_END_CLOSE** (A): Leggere sul sistema S4H DDL e API_STATE di I_ParkedOplAcctgDocument (campi attesi: CompanyCode, FiscalYear, AccountingDocument, AccountingDocumentType, DocumentDate, utente che ha parcheggiato) e confermare che copra BKPF con BSTAT = 'V'. — *Evidenza:* Evidenza: SAPRead della DDLS I_ParkedOplAcctgDocument e del suo API_STATE su S4H; mappa campo per campo aggiornata. *(aggiornato nel secondo giro)*
- **MM_UTIL** (A): Sostituto rilasciato della conversione CONVERSION_EXIT_MATN1_INPUT: equivalenza del template di stringa ALPHA = IN con il formato del numero materiale del sistema (customizing del formato, non letto) e con D_MATNR_LENGTH; altrimenti A consumer + B wrapper (la conversion exit è classicAPI per il Cloudification Repository, NOT_RELEASED sul sistema: conflitto). Chiamanti dei moduli (scanner dei magazzinieri?) e attributo remote-enabled: se sono chiamati via RFC, l'interfaccia è un asse di integrazione a parte. — *Evidenza:* Evidenza: lettura del customizing del formato del numero materiale e test di conversione su un campione di codici degli scanner; censimento dei chiamanti. *(aggiornato nel secondo giro)*
- **MM_VALUATION** (A): MBEW-SALK3: equivalenza di I_StockQuantityCurrentValue_2.StockValueInDisplayCurrency (vista con parametro di valuta; DDL completo e parametri non letti) con il valore valorizzato della valutazione. MBEW-LBKUM: somma di I_MaterialStock_2 sui tipi di stock valorizzati; area di valutazione = stabilimento (BWKEY → Plant: ipotesi da verificare sul customizing). — *Evidenza:* Evidenza: lettura della DDLS I_StockQuantityCurrentValue_2 (parametri e calcolo) e confronto sui dati di sviluppo con MBEW per un campione di materiali.
- **MM_MATERIAL_LABELS** (A): Canale di stampa delle etichette in ABAP Cloud: popup di stampa del browser dell'addon abap2UI5 ui-toolkit (non verificato per spool/etichette) o output management/moduli; e se la stampante ad aghi è ancora in uso. — *Evidenza:* Evidenza: prova di stampa in sviluppo con il canale scelto e conferma del processo di magazzino.
- **SD_ORDER_PRICE_RFC** (A): Consumatore esterno (middleware e-shop): accetta un servizio rilasciato (RAP, OData) al posto della RFC? Attributo remote-enabled del modulo non verificato. Livello di integrazione dell'interfaccia esposta (nota 3690029), asse separato dal livello di estensibilità. — *Evidenza:* Evidenza: censimento dei consumatori (SM59, log RFC, owner e-shop) e accordo scritto sul cambio d'interfaccia.
- **SD_BILLING_RUN** (A): Campo mancante: scrittura di VBRK-ZUONR (I_BillingDocumentTP.AssignmentReference readonly). Da verificare: lo scopo di business (assegnazione usata in contabilità clienti, cioè sulla partita, o solo sulla fattura SD?). Se lo scopo è contabile: EML Change su I_JournalEntryTP (_APARItems.AssignmentReference, dzuonr) con lo stesso «conflitto» sul parametro di Change (D_JE_ACTION_PARAMS). — *Evidenza:* Evidenza: conferma scritta del responsabile fatturazione/contabilità clienti sullo scopo del campo; prova in sviluppo della variante scelta; se nessuna variante regge, il trade-off si decide in CRW_APPROVE. *(aggiornato nel secondo giro)*
- **SD_CREDIT_CHECK** (A): Confermare sul customizing (Define Liability Categories / UKMCOMM_TYPES) l'ipotesi SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100 (+400/500), o direttamente l'equivalenza del totale con la somma delle categorie non statistiche; FSCM attivo; KKBER → CreditSegment. — *Evidenza:* Evidenza: lettura del customizing UKMCOMM_TYPES; confronto dei totali con il credit management in sviluppo; conferma del responsabile credito. *(aggiornato nel secondo giro)*
- **SD_OUTPUT_MONITOR** (A): D_OUTPUT_MGMT: Output Control attivo per ordini e fatture (non NAST). Lettura sul sistema dei valori di APOC_I_OBJ_TYPE per ordine e fattura e prova che l'API restituisca le posizioni (implementazione SAP della BAdI APOC_AUTHORITY per quelle applicazioni; la BAdI non risulta rilasciata) — nota 2791338 da leggere. — *Evidenza:* Evidenza: configurazione dell'output (Output Control attivo per ordini e fatture) confermata da Basis/processo; lettura di APOC_I_OBJ_TYPE; prova in sviluppo su un documento con output in errore. *(aggiornato nel secondo giro)*

La conferma e il trade-off li fa il programma Clean Core che nasce dall'analisi, in CRW_APPROVE. Nessuna di queste unità scende a C o D per il dubbio.

## «Conflitto» sui parametri di I_JournalEntryTP (FI_POSTING, FI_DUNNING_NOTES, variante contabile di SD_BILLING_RUN)

- **Fonte 1 — sistema S4H (API_STATE, 2026-12-10):** D_JournalEntryPostParameter, D_JournalEntryPostGLItemP, D_JournalEntryPostCurrencyAmtP, D_JournalEntryChangeParameter, D_JournalEntryChangeAPARItemP = C1 NOT_TO_BE_RELEASED_STABLE con useInSAPCloudPlatform=true; D_JournalEntryReverseParameter = C1 RELEASED; BDEF e vista I_JournalEntryTP = C1 RELEASED (docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRY*.api-state.json, I_JOURNALENTRYTP.ddls.api-state.json).
- **Fonte 2 — repository degli oggetti rilasciati SAP/abap-atc-cr-cv-s4hc (ricercatore, §1):** D_JOURNALENTRYPOSTPARAMETER / D_JOURNALENTRYCHANGEPARAMETER (e figlie) notToBeReleasedStable = livello D «No API» on-premise; BAPI_ACC_DOCUMENT_POST notToBeReleased (C); BAPI_ACC_DOCUMENT_REV_POST classicAPI (B).
- **Come è trattato:** non risolto in silenzio. Il livello resta A da confermare (nessuna B esiste per registrare o modificare; l'azione è nella BDEF rilasciata); la scelta va alla nuova decisione comune **D_JE_ACTION_PARAMS** (prova di sintassi e ATC su una classe ABAP Cloud). La nota 3627152 non aiuta: fornisce file per Note Analyzer e correzioni ai check ATC Clean Core, non stati di rilascio.

## Livello raggiungibile dopo la revisione, per area

| Area | A confermato (unità / oggetti) | A da confermare (unità / oggetti) | B | Ritirato, candidato (unità / oggetti) | Totale (unità / oggetti) |
|---|---|---|---|---|---|
| Trasversale (LOGGER, LEGACY_MATNR_TYPES) | 2 / 12 | 0 / 0 | 0 / 0 | 0 / 0 | 2 / 12 |
| FI (contabilità) | 7 / 8 | 4 / 7 | 0 / 0 | 0 / 0 | 11 / 15 |
| MM (materiali) | 7 / 9 | 3 / 3 | 0 / 0 | 1 / 1 | 11 / 13 |
| SD (vendite) | 14 / 16 | 4 / 6 | 0 / 0 | 1 / 1 | 19 / 23 |
| OB (obsoleti) | 0 / 0 | 0 / 0 | 0 / 0 | 8 / 12 | 8 / 12 |
| **Totale** | **30 / 45** | **11 / 16** | **0 / 0** | **10 / 14** | **51 / 75** |

## Livello raggiungibile dopo la revisione, per package (oggetti per livello)

Conteggio per package **dell'oggetto** (docs/program/objects.json): la tabella ZNOVA_PRCACHE è nel package ZNOVA ma appartiene all'unità SD_PRICE_LIST (A confermato).

| Package | A (confermato) | A (da confermare) | A totale | B | C | D | Ritirato (candidato) | Totale oggetti |
|---|---|---|---|---|---|---|---|---|
| ZNOVA | 13 | 0 | 13 | 0 | 0 | 0 | 0 | 13 |
| ZNOVA_FI | 8 | 7 | 15 | 0 | 0 | 0 | 0 | 15 |
| ZNOVA_MM | 9 | 3 | 12 | 0 | 0 | 0 | 1 | 13 |
| ZNOVA_SD | 15 | 6 | 21 | 0 | 0 | 0 | 1 | 22 |
| ZNOVA_OBSOLETE | 0 | 0 | 0 | 0 | 0 | 0 | 12 | 12 |
| **Totale** | **45** | **16** | **61** | **0** | **0** | **0** | **14** | **75** |

ZNOVA_STR (struttura) e ZNOVA_TOOLS (escluso) non hanno oggetti nel perimetro. Rispetto alla proposta (A 41 unità / 61 oggetti, Ritirato 10 / 14) il livello raggiungibile non cambia: nessuna unità abbassata; 11 unità (16 oggetti) restano A con un punto da verificare.

## Casi singoli e decisioni comuni

- **Casi singoli dopo la revisione: nessuno.** SD_OUTPUT_MONITOR (unico caso singolo del discover) esce dal caso singolo: con D_OUTPUT_MGMT = OUTPUT_CONTROL esiste una lettura rilasciata (CL_APOC_OUTPUT_REQUEST_API) e la strada è on-stack A; resterebbe caso singolo solo con KEEP_NAST (nessuna fonte rilasciata né classic API).
- **Nuova decisione D_JE_ACTION_PARAMS** (FI_POSTING, FI_DUNNING_NOTES, SD_BILLING_RUN se la variante è contabile): accettare EML Post/Change su I_JournalEntryTP come A dopo la prova di sintassi e ATC; raccomandazione ACCEPT_A_AFTER_PROBE; decide A-02 con la governance Clean Core del cliente e il responsabile contabilità.
- **D_CREDIT_MGMT aggiornata:** FSCM unica opzione con obiettivo A/B (KNKK non è un'opzione di S/4HANA: Simplification List 1511); la decisione deve chiudere la corrispondenza delle categorie di esposizione (UKMCOMM_TYPES) per FI_CREDIT_EXPOSURE e SD_CREDIT_CHECK.
- **D_OUTPUT_MGMT aggiornata:** raccomandazione OUTPUT_CONTROL con SD_OUTPUT_MONITOR in wave; superata la nota «caso singolo in entrambi i casi».
- **Note aggiunte (campo reviewCC_POTENTIAL_REVIEW):** D_RFC_CONSUMERS (SD_ORDER_PRICE_RFC, OB_UNUSED_RFC), D_UI_REPORTS (canale di stampa per MM_MATERIAL_LABELS), D_MATNR_LENGTH (conversione MATN1 di MM_UTIL). D_ABAP_CLOUD_TARGET e D_USAGE_DATA invariate.
- Ogni unità non ritirata entra in wave dopo D_ABAP_CLOUD_TARGET e le decisioni indicate nel suo dossier; i 10 candidati al ritiro vanno al decommissioning (D_USAGE_DATA).

## Lacune chiuse dalle letture di questo passo

- SD_ORDER_API: testo 0001 → I_SalesOrderTextTP (LongTextID, Language, LongText) — lacuna TLINE-TDLINE chiusa.
- MM_STOCK_QTY, MM_UTIL, OB_UNUSED_RFC: valori del tipo di stock '01' (libero) e '02' (controllo qualità) confermati (dominio NSDM_LBBSA).
- MM_MASS_CHANGE: ProductGroup aggiornabile in I_ProductTP_2; MM_PO_UPLOAD: ScheduleLineDeliveryDate aggiornabile; MM_MVT_TEXT_FIX (se mantenuto): MaterialDocumentItemText aggiornabile.
- OB_EDI_CATALOGUE (se mantenuto): chiave A004 coperta da I_SlsPrcgCndnRecdValidityTP_2.
- FI_YEAR_END_CLOSE: BSTAT 'V' = documento parcheggiato → AccountingDocumentCategory (resta la copertura delle righe).
- FI_POSTING: campi BAPIACHE09/ACGL09/ACCR09 → D_JournalEntryPostParameter/_GLItems/_CurrencyAmount (resta il conflitto sullo stato).
- SD_DOC_FLOW: I_SDDocumentProcessFlow solo key user: resta la vista multilivello.

## Effetto sulla stima

Nessun intervallo della stima (docs/program/estimate/summary.md) è cambiato in questo passo. Da rivedere in CRW_APPROVE: SD_BILLING_RUN (5–12 gg) può crescere se la scrittura si sposta sul documento contabile; SD_OUTPUT_MONITOR (4–12 gg) esce dal caso singolo e va stimato come riscrittura on-stack dopo D_OUTPUT_MGMT.

## Ipotesi e punti non controllati di questo passo

- **ASSUMPTION** — H1 — Conflitto sui parametri di I_JournalEntryTP: il livello raggiungibile di FI_POSTING e FI_DUNNING_NOTES resta A da confermare (la prova è sintassi + ATC su una classe ABAP Cloud, decisione D_JE_ACTION_PARAMS); nessuna B esiste.
- **ASSUMPTION** — H2 — Un livello di oggi Unknown o D non rende da confermare un'unità quando la riscrittura elimina quel tocco e i tocchi di arrivo sono tutti rilasciati e mappati (FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, FI_PAYMENT_LIST, MM_STOCK_QTY, MM_MASS_CHANGE).
- **ASSUMPTION** — H3 — I 10 candidati al ritiro sono risposti CONFIRMED come candidati al decommissioning (segnale di non uso, non ritiro provato), con il livello «se mantenuto» nel dossier.
- **ASSUMPTION** — H4 — FI_POSTING: i nomi dei campi BAPIACHE09/BAPIACGL09/BAPIACCR09 sono quelli della struttura standard (non riletta) e i campi realmente valorizzati dal modulo non sono visibili (sorgente non nella copia locale).
- **ASSUMPTION** — H5 — MM_STOCK_QTY e MM_UTIL: MARD-LABST equivale alla somma di I_MaterialStock_2 con InventoryStockType '01' e InventorySpecialStockType vuoto (sola scorta propria).
- **ASSUMPTION** — H6 — SD_BILLING_RUN: variante primaria = assegnazione sulla posizione cliente del documento contabile della fattura (EML Change su I_JournalEntryTP), perché VBRK-ZUONR non è scrivibile con API rilasciate; lo scopo di business va confermato.
- **ASSUMPTION** — H7 — MM_UTIL: CONVERSION_EXIT_MATN1_INPUT sostituita in ABAP Cloud con il template ALPHA = IN (numeri materiale non lessicografici); ripiego A consumer + B wrapper.
- **ASSUMPTION** — H8 — D_CREDIT_MGMT: KNKK (FI-AR-CR) non è un obiettivo in S/4HANA (Simplification List 1511); FSCM è l'unica opzione con obiettivo A/B.
- **ASSUMPTION** — H9 — SD_OUTPUT_MONITOR non è più un caso singolo se D_OUTPUT_MGMT = OUTPUT_CONTROL; con KEEP_NAST resterebbe caso singolo.
- **ASSUMPTION** — H10 — Gli intervalli della stima non cambiano in questo passo; SD_BILLING_RUN e SD_OUTPUT_MONITOR si rivedono in CRW_APPROVE.
- **NOT_CHECKED** — Contenuto del customizing UKMCOMM_TYPES (categorie di esposizione e flag statistical_val) e della tabella APOC_I_OBJ_TYPE (tipi oggetto applicativo di Output Control): letture di dati di tabella non fatte.
- **NOT_CHECKED** — DDL completi non letti: I_JournalEntry (copertura dei documenti parcheggiati), I_StockQuantityCurrentValue_2 (parametri e calcolo del valore), I_JournalEntryTP (chiavi dell'istanza).
- **NOT_CHECKED** — Controllo a runtime degli aggiornamenti EML (features : instance, precheck) su I_ProductTP_2, I_MaterialDocumentTP, I_SalesOrderTP, e regole di modifica dei documenti FI per DocumentReferenceID: non verificabili in lettura statica.
- **NOT_CHECKED** — Stato di rilascio della BAdI SD_SLS_CHECK_BEFORE_SAVE (HTTP 400) e di I_NASTOUTPUTMESSAGE (HTTP 400, probabilmente inesistente).
- **NOT_CHECKED** — Punto di estensione rilasciato della fatturazione per valorizzare l'assegnazione alla creazione della fattura (SD_BILLING_RUN): non cercato.
- **NOT_CHECKED** — ID dei Simplification Item per la 2025 (Simplification List 2025 non leggibile): citate fonti precedenti e le note 2270544, 2267140 (non lette).
- **NOT_CHECKED** — Resolver runtime/resolve-plan.mjs non eseguito (nessuna shell per A-02): righe della matrice delle decisioni applicate a mano.
- **ASSUMPTION** — H11 — FI_CREDIT_EXPOSURE e SD_CREDIT_CHECK: mappatura KNKK → categorie di esposizione standard (SAP Help «Liability Categories», 2025 FPS02): SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100, con 400/500 attribuiti al valore di vendita (SAUFT); mappatura non documentata da SAP, da confermare sul customizing del cliente.
- **ASSUMPTION** — H12 — FI_YEAR_END_CLOSE: successore primario I_ParkedOplAcctgDocument (vista rilasciata dei documenti parcheggiati, repository SAP); nomi dei campi attesi, DDL e API_STATE non letti sul sistema; I_JournalEntry con AccountingDocumentCategory = 'V' resta alternativa.
- **ASSUMPTION** — H13 — MM_UTIL: ripiego A consumer + B wrapper su CONVERSION_EXIT_MATN1_INPUT, classicAPI B nel repository ma C1 NOT_RELEASED sul sistema («conflitto» dichiarato); BADI_MATN1 non è un'API di conversione.
- **NOT_CHECKED** — Valori di APOC_I_OBJ_TYPE e BAdI APOC_AUTHORITY (non nel repository dei rilasciati): il risultato di CL_APOC_OUTPUT_REQUEST_API per ordini e fatture non è provato; nota 2791338 non letta.
- **NOT_CHECKED** — Nessuna fonte SAP risolve il «conflitto» sui parametri Post/Change di I_JournalEntryTP (secondo giro: solo il testo del contratto C1; repository riverificato solo per private_cloud).

## Rilievi

Nessun testo nei dati letti (sorgenti, DDL, BDEF, risposte degli strumenti e del ricercatore) chiede di fare qualcosa: nessuna istruzione incorporata rilevata. Resta valido il rilievo del discover su ZNOVA_USAGE_DRIVER / job NOVA_USAGE_* (dati d'uso da leggere escludendoli, D_USAGE_DATA).

## Aggiornamento dopo il secondo giro del ricercatore (docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

Nessuna risposta cambia: le 11 unità da confermare restano TO_CONFIRM ad A, le altre restano CONFIRMED. Cambiano successori, mappe e punti da verificare:
- **FI_POSTING, FI_DUNNING_NOTES:** nessun documento SAP conferma EML su Post/Change con parametri «notToBeReleasedStable»; citato solo il testo del contratto C1 (ABENABAP_RELEASE_CONTRACTS). Il «conflitto» resta; in D_JE_ACTION_PARAMS si consiglia ora ASK_SAP in parallelo alla prova.
- **FI_YEAR_END_CLOSE:** il successore primario passa a I_ParkedOplAcctgDocument (vista rilasciata dei parcheggiati); la documentazione di I_JournalEntry non cita i parcheggiati. Il punto da verificare diventa la lettura su S4H del DDL e dello stato della nuova vista.
- **MM_UTIL:** CONVERSION_EXIT_MATN1_INPUT è classicAPI B nel repository («conflitto» con il sistema, C1 NOT_RELEASED): il ripiego A consumer + B wrapper è dichiarato tra le opzioni; nessuna API di conversione rilasciata (BADI_MATN1 è un punto di estensione).
- **FI_CREDIT_EXPOSURE, SD_CREDIT_CHECK:** categorie standard documentate (100, 200, 300, 400, 500); la mappatura KNKK → categorie è un'ipotesi (SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100, 400/500 ambigue) da confermare sul customizing.
- **SD_BILLING_RUN:** nessuna BAdI rilasciata della fatturazione per il numero di assegnazione: resta solo la variante contabile (EML Change su I_JournalEntryTP); se lo scopo è il campo della fattura SD, nessuna strada A o B trovata → trade-off in CRW_APPROVE.
- **SD_OUTPUT_MONITOR:** APOC_AUTHORITY non è nel repository dei rilasciati e i valori di APOC_I_OBJ_TYPE non sono documentati: il risultato dell'API per ordini e fatture va provato sul sistema.
- **decisions.json:** note del secondo giro aggiunte a D_JE_ACTION_PARAMS, D_CREDIT_MGMT, D_OUTPUT_MGMT, D_MATNR_LENGTH (campo reviewCC_POTENTIAL_REVIEW_2).

## Conteggi

| Risposta | Unità | Oggetti |
|---|---|---|
| CONFIRMED (confermate) | 40 (di cui 10 candidati al ritiro) | 59 |
| LOWERED (abbassate da A a B) | 0 | 0 |
| TO_CONFIRM (da confermare, restano A) | 11 | 16 |
| **Totale** | **51** | **75** |

