# Customer routines in the SAP namespace — raw data for CC_PERIMETER

Run: 2026-12-04T15:39Z–15:57Z (sandbox `date -u`), by a copy of the Lead (A-01), Nova ARC-1 read-only (SAPSearch, SAPRead, SAPNavigate). System S4H, S/4HANA 2025 FPS01 family, SAP_BASIS 816.

Limit common to all points: the read tools see repository objects (TADIR-like search, sources, versions, where-used), **not table contents**. The one table read tried (`SAPRead TABLE_QUERY TRNSPACE`) was refused by the permission check ("table data is read only in the steps that declare it (CC_PERIMETER), not in a step not known"); so no configuration tables (TFRM, GB03/GB903, SWFDEVTYPLINK, HRS1000, T77S0, T52*) were read.

| Area | Result | Calls made |
|---|---|---|
| VOFM routine includes, customer range 6xx–9xx | **Not found** (2 candidates found and excluded: SAP-delivered empty templates) | see 1 |
| Validation/substitution exits (GGB0/GGB1) | **Not found** (no copy of RGGBR000/RGGBS000; the standard ones are unmodified) — assignment table GB03 **could not check** | see 2 |
| Custom workflows (PDWS/PDTS) and event linkages (SWE2) | **Could not check** | see 3 |
| HR active, custom HR code | S4HCM installed; **HR active: could not check**; custom HR-related code **found outside the perimeter** ($TMP) | see 4 |
| User exits in the SAP namespace used by the perimeter | MV45AFZZ unmodified; caller of Z_NOVA_SD_CHECK_ORDER **not established** | see 5 |

## 1. VOFM routines
- Method: SAPSearch on the include prefixes of the VOFM groups, then filter names `^(RV|FV|LV)\d\d[A-Z]\d{3}$` with number ≥ 600:
  - `RV13* RV14* RV45* RV50* RV60* RV61* RV62* RV63* RV64* RV70* RV71* RV80* RV81* RV95* RVLE*`, same for `FV` and `LV` (45 searches, max 1000 each); the capped ones (`FV45* LV45* LV50* LV61*`) split by the 5th character (A–Z, 0–9, $, _; 152 searches, none capped).
  - earlier probes: `RV*A6*…RV*C9*`, `FV*C9*`, `LV*C9*` (12 searches; infix wildcard returned only unrelated hits).
- Hits in the 6xx–9xx range: 2
  - `FV45C899` (PROG/I, package $TMP): `FORM DATEN_KOPIEREN_899` with an empty body; VERSIONS → one version, author **SAP**, 1998-09-08; where-used → 0. SAP-delivered template, no customer logic.
  - `LV60A888` (FUGR/I, package VF, description "x"): `FORM BEDINGUNG_PRUEFEN_888` with an empty body; VERSIONS → one version, author **SAP**, 2018-04-03; where-used → 0. SAP-delivered, no customer logic.
- Other SAP-namespace objects in $TMP found by these searches (RV13A058…RV13A518, RV61ALS*, RV61BLS*, RV61*MUS, RV61MNNN, RV61PNNN, RV50CTOP, RV60ATOP/BTOP/CTOP, RV45TENN): generated condition-table/report programs and frame includes, not routines in the customer range; not read further.
- Not covered: VOFM groups outside these prefixes (e.g. MM/purchasing, output, transport groups); routine-to-configuration assignment (table TFRM and the customizing that uses the routine) not readable.

