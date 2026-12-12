# Riepilogo ATC (variante Z_CLEAN_CORE) — S4H

Letto il 2026-12-12 con SAPDiagnose action=atc, variant=Z_CLEAN_CORE (variantSource=requested, la variante è presente nell'elenco varianti del sistema), resultFormat=structured, un'esecuzione per oggetto. Output originale: docs/program/research/atc-<PACKAGE>.json (per package, una voce per oggetto). Tutte le esecuzioni: complete=true, objectSetIsComplete=true, truncated=false.

Priorità ATC: 1 = errore (→ D), 2 = warning (→ C), 3 = info (→ B), nessun finding Clean Core = A (regola del passo). Si contano solo i finding Clean Core (Usage of APIs, API Release, Critical Statements, Allowed Enhancement Technologies, modifiche, oggetti deprecati). I finding di altri check (SLIN, SELECT *, ORDER BY, performance) sono elencati a parte e NON entrano nel livello.

## Livello di partenza per oggetto (dal solo ATC)

| Oggetto | Package | Livello ATC | Finding Clean Core | Altri finding | Note |
|---|---|---|---|---|---|
| DOMA ZNOVA_DOC_KEY | ZNOVA | A | 0 | 0 |  |
| DOMA ZNOVA_MATNR18 | ZNOVA | A | 0 | 0 |  |
| DOMA ZNOVA_RUN_STATUS | ZNOVA | A | 0 | 0 |  |
| DTEL ZNOVA_DOC_KEY | ZNOVA | A | 0 | 0 |  |
| DTEL ZNOVA_MATNR18 | ZNOVA | A | 0 | 0 |  |
| DTEL ZNOVA_RUN_ID | ZNOVA | A | 0 | 0 |  |
| DTEL ZNOVA_RUN_STATUS | ZNOVA | A | 0 | 0 |  |
| TABL ZNOVA_S_MATKEY | ZNOVA | A | 0 | 0 |  |
| TABL ZNOVA_PRCACHE | ZNOVA | A | 0 | 0 |  |
| TABL ZNOVA_RUNLOG | ZNOVA | A | 0 | 0 |  |
| CLAS ZCL_NOVA_LOGGER | ZNOVA | A | 0 | 1 |  |
| INTF ZIF_NOVA_LOGGER | ZNOVA | A | 0 | 1 |  |
| FUGR ZNOVA_FI_POSTING | ZNOVA_FI | B | 2 | 1 |  |
| CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE | ZNOVA_FI | C | 1 | 1 |  |
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | ZNOVA_FI | C | 2 | 3 |  |
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | ZNOVA_FI | C | 2 | 1 |  |
| CLAS ZCL_NOVA_FI_JOURNAL_READER | ZNOVA_FI | A | 0 | 1 |  |
| INTF ZIF_NOVA_FI_ITEMS | ZNOVA_FI | A | 0 | 1 |  |
| PROG ZNOVA_FI_DOC_REPORT | ZNOVA_FI | C | 2 | 10 |  |
| PROG ZNOVA_FI_DUNNING_NOTES | ZNOVA_FI | D | 2 | 4 |  |
| PROG ZNOVA_FI_OPEN_ITEMS | ZNOVA_FI | C | 1 | 11 |  |
| PROG ZNOVA_FI_PAYMENT_LIST | ZNOVA_FI | C | 3 | 1 |  |
| PROG ZNOVA_FI_VENDOR_AGING | ZNOVA_FI | C | 2 | 7 |  |
| PROG ZNOVA_FI_YEAR_END_CLOSE | ZNOVA_FI | C | 1 | 2 |  |
| FUGR ZNOVA_MM_UTIL | ZNOVA_MM | C | 3 | 2 |  |
| CLAS ZCL_NOVA_MM_MATERIAL | ZNOVA_MM | C | 1 | 1 |  |
| CLAS ZCL_NOVA_MM_PURCHASING | ZNOVA_MM | C | 1 | 2 |  |
| CLAS ZCL_NOVA_MM_STOCK | ZNOVA_MM | C | 1 | 1 |  |
| CLAS ZCL_NOVA_MM_VALUATION | ZNOVA_MM | C | 1 | 2 |  |
| INTF ZIF_NOVA_MM_STOCK | ZNOVA_MM | A | 0 | 1 |  |
| PROG ZNOVA_MM_GOODS_MVT_LIST | ZNOVA_MM | C | 2 | 10 |  |
| PROG ZNOVA_MM_INVENTORY_LIST | ZNOVA_MM | C | 1 | 5 |  |
| PROG ZNOVA_MM_MASS_CHANGE | ZNOVA_MM | B | 1 | 2 |  |
| PROG ZNOVA_MM_MATERIAL_LABELS | ZNOVA_MM | C | 2 | 4 |  |
| PROG ZNOVA_MM_MVT_TEXT_FIX | ZNOVA_MM | D | 2 | 5 |  |
| PROG ZNOVA_MM_PO_UPLOAD | ZNOVA_MM | B | 2 | 2 |  |
| TABL ZNOVA_OBEDILOG | ZNOVA_OBSOLETE | A | 0 | 0 |  |
| FUGR ZNOVA_OB_EDI | ZNOVA_OBSOLETE | C | 3 | 3 |  |
| FUGR ZNOVA_OB_UNUSED_RFC | ZNOVA_OBSOLETE | C | 1 | 2 |  |
| CLAS ZCL_NOVA_OB_EDI_MAPPER | ZNOVA_OBSOLETE | A | 0 | 2 |  |
| CLAS ZCL_NOVA_OB_OLD_PRICING | ZNOVA_OBSOLETE | C | 1 | 1 |  |
| INTF ZIF_NOVA_OB_EDI_FORMAT | ZNOVA_OBSOLETE | A | 0 | 1 |  |
| PROG ZNOVA_OB_EDI_EXPORT | ZNOVA_OBSOLETE | C | 1 | 5 |  |
| PROG ZNOVA_OB_KONV_FIX_2014 | ZNOVA_OBSOLETE | D | 1 | 2 |  |
| PROG ZNOVA_OB_MATNR_CONVERT | ZNOVA_OBSOLETE | C | 1 | 5 |  |
| PROG ZNOVA_OB_MIGRATION_1999 | ZNOVA_OBSOLETE | C | 2 | 1 |  |
| PROG ZNOVA_OB_STATUS_REPAIR | ZNOVA_OBSOLETE | C | 2 | 4 |  |
| PROG ZNOVA_OB_TEST_JSB | ZNOVA_OBSOLETE | A | 0 | 2 |  |
| CLAS ZCL_NOVA_USAGE_DRIVER | ZNOVA_TOOLS | D | 2 | 4 | Syntax error attivo (riga 221): i check API non hanno potuto analizzare l'oggetto. Livello D da priorità 1 MA l'evidenza Clean Core è incompleta: candidato a Unknown (decide chi classifica). |
| PROG ZNOVA_PILOT_PREFLIGHT | ZNOVA_TOOLS | C | 4 | 5 |  |
| PROG ZNOVA_USAGE_DRIVER | ZNOVA_TOOLS | A | 0 | 1 |  |
| PROG ZNOVA_USAGE_JOB | ZNOVA_TOOLS | B | 3 | 5 |  |
| TABL ZNOVA_S_COND | ZNOVA_SD | A | 0 | 0 |  |
| FUGR ZNOVA_SD_EXIT | ZNOVA_SD | C | 1 | 4 |  |
| FUGR ZNOVA_SD_RFC | ZNOVA_SD | C | 2 | 2 |  |
| CLAS ZCL_NOVA_SD_CUSTOMER | ZNOVA_SD | C | 2 | 1 |  |
| CLAS ZCL_NOVA_SD_DOC_FLOW | ZNOVA_SD | C | 1 | 1 |  |
| CLAS ZCL_NOVA_SD_ORDER_API | ZNOVA_SD | B | 2 | 1 |  |
| CLAS ZCL_NOVA_SD_ORDER_DAO | ZNOVA_SD | C | 2 | 1 |  |
| CLAS ZCL_NOVA_SD_ORDER_READER | ZNOVA_SD | A | 0 | 1 |  |
| CLAS ZCL_NOVA_SD_PRICING | ZNOVA_SD | C | 2 | 1 |  |
| CLAS ZCL_NOVA_SD_TOP_CUSTOMERS | ZNOVA_SD | C | 2 | 1 |  |
| INTF ZIF_NOVA_SD_PRICING | ZNOVA_SD | A | 0 | 1 |  |
| PROG ZNOVA_SD_BILLING_RUN | ZNOVA_SD | D | 2 | 5 |  |
| PROG ZNOVA_SD_CREDIT_CHECK | ZNOVA_SD | C | 1 | 8 |  |
| PROG ZNOVA_SD_DELIVERY_DUE | ZNOVA_SD | C | 2 | 5 |  |
| PROG ZNOVA_SD_ORDER_ENTRY | ZNOVA_SD | C | 1 | 1 |  |
| PROG ZNOVA_SD_ORDER_MONITOR | ZNOVA_SD | C | 4 | 4 |  |
| PROG ZNOVA_SD_ORDER_STATUS | ZNOVA_SD | C | 3 | 7 |  |
| PROG ZNOVA_SD_ORDER_UPLOAD | ZNOVA_SD | B | 2 | 3 |  |
| PROG ZNOVA_SD_OUTPUT_MONITOR | ZNOVA_SD | C | 1 | 6 |  |
| PROG ZNOVA_SD_PRICE_LIST | ZNOVA_SD | C | 1 | 4 |  |
| PROG ZNOVA_SD_PRICING_REPORT | ZNOVA_SD | C | 2 | 5 |  |

Oggetti NON eseguibili con l'ATC (tipo non accettato da SAPDiagnose atc): TTYP ZNOVA_TT_MATKEY, TTYP ZNOVA_TT_ACCCR, TTYP ZNOVA_TT_ACCGL, CHKV Z_CLEAN_CORE; gli include ZNOVA_FI_DUNNING_NOTES_TOP, ZNOVA_MM_MASS_CHANGE_TOP, ZNOVA_SD_BILLING_RUN_F01 sono coperti dall'ATC del report che li include (i finding negli include compaiono sotto il report). Per questi livello = Unknown (nessun ATC eseguito) salvo decisione diversa del classificatore.

## Finding Clean Core (oggetto, check, messaggio, priorità, quick fix, riga e codice)

| Oggetto | Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice letto |
|---|---|---|---|---|---|---|---|
| FUGR ZNOVA_FI_POSTING (z_nova_fi_post_document) | Usage of APIs | Usage of classic API | 3 | B | no | 22 | `CALL FUNCTION 'BAPI_ACC_DOCUMENT_CHECK'` |
| FUGR ZNOVA_FI_POSTING (z_nova_fi_post_document) | Usage of APIs | Usage of classic API | 3 | B | no | 32 | `CALL FUNCTION 'BAPI_ACC_DOCUMENT_POST'` |
| CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 17 | `FROM knkk` |
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | Usage of APIs | Usage of internal API | 2 | C | no | 12 | `FROM bsid` |
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | Usage of APIs | Usage of internal API | 2 | C | no | 20 | `FROM bsad` |
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 27 | `SELECT SINGLE txt50 FROM skat` |
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE xopvw FROM skb1` |
| PROG ZNOVA_FI_DOC_REPORT (znova_fi_doc_report) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE * FROM bkpf INTO gs_bkpf` |
| PROG ZNOVA_FI_DOC_REPORT (znova_fi_doc_report) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 28 | `SELECT * FROM bseg INTO TABLE gt_bseg` |
| PROG ZNOVA_FI_DUNNING_NOTES (znova_fi_dunning_notes) | Usage of APIs | Usage of internal API | 2 | C | no | 20 | `SELECT bukrs belnr gjahr madat FROM bsid` |
| PROG ZNOVA_FI_DUNNING_NOTES (znova_fi_dunning_notes) | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 30 | `UPDATE bkpf SET xblnr = gv_xblnr` |
| PROG ZNOVA_FI_OPEN_ITEMS (znova_fi_open_items) | Usage of APIs | Usage of internal API | 2 | C | no | 15 | `FROM bsis` |
| PROG ZNOVA_FI_PAYMENT_LIST (znova_fi_payment_list) | Critical Statements | Use of Native SQL | 2 | C | no | 18 | `EXEC SQL.` |
| PROG ZNOVA_FI_PAYMENT_LIST (znova_fi_payment_list) | Critical Statements | Use of Native SQL | 2 | C | no | 28 | `EXEC SQL.` |
| PROG ZNOVA_FI_PAYMENT_LIST (znova_fi_payment_list) | Critical Statements | Use of Native SQL | 2 | C | no | 43 | `EXEC SQL.` |
| PROG ZNOVA_FI_VENDOR_AGING (znova_fi_vendor_aging) | Usage of APIs | Usage of internal API | 2 | C | no | 23 | `FROM bsik` |
| PROG ZNOVA_FI_VENDOR_AGING (znova_fi_vendor_aging) | Usage of APIs | Usage of internal API | 2 | C | no | 44 | `SELECT COUNT(*) FROM bsak` |
| PROG ZNOVA_FI_YEAR_END_CLOSE (znova_fi_year_end_close) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `FROM bkpf` |
| FUGR ZNOVA_MM_UTIL (z_nova_mm_matnr_input) | Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 15 | `CALL FUNCTION 'CONVERSION_EXIT_MATN1_INPUT'` |
| FUGR ZNOVA_MM_UTIL (z_nova_mm_matnr_input) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 27 | `SELECT SINGLE matnr FROM mara INTO lv_matnr` |
| FUGR ZNOVA_MM_UTIL (z_nova_mm_plant_stock) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 14 | `FROM mard` |
| CLAS ZCL_NOVA_MM_MATERIAL | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 36 | `SELECT SINGLE mtart FROM mara` |
| CLAS ZCL_NOVA_MM_PURCHASING | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 23 | `FROM ekko` |
| CLAS ZCL_NOVA_MM_STOCK | Critical Statements | Use of Native SQL | 2 | C | no | 14 | `EXEC SQL.` |
| CLAS ZCL_NOVA_MM_VALUATION | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 23 | `FROM mbew` |
| PROG ZNOVA_MM_GOODS_MVT_LIST (znova_mm_goods_mvt_list) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 19 | `FROM mkpf AS h` |
| PROG ZNOVA_MM_GOODS_MVT_LIST (znova_mm_goods_mvt_list) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 20 | `INNER JOIN mseg AS i ON i~mblnr = h~mblnr AND i~mjahr = h~mjahr` |
| PROG ZNOVA_MM_INVENTORY_LIST (znova_mm_inventory_list) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 20 | `SELECT matkl matnr FROM mara` |
| PROG ZNOVA_MM_MASS_CHANGE (znova_mm_mass_change) | Critical Statements | Call Transaction 'MM02' | 3 | B | no | 31 | `CALL TRANSACTION 'MM02' USING gt_bdcdata MODE 'N' UPDATE 'S'` |
| PROG ZNOVA_MM_MATERIAL_LABELS (znova_mm_material_labels) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 15 | `FROM mard AS d` |
| PROG ZNOVA_MM_MATERIAL_LABELS (znova_mm_material_labels) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `INNER JOIN makt AS t ON t~matnr = d~matnr AND t~spras = @sy-langu` |
| PROG ZNOVA_MM_MVT_TEXT_FIX (znova_mm_mvt_text_fix) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 16 | `SELECT COUNT(*) FROM mseg` |
| PROG ZNOVA_MM_MVT_TEXT_FIX (znova_mm_mvt_text_fix) | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 22 | `UPDATE mseg SET sgtxt = @p_sgtxt` |
| PROG ZNOVA_MM_PO_UPLOAD (znova_mm_po_upload) | Usage of APIs | Usage of classic API | 3 | B | no | 30 | `CALL FUNCTION 'GUI_UPLOAD'` |
| PROG ZNOVA_MM_PO_UPLOAD (znova_mm_po_upload) | Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 58 | `CALL FUNCTION 'BAPI_PO_CHANGE'` |
| FUGR ZNOVA_OB_EDI (z_nova_ob_edi_build) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `FROM a004 AS p` |
| FUGR ZNOVA_OB_EDI (z_nova_ob_edi_build) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 17 | `INNER JOIN konp AS k ON k~knumh = p~knumh` |
| FUGR ZNOVA_OB_EDI (z_nova_ob_edi_send) | Usage of APIs | Usage of classic API | 3 | B | no | 14 | `CALL FUNCTION 'GUI_DOWNLOAD'` |
| FUGR ZNOVA_OB_UNUSED_RFC (z_nova_ob_get_stock_old) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 15 | `SELECT SUM( labst ) FROM mard` |
| CLAS ZCL_NOVA_OB_OLD_PRICING | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 13 | `SELECT SUM( kwert ) FROM konv` |
| PROG ZNOVA_OB_EDI_EXPORT (znova_ob_edi_export) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 27 | `FROM konv` |
| PROG ZNOVA_OB_KONV_FIX_2014 (znova_ob_konv_fix_2014) | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 16 | `UPDATE konv SET kbetr = p_kbetr` |
| PROG ZNOVA_OB_MATNR_CONVERT (znova_ob_matnr_convert) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 16 | `SELECT matnr, bismt FROM mara` |
| PROG ZNOVA_OB_MIGRATION_1999 (znova_ob_migration_1999) | Critical Statements | Use of Native SQL | 2 | C | no | 20 | `EXEC SQL.` |
| PROG ZNOVA_OB_MIGRATION_1999 (znova_ob_migration_1999) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 29 | `SELECT SINGLE name1 FROM kna1 INTO gv_name1` |
| PROG ZNOVA_OB_STATUS_REPAIR (znova_ob_status_repair) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 14 | `FROM vbak AS k` |
| PROG ZNOVA_OB_STATUS_REPAIR (znova_ob_status_repair) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 15 | `INNER JOIN vbuk AS s ON s~vbeln = k~vbeln` |
| CLAS ZCL_NOVA_USAGE_DRIVER | API Release: Usage of APIs Assigned to API Catalogs | The active version of the object has syntax errors | 1 | D | no | 0 | `` |
| CLAS ZCL_NOVA_USAGE_DRIVER | Check usage of deprecated and decommissioned objects and view elements | The active version of the object has syntax errors | 1 | D | no | 0 | `` |
| PROG ZNOVA_PILOT_PREFLIGHT (znova_pilot_preflight) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 48 | `FROM dd02l` |
| PROG ZNOVA_PILOT_PREFLIGHT (znova_pilot_preflight) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 59 | `SELECT COUNT(*) FROM tfdir` |
| PROG ZNOVA_PILOT_PREFLIGHT (znova_pilot_preflight) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 68 | `SELECT COUNT(*) FROM tadir` |
| PROG ZNOVA_PILOT_PREFLIGHT (znova_pilot_preflight) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 86 | `FROM tadir` |
| PROG ZNOVA_USAGE_JOB (znova_usage_job) | Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 45 | `CALL FUNCTION 'JOB_OPEN'` |
| PROG ZNOVA_USAGE_JOB (znova_usage_job) | Critical Statements | Call Executable Program ZNOVA_USAGE_DRIVER | 3 | B | no | 57 | `SUBMIT znova_usage_driver` |
| PROG ZNOVA_USAGE_JOB (znova_usage_job) | Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 65 | `CALL FUNCTION 'JOB_CLOSE'` |
| FUGR ZNOVA_SD_EXIT (z_nova_sd_check_order) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `SELECT SINGLE aufsd FROM kna1 INTO lv_aufsd` |
| FUGR ZNOVA_SD_RFC (z_nova_sd_get_order_price) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `FROM vbak` |
| FUGR ZNOVA_SD_RFC (z_nova_sd_get_order_price) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 26 | `FROM konv` |
| CLAS ZCL_NOVA_SD_CUSTOMER | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | `FROM kna1` |
| CLAS ZCL_NOVA_SD_CUSTOMER | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 32 | `FROM kna1` |
| CLAS ZCL_NOVA_SD_DOC_FLOW | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 28 | `FROM vbfa` |
| CLAS ZCL_NOVA_SD_ORDER_API | Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 48 | `CALL FUNCTION 'READ_TEXT'` |
| CLAS ZCL_NOVA_SD_ORDER_API | Usage of APIs | Usage of classic API | 3 | B | no | 27 | `CALL FUNCTION 'BAPI_SALESORDER_CHANGE'` |
| CLAS ZCL_NOVA_SD_ORDER_DAO | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE * FROM vbak` |
| CLAS ZCL_NOVA_SD_ORDER_DAO | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | `SELECT * FROM vbap` |
| CLAS ZCL_NOVA_SD_PRICING | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 12 | `FROM vbak AS h` |
| CLAS ZCL_NOVA_SD_PRICING | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 13 | `INNER JOIN konv AS c ON c~knumv = h~knumv` |
| CLAS ZCL_NOVA_SD_TOP_CUSTOMERS | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 23 | `FROM vbak` |
| CLAS ZCL_NOVA_SD_TOP_CUSTOMERS | Critical Statements | Use of Database Hint: %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")' | 2 | C | no | 28 | `%_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")'.` |
| PROG ZNOVA_SD_BILLING_RUN (znova_sd_billing_run_f01) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 6 | `SELECT * FROM vbrk INTO TABLE gt_vbrk` |
| PROG ZNOVA_SD_BILLING_RUN (znova_sd_billing_run_f01) | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 22 | `UPDATE vbrk SET zuonr = lv_zuonr` |
| PROG ZNOVA_SD_CREDIT_CHECK (znova_sd_credit_check) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `FROM knkk` |
| PROG ZNOVA_SD_DELIVERY_DUE (znova_sd_delivery_due) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 14 | `FROM vbap` |
| PROG ZNOVA_SD_DELIVERY_DUE (znova_sd_delivery_due) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 26 | `FROM vbup` |
| PROG ZNOVA_SD_ORDER_ENTRY (znova_sd_order_entry) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 24 | `FROM vbak` |
| PROG ZNOVA_SD_ORDER_MONITOR (znova_sd_order_monitor) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 26 | `SELECT * FROM kna1 INTO TABLE gt_cust` |
| PROG ZNOVA_SD_ORDER_MONITOR (znova_sd_order_monitor) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 30 | `FROM vbak` |
| PROG ZNOVA_SD_ORDER_MONITOR (znova_sd_order_monitor) | Usage of APIs | Usage of classic API | 3 | B | no | 52 | `cl_salv_table=>factory( IMPORTING r_salv_table = DATA(lo_alv)` |
| PROG ZNOVA_SD_ORDER_MONITOR (znova_sd_order_monitor) | Usage of APIs | Usage of classic API | 3 | B | no | 56 | `CATCH cx_salv_msg.` |
| PROG ZNOVA_SD_ORDER_STATUS (znova_sd_order_status) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `FROM vbak` |
| PROG ZNOVA_SD_ORDER_STATUS (znova_sd_order_status) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 31 | `FROM vbuk` |
| PROG ZNOVA_SD_ORDER_STATUS (znova_sd_order_status) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 38 | `FROM vbup` |
| PROG ZNOVA_SD_ORDER_UPLOAD (znova_sd_order_upload) | Usage of APIs | Usage of classic API | 3 | B | no | 35 | `CALL FUNCTION 'GUI_UPLOAD'` |
| PROG ZNOVA_SD_ORDER_UPLOAD (znova_sd_order_upload) | Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 75 | `CALL FUNCTION 'BAPI_SALESORDER_CREATEFROMDAT2'` |
| PROG ZNOVA_SD_OUTPUT_MONITOR (znova_sd_output_monitor) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 19 | `FROM nast` |
| PROG ZNOVA_SD_PRICE_LIST (znova_sd_price_list) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 37 | `SELECT matnr FROM mara` |
| PROG ZNOVA_SD_PRICING_REPORT (znova_sd_pricing_report) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 32 | `FROM vbak` |
| PROG ZNOVA_SD_PRICING_REPORT (znova_sd_pricing_report) | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 41 | `FROM konv` |

## Finding di altri check (non Clean Core)

| Check | Prio | N | Oggetti (riga; QF = quick fix disponibile) |
|---|---|---|---|
| Prerequisites for the extended program check (SLIN) | 3 | 60 | CLAS ZCL_NOVA_LOGGER:1, INTF ZIF_NOVA_LOGGER:1, FUGR ZNOVA_FI_POSTING:1, CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE:1, CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS:1, CLAS ZCL_NOVA_FI_GL_ACCOUNTS:1, CLAS ZCL_NOVA_FI_JOURNAL_READER:1, INTF ZIF_NOVA_FI_ITEMS:1, PROG ZNOVA_FI_DOC_REPORT:1, PROG ZNOVA_FI_DUNNING_NOTES:1, PROG ZNOVA_FI_OPEN_ITEMS:1, PROG ZNOVA_FI_PAYMENT_LIST:1, PROG ZNOVA_FI_VENDOR_AGING:1, PROG ZNOVA_FI_YEAR_END_CLOSE:1, FUGR ZNOVA_MM_UTIL:1, CLAS ZCL_NOVA_MM_MATERIAL:1, CLAS ZCL_NOVA_MM_PURCHASING:1, CLAS ZCL_NOVA_MM_STOCK:1, CLAS ZCL_NOVA_MM_VALUATION:1, INTF ZIF_NOVA_MM_STOCK:1, PROG ZNOVA_MM_GOODS_MVT_LIST:1, PROG ZNOVA_MM_INVENTORY_LIST:1, PROG ZNOVA_MM_MASS_CHANGE:1, PROG ZNOVA_MM_MATERIAL_LABELS:1, PROG ZNOVA_MM_MVT_TEXT_FIX:1, PROG ZNOVA_MM_PO_UPLOAD:1, FUGR ZNOVA_OB_EDI:1, FUGR ZNOVA_OB_UNUSED_RFC:1, CLAS ZCL_NOVA_OB_EDI_MAPPER:1, CLAS ZCL_NOVA_OB_OLD_PRICING:1, INTF ZIF_NOVA_OB_EDI_FORMAT:1, PROG ZNOVA_OB_EDI_EXPORT:1, PROG ZNOVA_OB_KONV_FIX_2014:1, PROG ZNOVA_OB_MATNR_CONVERT:1, PROG ZNOVA_OB_MIGRATION_1999:1, PROG ZNOVA_OB_STATUS_REPAIR:1, PROG ZNOVA_OB_TEST_JSB:1, PROG ZNOVA_PILOT_PREFLIGHT:1, PROG ZNOVA_USAGE_DRIVER:1, PROG ZNOVA_USAGE_JOB:1 … |
| Extended Program Check (SLIN) | 3 | 50 | CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS:12, CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS:20, PROG ZNOVA_FI_DOC_REPORT:24, PROG ZNOVA_FI_DOC_REPORT:37, PROG ZNOVA_FI_DUNNING_NOTES:20, PROG ZNOVA_FI_OPEN_ITEMS:15, PROG ZNOVA_FI_OPEN_ITEMS:26, PROG ZNOVA_FI_OPEN_ITEMS:29, PROG ZNOVA_FI_VENDOR_AGING:23, PROG ZNOVA_FI_VENDOR_AGING:44, PROG ZNOVA_FI_VENDOR_AGING:47, PROG ZNOVA_FI_VENDOR_AGING:50, PROG ZNOVA_FI_YEAR_END_CLOSE:26, FUGR ZNOVA_MM_UTIL:14, CLAS ZCL_NOVA_MM_VALUATION:23, PROG ZNOVA_MM_GOODS_MVT_LIST:19, PROG ZNOVA_MM_GOODS_MVT_LIST:20, PROG ZNOVA_MM_MASS_CHANGE:17, PROG ZNOVA_MM_MATERIAL_LABELS:15, PROG ZNOVA_MM_MVT_TEXT_FIX:16, PROG ZNOVA_MM_MVT_TEXT_FIX:19, PROG ZNOVA_MM_MVT_TEXT_FIX:22, PROG ZNOVA_MM_MVT_TEXT_FIX:25, PROG ZNOVA_MM_PO_UPLOAD:25, FUGR ZNOVA_OB_UNUSED_RFC:15, CLAS ZCL_NOVA_OB_EDI_MAPPER:14, PROG ZNOVA_OB_EDI_EXPORT:11, PROG ZNOVA_OB_EDI_EXPORT:32, PROG ZNOVA_OB_KONV_FIX_2014:19, PROG ZNOVA_OB_STATUS_REPAIR:21, PROG ZNOVA_OB_TEST_JSB:11, PROG ZNOVA_PILOT_PREFLIGHT:82, PROG ZNOVA_USAGE_JOB:53, PROG ZNOVA_USAGE_JOB:74, PROG ZNOVA_USAGE_JOB:76, FUGR ZNOVA_SD_EXIT:28, PROG ZNOVA_SD_CREDIT_CHECK:22, PROG ZNOVA_SD_CREDIT_CHECK:23, PROG ZNOVA_SD_CREDIT_CHECK:25, PROG ZNOVA_SD_ORDER_MONITOR:57 … |
| Search problematic SELECT * statements | 2 | 4 | PROG ZNOVA_FI_DOC_REPORT:19, PROG ZNOVA_FI_DOC_REPORT:28, PROG ZNOVA_SD_BILLING_RUN:6, PROG ZNOVA_SD_ORDER_MONITOR:26 |
| Search problematic statements for result of SELECT/OPEN CURSOR without ORDER BY | 3 | 54 | PROG ZNOVA_FI_DOC_REPORT:36(QF), PROG ZNOVA_FI_DOC_REPORT:37(QF), PROG ZNOVA_FI_DUNNING_NOTES:35(QF), PROG ZNOVA_FI_OPEN_ITEMS:25(QF), PROG ZNOVA_FI_OPEN_ITEMS:26(QF), PROG ZNOVA_MM_GOODS_MVT_LIST:27(QF), PROG ZNOVA_MM_GOODS_MVT_LIST:28(QF), PROG ZNOVA_MM_INVENTORY_LIST:29(QF), PROG ZNOVA_MM_MATERIAL_LABELS:24(QF), PROG ZNOVA_MM_MATERIAL_LABELS:26(QF), FUGR ZNOVA_OB_EDI:15, PROG ZNOVA_OB_EDI_EXPORT:26(QF), PROG ZNOVA_OB_MATNR_CONVERT:16(QF), PROG ZNOVA_OB_MATNR_CONVERT:25(QF), PROG ZNOVA_OB_STATUS_REPAIR:21(QF), PROG ZNOVA_PILOT_PREFLIGHT:47(QF), FUGR ZNOVA_SD_RFC:25(QF), PROG ZNOVA_SD_BILLING_RUN:35(QF), PROG ZNOVA_SD_CREDIT_CHECK:25(QF), PROG ZNOVA_SD_DELIVERY_DUE:13(QF), PROG ZNOVA_SD_DELIVERY_DUE:37(QF), PROG ZNOVA_SD_ORDER_STATUS:50(QF), PROG ZNOVA_SD_OUTPUT_MONITOR:26(QF), PROG ZNOVA_SD_PRICE_LIST:21(QF), PROG ZNOVA_SD_PRICE_LIST:48(QF), PROG ZNOVA_SD_PRICING_REPORT:31(QF), PROG ZNOVA_SD_PRICING_REPORT:40(QF) |
| Tenuous use of FOR ALL ENTRIES | 3 | 1 | CLAS ZCL_NOVA_MM_PURCHASING:22 |
| Analysis of WHERE Condition for SELECT | 1 | 4 | PROG ZNOVA_MM_INVENTORY_LIST:20, PROG ZNOVA_OB_MATNR_CONVERT:16, PROG ZNOVA_SD_DELIVERY_DUE:13, PROG ZNOVA_SD_PRICE_LIST:37 |
| Search problematic statements for result of SELECT/OPEN CURSOR without ORDER BY | 1 | 2 | PROG ZNOVA_MM_INVENTORY_LIST:26, PROG ZNOVA_SD_ORDER_MONITOR:36(QF) |
| SELECT statements that bypass the table buffer | 2 | 3 | FUGR ZNOVA_OB_EDI:17, PROG ZNOVA_PILOT_PREFLIGHT:86 |
| Prerequisites for the extended program check (SLIN) | 1 | 1 | CLAS ZCL_NOVA_USAGE_DRIVER:221 |
| SAP HANA Cloud readiness check for AMDP Methods | 3 | 1 | CLAS ZCL_NOVA_USAGE_DRIVER:221 |
| Prerequisites for the test | 1 | 1 | CLAS ZCL_NOVA_USAGE_DRIVER:0 |
| Low Performance Operations on Internal Tables | 1 | 1 | CLAS ZCL_NOVA_USAGE_DRIVER:0 |
| Extended Program Check (SLIN) | 1 | 1 | PROG ZNOVA_USAGE_JOB:65 |
| Slow parameter passing | 2 | 1 | FUGR ZNOVA_SD_EXIT:35 |
| Search SELECT .. FOR ALL ENTRIES-clauses to be transformed | 2 | 3 | PROG ZNOVA_SD_DELIVERY_DUE:25, PROG ZNOVA_SD_ORDER_STATUS:30, PROG ZNOVA_SD_ORDER_STATUS:37 |
