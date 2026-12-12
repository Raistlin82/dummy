# Note di CR_DISCOVER, fase 1 (letture ARC-1) — S4H, 2026-12-12

Tutte le letture sono state fatte in sola lettura con Nova ARC-1 (SAPRead, SAPDiagnose, SAPNavigate, SAPSearch). Nessuna scrittura, nessuna chiamata di trasporto (SAPTransport mai usato), nessun oggetto creato. Il log delle chiamate lo scrive WOLF.

## Copia locale dei sorgenti (.nova-work/abap/, ignorata da git)
- 79 oggetti su 80 letti: 136 file (PROG/INCL, CLAS main + include definitions/implementations/testclasses/macros quando esistono, INTF, FUGR con include espansi, TABL, DOMA, DTEL, TTYP). Gli include di classe inesistenti (testclasses ecc.) rispondono «not available» e non sono salvati.
- Non leggibile: CHKV Z_CLEAN_CORE (tipo non supportato da SAPRead) → punto non controllato.
- I moduli funzione dei gruppi sono dentro i file *.fugr.abap (include U01/U02).

## Package (DEVC packageScope direct) — docs/program/research/devc-<PACKAGE>.json
ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_TOOLS, ZNOVA_STR: elenco restituito (ZNOVA_STR contiene solo il package ZNOVA).
**ZNOVA_CLEAN: la lettura diretta NON ha dato né oggetti né prova di vuoto**: risposta «SAP returned no package-tree evidence. The package may be empty, missing or inaccessible… this response cannot establish an empty package». Quindi NON si può affermare che sia vuoto: punto non controllato (nessun altro strumento tentato, come da regola).

