# CC_POTENTIAL_REPORT — notes for the Lead (A-07)

NOVA development "Analisi Interna" — **SIMULATION, read-only**. A-07 Clean Core Architect Specialist. No SAP call, objects.json unchanged, nothing committed.

## What was written
- docs/program/potential.json — 76 objects (one per row of docs/program/objects.json, matched on type+name), units 54, release S4_ONPREM-2025 (the configurator release ID from .claude/nova/skills.manifest.json; the full text is in `releaseDetail`), confidence "bassa", Italian summary, roadmap and notes for the customer report.
- Per object: levelNow = levelStart of the register; levelReachable and review = those of the unit in docs/program/potential-review.md §3 (PERSON -> levelReachable = levelNow); route, package, unit and effort copied from the register; evidence = A-02's reason in Italian + effort note + source (review §3 row, register).

## Effort convention
Unit effort sits on the unit's main object (effortScope UNIT / UNIT_DECOMMISSIONING / UNIT_NONE); other members carry 0 (effortScope "IN_UNIT <main>"). The sum over objects is 115.25–223.5 PD = planned 109–211 + decommissioning 6.25–12.5 (summary.md §11). Wave overhead 10–15, decommissioning wave overhead 1–2 and one-off 4–8 are not on any object: they are in the roadmap; program total 130.25–248.5 PD (summary.md §5.4). Optional A rewrite (optionalALowPd/HighPd, 22 objects) 103–185 PD, never in totals. PERSON units keep the effort of their candidate route (review §9).

## Self-check (done on the written file)
Valid JSON; 76 objects, none missing against objects.json; every object has levelNow, levelReachable, unit, review, route, effortLowPd/HighPd, evidence; PERSON objects all have levelReachable = levelNow; units 54.
- levelNow (objects): A 15, B 2, C 54, D 4, Unknown 1
- levelReachable (objects): A 23, B 14, C 34, D 4, Unknown 1 (= review §4/§5)
- review: units CONFIRMED 25 / LOWERED 1 / PERSON 28; objects 36 / 1 / 39 (= review §6)
- effort per route (objects): ON_STACK_LEVEL_A 18–33, B_KEEP_PRIVATE 24.5–45, ANY_TO_RESEARCH 66.5–133, ANY_TO_REMOVED 6.25–12.5, A_RETAIN 0 (= summary.md §5.4)

## For the Lead / a decision
1. **No `potential` command in the installed nova-config.mjs** (.claude/skills/nova-wolf/scripts/nova-config.mjs: the command switch has no 'potential' case; a search for "potential" in the scripts finds nothing). The registration the playbook names (`nova-config.mjs potential <ID> --file docs/program/potential.json`) may need a newer pinned version of the skill.
2. **Fields beyond the playbook schema**: top level `releaseDetail`, `simulation`, `notes`; per object `effortScope`, `confidence` (alta/media/bassa), `optionalALowPd`/`optionalAHighPd`. If the configurator rejects unknown fields, drop them; nothing in the schema fields depends on them.
3. **ZNOVA_OB_TEST_JSB**: levelNow A (register) and levelReachable B (LOWERED): the only object with a reachable level below today's. Kept as the register and the review say, explained in its evidence and in notes; correcting the register's start level is not this step's.
4. **confidence "bassa"**: the estimate says low–medium (units high 5 / medium 17 / low 18); the schema allows one value; chosen bassa because the rates are uncalibrated ASSUMPTIONS, 28 of 54 units stay with a person, ABAP_CLOUD_READINESS was not run and there is no usage data.
5. **release**: S4_ONPREM-2025 (configurator ID) rather than free text, so the level cap can read it; change it if the configurator expects the text.
