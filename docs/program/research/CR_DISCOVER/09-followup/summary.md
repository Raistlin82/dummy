# CR_DISCOVER — 09-followup: letture SAP integrative (Nova ARC-1, sola lettura)

Sviluppo «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (S/4HANA 2025 on-premise FPS01).
Letture eseguite dalla copia SAP del Lead A-01 con tools.mcp.nova_arc_1 (SAPRead / SAPSearch), data sandbox 2026-12-10.
Nessun ATC, nessuna lettura di dati di tabella, nessuna scrittura, nessun trasporto.

File grezzi in questa cartella: `01-ddls-<vista>.txt` (sorgente DDL completo), `02-api-state-*.txt`, `03-search-*.txt`, `03-api-state-BDEF-*.txt`, `03-bdef-*.txt`, `03-extra{1,2,3}-*.txt` (3 letture aggiuntive per il parametro di Change). Elenco completo dei campi di ogni vista (alias ← sorgente): **`fields-all.md`** (estratto con `.nova-work/cr_discover_09_parse.py`; fa fede il DDL grezzo).

## 1. Viste CDS — stato di rilascio (da 05-successors, già letto) e campi cercati

| Vista | Rilascio | Tipo VDM / sorgente | Campi |
|---|---|---|---|
| I_SALESDOCUMENT | C0, C1 RELEASED | BASIC, `define view` su I_SalesDocumentBasic | 193 campi (v. fields-all.md) |
| I_SALESDOCITEMPRICINGELEMENT | C1 RELEASED | BASIC, I_PricingElement ⋈ I_SalesDocumentBasic (PricingDocument = SalesDocumentCondition, PricingDocumentItem ≠ 000000) | 49 |
| I_SALESDOCUMENTPRICINGELEMENT | C1 RELEASED | BASIC, come sopra con PricingDocumentItem = 000000 (solo condizioni di testata) | 48 |
| I_MATERIALSTOCK_2 | C1 RELEASED | COMPOSITE, view entity su I_MaterialStock_Aggr, senza parametri | 22 |
| I_PRODUCTVALUATIONBASIC | C0, C1 RELEASED | BASIC, P_ProductValuationBasic ⋈ T001K/MARV/T001 | 31 |
| I_PURCHASEORDERAPI01 | C0, C1 RELEASED | BASIC, su R_PurchaseOrder | 62 |
| I_MATERIALDOCUMENTITEM_2 | C1 RELEASED | COMPOSITE, view entity su I_MaterialDocumentRecord | 106 |
| I_MATERIALDOCUMENTHEADER_2 | C1 RELEASED | COMPOSITE, view entity su I_MaterialDocumentRecord | 20 |
| I_SLSPRCGCONDITIONRECORD | C1 RELEASED | record di condizione (KONP) | 58 |
| I_PRODUCTSTORAGELOCATIONBASIC | C0, C1 RELEASED | BASIC, su P_ProductStorageLocationBasic | 21 |
| I_CREDITMANAGEMENTACCOUNT | C1 RELEASED | BASIC, `select from ukmbp_cms_sgm` | 17 |
| I_OPERATIONALACCTGDOCITEM | C1 RELEASED | BASIC, view entity su P_BSEG_COM (DDL di ~82 kB) | 337 (v. fields-all.md) |

