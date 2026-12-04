# SAP calls of CR_DISCOVER follow-up (read-only)

By a copy of the Lead (A-01), Nova ARC-1, system S4H. Time = sandbox `date -u` taken just before each call (calls in one batch were started in parallel). Raw answers: _raw/batch1.json, batch2.json, batch3.json. No write, activate, transport, trace or API-state change. 2 calls refused by the step check (see #11, #12); 1 tool scope error (#9).

| # | Time (UTC) | Call | Result |
|---|---|---|---|
| 1 | 2026-12-04T16:34:26Z | SAPSearch {"query":"ZCL_NOVA_CC*","maxResults":100} | answered, 221 chars |
| 2 | 2026-12-04T16:34:27Z | SAPSearch {"searchType":"tadir_lookup","names":["ZCL_NOVA_CC_PRICE_CALC","ZCL_NOVA_CC_PRODUCT_READER","ZCL_NOVA_CC_SALES_SUMMARY","ZCL_NOVA_CC_ORDER_ITEMS","ZCL_NOVA_CC_RANDOM_PICKER","ZCL_NOVA_CC_DATE_UTIL","ZCL_NOVA_CC_TEXT_UTIL"]} | answered, 655 chars |
| 3 | 2026-12-04T16:34:27Z | SAPSearch {"query":"ZNOVA_CLEAN*","maxResults":100} | answered, 148 chars |
| 4 | 2026-12-04T16:34:28Z | SAPRead {"type":"DEVC","name":"ZNOVA_CLEAN"} | answered, 363 chars |
| 5 | 2026-12-04T16:34:29Z | SAPRead {"type":"DEVC","name":"ZNOVA_CLEAN","packageScope":"direct"} | answered, 180 chars |
| 6 | 2026-12-04T16:34:30Z | SAPRead {"type":"DEVC","name":"ZNOVA_CLEAN","format":"structured"} | answered, 373 chars |
| 7 | 2026-12-04T16:34:51Z | SAPSearch {"query":"*NOVA_CC*","maxResults":100} | answered, 221 chars |
| 8 | 2026-12-04T16:34:52Z | SAPSearch {"query":"ZCL_NOVA*","maxResults":100,"objectType":"CLAS"} | answered, 3619 chars |
| 9 | 2026-12-04T16:34:53Z | SAPSearch {"searchType":"tadir_lookup","names":["ZCL_NOVA_CC_PRICE_CALC","ZCL_NOVA_CC_PRODUCT_READER","ZCL_NOVA_CC_SALES_SUMMARY","ZCL_NOVA_CC_ORDER_ITEMS","ZCL_NOVA_CC_RANDOM_PICKER","ZCL_NOVA_CC_DATE_UTIL","ZCL_NOVA_CC_TEXT_UTIL"],"source":"db"} | tool error (not a hook refusal): Insufficient scope: 'sql' required for SAPSearch(action="tadir_lookup_db"). Your scopes: [git, read, transports, write] |
| 10 | 2026-12-04T16:34:53Z | SAPRead {"type":"CLAS","name":"ZCL_NOVA_CC_PRICE_CALC"} | ADT 404 (object not found) |
| 11 | 2026-12-04T16:34:54Z | SAPRead {"type":"TABLE_QUERY","name":"TADIR","columns":["PGMID","OBJECT","OBJ_NAME","DEVCLASS","AUTHOR","DELFLAG"],"where":[{"field":"DEVCLASS","op":"=","value":"ZNOVA_CLEAN"}],"maxRows":200} | **REFUSED**: Permission to use mcp__nova-arc-1__SAPRead has been rejected. Rejection message: mcp__nova-arc-1__SAPRead: table data is read only in the steps that declare it (CC_PERIMETER), not in a step not known |
| 12 | 2026-12-04T16:34:55Z | SAPRead {"type":"TABLE_QUERY","name":"TADIR","columns":["PGMID","OBJECT","OBJ_NAME","DEVCLASS","AUTHOR","DELFLAG"],"where":[{"field":"OBJ_NAME","op":"LIKE","value":"ZCL_NOVA_CC%"}],"maxRows":200} | **REFUSED**: Permission to use mcp__nova-arc-1__SAPRead has been rejected. Rejection message: mcp__nova-arc-1__SAPRead: table data is read only in the steps that declare it (CC_PERIMETER), not in a step not known |
| 13 | 2026-12-04T16:34:55Z | SAPRead {"type":"DEVC","name":"ZNOVA_TOOLS","packageScope":"direct"} | answered, 832 chars |
| 14 | 2026-12-04T16:35:19Z | SAPRead {"type":"API_STATE","name":"LGORT_D","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 15 | 2026-12-04T16:35:19Z | SAPRead {"type":"API_STATE","name":"WERKS_D","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 16 | 2026-12-04T16:35:21Z | SAPRead {"type":"API_STATE","name":"MANDT","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 17 | 2026-12-04T16:35:21Z | SAPRead {"type":"API_STATE","name":"TIMESTAMPL","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 18 | 2026-12-04T16:35:22Z | SAPRead {"type":"API_STATE","name":"KSCHA","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 19 | 2026-12-04T16:35:23Z | SAPRead {"type":"API_STATE","name":"VKORG","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 20 | 2026-12-04T16:35:23Z | SAPRead {"type":"API_STATE","name":"KPOSN","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 21 | 2026-12-04T16:35:24Z | SAPRead {"type":"API_STATE","name":"KWERT","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 22 | 2026-12-04T16:35:25Z | SAPRead {"type":"API_STATE","name":"WAERK","objectType":"DTEL"} | DTEL/DE C1:RELEASED |
| 23 | 2026-12-04T16:35:26Z | SAPRead {"type":"API_STATE","name":"BAPIACCR09","objectType":"TABL"} | TABL/DT C0:NOT_RELEASED C1:NOT_RELEASED |
| 24 | 2026-12-04T16:35:26Z | SAPRead {"type":"API_STATE","name":"BAPIACGL09","objectType":"TABL"} | TABL/DT C0:NOT_RELEASED C1:NOT_RELEASED |
| 25 | 2026-12-04T16:35:27Z | SAPDiagnose {"action":"syntax","objects":[{"type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"}],"version":"active"} | answered, 759 chars |
| 26 | 2026-12-04T16:35:28Z | SAPDiagnose {"action":"syntax","objects":[{"type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"}],"version":"inactive"} | answered, 761 chars |
| 27 | 2026-12-04T16:35:29Z | SAPDiagnose {"action":"object_state","type":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"} | answered, 2144 chars |
| 28 | 2026-12-04T16:35:29Z | SAPRead {"type":"SYNTAX","objectType":"CLAS","name":"ZCL_NOVA_USAGE_DRIVER"} | answered, 268 chars |
| 29 | 2026-12-04T16:35:30Z | SAPRead {"type":"INACTIVE_OBJECTS"} | answered, 24 chars |
