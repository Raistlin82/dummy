# CR_DISCOVER follow-up — SAP reads (read-only)

Read 2026-12-04 16:34–16:36Z by a copy of the Lead (A-01), Nova ARC-1, system S4H. Calls with times: calls.md. Structured result: followup.json. Raw answers: _raw/batch1-3.json. Nothing written on SAP or in estimate/, objects.json or the mirror.

## 1. ZCL_NOVA_CC_* classes and package ZNOVA_CLEAN

**The 7 classes do not exist on S4H.**
- SAPSearch `ZCL_NOVA_CC*` and `*NOVA_CC*` find no objects.
- SAPSearch tadir_lookup (ADT) on the 7 names returns found=false for all 7.
- SAPRead CLAS ZCL_NOVA_CC_PRICE_CALC returns ADT 404.
- SAPSearch `ZCL_NOVA*` (CLAS) finds 19 classes, all already in the perimeter (ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_TOOLS). None is ZCL_NOVA_CC_*.
- Because there are no objects, no ATC was run, no relations were read and nothing was added to the mirror.
- ZCL_NOVA_USAGE_DRIVER names them only as text: in the step table (scenario 'CLEAN', kind METH) and in the constant `'\CLASS=ZCL_NOVA_CC_PRICE_CALC\TYPE=TY_AMOUNT'` (L79). Calls to them would fail at runtime. They are not compile-time dependencies.

**ZNOVA_CLEAN ("Clean Test", software component ZCUSTOM_DEVELOPMENT): empty by every read available.**
- SAPRead DEVC without packageScope: the listing has only the package itself (coverage adt-search, completeness "unknown").
- SAPRead DEVC with packageScope "direct": "SAP returned no package-tree evidence… this response cannot establish an empty package". As a control, the same call on ZNOVA_TOOLS returns its 4 objects. So the direct tree works and is empty for ZNOVA_CLEAN.
- Not obtained: formal proof from TADIR.
  - SAPRead TABLE_QUERY on TADIR (DEVCLASS = ZNOVA_CLEAN, and OBJ_NAME LIKE ZCL_NOVA_CC%) was **refused** by the step check: *"table data is read only in the steps that declare it (CC_PERIMETER), not in a step not known"*. I did not work around it.
  - SAPSearch tadir_lookup source=db failed with a tool scope error: *"Insufficient scope: 'sql' required … Your scopes: [git, read, transports, write]"*.
- If formal emptiness is required, the TADIR read belongs to a step that declares table data (CC_PERIMETER).

## 2. API_STATE of SAP data elements and structures

| Object | Type (ADT) | Contracts | Key user |
|---|---|---|---|
| LGORT_D | DTEL/DE | C1 RELEASED | yes |
| WERKS_D | DTEL/DE | C1 RELEASED | yes |
| MANDT | DTEL/DE | C1 RELEASED | no |
| TIMESTAMPL | DTEL/DE | C1 RELEASED | yes |
| KSCHA | DTEL/DE | C1 RELEASED | no |
| VKORG | DTEL/DE | C1 RELEASED | yes |
| KPOSN | DTEL/DE | C1 RELEASED | no |
| KWERT | DTEL/DE | C1 RELEASED | no |
| WAERK | DTEL/DE | C1 RELEASED | yes |
| BAPIACCR09 | TABL/DT (structure) | C0 NOT_RELEASED, C1 NOT_RELEASED, no successor | – |
| BAPIACGL09 | TABL/DT (structure) | C0 NOT_RELEASED, C1 NOT_RELEASED, no successor | – |

- All 9 data elements are C1 released (useInSAPCloudPlatform = true). This is Level A evidence for these DDIC touchpoints. For ZNOVA_MATKEY_DDIC: LGORT_D and WERKS_D are A, and the third field uses customer DTEL ZNOVA_MATNR18. As far as data elements go, the unit is no longer Unknown.
- BAPIACCR09 and BAPIACGL09 are the parameter structures of BAPI_ACC_DOCUMENT_POST. They are not C1 released on this system. Whether they count as a classic API (Level B) is a documentation question for nova-researcher, not answered by API_STATE.
- MATNR: not read. ZNOVA_MATKEY_DDIC does not use it. ZNOVA_S_MATKEY = matnr18 TYPE ZNOVA_MATNR18 (customer, CHAR 18), werks TYPE WERKS_D, lgort TYPE LGORT_D (mirror znova_s_matkey.tabl.xml; touchpoints.json).

## 3. ZCL_NOVA_USAGE_DRIVER — syntax and inactive version

- **Syntax error in the active version confirmed:**
  - SAPDiagnose syntax (active) and SAPRead SYNTAX both return 1 error at **L221 col 24**: *"\"OBJECT\" must be a character-like field (data type C, N, D, or T)."* (code MESSAGE(G@E)).
  - The statement is `SUBMIT (is_step-object) WITH SELECTION-TABLE lt_selection EXPORTING LIST TO MEMORY AND RETURN.`
- **No inactive version:**
  - object_state: hasInactiveDivergence = false. The main, definitions, implementations and macros sections have the same etag and sha256 in active and inactive. There are no testclasses (404).
  - The main etag is 20261120132149001000081 (2026-11-20).
  - SAPRead INACTIVE_OBJECTS: count 0.
  - A syntax check requested with version inactive returns the same error, because SAP falls back to the active version when there is no draft.
- The mirror file znova_tools/zcl_nova_usage_driver.clas.abap is byte-identical to the active source/main (sha256 6848aafe…f27, 14699 bytes).
- Not fixed, as instructed.
