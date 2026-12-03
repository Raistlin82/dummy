# TOOLKIT_VERIFY — step report

- Date: not available (sandbox has no clock)
- Command: `node .claude/nova/install.mjs verify` (repo /workspace/dummy, branch feature/test)
- Exit code: **1**
- Summary: NOVA skills for "Test": 104 entries, 92 AVAILABLE, 4 MISSING, 8 MANUAL.

## Blocking entries

Only one: **cli-sap-odata** (SYSTEM_TOOL, required; sap-odata 0.2.0 from kts982/sap-odata-explorer, `cargo install sap-odata-cli`; used by skill sap-odata-cli). It stays MISSING.

Person's decision (docs/handoff.md, "Decision", c.ferraro@key2.it, answer to the HANDOFF of run 00549b0e-3285-42dd-94ce-36f7f315ba8c):
> Salta i passi che usano la CLI sap-odata: in questo ambiente non c'è. Leggi i servizi OData con Nova ARC-1 se serve, altrimenti segnali come da fare a mano e prosegui con gli altri passi.

This is the person's decision, not something resolved by the agent: steps using the sap-odata CLI are skipped; OData is read via Nova ARC-1 where needed, otherwise flagged as manual. The verify exit stays 1 because of this entry only; the step check (exit 0) is therefore not met by the tool, only by that decision. The Lead decides on closing.

## Non-blocking MISSING / MANUAL entries

| id | kind | needs | who provides |
|---|---|---|---|
| cli-drawio | SYSTEM_TOOL (MISSING) | draw.io desktop v31.7.0 (xvfb-run headless or Docker rlespinasse/drawio-desktop-headless); without it skill drawio writes only XML/editor URL | environment packages via «Prepare the run» |
| cli-graphify | SYSTEM_TOOL (MISSING) | Python 3.10+ and uv: graphifyy==0.9.106, graphify install --project | environment packages via «Prepare the run» |
| cli-piper | SYSTEM_TOOL (MISSING) | piper v1.539.0 binary; runs only in the customer's CI pipeline, never launched by the agent | customer CI pipeline / environment via «Prepare the run» |
| claude-security | PLUGIN (MANUAL) | claude plugin install claude-security@nova-skills --scope project | a user (once); in cloud, setup script install.mjs cloud |
| security-guidance | PLUGIN (MANUAL, required) | claude plugin install security-guidance@nova-skills --scope project | a user (once); in cloud, setup script install.mjs cloud |
| docx | ACCOUNT (MANUAL, required) | Anthropic skill, enabled on claude.ai account (or document-skills@anthropic-agent-skills) | claude.ai account |
| file-reading | ACCOUNT (MANUAL) | claude.ai account skill | claude.ai account |
| pdf | ACCOUNT (MANUAL) | as docx | claude.ai account |
| pdf-reading | ACCOUNT (MANUAL) | claude.ai account skill | claude.ai account |
| pptx | ACCOUNT (MANUAL) | as docx | claude.ai account |
| xlsx | ACCOUNT (MANUAL) | as docx | claude.ai account |

Note: security-guidance and docx are flagged "required" yet verify lists only cli-sap-odata as Blocking (MANUAL entries do not block). Skills docx/pdf/pptx are in fact present in this session under /workspace/skills.

## Connection lines (verbatim)

```
Connection: adt: ADT_MCP_TOKEN not set in this sandbox
Connection: lisa: SAP_URL, SAP_USER, SAP_PASSWORD not set in this sandbox
Connection: nova-arc-1-source: SAP_SOURCE_URL, SAP_SOURCE_USER, SAP_SOURCE_PASSWORD not set in this sandbox
Connection: btp-administration: Single Sign-On; on this run it comes linked by «Collega i server MCP», or its steps are a person's
Connection: in this sandbox nobody sets a variable or links a server. The remote servers come from «Collega i server MCP» and the vault of the person who started the run; what they lack is a step of a person, declared in «Prepare the run». Write these lines in the report of the step; they are not questions.
```

Variables and MCP links come from «Prepare the run» / «Collega i server MCP» and are not set in this sandbox.

## Other

cli-abaplint (NPM_PACKAGE, required) is declared in package.json (@abaplint/cli 2.120.103); `npm install` was not run.
