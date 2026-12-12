# Stati di rilascio sul sistema S4H (letti 2026-12-12)

Fonte primaria: SAPRead type=API_STATE (ARC-1, ADT, sul sistema S4H, SAP_BASIS 816). Output originale: release-states-raw.json (campo arc). I contratti letti sono C0/C1/C2/C3/C4 come restituiti da ADT: per l'uso in ABAP Cloud conta C1 (RELEASED = livello A); NOT_TO_BE_RELEASED con successore = oggetto interno con sostituto; NOT_RELEASED senza successore = non rilasciato, senza sostituto indicato.

**Confronto con il repository (Cloudification Repository, system_type on_premise): NON eseguito** — la chiamata sap_get_object_details è stata rifiutata a questa copia (le ricerche di documentazione passano dal ricercatore); l'elenco degli oggetti da far leggere è nella sezione QUESTIONS del report. Il confronto qui sotto usa solo (a) l'ATC Z_CLEAN_CORE del sistema, (b) API_STATE del sistema, (c) i dati proxy del ricercatore (private_cloud, docs/program/research/researcher-CR_DISCOVER.md). Stato della nota SAP 3627152 sul sistema: non letto (nessuno strumento ARC-1 di lettura delle note).

## A. Oggetti SAP usati dal codice ZNOVA*

