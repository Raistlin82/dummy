# Letture SAP del passo CC_PERIMETER — riepilogo (copia del Lead A-01, Nova ARC-1, sola lettura)

Sistema S4H, data delle letture 2026-12-10 (dalle risposte di ARC-1). Questo file descrive i file grezzi; la sintesi (perimeter.md, objects.json, assumptions.json) è di A-04.

## 1. Tabelle — tutte rifiutate
TRNSPACE, TFRM, T80D, SWETYPECOU, T77S0: rifiutate da ARC-1 per mancanza dell'ambito 'data' (testo esatto in refused-reads.md; file table-<TABELLA>.txt). Non riprovate. Contenuto = non controllato.

## 2. Package (SAPRead DEVC, packageScope direct) — file devc-<PACKAGE>.json
Gerarchia: ZNOVA_STR > ZNOVA > {ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_TOOLS}. ZNOVA_CLEAN a sé.
| Package | Oggetti diretti |
|---|---|
| ZNOVA_STR | 1 sottopackage (ZNOVA), nessun altro oggetto |
| ZNOVA | 5 sottopackage; 1 CLAS, 1 INTF, 2 TABL/DT, 1 TABL/DS, 3 DOMA, 4 DTEL, 1 TTYP, 1 CHKV (Z_CLEAN_CORE) = 14 |
| ZNOVA_FI | 6 PROG/P, 1 PROG/I, 4 CLAS, 1 INTF, 1 FUGR, 2 TTYP = 15 |
| ZNOVA_MM | 6 PROG/P, 1 PROG/I, 4 CLAS, 1 INTF, 1 FUGR = 13 |
| ZNOVA_OBSOLETE | 6 PROG/P, 2 CLAS, 1 INTF, 2 FUGR, 1 TABL/DT = 12 |
| ZNOVA_SD | 10 PROG/P, 1 PROG/I, 7 CLAS, 1 INTF, 2 FUGR, 1 TABL/DS = 22 |
| ZNOVA_TOOLS | 3 PROG/P, 1 CLAS = 4 |
| ZNOVA_CLEAN | lettura direct: «SAP returned no package-tree evidence ... this response cannot establish an empty package»; lettura indicizzata (devc-ZNOVA_CLEAN-indexed.json) restituisce solo il package stesso; il package esiste (tadir-ZNOVA_CLEAN.json, descrizione «Clean Test»). Nessun oggetto trovato, ma la lettura NON prova che sia vuoto. |
Totale: 80 oggetti (escluse le 6 voci DEVC dei sottopackage). Le 8 classi ZCL_NOVA_CC_* / ZCX_NOVA_CC_ERROR citate in ZCL_NOVA_USAGE_DRIVER («level A control group») NON esistono sul sistema (tadir-ZCL_NOVA_CC.json).

## 3. Ricerche mirate (20 usate su 20) — file search-*.json
- Include VOFM RV61A9*, RV61B9*, RV63A9*, RV64A9*, RV45B9*, RV45C9*, RV50B9*, RV50C9*, RV60B9*, RV60C9*, RV13B9*: nessun risultato. ATTENZIONE: la ricerca di controllo RV61A00* non trova nulla e RV61A001/RV64A001 non risultano in TADIR (search-control-*.json): la ricerca per nome degli include VOFM non è conclusiva. VOFM = non controllato in modo affidabile (TFRM rifiutata).
- Exit di validazione/sostituzione ZGGBR*, ZGGBS*, YGGBR*, YGGBS*: nessun risultato (T80D rifiutata).
- Infotipi del cliente PA9*, HRP9* (TABL): nessun risultato; controllo PA000* trova PA0000… (ricerca affidabile). Se HR è attivo (T77S0 PLOGI) = non controllato.
- Workflow (SWETYPECOU): non controllato.
- Spazi dei nomi: TRNSPACE rifiutata. I package /…/ letti dal Lead (1000 righe, tetto raggiunto, da /1BS/ a /CPD/) appartengono tutti a spazi dei nomi SAP o generati (/1…/); nessuno spazio dei nomi del cliente individuato, quindi nessuna ricerca fatta. Non controllati: i package /…/ dopo /CPD/ in ordine alfabetico e la registrazione degli spazi dei nomi (TRNSPACE).

## 4. Parti degli oggetti — parts.json (86 elementi: 80 oggetti + 6 voci DEVC), grezzi in parts-raw/
- Report: include da SAPRead PROG expand_includes; transazioni ed enhancement da SAPContext usages (where-used). Nessuna transazione né enhancement trovati per alcun report; nessun TRAN/ENHO nei package. Unico chiamante trovato: ZNOVA_USAGE_JOB → ZNOVA_USAGE_DRIVER.
- Include di report: ZNOVA_FI_DUNNING_NOTES_TOP (di ZNOVA_FI_DUNNING_NOTES), ZNOVA_MM_MASS_CHANGE_TOP (di ZNOVA_MM_MASS_CHANGE), ZNOVA_SD_BILLING_RUN_F01 (di ZNOVA_SD_BILLING_RUN).
- Gruppi di funzioni (6): include TOP/UXX e moduli funzione: ZNOVA_FI_POSTING (Z_NOVA_FI_POST_DOCUMENT), ZNOVA_MM_UTIL (Z_NOVA_MM_MATNR_INPUT, Z_NOVA_MM_PLANT_STOCK), ZNOVA_OB_EDI (Z_NOVA_OB_EDI_BUILD, Z_NOVA_OB_EDI_SEND), ZNOVA_OB_UNUSED_RFC (Z_NOVA_OB_GET_STOCK_OLD), ZNOVA_SD_EXIT (Z_NOVA_SD_CHECK_ORDER), ZNOVA_SD_RFC (Z_NOVA_SD_GET_ORDER_PRICE).
- Limite: il where-used ADT non è un inventario completo; chiamate dinamiche (es. ZCL_NOVA_USAGE_DRIVER) non compaiono.

## 5. Mirror — mirror-index.json
90 sorgenti, 2683 righe, in .nova-work/abap-mirror/S4H/src/<package>/. Non copiati: 3 TTYP e 1 CHKV (vedi .nova-work/abap-mirror/S4H/skipped.md).
