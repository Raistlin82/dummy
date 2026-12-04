# SAP calls of CR_DISCOVER (SAP read part)

By a copy of the Lead (A-01), Nova ARC-1, user KEY2_DEV, system S4H. Time = sandbox "date -u" taken just before each call (or batch of parallel calls). Read-only: SAPManage features, SAPRead, SAPSearch, SAPNavigate, SAPContext, SAPDiagnose (atc with variant Z_CLEAN_CORE, atc_variants, syntax, object_state), SAPTransport (check, history, layers, targets, list, get). No write, activate, transport change, trace, API-state change. **No call was refused.**

| # | Time (UTC) | Call | Result |
|---|---|---|---|
| 1 | 2026-12-04T16:04:21Z | SAPManage {"action":"features"} | answered, 1534 chars |
| 2 | 2026-12-04T16:04:23Z | SAPRead {"type":"SYSTEM"} | answered, 321 chars |
| 3 | 2026-12-04T16:04:25Z | SAPRead {"type":"COMPONENTS"} | answered, 11492 chars |
| 4 | 2026-12-04T16:04:27Z | SAPDiagnose {"action":"atc_variants","variant":"*"} | answered, 13397 chars |
| 5 | 2026-12-04T16:04:45Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_SD_ORDER_STATUS","CLAS ZCL_NOVA_LOGGER"]} | answered, 6518 chars (probe) |
| 6 | 2026-12-04T16:05:20Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["DOMA ZNOVA_DOC_KEY","DOMA ZNOVA_MATNR18","DOMA ZNOVA_RUN_STATUS","DTEL ZNOVA_DOC_KEY","DTEL ZNOVA_MATNR18","DTEL ZNOVA_RUN_ID"]} | answered, 1927 chars |
| 7 | 2026-12-04T16:05:20Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["DTEL ZNOVA_RUN_STATUS","TABL ZNOVA_S_MATKEY","TABL ZNOVA_PRCACHE","TABL ZNOVA_RUNLOG","CLAS ZCL_NOVA_LOGGER","INTF ZIF_NOVA_LOGGER"]} | answered, 3120 chars |
| 8 | 2026-12-04T16:05:20Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["FUGR ZNOVA_FI_POSTING","CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE","CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS","CLAS ZCL_NOVA_FI_GL_ACCOUNTS","CLAS ZCL_NOVA_F | answered, 9324 chars |
| 9 | 2026-12-04T16:05:20Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_FI_DOC_REPORT","PROG ZNOVA_FI_DUNNING_NOTES","PROG ZNOVA_FI_OPEN_ITEMS","PROG ZNOVA_FI_PAYMENT_LIST","PROG ZNOVA_FI_VENDOR_AGING | answered, 23064 chars |
| 10 | 2026-12-04T16:05:54Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["FUGR ZNOVA_MM_UTIL","CLAS ZCL_NOVA_MM_MATERIAL","CLAS ZCL_NOVA_MM_PURCHASING","CLAS ZCL_NOVA_MM_STOCK","CLAS ZCL_NOVA_MM_VALUATION","INTF Z | answered, 9853 chars |
| 11 | 2026-12-04T16:05:54Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_MM_GOODS_MVT_LIST","PROG ZNOVA_MM_INVENTORY_LIST","PROG ZNOVA_MM_MASS_CHANGE","PROG ZNOVA_MM_MATERIAL_LABELS","PROG ZNOVA_MM_MVT | answered, 20277 chars |
| 12 | 2026-12-04T16:05:54Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["TABL ZNOVA_OBEDILOG","FUGR ZNOVA_OB_EDI","FUGR ZNOVA_OB_UNUSED_RFC","CLAS ZCL_NOVA_OB_EDI_MAPPER","CLAS ZCL_NOVA_OB_OLD_PRICING","INTF ZIF_ | answered, 8945 chars |
| 13 | 2026-12-04T16:05:54Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_OB_EDI_EXPORT","PROG ZNOVA_OB_KONV_FIX_2014","PROG ZNOVA_OB_MATNR_CONVERT","PROG ZNOVA_OB_MIGRATION_1999","PROG ZNOVA_OB_STATUS_ | answered, 14490 chars |
| 14 | 2026-12-04T16:06:28Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["TABL ZNOVA_S_COND","FUGR ZNOVA_SD_EXIT","FUGR ZNOVA_SD_RFC","CLAS ZCL_NOVA_SD_CUSTOMER","CLAS ZCL_NOVA_SD_DOC_FLOW","CLAS ZCL_NOVA_SD_ORDER | answered, 10060 chars |
| 15 | 2026-12-04T16:06:28Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["CLAS ZCL_NOVA_SD_ORDER_DAO","CLAS ZCL_NOVA_SD_ORDER_READER","CLAS ZCL_NOVA_SD_PRICING","CLAS ZCL_NOVA_SD_TOP_CUSTOMERS","INTF ZIF_NOVA_SD_P | answered, 11316 chars |
| 16 | 2026-12-04T16:06:28Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_SD_CREDIT_CHECK","PROG ZNOVA_SD_DELIVERY_DUE","PROG ZNOVA_SD_ORDER_ENTRY","PROG ZNOVA_SD_ORDER_MONITOR","PROG ZNOVA_SD_ORDER_STA | answered, 21386 chars |
| 17 | 2026-12-04T16:06:28Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_SD_OUTPUT_MONITOR","PROG ZNOVA_SD_PRICE_LIST","PROG ZNOVA_SD_PRICING_REPORT","CLAS ZCL_NOVA_USAGE_DRIVER","PROG ZNOVA_PILOT_PREF | answered, 18367 chars |
| 18 | 2026-12-04T16:07:04Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","objects":["PROG ZNOVA_USAGE_JOB"]} | answered, 4557 chars |
| 19 | 2026-12-04T16:07:12Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","type":"TTYP","name":"ZNOVA_TT_MATKEY"} | answered, 584 chars |
| 20 | 2026-12-04T16:07:19Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","type":"TTYP","name":"ZNOVA_TT_ACCCR"} | answered, 584 chars |
| 21 | 2026-12-04T16:07:26Z | SAPDiagnose {"action":"atc","variant":"Z_CLEAN_CORE","resultFormat":"structured","type":"TTYP","name":"ZNOVA_TT_ACCGL"} | answered, 584 chars |
| 22 | 2026-12-04T16:08:54Z | SAPContext {"action":"deps","type":"CLAS","name":"ZCL_NOVA_SD_ORDER_READER"} | answered, 1133 chars |
| 23 | 2026-12-04T16:08:54Z | SAPContext {"action":"deps","type":"PROG","name":"ZNOVA_SD_ORDER_STATUS"} | answered, 629 chars |
| 24 | 2026-12-04T16:09:05Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_ORDER_READER","direction":"outgoing"} | answered, 2938 chars |
| 25 | 2026-12-04T16:09:05Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_ORDER_STATUS","direction":"outgoing"} | answered, 2808 chars |
| 26 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"TTYP","name":"ZNOVA_TT_MATKEY","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 27 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DOMA","name":"ZNOVA_DOC_KEY","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 28 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DOMA","name":"ZNOVA_MATNR18","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 29 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DOMA","name":"ZNOVA_RUN_STATUS","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 30 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DTEL","name":"ZNOVA_DOC_KEY","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 31 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DTEL","name":"ZNOVA_MATNR18","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 32 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DTEL","name":"ZNOVA_RUN_ID","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 33 | 2026-12-04T16:09:22Z | SAPNavigate {"action":"relations","type":"DTEL","name":"ZNOVA_RUN_STATUS","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 34 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"TABL","name":"ZNOVA_S_MATKEY","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 35 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"TABL","name":"ZNOVA_PRCACHE","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 36 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"TABL","name":"ZNOVA_RUNLOG","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 37 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_LOGGER","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 38 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"INTF","name":"ZIF_NOVA_LOGGER","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 39 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"TTYP","name":"ZNOVA_TT_ACCCR","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 40 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"TTYP","name":"ZNOVA_TT_ACCGL","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 41 | 2026-12-04T16:09:34Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_FI_POSTING","direction":"outgoing","depth":1} | 15 outgoing relation nodes |
| 42 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_FI_CREDIT_EXPOSURE","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 43 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_FI_CUSTOMER_ITEMS","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 44 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_FI_GL_ACCOUNTS","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 45 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_FI_JOURNAL_READER","direction":"outgoing","depth":1} | 6 outgoing relation nodes |
| 46 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"INTF","name":"ZIF_NOVA_FI_ITEMS","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 47 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_DOC_REPORT","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 48 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_DUNNING_NOTES","direction":"outgoing","depth":1} | 10 outgoing relation nodes |
| 49 | 2026-12-04T16:09:48Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_OPEN_ITEMS","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 50 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_PAYMENT_LIST","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 51 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_VENDOR_AGING","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 52 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_FI_YEAR_END_CLOSE","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 53 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_MM_UTIL","direction":"outgoing","depth":1} | 13 outgoing relation nodes |
| 54 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_MM_MATERIAL","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 55 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_MM_PURCHASING","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 56 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_MM_STOCK","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 57 | 2026-12-04T16:10:02Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_MM_VALUATION","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 58 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"INTF","name":"ZIF_NOVA_MM_STOCK","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 59 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_GOODS_MVT_LIST","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 60 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_INVENTORY_LIST","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 61 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_MASS_CHANGE","direction":"outgoing","depth":1} | 6 outgoing relation nodes |
| 62 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_MATERIAL_LABELS","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 63 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_MVT_TEXT_FIX","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 64 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_MM_PO_UPLOAD","direction":"outgoing","depth":1} | 10 outgoing relation nodes |
| 65 | 2026-12-04T16:10:15Z | SAPNavigate {"action":"relations","type":"TABL","name":"ZNOVA_OBEDILOG","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 66 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_OB_EDI","direction":"outgoing","depth":1} | 12 outgoing relation nodes |
| 67 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_OB_UNUSED_RFC","direction":"outgoing","depth":1} | 9 outgoing relation nodes |
| 68 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_OB_EDI_MAPPER","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 69 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_OB_OLD_PRICING","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 70 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"INTF","name":"ZIF_NOVA_OB_EDI_FORMAT","direction":"outgoing","depth":1} | 2 outgoing relation nodes |
| 71 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_EDI_EXPORT","direction":"outgoing","depth":1} | 6 outgoing relation nodes |
| 72 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_KONV_FIX_2014","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 73 | 2026-12-04T16:10:28Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_MATNR_CONVERT","direction":"outgoing","depth":1} | 2 outgoing relation nodes |
| 74 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_MIGRATION_1999","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 75 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_STATUS_REPAIR","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 76 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_OB_TEST_JSB","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 77 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"TABL","name":"ZNOVA_S_COND","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 78 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_SD_EXIT","direction":"outgoing","depth":1} | 10 outgoing relation nodes |
| 79 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"FUGR","name":"ZNOVA_SD_RFC","direction":"outgoing","depth":1} | 10 outgoing relation nodes |
| 80 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_CUSTOMER","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 81 | 2026-12-04T16:10:41Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_DOC_FLOW","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 82 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_ORDER_API","direction":"outgoing","depth":1} | 12 outgoing relation nodes |
| 83 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_ORDER_DAO","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 84 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_ORDER_READER","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 85 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_PRICING","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 86 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_SD_TOP_CUSTOMERS","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 87 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"INTF","name":"ZIF_NOVA_SD_PRICING","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 88 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_BILLING_RUN","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 89 | 2026-12-04T16:10:54Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_CREDIT_CHECK","direction":"outgoing","depth":1} | 2 outgoing relation nodes |
| 90 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_DELIVERY_DUE","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 91 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_ORDER_ENTRY","direction":"outgoing","depth":1} | 5 outgoing relation nodes |
| 92 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_ORDER_MONITOR","direction":"outgoing","depth":1} | 13 outgoing relation nodes |
| 93 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_ORDER_STATUS","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 94 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_ORDER_UPLOAD","direction":"outgoing","depth":1} | 15 outgoing relation nodes |
| 95 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_OUTPUT_MONITOR","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 96 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_PRICE_LIST","direction":"outgoing","depth":1} | 4 outgoing relation nodes |
| 97 | 2026-12-04T16:11:07Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_SD_PRICING_REPORT","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 98 | 2026-12-04T16:11:20Z | SAPNavigate {"action":"relations","type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER","direction":"outgoing","depth":1} | 0 outgoing relation nodes |
| 99 | 2026-12-04T16:11:20Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_PILOT_PREFLIGHT","direction":"outgoing","depth":1} | 3 outgoing relation nodes |
| 100 | 2026-12-04T16:11:20Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_USAGE_DRIVER","direction":"outgoing","depth":1} | 1 outgoing relation nodes |
| 101 | 2026-12-04T16:11:20Z | SAPNavigate {"action":"relations","type":"PROG","name":"ZNOVA_USAGE_JOB","direction":"outgoing","depth":1} | 7 outgoing relation nodes |
| 102 | 2026-12-04T16:12:09Z | SAPRead {"type":"API_STATE","name":"VBAK","objectType":"TABL"} | answered, 707 chars (probe) |
| 103 | 2026-12-04T16:12:09Z | SAPRead {"type":"API_STATE","name":"BAPI_SALESORDER_CHANGE","objectType":"FUNC"} | answered, 500 chars (probe) |
| 104 | 2026-12-04T16:12:09Z | SAPRead {"type":"API_STATE","name":"I_SALESDOCUMENTITEM","objectType":"DDLS"} | answered, 615 chars (probe) |
| 105 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"A004","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 106 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"BKPF","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_JOURNALENTRY C3:NOT_RELEASED |
| 107 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"BSEG","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_OPERATIONALACCTGDOCITEM C3:NOT_RELEASED |
| 108 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"DD02L","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 109 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"EKKO","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_PURCHASEORDERAPI01 C3:NOT_RELEASED |
| 110 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"KNA1","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_CUSTOMER C3:NOT_RELEASED |
| 111 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"KNKK","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 112 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"KONP","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD C3:NOT_RELEASED |
| 113 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"KONV","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD C3:NOT_RELEASED |
| 114 | 2026-12-04T16:12:22Z | SAPRead {"type":"API_STATE","name":"MAKT","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 115 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"MARA","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_PRODUCT/I_PRODUCTPROCUREMENT/I_PRODUCTQM/I_PRODUCTSALES/I_PRODUCTSTORAGE_2 C3:NOT_RELEASED |
| 116 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"MARD","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC C3:NOT_RELEASED |
| 117 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"MBEW","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 118 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"MKPF","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTHEADER_2 C3:NOT_RELEASED |
| 119 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"MSEG","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTITEM_2 C3:NOT_RELEASED |
| 120 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"NAST","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 121 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"SKAT","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_GLACCOUNTTEXT C3:NOT_RELEASED |
| 122 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"SKB1","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_GLACCOUNTINCOMPANYCODE C3:NOT_RELEASED |
| 123 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"TADIR","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_CUSTABAPOBJDIRECTORYENTRY C3:NOT_RELEASED |
| 124 | 2026-12-04T16:12:34Z | SAPRead {"type":"API_STATE","name":"TFDIR","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 125 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBAK","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_SALESDOCUMENT C3:NOT_RELEASED |
| 126 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBAP","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM C3:NOT_RELEASED |
| 127 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBFA","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_SDDOCUMENTMULTILEVELPROCFLOW C3:NOT_RELEASED |
| 128 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBRK","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->I_BILLINGDOCUMENTBASIC C3:NOT_RELEASED |
| 129 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBUK","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 130 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"VBUP","objectType":"TABL"} | C0:NOT_RELEASED C1:NOT_RELEASED C3:NOT_RELEASED |
| 131 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"BSAD","objectType":"VIEW"} | C3:NOT_RELEASED |
| 132 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"BSAK","objectType":"VIEW"} | C3:NOT_RELEASED |
| 133 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"BSID","objectType":"VIEW"} | C3:NOT_RELEASED |
| 134 | 2026-12-04T16:12:46Z | SAPRead {"type":"API_STATE","name":"BSIK","objectType":"VIEW"} | C3:NOT_RELEASED |
| 135 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BSIS","objectType":"VIEW"} | C3:NOT_RELEASED |
| 136 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_ACC_DOCUMENT_CHECK","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED |
| 137 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_ACC_DOCUMENT_POST","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED |
| 138 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_PO_CHANGE","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 139 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_SALESORDER_CHANGE","objectType":"FUNC"} | C0:RELEASED C1:NOT_RELEASED |
| 140 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_SALESORDER_CREATEFROMDAT2","objectType":"FUNC"} | C0:RELEASED->I_SALESORDERTP C1:NOT_TO_BE_RELEASED->I_SALESORDERTP |
| 141 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"BAPI_TRANSACTION_COMMIT","objectType":"FUNC"} | C0:NOT_RELEASED C1:RELEASED |
| 142 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"CONVERSION_EXIT_MATN1_INPUT","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 143 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"GUI_DOWNLOAD","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 144 | 2026-12-04T16:12:57Z | SAPRead {"type":"API_STATE","name":"GUI_UPLOAD","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 145 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"JOB_CLOSE","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->CL_APJ_RT_API |
| 146 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"JOB_OPEN","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_TO_BE_RELEASED->CL_APJ_RT_API |
| 147 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"READ_TEXT","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 148 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"LIST_FREE_MEMORY","objectType":"FUNC"} | C0:NOT_RELEASED C1:NOT_RELEASED |
| 149 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CL_SALV_TABLE","objectType":"CLAS"} | C1:NOT_RELEASED C4:NOT_RELEASED |
| 150 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CL_SALV_FUNCTIONS","objectType":"CLAS"} | C1:NOT_RELEASED C4:NOT_RELEASED |
| 151 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CL_SALV_FUNCTIONS_LIST","objectType":"CLAS"} | C1:NOT_RELEASED C4:NOT_RELEASED |
| 152 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CX_SALV_MSG","objectType":"CLAS"} | C1:NOT_RELEASED C4:NOT_RELEASED |
| 153 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CL_SYSTEM_UUID","objectType":"CLAS"} | C1:RELEASED C4:NOT_RELEASED |
| 154 | 2026-12-04T16:13:10Z | SAPRead {"type":"API_STATE","name":"CX_UUID_ERROR","objectType":"CLAS"} | C1:RELEASED C4:NOT_RELEASED |
| 155 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"CL_ABAP_CLASSDESCR","objectType":"CLAS"} | C1:RELEASED C4:NOT_RELEASED |
| 156 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"CL_ABAP_OBJECTDESCR","objectType":"CLAS"} | C1:RELEASED C4:NOT_RELEASED |
| 157 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"CX_ROOT","objectType":"CLAS"} | C1:RELEASED C4:NOT_RELEASED |
| 158 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"I_JOURNALENTRY","objectType":"DDLS"} | C0:NOT_RELEASED C1:RELEASED C2:NOT_RELEASED |
| 159 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"I_SALESDOCUMENTITEM","objectType":"DDLS"} | C0:RELEASED C1:RELEASED C2:NOT_RELEASED |
| 160 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"I_SALESDOCUMENT","objectType":"DDLS"} | C0:RELEASED C1:RELEASED C2:NOT_RELEASED |
| 161 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"I_PRODUCT","objectType":"DDLS"} | C0:RELEASED C1:RELEASED C2:NOT_RELEASED |
| 162 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"BSID_DDL","objectType":"DDLS"} | C0:NOT_RELEASED C1:NOT_RELEASED C2:NOT_RELEASED |
| 163 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"BSAD_DDL","objectType":"DDLS"} | C0:NOT_RELEASED C1:NOT_RELEASED C2:NOT_RELEASED |
| 164 | 2026-12-04T16:13:23Z | SAPRead {"type":"API_STATE","name":"BSIK_DDL","objectType":"DDLS"} | C0:NOT_RELEASED C1:NOT_RELEASED C2:NOT_RELEASED |
| 165 | 2026-12-04T16:13:35Z | SAPRead {"type":"API_STATE","name":"BSAK_DDL","objectType":"DDLS"} | C0:NOT_RELEASED C1:NOT_RELEASED C2:NOT_RELEASED |
| 166 | 2026-12-04T16:13:35Z | SAPRead {"type":"API_STATE","name":"BSIS_DDL","objectType":"DDLS"} | C0:NOT_RELEASED C1:NOT_RELEASED C2:NOT_RELEASED |
| 167 | 2026-12-04T16:13:35Z | SAPRead {"type":"API_STATE","name":"MM02","objectType":"TRAN"} | ERROR: ADT API error: status 400.  Hint: Detailed SAP error text is hidden because ARC1_MINIMAL_ERRORS=true. Use the request ID to correlate server-side audit and SAP-native logs. |
| 168 | 2026-12-04T16:13:50Z | SAPRead {"type":"DEVC","name":"ZNOVA_TOOLS","format":"structured"} | answered, 1038 chars |
| 169 | 2026-12-04T16:13:50Z | SAPRead {"type":"DEVC","name":"ZNOVA_TOOLS"} | answered, 1028 chars |
| 170 | 2026-12-04T16:14:05Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_USAGE_JOB","package":"ZNOVA_TOOLS","operation":"modify"} | answered, 662 chars |
| 171 | 2026-12-04T16:14:05Z | SAPTransport {"action":"history","type":"PROG","name":"ZNOVA_USAGE_JOB"} | answered, 372 chars |
| 172 | 2026-12-04T16:14:05Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_LOGGER","format":"structured"} | answered, 2074 chars |
| 173 | 2026-12-04T16:14:05Z | SAPTransport {"action":"layers"} | answered, 306 chars |
| 174 | 2026-12-04T16:14:24Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_ORDER_STATUS"} | answered, 316 chars |
| 175 | 2026-12-04T16:14:24Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_SD_CHECK_ORDER","objectType":"FUNC","group":"ZNOVA_SD_EXIT"} | answered, 338 chars |
| 176 | 2026-12-04T16:14:24Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_RUNLOG","objectType":"TABL"} | ERROR ERROR: Unsupported object type "TABL" for revisions. |
| 177 | 2026-12-04T16:14:24Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_LOGGER"} | answered, 299 chars |
| 178 | 2026-12-04T16:14:24Z | SAPTransport {"action":"get","id":"S4HK903412"} | answered, 14253 chars |
| 179 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_LOGGER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:06:24Z S4HK903412 |
| 180 | 2026-12-04T16:14:56Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_LOGGER","format":"structured"} | {"name":"ZCL_NOVA_LOGGER","description":"Run log of the Acme custom code","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA"} |
| 181 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"ZIF_NOVA_LOGGER","objectType":"INTF"} | 1 rev; KEY2_ADMIN 2026-11-20T13:06:22Z S4HK903413 |
| 182 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_FI_POST_DOCUMENT","objectType":"FUNC","group":"ZNOVA_FI_POSTING"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:27Z S4HK903413 |
| 183 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_FI_CREDIT_EXPOSURE","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:30Z S4HK903412 |
| 184 | 2026-12-04T16:14:56Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_FI_CREDIT_EXPOSURE","format":"structured"} | {"name":"ZCL_NOVA_FI_CREDIT_EXPOSURE","description":"Free credit of a customer","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_FI"} |
| 185 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_FI_CUSTOMER_ITEMS","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:31Z S4HK903412 |
| 186 | 2026-12-04T16:14:56Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_FI_CUSTOMER_ITEMS","format":"structured"} | {"name":"ZCL_NOVA_FI_CUSTOMER_ITEMS","description":"Open and cleared items of a customer","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_FI"} |
| 187 | 2026-12-04T16:14:56Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_FI_GL_ACCOUNTS","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:33Z S4HK903412 |
| 188 | 2026-12-04T16:14:56Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_FI_GL_ACCOUNTS","format":"structured"} | {"name":"ZCL_NOVA_FI_GL_ACCOUNTS","description":"GL account master data","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_FI"} |
| 189 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_FI_JOURNAL_READER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:34Z S4HK903412 |
| 190 | 2026-12-04T16:15:08Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_FI_JOURNAL_READER","format":"structured"} | {"name":"ZCL_NOVA_FI_JOURNAL_READER","description":"Journal entries (released view)","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_FI"} |
| 191 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZIF_NOVA_FI_ITEMS","objectType":"INTF"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:29Z S4HK903413 |
| 192 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_DOC_REPORT","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 193 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_DUNNING_NOTES","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 194 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_DUNNING_NOTES_TOP","objectType":"INCL"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 195 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_OPEN_ITEMS","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 196 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_PAYMENT_LIST","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 197 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_VENDOR_AGING","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 198 | 2026-12-04T16:15:08Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_FI_YEAR_END_CLOSE","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 199 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_MM_MATNR_INPUT","objectType":"FUNC","group":"ZNOVA_MM_UTIL"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:27Z S4HK903413 |
| 200 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_MM_PLANT_STOCK","objectType":"FUNC","group":"ZNOVA_MM_UTIL"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:27Z S4HK903413 |
| 201 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_MM_MATERIAL","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:35Z S4HK903412 |
| 202 | 2026-12-04T16:15:19Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_MM_MATERIAL","format":"structured"} | {"name":"ZCL_NOVA_MM_MATERIAL","description":"Material keys of the old warehouse system","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_MM"} |
| 203 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_MM_PURCHASING","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:36Z S4HK903412 |
| 204 | 2026-12-04T16:15:19Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_MM_PURCHASING","format":"structured"} | {"name":"ZCL_NOVA_MM_PURCHASING","description":"Open purchase orders of vendors","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_MM"} |
| 205 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_MM_STOCK","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:37Z S4HK903412 |
| 206 | 2026-12-04T16:15:19Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_MM_STOCK","format":"structured"} | {"name":"ZCL_NOVA_MM_STOCK","description":"Stock of a plant (native SQL)","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_MM"} |
| 207 | 2026-12-04T16:15:19Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_MM_VALUATION","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:38Z S4HK903412 |
| 208 | 2026-12-04T16:15:19Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_MM_VALUATION","format":"structured"} | {"name":"ZCL_NOVA_MM_VALUATION","description":"Material valuation of a valuation area","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_MM"} |
| 209 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZIF_NOVA_MM_STOCK","objectType":"INTF"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:29Z S4HK903413 |
| 210 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_GOODS_MVT_LIST","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 211 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_INVENTORY_LIST","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 212 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_MASS_CHANGE","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 213 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_MASS_CHANGE_TOP","objectType":"INCL"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 214 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_MATERIAL_LABELS","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 215 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_MVT_TEXT_FIX","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 216 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_MM_PO_UPLOAD","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 217 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_OB_EDI_BUILD","objectType":"FUNC","group":"ZNOVA_OB_EDI"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:27Z S4HK903413 |
| 218 | 2026-12-04T16:15:30Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_OB_EDI_SEND","objectType":"FUNC","group":"ZNOVA_OB_EDI"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:28Z S4HK903413 |
| 219 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_OB_GET_STOCK_OLD","objectType":"FUNC","group":"ZNOVA_OB_UNUSED_RFC"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:28Z S4HK903413 |
| 220 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_OB_EDI_MAPPER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:39Z S4HK903412 |
| 221 | 2026-12-04T16:15:42Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_OB_EDI_MAPPER","format":"structured"} | {"name":"ZCL_NOVA_OB_EDI_MAPPER","description":"EDI price record mapping","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_OBSOLETE"} |
| 222 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_OB_OLD_PRICING","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:40Z S4HK903412 |
| 223 | 2026-12-04T16:15:42Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_OB_OLD_PRICING","format":"structured"} | {"name":"ZCL_NOVA_OB_OLD_PRICING","description":"Freight surcharge (replaced 2017)","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_OBSOLETE"} |
| 224 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZIF_NOVA_OB_EDI_FORMAT","objectType":"INTF"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:29Z S4HK903413 |
| 225 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_EDI_EXPORT","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 226 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_KONV_FIX_2014","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:44Z S4HK903413 |
| 227 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_MATNR_CONVERT","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 228 | 2026-12-04T16:15:42Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_MIGRATION_1999","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 229 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_STATUS_REPAIR","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 230 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_OB_TEST_JSB","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 231 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_SD_CHECK_ORDER","objectType":"FUNC","group":"ZNOVA_SD_EXIT"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:28Z S4HK903413 |
| 232 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"Z_NOVA_SD_GET_ORDER_PRICE","objectType":"FUNC","group":"ZNOVA_SD_RFC"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:29Z S4HK903413 |
| 233 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_CUSTOMER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:42Z S4HK903412 |
| 234 | 2026-12-04T16:15:55Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_CUSTOMER","format":"structured"} | {"name":"ZCL_NOVA_SD_CUSTOMER","description":"Customer master data for sales","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 235 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_DOC_FLOW","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:43Z S4HK903412 |
| 236 | 2026-12-04T16:15:55Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_DOC_FLOW","format":"structured"} | {"name":"ZCL_NOVA_SD_DOC_FLOW","description":"Document flow of a sales order","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 237 | 2026-12-04T16:15:55Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_ORDER_API","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:44Z S4HK903412 |
| 238 | 2026-12-04T16:15:55Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_ORDER_API","format":"structured"} | {"name":"ZCL_NOVA_SD_ORDER_API","description":"Changes and texts of sales orders","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 239 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_ORDER_DAO","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:45Z S4HK903412 |
| 240 | 2026-12-04T16:16:07Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_ORDER_DAO","format":"structured"} | {"name":"ZCL_NOVA_SD_ORDER_DAO","description":"Sales order header and items","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 241 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_ORDER_READER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:46Z S4HK903412 |
| 242 | 2026-12-04T16:16:07Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_ORDER_READER","format":"structured"} | {"name":"ZCL_NOVA_SD_ORDER_READER","description":"Sales order items (released view)","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 243 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_PRICING","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:47Z S4HK903412 |
| 244 | 2026-12-04T16:16:07Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_PRICING","format":"structured"} | {"name":"ZCL_NOVA_SD_PRICING","description":"Pricing of a sales order","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 245 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_SD_TOP_CUSTOMERS","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:48Z S4HK903412 |
| 246 | 2026-12-04T16:16:07Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_SD_TOP_CUSTOMERS","format":"structured"} | {"name":"ZCL_NOVA_SD_TOP_CUSTOMERS","description":"Top customers of a sales organization","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_SD"} |
| 247 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZIF_NOVA_SD_PRICING","objectType":"INTF"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:29Z S4HK903413 |
| 248 | 2026-12-04T16:16:07Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_BILLING_RUN","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 249 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_BILLING_RUN_F01","objectType":"INCL"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 250 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_CREDIT_CHECK","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 251 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_DELIVERY_DUE","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 252 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_ORDER_ENTRY","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 253 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_ORDER_MONITOR","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 254 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_ORDER_STATUS","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 255 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_ORDER_UPLOAD","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 256 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_OUTPUT_MONITOR","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 257 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_PRICE_LIST","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 258 | 2026-12-04T16:16:19Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_SD_PRICING_REPORT","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 259 | 2026-12-04T16:16:31Z | SAPRead {"type":"VERSIONS","name":"ZCL_NOVA_USAGE_DRIVER","objectType":"CLAS"} | 1 rev; KEY2_ADMIN 2026-11-20T13:21:49Z S4HK903412 |
| 260 | 2026-12-04T16:16:31Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER","format":"structured"} | {"name":"ZCL_NOVA_USAGE_DRIVER","description":"Nova pilot: usage driver for SCMON/SUSG","language":"EN","abapLanguageVersion":"standard","category":"generalObjectType","fixPointArithmetic":true,"package":"ZNOVA_TOOLS"} |
| 261 | 2026-12-04T16:16:31Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_PILOT_PREFLIGHT","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 262 | 2026-12-04T16:16:31Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_USAGE_DRIVER","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 263 | 2026-12-04T16:16:31Z | SAPRead {"type":"VERSIONS","name":"ZNOVA_USAGE_JOB","objectType":"PROG"} | 1 rev; KEY2_ADMIN 2026-11-20T13:22:45Z S4HK903413 |
| 264 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"CLAS","name":"ZCL_NOVA_LOGGER","package":"ZNOVA","operation":"modify"} | answered, 656 chars |
| 265 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_FI_DOC_REPORT","package":"ZNOVA_FI","operation":"modify"} | answered, 663 chars |
| 266 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_MM_PO_UPLOAD","package":"ZNOVA_MM","operation":"modify"} | answered, 662 chars |
| 267 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_SD_ORDER_STATUS","package":"ZNOVA_SD","operation":"modify"} | answered, 665 chars |
| 268 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_OB_TEST_JSB","package":"ZNOVA_OBSOLETE","operation":"modify"} | answered, 667 chars |
| 269 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_DISCOVER_PROBE","package":"ZNOVA_STR","operation":"create"} | answered, 421 chars |
| 270 | 2026-12-04T16:16:52Z | SAPTransport {"action":"check","type":"PROG","name":"ZNOVA_DISCOVER_PROBE","package":"ZNOVA_CLEAN","operation":"create"} | answered, 440 chars |
| 271 | 2026-12-04T16:16:52Z | SAPTransport {"action":"targets"} | answered, 126 chars |
| 272 | 2026-12-04T16:16:52Z | SAPTransport {"action":"list","user":"*","status":"*","summary":true,"maxResults":50} | answered, 1292 chars |
| 273 | 2026-12-04T16:16:52Z | SAPDiagnose {"action":"syntax","objects":[{"type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"}]} | answered, 759 chars |
| 274 | 2026-12-04T16:16:52Z | SAPDiagnose {"action":"object_state","type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"} | answered, 2144 chars |
| 275 | 2026-12-04T16:16:52Z | SAPSearch {"query":"ZNOVA*","objectType":"DEVC","maxResults":20} | answered, 1257 chars |
| 276 | 2026-12-04T16:15:30Z | SAPTransport {"action":"get","id":"S4HK903412"} | answered again to save the full object list to _raw/transport_S4HK903412.json (time approximate: not stamped, between 16:14:24Z and 16:16:00Z) |
