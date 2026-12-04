# Packages, transport and owners — CR_DISCOVER (SAP read part)

Read 2026-12-04 16:13–16:17Z by a copy of the Lead (A-01). Raw: _raw/packages_transport.json, _raw/transport_S4HK903412.json, _raw/versions_meta.json.

## Packages
| Package | Parent | Description | Software component (deliveryUnit) | Transport required | Transport layer | ABAP language version | SAPTransport check (read-only) |
|---|---|---|---|---|---|---|---|
| ZNOVA_STR | – | NOVA - Struttura package | HOME | yes (create needs assignment) | not returned | – (no objects) | check create PROG ZNOVA_DISCOVER_PROBE (fictitious name, check only): transportRequired, assignment required, no open request |
| ZNOVA | ZNOVA_STR | NOVA - Sviluppi ABAP legacy | HOME | yes | not returned | classes: standard | check modify CLAS ZCL_NOVA_LOGGER: locked in S4HK903412 (task S4HK903413, KEY2_ADMIN) |
| ZNOVA_FI | ZNOVA | Acme - finance | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_FI_DOC_REPORT: locked in S4HK903412 |
| ZNOVA_MM | ZNOVA | Acme - materials management | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_MM_PO_UPLOAD: locked in S4HK903412 |
| ZNOVA_SD | ZNOVA | Acme - sales and distribution | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_SD_ORDER_STATUS: locked in S4HK903412 |
| ZNOVA_OBSOLETE | ZNOVA | Acme - old programs, never executed | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_OB_TEST_JSB: locked in S4HK903412 |
| ZNOVA_TOOLS | ZNOVA | Nova pilot - usage driver and checks | HOME | yes | not returned | classes: standard | check modify PROG ZNOVA_USAGE_JOB: locked in S4HK903412; history: no active lock reported, 1 candidate S4HK903412 |
| ZNOVA_CLEAN | not established | Clean Test | **ZCUSTOM_DEVELOPMENT** ("Cloud-Ready Custom Development") | yes (create needs assignment) | not returned | not returned (empty package) | check create PROG ZNOVA_DISCOVER_PROBE (fictitious name, check only): transportRequired, assignment required, no open request |

Notes
- isLocal=false for every package; correctionFlag true.
- All 76 objects (and the 7 packages ZNOVA_STR…ZNOVA_TOOLS; 87 entries) are in **one open request S4HK903412 "NOVA - Setup package"** (owner KEY2_ADMIN, status D, type K, **target "" / "No target system"** — per ARC-1 an empty target means a local request that cannot be transported onward). ZNOVA_CLEAN is not in it.
- Transport layer of the packages: none of the read tools returns it (SAPRead DEVC gives listings only). The system offers layers "", SAP (→ CL5) and ZS4H (local); which one the ZNOVA* packages carry is **not established**. Given the setup request has no target, the packages are possibly on a local layer — not proven.
- ABAP language version: SAPRead CLAS format=structured gives it for the 19 classes — all "standard" (Standard ABAP, not ABAP for Cloud Development). For programs, function groups, interfaces and DDIC no read returns it. ZNOVA_CLEAN in ZCUSTOM_DEVELOPMENT is the only package whose component is "Cloud-Ready".

## Owners
- **Repository author**: every source object has exactly one version: author **KEY2_ADMIN**, 2026-11-20 13:06–13:22Z, transport S4HK903412/S4HK903413 (SAPRead VERSIONS on 19 CLAS, 5 INTF, 31 PROG, 3 includes, 8 FUNC — 66 reads, all answered). DDIC objects: VERSIONS not supported for TABL/DDIC; they are in the same setup request (owner KEY2_ADMIN). So the system records only the user who loaded the code, not the original developer.
- **Package responsible person**: not returned by any read (SAPRead DEVC has no metadata) — **not established**.
- **Business owner hints from header comments (mirror, not system data)**:

| Object | Header comment (date, team) |
|---|---|
| ZNOVA_FI_DOC_REPORT | 2007-03-19 first version |
| ZNOVA_FI_DUNNING_NOTES | 2011-10-03 collections team |
| ZNOVA_FI_OPEN_ITEMS | 2009-01-26 closing checklist, step 14 |
| ZNOVA_FI_PAYMENT_LIST | 2013-06-17 native SQL for speed (DBA request) |
| ZNOVA_FI_VENDOR_AGING | 2012-09-10 treasury |
| ZNOVA_FI_YEAR_END_CLOSE | 2004-12-20 run once a year by the accounting team (December 31) |
| ZNOVA_MM_GOODS_MVT_LIST | 2009-08-21 first version (warehouse audit) |
| ZNOVA_MM_INVENTORY_LIST | 2010-11-15 first version |
| ZNOVA_MM_MASS_CHANGE | 2008-02-11 master data team |
| ZNOVA_MM_MATERIAL_LABELS | 2005-04-04 first version |
| ZNOVA_MM_MVT_TEXT_FIX | 2011-02-09 one-off correction after the inventory 2010 |
| ZNOVA_MM_PO_UPLOAD | 2015-05-05 purchasing, file from the suppliers' portal |
| ZNOVA_OB_EDI_EXPORT | 2006-05-02 first version; 2019-01-31 portal switched off (do not schedule) |
| ZNOVA_OB_KONV_FIX_2014 | one-off repair, ticket 2014-0311 |
| ZNOVA_OB_MATNR_CONVERT | 2002-03-01 marketing |
| ZNOVA_OB_MIGRATION_1999 | 1999-10-04 data migration R/3 4.5B |
| ZNOVA_OB_STATUS_REPAIR | 2003-07-15 support tool |
| ZNOVA_OB_TEST_JSB | "test program - do not transport" |
| ZNOVA_SD_BILLING_RUN | 2008-10-01 consulting team; 2015-03-30 fallback |
| ZNOVA_SD_CREDIT_CHECK | 2010-01-18 credit department, nightly job |
| ZNOVA_SD_DELIVERY_DUE | 2010-07-07 warehouse planning |
| ZNOVA_SD_ORDER_ENTRY | 2007-06-14 call center |
| ZNOVA_SD_ORDER_MONITOR | 2014-02-27 replaces the old list ZSDL001 |
| ZNOVA_SD_ORDER_STATUS | 2011-05-20 customer service dashboard |
| ZNOVA_SD_ORDER_UPLOAD | 2012-04-03 first version; 2018-06-11 test mode |
| ZNOVA_SD_OUTPUT_MONITOR | 2013-09-02 helpdesk request 4711 |
| ZNOVA_SD_PRICE_LIST | 2006-12-01; 2012-02-14 price cache table ZNOVA_PRCACHE |
| ZNOVA_SD_PRICING_REPORT | 2009-03-12 sales controlling; 2016-11-02 condition type filter |
| ZCL_NOVA_OB_OLD_PRICING | ABAP Doc: "replaced in 2017 by ZCL_NOVA_SD_PRICING" |
| ZNOVA_PILOT_PREFLIGHT, ZNOVA_USAGE_DRIVER, ZNOVA_USAGE_JOB, ZCL_NOVA_USAGE_DRIVER | "Nova WOLF pilot" tooling (not Acme business code) |
