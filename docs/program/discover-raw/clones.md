# Clones of SAP standard — CR_DISCOVER (SAP read part)

Checked 2026-12-04 by a copy of the Lead (A-01) on the local mirror (.nova-work/abap-mirror/S4H/src, 61 source objects + 3 includes, 2,912 lines) and the system reads of this step.

## Result: no clone candidate found (0 objects). Similarity not computed (no original to compare).

## Method
1. Header and ABAP Doc comments of every program, include, function module, class and interface: searched (case-insensitive) for copy/copia/copied/kopie/clone/"based on"/"taken from"/original/standard/SAP report names (R…, SAPM…, RFITEM…). Every program header is an Acme Distribuzione header with date and team (see packages.md); no "copy of" marker. ZNOVA_SD_ORDER_MONITOR says it "replaces the old list ZSDL001" (customer object, not SAP).
2. Names: all objects are ZNOVA_*/ZCL_NOVA_*/ZIF_NOVA_*/Z_NOVA_* with business names; none is Z + an SAP program/class/function name.
3. Structure: INCLUDE statements reference only own includes (ZNOVA_*_TOP/F01, LZNOVA_* function-group includes); no PERFORM … IN PROGRAM of SAP programs; no SAP include copied in. Sources are small (6–94 lines; ZCL_NOVA_USAGE_DRIVER 285) and written in a mix of classic and 7.40+ syntax, not the layout of an SAP report.
4. System side: SAPNavigate relations (outgoing) of every object lists only SAP DDIC objects, BAPIs/FMs and classes as dependencies, no SAP program or include; ATC Z_CLEAN_CORE reported no modification/clone finding.
5. Related (CC_PERIMETER): no modification of SAP user exits found (MV45AFZZ unmodified); no Z copies of RGGBR000/RGGBS000.

## Limits
- The check is on the perimeter (76 objects) only. Clones outside ZNOVA* (e.g. $TMP, other Z packages) were not searched.
- A clone stripped of its header and renamed with a business name would only be detected by comparing against candidate SAP sources; with no candidate indicated by name, header or structure, no SAP source was read for comparison.
