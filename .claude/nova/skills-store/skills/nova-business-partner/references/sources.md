# Fonti

Verificate il 22/11/2026 con il server MCP della documentazione SAP (SAP Help Portal).

| Fonte | Cosa dice | Usata in |
|---|---|---|
| [Business Partner (A2X), `API_BUSINESS_PARTNER`](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/44e06f22436c43e582db6ccd5250e29b/85043858ea0f9244e10000000a4450e5.html) — SAP S/4HANA 2025 FPS02 | Servizio OData per creare, leggere e cambiare Business Partner, cliente e fornitore con le loro parti; cliente e fornitore si leggono e si cambiano, non si creano; ruoli BUP003, BBP010, BBP005 esclusi; estensione con Custom Fields and Logic sui contesti di business elencati | patterns.md BP-01, BP-06, BP-08 |
| [Making Settings for the Postprocessing Office](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/0dd6552bb884415f93aaa24c788ae644/8a53674ab91f4f929d265d9b1de6f469-416.html) — SAP S/4HANA 2025 FPS02 | Componente AP-MD con transazione MDS_PPO2; processi CVI_01 (cliente → BP), CVI_02 (fornitore → BP), CVI_03 (BP → cliente), CVI_04 (BP → fornitore); oggetti BUS1006, KNA1, LFA1; senza PPO un errore di sincronizzazione può dare un dump | SKILL.md §4 |
| [Master Data in FI Outgoing Invoices and SD Billing Documents](https://help.sap.com/docs/SAP_ERP/00036c20095c4adc8d3e3c605b1dfab7/097c3c55e5efa849e10000000a4450e5.html) — SAP ERP 6.0 EHP8 | Dopo il passaggio al Business Partner si usa la transazione BP; le transazioni XK01, XK02, XD01, XD02, FK01, FK02, FD01, FD02, MK01, MK02, VD01, VD02 non vanno usate (lo dice per la SAF-T portoghese; la regola generale è quella della CVI) | SKILL.md §3, touchpoints.json |

## Da verificare

Non trovate nelle fonti consultate, o protette dal portale SAP for Me (che Nova non usa): si verificano sul sistema con
Nova ARC-1 o le verifica una persona con le credenziali del portale.

| Cosa | Perché serve | Come si verifica |
|---|---|---|
| Nota SAP 2265093 (Business Partner Approach, elemento di semplificazione) | Il quadro della CVI nella conversione: già citata nel passo CC_BUSINESS_PARTNER | Una persona su SAP for Me; il testo dell'elemento di semplificazione nel Simplification Item Catalog |
| La classe di manutenzione del Business Partner con i dati CVI (adeguamento) | BP-01, BP-02 | Nova ARC-1: ricerca della classe e dei suoi esempi d'uso nel sistema |
| La BO interface RAP rilasciata del Business Partner (Clean Core) | BP-01, BP-02 | Nova ARC-1: stato di rilascio (C1) e successori; `released-abap-classes` |
| Le viste CDS rilasciate di cliente, fornitore e Business Partner | BP-05, BP-09 | Nova ARC-1: stato di rilascio delle viste |
| L'elenco dei moduli funzione e delle BAPI di cliente e fornitore ancora supportati | BP-04 | Nova ARC-1 sul sistema e la nota dell'elemento di semplificazione |
