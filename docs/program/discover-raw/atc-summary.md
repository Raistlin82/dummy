# ATC summary — variant Z_CLEAN_CORE (CR_DISCOVER, SAP read part)

System S4H (S4CORE 109 SP01, SAP_BASIS 816, on-premise). Run 2026-12-04 16:05–16:07Z by a copy of the Lead (A-01) with Nova ARC-1 SAPDiagnose action=atc, variant **Z_CLEAN_CORE** (every call), resultFormat=structured. Raw per-finding data: atc.json; raw run answers: _raw/atc_runs.json.

## Coverage
- 76/76 objects of objects.json checked; every run complete=true, truncated=false (maximumVerdicts 100 per run, max 46 findings in one run), status "reported" for every object.
- TTYP objects are not accepted in the objects[] batch: run one by one (type=TTYP) — 0 findings each.
- **ZCL_NOVA_USAGE_DRIVER** (ZNOVA_TOOLS): active version has a syntax error (L221 SUBMIT (is_step-object): "OBJECT" must be a character-like field), confirmed by SAPDiagnose syntax. Checks API catalogs / deprecated objects / SLIN / test prerequisites / itab performance answered only "syntax error" — **its API-usage coverage is missing** (checked, not assessed).
- DDIC objects (3 DOMA, 4 DTEL, 5 TABL, 3 TTYP): 0 findings. The variant contains mainly source checks; 0 findings on DDIC is not evidence of Level A by itself.
- Message "Inconsistency in the SAP configuration for the time zones in system S4H … TTZCU … Note 481835" (SLIN prerequisites, P3, line 1) appears once on every source object (61): it is a **system configuration** message, not about the object code.

## Totals
276 findings: P1 16, P2 78, P3 182.

| Check | Findings |
|---|---|
| Usage of APIs | 79 |
| Prerequisites for the extended program check (SLIN) | 61 |
| Search problematic statements for result of SELECT/OPEN CURSOR without ORDER BY | 56 |
| Extended Program Check (SLIN) | 51 |
| Critical Statements | 8 |
| Search problematic SELECT * statements | 4 |
| Analysis of WHERE Condition for SELECT | 4 |
| SELECT statements that bypass the table buffer | 3 |
| Search SELECT .. FOR ALL ENTRIES-clauses to be transformed | 3 |
| Tenuous use of FOR ALL ENTRIES | 1 |
| Slow parameter passing | 1 |
| API Release: Usage of APIs Assigned to API Catalogs | 1 |
| Check usage of deprecated and decommissioned objects and view elements | 1 |
| SAP HANA Cloud readiness check for AMDP Methods | 1 |
| Prerequisites for the test | 1 |
| Low Performance Operations on Internal Tables | 1 |

"Usage of APIs" messages:

| Message | Findings |
|---|---|
| Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 43 |
| Reading from DDIC database tables or DDIC table views is not recommended | 12 |
| Usage of classic API | 8 |
| Usage of internal API | 6 |
| Updating DDIC database tables or DDIC table views is not allowed | 4 |
| Usage of transactional-consistent classic API | 3 |
| Usage of classic API (successor available) | 3 |

Check variant content: not readable through ARC-1 (no CHKV read); the checks above are those that produced findings. Its description is "Default ATC variant for ABAP Cloud Development" but it evidently also includes Code Inspector performance/SLIN checks.

Legend per object: counts by check (P1/P2/P3); "Clean-core evidence" lists Usage of APIs / Critical Statements / WHERE-analysis / API-release findings with the SAP object resolved from the source line (mirror).

