# SOURCES_CHECK — Fonti SAP raggiungibili (gate)

Run: 2026-12-04T15:37Z (sandbox `date -u`), by a copy of the Lead (A-01). Read-only.

## Result: PASS (both servers of the plan answered)

## sap-docs — PASS
- The copy of the Lead could not call it (permission rule: every documentation lookup goes to nova-researcher), so the Lead asked nova-researcher to run the test search.
- nova-researcher: `tools.mcp.sap_docs.search({query: "clean core level concept ABAP Cloud released APIs", k: 5})` → returned results; first: `/abap-docs-cloud/ABENRESTRICTED_APIS_ATC_CONSI` (ABAP Keyword Documentation, ABAP Cloud — ATC check API_CONSISTENCY), https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRESTRICTED_APIS_ATC_CONSI.html. Run 2026-12-04 (same session).

## nova-arc-1 — PASS
- `SAPRead({type: "SYSTEM"})` → answered: user `KEY2_DEV`, ADT collections (compatibility graph, APC endpoint, batch, bgruns). No SID/client in the answer.
- `SAPRead({type: "COMPONENTS"})` → S4CORE / S4FND 109 SP01 (S/4HANA 2025 FPS01 family), HOME/LOCAL present.
- `SAPManage({action: "features"})` (cached, no round-trip) → abapRelease 816 (SAP_BASIS 8.16), systemType onprem, RAP/CDS available, transport available, abapGit not available, text search unsupported. Probed 2026-12-04T12:08:54Z.
- SID and client: not returned by any of these reads.
