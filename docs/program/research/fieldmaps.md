# Mappa campo per campo: tabella usata dal codice → vista rilasciata candidata (S4H, letto 2026-12-12)

Fonte: sorgenti DDLS lette con SAPRead type=DDLS sul sistema S4H (copie originali in docs/program/research/ddls/<VISTA>.asddls). Stato di rilascio: vedi release-states.md (tutte le viste qui sotto hanno C1=RELEASED salvo dove scritto). «verificato» = il nome dell'elemento è stato trovato nel sorgente della vista (per le viste a strati, nella vista letta o nell'espressione `<tabella>.<campo> as <Elemento>`); «ipotesi» = mappatura per conoscenza del modello VDM, il nome dell'elemento non è stato trovato o il significato va confermato. I campi usati dal codice sono quelli letti nei sorgenti (vedi sap-tables-used.md).

## BKPF → I_JOURNALENTRY (successore indicato da API_STATE: C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY)
| Campo BKPF (uso) | Elemento | Stato |
|---|---|---|
| BUKRS | CompanyCode | verificato (bkpf.bukrs as) |
| BELNR | AccountingDocument | verificato |
| GJAHR | FiscalYear | verificato |
| BLART | AccountingDocumentType | verificato |
| BUDAT | PostingDate | verificato |
| BLDAT | DocumentDate | verificato |
| WAERS | TransactionCurrency | verificato |
| BSTAT | AccountingDocumentCategory | verificato |
| USNAM | AccountingDocCreatedByUser | verificato |
| XBLNR | DocumentReferenceID | verificato |
Nota: ZNOVA_FI_DUNNING_NOTES fa UPDATE BKPF SET XBLNR (riga 30, ATC D «Updating DDIC database tables not allowed»): le viste sono di sola lettura, nessun successore di scrittura letto; serve un'API di modifica (non letta: gap).

## BSEG, BSID/BSAD/BSIK/BSAK/BSIS → I_OPERATIONALACCTGDOCITEM (C1=RELEASED) o I_JOURNALENTRYITEM (C1=RELEASED)
| Campo (tabella) | Elemento I_OPERATIONALACCTGDOCITEM | Stato |
|---|---|---|
| BUKRS, BELNR, GJAHR | CompanyCode, AccountingDocument, FiscalYear | verificato |
| BUZEI | AccountingDocumentItem | verificato |
| KOART | FinancialAccountType | verificato |
| HKONT | GLAccount | verificato |
| SHKZG | DebitCreditCode | verificato |
| DMBTR | AbsoluteAmountInCoCodeCrcy (importo assoluto; con segno: AmountInCompanyCodeCurrency, presente) | verificato |
| KUNNR / LIFNR | Customer / Supplier | verificato |
| AUGDT (BSAK) | ClearingDate | verificato |
| ZFBDT, ZBD1T (BSIK) | DueCalculationBaseDate, CashDiscount1Days | verificato |
| «partita aperta» (BSID/BSIK/BSIS) vs «compensata» (BSAD/BSAK) | ClearingAccountingDocument iniziale = aperta; valorizzato = compensata | ipotesi (campo ClearingAccountingDocument presente, semantica da confermare) |
| BUDAT (BSIS) | PostingDate | verificato |
| MADAT (BSID: data sollecito) | — nessun elemento trovato | gap |
In I_JOURNALENTRYITEM mancano DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). BSID/BSAD/BSIK/BSAK/BSIS non hanno API_STATE né successore diretto (VIEW C3=NOT_RELEASED).

## SKB1 → I_GLACCOUNTINCOMPANYCODE; SKAT → I_GLACCOUNTTEXT
| Campo | Elemento | Stato |
|---|---|---|
| SKB1-BUKRS / SAKNR / XOPVW | CompanyCode / GLAccount / IsOpenItemManaged | verificato |
| SKAT-SPRAS / KTOPL / SAKNR | Language / ChartOfAccounts / GLAccount | verificato |
| SKAT-TXT50 | GLAccountLongName (cast txt50 as fis_txt50_skat, I_GLACCOUNTTEXT r.58); NON GLAccountName, che è il testo corto TXT20 (cast txt20, r.53) | verificato (ddls/I_GLACCOUNTTEXT.asddls r.53 e r.58) |

## MARA → I_PRODUCT; MAKT → I_PRODUCTTEXT
| Campo | Elemento | Stato |
|---|---|---|
| MARA-MATNR | Product | verificato |
| MTART | ProductType | verificato (cast mara.mtart) |
| MATKL | ProductGroup | verificato |
| BISMT | ProductOldID | verificato |
| ERSDA | CreationDate | verificato |
| LVORM | IsMarkedForDeletion | verificato |
| MAKT-MAKTX | ProductDescription (sul campo `maktx`) | verificato |
Nota: ZNOVA_MM_MATERIAL costruisce chiavi WMS plant(4)+material(18) con MATNR: in S/4HANA 2025 MATNR è 40 caratteri; la mappa non cambia ma il dato ZNOVA_MATNR18 (CHAR 18) va rivisto (non è un tema di vista).