## ZNOVA — 13 objects, 2 findings (P1 0, P2 0, P3 2)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZNOVA_TT_MATKEY | TTYP | 0 | – | – |
| ZNOVA_DOC_KEY | DOMA | 0 | – | – |
| ZNOVA_MATNR18 | DOMA | 0 | – | – |
| ZNOVA_RUN_STATUS | DOMA | 0 | – | – |
| ZNOVA_DOC_KEY | DTEL | 0 | – | – |
| ZNOVA_MATNR18 | DTEL | 0 | – | – |
| ZNOVA_RUN_ID | DTEL | 0 | – | – |
| ZNOVA_RUN_STATUS | DTEL | 0 | – | – |
| ZNOVA_S_MATKEY | TABL | 0 | – | – |
| ZNOVA_PRCACHE | TABL | 0 | – | – |
| ZNOVA_RUNLOG | TABL | 0 | – | – |
| ZCL_NOVA_LOGGER | CLAS | 1 | SLIN-prereq 0/0/1 | – |
| ZIF_NOVA_LOGGER | INTF | 1 | SLIN-prereq 0/0/1 | – |

## ZNOVA_FI — 14 objects, 61 findings (P1 1, P2 17, P3 43)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZNOVA_TT_ACCCR | TTYP | 0 | – | – |
| ZNOVA_TT_ACCGL | TTYP | 0 | – | – |
| ZNOVA_FI_POSTING (+3 parts) | FUGR | 3 | Usage of APIs 0/0/2; SLIN-prereq 0/0/1 | L22 P3 Usage of classic API → FUNC BAPI_ACC_DOCUMENT_CHECK<br>L32 P3 Usage of classic API → FUNC BAPI_ACC_DOCUMENT_POST |
| ZCL_NOVA_FI_CREDIT_EXPOSURE | CLAS | 2 | Usage of APIs 0/1/0; SLIN-prereq 0/0/1 | L17 P2 DB read not recommended → TABL KNKK |
| ZCL_NOVA_FI_CUSTOMER_ITEMS | CLAS | 5 | Usage of APIs 0/2/0; SLIN 0/0/2; SLIN-prereq 0/0/1 | L12 P2 Usage of internal API → TABL BSID<br>L20 P2 Usage of internal API → TABL BSAD |
| ZCL_NOVA_FI_GL_ACCOUNTS | CLAS | 3 | Usage of APIs 0/2/0; SLIN-prereq 0/0/1 | L27 P2 DB read not recommended (successor available) → TABL SKAT<br>L19 P2 DB read not recommended (successor available) → TABL SKB1 |
| ZCL_NOVA_FI_JOURNAL_READER | CLAS | 1 | SLIN-prereq 0/0/1 | – |
| ZIF_NOVA_FI_ITEMS | INTF | 1 | SLIN-prereq 0/0/1 | – |
| ZNOVA_FI_DOC_REPORT | PROG | 12 | SLIN-prereq 0/0/1; SELECT * 0/2/0; Usage of APIs 0/2/0; SLIN 0/0/2; No ORDER BY 0/0/5 | L19 P2 DB read not recommended (successor available) → TABL BKPF<br>L28 P2 DB read not recommended (successor available) → TABL BSEG |
| ZNOVA_FI_DUNNING_NOTES (+1 parts) | PROG | 6 | SLIN-prereq 0/0/1; Usage of APIs 1/1/0; SLIN 0/0/1; No ORDER BY 0/0/2 | L20 P2 Usage of internal API → TABL BSID<br>L30 P1 DB UPDATE not allowed → TABL BKPF |
| ZNOVA_FI_OPEN_ITEMS | PROG | 12 | SLIN-prereq 0/0/1; Usage of APIs 0/1/0; SLIN 0/0/4; No ORDER BY 0/0/6 | L15 P2 Usage of internal API → TABL BSIS |
| ZNOVA_FI_PAYMENT_LIST | PROG | 4 | SLIN-prereq 0/0/1; Critical Statements 0/3/0 | L18 P2 Critical Statements: Use of Native SQL → TABL BKPF<br>L28 P2 Critical Statements: Use of Native SQL → NATIVE_SQL (statement)<br>L43 P2 Critical Statements: Use of Native SQL → NATIVE_SQL (statement) |
| ZNOVA_FI_VENDOR_AGING | PROG | 9 | SLIN-prereq 0/0/1; Usage of APIs 0/2/0; SLIN 0/0/6 | L23 P2 Usage of internal API → TABL BSIK<br>L44 P2 Usage of internal API → TABL BSAK |
| ZNOVA_FI_YEAR_END_CLOSE | PROG | 3 | SLIN-prereq 0/0/1; Usage of APIs 0/1/0; SLIN 0/0/1 | L18 P2 DB read not recommended (successor available) → TABL BKPF |

