# Perimeter · Analisi Interna (CC_PERIMETER)

Simulation, read-only: nothing changes in SAP. System S4H (S4CORE 109 SP01, SAP_BASIS 816, on-premise; see docs/sources-check.md). Inventory read with Nova ARC-1 on 2026-12-04 (15:39–15:57Z) by a copy of the Lead; evidence: docs/program/perimeter-raw/ (inventory.json, namespaces.md, customer-routines.md, calls.md). Register: docs/program/objects.json.

> The perimeter is a person's decision (REQUEST.md). What follows is the proposal on the Lead's default (ZNOVA* with all subpackages); anything listed as "out" can be added by whoever decides the perimeter. It is not a blocker.

## 1. Packages in the perimeter (package tree ZNOVA_STR → ZNOVA → subpackages)
| Package | Parent | Objects in objects.json | In | Reason / note |
|---|---|---|---|---|
| ZNOVA_STR | – | 0 | yes | structure package, only subpackage ZNOVA (no own objects) |
| ZNOVA | ZNOVA_STR | 13 | yes | legacy developments; also holds the CHKV (excluded, §4) |
| ZNOVA_FI | ZNOVA | 14 | yes | Acme finance |
| ZNOVA_MM | ZNOVA | 12 | yes | Acme materials management |
| ZNOVA_SD | ZNOVA | 21 | yes | Acme sales and distribution |
| ZNOVA_OBSOLETE | ZNOVA | 12 | yes | "old programs, never executed" — IN on purpose: the request wants unused code flagged as retirement candidate (decided in CR_ESTIMATE), so it must be inventoried with a today's level. "Obsolete" is only a description; no usage data exists (docs/program/usage.md: SCMON/SUSG not active), so it is not evidence of non-use. |
| ZNOVA_TOOLS | ZNOVA | 4 | yes (flagged) | Nova pilot tooling (usage driver, preflight). It is custom ABAP in a ZNOVA* package, and the request names ZNOVA*, so it is in; it is not Acme business code — **a person may take it out**, and CR_ESTIMATE should not count its effort as business refactoring without that decision. |
| ZNOVA_CLEAN | not established | 0 | yes | "Clean Test". **Empty, not proven**: SAPRead DEVC packageScope=direct returned no tree evidence and the tool warns it cannot prove emptiness; the indexed listing shows only the package. Parent not established (not a subpackage of ZNOVA_STR/ZNOVA per the tools). Recorded as empty. |

8 packages in perimeter, 0 out of the ZNOVA* family. Objects: 76 in objects.json (+ 23 parts), all "to analyse".

Objects by type: TTYP 3, DOMA 3, DTEL 4, TABL 5, CLAS 19, INTF 5, FUGR 6, PROG 31. Function modules (8) are parts of their function groups. The 3 TADIR rows of type PROG include (ZNOVA_FI_DUNNING_NOTES_TOP, ZNOVA_MM_MASS_CHANGE_TOP, ZNOVA_SD_BILLING_RUN_F01) are registered as parts of their main program, not as separate objects (same wave as the program). Total TADIR rows read: 80 = 76 objects + 3 includes + 1 CHKV.
Transactions and enhancements extending the perimeter programs: none (SAPSearch TRAN ZNOVA* none; where-used of every program lists no TRAN/ENHO). No object named *NOVA* outside ZNOVA* packages.

## 2. Namespaces
- Customer range: Z (and Y) — perimeter objects are all Z. Y*NOVA*: none.
- Non-Z namespaces: 232 /XXX/ namespaces appear in package names (list in perimeter-raw/namespaces.md). No partner/add-on software component is installed: components are SAP's plus customer HOME, LOCAL, ZCUSTOM_DEVELOPMENT, ZLOCAL. On that evidence they are SAP-delivered; **all out of perimeter** (vendor code is adapted by the vendor, not here).
- **Not established**: owner, vendor, role and released version per namespace (table TRNSPACE read refused by the session permission check; not worked around). A namespace with objects only in non-namespaced packages is also not detectable by this search. If a partner namespace turns up, it is listed with the vendor's version needed for the target release.

## 3. Customer routines in the SAP namespace (explicit objects)
| Area | Result | In perimeter |
|---|---|---|
| VOFM 6xx–9xx | none; 2 SAP-authored empty templates (FV45C899 $TMP, LV60A888 VF) | no (not customer) |
| GGB0/GGB1 exits | no Z copy; RGGBR000/RGGBS000 unmodified (author SAP) | none |
| Validation/substitution assignment (GB03) | **not established** (table read refused) | – |
| Workflows PDWS/PDTS, SWE2 linkages | **not established**: ADT search does not index them (empty result is no evidence) and table reads were refused | – |
| HR | S4HCM 102 SP03, GBX01HR5, UIHR002 installed; **HR active not established** (T77S0 read refused). ~150 Z HCM/HR objects ($TMP: ZCL_HCMFAB_*, ZHCMFAB_*, ZHRFIO_*, ZHRMSS_*, ZHR_CHG_ORG_UNIT_SLA) | out (not ZNOVA*; person may add; with S/4HANA 2025 H4S4 HR custom code changes area, see note) |
| User exit used by perimeter | Z_NOVA_SD_CHECK_ORDER comments "called from USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ)" but MV45AFZZ is unmodified SAP and no caller found: **caller not established** | – |

Explicit customer routines registered: 0 (none found; four points not established).
Also noted: Z_NOVA_SD_GET_ORDER_PRICE is remote-enabled, external caller (e-shop middleware) not visible in where-used.

## 4. Exclusions and reasons
| Excluded | Reason |
|---|---|
| CHKV Z_CLEAN_CORE (ZNOVA) | ATC check variant (configuration, not code; no SAPRead type, not mirrored). Not refactorable code, so not in the register. It is the Clean Core check variant that CR_DISCOVER will need — to be identified there. |
| ~150 HR Z objects in $TMP | outside ZNOVA*; local objects; a person may add |
| Other Z/Y packages and $TMP objects of the system | not ZNOVA*; not inventoried (no full-system TADIR list was taken); a person may add |
| 232 /XXX/ namespaces | SAP components, no partner add-on found; owner/version not established (TRNSPACE) |
| SAP templates FV45C899, LV60A888 | SAP-authored, empty |

## 5. Local mirror
Read-only copy of the perimeter sources by setup-abap-mirror (made by the Lead's copy): .nova-work/abap-mirror/S4H/src/<package>/, 90 files, CHKV not mirrored. It is git-excluded; not committed unless the customer wants it.

## 6. Registration in the configurator
Pending. There is no program ID for this analysis and the configurator is not reachable from this sandbox (and Bash is not in A-04's manifest: the command was not run). Command to run once an ID exists: `node .claude/skills/nova-wolf/scripts/nova-config.mjs objects <program ID> --file docs/program/objects.json`. Program card update: pending for the same reason.

## 7. Not established (missing evidence)
TRNSPACE (namespace owner/vendor/version), GB03, SWFDEVTYPLINK, HRP1000/HRS1000, T77S0: table reads refused by the permission check. ZNOVA_CLEAN emptiness and parent. Caller of Z_NOVA_SD_CHECK_ORDER. No usage data.
