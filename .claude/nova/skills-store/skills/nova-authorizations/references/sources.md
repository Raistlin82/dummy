# Fonti

Verificate il 28/11/2026 con il server MCP della documentazione SAP (SAP Help Portal e documentazione ABAP).

| Fonte | Cosa dice | Usata in |
|---|---|---|
| [Default Authorization Values and PFCG Roles](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/16cdafa363ba4743814b0968584824ba/2376dddba97e4bcf91f900e9a0097504.html) — Upgrade Guide di SAP S/4HANA 2025 | I valori di default SAP arrivano con upgrade, support package o nota e si vedono in SU22; PFCG usa solo i valori del cliente in SU24; dopo l'upgrade SU25 confronta i valori (passi 2a e 2b) e li trasferisce; i ruoli PFCG si adeguano con SU25 (aggiornamento dei gruppi di applicazioni nel menu dei ruoli, ruoli da controllare), anche per i cataloghi SAP Fiori cambiati; note SAP 1539556 e 440231 | SKILL.md §3 |
| [R3 Basis Tcodes](https://help.sap.com/docs/SUPPORT_CONTENT/basis/3354611676.html) — Support Content | SU25: 2a confronto con i valori SAP, 2b riconciliazione delle transazioni toccate, 2c ruoli da controllare, 2d transazioni cambiate (già fonte `su25` di CC_ROLES in `seed.py`) | SKILL.md §3 |
| [Glossario ABAP: check indicator](https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENCHECK_INDICATOR_GLOSRY.html) | Gli indicatori di controllo li definisce SAP in SU22 e il cliente in SU24; SU22 dà le proposte che SU25 passa a SU24 | SKILL.md §1, §3 |
| [Creating Authorization Objects](https://help.sap.com/docs/ABAP_PLATFORM_NEW/ad77b44570314f6d8c3a8a807273084c/85fe532b277d451f9537b93f09a485d4.html) — ABAP platform 2025 FPS02 | Oggetti e classi in SU21; criticità C (critico, escluso da «non controllare» in SU22/SU24) o N; classificazione per la trace di SU22/SU24; where-used dell'oggetto | SKILL.md §4, §5 |
| [SAP Fiori Launchpad Content and Authorization Concept](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/3c49e1a27806488689b2ad7c67e77291.html) — SAP S/4HANA 2025 FPS02 | Cataloghi (tile e target mapping), spaces e pages come struttura standard, gruppi deprecati; ruoli PFCG di front-end con cataloghi e servizi OData (autorizzazioni di avvio), ruoli di back-end con i servizi OData e i default delle autorizzazioni di business, consigliato tramite il catalogo | SKILL.md §5 |
| [Authorization for Policy Creator (in Policy Configuration)](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/43852b36d52c47b0809eddf419f203b9/3f9057a97687453694f949ef638db699.html) — SAP S/4HANA 2025 FPS02 | Esempio SAP di S_SERVICE per un servizio OData: SRV_NAME con R3TR IWSV e R3TR IWSG, SRV_TYPE hash dell'oggetto TADIR | SKILL.md §5 |
| [Payment Advice Header](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/c9c143b3adc1478d8941b6519bbaa121.html) — SAP S/4HANA 2025 FPS02 | Una vista CDS standard chiede B_BUPA_GRP (gruppi di autorizzazione) e B_BUPA_RLT (ruoli BP) | SKILL.md §4 |
| [Authorization Objects and Roles Used by Mass Maintenance](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/8308e6d301d54584a33cd04a9861bc52/7cb288a71aad42fc88e9f970e7c0754f.html) — SAP S/4HANA 2023 | B_BUPA_RLT e B_BUPA_GRP accanto a F_KNA1_BED e agli oggetti del cliente | SKILL.md §4 |
| [Authorizations (SAP Credit Management)](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/5550be7056c34ee6ada730c35e41e967/66b12856358b9f21e10000000a44538d.html) — SAP S/4HANA 1709 | F_UKM_SGMT per segmento di credito e attività; B_BUPA_RLT con il ruolo UKM000 per i dati indipendenti dal segmento; S_APPL_LOG per i log FIN-FSCM-CR | SKILL.md §4 |
| [RAP – `authorization`](https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENBDL_AUTHORIZATION.html) — ABAP Keyword Documentation (cloud) | `authorization master` (global, instance, entrambi, none) e `authorization dependent by`; root sempre master; lettura governata dalla DCL; draft: Activate, Discard, Prepare non chiamano i metodi di autorizzazione; estensioni con autorizzazione per azione; BO interface e proiezione ereditano; `IN LOCAL MODE` salta l'autorizzazione; metodi con `AUTHORITY-CHECK OBJECT` | SKILL.md §6 |
| [ABAP – Release Contracts](https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENABAP_RELEASE_CONTRACTS.html) — ABAP Keyword Documentation (cloud) | Il contratto C1 (uso interno al sistema) rende un oggetto un'API rilasciata usabile nelle versioni ristrette del linguaggio | SKILL.md §6 |
| [Authorization Basics: Default Authorization Values](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/3461653ff5cc4cb1b13e578cadc412bb.html) — SAP BTP ABAP environment | Default per oggetto di autorizzazione e servizio, assegnati quando il servizio entra in una IAM app o in uno scenario di comunicazione; IAM app e restriction li possono sovrascrivere; il business catalog raggruppa IAM app | SKILL.md §6 |
| [Editing Authorization Default Values](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/06b6c15164404d328397bf1d36aa5298.html) — SAP BTP ABAP environment | I default nascono con il service binding; si aggiungono oggetti e si cambiano i valori | SKILL.md §6 |
| [Assign the SAP Fiori Application to the IAM App](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/04330b95ea524c9bb89a3d1777c616e6.html) — SAP BTP ABAP environment | App descriptor item del launchpad e servizio nella stessa IAM app, per autorizzazioni coerenti | SKILL.md §6 |

## Da verificare

Non trovati nelle fonti consultate, o protetti dal portale SAP for Me (che Nova non usa): si verificano sul sistema con
Nova ARC-1 o li verifica una persona.

| Cosa | Perché serve | Come si verifica |
|---|---|---|
| Quali oggetti del credit management classico (SD/FI-AR) sostituisce F_UKM_SGMT | §4: AUTHORITY-CHECK del credit management nel codice custom | L'elemento di semplificazione del credit management (CC_UPGRADE_SIMPL_ITEMS); una persona su SAP for Me |
| Effetti della lunghezza a 40 caratteri del numero materiale su campi di autorizzazione e valori nei ruoli | §4 | Nota dell'elemento di semplificazione del numero materiale; Nova ARC-1 sui campi degli oggetti di autorizzazione (SU21) |
| L'elemento di semplificazione che elenca gli oggetti di autorizzazione del Business Partner nella conversione | §4: oggi la fonte dice quali oggetti esistono, non quali sostituiscono | Nota SAP 2265093 (già in `nova-business-partner`); una persona su SAP for Me |
| Note SAP 1539556 e 440231 | §3: il dettaglio di SU25 | Una persona su SAP for Me |
| S_ICF per i servizi SICF custom | §5: quando un nodo SICF controlla l'autorizzazione | Dati di logon del nodo in SICF, letti sul sistema |
| Le tabelle dei dati SU24 e dei ruoli da leggere con SAPQuery (per esempio USOBX_C, USOBT_C, AGR_1251, AGR_TCODES) | §7: elenco dei ruoli e delle proposte in sola lettura | Nova ARC-1: SAPRead della tabella, e se la via dei dati delle tabelle ammette la lettura |
| Se Nova ARC-1 crea IAM app e business catalog | §6: oggetti di sviluppo sulla richiesta | Nova ARC-1 sul sistema di sviluppo; altrimenti li crea lo sviluppatore in ADT |
| Stato di rilascio (C1) di ogni oggetto di autorizzazione usato in ABAP Cloud | §6 | Nova ARC-1: stato di rilascio dell'oggetto; `released-abap-classes` |
