# CR_DISCOVER — risposta di nova-researcher (1/3, Simplification Item e tabelle SAP)

Thread sthr_01RL5iak6YqPUWm1cRhsj4p4 · fonti lette il 2026-12-10 · testo integrale della risposta, salvato dal Lead.

**Riepilogo.** Letto il Cloudification Repository per le tabelle del perimetro (on_premise e private_cloud danno gli stessi esiti sulle tabelle trovate). I successori rilasciati esistono per quasi tutte le tabelle. I Simplification Item con ID e titolo, e il comportamento di una SELECT in S/4HANA 2025, non verificati.
**Nota di metodo.** Una tabella "non trovata" nel dataset di release non significa che non esista: solo che non c'è un record di release.

## 1. Simplification Item e comportamento in S/4HANA 2025
Verificato (poco):
- MATDOC / NSDM: SAP Help "New Simplified Data Model (NSDM) for Inventory Management Tables", https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html (versione 1.0, letta 2026-12-10): in S/4HANA MATDOC contiene testata e posizioni dei documenti materiale; cita la SAP Note 2206980 ("Material Inventory Management: change of data model in S/4HANA"). Supporta MKPF/MSEG→MATDOC; numero del SI non letto.
- MATNR a 40 caratteri: SAP Help "Extended Material Number in SAP Fiori Apps", https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002, letta 2026-12-10): lunghezza estesa fino a 40 attivabile nel backend; MATNR standard a 18.
- KNKK / Credit Management: documentazione SAP ERP 6.18 ("Payment Behavior Summary", https://help.sap.com/docs/SAP_ERP/3eb91abaa20c4dc696ab706d9d50cb74/e04d382e6c474e4cb66cb7014407eb28.html): UKMBP_CMS_SGM è struttura del Credit Management FSCM. Collegamento KNKK→FIN-FSCM come SI non trovato.
- Output: "S/4HANA Output Control" (help.sap.com 2023.latest, https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/8308e6d301d54584a33cd04a9861bc52/d736578415a340cba84b944798a699b5.html): output management che sostituisce NAST. Testo del SI su NAST non letto.
- Stati VBUK/VBUP: nessuna fonte letta conferma lo spostamento in VBAK/VBAP; le pagine BW-BCT (https://help.sap.com/docs/SUPPORT_CONTENT/bwdabc/3361382514.html) elencano ancora VBUK/VBUP come sorgenti. Da verificare.
Da verificare (non letto): ID e titolo dei SI per KONV, VBUK/VBUP, MSEG/MKPF, BSID/BSAD/BSIK/BSAK/BSIS, MARD/MBEW, NAST, KNKK e la SAP Note 2270333; comportamento di una SELECT su queste tabelle in 2025; viste di compatibilità BSID/BSAD/BSIK/BSAK/BSIS su ACDOCA.

## 2. Successori rilasciati (Cloudification Repository, letto 2026-12-10)
Ogni tabella: state notToBeReleased, cleanCoreLevel C ("Internal / Stable"); ogni successore: released, A.

| Tabella | Stato CR | Successore rilasciato (A) | App. component |
|---|---|---|---|
| VBAK | notToBeReleased, C | I_SalesDocument | SD-SLS |
| VBAP | notToBeReleased, C | I_SalesDocumentItem | SD-SLS |
| VBRK | notToBeReleased, C | I_BillingDocumentBasic | SD-BIL |
| VBFA | notToBeReleased, C | I_SDDocumentMultiLevelProcFlow | SD-SLS |
| KONV | notToBeReleased, C | I_SlsPrcgConditionRecord | SD-MD-CM |
| KONP | notToBeReleased, C | I_SlsPrcgConditionRecord | SD-MD-CM |
| KNA1 | notToBeReleased, C | I_Customer | LO-MD-BP |
| MARA | notToBeReleased, C | I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 | LO-MD-MM |
| MARD | notToBeReleased, C | I_ProductStorageLocationBasic | LO-MD-MM |
| MSEG | notToBeReleased, C | I_MaterialDocumentItem_2 | MM-IM-VDM-SGM |
| MKPF | notToBeReleased, C | I_MaterialDocumentHeader_2 | MM-IM-VDM-SGM |
| EKKO | notToBeReleased, C | I_PurchaseOrderAPI01 | MM-PUR-PO |
| BKPF | notToBeReleased, C | I_JournalEntry | FI-FIO-GL-IS |
| BSEG | notToBeReleased, C | I_OperationalAcctgDocItem | FI-FIO-GL-IS |
| SKB1 | notToBeReleased, C | I_GLAccountInCompanyCode | FI-GL-GL-N |
| SKAT | notToBeReleased, C | I_GLAccountText | FI-GL-GL-N |
| TADIR | notToBeReleased, C | I_CustABAPObjDirectoryEntry | BC-CTS-ORG |

Note: per VBRK il successore è I_BillingDocumentBasic; per MARD I_ProductStorageLocationBasic (I_MaterialStock/I_StockQuantityCurrentValue non sono nel dato del CR); per MSEG/MKPF le viste _2. KONV ha come successore nel CR I_SlsPrcgConditionRecord (record di condizione, da verificare rispetto agli elementi di prezzo del documento).
Non trovate nel dataset di release (record assente): VBUK, VBUP, A004, NAST, KNKK, MBEW, MAKT, BSID, BSAD, BSIK, BSAK, BSIS, TFDIR, DD02L. Successore da verificare per queste.

## 3. TADIR, TFDIR, DD02L
- TADIR: successore CR I_CustABAPObjDirectoryEntry (released A, BC-CTS-ORG).
- XCO (private_cloud): XCO_CP_ABAP_REPOSITORY released A (SAP_BASIS, BC-SRV-APS-EXT-XCO); anche XCO_CP, XCO_CP_ABAP, XCO_CP_ABAP_DICTIONARY, XCO_CP_ABAP_OBJECTS, XCO_CP_ABAP_SQL (tutte A).
- DD02L: alternativa XCO_CP_ABAP_DICTIONARY (A); nessun I_* confermato.
- TFDIR: nessun record nel CR; candidata XCO_CP_ABAP_OBJECTS (A), copertura da verificare.
- ABAP Cloud released API: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html (solo estratto).

## Non verificato
ID dei Simplification Item e loro note; comportamento runtime di SELECT su tabelle non più scritte in 2025; testo delle note 2206980, 2270333.