### I_SALESDOCUMENT — stati complessivi (tutti campi diretti, ognuno con associazione al testo `_<campo>`)
- **Presenti**: OverallSDProcessStatus, OverallDeliveryStatus, OverallTotalDeliveryStatus, OverallDelivConfStatus, OverallDeliveryBlockStatus, **OverallOrdReltdBillgStatus** (stato fatturazione relativa all'ordine), OverallBillingBlockStatus, OverallSDDocumentRejectionSts, OverallSDDocReferenceStatus, OverallTotalSDDocRefStatus, OverallPurchaseConfStatus, TotalBlockStatus, TotalCreditCheckStatus, MaxDocValueCreditCheckStatus, PaymentTermCreditCheckStatus, FinDocCreditCheckStatus, ExprtInsurCreditCheckStatus, PaytAuthsnCreditCheckSts, CentralCreditCheckStatus, CentralCreditChkTechErrSts, HdrGeneralIncompletionStatus, OverallPricingIncompletionSts, HeaderDelivIncompletionStatus, HeaderBillgIncompletionStatus, SalesDocApprovalStatus, ContractDownPaymentStatus, OverallChmlCmplncStatus, OverallDangerousGoodsStatus, OverallSafetyDataSheetStatus, OmniChnlSalesPromotionStatus.
- **Assente**: un campo chiamato `OverallBillingStatus` (in testata c'è solo OverallOrdReltdBillgStatus; la fatturazione relativa alla consegna non è in testata).
- Altri utili: SalesDocument (key), SalesDocumentType, SalesOrganization, SoldToParty, CreationDate, PurchaseOrderByCustomer (← vbkd.bstkd), PricingDate (← vbkd.prsdt), **SalesDocumentCondition** (numero documento di pricing = KNUMV), SDPricingProcedure, TotalNetAmount, TransactionCurrency, DeliveryBlockReason, HeaderBillingBlockReason, CreditControlArea, CustomerCreditAccount, ReleasedCreditAmount, CreditBlockReleaseDate, NextCreditCheckDate; associazione `_PricingElement` → I_SalesDocumentPricingElement, `_Item`.
- Elemento deprecato rilevato: SchedulingAgreementProfileCode (non pertinente).

### Pricing element (I_SALESDOCITEMPRICINGELEMENT / I_SALESDOCUMENTPRICINGELEMENT)
- **Presenti**: ConditionType, ConditionAmount, ConditionRateValue (anche ConditionRateAmount/ConditionRateRatio), ConditionBaseValue, ConditionCurrency, TransactionCurrency, ConditionQuantity(+Unit), ConditionCalculationType, ConditionInactiveReason, ConditionIsForStatistics, ConditionRecord, ConditionClass, PricingProcedureStep/Counter (key).
- **Assenti come campi**: PricingDocument e PricingDocumentItem. Chiave = SalesDocument (+ SalesDocumentItem ← cast di PricingDocumentItem, solo nella vista di posizione) + PricingProcedureStep + PricingProcedureCounter. Il legame con KNUMV è interno (PricingDocument = I_SalesDocumentBasic.SalesDocumentCondition): chi oggi legge KONV per KNUMV deve passare per numero documento di vendita.
- PricingDateTime è **DEPRECATO** (successore PriceConditionDeterminationDte).

### I_MATERIALSTOCK_2
- **Presente**: MatlWrhsStkQtyInMatlBaseUnit (quantità di magazzino), più MatlCnsmpnQtyInMatlBaseUnit, MatlStkIncrQtyInMatlBaseUnit, MatlStkDecrQtyInMatlBaseUnit; unità MaterialBaseUnit (key).
- Key: Material, Plant, StorageLocation, Batch, Supplier, SDDocument/Item, WBSElementInternalID, Customer, SpecialStockIdfgStockOwner, InventoryStockType, InventorySpecialStockType, FiscalYearVariant, MatlDocLatestPostgDate, MaterialBaseUnit, CostEstimate, ResourceID → la vista è granulare per data di registrazione: per lo stock attuale va aggregata (SUM) sulle chiavi d'interesse e filtrata per InventoryStockType (es. libero utilizzo).
- Nessun campo valore; valore via associazioni _CurrentInvtryPrice / _InvtryPrcBasicByPeriodEndDate.

### I_PRODUCTVALUATIONBASIC
- **Presenti**: StandardPrice, MovingAveragePrice, InventoryValuationProcedure (controllo prezzo V/S), PriceUnitQty, Currency (← t001.waers), CompanyCode (← t001k.bukrs), ValuationClass, FuturePrice, PriceLastChangeDate, PrevInvtryPriceInCoCodeCrcy, BaseUnit. Key: Product, ValuationArea, ValuationType.
- **Assenti**: valore totale/quantità totale valorizzata (equivalenti di MBEW-SALK3/LBKUM) non esposti in questa vista.

### I_PURCHASEORDERAPI01
- Presenti tra gli altri: PurchaseOrder (key), PurchaseOrderType, CompanyCode, PurchasingOrganization, PurchasingGroup, Supplier, PurchaseOrderDate, CreationDate, DocumentCurrency, PaymentTerms, PurchasingProcessingStatus, ReleaseIsNotCompleted, PurchasingDocumentDeletionCode, PricingDocument, LastChangeDateTime; associazione _PurchaseOrderItem → I_PurchaseOrderItemAPI01.

### I_MATERIALDOCUMENTHEADER_2 / I_MATERIALDOCUMENTITEM_2
- Header: MaterialDocumentYear, MaterialDocument (key), DocumentDate, PostingDate, MaterialDocumentHeaderText, ReferenceDocument, DeliveryDocument, CreatedByUser, CreationDate/Time, Plant, StorageLocation.
- Item: Material, Plant, StorageLocation, Batch, GoodsMovementType, DebitCreditCode, QuantityInBaseUnit, MaterialBaseUnit, QuantityInEntryUnit, EntryUnit, TotalGoodsMvtAmtInCCCrcy, CompanyCodeCurrency, PostingDate, PurchaseOrder/Item, SalesOrder/Item, DeliveryDocument/Item, Reservation/Item, CostCenter, GLAccount, ReversedMaterialDocument*, GoodsMovementIsCancelled, InventoryStockType, InventorySpecialStockType, Supplier, Customer.
- Nell'item l'associazione _StockType è DEPRECATA (successore _StockType_2).

### I_SLSPRCGCONDITIONRECORD
- Presenti: ConditionRecord (key), ConditionSequentialNumber, ConditionTable, ConditionApplication, ConditionType, ConditionValidityStartDate/EndDate, ConditionRateValue, ConditionRateValueUnit, ConditionCurrency, ConditionQuantity(+Unit), ConditionCalculationType, ConditionIsDeleted, PricingScaleType/Basis, ConditionLowerLimit/UpperLimit, PaymentTerms, ConditionReleaseStatus, LastChangeDateTime.
- **Assenti**: i campi della chiave di accesso (cliente, materiale, org. commerciale… come in A004): non sono in questa vista (record KONP, non tabella di condizione).

### I_PRODUCTSTORAGELOCATIONBASIC
- Key Product, Plant, StorageLocation; WarehouseStorageBin, IsMarkedForDeletion, indicatori di inventario fisico, ecc. **Nessuna quantità di stock** (le quantità sono in I_MATERIALSTOCK_2, raggiungibile via _MaterialStock).

### I_CREDITMANAGEMENTACCOUNT
- **Presenti**: CustomerCreditLimitAmount (limite ← credit_limit), CreditLimitCalculatedAmount, CreditLimitRequestedAmount, CreditSegmentCurrency, CreditAccountIsBlocked, CreditAccountBlockReason, CreditLimitValidityEndDate, BusinessPartnerIsCritical, CreditLimitIsZero. Key: BusinessPartner, CreditSegment.
- **Assente**: l'esposizione di credito (CreditExposure o simili, equivalenti di SKFOR/SSOBL/SAUFT/utilizzo). Resta da individuare un'altra fonte rilasciata (non cercata in questo passo).

### I_OPERATIONALACCTGDOCITEM
- **Presenti**: ClearingDate (← augdt), Customer (← kunnr), Supplier (← lifnr), DueCalculationBaseDate (← zfbdt), NetDueDate (← netdt), ClearingJournalEntry (← augbl), ClearingJournalEntryFiscalYear (← auggj), IsOpenItemManaged, FinancialAccountType, DebitCreditCode, AmountInCompanyCodeCurrency, AmountInTransactionCurrency, PostingDate, DocumentDate, AssignmentReference, DocumentItemText, SpecialGLCode, PaymentTerms, CashDiscount1/2DueDate, ClearingItem, ClearingIsReversed.
- **ClearingAccountingDocument è presente ma DEPRECATO** (@API.element.releaseState #DEPRECATED, successore **ClearingJournalEntry**); lo stesso per ClearingDocFiscalYear (successore ClearingJournalEntryFiscalYear). Usare i successori.
- Altri elementi marcati deprecati nel DDL (non pertinenti, da verificare se usati): Project, Material (usare Product), RealEstateObject, CommitmentItem, ProfitabilitySegment, AccountsReceivableIsPledged, EarmarkedFunds/Item e alcune associazioni.

## 2. API_STATE

| Oggetto | Esito |
|---|---|
| TRAN MM02 | **non controllato**: lettura rifiutata da SAP (ADT API error status 400, dettaglio nascosto da ARC1_MINIMAL_ERRORS). Non riprovata con altri strumenti. |
| DTEL WERKS_D | C1 RELEASED (key user apps e cloud development), nessun successore |
| DTEL LGORT_D | C1 RELEASED (key user apps e cloud development), nessun successore |

## 3. Behavior definition di scrittura

Ricerche (1 ciascuna): «I_BILLINGDOCUMENT*TP*» → 2 BDEF; «I_PRODUCT*TP*» → 11 BDEF.

| BDEF | Rilascio | Operazioni |
|---|---|---|
| I_BILLINGDOCUMENTTP | C1 RELEASED | update (BillingDocument readonly); azioni CreateFromSDDocument, CreateCancellationDocument (deep parameter D_BillgDocCrteCanclnDocP), PostToAccounting; _Item (BillingDocumentItem solo lettura, nessuna operazione) |
| I_BILLINGDOCUMENTREQUESTTP | C1 RELEASED | azioni CreateFromExternalData (deep parameter D_BDRCrteFrmExtDataP), Reject; delete; associazioni _Item, _Partner, _Text |
| I_PRODUCTTP_2 | C1 RELEASED | Product: create, update, eventi Created/Changed; create-by-association per Description, Sales, Procurement, QualityManagement, Plant, SalesDelivery, UnitOfMeasure, Valuation, Storage, EWMWarehouse, ChangeMaster; update su tutti i nodi figli (Plant, **ProductPlantStorageLocation**, Valuation e sotto-nodi, MRP…); delete solo su Description, UnitOfMeasure, UnitOfMeasureEAN. Nessuna azione. |
| I_PRODUCTIONORDERTP | C0, C1 RELEASED | create, update, azioni Release, ReexplodeMasterData, ScheduleProductionOrder… (non pertinente) |
| I_PRODUCTCOSTESTIMATETP, I_PRODUCTIONORDCONFIRMATIONTP, I_PRODUCTIONROUTINGTP_2, I_PRODUCTIONSUPPLYAREATP_2, I_PRODUCTIONVERSIONTP | C1 RELEASED | letti (file 03-bdef-*), non pertinenti |
| I_PRODUCTDISTRCTRLISTINGTP, I_PRODUCTGOVTP, I_PRODUCTPROCTP, I_PRODUCTSOURCEPACKAGETP | NOT_RELEASED (C0 e C1) | non letti |

### I_PURCHASEORDERTP_2 (C1 RELEASED, già letto)
- PurchaseOrder: create, update, delete; create-by-association _PurchaseOrderItem, _PurchaseOrderNote, _SupplierAddress; _PurchaseOrderPartner senza create.
- PurchaseOrderItem: update, delete (create solo via testata); create-by-association ItemNote, ScheduleLine, DeliveryAddress, AccountAssignment, PricingElement, InvoicingPlan.
- ScheduleLine, SubcontractingComponent, AccountAssignment, DeliveryAddress, PricingElement, SupplierAddress, InvoicingPlan(+Item): update. Note di testata/posizione: nessun update/delete esposto.
- **Campi aggiornabili**: la BDEF di interfaccia non contiene `field (readonly …)`; il controllo campo sta nella BDEF base (R_PurchaseOrderTP o analoga), non letta (limite di letture). Da verificare.

### I_JOURNALENTRYTP (C1 RELEASED) — azione Change
- BDEF interfaccia: use action Post, Reverse, Change; use function Validate. Proiezione (`provider contract transactional_interface`) su **R_JournalEntryTP** (lettura extra 1).
- R_JournalEntryTP (extra 2): `action ( authorization:none ) Change deep parameter D_JournalEntryChangeParameter result [1] $self`; Post = static factory action con deep parameter D_JournalEntryPostParameter; Reverse con D_JournalEntryReverseParameter.
- D_JournalEntryChangeParameter (extra 3, root abstract entity): campi di testata **DocumentHeaderText** (bktxt), **DocumentReferenceID** (xblnr1), JrnlEntryCntrySpecificRef1…5, JrnlEntryCntrySpecificDate1…5, JrnlEntryCntrySpecificBP1/2; composizioni **_GLItems** → D_JournalEntryChangeGLItemP e **_APARItems** → D_JournalEntryChangeAPARItemP (campi di posizione modificabili, es. testo posizione/assegnazione, **non letti**: limite di 3 letture extra raggiunto).
- Quindi: DocumentReferenceID **sì**, testo di testata **sì**; testo di posizione: probabile tramite _GLItems/_APARItems, **da verificare** leggendo le due entità figlie.

## 4. Letture non riuscite / non eseguite
- API_STATE TRAN MM02: rifiutata (HTTP 400) — non controllata.
- Non lette per limite: D_JournalEntryChangeGLItemP, D_JournalEntryChangeAPARItemP, BDEF base di I_PURCHASEORDERTP_2 (controllo campi), BDEF non rilasciate di prodotto.
- Nessun testo letto chiedeva azioni: nessuna istruzione incorporata rilevata nei sorgenti.