## MARD → I_MATERIALSTOCK (quantità) / I_PRODUCTSTORAGELOCATIONBASIC (solo chiave)
| Campo MARD | Elemento | Stato |
|---|---|---|
| MATNR | Material (I_MATERIALSTOCK) / Product (I_PRODUCTSTORAGELOCATIONBASIC) | verificato |
| WERKS | Plant | verificato |
| LGORT | StorageLocation | verificato |
| LABST (libero utilizzo) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = libero utilizzo | elemento verificato, valore del tipo stock ('01') ipotesi |
| INSME (controllo qualità) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = QI ('02') | elemento verificato, valore ipotesi |
I_PRODUCTSTORAGELOCATIONBASIC non contiene quantità di stock (verificato: nessun elemento di quantità).

## MBEW → I_PRODUCTVALUATION
| Campo | Elemento | Stato |
|---|---|---|
| MATNR / BWKEY | Product / ValuationArea | verificato |
| LBKUM | totalvalstockquantity (nome in minuscolo nel sorgente: TotalValStockQuantity) | verificato |
| SALK3 | totalvalstockvalue (TotalValStockValue) | verificato |
Nota: con MATDOC/valutazione semplificata in S/4HANA, il dato di valore attuale proviene da ACDOCA/MATDOC; I_PRODUCTVALUATION è la vista di master data.

## MKPF → I_MATERIALDOCUMENTHEADER_2; MSEG → I_MATERIALDOCUMENTITEM_2
| Campo | Elemento | Stato |
|---|---|---|
| MKPF-MBLNR / MJAHR / BUDAT | MaterialDocument / MaterialDocumentYear / PostingDate | verificato |
| MSEG-ZEILE | MaterialDocumentItem | verificato |
| MATNR | Material | verificato |
| MENGE / MEINS | QuantityInBaseUnit / MaterialBaseUnit (alternativa QuantityInEntryUnit / EntryUnit) | verificato |
| WERKS | Plant | verificato |
| BWART | GoodsMovementType | verificato |
| SGTXT | MaterialDocumentItemText | verificato |
ZNOVA_MM_MVT_TEXT_FIX fa UPDATE MSEG SET SGTXT (riga 22, ATC D): le viste CDS non scrivono; per le scritture il successore letto è I_MATERIALDOCUMENTTP (C1=RELEASED, RAP BO): scrittura su documenti contabilizzati non modificabile con quell'API — gap da verificare.

