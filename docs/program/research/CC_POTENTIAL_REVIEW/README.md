# CC_POTENTIAL_REVIEW — letture SAP di supporto alla revisione dell'architetto (A-02)

Sviluppo «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (S/4HANA 2025 sviluppo, SAP_BASIS 816, S4CORE 109).
Letture eseguite il **2026-12-10** dalla copia SAP del Lead A-01 con Nova ARC-1 (`tools.mcp.nova_arc_1`: SAPRead, SAPSearch) in **sola lettura**.
Nessuna scrittura, nessuna attivazione, nessun trasporto, nessun ATC, nessuna lettura di dati di tabella (né applicativi né di customizing), nessuna ricerca di documentazione.

Convenzioni dei file (tutti in questa cartella):
- `<OGGETTO>.api-state.json` = SAPRead type=API_STATE (contratti C0/C1/C2; `useInSAPCloudPlatform` = utilizzabile in ABAP for Cloud Development); per INTF/CLAS/BADI/BDEF il prefisso del tipo è nel nome (`INTF-…`, `CLAS-…`, `…bdef.api-state.json`).
- `<OGGETTO>.ddls.txt` = sorgente DDL completo (fa fede per chiavi e campi); `<OGGETTO>.elements.txt` = SAPRead include=elements (il parser di ARC-1 perde le chiavi e i campi annotati: **usare il .ddls.txt**).
- `<BDEF>.bdef.txt` = sorgente BDEF; `R_*.bdef.fieldcontrol-*.txt` / `R_*.bdef.grep.txt` = estratti (righe o grep) della BDEF base con il controllo dei campi.
- `DOMA-*`, `DTEL-*`, `TABL-*` = metadati DDIC; `search-*.json` = SAPSearch sul nome.
- «già letto» rimanda a `docs/program/research/CR_DISCOVER/05-successors/` (05) e `…/09-followup/` (09).

Legenda stato: **C1 R (cloud)** = C1 RELEASED con uso in ABAP Cloud; **C1 R (solo key user)** = C1 RELEASED ma `useInSAPCloudPlatform=false`; **C1 NTBR-S (cloud)** = C1 NOT_TO_BE_RELEASED_STABLE con `useInSAPCloudPlatform=true`; **NR** = non rilasciato.

## 1. Indice per unità (candidati dell'opzione primaria)