| Oggetto | API_STATE sistema (contratto=stato->successore) | Livello ATC (dove ha finding) | Dato proxy ricercatore | Esito |
|---|---|---|---|---|
| TABL KNKK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZCL_NOVA_FI_CREDIT_EXPOSURE:r.17) ;; C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_SD_CREDIT_CHECK:r.16) | - | coerente / nessun conflitto rilevato |
| TABL BSID | nessun contratto restituito | C "Usage of internal API" (ZCL_NOVA_FI_CUSTOMER_ITEMS:r.12) ;; C "Usage of internal API" (ZNOVA_FI_DUNNING_NOTES:r.20) | - | coerente / nessun conflitto rilevato |
| TABL BSAD | nessun contratto restituito | C "Usage of internal API" (ZCL_NOVA_FI_CUSTOMER_ITEMS:r.20) | - | coerente / nessun conflitto rilevato |
| TABL BSIS | nessun contratto restituito | C "Usage of internal API" (ZNOVA_FI_OPEN_ITEMS:r.15) | - | coerente / nessun conflitto rilevato |
| TABL BSIK | nessun contratto restituito | C "Usage of internal API" (ZNOVA_FI_VENDOR_AGING:r.23) | - | coerente / nessun conflitto rilevato |
| TABL BSAK | nessun contratto restituito | C "Usage of internal API" (ZNOVA_FI_VENDOR_AGING:r.44) | - | coerente / nessun conflitto rilevato |
| TABL BKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_FI_DOC_REPORT:r.19) ;; D "Updating DDIC database tables or DDIC table views is not allowed" (ZNOVA_FI_DUNNING_NOTES:r.30) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_FI_YEAR_END_CLOSE:r.18) | -> I_JOURNALENTRY | coerente / nessun conflitto rilevato |
| TABL BSEG | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_OPERATIONALACCTGDOCITEM; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_FI_DOC_REPORT:r.28) | -> I_OPERATIONALACCTGDOCITEM (C) | coerente / nessun conflitto rilevato |
| TABL SKB1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_GLACCOUNTINCOMPANYCODE; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_FI_GL_ACCOUNTS:r.19) | - | coerente / nessun conflitto rilevato |
| TABL SKAT | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_GLACCOUNTTEXT; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_FI_GL_ACCOUNTS:r.27) | - | coerente / nessun conflitto rilevato |
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_UTIL:r.27) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_MM_MATERIAL:r.36) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_INVENTORY_LIST:r.20) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_MATNR_CONVERT:r.16) | - | coerente / nessun conflitto rilevato |
| TABL MAKT | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_MM_MATERIAL_LABELS:r.16) | - | coerente / nessun conflitto rilevato |
| TABL EKKO | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PURCHASEORDERAPI01; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_MM_PURCHASING:r.23) | -> I_PURCHASEORDERAPI01 | coerente / nessun conflitto rilevato |
| TABL MARD | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_UTIL:r.14) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_MATERIAL_LABELS:r.15) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_UNUSED_RFC:r.15) | -> I_PRODUCTSTORAGELOCATIONBASIC | coerente / nessun conflitto rilevato |
| TABL MBEW | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZCL_NOVA_MM_VALUATION:r.23) | - | coerente / nessun conflitto rilevato |
| TABL MKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTHEADER_2; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_GOODS_MVT_LIST:r.19) | C notToBeReleased -> I_MATERIALDOCUMENTHEADER_2 | coerente / nessun conflitto rilevato |
| TABL MSEG | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTITEM_2; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_GOODS_MVT_LIST:r.20) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_MM_MVT_TEXT_FIX:r.16) ;; D "Updating DDIC database tables or DDIC table views is not allowed" (ZNOVA_MM_MVT_TEXT_FIX:r.22) | C notToBeReleased -> I_MATERIALDOCUMENTITEM_2 | coerente / nessun conflitto rilevato |
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_OB_OLD_PRICING:r.13) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_EDI_EXPORT:r.27) ;; D "Updating DDIC database tables or DDIC table views is not allowed" (ZNOVA_OB_KONV_FIX_2014:r.16) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_SD_RFC:r.26) | C notToBeReleased | coerente / nessun conflitto rilevato |
| TABL KONP | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_EDI:r.17) | - | coerente / nessun conflitto rilevato |
| TABL A004 | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_OB_EDI:r.16) | - | coerente / nessun conflitto rilevato |
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_STATUS_REPAIR:r.14) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_SD_RFC:r.18) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_ORDER_DAO:r.19) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_PRICING:r.12) | - | coerente / nessun conflitto rilevato |
| TABL VBAP | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_ORDER_DAO:r.25) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_SD_DELIVERY_DUE:r.14) | - | coerente / nessun conflitto rilevato |
| TABL VBUK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_OB_STATUS_REPAIR:r.15) ;; C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_SD_ORDER_STATUS:r.31) | - | coerente / nessun conflitto rilevato |
| TABL VBUP | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_SD_DELIVERY_DUE:r.26) ;; C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_SD_ORDER_STATUS:r.38) | - | coerente / nessun conflitto rilevato |
| TABL VBFA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SDDOCUMENTMULTILEVELPROCFLOW; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_DOC_FLOW:r.28) | - | coerente / nessun conflitto rilevato |
| TABL VBRK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_BILLINGDOCUMENTBASIC; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_SD_BILLING_RUN:r.6) ;; D "Updating DDIC database tables or DDIC table views is not allowed" (ZNOVA_SD_BILLING_RUN:r.22) | - | coerente / nessun conflitto rilevato |
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_OB_MIGRATION_1999:r.29) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_SD_EXIT:r.18) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_CUSTOMER:r.25) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZCL_NOVA_SD_CUSTOMER:r.32) | -> I_CUSTOMER | coerente / nessun conflitto rilevato |
| TABL NAST | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_SD_OUTPUT_MONITOR:r.19) | - | coerente / nessun conflitto rilevato |
| TABL DD02L | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_PILOT_PREFLIGHT:r.48) | - | coerente / nessun conflitto rilevato |
| TABL TADIR | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTABAPOBJDIRECTORYENTRY; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_PILOT_PREFLIGHT:r.68) ;; C "Reading from DDIC database tables or DDIC table views is not recommended (successor available)" (ZNOVA_PILOT_PREFLIGHT:r.86) | - | coerente / nessun conflitto rilevato |
| TABL TFDIR | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | C "Reading from DDIC database tables or DDIC table views is not recommended" (ZNOVA_PILOT_PREFLIGHT:r.59) | - | coerente / nessun conflitto rilevato |
| TABL BAPIACHE09 | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIACGL09 | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIACCR09 | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPISDH1 | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPISDH1X | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPISDHD1 | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPISDITM | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIPARNR | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPISCHDL | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIMEPOSCHEDULE | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BAPIMEPOSCHEDULX | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL TLINE | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BDCDATA | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL BDCMSGCOLL | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| TABL RSPARAMS | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| FUNC BAPI_ACC_DOCUMENT_CHECK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | B "Usage of classic API" (ZNOVA_FI_POSTING:r.22) | - | **conflitto**: ATC=B (classic API) / API_STATE sistema C1=NOT_TO_BE_RELEASED (senza successore): livelli diversi |
| FUNC BAPI_ACC_DOCUMENT_POST | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | B "Usage of classic API" (ZNOVA_FI_POSTING:r.32) | C notToBeReleased -> I_JOURNALENTRYTP (A) | **conflitto**: ATC=B (classic API) / dataset(proxy private_cloud)=C notToBeReleased / API_STATE sistema C1=NOT_TO_BE_RELEASED |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| FUNC BAPI_SALESORDER_CHANGE | C0=RELEASED; C1=NOT_RELEASED | B "Usage of classic API" (ZCL_NOVA_SD_ORDER_API:r.27) | - | coerente / nessun conflitto rilevato |
| FUNC BAPI_SALESORDER_CREATEFROMDAT2 | C0=RELEASED->I_SALESORDERTP; C1=NOT_TO_BE_RELEASED->I_SALESORDERTP | B "Usage of classic API (successor available)" (ZNOVA_SD_ORDER_UPLOAD:r.75) | C notToBeReleased -> I_SALESORDERTP (A) | **conflitto**: ATC=B (classic API, successor available) / dataset(proxy)=C notToBeReleased / API_STATE sistema C0=RELEASED, C1=NOT_TO_BE_RELEASED -> I_SALESORDERTP |
| FUNC BAPI_PO_CHANGE | C0=NOT_RELEASED; C1=NOT_RELEASED | B "Usage of transactional-consistent classic API" (ZNOVA_MM_PO_UPLOAD:r.58) | - | coerente / nessun conflitto rilevato |
| FUNC GUI_UPLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | B "Usage of classic API" (ZNOVA_MM_PO_UPLOAD:r.30) ;; B "Usage of classic API" (ZNOVA_SD_ORDER_UPLOAD:r.35) | B classicAPI | coerente / nessun conflitto rilevato |
| FUNC GUI_DOWNLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | B "Usage of classic API" (ZNOVA_OB_EDI:r.14) | - | coerente / nessun conflitto rilevato |
| FUNC READ_TEXT | C0=NOT_RELEASED; C1=NOT_RELEASED | B "Usage of transactional-consistent classic API" (ZCL_NOVA_SD_ORDER_API:r.48) | - | coerente / nessun conflitto rilevato |
| FUNC CONVERSION_EXIT_MATN1_INPUT | C0=NOT_RELEASED; C1=NOT_RELEASED | B "Usage of transactional-consistent classic API" (ZNOVA_MM_UTIL:r.15) | - | coerente / nessun conflitto rilevato |
| FUNC LIST_FREE_MEMORY | C0=NOT_RELEASED; C1=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| FUNC JOB_OPEN | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->CL_APJ_RT_API | B "Usage of classic API (successor available)" (ZNOVA_USAGE_JOB:r.45) | - | **conflitto**: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API |
| FUNC JOB_CLOSE | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->CL_APJ_RT_API | B "Usage of classic API (successor available)" (ZNOVA_USAGE_JOB:r.65) | - | **conflitto**: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API |
| CLAS CL_SALV_TABLE | C1=NOT_RELEASED; C4=NOT_RELEASED | B "Usage of classic API" (ZNOVA_SD_ORDER_MONITOR:r.52) | B classicAPI | coerente / nessun conflitto rilevato |
| CLAS CX_SALV_MSG | C1=NOT_RELEASED; C4=NOT_RELEASED | B "Usage of classic API" (ZNOVA_SD_ORDER_MONITOR:r.56) | - | coerente / nessun conflitto rilevato |
| CLAS CL_SYSTEM_UUID | C1=RELEASED; C4=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| CLAS CX_UUID_ERROR | C1=RELEASED; C4=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| CLAS CL_ABAP_CLASSDESCR | C1=RELEASED; C4=NOT_RELEASED | nessun finding | A released | coerente / nessun conflitto rilevato |
| CLAS CL_ABAP_OBJECTDESCR | C1=RELEASED; C4=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| DDLS I_JOURNALENTRY | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |
| DDLS I_SALESDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | nessun finding | - | coerente / nessun conflitto rilevato |

