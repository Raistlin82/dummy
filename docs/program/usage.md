# Production usage collection — program "Test" (ZNOVA, Clean Core refactoring)

**Status: collection NOT active. No usage data available.**

| Item | Value |
|---|---|
| System landscape of the run | test system (S4H, SAP S/4HANA 2025 on-premise) |
| SCMON in production | not active |
| SUSG (aggregation of SCMON data) | not active |
| Start date of the collection | none — collection has not started |
| Period observed | 0 months (CC_USAGE needs at least 12 months, Custom Code Migration Guide 2025, 1.2) |
| How Basis delivers the snapshots | not defined yet (SUSG snapshot transfer into the development system S4H, from file or via RFC, or an export in `docs/program/exports/`, with date and period covered) |

## Decision
c.ferraro@key2.it (person), answer to the HANDOFF of run cc3e54e9-d26d-4e2c-bfda-13fe04dc94f0, recorded by A-01 (Lead) on 2026-12-03:

> Sistema di test: SCMON/SUSG non attivi e nessun dato d'uso disponibile. Scrivi in docs/program/usage.md che la raccolta non è attiva e prosegui: l'analisi d'uso e il ritiro del codice inutile restano da fare quando Basis consegnerà i dati.

## Effect on the program
- The program goes on without production usage data.
- **Usage analysis (CC_USAGE) and the retirement of unused code (CC_RETIRE_*) remain to be done when Basis delivers the data.** Until then no object is proposed for retirement on usage evidence; the usage steps say so in their reports.
- Pending from **Basis**: activate SCMON (or /SDF/SCMON, SAP Note 2679723) with daily aggregation and SUSG in production, write here the start date of the collection, and say how the SUSG snapshots will reach the development system (production is never connected).
