# Fonti

Lette il 2026-10-31 sul SAP Help Portal, ABAP Platform **2023** (versione `202310.000`), e per confronto la versione
cloud (SAP BTP ABAP environment). Per un'altra release apri la stessa pagina con il selettore di versione: il `loio`
non cambia.

| Argomento | Pagina SAP (loio) | Cosa se ne prende |
|---|---|---|
| Wizard del BC maintenance object | [Generating a Business Configuration Maintenance Object with the Generate ABAP Repository Objects Wizard](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/047e01c3bcdd4303a60b61364bd5b31d.html?version=202310.000) (047e01c3…) | requisiti della tabella, campi `ABP_LASTCHANGE_TSTMPL` (ETag via `I_CstmBizConfignLastChgd` se manca) e `ABP_LOCINST_LASTCHANGE_TSTMPL` (facoltativo, senza niente concorrenza), opzioni, proprietà del BO generato (`S_TABU_NAM`, draft, singleton, API di trasporto) |
| Stessa pagina, versione cloud | [SAP BTP ABAP environment](https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/047e01c3bcdd4303a60b61364bd5b31d.html) | in più: tabelle aggiuntive con chiave esterna `#KEY`, manutenzione `RESTRICTED`, *Transport Object* obbligatorio |
| Percorso complessivo | [Creating Business Configuration Apps with RAP and Custom Business Configurations App](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/fa420dd6272b41858a7b31f8dc5090f8.html?version=202310.000) (fa420dd6…) | BO, servizio V4, oggetto SMBC, app CUBCO |
| Oggetto SMBC | [Business Configuration Maintenance Object](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/61159c4dc45b45619b46b4620615c357.html?version=202310.000) (61159c4d…) | binding V4 UI con root con draft, albero alto 2 (o 3 con singleton e *skip root entity list report*), solo tabelle client-dependent, autorizzazioni (pubblicazione, SU24, PFCG) |
| API dell'oggetto SMBC | [Business Configuration Maintenance Object Cloud Platform API](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/508d406ac92043dba95f694144803c26.html?version=202310.000) (508d406a…) | `mbc_cp_api=>business_configuration_api`, `create` e parametri, richiesta workbench, voce SMBC, `cx_mbc_api_exception` |
| Trasporto dei valori | [Transport Handling](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/4d6e84a201cd4b5092ec038073b58344.html?version=202310.000) (4d6e84a2…) | `mbc_cp_api=>rap_tdat_cts`, `validate_changes` nelle validation, `record_changes` in `save_modified`, `D_SelectCustomizingTransptReqP`, attributo `SAP_CUS_TRANSPORT_CATEGORY` |
| App CUBCO | [Custom Business Configurations App](https://help.sap.com/docs/ABAP_PLATFORM_NEW/b5670aaaa2364a29935f40b16499972d/76384d8e68e646d6ae5ce8977412cbb4.html?version=202310.000) (76384d8e…) | F4579 e F6263, catalogo `SAP_BASIS_TCR_T`, attività IMG `MBC_LIST`, nodo ICF e servizio dalla Fiori apps library; componente BC-CUS-TOL-MBC |
| App che non salva | SAP KBA [3668213](https://userapps.support.sap.com/sap/support/knowledge/en/3668213) | con il client SCC4 produttivo F4579 non salva |
| Avvio di un servizio V4 | [Security Enhancements for OData V4](https://help.sap.com/docs/ABAP_PLATFORM_NEW/68bf513362174d54b58cddec28794093/c6dd838722ce4b8d9cc4a0741d93d864.html?version=202310.000) (c6dd8387…) | `S_START` su R3TR / G4BA / service group, non `S_SERVICE`; default in SU22 |

Fonti secondarie, da non usare contro le pagine sopra:

- SAP Community, *How to create a RAP BO to change the content of a customizing table* (blog SAP, 2024), citato dalla pagina *Transport Handling*;
- tutorial SAP Developers, gruppo *ABAP environment factory* (`developers.sap.com/group.abap-env-factory.html`).

Voce D4 del 2026-10-31 (sfidante exa e una fonte del 2024 in disaccordo sull'obbligo di `ABP_LASTCHANGE_TSTMPL`): chiusa
con la pagina 2023, che dice cosa succede senza il campo; la regola è nel paragrafo 1 di `SKILL.md`.