## EKKO → I_PURCHASEORDERAPI01
| Campo | Elemento | Stato |
|---|---|---|
| EBELN | PurchaseOrder | verificato |
| LIFNR | Supplier | verificato |
| BEDAT | PurchaseOrderDate | verificato |
| LOEKZ | PurchasingDocumentDeletionCode (alias di PurchaseOrderDeletionCode) | verificato |
| BSTYP = 'F' (ordine d'acquisto) | non esiste un elemento PurchasingDocumentCategory: la vista è già limitata a ordini d'acquisto | ipotesi (non trovato il filtro) |

## VBAK → I_SALESDOCUMENT / I_SALESORDER; VBAP → I_SALESDOCUMENTITEM / I_SALESORDERITEM
| Campo | Elemento | Stato |
|---|---|---|
| VBAK-VBELN | SalesDocument | verificato (vbeln as) |
| ERDAT | CreationDate | verificato |
| VKORG | SalesOrganization | verificato |
| KUNNR | SoldToParty | verificato |
| NETWR | TotalNetAmount (I_SALESDOCUMENT) / NetAmount (item) | verificato |
| WAERK | TransactionCurrency | verificato |
| KNUMV (numero documento condizioni) | non esposto: PricingDocument assente in I_SALESDOCUMENT/I_SALESORDER; il pricing si legge dall'associazione _PricingElement (chiave SalesDocument) | verificato (assenza) |
| VBAP-POSNR | SalesDocumentItem | verificato |
| MATNR | Material | verificato |
| KWMENG / VRKME | OrderQuantity (anche RequestedQuantity) / OrderQuantityUnit | verificato |
| WERKS | Plant | verificato |
| ABGRU | SalesDocumentRjcnReason | verificato |
| VBUK-GBSTK (stato globale) | OverallSDProcessStatus (I_SALESDOCUMENT) | verificato |
| VBUK-LFSTK (stato consegna) | OverallDeliveryStatus (I_SALESDOCUMENT) | verificato |
| VBUP-GBSTA (stato posizione) | SDProcessStatus (I_SALESDOCUMENTITEM / I_SALESORDERITEM) | verificato |
| VBUP-LFSTA | DeliveryStatus (item) | verificato |
VBUK/VBUP: API_STATE C1=NOT_RELEASED senza successore; gli stati sono in VBAK/VBAP (Simplification «S4TWL - SD Simplified Data Models», nota 2267306 secondo il ricercatore).

## VBFA → I_SDDOCUMENTMULTILEVELPROCFLOW (indicato da API_STATE) / I_SDDOCUMENTPROCESSFLOW (C1=RELEASED)
| Campo | Elemento | Stato |
|---|---|---|
| VBELV | PrecedingDocument | verificato |
| VBELN | SubsequentDocument | verificato |
| POSNN | SubsequentDocumentItem | verificato |
| VBTYP_N | SubsequentDocumentCategory | verificato |

## VBRK → I_BILLINGDOCUMENT (indicato: I_BILLINGDOCUMENTBASIC)
| Campo | Elemento | Stato |
|---|---|---|
| VBELN | BillingDocument | verificato |
| FKDAT | BillingDocumentDate | verificato |
| VKORG | SalesOrganization | verificato |
| FKSTO (storno) | BillingDocumentIsCancelled | verificato |
| ZUONR | AssignmentReference | verificato (campo letto: sola lettura; ZNOVA_SD_BILLING_RUN lo AGGIORNA con UPDATE, riga 22, ATC D: nessuna API di scrittura letta per questo campo: gap) |

## KNA1 → I_CUSTOMER
| Campo | Elemento | Stato |
|---|---|---|
| KUNNR | Customer | verificato |
| NAME1 | OrganizationBPName1 | verificato |
| ORT01 | CityName | verificato |
| LAND1 | Country | verificato |
| AUFSD (blocco ordini) | OrderIsBlockedForCustomer | verificato |
| SPERR (blocco registrazione) | PostingIsBlocked | verificato |
| LOEVM | DeletionIndicator | verificato |
| SORTL (campo ricerca) | SortField | verificato |

## KONV → I_SALESDOCUMENTPRICINGELEMENT / I_SALESDOCITEMPRICINGELEMENT / I_SALESORDERITEMPRICINGELEMENT (C1=RELEASED, basate su I_PricingElement)
API_STATE indica come successore di KONV I_SLSPRCGCONDITIONRECORD, che è il condition record (come KONP/KONH), NON il valore di pricing di un documento: il successore funzionale per KONV (condizioni del documento) sono le viste PricingElement qui sotto.
| Campo KONV | Elemento | Stato |
|---|---|---|
| KNUMV | PricingDocument (I_SALESDOCITEMPRICINGELEMENT); su I_SALESDOCUMENTPRICINGELEMENT chiave SalesDocument | verificato |
| KPOSN | SalesDocumentItem / PricingDocumentItem | verificato |
| KSCHL | ConditionType | verificato |
| KBETR | ConditionRateValue (o ConditionRateAmount per i tassi in importo) | verificato |
| KWERT | ConditionAmount | verificato |
| KINAK (flag condizione inattiva) | ConditionInactiveReason (iniziale = attiva) | verificato il nome; semantica ipotesi |
| UPDATE KONV SET KBETR (ZNOVA_OB_KONV_FIX_2014) | nessun successore di scrittura letto | gap |

## KONP / A004 (ZNOVA_OB_EDI, obsoleto) → I_SLSPRCGCONDITIONRECORD (C1=RELEASED)
Campi usati: KONP-KNUMH, KONP-KBETR, A004-MATNR/KSCHL/DATBI/KNUMH. La vista I_SLSPRCGCONDITIONRECORD (151 righe lette) è un condition record; la mappa campo per campo non è stata completata (A004 non ha successore in API_STATE: C1=NOT_RELEASED). gap: da fare se l'oggetto resta (è in ZNOVA_OBSOLETE, candidato al ritiro).

## KNKK → I_CREDITMANAGEMENTACCOUNT (C1=RELEASED; SAP Credit Management UKM)
| Campo KNKK | Elemento | Stato |
|---|---|---|
| KUNNR | BusinessPartner (via mappatura cliente→business partner, non letta) | verificato l'elemento, mappatura ipotesi |
| KKBER (area controllo crediti) | CreditSegment (mappatura area→segmento da configurazione, non letta) | ipotesi |
| KLIMK | CustomerCreditLimitAmount | verificato (credit_limit as) |
| SKFOR, SSOBL, SAUFT (esposizione: crediti, impegni speciali, valore ordini) | nessun elemento di esposizione nella vista | gap (esposizione in altre viste UKM, non lette) |
I_BUSINESSPARTNERCREDITPROFILE: C0/C1/C2=NOT_RELEASED.

## NAST → nessun successore rilasciato letto
API_STATE NAST: C1=NOT_RELEASED, nessun successore. I_OUTPUTREQUEST / I_OUTPUTREQUESTITEM (Output Management, APOC) esistono ma C0/C1/C2=NOT_RELEASED. Mappa non possibile: gap.

## KNKK/NAST/VBUK/VBUP: vedi sopra. MARC/LFA1: non usati dal codice ZNOVA*.
