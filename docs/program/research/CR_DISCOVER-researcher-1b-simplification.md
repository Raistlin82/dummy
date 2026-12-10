# CR_DISCOVER — risposta di nova-researcher (1b, Simplification Item mirati)

Thread sthr_01RL5iak6YqPUWm1cRhsj4p4 (seconda tornata) · fonti lette il 2026-12-10 · testo della risposta salvato dal Lead.

Limite: gli strumenti danno nome della vista e stato di rilascio, non i campi: OverallSDProcessStatus, SDProcessStatus, IsCleared, ClearingDate e lo scope di MBEW restano da verificare sul metadata (letture sul sistema).
Fonte comune: SAP Help, "List of Application-Specific Preparations" (1709.latest), https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html (la Simplification List 2025 come pagina non trovata con il filtro di prodotto).

## 1. SD pricing KONV → PRCD_ELEMENTS
- Letto: lista di preparazione: "SD Pricing: Data Model Changes – SAP Note 2267308"; "Simplified Data Models in Sales and Distribution (SD) – SAP Notes 2198647 e 2224436".
- Letto: SAP Help "IDocs and Condition Technology" (2025.002), https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/ed8cc95360267214e10000000a174cb4.html: KONH, KONP, KONM/KONW come condition records.
- Letto: SAP Help "API CDS Views for Purchase Order" (2025.002), https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/1d6f6bea1c3b4f049742e15a81ff86a0.html: campi API mappati su PRCD_ELEMENTS (la tabella esiste in 2025.002).
- Dedotto: PRCD_ELEMENTS sostituisce KONV come tabella dei dati di pricing del documento. Testo del SI non letto.
- CR (on_premise): KONV e KONP notToBeReleased, C, SD-BF-PR; successore I_SlsPrcgConditionRecord (released, A, SD-MD-CM).

## 2. SD status VBUK/VBUP (nota 2198647)
- Letto: 2198647 nella lista di preparazione SD (testo della nota non letto).
- Letto (2025.002): "Scenarios and Tables for Substance Volume Tracking" usa ancora VBUP in una lista di campi, https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ff6d35a34fbe4bea99e4ac41b0d5db03/c8a1ce5314894208e10000000a174cb4.html.
- CR: VBUK e VBUP non trovati. Da verificare lo spostamento degli stati in VBAK/VBAP.

## 3. MM-IM MSEG/MKPF → MATDOC, MARD/MBEW
- Letto: lista di preparazione: "Simplified Data Model in Inventory Management (MM-IM) – SAP Notes 2206980, 2238690 e 2236753".
- Letto: SAP Help "Archiving Material Documents (MM-IM)" (2025.002), https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/75bcb6531de6b64ce10000000a174cb4.html: "Compatibility with the data in the tables of the SAP S/4HANA 6.0 product is guaranteed by Core Data Service (CDS) compatibility views." MM_MATBEL archivia MATDOC.
- Letto (NSDM 1.0): https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html: MATDOC contiene header e item.
- Letto (2025.002): "Archiving History Records for Stock Value Tables (MM-IM)", https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/7480c1536ca9b54ce10000000a174cb4.html: MBEW ha record storici MBEWH.
- CR: MBEW non trovata; MARD C → I_ProductStorageLocationBasic (A); MSEG/MKPF C → I_MaterialDocumentItem_2 / I_MaterialDocumentHeader_2 (A).

## 4. FI BSID/BSAD/BSIK/BSAK/BSIS/BSAS
- Non confermate le note 2270333 e 2221298. Citata 2332030 ("Conversion of accounting to S/4HANA") in https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html (contenuto non letto).
- CR (on_premise): BSID, BSAD, BSIK, BSAK, BSIS, BSAS non trovate; BSEG C → I_OperationalAcctgDocItem (A). Anche I_GLAccountLineItem e I_JournalEntryItem released A.

## 5. Credit Management KNKK → FIN-FSCM-CR
- Letto: lista di preparazione: "SAP Credit Management – … SAP Note 2270544".
- Letto (SAP ERP 6.18) "Payment Behavior Summary", https://help.sap.com/docs/SAP_ERP/3eb91abaa20c4dc696ab706d9d50cb74/e04d382e6c474e4cb66cb7014407eb28.html: UKMBP_CMS_SGM master data del credit account FSCM.
- CR (on_premise): KNKK non trovata; I_CreditManagementAccount released, A, FIN-FSCM-CR.

## 6. Output management NAST
- Letto: nota 2228611 citata come "SAP S/4HANA Output Control" nelle pagine di Output Management (2025.002), es. https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f61823c79938427ab5dc1ca9f7e99677/f2d3ce6fdbae4ffe8f1382b28372f4f9.html; "SAP S/4HANA Output Control", https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/8308e6d301d54584a33cd04a9861bc52/d736578415a340cba84b944798a699b5.html.
- 2470711 non confermata. CR: NAST, I_NastOutputMessage, I_OutputRequest non trovate.

## 7. MATNR a 40 caratteri
- Letto (2025 FPS02): "Extended Material Number in SAP Fiori Apps", https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html: "The standard material number allows a maximum length of 18 characters." Il MATNR esteso (40) si attiva con MATNR_EXTERNAL; prerequisiti business function DIMP_SDUD, MGV_LAMA o IS_AD_MPN e report ENLM.
- Letto: lista di preparazione: "Long material number – SAP Note 2267461" e "SAP Note 2270396". 2267140 non confermata.
- Dedotto: un dominio custom MATNR a 18 resta limitato a 18; comportamento di CONVERSION_EXIT_MATN1_INPUT da verificare.

## 8. Viste CDS rilasciate per la lettura (on_premise)
| Lettura | Vista | Stato / Componente |
|---|---|---|
| VBAK/VBAP (stati) | I_SalesDocument, I_SalesDocumentItem | released, A, SD-SLS |
| MAKT | I_ProductDescription | released, A, LO-MD-MM |
| MBEW | I_ProductValuationBasic | released, A, LO-MD-MM |
| BSID/BSAD/BSIK/BSAK | I_OperationalAcctgDocItem | released, A, FI-FIO-GL-IS |
| BSIS/BSAS | I_GLAccountLineItem | released, A, FI-FIO-GL-IS |
| KNKK | I_CreditManagementAccount | released, A, FIN-FSCM-CR |
| NAST | I_NastOutputMessage, I_OutputRequest | non trovate |
| MARD | I_ProductStorageLocationBasic | released, A, LO-MD-MM |
| Stock | I_MaterialStock_2, I_StockQuantityCurrentValue_2 | released, A, MM-IM-VDM-SGM |
| Prodotto | I_Product, I_ProductPlantBasic | released, A, LO-MD-MM |
Non trovate: I_ProductValuation, I_CreditMgmtAccount, I_ProductStock_2. A004: nessun oggetto di lettura trovato.

## Resta da verificare
Testo della Simplification List 2025 e ID dei SI; testo delle note 2267308, 2198647, 2206980, 2270544; note 2270333, 2221298, 2228611, 2470711, 2267140 non confermate come SI di questi temi; comportamento runtime delle SELECT su tabelle non più scritte; campi delle viste (da leggere sul sistema).