## ATC (Z_CLEAN_CORE, sempre) — atc-summary.md, atc-<PACKAGE>.json
- Variante Z_CLEAN_CORE presente nell'elenco varianti (atc-variants.json); tutte le 73 esecuzioni: variantSource=requested, complete=true, objectSetIsComplete=true, truncated=false.
- Oggetti eseguiti: 73 (uno per volta). Non eseguibili (tipo non accettato dall'ATC): TTYP ×3 (ZNOVA_TT_MATKEY, ZNOVA_TT_ACCCR, ZNOVA_TT_ACCGL), CHKV Z_CLEAN_CORE; i 3 include (ZNOVA_FI_DUNNING_NOTES_TOP, ZNOVA_MM_MASS_CHANGE_TOP, ZNOVA_SD_BILLING_RUN_F01) sono coperti dall'ATC del report padre.
- Finding totali 276; Clean Core 89 (priorità 1: 6, priorità 2: 67, priorità 3: 16); per priorità, tutti i check: p1 16, p2 78, p3 182. Dettaglio riga per riga in atc-summary.md.
- Livello di partenza dall'ATC (peggior finding Clean Core: p1=D, p2=C, p3=B, nessuno=A) sui 73 oggetti: A 23, B 6, C 39, D 5. Unknown: 4 (3 TTYP + CHKV; i 3 include seguono il padre).
  - D: ZNOVA_FI_DUNNING_NOTES (UPDATE BKPF r.30), ZNOVA_MM_MVT_TEXT_FIX (UPDATE MSEG r.22), ZNOVA_OB_KONV_FIX_2014 (UPDATE KONV r.16), ZNOVA_SD_BILLING_RUN (UPDATE VBRK r.22 nell'include F01), ZCL_NOVA_USAGE_DRIVER (syntax error r.221 → i check API non analizzano l'oggetto: il D è dovuto alla syntax error, evidenza Clean Core incompleta; suggerito Unknown/ricontrollo dopo la correzione — decisione di chi classifica).
  - B: ZNOVA_FI_POSTING (FUGR), ZNOVA_MM_MASS_CHANGE, ZNOVA_MM_PO_UPLOAD, ZNOVA_USAGE_JOB, ZCL_NOVA_SD_ORDER_API, ZNOVA_SD_ORDER_UPLOAD.
  - A (con ATC senza finding Clean Core): 12 oggetti DDIC (DOMA/DTEL/TABL) + classi/interfacce di lettura rilasciata (ZCL_NOVA_FI_JOURNAL_READER, ZCL_NOVA_SD_ORDER_READER, ZCL_NOVA_LOGGER, interfacce…) — «nessun finding» vale come A solo con copertura della variante nota (la variante Z_CLEAN_CORE copia ABAP_CLOUD_DEVELOPMENT_DEFAULT + check Clean Core: atc-variant.md).
- Nota: sul sistema il messaggio «Usage of classic API (successor available)» ha priorità 3 (info = B per la regola), anche dove il Cloudification Repository (proxy private_cloud) dà C: vedi i «conflitti» in release-states.md.
- Quick fix: segnalati dall'ATC (hasQuickfix) su 81 finding di cui 27 Clean Core (soprattutto «Reading from DDIC tables… (successor available)»; gli altri sono «ORDER BY»); nessun quick fix su BAPI/UPDATE/Native SQL. Non applicati (sola lettura).

## Sintassi degli oggetti D — syntax-<OGGETTO>.txt
ZNOVA_FI_DUNNING_NOTES: nessun errore (warning SELECT 533 BSID_VIEW); ZNOVA_MM_MVT_TEXT_FIX: nessun errore (warning MSEG ha un oggetto sostitutivo); ZNOVA_OB_KONV_FIX_2014: nessun errore; ZNOVA_SD_BILLING_RUN: nessun errore; **ZCL_NOVA_USAGE_DRIVER: hasErrors=true, riga 221 «"OBJECT" must be a character-like field»**. In più: ZNOVA_USAGE_JOB ha un finding SLIN p1 a riga 65 (parametro P_DAYS incompatibile con PRDDAYS di JOB_CLOSE), non provato se bloccante (SAPRead SYNTAX non eseguito su questo oggetto perché B).

## Where-used e segnali di uso — whereused.json / whereused.md, versions.json
- Where-used statico (SAPNavigate references) su tutti gli oggetti di codice e i 8 moduli funzione: **nessun chiamante fuori dai package ZNOVA\***; dentro: ZNOVA_USAGE_JOB → ZNOVA_USAGE_DRIVER → ZCL_NOVA_USAGE_DRIVER; ZNOVA_OB_EDI_EXPORT → Z_NOVA_OB_EDI_BUILD/SEND; ZNOVA_SD_EXIT → ZCL_NOVA_LOGGER/ZIF_NOVA_LOGGER; ZNOVA_FI_POSTING → ZNOVA_TT_ACCGL/ACCCR; classi → interfacce; DDIC tra loro. Quasi tutti i report non hanno chiamanti: i report si lanciano a mano o da job (non visibili qui).
- Il driver ZCL_NOVA_USAGE_DRIVER richiama dinamicamente (SUBMIT/CREATE OBJECT/CALL FUNCTION con nome variabile) 47 step (SD 18, MM 11, FI 10, CLEAN 8) su oggetti ZNOVA* per generare uso in SCMON/SUSG: questi riferimenti NON compaiono nel where-used statico. Chi legge «nessun chiamante» deve tenerne conto. Cita anche ZCL_NOVA_CC_PRODUCT_READER, _SALES_SUMMARY, _ORDER_ITEMS, _RANDOM_PICKER, _DATE_UTIL, _PRICE_CALC, _TEXT_UTIL: SAPSearch ZCL_NOVA_CC* e ZCX_NOVA* → nessun oggetto sul sistema (gruppo di controllo livello A non caricato: il driver non può eseguire lo scenario CLEAN).
- Versioni (SAPRead VERSIONS, su tutti i 55 PROG/CLAS/INTF; FUGR non supportato dall'endpoint «Unsupported object type FUGR»): ogni oggetto ha UNA sola revisione, autore KEY2_ADMIN, 2026-11-20, titolo «NOVA - Setup package». Nessuna storia di modifiche: **la lettura delle versioni NON è un segnale di non uso** (non distingue gli oggetti obsoleti dagli altri). Le date nei commenti dei sorgenti (es. 1999, 2002, 2014) sono dichiarazioni nel codice, non versioni lette.
- Dati d'uso reali (SCMON/SUSG): non letti in questa analisi (usage.md è del 3/12/2026, senza fonte).

## Release e capacità (aggiunte a system-info.md)
- Varianti ATC lette: Z_CLEAN_CORE presente («Default ATC variant for ABAP Cloud Development»); default di sistema ZABAP_CLOUD_DEVELOPMENT.
- Owner letto: gli oggetti hanno come autore KEY2_ADMIN (versione di setup); utente di lettura KEY2_DEV. Owner di business: non letto.
- Vincoli di scrittura/package: non rilevanti (simulazione).
- Nota SAP 3627152 (stato sul sistema): non letto.

## Tabelle SAP usate — sap-tables-used.md
Usate davvero: KONV (6 accessi), VBUK (2), VBUP (2), MSEG (3), MKPF (1), KNKK (2), NAST (1), BSID (2), BSAD (1), BSIK (1), BSAK (1), BSIS (1), BSEG (1), BKPF (4), MARA (5), MARD (4), MBEW (1), MAKT (1), EKKO (1), KNA1 (6), VBAK (9), VBAP (2), VBRK (2), VBFA (1), KONP (1), A004 (1), SKB1, SKAT, + DD02L/TFDIR/TADIR nel solo report di preflight. PRCD_ELEMENTS, MATDOC, ACDOCA: solo come stringhe nel preflight, mai in SQL.
Scritture dirette su tabelle SAP (4 UPDATE, tutte in unità D): UPDATE BKPF, MSEG, KONV, VBRK. Native SQL: ZNOVA_FI_PAYMENT_LIST (BKPF), ZCL_NOVA_MM_STOCK (MARD), ZNOVA_OB_MIGRATION_1999 (KNA1). Hint Oracle: ZCL_NOVA_SD_TOP_CUSTOMERS. Batch input: ZNOVA_MM_MASS_CHANGE (CALL TRANSACTION MM02).
Documentazione SAP (Simplification Item, note): non cercata da questa copia; vedi researcher-CR_DISCOVER.md.

## Punti non controllati
1. CHKV Z_CLEAN_CORE: non leggibile (tipo non supportato).
2. ZNOVA_CLEAN: la lettura diretta non prova il vuoto (nessuna evidenza di albero package).
3. ATC non eseguibile su TTYP ×3 e CHKV; livello Unknown.
4. Confronto con il Cloudification Repository on_premise (sap_get_object_details): rifiutato a questa copia → vedi QUESTIONS.
5. Stato della nota 3627152 sul sistema.
6. Chiamanti dinamici e dati d'uso reali (SCMON/SUSG).
7. API_STATE non letto per I_SALESDOCUMENTITEMPRCGELMNT, I_SLSPRCGCNDNRECORDVALIDITY, I_PRODUCTPLANTSTOCK (errore ADT 400, nomi probabilmente inesistenti).
8. Mappa campo A004/KONP → I_SLSPRCGCONDITIONRECORD non completata (obsoleto), esposizione KNKK (SKFOR/SSOBL/SAUFT) senza vista letta, successori di scrittura (UPDATE BKPF/MSEG/KONV/VBRK) non letti.
9. Versioni dei gruppi di funzioni (endpoint non supporta FUGR).
10. Clonazione: solo 7 originali candidati confrontati.
11. Nessun oggetto fuori da ZNOVA*/ZNOVA_STR è stato cercato (perimetro invariato), tranne ZCL_NOVA_CC*/ZCX_NOVA* (non trovati).

## QUESTIONS (per il ricercatore, tramite il Lead)
Q1. sap_get_object_details con system_type=on_premise (Cloudification Repository per S/4HANA 2025) per tipo/nome: FUNC BAPI_ACC_DOCUMENT_CHECK, BAPI_ACC_DOCUMENT_POST, BAPI_SALESORDER_CHANGE, BAPI_SALESORDER_CREATEFROMDAT2, BAPI_PO_CHANGE, BAPI_TRANSACTION_COMMIT, GUI_UPLOAD, GUI_DOWNLOAD, READ_TEXT, CONVERSION_EXIT_MATN1_INPUT, JOB_OPEN, JOB_CLOSE, LIST_FREE_MEMORY; CLAS CL_SALV_TABLE, CX_SALV_MSG, CL_SYSTEM_UUID, CX_UUID_ERROR, CL_ABAP_CLASSDESCR, CL_ABAP_OBJECTDESCR; TABL KNKK, BSID, BSAD, BSIS, BSIK, BSAK, BKPF, BSEG, SKB1, SKAT, MARA, MAKT, MARD, MBEW, MKPF, MSEG, EKKO, KONV, KONP, A004, VBAK, VBAP, VBUK, VBUP, VBFA, VBRK, KNA1, NAST, DD02L, TFDIR, TADIR; strutture BAPIACHE09, BAPIACGL09, BAPIACCR09, BAPISDH1, BAPISDH1X, BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL, BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, BAPIRET2, TLINE, BDCDATA, BDCMSGCOLL, RSPARAMS; DDLS I_SALESDOCUMENTPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT, I_CREDITMANAGEMENTACCOUNT, I_MATERIALSTOCK. Per risolvere i 5 «conflitti» di release-states.md (BAPI_ACC_DOCUMENT_POST/CHECK, BAPI_SALESORDER_CREATEFROMDAT2, JOB_OPEN/CLOSE: ATC=B, dataset/API_STATE = C o non rilasciato).
Q2. Stato della nota SAP 3627152 e della nota 3578329 (testo, release di S/4HANA 2025 FPS) e mapping SAP_BASIS 816 / S4CORE 109 → release/FPS del Cloudification Repository (PCE2025?).
Q3. Simplification Item delle tabelle usate: KONV (ID e nota), VBUK/VBUP, MSEG/MKPF, KNKK, NAST, BSID/BSAD/BSIK/BSAK, MARA (MATNR 40), con ID, nota, release 2025 (dal PDF SIMPL_OP2025 non letto dal ricercatore).
Q4. Successore rilasciato per le scritture dirette: UPDATE su BKPF-XBLNR, MSEG-SGTXT, KONV-KBETR, VBRK-ZUONR (API/BAPI/RAP BO che permettano la modifica, con release e fonte).
Q5. Successore di NAST (Output Management) e di KNKK per esposizione (SKFOR, SSOBL, SAUFT) su S/4HANA 2025.
Q6. abap2UI5: compatibilità con SAP_BASIS 816 (branch main o cloud) — il frontend Z2UI5 è già presente sul sistema ma il ramo non è determinato.
