# Tabelle SAP realmente usate dal codice ZNOVA* (letto dai sorgenti, 2026-12-12)

Solo accessi SQL (FROM/JOIN/UPDATE/INSERT/MODIFY/DELETE) trovati nei sorgenti letti con SAPRead; non include accessi dinamici. Le righe sono quelle del file locale .nova-work/abap/ (numero = posizione nel sorgente letto; per i gruppi di funzioni è nel blocco include espanso).

| Tabella | N accessi | Dove |
|---|---|---|
| KONV | 6 | ZNOVA_OBSOLETE/zcl_nova_ob_old_pricing.clas.abap r.13 (SELECT SUM( kwert ) FROM konv); ZNOVA_OBSOLETE/znova_ob_edi_export.prog.abap r.27 (FROM konv); ZNOVA_OBSOLETE/znova_ob_konv_fix_2014.prog.abap r.16 (UPDATE konv SET kbetr = p_kbetr); ZNOVA_SD/zcl_nova_sd_pricing.clas.abap r.13 (INNER JOIN konv AS c ON c~knumv = h~knumv); ZNOVA_SD/znova_sd_pricing_report.prog.abap r.41 (FROM konv); ZNOVA_SD/znova_sd_rfc.fugr.abap r.57 (FROM konv) |
| VBUK | 2 | ZNOVA_OBSOLETE/znova_ob_status_repair.prog.abap r.15 (INNER JOIN vbuk AS s ON s~vbeln = k~vbeln); ZNOVA_SD/znova_sd_order_status.prog.abap r.31 (FROM vbuk) |
| VBUP | 2 | ZNOVA_SD/znova_sd_delivery_due.prog.abap r.26 (FROM vbup); ZNOVA_SD/znova_sd_order_status.prog.abap r.38 (FROM vbup) |
| MSEG | 3 | ZNOVA_MM/znova_mm_goods_mvt_list.prog.abap r.20 (INNER JOIN mseg AS i ON i~mblnr = h~mblnr AND i~mjahr = h~mj); ZNOVA_MM/znova_mm_mvt_text_fix.prog.abap r.16 (SELECT COUNT(*) FROM mseg); ZNOVA_MM/znova_mm_mvt_text_fix.prog.abap r.22 (UPDATE mseg SET sgtxt = @p_sgtxt) |
| MKPF | 1 | ZNOVA_MM/znova_mm_goods_mvt_list.prog.abap r.19 (FROM mkpf AS h) |
| KNKK | 2 | ZNOVA_FI/zcl_nova_fi_credit_exposure.clas.abap r.17 (FROM knkk); ZNOVA_SD/znova_sd_credit_check.prog.abap r.16 (FROM knkk) |
| NAST | 1 | ZNOVA_SD/znova_sd_output_monitor.prog.abap r.19 (FROM nast) |
| BSID | 2 | ZNOVA_FI/zcl_nova_fi_customer_items.clas.abap r.12 (FROM bsid); ZNOVA_FI/znova_fi_dunning_notes.prog.abap r.20 (SELECT bukrs belnr gjahr madat FROM bsid) |
| BSAD | 1 | ZNOVA_FI/zcl_nova_fi_customer_items.clas.abap r.20 (FROM bsad) |
| BSIK | 1 | ZNOVA_FI/znova_fi_vendor_aging.prog.abap r.23 (FROM bsik) |
| BSAK | 1 | ZNOVA_FI/znova_fi_vendor_aging.prog.abap r.44 (SELECT COUNT(*) FROM bsak) |
| BSIS | 1 | ZNOVA_FI/znova_fi_open_items.prog.abap r.15 (FROM bsis) |
| BSEG | 1 | ZNOVA_FI/znova_fi_doc_report.prog.abap r.28 (SELECT * FROM bseg INTO TABLE gt_bseg) |
| BKPF | 4 | ZNOVA_FI/znova_fi_doc_report.prog.abap r.19 (SELECT SINGLE * FROM bkpf INTO gs_bkpf); ZNOVA_FI/znova_fi_dunning_notes.prog.abap r.30 (UPDATE bkpf SET xblnr = gv_xblnr); ZNOVA_FI/znova_fi_payment_list.prog.abap r.20 (SELECT budat FROM bkpf); ZNOVA_FI/znova_fi_year_end_close.prog.abap r.18 (FROM bkpf) |
| MARA | 5 | ZNOVA_MM/zcl_nova_mm_material.clas.abap r.36 (SELECT SINGLE mtart FROM mara); ZNOVA_MM/znova_mm_inventory_list.prog.abap r.20 (SELECT matkl matnr FROM mara); ZNOVA_MM/znova_mm_util.fugr.abap r.60 (SELECT SINGLE matnr FROM mara INTO lv_matnr); ZNOVA_OBSOLETE/znova_ob_matnr_convert.prog.abap r.16 (SELECT matnr, bismt FROM mara); ZNOVA_SD/znova_sd_price_list.prog.abap r.37 (SELECT matnr FROM mara) |
| MARD | 4 | ZNOVA_MM/zcl_nova_mm_stock.clas.abap r.16 (FROM mard); ZNOVA_MM/znova_mm_material_labels.prog.abap r.15 (FROM mard AS d); ZNOVA_MM/znova_mm_util.fugr.abap r.83 (FROM mard); ZNOVA_OBSOLETE/znova_ob_unused_rfc.fugr.abap r.46 (SELECT SUM( labst ) FROM mard) |
| MBEW | 1 | ZNOVA_MM/zcl_nova_mm_valuation.clas.abap r.23 (FROM mbew) |
| MAKT | 1 | ZNOVA_MM/znova_mm_material_labels.prog.abap r.16 (INNER JOIN makt AS t ON t~matnr = d~matnr AND t~spras = @sy-) |
| EKKO | 1 | ZNOVA_MM/zcl_nova_mm_purchasing.clas.abap r.23 (FROM ekko) |
| KNA1 | 6 | ZNOVA_OBSOLETE/znova_ob_migration_1999.prog.abap r.22 (FROM kna1); ZNOVA_OBSOLETE/znova_ob_migration_1999.prog.abap r.29 (SELECT SINGLE name1 FROM kna1 INTO gv_name1); ZNOVA_SD/zcl_nova_sd_customer.clas.abap r.25 (FROM kna1); ZNOVA_SD/zcl_nova_sd_customer.clas.abap r.32 (FROM kna1); ZNOVA_SD/znova_sd_exit.fugr.abap r.49 (SELECT SINGLE aufsd FROM kna1 INTO lv_aufsd); ZNOVA_SD/znova_sd_order_monitor.prog.abap r.26 (SELECT * FROM kna1 INTO TABLE gt_cust) |
| VBAK | 9 | ZNOVA_OBSOLETE/znova_ob_status_repair.prog.abap r.14 (FROM vbak AS k); ZNOVA_SD/zcl_nova_sd_order_dao.clas.abap r.19 (SELECT SINGLE * FROM vbak); ZNOVA_SD/zcl_nova_sd_pricing.clas.abap r.12 (FROM vbak AS h); ZNOVA_SD/zcl_nova_sd_top_customers.clas.abap r.23 (FROM vbak); ZNOVA_SD/znova_sd_order_entry.prog.abap r.24 (FROM vbak); ZNOVA_SD/znova_sd_order_monitor.prog.abap r.30 (FROM vbak); ZNOVA_SD/znova_sd_order_status.prog.abap r.19 (FROM vbak); ZNOVA_SD/znova_sd_pricing_report.prog.abap r.32 (FROM vbak); ZNOVA_SD/znova_sd_rfc.fugr.abap r.49 (FROM vbak) |
| VBAP | 2 | ZNOVA_SD/zcl_nova_sd_order_dao.clas.abap r.25 (SELECT * FROM vbap); ZNOVA_SD/znova_sd_delivery_due.prog.abap r.14 (FROM vbap) |
| VBRK | 2 | ZNOVA_SD/znova_sd_billing_run_f01.prog.abap r.6 (SELECT * FROM vbrk INTO TABLE gt_vbrk); ZNOVA_SD/znova_sd_billing_run_f01.prog.abap r.22 (UPDATE vbrk SET zuonr = lv_zuonr) |
| VBFA | 1 | ZNOVA_SD/zcl_nova_sd_doc_flow.clas.abap r.28 (FROM vbfa) |
| KONP | 1 | ZNOVA_OBSOLETE/znova_ob_edi.fugr.abap r.50 (INNER JOIN konp AS k ON k~knumh = p~knumh) |
| A004 | 1 | ZNOVA_OBSOLETE/znova_ob_edi.fugr.abap r.49 (FROM a004 AS p) |
| SKB1 | 1 | ZNOVA_FI/zcl_nova_fi_gl_accounts.clas.abap r.19 (SELECT SINGLE xopvw FROM skb1) |
| SKAT | 1 | ZNOVA_FI/zcl_nova_fi_gl_accounts.clas.abap r.27 (SELECT SINGLE txt50 FROM skat) |
| DD02L | 1 | ZNOVA_TOOLS/znova_pilot_preflight.prog.abap r.48 (FROM dd02l) |
| TFDIR | 1 | ZNOVA_TOOLS/znova_pilot_preflight.prog.abap r.59 (SELECT COUNT(*) FROM tfdir) |
| TADIR | 2 | ZNOVA_TOOLS/znova_pilot_preflight.prog.abap r.68 (SELECT COUNT(*) FROM tadir); ZNOVA_TOOLS/znova_pilot_preflight.prog.abap r.86 (FROM tadir) |

Tabelle della lista del passo NON usate nel codice: PRCD_ELEMENTS, MATDOC, ACDOCA (PRCD_ELEMENTS, MATDOC, ACDOCA compaiono solo come stringhe nel report di preflight ZNOVA_PILOT_PREFLIGHT, non come accessi SQL).
