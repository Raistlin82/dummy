# Non-Z namespaces in the system — raw data for CC_PERIMETER

Run: 2026-12-04T15:39Z–15:57Z (sandbox `date -u`), by a copy of the Lead (A-01), Nova ARC-1 read-only. System S4H (SID from the where-used header "[S4H]"), S/4HANA 2025 FPS01 family, SAP_BASIS 816, user KEY2_DEV.

## Result in short
- **No namespace with ZNOVA objects**: every object of the perimeter is in the customer name range Z (SAPSearch `Z*NOVA*`, `Y*NOVA*`, `ZNOVA*`: all hits in ZNOVA* packages).
- **No partner or add-on software component is installed**: `SAPRead COMPONENTS` returns 90 components, all SAP (S4CORE/S4FND/S4CEXT/S4COREOP/S4DEPREC 109 SP01, SAP_BASIS/SAP_ABA/SAP_BW/SAP_GWFND/SAP_UI 816 SP01, EA-DFPS/EA-PS/FI-CAX/IS-OIL/IS-PRA/IS-PS-CA/IS-UT/MDG_APPL/MDG_FND 809 SP01, S4HCM 102 SP03 with 59 subcomponents S4HCMC*/S4HCMGXX/S4HCMRXX, GBX01HR5 605 SP34, UIHR002 100 SP30, UIMDG001 200 SP13, UIS4H 109 SP01, PERSONAS 300 SP20, ST-PI 740 SP33, ST-A/PI 01X_731) plus the customer components **HOME**, **LOCAL**, **ZCUSTOM_DEVELOPMENT** ("Cloud-Ready Custom Development") and **ZLOCAL** ("Cloud-Ready Local Custom Development"). No /XYZ/ partner product appears as a software component.
- **232 namespaces** /XXX/ appear in package names (list below). On the evidence above they belong to SAP components (SAP industry solutions, localizations, generated objects /1…/); **owner, vendor and role of each namespace are NOT established**.

## How I looked
1. `SAPSearch query="/*" (all types, max 1000)` → capped at 1000, first namespaces only.
2. `SAPSearch query="/<c>*" objectType=DEVC max 1000` for c in 0–9, A–Z (36 calls) → /P* and /S* capped at 1000, so
3. `SAPSearch query="/P<c>*"` and `"/S<c>*"` objectType=DEVC (74 calls, c in 0–9, A–Z, _) → none capped. Namespaces = distinct /XXX/ prefixes of the package names found.
4. `SAPRead type=COMPONENTS` → installed software components (above).
5. `SAPSearch query="*"` / `"/*"` objectType=NSPC → no results (namespace objects are not indexed by the ADT search).

## What I could not establish, and why
- **Owner / vendor / role (producer or recipient) / released version per namespace**: they are in table TRNSPACE (and TRNSPACETT). `SAPRead type=TABLE_QUERY name=TRNSPACE` was **refused** by the permission check: "table data is read only in the steps that declare it (CC_PERIMETER), not in a step not known" — the check did not recognise the current step. Not worked around. If the Lead obtains the step context, one read of TRNSPACE (columns NAMESPACE, ROLE, OWNER… ) closes this point.
- **Namespaces that have objects but no package with the namespace prefix** are not in this list (the search was on package names). A namespace that owns only objects in non-namespaced packages would be missed.
- **Software component of each namespaced package**: not returned by SAPSearch/SAPRead DEVC.

