# CC_POTENTIAL_REVIEW — documentation answers (nova-researcher, read 2026-12-04)

Asked by the Lead for A-02. Summary of nova-researcher's reply (it has no file tool; the Lead wrote this file). Sources: SAP API release-state dataset (sap_get_object_details / sap_search_objects, system_type on_premise), SAP Help, ABAP keyword documentation, SAP Community.

## Q1 Pricing element views
I_SALESDOCITEMPRICINGELEMENT (SD-SLS), I_SALESORDERITEMPRICINGELEMENT (SD-SLS-SO), I_BILLINGDOCITEMPRCGELMNTBASIC (SD-BIL): RELEASED, A. Field coverage (PricingDocument / PricingDocumentItem / ConditionType / ConditionAmount) NOT verified (CDS definitions not readable). Indirect: SAP Help OData "Read" examples with PricingDocument and ConditionType (S/4HANA 2025 FPS02, sap-help id 7ccd79f5977c4e28a1d610cba496dd91).

## Q2 Stock
I_MATERIALSTOCK_2, I_STOCKQUANTITYCURRENTVALUE_2 (MM-IM-VDM-SGM), I_PRODUCTSTORAGELOCATIONBASIC (LO-MD-MM): RELEASED, A. MARD: notToBeReleased C, successor I_PRODUCTSTORAGELOCATIONBASIC. Unrestricted stock: MatlWrhsStkQtyInMatlBaseUnit with InventoryStockType '01' in SAP Help API_MATERIAL_STOCK example (sap-help id 0805d101dc5140bb91444c3d6271b984, 2025 FPS02); CDS field list TO VERIFY. I_MaterialStock deprecated → I_MaterialStock_2 (SAP Help, 2402.500).

## Q3 Successors
- KNKK: no record; candidate I_CREDITMANAGEMENTACCOUNT (FIN-FSCM-CR) RELEASED A; coverage TO VERIFY. UKMBP_CMS no record.
- MBEW: no record; candidates RELEASED A: I_PRODUCTVALUATIONBASIC, I_PRODUCTVALUATIONACCT, I_PRODUCTVALUATIONACCOUNTING_2, I_PRODUCTVALUATIONTP_2; coverage TO VERIFY.
- MAKT: no record; I_PRODUCTDESCRIPTION RELEASED A.
- NAST: no record; no released output successor identified (I_OUTPUTREQUEST not found) — TO VERIFY.
- VBUK/VBUP: no record; I_SALESDOCUMENT / I_SALESDOCUMENTITEM RELEASED A; status-field coverage TO VERIFY. FUGR V45A notToBeReleased C, successor I_SALESDOCUMENT.
- BSID/BSAD/BSIK/BSAK/BSIS: no record; I_OPERATIONALACCTGDOCITEM, I_JOURNALENTRYITEM RELEASED A; open/cleared coverage TO VERIFY.
- BAPI_ACC_DOCUMENT_POST: notToBeReleased C (non-compliant for A); BAPI_ACC_DOCUMENTS_RECORD, BAPI_ACC_DOCUMENT_REV_POST classicAPI B; BAPI_ACC_DOCUMENT_CHECK C. BDEF I_JOURNALENTRYTP RELEASED A (Post action TO VERIFY).
- I_PRODUCTTP_2 RELEASED A (MM02-equivalent change TO VERIFY). Parked FI documents: not searched.

## Q4 ABAP Cloud using customer Standard-ABAP objects
ABAP keyword doc ABENABAP_LANGUAGE_VERSIONS, ABENABAP_API_RELEASE, ABENRESTRICTED_VERSION_GLOSRY (latest): code in ABAP for Cloud Development may access released APIs, or objects of the same software component. Customer DDIC/classes in Standard ABAP are usable from ABAP Cloud only if released for it or in the same software component (literal reading); whether this holds on S/4HANA 2025 for standard-language customer objects: TO VERIFY in the system (ATC).

## Q5 BAdI SD_SLS_CHECK_BEFORE_SAVE
RELEASED, A, on_premise (S4CORE, SD-SLS-EXT, ENHS ES_SD_SLS_EXTEND); siblings SD_SLS_CHECK_ITEM/_HEAD/_DELIVSCHED/_DELETE_ITEM and IF_SD_SLS_CHECK_* released A. SAP Help "Custom Logic: Sales Document Check Before Save" (sap-help id a9b714b5261d4c2bb57d9ddfa668b7ed) seen as snippet only. SAP Note 3589866 NOT read; community statements conflict (SD user exits clean-core compliant vs MV45AFZB user exit = B, implicit enhancement = D) — TO VERIFY. MV45AFZZ: no record; V45A C.


---

# Follow-up — A-02's questions (nova-researcher, read 2026-12-04)

General limit: the tools verify release state and software component, NOT CDS field lists; every field-level point below is NOT VERIFIED (to check on api.sap.com / the DDLS).
1. I_SALESDOCITEMPRICINGELEMENT released A (SD-SLS); KNUMV/KPOSN/KSCHL/KBETR/KWERT/KINAK and inactive/statistical conditions: not verified. Partial analogue only for purchasing (I_PurOrdItmPricingElementAPI01: PricingDocument=KNUMV, PricingDocumentItem=KPOSN; SAP Help API CDS Views for Purchase Order, 2025.002).
2. I_JOURNALENTRY released A; parked documents (BSTAT V): not verified. I_PARKEDJOURNALENTRY not found as a released object; no released alternative identified.
3. I_SALESDOCUMENT / I_SALESDOCUMENTITEM released A; GBSTK/LFSTK/GBSTA/LFSTA fields: not verified.
4. I_OPERATIONALACCTGDOCITEM released A; open/cleared marking, customer/vendor/GL coverage, ZFBDT/ZBD1T: not verified.
5. I_CREDITMANAGEMENTACCOUNT released A (FIN-FSCM-CR); limit/exposure fields and whether KNKK is still maintained on 2025: not verified.
6. ABENABAP_API_RELEASE (ABAP keyword doc, CLOUD, read): restricted-language objects may access, "besides some allowed accesses, for example inside the same software component", only released APIs. Same-component access is an allowed exception; its exact application to customer Standard-ABAP DDIC types on 2025 on-premise: not verified.
7. I_MATERIALSTOCK_2, I_STOCKQUANTITYCURRENTVALUE_2 released A; InventoryStockType for INSME: not verified (SAP support content stock table maps quality inspection stock to MARD-INSME, not the CDS view). I_MaterialStock deprecation page is S/4HANA Cloud 2402.500: on-prem 2025 applicability to verify.
8. I_SALESORDERTP released A (SD-SLS-API); EML create coverage of partners/items/schedule lines vs BAPI_SALESORDER_CREATEFROMDAT2: not verified (SAP Help "RAP Business Object for Sales Orders", 2022.000, mentions schedule line creation at item level).
9. I_JOURNALENTRYTP released A (AC-INT); G/L/accrual post coverage and setting XBLNR/ZUONR: not verified.
