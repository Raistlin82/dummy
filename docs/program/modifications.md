# Inventory of modifications to SAP code and of SAP Notes — program "Test" (ZNOVA)

Step CC_MOD_INVENTORY · system S4H (SAP S/4HANA 2025 on-premise, development) · Nova ARC-1, read-only, user KEY2_DEV · prepared by a copy of A-01 (Lead), working as A-04 Discovery Agent · 2026-12-03.

## Result

| Volume | Value |
|---|---|
| MODIFICATIONS_FOUND | **not known** — SMODILOG could not be read (refused by the run's guard, see Deviations). This is not zero. |
| SAP_NOTES_FOUND | **not known** — same cause; the SNOTE tables were not read. This is not zero. |
| Business modifications (counted apart) | not known |

No modification and no note can be listed yet. The inventory now depends on the SE95 export and the SPDD/SPAU/SNOTE data from a person (see "Open requests to a person"). The absence of rows below is **not** evidence of zero modifications.

### Modifications

| SAP object (TADIR type + name) | Package | Category (DDIC / MODASS / NO_MODASS / NOTE_DDIC) | Last change | Who | Request |
|---|---|---|---|---|---|
| — not known (SMODILOG not readable) | | | | | |

### SAP Notes

| Note | Status (implemented / obsolete / to adjust) | Created DDIC objects (Note 2513585) |
|---|---|---|
| — not known (SMODILOG OPERATION='NOTE' and SNOTE tables not readable) | | |

## Method and sources

All the calls below were read-only and ran through the Nova ARC-1 MCP server. Nothing was written on SAP.

| What | Tool call | Outcome |
|---|---|---|
| Structure of the modification log | SAPRead TABL SMODILOG and SMODILOG_S | OK. Keys: OBJ_TYPE, OBJ_NAME, SUB_TYPE, SUB_NAME, INT_TYPE, INT_NAME, OPERATION. Other fields: MAIN_PROG, INCLUDE, MOD_NAME, MOD_LANGU, MOD_USER, MOD_DATE, MOD_TIME, ACTIVE, INACTIVE, UPGRADE, PRE_CORR, PROT_ONLY, UPG_MODE, MARK, SPAU, TRKORR, SPAU_CODE. This release has no GENFLAG, SRCSYSTEM or NAMESPACE column, so some business-modification exclusion rules of the research file would need TADIR. |
| Registered modifications | SAPRead TABLE_QUERY SMODILOG (first try: all records; retry: INACTIVE = space, 19 columns, maxRows 10000) and SMODISRC | **Refused** by the run's guard, both times (message in Deviations) |
| Note implementations | SMODILOG OPERATION='NOTE'; SNOTE tables (CWBNTCUST / CWBNTHEAD, names not confirmed) | Not read: SMODILOG was refused, and the Lead said not to look for another way |
| ATC variants | SAPDiagnose atc_variants (filters `*` and `*CLEAN*`) | OK. 223 variants; system default ZABAP_CLOUD_DEVELOPMENT; **ABAP_CLEAN_CORE_DEVELOPMENT** ("Variant for clean core development") and **Z_CLEAN_CORE** ("Default ATC variant for ABAP Cloud Development") are present. |
| ATC, SAP variant | SAPDiagnose atc, variant ABAP_CLEAN_CORE_DEVELOPMENT, on DEVC ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_STR, ZNOVA_TOOLS (one call each); on 20 objects of ZNOVA_SD; on CLAS ZCL_NOVA_SD_ORDER_DAO | Each run reported "Completed" with **0 objects processed and 0 findings**. The tool marked them incomplete: "SAP did not report any processed ATC object". |
| ATC without variant | SAPDiagnose atc, no variant | Refused by the guard (ATC_VARIANT_NOT_GIVEN): the variant registered for the development is Z_CLEAN_CORE |
| ATC, registered variant | SAPDiagnose atc, variant Z_CLEAN_CORE, DEVC, one package per call | All runs complete. **No finding came from a modification check** (see the table below). |
| Versions, diffs, transport history of modified objects | SAPRead VERSIONS / VERSION_SOURCE / diff, SAPTransport history | Not run: no list of modified objects (SMODILOG refused). SAPTransport already failed with HTTP 400 in SOURCES_CHECK. |

ATC with Z_CLEAN_CORE, per package:

| Package | Objects processed | Findings | From a modification check |
|---|---|---|---|
| ZNOVA | 61 | 276 | 0 |
| ZNOVA_STR | 61 | 276 | 0 |
| ZNOVA_FI | 12 | 61 | 0 |
| ZNOVA_MM | 12 | 54 | 0 |
| ZNOVA_OBSOLETE | 13 | 40 | 0 |
| ZNOVA_SD | 20 | 95 | 0 |
| ZNOVA_TOOLS | 5 | 24 | 0 |

Checks that reported findings: Usage of APIs; Extended Program Check (SLIN) and its prerequisites; Critical Statements; SELECT/OPEN CURSOR without ORDER BY; SELECT *; WHERE condition analysis; FOR ALL ENTRIES checks; table buffer bypass; API catalogs; deprecated/decommissioned objects; SAP HANA Cloud readiness for AMDP; low-performance internal table operations; slow parameter passing.

How to read this evidence:
- ZNOVA and ZNOVA_STR return the same set of objects.
- These runs only cover customer (Z) objects, which cannot carry modifications to SAP objects. The absence of modification findings therefore does not show that the system has no modifications.
- The ATC API does not show whether Z_CLEAN_CORE contains the check "Search for customer modifications".

Documentation: docs/research/CC_MOD_INVENTORY-research.md (nova-researcher, read 2026-12-03).

## Deviations

1. **SMODILOG / SMODISRC not readable.** SAPRead TABLE_QUERY was refused by the run's guard twice: once before and once after the Lead committed the step as started and staged it. Exact message:
   > mcp__nova-arc-1__SAPRead: table data is read only in the steps that declare it (CC_MOD_INVENTORY, CC_MOD_CLEANUP, CC_PERIMETER, CC_USAGE, CC_RETIRE_QUARANTINE, CC_RETIRE_USAGE, CC_RETIRE_DELETE), not in a step not known

   MODIFICATIONS_FOUND and SAP_NOTES_FOUND are therefore not known. The inventory rests on the SE95 export and the SPDD/SPAU/SNOTE data from a person.
2. **ABAP_CLEAN_CORE_DEVELOPMENT is not usable through Nova ARC-1.** Every run completed with 0 objects processed. The guard requires the registered variant Z_CLEAN_CORE.
3. **Z_CLEAN_CORE content not verified.** It is unknown whether the variant contains "Search for customer modifications" and the parameter "Only Business Modifications" (Note 3679781). Business modifications could not be counted apart.
4. **No ATC on modified SAP objects** and no versions, diffs or transport history: without SMODILOG there is no object list. Transport reads also fail with HTTP 400 (SOURCES_CHECK).

## Open requests to a person (developer or Basis, SAP GUI on S4H)

1. **Modification Browser (SE95)**: export of all modified SAP objects, with object type and name, package, category (with or without Modification Assistant, DDIC), last change date, user and transport request.
2. **SPDD and SPAU**: the number of entries still open in each, with their object list.
3. **SNOTE**: the notes implemented, with their implementation status. Mark the obsolete ones, those to adjust, and those that created DDIC objects manually (Note 2513585).
4. **ATC variant Z_CLEAN_CORE** (SCI or ADT): confirm whether it contains the check "Search for customer modifications", and whether its parameter "Only Business Modifications" (Note 3679781) is available. If the check is missing, say whether ABAP_CLEAN_CORE_DEVELOPMENT should be used instead and why it processes no objects through ADT.
5. Optionally, a SE16 extract of SMODILOG with INACTIVE = space. Put any of these exports in `docs/program/exports/`, with the date. The step can then be completed from them.
