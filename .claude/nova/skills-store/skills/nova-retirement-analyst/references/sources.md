# Fonti

Verificate il 28/11/2026 con il server MCP della documentazione SAP (SAP Help Portal).

| Fonte | Cosa dice | Usata in |
|---|---|---|
| [Usage Data Collection](https://help.sap.com/docs/ABAP_PLATFORM_NEW/ba879a6e2ea04d9bb94c7ccd7cdac446/ca200f7002394c809d90873e19e5ac84.html) — ABAP platform 2025 FPS02 | SCMON registra quali programmi o procedure ABAP sono usati da quali applicazioni o servizi; SUSG aggrega questi dati nel tempo; servono a capire quando un oggetto è stato usato l'ultima volta in produzione e a trovare il codice obsoleto | SKILL.md §3, facts.md |
| [Aggregating Usage Data](https://help.sap.com/docs/ABAP_PLATFORM_NEW/ba879a6e2ea04d9bb94c7ccd7cdac446/df3858e63f5743eb80b0359c5f3e19c6.html) — ABAP platform 2025 FPS02 | SUSG in produzione aggrega ogni notte i dati di SCMON (job `SUSG_COLLECT_FROM_SCMON`, 2.30); recupera al massimo 7 giorni saltati; il log registra i giorni non aggregati e le cancellazioni; disattivare SUSG non spegne SCMON; nota SAP 2701371 per i prerequisiti | SKILL.md §4, facts.md |
| [Transferring Usage Data Between Systems](https://help.sap.com/docs/ABAP_PLATFORM_NEW/ba879a6e2ea04d9bb94c7ccd7cdac446/434d52daa30f4813b8ba07db34740f2f.html) — ABAP platform 2025 FPS02 | Snapshot dei dati aggregati (dall'attivazione a ieri), trasferiti come file o via RFC (export dalla produzione o import nel sistema di destinazione) | SKILL.md §3, facts.md |
| [Administration of Application Start Locks](https://help.sap.com/docs/ABAP_PLATFORM_NEW/e067931e0b0a4b2089f4db327879cd55/7a98c6c2a9194045899d5d19c9d4dc12.html) — ABAP platform 2025 FPS02 | Il blocco d'avvio ferma un'applicazione a prescindere dalle autorizzazioni, anche quando è obsoleta ma non ancora tolta; SM01_CUS blocco locale per mandante o per tutti (mandante 000), registrato nel trasporto del customizing indipendente dal mandante; stato globale («by software development») e stato del cliente; messaggio con il motivo a chi chiama; eventi AUP e AUQ del Security Audit Log; report RSAUDITC_BCE; nota SAP 2234192 | SKILL.md §6, facts.md |
| [Lock and Unlock Transaction Codes with SM01](https://help.sap.com/docs/SUPPORT_CONTENT/basis/3354611362.html) — Support Content (contenuto di supporto, non manuale di prodotto) | Da SAP NetWeaver 7.5 SM01 è sostituita da SM01_CUS e SM01_DEV | SKILL.md §6, facts.md |
| [Analysis Views of ABAP Systems](https://help.sap.com/docs/ABAP_PLATFORM_NEW/cd268ac2c3114d409861d155fb7c02a7/467b5f3c31727d59e10000000a114084.html) — ABAP platform 2025 FPS02 | Workload Monitor ST03N: profilo delle transazioni (anche per package), profili RFC per transazione, modulo funzione o destinazione | SKILL.md §3, facts.md |

Fonti di Nova: [docs/wolf/35](../../../docs/wolf/35-decommissioning.md) (DM1–DM58, punteggio),
[docs/wolf/36](../../../docs/wolf/36-piano-decommissioning.md) (piano, D1–D12),
[docs/wolf/29](../../../docs/wolf/29-parti-non-costruite.md) (G12, A-16),
[docs/skill/10](../../../docs/skill/10-programmi-codice-custom.md) §7.3–7.4, i passi `CC_USAGE*` e `CC_RETIRE_*` di
`configurator/scripts/procedure/seed.py`, `decideRetirement` e `reportObjects` in `configurator/srv/ledger.js`, il
comando `objects` di `skills/nova-wolf/scripts/nova-config.mjs`.

## Da verificare

Non trovate nelle fonti consultate, o protette dal portale SAP for Me (che Nova non usa): si verificano sul sistema con
Nova ARC-1 o le verifica una persona.

| Cosa | Perché serve | Come si verifica |
|---|---|---|
| SM01_DEV: chi lo può usare, se vale per tutti i mandanti e come si trasporta (manuale di prodotto: trovato solo SM01_CUS) | Il blocco della quarantena (`CC_RETIRE_QUARANTINE`) e lo sblocco dopo *Tieni* | Una persona sul sistema di sviluppo; nota SAP 2234192 su SAP for Me |
| `/SDF/SCMON` e nota SAP 2679723 per le release senza SCMON | `CC_USAGE_SETUP` su un ECC vecchio | Una persona su SAP for Me; Basis sul sistema |
| Nota SAP 2701371 (raccomandazioni per SUSG) | Prerequisiti dell'aggregazione | Una persona su SAP for Me |
| Quali oggetti registra SCMON (tipi, procedure, servizi) e se vede le chiamate RFC in entrata | Cosa vuol dire «nessuna traccia» per tabelle, CDS e interfacce | Snapshot SUSG reale (F6 di wolf/36) |
| Conservazione di ST03N e dello storico SM37 in produzione | Finestra reale di carico e job | Basis, sul sistema del cliente |
| Formato dei file di snapshot SUSG ed export di Basis | Contratto dei fatti (fase 0 di wolf/36) | File d'esempio concordati con Basis (F6) |
