# Landscape and release — CR_DISCOVER (SAP read part)

Read 2026-12-04 16:03–16:17Z (sandbox date -u) by a copy of the Lead (A-01), Nova ARC-1, user KEY2_DEV. Raw: _raw/landscape.json, _raw/packages_transport.json.

## System
| Item | Value | Evidence |
|---|---|---|
| SID | S4H | where-used header (CC_PERIMETER), ATC messages "…time zones in system S4H" |
| Client | not returned by any read | – |
| Product | S/4HANA 2025 FPS01 family: S4CORE 109 SP01, S4COREOP 109 SP01, S4FND 109 SP01 | SAPRead COMPONENTS (90 components) |
| Basis | SAP_BASIS 816 SP01, SAP_ABA 816 SP01, SAP_GWFND 816 SP01, SAP_UI 816 SP01 | SAPRead COMPONENTS |
| Customer components | HOME (Customer Development, Standard), LOCAL, ZCUSTOM_DEVELOPMENT ("Cloud-Ready Custom Development"), ZLOCAL ("Cloud-Ready Local Custom Development") | SAPRead COMPONENTS |
| Landscape (skill value) | s4_on_premise — systemType "onprem" (source: ARC-1 config), on-premise components; no evidence of Private Cloud edition either way | SAPManage features |
| Transport targets | CL5 (only valid target); layers: "" (local, no transport), SAP → CL5, ZS4H ("Local Transport Layer", no target) | SAPTransport targets, layers |
| Open requests in the system (all users) | S4HK903412 "NOVA - Setup package" (87 objects, KEY2_ADMIN, no target), S4HK903414 "SAP Note 3752345 - CDS_VIEW_FIELD_NAME" (509 objects), S4HK903416 "SAP Note 3627152 - Clean Core ATC Corrections" (0 objects), S4HK903419 "Basic Customizing" (1), S4HK903423 "TEST" (1) — all modifiable (D) | SAPTransport list user=* status=* |
| System configuration message | every SLIN run reports "Inconsistency in the SAP configuration for the time zones in system S4H … check TTZCU, SAP Note 481835" (Basis topic, not code) | ATC |

## Nova ARC-1 capabilities (SAPManage features, cached, probed 2026-12-04T12:08:54Z)
abapRelease 816, systemType onprem; RAP/CDS available; AMDP available; HANA available (inferred from components; hanainfo ICF 404); UI5/BSP available; CTS transport available; abapGit **not** available (ICF 404); gCTS, ui5repo, FLP disabled by configuration; source text search **unsupported** (SADT_REST 020); authProbe: search and transport access true.
Tools used here behaved as follows: SAPContext deps resolves only class/interface candidates (DDIC deps fail 404) — replaced by SAPNavigate relations (native relation explorer, works); SAPRead DEVC returns object listings only (no software component / transport layer / language version); SAPRead API_STATE answers TABL/VIEW/FUNC/CLAS/DDLS, not TRAN (MM02 → HTTP 400); SAPRead VERSIONS does not support TABL (and DDIC types).

## ATC check variants (SAPDiagnose atc_variants, filter "*")
- 223 variants; **system default: ZABAP_CLOUD_DEVELOPMENT** ("Default ATC variant for ABAP Cloud Development").
- **Z_CLEAN_CORE**: present; description "Default ATC variant for ABAP Cloud Development" (same text as ZABAP_CLOUD_DEVELOPMENT and ABAP_CLOUD_DEVELOPMENT_DEFAULT); object CHKV Z_CLEAN_CORE in package ZNOVA (CC_PERIMETER). Its check list cannot be read with ARC-1 (no CHKV read). Checks observed in its results: Usage of APIs, Critical Statements, API Release: Usage of APIs Assigned to API Catalogs, Check usage of deprecated and decommissioned objects, SAP HANA Cloud readiness for AMDP, Extended Program Check (SLIN) and its prerequisites, plus Code Inspector performance checks (SELECT without ORDER BY, SELECT *, FOR ALL ENTRIES, buffer bypass, WHERE analysis S/4HANA large tables, slow parameter passing, itab performance). So it is **not** a plain copy of ABAP_CLOUD_DEVELOPMENT_DEFAULT; it reads like a customer combination of cloud-readiness/API checks and S/4HANA performance checks. Exact content, owner and whether it is the transport gate: **not established** (needs a person with ATC/SCI or a CHKV read).
- Other relevant variants present (not run: every ATC in this step is restricted to Z_CLEAN_CORE): ABAP_CLOUD_READINESS ("Checks for ABAP Cloud Readiness"), ABAP_CLOUD_DEVELOPMENT_DEFAULT, ABAP_CLEAN_CORE_DEVELOPMENT ("Variant for clean core development"), ABAP_CLOUD_DEVELOPMENT_3TIER, S4HANA_READINESS_2025 / _2025_NO_FLE, API_RELEASE, API_CATALOG_USAGE.
- Skill consequence (sap-clean-core-atc §3): the assessment ran with Z_CLEAN_CORE, not ABAP_CLOUD_READINESS → Level-A evidence is **degraded** (coverage equivalence not proven). Central ATC results (atc_results) were not read.
