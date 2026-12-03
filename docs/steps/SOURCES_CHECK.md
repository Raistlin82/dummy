# SOURCES_CHECK — step report (prepared by a copy of A-01; the Lead closes)

- Date: not available (sandbox has no clock). ARC-1 feature probe timestamp: 2026-12-03T09:50:55Z (from SAPManage features).
- Step: SOURCES_CHECK (phase A, C01 "Grounding su fonti SAP", gate, skill mcp-sap-docs).
- Check: every MCP server of the plan answers a test query.
- Nothing was written on SAP. Only read-only calls were made.

## 1. MCP servers of the plan (manifest items, method MCP_SERVER)

Phases in this plan: A, B, D, E (no phase C steps). Categories with steps: C00, C01, C02, C03, C12, C16, C17 (none in C08, C14, C15).

| Server (.mcp.json) | Manifest id | Required | Categories | Used by steps of phases A–E (role) |
|---|---|---|---|---|
| sap-docs | mcp-sap-docs | yes | C01, C12, C14 | SOURCES_CHECK (skill); CC_MOD_DECISION (named in the instruction: simplification items) |
| sap-developers | mcp-sap-developers | yes | C01 | SOURCES_CHECK (instruction: "sap-docs e sap-developers sempre") |
| nova-arc-1 | mcp-nova-arc-1 | yes | C01, C02, C08, C12, C14, C15, C16, C17 | skill of CC_MOD_INVENTORY, CC_MOD_DECISION, CC_MOD_CLEANUP, CC_ATC_CLEAN_CORE_SETUP, CC_RETIRE_QUARANTINE, CC_RETIRE_USAGE; fallback of CC_SYSTEM_READY, CC_ATC_GOVERNANCE, CC_RETIRE_DELETE; SOURCES_CHECK (SYSTEM read) |
| adt | mcp-adt-sap | yes | C08, C12, C15 | **none** (no step has it as skill, fallback or challenger; "ADT" in CC_MOD_CLEANUP / CC_ATC_GOVERNANCE is the IDE, not this server) |
| btp-administration | mcp-btp-admin | yes | C00 | **none** (no step references it; the development is S/4HANA 2025 on-premise without SAP BTP subaccount work) |
| drawio | mcp-drawio | no | C03 | CC_ARCH_DIAGRAMS (fallback after skill drawio; challenger drawio-skill-sap) |
| exa | mcp-exa | no | C01 | **none** |
| lisa | mcp-lisa | no | C08 | **none** (no C08 step in this plan) |
| nova-arc-1-source | mcp-nova-arc-1-source | no | C02 | CC_PERIMETER, CC_DOSSIER (fallback only); source and target are the same system S4H, so nova-arc-1 covers the reads |

## 2. Tests run in this session

| Server | Call | Result | Outcome |
|---|---|---|---|
| nova-arc-1 | `SAPRead type=SYSTEM` | answered: user **KEY2_DEV**; ADT collections (compatibility graph, APC endpoint, ADT batch, background runs) | **OK** |
| nova-arc-1 | `SAPManage action=features` | answered: systemType onprem; rap, amdp, ui5, transport available; hana/abapGit not available (ICF 404); gcts, ui5repo, flp disabled by configuration; text search unsupported (SADT_REST 020); authProbe searchAccess=true, transportAccess=false (HTTP 400) | **OK** (see notes) |
| nova-arc-1 | `SAPSearch query=ZNOVA* objectType=DEVC` | answered: ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_STR, ZNOVA_TOOLS | **OK** |
| nova-arc-1 | `SAPRead type=COMPONENTS` | answered with an empty list (release not confirmed from the system) | answered, no data |
| nova-arc-1 | `SAPTransport action=list summary=true` | ADT API error status 400 (detail hidden, ARC1_MINIMAL_ERRORS=true) | FAIL (read of transports) |
| nova-arc-1 | `SAPRead type=TABLE_QUERY name=T000` (client data) | **refused by the run's guard**: table data is read only in the steps that declare it, not in SOURCES_CHECK | not run |
| sap-docs | `search "Clean Core level concept ABAP S/4HANA 2025"`, `sap_search_objects CL_ABAP_REGEX` | **refused by the run's guard**: every documentation lookup goes to nova-researcher via the Lead | **not tested here** |
| sap-developers | `search_tutorials "ABAP Cloud clean core"` | **refused by the run's guard**: same rule (nova-researcher) | **not tested here** |

The sap-docs and sap-developers servers are linked in this session (their tools are listed), but a test query from this agent is refused by design. The test query must be run by **nova-researcher** (the Lead asks it). Proposed test queries:
- sap-docs: `search(query="Clean Core level concept ABAP S/4HANA 2025", k=5)` → expect SAP Help / ABAP docs hits with ids.
- sap-developers: `search_tutorials(query="ABAP Cloud clean core", limit=5)` → expect tutorial slugs.

## 3. nova-arc-1 system data

