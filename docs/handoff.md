# Handoff — development "Test" (Nova WOLF, Claude Managed Agents)

**Status:** answered — resolved by the decision of c.ferraro@key2.it (below). The earlier run stopped before any step because the start check failed: «Ambiente non pronto (MANAGED)».

## What happened
- `node .claude/nova/install.mjs session --managed --anthropic docx,pptx,pdf --mcp sap-developers,sap-docs,nova-arc-1` exited 1.
- The start check is recorded in `.claude/nova/preflight.json` (committed with this handoff, for the configurator). Summary: 104 entries, 93 PRESENT, 5 MISSING, 6 UNVERIFIED; **blocking: cli-sap-odata**.
- No step was run, `install.mjs wait --clear` was not run, nothing was changed on the SAP system. Playbook: 1/32 steps closed, next is TOOLKIT_VERIFY.

## What is needed, from whom, and why
| Missing | Kind | Needed by | From whom | What to do |
|---|---|---|---|---|
| **cli-sap-odata** (CLI `sap-odata` 0.2.0, kts982/sap-odata-explorer) — required, blocking | SYSTEM_TOOL, environment | skill `sap-odata-cli` | Administrator of the managed environment / the person who prepares the run | Add it to the packages of the environment (`wolf managed-setup --packages <file.json>`, e.g. `cargo install sap-odata-cli`, Rust 1.88+), **or** declare the steps that need it as a person's in «Prepare the run». The connection profile (`sap-odata setup`) is set up by the developer; the password stays in the OS keychain. |

This sandbox must not download or install programs, so the tool was not installed here.

## Reported, not blocking (for information)
- MISSING, not required: security-guidance (plugin), claude-security (plugin), cli-drawio, cli-graphify, cli-piper (piper runs only in the customer's CI pipeline).
- UNVERIFIED (claude.ai account skills, not synced here): docx, file-reading, pdf, pdf-reading, pptx, xlsx.
- Not linked in this run: btp-administration, exa.

## To resume
Once cli-sap-odata is available in the environment (or its steps are declared a person's), start a new run: it re-runs the session check and continues from TOOLKIT_VERIFY.

## Decision (c.ferraro@key2.it, answer to the HANDOFF of run 00549b0e-3285-42dd-94ce-36f7f315ba8c)

> Salta i passi che usano la CLI sap-odata: in questo ambiente non c'è. Leggi i servizi OData con Nova ARC-1 se serve, altrimenti segnali come da fare a mano e prosegui con gli altri passi.

Decided by: c.ferraro@key2.it (person), recorded by A-01 (Lead) in the next run. Effect:
- cli-sap-odata stays MISSING in this environment; it no longer stops the run.
- The steps that use the sap-odata CLI (skill `sap-odata-cli`) are skipped: where an OData service has to be read, Nova ARC-1 reads it; otherwise the step is marked to be done by hand and the run goes on.
- TOOLKIT_VERIFY records cli-sap-odata in its report under this decision.
