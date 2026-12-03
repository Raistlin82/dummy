# SKILLS_DISCOVERY — report

Step: SKILLS_DISCOVERY (development Test, ce701536-65ed-4946-9dd3-00fb26565ce2). Run by developer; the Lead closes the step.

## Functions to be covered
Grep of `.claude/nova/PLAYBOOK.md` for "skill none": exactly one function is marked «none: done by hand, no skill covers this function yet»:
- **IMPORT_QA_PROD** · Import in qualità e produzione (line 510-512; gate, optional; Audit & release readiness; applies because Target di deployment: SAP S/4HANA on-premise).
The other "skill none" entries are toolkit-done or a person's approval, not gaps.

## Search done
- Done by nova-researcher, read 2026-12-03. skills.sh could not be opened, so no install counts verified.
- Queries: "skills.sh SAP transport management agent skill", "SAP STMS transport import agent skill", "SAP Cloud ALM agent skill github", "SAP-samples agent skills", "skills.sh abap transport", "npx skills add SAP transport STMS", etc.
- `npx skills find` / `--owner sap` NOT run: this sandbox does not fetch programs from the internet (limit of the run).
- Result: FOUND=0 meeting the rule. No SAP-owned/SAP-samples, Anthropic or Vercel skill for STMS/CTS/Cloud ALM import.
- SAP docs reference: https://help.sap.com/docs/SAP_NETWEAVER_750/4a368c163b08418890a406d413933ba7/44b4a0c17acc11d1899e0000e829fbbd.html

## Candidates vs rule (official source, or >=100 installs and maintained)
| Candidate | Official? | Installs | Maintained | Verdict |
|---|---|---|---|---|
| secondsky/sap-skills@sap-btp-cloud-transport-management | no | unverified (~450-510 GitHub stars, README 2026-02-06) | apparently | Rejected: BTP Cloud TMS, not STMS on-prem |
| iqbalnurakbar/sap-engineering-skill | no | unverified | unknown | Rejected: ADT transport release gating, not import |
| shrek-abaper/sap-transport-gate | no | unverified | unknown | Rejected: release gate, not import |
| zyhcs/skill-abap | no | unverified | unknown | Rejected: TMS import via ADT, maintenance unknown, unverified |
| 123225073/sap-abap-cli, shrek-abaper/sap-abap-cli | no | unverified | unknown | Rejected: ADT transport mgmt, not import queue/RC/Fiori post-checks |

Still open: a direct check of the skills.sh directory (installs, owner "sap") by someone with access.

## Gap text
Function IMPORT_QA_PROD, step SKILLS_DISCOVERY:

> No skill meeting the rule (official source or >=100 installs and maintained) found for IMPORT_QA_PROD (STMS import queue / Cloud ALM import, RC check, /IWFND/V4_ADMIN, /UI5/APP_INDEX_CALCULATE, /UI2/FLIA). skills.sh not verifiable from sandbox (installs unverified). Non-qualifying candidates: secondsky/sap-skills@sap-btp-cloud-transport-management (BTP Cloud TMS, not STMS on-prem); zyhcs/skill-abap (TMS import via ADT, maintenance unknown). Needs direct skills.sh check (owner sap).

Source: https://skills.sh/ (no candidate URL)

## Gap registration
**NOT registered.** First call used the function ID instead of the development UUID (usage error, no network). The second call, with development ce701536-65ed-4946-9dd3-00fb26565ce2, failed:
`error: the configurator is not reachable at http://localhost:4004 (ECONNREFUSED): NOVA_CONFIG_URL is not set and there is no kept login`
Not retried. A person must register it. Command (run after `node nova-config.mjs login <route>`), using the gap text above (the exact text tried was the shortened form starting "IMPORT_QA_PROD (STMS import queue ..."):
`node .claude/skills/nova-wolf/scripts/nova-config.mjs gap ce701536-65ed-4946-9dd3-00fb26565ce2 --step SKILLS_DISCOVERY --text "<gap text>" --source https://skills.sh/`

## Meanwhile
IMPORT_QA_PROD is done by hand as the plan says (STMS Import Queue or Cloud ALM, RC per request, RC>=8 analysed, service group published in /IWFND/V4_ADMIN, $metadata answers, /UI5/APP_INDEX_CALCULATE, /UI2/FLIA).
