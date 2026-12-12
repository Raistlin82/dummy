# Where-used (SAPNavigate references) — S4H

Fonte: SAPNavigate action=references (ADT where-used), output originale in whereused.json. I conteggi sono voci di riferimento statiche; i richiami dinamici (SUBMIT (var), CALL FUNCTION var, CREATE OBJECT TYPE (var)) NON compaiono. Letto il 2026-12-12.

| Oggetto | Riferimenti esterni all'oggetto (tipo nome [package]) | Dentro/fuori perimetro |
|---|---|---|
| TTYP ZNOVA_TT_MATKEY | nessuno | nessun chiamante statico |
| DOMA ZNOVA_DOC_KEY | nessuno | nessun chiamante statico |
| DOMA ZNOVA_MATNR18 | nessuno | nessun chiamante statico |
| DOMA ZNOVA_RUN_STATUS | nessuno | nessun chiamante statico |
| DTEL ZNOVA_DOC_KEY | CLAS/OC ZCL_NOVA_MM_MATERIAL [ZNOVA_MM]; ? Public Section [ZNOVA_MM] | nessun chiamante fuori dai package ZNOVA* |
| DTEL ZNOVA_MATNR18 | TABL/DS ZNOVA_S_MATKEY [ZNOVA]; TABL/DSF MATNR18 [ZNOVA]; TABL/DT ZNOVA_PRCACHE [ZNOVA]; TABL/DTF MATNR18 [ZNOVA]; FUGR/F ZNOVA_MM_UTIL [ZNOVA_MM]; FUGR/FF Z_NOVA_MM_MATNR_INPUT [ZNOVA_MM]; FUGR/F ZNOVA_OB_UNUSED_RFC [ZNOVA_OBSOLETE]; FUGR/FF Z_NOVA_OB_GET_STOCK_OLD [ZNOVA_OBSOLETE]; CLAS/OC ZCL_NOVA_MM_MATERIAL [ZNOVA_MM]; ? Public Section [ZNOVA_MM] | nessun chiamante fuori dai package ZNOVA* |
| DTEL ZNOVA_RUN_ID | TABL/DT ZNOVA_RUNLOG [ZNOVA]; TABL/DTF RUN_ID [ZNOVA]; CLAS/OC ZCL_NOVA_LOGGER [ZNOVA]; ? Private Section [ZNOVA]; ? Public Section [ZNOVA] | nessun chiamante fuori dai package ZNOVA* |
| DTEL ZNOVA_RUN_STATUS | TABL/DT ZNOVA_RUNLOG [ZNOVA]; TABL/DTF STATUS [ZNOVA] | nessun chiamante fuori dai package ZNOVA* |
| TABL ZNOVA_S_MATKEY | TTYP/DA ZNOVA_TT_MATKEY [ZNOVA] | nessun chiamante fuori dai package ZNOVA* |
| TABL ZNOVA_PRCACHE | PROG/P ZNOVA_SD_PRICE_LIST [ZNOVA_SD] | nessun chiamante fuori dai package ZNOVA* |
| TABL ZNOVA_RUNLOG | CLAS/OC ZCL_NOVA_LOGGER [ZNOVA]; ? ZIF_NOVA_LOGGER~LOG [ZNOVA]; ? ZIF_NOVA_LOGGER~SAVE [ZNOVA]; ? Private Section [ZNOVA] | nessun chiamante fuori dai package ZNOVA* |
| CLAS ZCL_NOVA_LOGGER | FUGR/F ZNOVA_SD_EXIT [ZNOVA_SD]; FUGR/FF Z_NOVA_SD_CHECK_ORDER [ZNOVA_SD] | nessun chiamante fuori dai package ZNOVA* |
| INTF ZIF_NOVA_LOGGER | FUGR/F ZNOVA_SD_EXIT [ZNOVA_SD]; FUGR/FF Z_NOVA_SD_CHECK_ORDER [ZNOVA_SD]; CLAS/OC ZCL_NOVA_LOGGER [ZNOVA]; ? ZIF_NOVA_LOGGER~LOG [ZNOVA]; ? ZIF_NOVA_LOGGER~SAVE [ZNOVA]; ? Public Section [ZNOVA]; ? Interface Section [ZNOVA] | nessun chiamante fuori dai package ZNOVA* |
| TTYP ZNOVA_TT_ACCCR | FUGR/F ZNOVA_FI_POSTING [ZNOVA_FI]; FUGR/FF Z_NOVA_FI_POST_DOCUMENT [ZNOVA_FI] | nessun chiamante fuori dai package ZNOVA* |
| TTYP ZNOVA_TT_ACCGL | FUGR/F ZNOVA_FI_POSTING [ZNOVA_FI]; FUGR/FF Z_NOVA_FI_POST_DOCUMENT [ZNOVA_FI] | nessun chiamante fuori dai package ZNOVA* |
| FUGR ZNOVA_FI_POSTING | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_DUNNING_NOTES_TOP | PROG/P ZNOVA_FI_DUNNING_NOTES [ZNOVA_FI] | nessun chiamante fuori dai package ZNOVA* |
| CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_FI_JOURNAL_READER | nessuno | nessun chiamante statico |
| INTF ZIF_NOVA_FI_ITEMS | CLAS/OC ZCL_NOVA_FI_CUSTOMER_ITEMS [ZNOVA_FI]; ? ZIF_NOVA_FI_ITEMS~GET_ITEMS [ZNOVA_FI]; ? Public Section [ZNOVA_FI]; ? Interface Section [ZNOVA_FI] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_FI_DOC_REPORT | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_DUNNING_NOTES | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_OPEN_ITEMS | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_PAYMENT_LIST | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_VENDOR_AGING | nessuno | nessun chiamante statico |
| PROG ZNOVA_FI_YEAR_END_CLOSE | nessuno | nessun chiamante statico |
| FUGR ZNOVA_MM_UTIL | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_MASS_CHANGE_TOP | PROG/P ZNOVA_MM_MASS_CHANGE [ZNOVA_MM] | nessun chiamante fuori dai package ZNOVA* |
| CLAS ZCL_NOVA_MM_MATERIAL | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_MM_PURCHASING | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_MM_STOCK | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_MM_VALUATION | nessuno | nessun chiamante statico |
| INTF ZIF_NOVA_MM_STOCK | CLAS/OC ZCL_NOVA_MM_STOCK [ZNOVA_MM]; ? ZIF_NOVA_MM_STOCK~GET_UNRESTRICTED [ZNOVA_MM]; ? Public Section [ZNOVA_MM]; ? Interface Section [ZNOVA_MM] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_MM_GOODS_MVT_LIST | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_INVENTORY_LIST | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_MASS_CHANGE | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_MATERIAL_LABELS | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_MVT_TEXT_FIX | nessuno | nessun chiamante statico |
| PROG ZNOVA_MM_PO_UPLOAD | nessuno | nessun chiamante statico |
| TABL ZNOVA_OBEDILOG | FUGR/F ZNOVA_OB_EDI [ZNOVA_OBSOLETE]; FUGR/FF Z_NOVA_OB_EDI_SEND [ZNOVA_OBSOLETE] | nessun chiamante fuori dai package ZNOVA* |
| FUGR ZNOVA_OB_EDI | nessuno | nessun chiamante statico |
| FUGR ZNOVA_OB_UNUSED_RFC | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_OB_EDI_MAPPER | FUGR/F ZNOVA_OB_EDI [ZNOVA_OBSOLETE]; FUGR/FF Z_NOVA_OB_EDI_BUILD [ZNOVA_OBSOLETE] | nessun chiamante fuori dai package ZNOVA* |
| CLAS ZCL_NOVA_OB_OLD_PRICING | nessuno | nessun chiamante statico |
| INTF ZIF_NOVA_OB_EDI_FORMAT | FUGR/F ZNOVA_OB_EDI [ZNOVA_OBSOLETE]; FUGR/FF Z_NOVA_OB_EDI_BUILD [ZNOVA_OBSOLETE]; FUGR/FF Z_NOVA_OB_EDI_SEND [ZNOVA_OBSOLETE]; CLAS/OC ZCL_NOVA_OB_EDI_MAPPER [ZNOVA_OBSOLETE]; ? ZIF_NOVA_OB_EDI_FORMAT~MAP_PRICE [ZNOVA_OBSOLETE]; ? Public Section [ZNOVA_OBSOLETE]; ? Interface Section [ZNOVA_OBSOLETE]; PROG/P ZNOVA_OB_EDI_EXPORT [ZNOVA_OBSOLETE] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_OB_EDI_EXPORT | nessuno | nessun chiamante statico |
| PROG ZNOVA_OB_KONV_FIX_2014 | nessuno | nessun chiamante statico |
| PROG ZNOVA_OB_MATNR_CONVERT | nessuno | nessun chiamante statico |
| PROG ZNOVA_OB_MIGRATION_1999 | nessuno | nessun chiamante statico |
| PROG ZNOVA_OB_STATUS_REPAIR | nessuno | nessun chiamante statico |
| PROG ZNOVA_OB_TEST_JSB | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_USAGE_DRIVER | PROG/P ZNOVA_USAGE_DRIVER [ZNOVA_TOOLS] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_PILOT_PREFLIGHT | nessuno | nessun chiamante statico |
| PROG ZNOVA_USAGE_DRIVER | PROG/P ZNOVA_USAGE_JOB [ZNOVA_TOOLS] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_USAGE_JOB | nessuno | nessun chiamante statico |
| TABL ZNOVA_S_COND | FUGR/F ZNOVA_SD_RFC [ZNOVA_SD]; FUGR/FF Z_NOVA_SD_GET_ORDER_PRICE [ZNOVA_SD] | nessun chiamante fuori dai package ZNOVA* |
| FUGR ZNOVA_SD_EXIT | nessuno | nessun chiamante statico |
| FUGR ZNOVA_SD_RFC | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_BILLING_RUN_F01 | PROG/P ZNOVA_SD_BILLING_RUN [ZNOVA_SD] | nessun chiamante fuori dai package ZNOVA* |
| CLAS ZCL_NOVA_SD_CUSTOMER | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_DOC_FLOW | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_ORDER_API | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_ORDER_DAO | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_ORDER_READER | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_PRICING | nessuno | nessun chiamante statico |
| CLAS ZCL_NOVA_SD_TOP_CUSTOMERS | nessuno | nessun chiamante statico |
| INTF ZIF_NOVA_SD_PRICING | CLAS/OC ZCL_NOVA_SD_PRICING [ZNOVA_SD]; ? ZIF_NOVA_SD_PRICING~GET_CONDITIONS [ZNOVA_SD]; ? ZIF_NOVA_SD_PRICING~GET_NET_VALUE [ZNOVA_SD]; ? Public Section [ZNOVA_SD]; ? Interface Section [ZNOVA_SD] | nessun chiamante fuori dai package ZNOVA* |
| PROG ZNOVA_SD_BILLING_RUN | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_CREDIT_CHECK | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_DELIVERY_DUE | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_ORDER_ENTRY | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_ORDER_MONITOR | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_ORDER_STATUS | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_ORDER_UPLOAD | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_OUTPUT_MONITOR | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_PRICE_LIST | nessuno | nessun chiamante statico |
| PROG ZNOVA_SD_PRICING_REPORT | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_FI_POST_DOCUMENT | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_MM_MATNR_INPUT | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_MM_PLANT_STOCK | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_OB_EDI_BUILD | PROG/P ZNOVA_OB_EDI_EXPORT [ZNOVA_OBSOLETE] | nessun chiamante fuori dai package ZNOVA* |
| FUNC Z_NOVA_OB_EDI_SEND | PROG/P ZNOVA_OB_EDI_EXPORT [ZNOVA_OBSOLETE] | nessun chiamante fuori dai package ZNOVA* |
| FUNC Z_NOVA_OB_GET_STOCK_OLD | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_SD_CHECK_ORDER | nessuno | nessun chiamante statico |
| FUNC Z_NOVA_SD_GET_ORDER_PRICE | nessuno | nessun chiamante statico |