## ZNOVA_MM — 12 objects, 54 findings (P1 3, P2 12, P3 39)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZNOVA_MM_UTIL (+4 parts) | FUGR | 5 | Usage of APIs 0/2/1; SLIN 0/0/1; SLIN-prereq 0/0/1 | L15 P3 Usage of transactional-consistent classic API → FUNC CONVERSION_EXIT_MATN1_INPUT<br>L27 P2 DB read not recommended (successor available) → TABL MARA<br>L14 P2 DB read not recommended (successor available) → TABL MARD |
| ZCL_NOVA_MM_MATERIAL | CLAS | 2 | Usage of APIs 0/1/0; SLIN-prereq 0/0/1 | L36 P2 DB read not recommended (successor available) → TABL MARA |
| ZCL_NOVA_MM_PURCHASING | CLAS | 3 | Tenuous use of FOR ALL ENTRIES 0/0/1; Usage of APIs 0/1/0; SLIN-prereq 0/0/1 | L23 P2 DB read not recommended (successor available) → TABL EKKO |
| ZCL_NOVA_MM_STOCK | CLAS | 2 | Critical Statements 0/1/0; SLIN-prereq 0/0/1 | L14 P2 Critical Statements: Use of Native SQL → TABL MARD |
| ZCL_NOVA_MM_VALUATION | CLAS | 3 | Usage of APIs 0/1/0; SLIN 0/0/1; SLIN-prereq 0/0/1 | L23 P2 DB read not recommended → TABL MBEW |
| ZIF_NOVA_MM_STOCK | INTF | 1 | SLIN-prereq 0/0/1 | – |
| ZNOVA_MM_GOODS_MVT_LIST | PROG | 12 | SLIN-prereq 0/0/1; Usage of APIs 0/2/0; SLIN 0/0/2; No ORDER BY 0/0/7 | L19 P2 DB read not recommended (successor available) → TABL MKPF<br>L20 P2 DB read not recommended (successor available) → TABL MSEG |
| ZNOVA_MM_INVENTORY_LIST | PROG | 6 | SLIN-prereq 0/0/1; WHERE analysis 1/0/0; Usage of APIs 0/1/0; No ORDER BY 1/0/2 | L20 P1 WHERE analysis: S/4HANA - Large table MARA: No field of a HDB table index in WHERE condition → TABL MARA<br>L20 P2 DB read not recommended (successor available) → TABL MARA |
| ZNOVA_MM_MASS_CHANGE (+1 parts) | PROG | 3 | SLIN-prereq 0/0/1; SLIN 0/0/1; Critical Statements 0/0/1 | L31 P3 Critical Statements: Call Transaction 'MM02' → TRAN MM02 |
| ZNOVA_MM_MATERIAL_LABELS | PROG | 6 | SLIN-prereq 0/0/1; Usage of APIs 0/2/0; SLIN 0/0/1; No ORDER BY 0/0/2 | L15 P2 DB read not recommended (successor available) → TABL MARD<br>L16 P2 DB read not recommended → TABL MAKT |
| ZNOVA_MM_MVT_TEXT_FIX | PROG | 7 | SLIN-prereq 0/0/1; Usage of APIs 1/1/0; SLIN 0/0/4 | L16 P2 DB read not recommended (successor available) → TABL MSEG<br>L22 P1 DB UPDATE not allowed → TABL MSEG |
| ZNOVA_MM_PO_UPLOAD | PROG | 4 | SLIN-prereq 0/0/1; SLIN 0/0/1; Usage of APIs 0/0/2 | L30 P3 Usage of classic API → FUNC GUI_UPLOAD<br>L58 P3 Usage of transactional-consistent classic API → FUNC BAPI_PO_CHANGE |