| Unità | Opzione primaria | Candidato | File | Stato su S4H | Note |
|---|---|---|---|---|---|
| FI_CREDIT_EXPOSURE | ON_STACK_LEVEL_A | I_CreditManagementAccount | già letto (05, 09/01-ddls) | C1 R (cloud) | limite, nessuna esposizione |
| | | **I_CreditExposureItem** | I_CREDITEXPOSUREITEM.{ddls.txt,elements.txt,api-state.json} | **C1 R (cloud)** | singole voci di esposizione FSCM (ukm_item): BusinessPartner, CreditSegment, CreditManagementLineItem (chiavi), CreditExposureCategory, ExposureAmount, HedgedAmount, Currency, CreditExposureUTCDateTime, BusinessObjectType, CreditMgmtLinkedLineItemKey. Vedi §2a |
| | | I_CreditExposureTotal | I_CREDITEXPOSURETOTAL.{ddls.txt,api-state.json} | NR | totali per categoria: non utilizzabile in ABAP Cloud (va sommato I_CreditExposureItem) |
| | | I_CreditExposureCategory / …Text | I_CREDITEXPOSURECATEGORY.{ddls.txt,api-state.json}, I_CREDITEXPOSURECATEGORYTEXT.api-state.json | NR / NR | solo associazione `_ExposureCategory` della vista rilasciata |
| SD_CREDIT_CHECK | ON_STACK_LEVEL_A_ABAP2UI5 | I_CreditManagementAccount, I_CreditExposureItem | come sopra | C1 R (cloud) | SAUFT (valori d'ordine) = categoria d'esposizione da individuare (§2a) |
| | | IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT | INTF-IF_APJ_DT_EXEC_OBJECT.api-state.json, INTF-IF_APJ_RT_EXEC_OBJECT.api-state.json | C1 R (cloud) | §2d |
| | | CL_APJ_DT_CREATE_CONTENT, CL_APJ_RT_API | CLAS-CL_APJ_DT_CREATE_CONTENT.api-state.json, CLAS-CL_APJ_RT_API.api-state.json | C1 R (cloud) | creazione catalogo/modello e schedulazione job applicativo |
| FI_CUSTOMER_ITEMS, FI_VENDOR_AGING | ON_STACK_LEVEL_A(_ABAP2UI5) | I_OperationalAcctgDocItem | già letto (05, 09) | C1 R (cloud) | nessuna nuova lettura necessaria |
| FI_DOC_REPORT, FI_PAYMENT_LIST, FI_YEAR_END_CLOSE | ON_STACK_LEVEL_A(_ABAP2UI5) | I_JournalEntry, I_OperationalAcctgDocItem | già letto (05, 09) | C1 R (cloud) | FI_YEAR_END_CLOSE: dominio BSTAT letto (DOMA-BSTAT.txt): V = «Vorerfaßter Beleg» (documento preacquisito/parcheggiato), W, Z altri stati di parcheggio → AccountingDocumentCategory = 'V' copre BKPF-BSTAT = 'V' |
| FI_OPEN_ITEMS | ON_STACK_LEVEL_A_ABAP2UI5 | I_OperationalAcctgDocItem | già letto (05, 09) | C1 R (cloud) | |
| | | I_GLAccountLineItem (alternativa) | I_GLACCOUNTLINEITEM.{ddls.txt,elements.txt,api-state.json} | C0 R, C1 R (cloud) | chiave SourceLedger, CompanyCode, FiscalYear, AccountingDocument, LedgerGLLineItem, Ledger (attenzione: una riga per ledger → filtrare il ledger); presenti GLAccount, PostingDate, DebitCreditCode, AmountInCompanyCodeCurrency, IsOpenItemManaged, ClearingDate, ClearingJournalEntry, FinancialAccountType |
| FI_DUNNING_NOTES | ON_STACK_LEVEL_A_ABAP2UI5 | I_JournalEntryTP (azione Change) | BDEF già letta (05, 09); R_JOURNALENTRYTP.bdef.txt; D_JOURNALENTRYCHANGE*.{ddls.txt,api-state.json} | BDEF C1 R (cloud); parametri C1 NTBR-S (cloud) | §2b. DocumentReferenceID (xblnr1) nel parametro di testata; sulle posizioni AR/AP anche LastDunningDate, DunningLevel, DunningKey, DunningBlockingReason modificabili |
| | | I_OperationalAcctgDocItem, I_JournalEntry | già letto | C1 R (cloud) | |
| FI_POSTING | ON_STACK_LEVEL_A | I_JournalEntryTP (azione Post) | D_JOURNALENTRYPOST*.{ddls.txt,api-state.json} | BDEF C1 R (cloud); parametri C1 NTBR-S (cloud) | §2b. BAPIACHE09 → D_JournalEntryPostParameter; BAPIACGL09 → _GLItems (D_JournalEntryPostGLItemP); BAPIACCR09 → _CurrencyAmount (D_JournalEntryPostCurrencyAmtP: CurrencyRole, Currency, JournalEntryItemAmount, ExchangeRate…); conferma della compatibilità di ZNOVA_TT_ACC* ancora aperta (tipi non letti) |
| FI_GL_ACCOUNTS | ON_STACK_LEVEL_A | I_GLAccountInCompanyCode, I_GLAccountText | già letto (05) | C1 R (cloud) | |
| FI_JOURNAL_READER | A_RETAIN | I_JournalEntry | già letto (05) | C1 R (cloud) | |
| LEGACY_MATNR_TYPES | A_RETAIN | WERKS_D, LGORT_D | già letto (09/02-api-state-DTEL-*) | C1 R (cloud) | |
| LOGGER | A_RETAIN | CL_SYSTEM_UUID, CX_UUID_ERROR | già letto (CR_DISCOVER/04-api-state-sap-objects.json) | C1 R | |
| MM_GOODS_MVT_LIST | ON_STACK_LEVEL_A_ABAP2UI5 | I_MaterialDocumentHeader_2, I_MaterialDocumentItem_2 | già letto (05, 09) | C1 R (cloud) | |
| MM_INVENTORY_LIST, MM_MATERIAL, SD_PRICE_LIST, OB_MATNR_CONVERT | … | I_Product | già letto (05) | C0 R, C1 R (cloud) | |
| | | I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 | I_PRODUCTPROCUREMENT/…QM/…SALES/…STORAGE_2.api-state.json | C0 R, C1 R (cloud) | successori di MARA indicati dal sistema; **campi non letti** (nessun campo della mappa li usa) |
| MM_MASS_CHANGE | ON_STACK_LEVEL_A_ABAP2UI5 | I_ProductTP_2 (BDEF già letta in 09) | I_PRODUCTTP_2.{ddls.txt,elements.txt,api-state.json}; R_PRODUCTTP.bdef.fieldcontrol-root.txt | DDLS C0 R, C1 R (cloud) | ProductGroup presente in I_ProductTP_2; nella BDEF base R_ProductTP solo Product (readonly:update) e i campi di creazione/modifica sono readonly → **ProductGroup aggiornabile** con EML update (salvo controlli a runtime/precheck) |
| MM_MATERIAL_LABELS | ON_STACK_LEVEL_A_ABAP2UI5 | I_ProductStorageLocationBasic, I_ProductDescription | già letto (05, 09) | C1 R (cloud) | |
| MM_STOCK_QTY, MM_UTIL, OB_UNUSED_RFC | ON_STACK_LEVEL_A / ANY_TO_REMOVED | I_MaterialStock_2, I_ProductStorageLocationBasic | già letto (05, 09) | C1 R (cloud) | |
| | | I_InventoryStockType + dominio NSDM_LBBSA | I_INVENTORYSTOCKTYPE.{ddls.txt,api-state.json}, DOMA-NSDM_LBBSA.txt | C1 R (cloud) | **valori confermati**: '01' = libero utilizzo (MARD-LABST), '02' = controllo qualità (MARD-INSME), '07' = bloccato |
| MM_VALUATION | ON_STACK_LEVEL_A | I_ProductValuationBasic, I_MaterialStock_2, I_StockQuantityCurrentValue_2 | già letto (05, 09) | C1 R (cloud) | |
| MM_MVT_TEXT_FIX | ANY_TO_REMOVED (alt. on-stack) | I_MaterialDocumentTP (BDEF) + I_MaterialDocumentItemTP | I_MATERIALDOCUMENTTP.{bdef.txt,bdef.api-state.json,api-state.json}, I_MATERIALDOCUMENTITEMTP.{ddls.txt,api-state.json}, R_MATERIALDOCUMENTTP.bdef.* | BDEF C1 R (cloud); item C0 R, C1 R (cloud) | l'alternativa ha una **scrittura rilasciata**: item `use update`, MaterialDocumentItemText (← sgtxt) non è nei campi readonly della BDEF base; update è `features : instance, precheck` → ammissibilità su documenti già registrati da verificare a runtime |
| MM_PO_UPLOAD | ON_STACK_LEVEL_A_ABAP2UI5 | I_PurchaseOrderTP_2 (BDEF già letta) | I_PURCHASEORDSCHEDULELINETP_2.{ddls.txt,api-state.json}, I_PURCHASEORDERITEMTP_2.{ddls.txt,api-state.json}, R_PURCHASEORDERTP.bdef.fieldcontrol-scheduleline.txt | C1 R (cloud) (item anche C0 R) | ScheduleLineDeliveryDate (← eindt) nella linea di schedulazione, `use update`, non readonly nella BDEF base (readonly solo chiavi e PurchaseOrderQuantityUnit) → **BAPI_PO_CHANGE sostituibile** per la data di consegna |
| | | I_PurOrdScheduleLineAPI01 (lettura) | I_PURORDSCHEDULELINEAPI01.{ddls.txt,elements.txt,api-state.json} | C1 R (cloud) | chiave PurchaseOrder, PurchaseOrderItem, PurchaseOrderScheduleLine; ScheduleLineDeliveryDate |
| MM_PURCHASING | ON_STACK_LEVEL_A | I_PurchaseOrderAPI01 | già letto (05, 09) | C0 R, C1 R (cloud) | |
| | | I_PurchaseOrderItemAPI01 | I_PURCHASEORDERITEMAPI01.{ddls.txt,elements.txt,api-state.json} | C0 R, C1 R (cloud) | se «aperto» va inteso a livello posizione: IsCompletelyDelivered, IsFinallyInvoiced, PurchasingDocumentDeletionCode, OrderQuantity |
| OB_EDI_CATALOGUE | ANY_TO_REMOVED (alt. on-stack) | I_SlsPrcgConditionRecord, I_SalesDocItemPricingElement | già letto (05, 09) | C1 R (cloud) | |
| | | I_SlsPrcgCndnRecdValidity | I_SLSPRCGCNDNRECDVALIDITY.{ddls.txt,api-state.json} | NR | ha Material/Customer ma non è rilasciata |
| | | **I_SlsPrcgCndnRecdValidityTP_2** | I_SLSPRCGCNDNRECDVALIDITYTP_2.{ddls.txt,api-state.json} | C0 R (key user), C1 R (cloud) | **chiude la lacuna A004**: ConditionRecord, ConditionValidityEndDate (chiavi), ConditionType, Material, Customer, SalesOrganization, DistributionChannel… (BDEF di appartenenza non letta) |
| OB_KONV_FIX_2014, OB_OLD_PRICING | ANY_TO_REMOVED | I_Sales*PricingElement | già letto (05, 09) | C1 R (cloud) | I_PricingElement: NR (già letto) |
| OB_MIGRATION_1999 | ANY_TO_REMOVED | I_Customer | già letto (05) | C0 R, C1 R (cloud) | |
| OB_STATUS_REPAIR | ANY_TO_REMOVED | I_SalesDocument | già letto (05, 09) | C0 R, C1 R (cloud) | |
| OB_TEST_JSB | ANY_TO_REMOVED | — | — | — | nessun tocco |
| SD_BILLING_RUN | ON_STACK_LEVEL_A_ABAP2UI5 | I_BillingDocumentBasic (lettura) | già letto (05) | C1 R (cloud) | |
| | | I_BillingDocumentTP (scrittura; BDEF già letta in 09) | I_BILLINGDOCUMENTTP.{ddls.txt,elements.txt,api-state.json}, R_BILLINGDOCUMENTTP.bdef.txt | C0 R, C1 R (cloud) | **AssignmentReference è `field ( readonly )` nella BDEF base R_BillingDocumentTP (righe 99–106)**: l'update rilasciato NON può scrivere VBRK-ZUONR. Sulla testata è modificabile solo BillingDocumentDate (features: instance) → la scrittura di ZUONR **non è coperta** da un'API rilasciata letta; impatto sul livello raggiungibile A dell'unità |
| SD_CHECK_ORDER_EXIT | ANY_TO_REMOVED | I_Customer | già letto (05) | C1 R (cloud) | |
| | | BAdI SD_SLS_CHECK_BEFORE_SAVE | — | **non controllato** | API_STATE rifiutata (HTTP 400), §3 |
| SD_CUSTOMER | ON_STACK_LEVEL_A | I_Customer | già letto (05) | C1 R (cloud) | |
| SD_DELIVERY_DUE, SD_ORDER_DAO, SD_ORDER_READER, SD_ORDER_STATUS | … | I_SalesDocument, I_SalesDocumentItem (I_SalesDocumentScheduleLine) | già letto (05, 09) | C1 R (cloud) | nessuna nuova lettura necessaria |
| SD_DOC_FLOW | ON_STACK_LEVEL_A | I_SDDocumentMultiLevelProcFlow | già letto (05) | C1 R (cloud) | |
| | | I_SDDocumentProcessFlow (alternativa monolivello) | I_SDDOCUMENTPROCESSFLOW.api-state.json | **C1 R (solo key user)** | NON utilizzabile in ABAP Cloud: resta la vista multilivello |
| SD_ORDER_API | ON_STACK_LEVEL_A | I_SalesOrderTP (BDEF già letta) | I_SALESORDERTP.{ddls.txt,elements.txt,api-state.json}, BDEF-I_SALESORDERTP.api-state.json, R_SALESORDERTP.bdef.fieldcontrol-header.txt | DDLS C0 R, C1 R (cloud); BDEF C0 R, C1 R (cloud) | PurchaseOrderByCustomer presente in testata e non readonly/feature-controlled nella BDEF base (righe 211–225) → update possibile |
| | | I_SalesOrderTextTP (lettura/scrittura nota) | I_SALESORDERTEXTTP.{ddls.txt,api-state.json} | C1 R (cloud) | chiavi SalesOrder, Language, LongTextID; campo LongText → **READ_TEXT sostituibile** con EML READ BY \_Text (ID testo 0001 = LongTextID). Nessuna vista di sola lettura rilasciata dei testi trovata (search-I_SALESDOCUMENT_TEXT/I_SALESORDER_TEXT) |
| SD_ORDER_UPLOAD | ON_STACK_LEVEL_A_ABAP2UI5 | I_SalesOrderTP + I_SalesOrderItemTP + I_SalesOrderScheduleLineTP | I_SALESORDERITEMTP.*, I_SALESORDERSCHEDULELINETP.* | item C0 R, C1 R (cloud); schedule line C1 R (cloud) | item: Product, RequestedQuantity, RequestedQuantityUnit, Plant…; testata: SalesOrderType (mandatory:create), SoldToParty, SalesOrganization… |
| SD_ORDER_ENTRY, SD_ORDER_MONITOR, SD_TOP_CUSTOMERS | … | I_SalesDocument, I_Customer | già letto (05, 09) | C1 R (cloud) | CL_SALV_TABLE: NOT_RELEASED (già letto in 04) |
| SD_ORDER_PRICE_RFC, SD_PRICING, SD_PRICING_REPORT | ON_STACK_LEVEL_A(_ABAP2UI5) | I_SalesDocument, I_Sales*PricingElement, I_SlsPrcgConditionRecord | già letto (05, 09) | C1 R (cloud) | |
| SD_OUTPUT_MONITOR | ON_STACK_LEVEL_A_ABAP2UI5 | CL_APOC_OUTPUT_REQUEST_API | CLAS-CL_APOC_OUTPUT_REQUEST_API.{api-state.json,methods.txt,definition.txt} | C1 R (cloud) | §2c |
| | | I_OutputRequest, I_OutputRequestItem, …ItemStatus, …ItemLog, …ItemSituations, I_OutputRequestTP (DDLS e BDEF), I_OutputRequestItemTP, I_OutputControlApplObjectType | *.api-state.json omonimi; I_OUTPUTREQUEST(ITEM).ddls.txt; I_OUTPUTREQUESTTP.bdef.txt | **tutti NR** | nessuna vista CDS rilasciata sulle richieste di output |

Gap tipici citati nel compito e **non** necessari secondo le schede: I_DeliveryDocument/Item (nessuna unità legge LIKP/LIPS), I_ProductPlant, I_Supplier, I_CustomerCompany (nessuna unità legge MARC, LFA1, KNB1): non letti.

## 2. Risposte alle letture richieste

### 2a. I_CreditExposureItem
- **C1 RELEASED, utilizzabile in ABAP Cloud** (C0 e C2 non rilasciati). DDL: `define view I_CreditExposureItem as select from ukm_item` (FSCM Credit Management, singole voci), VDM BASIC, contratto PUBLIC_LOCAL_API, controllo autorizzazioni #CHECK.
- Campi: chiavi BusinessPartner, CreditSegment, CreditManagementLineItem; CreditExposureCategory (← comm_typ), ExposureAmount (← amount), HedgedAmount (← amount_sec), Currency, CreditExposureUTCDateTime, BusinessObjectType / CreditMgmtLinkedLineItemKey / LogicalSystem (← ukm_ext_guid: documento d'origine), OriginalLiableBusinessPartner/CreditSegment. Il tipo di somma (sum_typ) è commentato nella vista.
- **CreditExposureCategory**: DTEL UKM_COMM_TYP (C1 RELEASED, cloud) → dominio UKM_COMM_TYP CHAR 3 **senza valori fissi**, tabella valori **UKMCOMM_TYPES** (customizing, classe di consegna E: campi x_ignore_date, x_use_aging, statistical_val). La vista dei valori I_CreditExposureCategory (+Text) è **non rilasciata**; il DDL e le annotazioni **non dicono** quale categoria corrisponde a partite aperte, impegni speciali, ordini aperti.
- Quindi la mappatura KNKK-SKFOR / SSOBL / SAUFT → categorie di esposizione **non è determinabile dalle letture fatte**: serve (a) la lettura del contenuto di UKMCOMM_TYPES/testi sul sistema (lettura dati di customizing, non fatta: decisione del Lead) oppure (b) la documentazione SAP via nova-researcher. Esiste anche I_CreditExposureTotal (totali per categoria) ma è **non rilasciata**: in ABAP Cloud l'esposizione va sommata da I_CreditExposureItem per BusinessPartner + CreditSegment (+ categoria).
- Resta comunque il prerequisito funzionale: I_CreditExposureItem copre solo **SAP Credit Management FSCM** (UKM_*), non il credit management classico KNKK (decisione D_CREDIT_MGMT).

### 2b. I_JournalEntryTP — parametri delle azioni
- BDEF interfaccia I_JournalEntryTP: C1 RELEASED (cloud) (già letta); vista I_JournalEntryTP C1 RELEASED (cloud); BDEF base R_JournalEntryTP NR (normale: si usa l'interfaccia). Interfaccia `with privileged mode`; base `with privileged mode disabling NoCheckWhenPrivileged` (in modalità privilegiata salta il controllo F_BKPF_BUK).
- Azioni (R_JOURNALENTRYTP.bdef.txt):
  - **Post**: `static factory save (finalize, adjustnumbers) action (authorization: none) Post deep parameter D_JournalEntryPostParameter [1]`
  - **Change**: `action (authorization:none) Change deep parameter D_JournalEntryChangeParameter result [1] $self`
  - **Reverse**: `action Reverse parameter D_JournalEntryReverseParameter result [1] $self`
  - **Validate**: `static function Validate deep parameter D_JournalEntryPostParameter result [1] $self`
  - evento Created `parameter D_JournalEntryCreated`.
- Stato delle entità parametro (C1): D_JournalEntryPostParameter, D_JournalEntryPostGLItemP, …ARItemP, …APItemP, …TaxItemP, …WhgdItemP, …CPDP, …CurrencyAmtP, D_JournalEntryChangeParameter, D_JournalEntryChangeGLItemP, D_JournalEntryChangeAPARItemP = **NOT_TO_BE_RELEASED_STABLE con useInSAPCloudPlatform = true**; D_JournalEntryReverseParameter = **RELEASED (cloud)**; D_JournalEntryCreated = NOT_RELEASED. D_JournalEntryPostCOPAP (supplemento CO-PA delle righe CO) non letta.
- Campi: testata Post = AccountingDocumentType, CompanyCode, DocumentDate, PostingDate, DocumentReferenceID (xblnr), AccountingDocumentHeaderText, CreatedByUser, BusinessTransactionType, LedgerGroup, TaxReportingDate, ExchangeRateDate, PostingFiscalPeriod, ReversalReason…; composizioni _GLItems, _ARItems, _APItems, _TaxItems, _WithHoldingTaxItems, _OneTimeCustomerSupplier; importi in _CurrencyAmount (CurrencyRole, Currency, JournalEntryItemAmount, ExchangeRate, TaxAmount, TaxBaseAmount, CashDiscountBaseAmount). Change = DocumentHeaderText, DocumentReferenceID (xblnr1), campi paese; _GLItems/_APARItems con GLAccountLineItem, DocumentItemText, AssignmentReference, Reference1-3, e sulle AR/AP anche LastDunningDate, DunningLevel, DunningKey, DunningBlockingReason, PaymentTerms, PaymentBlockingReason, PaymentMethod…
- **Conclusione dalle letture**: la BDEF è rilasciata per ABAP Cloud e tutte le entità parametro di Post e Change hanno il flag di uso in cloud (stato «non da rilasciare, stabile», cioè utilizzabili solo come tipo del parametro dell'azione rilasciata). Fatto: **nessun blocco di stato di rilascio** che impedisca EML su I_JournalEntryTP in ABAP for Cloud Development su questo sistema. Non verificato: un controllo di sintassi/ATC (ABAP_CLEAN_CORE_DEVELOPMENT) su una classe di prova in versione linguistica ABAP Cloud (non fatto: sola lettura) e le regole d'uso della save action Post (chiamata e COMMIT ENTITIES fuori dal save di un altro BO): da confermare con nova-researcher.

### 2c. CL_APOC_OUTPUT_REQUEST_API e viste sulle richieste di output
- Classe **C1 RELEASED (cloud)**, FINAL, CREATE PRIVATE. Metodi: `get_instance( ) RETURNING ro_output_request_api`; `get_output_request_items( IMPORTING outputcontrolapplobjecttype TYPE apoc_appl_object_type, outputcontrolapplicationobject TYPE apoc_appl_object_id EXPORTING outputrequestitems TYPE tt_output_request_item )`. Riga del risultato: outputrequestitem, **outputrequestitemstatus** (dominio APOC_OR_OUTPUT_STATUS: 1 In preparazione, 2 Da emettere, 3 In attesa, 4 Completato, **5 Errore**), outputdocumenttype, outputchannel, ischangedocument, lastchangedatetime.
- Quindi: **sì, legge le posizioni di output con il loro stato (anche «5 = Errore») per UN documento** (tipo oggetto applicativo + ID). **Non** offre ricerca per stato/data/applicazione: per il monitor servono prima i documenti (I_SalesDocument / I_BillingDocument rilasciati) e poi una chiamata per documento. Il controllo autorizzativo passa dalla BAdI APOC_AUTHORITY: se l'applicazione non la implementa il risultato è vuoto (dal sorgente, r. 94–105). I valori di apoc_appl_object_type (tabella valori APOC_I_OBJ_TYPE) per ordine di vendita e fattura **non sono stati letti** (dati di tabella).
- Viste CDS: SAPSearch `I_OUTPUTREQ*`, `I_*OUTPUTREQ*`, `I_OUTPUT*`, `*APOC*OUTPUT*` → I_OutputRequest, I_OutputRequestItem, I_OutputRequestItemStatus(+Text), …ItemLog, …ItemSituations, …ItemEmail, …ItemAttach, I_OutputRequestTP/ItemTP (DDLS e BDEF), I_OutputControlApplObjectType: **nessuna rilasciata** (tutte le API_STATE lette = NOT_RELEASED).
- Avvertenza di fondo: l'unità legge **NAST** (output classico, applicazione V1). CL_APOC_OUTPUT_REQUEST_API vede solo l'output management S/4HANA (APOC). Se ordini e fatture del cliente usano ancora NAST, l'API non vede quei messaggi: la scelta dipende dalla configurazione dell'output (decisione aperta).

### 2d. Application Jobs
- IF_APJ_DT_EXEC_OBJECT: **C1 RELEASED (cloud)**, C4 NOT_RELEASED.
- IF_APJ_RT_EXEC_OBJECT: **C1 RELEASED (cloud)**, C4 NOT_RELEASED.
- In più: CL_APJ_DT_CREATE_CONTENT e CL_APJ_RT_API: C1 RELEASED (cloud).

## 3. Letture rifiutate o non possibili (punti non controllati)

| Lettura | Esito | Conseguenza |
|---|---|---|
| SAPRead API_STATE BADI_DEF SD_SLS_CHECK_BEFORE_SAVE | ADT API error status 400 (dettaglio nascosto da ARC1_MINIMAL_ERRORS) | stato di rilascio della BAdI **non controllato** su S4H (SD_CHECK_ORDER_EXIT, alternativa). Non riprovata con altri strumenti |
| SAPRead API_STATE DDLS I_NASTOUTPUTMESSAGE | ADT API error status 400 | non controllato (probabile oggetto inesistente: non compare nella ricerca I_OUTPUT*; non verificato) |
| Contenuto di UKMCOMM_TYPES / testi (categorie d'esposizione) e di APOC_I_OBJ_TYPE (tipi oggetto output) | non eseguita: lettura di dati di tabella fuori dal perimetro del compito | serve decisione del Lead (lettura dati di customizing) o ricerca documentale |
| Campi di I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2; D_JournalEntryPostCOPAP; BDEF del record di condizione (I_SlsPrcgConditionRecordTP_2 o analoga) | non letti (non usati dalla mappa campi) | solo stato di rilascio dove indicato |
| Controllo dei campi a runtime (`features : instance`, `precheck`) di I_MaterialDocumentTP e I_ProductTP_2 | non verificabile in lettura statica | da provare in sviluppo |

Nessun testo letto (sorgenti, commenti, risposte degli strumenti) conteneva richieste di azione: nessuna istruzione incorporata rilevata.