| Item | Value | Source |
|---|---|---|
| System | S4H — "S/4HANA 2025 sviluppo", role DEV | manifest (development.system) |
| Release | S4_ONPREM-2025 (SAP S/4HANA 2025 on-premise) | manifest; not confirmed by the system (COMPONENTS empty) |
| Client | not read (T000 read refused in this step; COMPONENTS/SYSTEM do not return it) | — |
| Connection | central Nova ARC-1 on SAP BTP (CF eu10-005), browser sign-in, technical SAP identity | manifest + .mcp.json |
| User | KEY2_DEV | SAPRead SYSTEM |
| System type | onprem | SAPManage features |
| Writes allowed | yes (writes=true); SAPWrite restricted to packages ZNOVA/**, ZNOVA_CLEAN/** | manifest + SAPWrite tool description |
| Transport writes | configured yes (transportWrites=true), but the transport probe returned HTTP 400 and SAPTransport list fails with 400 | manifest + live calls |
| Data preview / free SQL | dataPreview=true, freeSql=true; routes TABLE_DATA/USAGE_STATS/RUNTIME_MONITORING/SAAS_API direct, BUSINESS_TEST by a person; denied action SAPDiagnose.odata_perf; enforced by team deploy | manifest (agentAccess) |
| Table data in this run | allowed only in CC_MOD_INVENTORY, CC_MOD_CLEANUP, CC_PERIMETER, CC_USAGE, CC_RETIRE_QUARANTINE, CC_RETIRE_USAGE, CC_RETIRE_DELETE | run guard message |
| Features | RAP/CDS yes, AMDP yes, UI5 BSP yes, CTS yes; HANA not confirmed (404), abapGit no (404), gCTS/ui5repo/FLP off; source text search unsupported (SADT_REST 020) | SAPManage features |
| Tools package | manifest says `$ZNOVA`; the system has ZNOVA_TOOLS ("Nova pilot - usage driver and checks"); ZNOVA_CLEAN not found by the package search | manifest + SAPSearch |

## 4. Plan servers not connected in this session

| Server | Reason (Connection lines of TOOLKIT_VERIFY) | Any phase A–E step depends on it? |
|---|---|---|
| adt | ADT_MCP_TOKEN not set; needs ADT on a PC, not available in cloud sessions | no |
| btp-administration | Single Sign-On; not linked by «Collega i server MCP» in this run | no |
| lisa | SAP_URL, SAP_USER, SAP_PASSWORD not set | no |
| nova-arc-1-source | SAP_SOURCE_URL/USER/PASSWORD not set | fallback only (CC_PERIMETER, CC_DOSSIER); source = target = S4H, nova-arc-1 covers it |
| exa | not linked in this run (needs the Exa key in the starter's vault) | no |
| drawio | local stdio server (npx @drawio/mcp@1.12.0); not loaded in this agent's session | fallback only (CC_ARCH_DIAGRAMS, after skill drawio) |

## 5. For the admins (missing condition)

The plan contains required servers that no step of this development uses: **mcp-adt-sap** (required; categories C08/C12/C15, no step uses it) and **mcp-btp-admin** (required; C00, no BTP work in an on-premise refactoring). Also optional **mcp-exa** and **mcp-lisa** have no step. They were not tested and do not block; report them to the catalog admins as servers of the plan that the development does not use.

## 6. Open points for the Lead

1. Have nova-researcher run the sap-docs and sap-developers test queries above and append its answer (sources, date) to this report; only then is the check met.
2. Transport access: `SAPTransport list` → HTTP 400 and authProbe transportAccess=false, while the plan configures transport writes. Steps that need a transport (CC_MOD_CLEANUP, CC_RETIRE_*, any write outside $TMP) will need this fixed (authorisation of KEY2_DEV or ARC-1 config) — a person's / Basis topic.
3. Release and client not confirmed from the system (COMPONENTS empty; T000 not readable in this step).

## 7. Test queries completed by the Lead (A-01)

| Server | Call | By | Result |
|---|---|---|---|
| sap-docs | `search(query="Clean Core level concept ABAP S/4HANA 2025", k=5)` | nova-researcher, read 2026-12-03 | **OK** — 5 results without error; top: "Level Concept" (/dsag-abap-leitfaden/clean-core/solution-approach#level-concept), "Applicability of Clean Core", "Clean Core at first glance" (DSAG ABAP Leitfaden mirror, https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) |
| sap-developers | `describe()` (service metadata, not a documentation search) | A-01 Lead | **OK** — SearchService answered with its entities (SearchableItems, Tags) and actions (search_tutorials, semantic_search, get_tutorial, …) |

Why sap-developers was not tested with a search: in this run every documentation lookup goes to nova-researcher, which does not have the sap-developers server (it is connected only to the Lead and its copies); the copy's search was refused by the run's guard. The server answered a metadata call from the Lead, which proves it is reachable; a search on it stays with nova-researcher if it is given the server.

Note from nova-researcher: the sap-docs hits for the level concept are a secondary source (DSAG guide mirror). Technical choices from here on cite SAP Help / SAP Notes of the target release (Note 3578329, Cloudification Repository), to be asked of nova-researcher in the steps that need them.

Outcome: sap-docs, sap-developers and nova-arc-1 (the plan servers that steps of phases A–E rely on) answer. adt, btp-administration, lisa, exa: no step uses them, not tested, reported for the admins (section 5). drawio, nova-arc-1-source: fallbacks only.
