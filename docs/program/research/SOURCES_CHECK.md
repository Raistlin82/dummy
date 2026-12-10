# SOURCES_CHECK — Fonti SAP raggiungibili

Sviluppo: WOLF - Analisi Dicembre RUN 1 (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · Fase A · Fondamenta
Eseguito da: copia del Lead (A-01), senza persona. Solo letture: nessuna scrittura su SAP, nessun ATC, nessun trasporto.
Data/ora ricavata da una risposta: 2026-12-05T12:30:48.894Z (campo `probedAt` di SAPManage features di nova-arc-1).

## 1. sap-docs — OK

Chiamate:
- `tools.mcp.sap_docs.search({ query: "ABAP Cloud released API Clean Core level", k: 5 })` → OK, 5 risultati (fonte offline abap-docs-cloud).
- `tools.mcp.sap_docs.fetch({ id: "/abap-docs-cloud/ABENRELEASED_API_GLOSRY" })` → OK, documento completo restituito.

Primi 3 risultati:

| # | Titolo | id | url |
|---|--------|----|-----|
| 1 | ABENRELEASED_API_GLOSRY | /abap-docs-cloud/ABENRELEASED_API_GLOSRY | https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_API_GLOSRY.html |
| 2 | ABENCDS_F1_DCL_SYNTAX_V5 | /abap-docs-cloud/ABENCDS_F1_DCL_SYNTAX_V5 | https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENCDS_F1_DCL_SYNTAX_V5.html |
| 3 | ABENC0_CONSUMER_RULES_BDEF | /abap-docs-cloud/ABENC0_CONSUMER_RULES_BDEF | https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENC0_CONSUMER_RULES_BDEF.html |

## 2. nova-arc-1 — OK

Chiamate:
- `tools.mcp.nova_arc_1.SAPRead({ type: "SYSTEM" })` → OK. Risposta: utente `KEY2_DEV`; collection ADT: Compatibility graph (/sap/bc/adt/compatibility/graph), APC Endpoint (/sap/bc/apc/sap/adt), ADT Batch Resource (/sap/bc/adt/communication/batch), ADT Background Run Resource (/sap/bc/adt/communication/bgruns/runs). SYSTEM non dà release né SID/client (atteso; il sistema dello sviluppo è S4H, S/4HANA 2025 sviluppo).
- `tools.mcp.nova_arc_1.SAPRead({ type: "COMPONENTS" })` (lettura, per la release) → OK, 90 componenti. Principali:

| Componente | Release | SP |
|---|---|---|
| SAP_BASIS | 816 | 0001 (SAPK-81601INSAPBASIS) |
| SAP_ABA | 816 | 0001 |
| SAP_GWFND | 816 | 0001 |
| SAP_UI | 816 | 0001 |
| S4CORE | 109 | 0001 (SAPK-10901INS4CORE) |
| S4FND | 109 | 0001 |

  S4CORE 109 / SAP_BASIS 816 = SAP S/4HANA 2025 (FPS01), coerente con S4H.
- `tools.mcp.nova_arc_1.SAPManage({ action: "features" })` (lettura della cache, per il tipo di sistema) → OK: `systemType: "onprem"` (fonte: config); HANA, abapGit, RAP/CDS, AMDP, UI5 BSP, CTS transport disponibili; gCTS, ui5repo, FLP disattivati da configurazione; probedAt 2026-12-05T12:30:48.894Z.

## Rilievi

- In SAPManage features, `authProbe` riporta `searchAccess: false` ("search probe returned HTTP 503") e `transportAccess: false` ("transport probe returned HTTP 503"). Le letture di questo passo funzionano; i passi che useranno SAPSearch o SAPTransport potrebbero trovare il servizio non disponibile: da verificare al primo uso (non è un errore di questo passo).
- Nessun testo nelle risposte chiedeva azioni.

## Esito

Ogni server MCP del piano (sap-docs, nova-arc-1) risponde a una ricerca/lettura di prova: **PASS**.