## Namespaces found in package names (232)
| Namespace | Packages found | Example packages (description) |
|---|---|---|
| `/1BS/` | 1 | /1BS/SADL_QE_TEST (SADL Query Engine test with ABAP namespace) |
| `/1CRMES/` | 2 | /1CRMES/ES_GEN (Generated structures for CRM Enterprise Search); /1CRMES/ES_GEN_APPL (Generated structures for CRM Enterprise Search - Application) |
| `/1CRMWSC/` | 1 | /1CRMWSC/WSC_GEN (for generated types used by web service consumption) |
| `/1FTLM/` | 1 | /1FTLM/GEN (Financial Services: Limitmanagement generierte Objekte) |
| `/1SAP1/` | 4 | /1SAP1/BKDG0 (Generierte Objekte FDÜ/ALE-Schnittstelle); /1SAP1/CNV_GEN (Umstellung: generierte Objekte) |
| `/1SDBF12L/` | 1 | /1SDBF12L/KONLI (Generation: Pricing Report) |
| `/1WDA/` | 2 | /1WDA/SWDP_NAMESPACE_TESTS (Namespace Tests for Web Dynpro); /1WDA/URD2 (Web Dynpro Runtime: Generierte Adapter für SSR <-> URD2) |
| `/ACCGO/` | 225 | /ACCGO/ACM (ACM Main Package for Fiori Backend); /ACCGO/ACMCM_BW (ACM BW) |
| `/ACI/` | 25 | /ACI/BAPI_CRM (BAPI Wrappers - Service Core); /ACI/BAPI_FRAMEWORK (Asset Central Integration - BAPI Wrappers) |
| `/AIF/` | 114 | /AIF/ABAPGIT_AIFC (AIF Monitoring FIORI); /AIF/ADT (AIF ABAP Development Tools) |
| `/AIFX/` | 7 | /AIFX/ECH (ECH enablement); /AIFX/MAIN (SAP Application Interface Framework - Extension) |
| `/APE/` | 26 | /APE/BACKING_SERVICE (Backing Service Artifacts); /APE/BACKING_SERVICE_APPL (Backing Service: Interfaces / Access Factory & Classes) |
| `/APEU/` | 17 | /APEU/APPLICATION (Application Layer Artifacts); /APEU/AP_MCM (Application Layer - Measurement Concept Mgmt.) |
| `/ASU/` | 9 | /ASU/GMT (ASU: General Maintenance Tool); /ASU/MAIN (Application-Specific Upgrade) |
| `/ATL/` | 19 | /ATL/AA_DEV (FI-AA Development); /ATL/AA_INVEST_CENTER (מרכז השקעות) |
| `/B2S/` | 1 | /B2S/DASHBOARD (B2S Dashboard APIs) |
| `/BA1/` | 17 | /BA1/AL_C0_DEEP_MVC (Tool for Deep "Move Corresponding"); /BA1/F4 (Market data) |
| `/BCV/` | 23 | /BCV/AUTH (); /BCV/BCV_MAIN (BCV Main Package) |
| `/BDL/` | 6 | /BDL/BDL3N (Already existing objects of SDCC in release 4*); /BDL/BDL6 (Service data download (releaseindependend)) |
| `/BDTS/` | 13 | /BDTS/BASE_EXTRACTOR (Base Extractor Package: Business & Data Transformation); /BDTS/COMMAND (Command Package: Business & Data Transformation) |
| `/BEV1/` | 20 | /BEV1/DSD_BADI_IMPL (DSD: BEV* BADI Implementations with EA-SCM Switch); /BEV1/EM (Empties Management) |
| `/BEV2/` | 1 | /BEV2/QRT_RU_SCR_000147 (Not used objects of /BEV2/ but with references in ZDEP) |
| `/BEV3/` | 1 | /BEV3/QRT_RU_GENERIC (Obsolete objects which cannot be deleted yet for tech reason) |
| `/BEV4/` | 2 | /BEV4/PL (Pendulum List Indirect Sales); /BEV4/PL_EHP5_ARC (Pendulum List Indirect Sales EhP5) |
| `/BGLOCS/` | 5 | /BGLOCS/DEPREC (Deprecated Objects); /BGLOCS/FI (CEE Financials and Logistics - Bulgaria) |
| `/BOBF/` | 59 | /BOBF/ATTACHMENT_FOLDER (DO Attachment Folder); /BOBF/BUFFER (Business Object Processing Buffer Management) |
| `/BODS/` | 3 | /BODS/RS_DS_FM_APPL (DataServices: ECC related Functions); /BODS/RS_DS_FM_BASIS (Data Services Basis-Part) |
| `/BOFU/` | 54 | /BOFU/ADDRESS_ADAPTER (Address adapter framework (missing 7.10 functionality)); /BOFU/ADDRESS_DO (DO Address) |
| `/BOPF/` | 7 | /BOPF/ABAP_UNIT (Business Object Processing Framework ABAP Unit); /BOPF/BUFFER (Business Object Processing Buffer Management) |
| `/BPR3MI/` | 1 | /BPR3MI/OIM (Best Practices IS-MINE Mining) |
| `/BSAM/` | 3 | /BSAM/CONFIG (Status Management: Configuration); /BSAM/FRAMEWORK (Stauts Managment: Framework) |
| `/BSNAGT/` | 9 | /BSNAGT/ALERT (MBC Connector Alerts); /BSNAGT/COMMUNICATION (BSN agent communication) |
| `/BUILD/` | 29 | /BUILD/ (Build Framework); /BUILD/AUNIT_COBERTURA (AUNIT COVERAGE COBERTURA Format) |
| `/CBAD/` | 2 | /CBAD/QRT_RU_GENERIC (Obsolete objects which cannot be deleted yet for tech reason); /CBAD/QRT_RU_SCR_000048 (Reuse Package for SCR_000048) |
| `/CCEE/` | 25 | /CCEE/BG (Localization Bulgaria); /CCEE/EE (Localization Estonia) |
| `/CCIS/` | 9 | /CCIS/CCISCORRESP (Accounts correspondense); /CCIS/CCISFI-AA (FI-AA messages) |
| `/CDBASIS/` | 9 | /CDBASIS/BASE (Common Layer Basis); /CDBASIS/CUST (Generic Customizing) |
| `/CEECV/` | 18 | /CEECV/BEFI (Estonia - Financials); /CEECV/BELO (Estonia - Logistics) |
| `/CEEIB/` | 3 | /CEEIB/SK (Banking localization for Slovakia); /CEEIB/SK_SFWS (Banking Localization for Slovakia - Switch Package) |
| `/CEEIS/` | 1 | /CEEIS/RU (FS-CM Russia: Accounting) |
| `/CEEISUT/` | 2 | /CEEISUT/IST (IS-T Localization for CEE - BC Sets); /CEEISUT/ISU (IS-U Localization for CEE - BC Sets) |
| `/CEEPS/` | 1 | /CEEPS/CZDM (Public sector - Document management) |
| `/CEERE/` | 2 | /CEERE/DANNEM (); /CEERE/GLO_REFX_CZ () |
| `/CEM/` | 1 | /CEM/EE_COMMON (Entitlements Engine - Common Objects) |
| `/CFG/` | 121 | /CFG/APPL (Business Application Layer); /CFG/APPL_ACT (Activity) |
| `/CLMDV/` | 28 | /CLMDV/COMMON (Common); /CLMDV/CONFIGURATION (Tool Configuration) |
| `/CMIS/` | 1 | /CMIS/_GEN (Development class for generated objects in CMIS (/CMIS/)) |
| `/CNV/` | 1 | /CNV/GEN (Migration: generated objects) |
| `/CPD/` | 78 | /CPD/AVR (Confluence Analytics UI); /CPD/AVR_ANALYTICS_BI_CONT (Analytics BI Cont) |
| `/CPMB/` | 3 | /CPMB/CPMB (Business Planning and Consolidation Application Components); /CPMB/CPMB_AKH (AKH for CPM) |
| `/CRMMW/` | 1 | /CRMMW/ADP (CRM MW Adapter: Check Functions with Names) |
| `/CRMS/` | 3 | /CRMS/CMG_PARTNER (Partner Processing Case Management); /CRMS/CMG_PPF (CRM Case Management: Post Processing Framework (PPF)) |
| `/CRYSTAL/` | 1 | /CRYSTAL/BC (Business Objects Integrated Reporting) |
| `/CUM/` | 16 | /CUM/ADMIN (Compatible Units: Administrative Data); /CUM/ARCHIVING (Compatible Units: Archiving) |
| `/CWM/` | 22 | /CWM/APPL (R/3 Applications); /CWM/APPL_DELETE (Orphaned CWM Objects) |
| `/DMBE/` | 120 | /DMBE/ATTACHMENT_SERVICE (Attachment Service); /DMBE/BO_COMMON (Core Business Common Objects) |
| `/DMIS/` | 1 | /DMIS/_GEN (Dev class foir generated objects in DMIS) |
| `/DSD/` | 31 | /DSD/CA (Direct Store Delivery - Cross-Application); /DSD/CP (Cash Payer) |
| `/EACA/` | 21 | /EACA/BTA_PROFIT (Business Transaction Profitability Management); /EACA/COST_AND_REVENUE_JOURNAL (Journal for Costs and Revenues) |
| `/EACC/` | 47 | /EACC/ABSTRACT_JOURNAL (Abstract Journal in e-Accounting); /EACC/ABSTRACT_VIEW (Abstract View in e-accounting) |
| `/EAMPLM/` | 2 | /EAMPLM/CORE (Structure Package EAM for PLM (PLMWUI) reuse); /EAMPLM/EAMWS (EAM Worker Safety in PLMWUI) |
| `/ECRS/` | 10 | /ECRS/BL_CD (ECR: Business Logic - Customizing); /ECRS/BL_MD (ECR: Business Logic - Master Data) |
| `/EHSMM01/` | 1 | /EHSMM01/LWM_SAFETY_OBSERVAT (Structure Package for EHSM Safety Observation Mobile App) |
| `/EIO/` | 1 | /EIO/APO_INT (SAP EIS Integration) |
| `/ERP/` | 3 | /ERP/FCOM_PLANNING_CORE_CONT (Planning Content); /ERP/FINS_RTC_CONT (Real-Time Consolidation BW contents) |
| `/FLDQ/` | 7 | /FLDQ/DQM_GEN_MTC (DQM for SAP: MDG generic matching); /FLDQ/DQM_ON_DQAAS (Objects related to DQaaS integration) |
| `/FMP/` | 4 | /FMP/MP_DDIC (Flexible Material Prices); /FMP/MP_IMPL (Flexible Material Prices Implementations) |
| `/FSCAA/` | 1 | /FSCAA/CSL (FS-CAA Service Layer) |
| `/FSCMA/` | 1 | /FSCMA/IS (FSCM: Transient Analytics) |
| `/FSIH/` | 25 | /FSIH/AI_BUSINESS_PARTNER (Business Partner: Integration Layer); /FSIH/AI_BUSINESS_PARTNER_MAIN (Business Partner: Integration and Outbound Layer) |
| `/FTI/` | 22 | /FTI/AUTHORING (DO NOT USE - OBSOLOTE); /FTI/BCINFO (Display configuraiton changes) |
| `/GC1/` | 4 | /GC1/BASIC_CONTENT (Garbage Collector Basic Content); /GC1/FRAMEWORK (Garbage Collector Framework) |
| `/GRC/` | 2 | /GRC/APPL (GRC Integration); /GRC/FINB (GRC Integration (Financial Basis)) |
| `/GSINS/` | 40 | /GSINS/BR (FS-CD: Localization Brazil); /GSINS/BR_EHP6 (FS-CD Brazil: Switched Package) |
| `/IAM/` | 21 | /IAM/ (Structure package of Issue and Activity Management (IAM)); /IAM/ACTIVITY (Business Object Activity - Implementation) |
| `/IBPP/` | 2 | /IBPP/PLUG_IN_R3 (IBPP: Services and APIs); /IBPP/PREF_OPTIMIZATION_R3 (IBPP: Optimization Services in Feeder System) |
| `/IBS/` | 29 | /IBS/RB (iBS: Reserve for Bad Debt); /IBS/RBD-TOOL (Value Adjustments (iBS)) |
| `/IBX/` | 80 | /IBX/BASIS (); /IBX/BA_DDIC (General DDIC Objects) |
| `/ICAPPS/` | 1 | /ICAPPS/SB_STR_PKG (SAP BP for sSuite: Implementation Cockpit Apps Structure Pkg) |
| `/ICMTEST/` | 1 | /ICMTEST/CS_A (New Package for Testing) |
| `/ILE/` | 12 | /ILE/ANNEX (Annexing - General data); /ILE/ANNEX_SWFS (Switch Package for Annexing) |
| `/INCMD/` | 4 | /INCMD/APPLICATION (Interchangeability Masterdata Application); /INCMD/GUI (Interchangeability Masterdata GUI) |
| `/IPRO/` | 20 | /IPRO/ADDIN (MS Word Addin); /IPRO/ARCHIVE (Archiving for Document Builder) |
| `/ISDFPS/` | 179 | /ISDFPS/ACCOUNTING (Accounting Part - Organizational Flexibility DFPS); /ISDFPS/APPEND (Appends from Switch Packages) |
| `/ISIDEX/` | 10 | /ISIDEX/EE80 (IDEX Customizing); /ISIDEX/EE_DATEX (IDEX Data Exchange) |
| `/IWBEP/` | 314 | /IWBEP/740_EXTENSIONS (Gateway - Backend Enablement - 740 Extensions); /IWBEP/740_SAMPLE_BASIC (OData Channel - Basic Sample Service - 7.40 only) |
| `/IWCOR/` | 31 | /IWCOR/OPEN_API (OpenAPI library); /IWCOR/SATOM (ATOM Library) |
| `/IWFND/` | 102 | /IWFND/740_COMMON (SAP GW Framework - 740 Extension - Shared - fully translated); /IWFND/740_MGW_PUSH (SAP GW Framework: 740 Notification Framework extensions) |
| `/IWHDB/` | 5 | /IWHDB/COS (SAP Gateway - Integration into HANA database - Common); /IWHDB/COS_MESSAGES (SAP Gateway-Integration into HANA database - Message Classes) |
| `/IWNGW/` | 43 | /IWNGW/BEP (Notification Channel - Backend Components); /IWNGW/BEP_COF (Notification Channel- BEP - Configuration) |
| `/IWPGW/` | 14 | /IWPGW/MAIN (Process Gateway); /IWPGW/PGW (Process Gateway Main Package) |
| `/IWWRK/` | 18 | /IWWRK/BASIS (Workflow BASIS functionality - owned by BASIS itself); /IWWRK/BASIS_ADMIN (Workflow BASIS - Administration) |
| `/IWXBE/` | 68 | /IWXBE/APPLICATION (EEE - Simple Framework Application); /IWXBE/CFG (EEE - Configuration) |
| `/J7L/` | 13 | /J7L/ (Software Component REA); /J7L/BI (REA BI Interface) |
| `/KJCH1/` | 2 | /KJCH1/CH01 (Rebate Function Japan); /KJCH1/CH01_SF (Rebate Function Japan - Switch Framework Objects) |
| `/KJEDM/` | 2 | /KJEDM/EDM (Expiration Date Management Japan); /KJEDM/EDM_SF (Expiration Date Management Japan - Non Switchable Objects) |
| `/KJRTAX01/` | 1 | /KJRTAX01/FI-AA (Asset Accounting Japan - Cover Sheet and Detail List Japan) |
| `/KYK/` | 1 | /KYK/QRT_RU_GENERIC (Obsolete objects which cannot be deleted yet for tech reason) |
| `/LIME/` | 22 | /LIME/AKH (AKH Parts of Lime (Required Dummy Collection)); /LIME/COL (To be Deleted, After Transport of Dependent TADIR Entries) |
| `/LIMEB/` | 4 | /LIMEB/ACH (Application Component Hierarchy LIMEB); /LIMEB/AI (LIME BPI Application Interface) |
| `/LSIERP/` | 4 | /LSIERP/FKK_APPL (FI-CA Enhancements for Leasing); /LSIERP/FKK_APPL_SFWS (FI-CA Enhancements for Leasing) |
| `/LTB/` | 61 | /LTB/ATC (ATC check help functions for source code based objects); /LTB/ATC_GEN (Package for generated ABAP classes) |
| `/MDG/` | 3 | /MDG/FIN_MDGF_STRUCTURES (Generated Structures for MDGF Content); /MDG/FND_SAMPLE_STRUCTURES (MDG: Foundation Sample (Generated Structures)) |
| `/MDGBP/` | 1 | /MDGBP/MDG_BS_BP_STRUCTURES (MDG: Business Partner - Generated Structures) |
| `/MDGBPX/` | 4 | /MDGBPX/MDG_BS_ECC_CUST_STRCS (Master Data Governance: Generated Structures Customer); /MDGBPX/MDG_BS_ECC_OBINT_STRCS (Master Data Governance: Generated Structures Obj.Integration) |
| `/MDGFIN/` | 1 | /MDGFIN/MDG_BS_FIN_STRUCTURES (MDG Financials Generated Objects) |
| `/MDGMM/` | 1 | /MDGMM/MDG_BS_MAT_STRUCTURES (MDG: Material generated structures) |
| `/MERP/` | 48 | /MERP/AUT (ABAP Unit Test); /MERP/CUSTOMIZING (Configuration and Customization for S4CORE Application AddOn) |
| `/MEWM/` | 13 | /MEWM/EFI_BTX (EFI Event - Transaction Data); /MEWM/EFI_MD (EFI Event - Master Data) |
| `/MFND/` | 15 | /MFND/AUT (ABAP Unit Test); /MFND/CORE (Foundation Framework Core Objects) |
| `/MISU/` | 15 | /MISU/CUSTOMIZING (Configuration and Customization for S4 ISU Application AddOn); /MISU/EFI_BTX (EFI Event - Transaction Data) |
| `/MOC/` | 12 | /MOC/ (Structure package of Management of Change (MoC)); /MOC/API (Management of Change: API) |
| `/MSG/` | 5 | /MSG/4_PM_CORE (PM.Connection Core); /MSG/4_PM_DESIGNTIME (PM.Connection DesignTime) |
| `/MVA/` | 191 | /MVA/AMA_BCA_A (FS-PM Auto: Business Function Administration); /MVA/AMA_CHANNEL_A (FS-PM Auto: Channel Administration) |
| `/NFM/` | 14 | /NFM/CA (NF Metal Processing: Cross-Application); /NFM/CA-ALE (NF Metal Processing: IDoc Interface) |
| `/OEWB/` | 1 | /OEWB/CORE (Order Engineering Workbench: Basic Functions) |
| `/OHS4/` | 1 | /OHS4/ENH (Global Enhancements for OHS4) |
| `/OLC/` | 6 | /OLC/ADMIN (OLC: Administrative Data); /OLC/ENHANCEMENTS (OLC: Enhancements) |
| `/OSP/` | 12 | /OSP/APPL (Office Suite Program - work list functionality); /OSP/APPLICATION (General OSP strcuture package for application) |
| `/PERSONAS/` | 96 | /PERSONAS/ADMIN (Personas Admin UI Application Package); /PERSONAS/ADMIN_APPS (Personas Admin UI Applications) |
| `/PF1/` | 740 | /PF1/ACCRUAL (Main package for the accrual component); /PF1/ACCRUAL_CUSTOMIZING (customizing for the accrual component) |
| `/PICM/` | 30 | /PICM/ANALYTICS (PICM Analytics); /PICM/ANALYTICS_UI (PICM Analytics UI) |
| `/PLMB/` | 192 | /PLMB/BA (Base Layer); /PLMB/BA_ACE (Access Control Engine) |
| `/PLMI/` | 476 | /PLMI/ACM_SFWS_S4_01 (Switch package for ACM in S4); /PLMI/AL (Access Layer) |
| `/PLMPCV/` | 16 | /PLMPCV/CX (PCV Exceptions); /PLMPCV/FND (PCV Foundation Layer) |
| `/PLMU/` | 264 | /PLMU/ACC_SFWS_ENH_01 (Switched Package for ACC); /PLMU/ACL_SFWS_UI_ENH_01 (Switched Package for ACL) |
| `/PM0/` | 768 | /PM0/3ET_ENTITY_EXTENSION (Entity Extension); /PM0/3E_TOOLS (3E Tools) |
| `/PMG/` | 276 | /PMG/GE (Main Package für Group Extension development); /PMG/GE_BASIS (Structure Package FS-PM Group Component) |
| `/PRA/` | 81 | /PRA/ (Road Map); /PRA/ACCOUNTING_DOCUMENT (Accounting document) |
| `/PREPAY/` | 11 | /PREPAY/ABD (/PREPAY/: IS-U Prepay RCS Account Balance Package); /PREPAY/APP (/PREPAY/: IS-U Prepay RCS Application Package) |
| `/PSPRO/` | 2 | /PSPRO/BASIS (tables, structures, general infrastructure); /PSPRO/CONTENTMODEL (Contentmodels for Records mangement) |
| `/QOS/` | 3 | /QOS/DOCFLOW (Document Flow); /QOS/MAIN (Quantity Offsetting Service) |
| `/RPM/` | 18 | /RPM/ (Resource and Portfolio Management (xRPM)); /RPM/API (xRPM External Interfaces) |
| `/S4PPM/` | 118 | /S4PPM/COMMON_API (EPPM Common API); /S4PPM/COMMON_API_BLKFUNC (Block function parts of the RAP BEDF/IDL implementation) |
| `/SAIS/` | 2 | /SAIS/TOOLS (SAP Audit Information System - Toolbox Extension) |
| `/SAM4U/` | 6 | /SAM4U/EXTRACTOR (Software Asset Management 4 You Extractor); /SAM4U/MAIN (Software Asset Management 4 You) |
| `/SAPAPO/` | 828 | /SAPAPO/ADJUST_FILL_LEVELS (General Artifacts for Adjust Fill Levels); /SAPAPO/ADV (Advanced Macros) |
| `/SAPBOQ/` | 6 | /SAPBOQ/ASMD (SAPBOQ: Master data for service composite); /SAPBOQ/DDIC (SAP: Bill of Quantities - Dictionary Objects Definition) |
| `/SAPCE/` | 86 | /SAPCE/FK (FI-CA localization CE); /SAPCE/FKBG (FI-CA localization Bulgaria) |
| `/SAPCEM/` | 52 | /SAPCEM/ABRECHNUNG (CEM - SETTLEMENT PROGRAMS); /SAPCEM/ANLY (Analyses and Special Reoprting Functions) |
| `/SAPCN1/` | 2 | /SAPCN1/DDIC_STABLE_CORE (DDIC stability package for APO/PPDS usages in core) |
| `/SAPCND/` | 64 | /SAPCND/ARCHIVING (Archiving); /SAPCND/ARCHIVING_C (Archiving for Condition Technique for mySAP) |
| `/SAPDII/` | 8 | /SAPDII/DI_DP_COMMON (); /SAPDII/DI_DP_IMG (Customizing Dealer Portal) |
| `/SAPDMC/` | 2 | /SAPDMC/LSMW (Legacy System Migration Workbench) |
| `/SAPDPC/` | 2 | /SAPDPC/MAIN (Enhancement of Down Payment Chain) |
| `/SAPDS/` | 6 | /SAPDS/RS_APPL (DataServices: ERP related Functions); /SAPDS/RS_BASIS (SAP DataServices Base Functions) |
| `/SAPF15/` | 4 | /SAPF15/F15 (F15 Interface); /SAPF15/F15_STRUCT (Strukturpaket F15) |
| `/SAPFIN/` | 2 | /SAPFIN/FINS_BCO_DB_ACCESS (Config Apps: BCO DB access classes (generated)) |
| `/SAPHT/` | 2 | /SAPHT/SW_GENERAL (General objects (area menus, ...)) |
| `/SAPMP/` | 244 | /SAPMP/01_TEST_CASES (Mill Products: Package for Test Cases); /SAPMP/ACCOUNTING_COPROD (MILL: Separate accounting of coproducts) |
| `/SAPNEA/` | 12 | /SAPNEA/AG (AG development for subcon); /SAPNEA/J_SC1 (Subcontracting Management) |
| `/SAPPCE/` | 20 | /SAPPCE/01 (Enhancements for Down-Payment Chain); /SAPPCE/BW (Business Information Warehouse for PCE) |
| `/SAPPO/` | 28 | /SAPPO/ARCHIVING (PPO Archiving); /SAPPO/CUSTOMIZING (Postprocessing Office - Customizing) |
| `/SAPPSPRO/` | 116 | /SAPPSPRO/ADDON_IN_MM (AddOn development MM Government Procurement); /SAPPSPRO/BASIS/ (tables, structures, general infrastructure) |
| `/SAPQUERY/` | 134 | /SAPQUERY/ACE (Accrual Engine); /SAPQUERY/AGENCY (Agency Business Query) |
| `/SAPRPM/` | 2 | /SAPRPM/RPM_ACH (Objects of RPM Application Compontent Hierarchy) |
| `/SAPSLL/` | 42 | /SAPSLL/CORE (Legal & Logistics Services: Global Basis); /SAPSLL/CORE_CLSFCTN (International Trade Classification) |
| `/SAPSMOSS/` | 2 | /SAPSMOSS/01 (Interface R/3 Notifications - SAP OSS) |
| `/SAPTRX/` | 40 | /SAPTRX/AI_AKH (SCEM Application Interface); /SAPTRX/AI_CONNECT () |
| `/SAPXCQM/` | 2 | /SAPXCQM/PI_APPL (SAP xAPP CQM Application Objects) |
| `/SCA/` | 70 | /SCA/ALG1 (SMI Algorithm); /SCA/APCO-SCM-ICH (Application Component (no objects)) |
| `/SCDL/` | 74 | /SCDL/ADAPTER (Service Adapter); /SCDL/ADAPTER_ADDRESS (Adapter for Addresses) |
| `/SCF/` | 38 | /SCF/AMON (Alert Monitor); /SCF/ANOT (SNC Alert Notification User Interface) |
| `/SCFC/` | 1 | /SCFC/SCM_FC_AKH (SCM_FC Application Component Hierarchy) |
| `/SCMB/` | 278 | /SCMB/ABAS (Alert: Basis); /SCMB/ACS (Air Cargo Security) |
| `/SCMTMS/` | 363 | /SCMTMS/ACP (TM Activity Control); /SCMTMS/ACS (Air Cargo Security) |
| `/SCMUI/` | 20 | /SCMUI/APO_MP (APO Metadata Providers); /SCMUI/APO_MP_CA (APO Cross-Application Metadata Providers) |
| `/SCTM/` | 32 | /SCTM/BUSINESS_OBJECTS (Transportation Management: Business Objects); /SCTM/CUST (Transportation Management: Customizing) |
| `/SCWM/` | 183 | /SCWM/ACC (Account Assignments); /SCWM/ADAPTER_S4_CBC (EWM-S4 Adapter Central Business Configuration) |
| `/SDF/` | 55 | /SDF/BP_TEX (Business Process Table Extractor); /SDF/CALM (Cloud ALM) |
| `/SEHS/` | 8 | /SEHS/BA (EH&S Basis); /SEHS/DG (EH&S Dangerous Goods) |
| `/SHCM/` | 35 | /SHCM/CARVEOUT_XPRA (XPRA code for HCM carevout); /SHCM/CENTRAL_SERVICES (Utilities, Switches and Service classes) |
| `/SLOAE/` | 2 | /SLOAE/FRAMEWORK (SAP LT Analysis Service Framework); /SLOAE/REMOTE_EXECUTION (Remote analysis execution) |
| `/SLOAP/` | 21 | /SLOAP/APPLICATION (SLT AP VER 1.0); /SLOAP/APPLICATION_LOGGING (all logging texts of application package) |
| `/SMB/` | 89 | /SMB/ (Solution and Implementation); /SMB/ACTIVATION (OBSOLETE: Activation Application UIs (Webdynpro "new UIs")) |
| `/SMB10/` | 1 | /SMB10/ (Package - /SMB10/) |
| `/SMB12/` | 1 | /SMB12/ (Baseline Package China /SMB12/) |
| `/SMB14/` | 1 | /SMB14/ (SAP BP Localizations IN) |
| `/SMB15/` | 1 | /SMB15/ (SAP BP Localizations DE) |
| `/SMB17/` | 1 | /SMB17/ (Baseline Package /SMB17/) |
| `/SMB18/` | 1 | /SMB18/ (Package /SMB18/) |
| `/SMB26/` | 1 | /SMB26/ (SAP BP for CP) |
| `/SMB36/` | 1 | /SMB36/ (Baseline Package /SMB36/) |
| `/SMB39/` | 1 | /SMB39/ (SAP Baseline Package Chile) |
| `/SMB41/` | 1 | /SMB41/ (SAP Best Practices Baseline BR) |
| `/SMB43/` | 1 | /SMB43/ (SAP BP Baseline Norway) |
| `/SMB46/` | 1 | /SMB46/ (SAP BP Localizations SE) |
| `/SMB50/` | 1 | /SMB50/ (SAP BP Discrete Industry DE) |
| `/SMB53/` | 1 | /SMB53/ (SAP BP Localizations RO) |
| `/SMB54/` | 1 | /SMB54/ (SAP BP Localizations HU) |
| `/SMB79/` | 1 | /SMB79/ (Development Baseline Portugal V1.605) |
| `/SMB80/` | 1 | /SMB80/ (SAP Best Practices Baseline Spain) |
| `/SMB84/` | 1 | /SMB84/ (SAP Best Practices Baseline BE) |
| `/SMB99/` | 1 | /SMB99/ (SAP BP Manual Created Global Objects) |
| `/SMBA0/` | 1 | /SMBA0/ (SAP BP Automatically Created ERP Global Objects) |
| `/SMBERP/` | 1 | /SMBERP/ (SAP BP - Specific ERP Objects) |
| `/SMBFR/` | 1 | /SMBFR/PKG (SAP BP Localizations FR) |
| `/SMBQA/` | 1 | /SMBQA/ (SAP BP Localizations QA) |
| `/SMBRS/` | 1 | /SMBRS/ (Package /SMBRS/) |
| `/SMBRU/` | 1 | /SMBRU/ (SAP BP Localizations RU) |
| `/SMBTR/` | 1 | /SMBTR/ (SAP BP Localizations TR) |
| `/SMBTW/` | 1 | /SMBTW/PKG (SAP BP Localizations TW) |
| `/SMBUA/` | 1 | /SMBUA/ (SAP BP Localizations Ukraine) |
| `/SMBUSE/` | 1 | /SMBUSE/ (Namespace and Package for /SMBUSE/) |
| `/SMBZA/` | 1 | /SMBZA/ (SAP BP Localizations ZA (South Africa)) |
| `/SMERP/` | 63 | /SMERP/ (Agentry SAP Framework ERP AddOn); /SMERP/BAPI_CO (BAPI Wrapper Collection - Controlling) |
| `/SMFND/` | 21 | /SMFND/ (Integration Foundation Main Package); /SMFND/AUTHORIZATION (Authorization Checks) |
| `/SMI/` | 3 | /SMI/MAIN (Solution Manager Integration); /SMI/MAIN_PACKAGE (Main package for /SMI/) |
| `/SMISU/` | 20 | /SMISU/ (Mobile Integration - ISU AddOn); /SMISU/BAPI_BTX (ISU BAPI Wrapper Library - Business Transactions) |
| `/SOMO/` | 5 | /SOMO/JOB_OPT (Tools for job optimization); /SOMO/MA (Solution Monitoring) |
| `/SPE/` | 58 | /SPE/BC_SET (BC Sets for Service Parts Management); /SPE/CI_1 (SPM: Enhancements 1 in ERP (605)) |
| `/SQLR/` | 2 | /SQLR/MAIN (Main package for /SQLR/); /SQLR/RI (SQLR Summary Download) |
| `/SREP/` | 2 | /SREP/FIN (); /SREP/LOG (Simplified Reporting: Logistics - Infosets, POWLs) |
| `/SRMERP/` | 52 | /SRMERP/BF (Business Functions for ERP e-Procurement); /SRMERP/BF_SW (Switched Package for ERP e-Procurement) |
| `/SRMSMC/` | 282 | /SRMSMC/AM_EXT_PA (Process Agents for Activity Management on Sellside); /SRMSMC/AM_EXT_PRX (Proxies and GDTs for Activity Management on the Sellside) |
| `/SSA/` | 1 | /SSA/ (Service Software Addons) |
| `/SSB/` | 4 | /SSB/CORE (Core Component of SAP Smart Business); /SSB/SAC (SAC Integration) |
| `/SSF/` | 1 | /SSF/ (Service Software Framework) |
| `/SSTCA/` | 1 | /SSTCA/SB_STR_PKG (SAP BP for sSuite: Test Cockpit Applications Structure Pkg) |
| `/STMC/` | 129 | /STMC/AS (TMC-AS: Application); /STMC/AS_ABAP (TMC-AS-ABAP: Application Core Components) |
| `/STTPEC/` | 39 | /STTPEC/-SWITCHES (STTPEC - Business Functions and Switches); /STTPEC/APPCOMP (Maintain Application Component) |
| `/SYCLO/` | 15 | /SYCLO/ (Agentry SAP Framework); /SYCLO/CO (Syclo SMART Mobile Solution - Controlling Area) |
| `/SYCLOU/` | 3 | /SYCLOU/BTX (Mobile Integration - IS Utility Trans. Data); /SYCLOU/ISU (Mobile Integration - IS Utilities) |
| `/TDM/` | 3 | /TDM/9_GEN_OBJECTS (Generated programs and views for client deletion); /TDM/_GEN (Development class for generated objects in TDMS (/TDM/)) |
| `/TMF/` | 30 | /TMF/ (Tax Management Framework Brazil: Main Package); /TMF/ANA (Tax Management Framework Brazil: Analytics) |
| `/TRMKR/` | 1 | /TRMKR/SEC_BADI_IMPL (TRM Securities BADI Implementation) |
| `/TRP/` | 1 | /TRP/TM_INTEGRATION (ABAP Objects for TRP-TM Integration) |
| `/UCOM/` | 29 | /UCOM/APPLICATION (Common Utilties Layer - Application Layer); /UCOM/AP_BILLING (UCOM - Application Layer - Billing Utilities) |
| `/UI2/` | 197 | /UI2/ABAP_PAGE_BUILDER (UI2: ABAP Pagebuilder); /UI2/ADAPTATION (OBSOLETE: Adaptation) |
| `/UI5/` | 39 | /UI5/ADT_REP_FS (ABAP File Store); /UI5/ADT_REP_FS_MAIN (ABAP File Store (Main Package)) |
| `/UIF/` | 11 | /UIF/LREP_COMMON (LRep common parts); /UIF/LREP_CONNECTIVITY (LREP connectivity) |
| `/VSO/` | 5 | /VSO/B (Vehicle Space Optimization: SAP Beverage-Specific Part); /VSO/M (Vehicle Space Optimization: Main Process) |
