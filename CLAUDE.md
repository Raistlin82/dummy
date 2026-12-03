# CLAUDE.md — Nova WOLF · development "Test"

## Purpose
- Modification of the existing development **ZNOVA**: a **Clean Core refactoring program** (ABAP code scope; customers and suppliers: yes), customer project.
- Source and target: the same system, **SAP S/4HANA 2025 on-premise** (already at the target release). **Target Clean Core level: A** (ABAP Cloud). ABAP language version: Standard. SAP Cloud ALM: no.
- Request (.claude/nova/REQUEST.md): bring the custom code to the highest Clean Core level the system allows, with behaviour unchanged; retire unused code; every object at level A or under an approved, dated waiver.
- Diagrams: final state only. Documents are branded by the developing company. The repository is owned by the developing company.
- SAP system: S/4HANA 2025 development (S4H) via the team's **Nova ARC-1 MCP server** on SAP BTP (browser sign-in, no passwords).

## Repository layout
- `package.json` / `package-lock.json` — dev dependency `@abaplint/cli` 2.120.103 (no scripts declared).
- `docs/steps/` — one report per playbook step; `docs/handoff.md` — handoff notes.
- `docs/program/` — program documents (to be created).
- `waves/<id>/` — refactoring waves, each on a branch `wave/<id>` (to be created).
- `.claude/`, `.mcp.json`, `skills-lock.json` — managed by the NOVA installer (see below).
- `.gitignore` — ignores `node_modules/` and the skills fetched at session start (never committed).
- Program branch: `feature/test`.

## Commands
- Install: `npm install` (installs the local abaplint).
- Lint: `npx abaplint` (local `@abaplint/cli`, after `npm install`; configuration `abaplint.json` is not present yet).
- Build / run: none — ABAP is built and activated on the SAP system through ARC-1, not locally.
- Test: ABAP Unit and ATC (Clean Core variant) run on the SAP system through ARC-1.
- Next playbook step: `node .claude/nova/install.mjs next`.

## Working rules
- One playbook step at a time. No gate is closed without evidence. No secret in the repository.
- Each closed step is a commit `nova(<STEP>): <what>`; step reports go in `docs/steps/`.
- Only the Lead closes a step; the team decides approvals.

## Questions rule
- Every question to the user uses the **AskUserQuestion** tool with choice answers: 2 to 4 options drawn from the configurator, the repository or the request, the recommended one first. Confirmations and approvals included.
- Never ask for secrets this way (or any way): no passwords or tokens.

## Guardrails
- `.claude/nova`, `.claude/settings.json` and `.mcp.json` belong to the installer: never edit them by hand.
- SAP writes only in packages `ZNOVA/**` and `ZNOVA_CLEAN/**`. No changes to SAP objects, no direct writes to SAP tables.
- Never release a transport from an agent; release needs a person's review.
- Unused code is retired, not refactored; do not touch objects of an unapproved unit.