## ZNOVA_SD — 21 objects, 95 findings (P1 4, P2 32, P3 59)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZNOVA_S_COND | TABL | 0 | – | – |
| ZNOVA_SD_EXIT (+3 parts) | FUGR | 5 | Usage of APIs 0/1/0; SLIN 0/0/2; Slow parameter passing 0/1/0; SLIN-prereq 0/0/1 | L18 P2 DB read not recommended (successor available) → TABL KNA1 |
| ZNOVA_SD_RFC (+3 parts) | FUGR | 4 | Usage of APIs 0/2/0; No ORDER BY 0/0/1; SLIN-prereq 0/0/1 | L18 P2 DB read not recommended (successor available) → TABL VBAK<br>L26 P2 DB read not recommended (successor available) → TABL KONV |
| ZCL_NOVA_SD_CUSTOMER | CLAS | 3 | Usage of APIs 0/2/0; SLIN-prereq 0/0/1 | L25 P2 DB read not recommended (successor available) → TABL KNA1<br>L32 P2 DB read not recommended (successor available) → TABL KNA1 |
| ZCL_NOVA_SD_DOC_FLOW | CLAS | 2 | Usage of APIs 0/1/0; SLIN-prereq 0/0/1 | L28 P2 DB read not recommended (successor available) → TABL VBFA |
| ZCL_NOVA_SD_ORDER_API | CLAS | 3 | Usage of APIs 0/0/2; SLIN-prereq 0/0/1 | L48 P3 Usage of transactional-consistent classic API → FUNC READ_TEXT<br>L27 P3 Usage of classic API → FUNC BAPI_SALESORDER_CHANGE |
| ZCL_NOVA_SD_ORDER_DAO | CLAS | 3 | Usage of APIs 0/2/0; SLIN-prereq 0/0/1 | L19 P2 DB read not recommended (successor available) → TABL VBAK<br>L25 P2 DB read not recommended (successor available) → TABL VBAP |
| ZCL_NOVA_SD_ORDER_READER | CLAS | 1 | SLIN-prereq 0/0/1 | – |
| ZCL_NOVA_SD_PRICING | CLAS | 3 | Usage of APIs 0/2/0; SLIN-prereq 0/0/1 | L12 P2 DB read not recommended (successor available) → TABL VBAK<br>L13 P2 DB read not recommended (successor available) → TABL KONV |
| ZCL_NOVA_SD_TOP_CUSTOMERS | CLAS | 3 | Usage of APIs 0/1/0; Critical Statements 0/1/0; SLIN-prereq 0/0/1 | L23 P2 DB read not recommended (successor available) → TABL VBAK<br>L28 P2 Critical Statements: Use of Database Hint: %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")' → TABL VBAK (statement) |
| ZIF_NOVA_SD_PRICING | INTF | 1 | SLIN-prereq 0/0/1 | – |
| ZNOVA_SD_BILLING_RUN (+1 parts) | PROG | 7 | SLIN-prereq 0/0/1; SELECT * 0/1/0; Usage of APIs 1/1/0; No ORDER BY 0/0/3 | L6 P2 DB read not recommended (successor available) → TABL VBRK<br>L22 P1 DB UPDATE not allowed → TABL VBRK |
| ZNOVA_SD_CREDIT_CHECK | PROG | 9 | SLIN-prereq 0/0/1; Usage of APIs 0/1/0; SLIN 0/0/3; No ORDER BY 0/0/4 | L16 P2 DB read not recommended → TABL KNKK |
| ZNOVA_SD_DELIVERY_DUE | PROG | 7 | SLIN-prereq 0/0/1; No ORDER BY 0/0/2; WHERE analysis 1/0/0; Usage of APIs 0/2/0; FAE to JOIN 0/1/0 | L13 P1 WHERE analysis: S/4HANA - Large table VBAP: No field of a HDB table index in WHERE condition → TABL VBAP (statement)<br>L14 P2 DB read not recommended (successor available) → TABL VBAP<br>L26 P2 DB read not recommended → TABL VBUP |
| ZNOVA_SD_ORDER_ENTRY | PROG | 2 | SLIN-prereq 0/0/1; Usage of APIs 0/1/0 | L24 P2 DB read not recommended (successor available) → TABL VBAK |
| ZNOVA_SD_ORDER_MONITOR | PROG | 8 | SLIN-prereq 0/0/1; SELECT * 0/1/0; Usage of APIs 0/2/2; No ORDER BY 1/0/0; SLIN 0/0/1 | L26 P2 DB read not recommended (successor available) → TABL KNA1<br>L30 P2 DB read not recommended (successor available) → TABL VBAK<br>L52 P3 Usage of classic API → CLAS CL_SALV_TABLE<br>L56 P3 Usage of classic API → CLAS CX_SALV_MSG |
| ZNOVA_SD_ORDER_STATUS | PROG | 10 | SLIN-prereq 0/0/1; Usage of APIs 0/3/0; SLIN 0/0/1; FAE to JOIN 0/2/0; No ORDER BY 0/0/3 | L19 P2 DB read not recommended (successor available) → TABL VBAK<br>L31 P2 DB read not recommended → TABL VBUK<br>L38 P2 DB read not recommended → TABL VBUP |
| ZNOVA_SD_ORDER_UPLOAD | PROG | 5 | SLIN-prereq 0/0/1; SLIN 0/0/2; Usage of APIs 0/0/2 | L35 P3 Usage of classic API → FUNC GUI_UPLOAD<br>L75 P3 Usage of classic API (successor available) → FUNC BAPI_SALESORDER_CREATEFROMDAT2 |
| ZNOVA_SD_OUTPUT_MONITOR | PROG | 7 | SLIN-prereq 0/0/1; Usage of APIs 0/1/0; No ORDER BY 0/0/4; SLIN 0/0/1 | L19 P2 DB read not recommended → TABL NAST |
| ZNOVA_SD_PRICE_LIST | PROG | 5 | SLIN-prereq 0/0/1; No ORDER BY 0/0/2; WHERE analysis 1/0/0; Usage of APIs 0/1/0 | L37 P1 WHERE analysis: S/4HANA - Large table MARA: No field of a HDB table index in WHERE condition → TABL MARA<br>L37 P2 DB read not recommended (successor available) → TABL MARA |
| ZNOVA_SD_PRICING_REPORT | PROG | 7 | SLIN-prereq 0/0/1; No ORDER BY 0/0/2; Usage of APIs 0/2/0; SLIN 0/0/2 | L32 P2 DB read not recommended (successor available) → TABL VBAK<br>L41 P2 DB read not recommended (successor available) → TABL KONV |