Nota viste di database BSID, BSAD, BSIS, BSIK, BSAK (tabelle logiche): letti come VIEW -> C3=NOT_RELEASED, nessun successore da API_STATE; ATC: «Usage of internal API» (C). Il successore funzionale (indici secondari di BSEG, I_OPERATIONALACCTGDOCITEM / I_JOURNALENTRYITEM, entrambi C1=RELEASED) viene dalle fonti del ricercatore (ACDOCA / BSEG), non da API_STATE.

## B. Successori candidati (viste CDS) — stato letto sul sistema

Nota (correzione fase 2b-1): per I_CREDITMANAGEMENTACCOUNT, I_SALESDOCUMENTPRICINGELEMENT, I_SALESDOCITEMPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT, I_SDDOCUMENTPROCESSFLOW, I_OUTPUTREQUEST, I_OUTPUTREQUESTITEM e I_BUSINESSPARTNERCREDITPROFILE l'output originale dell'API_STATE NON è in release-states-raw.json: in docs/program/research/ddls/ ci sono solo i sorgenti DDLS (lifecycle.contract: #PUBLIC_LOCAL_API per le tre viste PricingElement, #SAP_INTERNAL_API per I_BUSINESSPARTNERCREDITPROFILE, nessun contratto per I_OUTPUTREQUEST e I_CREDITMANAGEMENTACCOUNT). Lo stato di queste righe va riletto con API_STATE prima di fondarvi una decisione.

| Vista | Stato contratti | Usata come successore di |
|---|---|---|
| I_JOURNALENTRY | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | BKPF |
| I_JOURNALENTRYITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | BSEG/ACDOCA |
| I_OPERATIONALACCTGDOCITEM | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | BSEG, BSID/BSAD/BSIK/BSAK/BSIS |
| I_GLACCOUNTINCOMPANYCODE | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | SKB1 |
| I_GLACCOUNTTEXT | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | SKAT |
| I_PRODUCT | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | MARA |
| I_PRODUCTTEXT | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | MAKT |
| I_PRODUCTSTORAGELOCATIONBASIC | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | MARD (solo chiave) |
| I_MATERIALSTOCK | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | MARD (quantità) |
| I_PRODUCTVALUATION | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | MBEW |
| I_PURCHASEORDERAPI01 | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | EKKO |
| I_MATERIALDOCUMENTHEADER_2 | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | MKPF |
| I_MATERIALDOCUMENTITEM_2 | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | MSEG |
| I_SALESDOCUMENT | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBAK, VBUK |
| I_SALESDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBAP, VBUP |
| I_SALESORDER | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBAK |
| I_SALESORDERITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBAP |
| I_CUSTOMER | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | KNA1 |
| I_SUPPLIER | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | LFA1 |
| I_BILLINGDOCUMENT | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBRK |
| I_BILLINGDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | VBRP |
| I_DELIVERYDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | LIPS |
| I_SLSPRCGCONDITIONRECORD | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | KONP/KONH (condition record; indicato come successore di KONV da API_STATE, ma NON è il pricing del documento: vedi fieldmaps.md) |
| I_PRODUCTPLANTBASIC | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | MARC |
| I_SALESDOCUMENTPRICINGELEMENT | C1=RELEASED (letto) | KONV/PRCD_ELEMENTS a livello documento (pricing elements) |
| I_SALESORDERITEMPRICINGELEMENT | C1=RELEASED (letto) | KONV/PRCD_ELEMENTS a livello posizione ordine |
| I_SALESDOCITEMPRICINGELEMENT | C1=RELEASED (letto) | KONV/PRCD_ELEMENTS a livello posizione documento |
| I_CREDITMANAGEMENTACCOUNT | C1=RELEASED (letto) | KNKK (SAP Credit Management, UKM; campi limite/esposizione non presenti nella vista: vedi fieldmaps.md) |
| I_BUSINESSPARTNERCREDITPROFILE | C0/C1/C2=NOT_RELEASED | KNKK: non rilasciata |
| I_SDDOCUMENTPROCESSFLOW | C1=RELEASED | VBFA (alternativa a I_SDDOCUMENTMULTILEVELPROCFLOW) |
| I_OUTPUTREQUEST / I_OUTPUTREQUESTITEM | C0/C1/C2=NOT_RELEASED | NAST (Output Management): non rilasciate |

Non letti con API_STATE (errore 400 ADT, oggetto probabilmente inesistente a questo nome): I_SALESDOCUMENTITEMPRCGELMNT, I_SLSPRCGCNDNRECORDVALIDITY, I_PRODUCTPLANTSTOCK.

## C. Conferma dei dati proxy del ricercatore (private_cloud) sul sistema

| Dato proxy | Sul sistema S4H (API_STATE) | Esito |
|---|---|---|
| BAPI_ACC_DOCUMENT_POST: C notToBeReleased -> I_JOURNALENTRYTP | FUNC BAPI_ACC_DOCUMENT_POST -> C1=NOT_TO_BE_RELEASED, nessun successore in API_STATE | parzialmente confermato: stato sì, successore I_JOURNALENTRYTP non restituito da API_STATE |
| BAPI_SALESORDER_CREATEFROMDAT2: C notToBeReleased -> I_SALESORDERTP | FUNC BAPI_SALESORDER_CREATEFROMDAT2 -> C0=RELEASED->I_SALESORDERTP; C1=NOT_TO_BE_RELEASED->I_SALESORDERTP | successore confermato; ma C0=RELEASED non era nel dato proxy: possibile conflitto di lettura |
| KONV C notToBeReleased -> (PRCD_ELEMENTS) | TABL KONV -> C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD | stato confermato; successore diverso (API_STATE indica I_SLSPRCGCONDITIONRECORD) |
| MSEG/MKPF C notToBeReleased -> I_MATERIALDOCUMENTITEM_2 / _HEADER_2 | TABL MSEG / MKPF -> C1=NOT_TO_BE_RELEASED -> stessi successori | confermato |
| CL_SALV_TABLE B classicAPI | CLAS CL_SALV_TABLE -> C1/C4=NOT_RELEASED | coerente con classic API (il livello B viene dall'ATC, non da API_STATE) |
| GUI_UPLOAD B classicAPI | FUNC GUI_UPLOAD -> C0/C1=NOT_RELEASED | coerente (B dall'ATC) |
| CL_ABAP_TYPEDESCR A | CLAS CL_ABAP_CLASSDESCR/OBJECTDESCR (stessa famiglia) -> C1=RELEASED | confermato per CL_ABAP_CLASSDESCR e CL_ABAP_OBJECTDESCR (usate dal driver) |
| REUSE_ALV_GRID_DISPLAY non trovato | FUNC REUSE_ALV_GRID_DISPLAY -> C0/C1=NOT_RELEASED (esiste, non rilasciato) | sul sistema esiste: non trovato nel dataset ≠ non esistente; NON usato dal codice ZNOVA* |
| WS_UPLOAD non trovato | FUNC WS_UPLOAD -> C0/C1=NOT_RELEASED | esiste, non rilasciato; NON usato dal codice ZNOVA* |
| I_ProductTP non trovato | - -> non letto | non verificato (non usato) |
| API_SALES_ORDER_SRV non trovato | - -> non letto (servizio OData, fuori da API_STATE) | non verificato |

## D. Conflitti (due fonti, due livelli: nessun livello scelto)

- «conflitto» FUNC BAPI_ACC_DOCUMENT_POST: ATC=B (classic API) / dataset(proxy private_cloud)=C notToBeReleased / API_STATE sistema C1=NOT_TO_BE_RELEASED
- «conflitto» FUNC BAPI_ACC_DOCUMENT_CHECK: ATC=B (classic API) / API_STATE sistema C1=NOT_TO_BE_RELEASED (senza successore): livelli diversi
- «conflitto» FUNC BAPI_SALESORDER_CREATEFROMDAT2: ATC=B (classic API, successor available) / dataset(proxy)=C notToBeReleased / API_STATE sistema C0=RELEASED, C1=NOT_TO_BE_RELEASED -> I_SALESORDERTP
- «conflitto» FUNC JOB_OPEN: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API
- «conflitto» FUNC JOB_CLOSE: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API

Il dato di partenza (livello) resta quello dell'ATC Z_CLEAN_CORE; il conflitto è da risolvere con il Cloudification Repository on_premise (vedi QUESTIONS).