## 2. Validation / substitution exits (GGB0/GGB1)
- `SAPSearch "*GGBR*"` → 8 objects, all SAP: RGGBR000 (GVAL), RGGBRLA0, RGGBR_PS_FORMS/TITLES, /CCEE/RSFI_RGGBR000, /CCEE/SIFI_RGGBR000, enhancement spot ES_RGGBR000, DTEL JBRAGGBR.
- `SAPSearch "*GGBS*"` → 14 objects, all SAP: RGGBS000 (GVAL), RGGBS0TR, RGGBSLA0, RGGBS_PS_*, RGGBS_AR_*, PSM_S4C_FM_RGGBS000, /CCEE/SIFI_RGGBS000, HR_PSF_RGGBS_PS_TITLES, CDS I_DFS_…STGGBSC.
- `SAPSearch "Z*GGB*"` → none. No customer copy (e.g. ZGGBR000/ZGGBS000) exists.
- `SAPRead VERSIONS RGGBS000` → one version, author SAP, 2010-03-10; `RGGBR000` → one version, author SAP, 2019-11-14 (unmodified).
- Could not check: which exit program is assigned (table GB03/GBLR), and the validation/substitution rules themselves (GB93/GB922, not TADIR objects).

## 3. Custom workflows and event linkages
- `SAPSearch "WS9*"`, `"TS9*"` → none; `SAPSearch "WS*" objectType=PDWS`, `"TS*" objectType=PDTS` → none; `SAPSearch "WS2000*"` returns IASP/TRAN/SICF/IARP objects but no PDWS: workflow templates and tasks are **not indexed** by the ADT search, so the empty result is not evidence.
- Event linkages (SWE2, table SWFDEVTYPLINK) and the PD objects (HRS1000/HRP1000 for WS/TS 9xxxxxxx): table data, not readable here.
- Result: **could not check**. Needs a table read (HRS1000 / HRP1000 OTYPE WS/TS with OBJID 9*, SWFDEVTYPLINK where the receiver is customer) or a person with SWDD/PFTC/SWE2.

## 4. HR
- Installed: `SAPRead COMPONENTS` → S4HCM 102 SP03 (with 59 country/sub-components), GBX01HR5 605 SP34 (Fiori HCM), UIHR002 100 SP30. Installed does not mean active.
- HR active (infotype data, T77S0 integration switches): **could not check** (table data).
- Custom HR-related code, all **outside the ZNOVA* perimeter**, mostly in $TMP: `SAPSearch "Z*HCM*"` → 141 objects (ENHO/CLAS ZCL_HCMFAB_*, ZHCMFAB_*, ZCL_HCM_COMMON, ZCL_HCM_PT_ABS_REQ, OData IWOM/IWSG ZHCMFAB_*…, DDLX ZC_HCMTMESHTAPPRVLTP); `"ZHR*"` → 10 (ENHO/CLAS ZHRFIO_*, IWOM/IWSG ZHRFIO_*/ZHRMSS_*, WDCC ZHR_CHG_ORG_UNIT_SLA); `"Y*HR*"` → 1 unrelated (LRCC). `"ZPY*"` → 1 TRUL only; `"ZXPADU*"` (PA user exits) → none. Payroll/time schemas and PCRs (not TADIR objects) could not be checked.

## 5. User exits used by the perimeter (related finding)
- `Z_NOVA_SD_CHECK_ORDER` (FUGR ZNOVA_SD_EXIT) says in its comment: "Called from the user exit USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ)".
- `SAPNavigate references FUNC Z_NOVA_SD_CHECK_ORDER` → 0; `SAPRead INCL MV45AFZZ / MV45AFZB / RV60AFZZ / MV50AFZ1 grep "Z_NOVA|ZNOVA|ZCL_NOVA"` → no matches; MV45AFZZ (264 lines) has no statements besides comments and FORM/ENDFORM, `VERSIONS MV45AFZZ` → one version, author SAP, 2015-06-06 (unmodified).
- So the call is not in MV45AFZZ; caller not established (dynamic call, another exit, or the comment is outdated).
- `SAPSearch "ZX*" objectType=PROG/I` → none; `"ZX*"` all types → only TRUL/CACC generated objects and FUGR/FF ZXSOPU02 (package MCP2, SAP). `"Z*" objectType=CMOD` → none (CMOD projects not indexed or not present).