## ZNOVA_OBSOLETE — 12 objects, 40 findings (P1 2, P2 11, P3 27)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZNOVA_OBEDILOG | TABL | 0 | – | – |
| ZNOVA_OB_EDI (+4 parts) | FUGR | 6 | No ORDER BY 0/0/1; Usage of APIs 0/2/1; Buffer bypass 0/1/0; SLIN-prereq 0/0/1 | L16 P2 DB read not recommended → TABL A004<br>L17 P2 DB read not recommended (successor available) → TABL KONP<br>L14 P3 Usage of classic API → FUNC GUI_DOWNLOAD |
| ZNOVA_OB_UNUSED_RFC (+3 parts) | FUGR | 3 | Usage of APIs 0/1/0; SLIN 0/0/1; SLIN-prereq 0/0/1 | L15 P2 DB read not recommended (successor available) → TABL MARD |
| ZCL_NOVA_OB_EDI_MAPPER | CLAS | 2 | SLIN 0/0/1; SLIN-prereq 0/0/1 | – |
| ZCL_NOVA_OB_OLD_PRICING | CLAS | 2 | Usage of APIs 0/1/0; SLIN-prereq 0/0/1 | L13 P2 DB read not recommended (successor available) → TABL KONV |
| ZIF_NOVA_OB_EDI_FORMAT | INTF | 1 | SLIN-prereq 0/0/1 | – |
| ZNOVA_OB_EDI_EXPORT | PROG | 6 | SLIN-prereq 0/0/1; SLIN 0/0/2; No ORDER BY 0/0/2; Usage of APIs 0/1/0 | L27 P2 DB read not recommended (successor available) → TABL KONV |
| ZNOVA_OB_KONV_FIX_2014 | PROG | 3 | SLIN-prereq 0/0/1; Usage of APIs 1/0/0; SLIN 0/0/1 | L16 P1 DB UPDATE not allowed → TABL KONV |
| ZNOVA_OB_MATNR_CONVERT | PROG | 6 | SLIN-prereq 0/0/1; No ORDER BY 0/0/3; WHERE analysis 1/0/0; Usage of APIs 0/1/0 | L16 P1 WHERE analysis: S/4HANA - Large table MARA: No field of a HDB table index in WHERE condition → TABL MARA<br>L16 P2 DB read not recommended (successor available) → TABL MARA |
| ZNOVA_OB_MIGRATION_1999 | PROG | 3 | SLIN-prereq 0/0/1; Critical Statements 0/1/0; Usage of APIs 0/1/0 | L20 P2 Critical Statements: Use of Native SQL → TABL KNA1<br>L29 P2 DB read not recommended (successor available) → TABL KNA1 |
| ZNOVA_OB_STATUS_REPAIR | PROG | 6 | SLIN-prereq 0/0/1; Usage of APIs 0/2/0; No ORDER BY 0/0/2; SLIN 0/0/1 | L14 P2 DB read not recommended (successor available) → TABL VBAK<br>L15 P2 DB read not recommended → TABL VBUK |
| ZNOVA_OB_TEST_JSB | PROG | 2 | SLIN-prereq 0/0/1; SLIN 0/0/1 | – |

## ZNOVA_TOOLS — 4 objects, 24 findings (P1 6, P2 6, P3 12)

| Object | Type | Findings | By check (P1/P2/P3) | Clean-core evidence (line: message → SAP object) |
|---|---|---|---|---|
| ZCL_NOVA_USAGE_DRIVER | CLAS | 6 | API catalogs 1/0/0; Deprecated objects 1/0/0; AMDP HANA Cloud 0/0/1; SLIN-prereq 1/0/0; Prerequisites for the test 1/0/0; Itab perf 1/0/0 | L0 P1 API catalogs: The active version of the object has syntax errors<br>L0 P1 Deprecated objects: The active version of the object has syntax errors |
| ZNOVA_PILOT_PREFLIGHT | PROG | 9 | SLIN-prereq 0/0/1; No ORDER BY 0/0/1; Usage of APIs 0/4/0; SLIN 0/0/1; Buffer bypass 0/2/0 | L48 P2 DB read not recommended → TABL DD02L<br>L59 P2 DB read not recommended → TABL TFDIR<br>L68 P2 DB read not recommended (successor available) → TABL TADIR<br>L86 P2 DB read not recommended (successor available) → TABL TADIR |
| ZNOVA_USAGE_DRIVER | PROG | 1 | SLIN-prereq 0/0/1 | – |
| ZNOVA_USAGE_JOB | PROG | 8 | SLIN-prereq 0/0/1; Usage of APIs 0/0/2; SLIN 1/0/3; Critical Statements 0/0/1 | L45 P3 Usage of classic API (successor available) → FUNC JOB_OPEN<br>L57 P3 Critical Statements: Call Executable Program ZNOVA_USAGE_DRIVER → PROG ZNOVA_USAGE_DRIVER<br>L65 P3 Usage of classic API (successor available) → FUNC JOB_CLOSE |

## ZNOVA_STR, ZNOVA_CLEAN
No objects (ZNOVA_STR: only subpackage ZNOVA; ZNOVA_CLEAN: empty per CC_PERIMETER). No ATC run (nothing to check).
