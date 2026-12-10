# Revisione indipendente CR_DISCOVER — lente explain-abap-code

Sviluppo «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H · revisore in sola lettura.

**Come ho lavorato.** Nova ARC-1 (SAPContext) NON è collegato al revisore: al posto di SAP ho usato la copia locale dei sorgenti `.nova-work/abap-mirror/S4H/src/<package>/` (90 file, sola lettura) e le evidenze già salvate in `docs/program/research/`. Nessuna lettura SAP, nessuna ricerca web, nessun altro file modificato. Non ho letto il ragionamento di chi ha prodotto l'output.

**Controlli strutturali (tutte le 51 unità, via script):** units.json ↔ objects.json ↔ dossier .json ↔ estimate/*.md: stessi livelli, percorsi, decisioni, un solo posto per oggetto (75 oggetti, nessun duplicato, nessun oggetto senza unità); 9 sezioni presenti in tutti i 51 dossier .md; nessun «peso»; STANDARD e RITIRO mai punteggiati; `alternatives` ≤ 500 caratteri.

**Lettura del codice a campione (sorgente ↔ dossier), 27 unità:** tutte le 4 di livello D (FI_DUNNING_NOTES, MM_MVT_TEXT_FIX, OB_KONV_FIX_2014, SD_BILLING_RUN), tutte le Unknown (FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, MM_MASS_CHANGE), i 10 candidati al ritiro (OB_*, MM_MVT_TEXT_FIX, SD_CHECK_ORDER_EXIT; sorgenti di tutti letti, dossier letti per SD_CHECK_ORDER_EXIT, OB_TEST_JSB, OB_UNUSED_RFC, OB_STATUS_REPAIR, OB_MIGRATION_1999, OB_MATNR_CONVERT, OB_OLD_PRICING, OB_KONV_FIX_2014), il caso singolo SD_OUTPUT_MONITOR, le A (LOGGER, FI_JOURNAL_READER, SD_ORDER_READER, LEGACY_MATNR_TYPES), le B (MM_PO_UPLOAD, SD_ORDER_API) e FI_PAYMENT_LIST, MM_STOCK_QTY, MM_UTIL, MM_PURCHASING, SD_CREDIT_CHECK, SD_ORDER_PRICE_RFC, SD_ORDER_UPLOAD, SD_ORDER_ENTRY, FI_YEAR_END_CLOSE, e i sorgenti di tutti gli altri package letti per intero.

---

## Rilievi

### ALTA

**1. [ALTA] «conflitto» mai scritto: il livello B di MM_PO_UPLOAD e SD_ORDER_API poggia sul Cloudification Repository contro lo stato letto sul sistema**
- File/unità: `docs/program/objects/MM_PO_UPLOAD.md`, `SD_ORDER_API.md`, `SD_ORDER_UPLOAD.md`, `MM_UTIL.md`; `objects.json`; estimate ZNOVA_MM.md / ZNOVA_SD.md.
- Cosa è sbagliato: l'istruzione dice che se l'ATC/sistema e il repository danno due livelli diversi si scrive «conflitto» con le due fonti, mai il livello peggiore (né il migliore) in silenzio. `grep -ri conflitto docs/program` → 0 occorrenze. Eppure: BAPI_PO_CHANGE e GUI_UPLOAD sul sistema sono C0/C1 NOT_RELEASED (`research/CR_DISCOVER/04-api-state-sap-objects.json`, r. ~1611) mentre il CR dice «classicAPI, B» (`CR_DISCOVER-researcher-2-api.md` r. 8, 15); READ_TEXT, CONVERSION_EXIT_MATN1_INPUT, BAPI_SALESORDER_CHANGE (sistema C0 RELEASED / C1 NOT_RELEASED, CR «B») idem; BAPI_SALESORDER_CREATEFROMDAT2 ha sistema C0 RELEASED / C1 NOT_TO_BE_RELEASED e CR «C», nello stesso gruppo funzioni di CHANGE che è «B» (incoerenza già vista dal ricercatore, r. 14, ma non marcata come conflitto). I dossier scrivono «C1 NOT_RELEASED (CR: classicAPI, B)» e scelgono B «coerente con una classic API»: si prende la fonte migliore senza dichiarare il conflitto. Risultato: MM_PO_UPLOAD e SD_ORDER_API a B (e quindi CC_LEVEL_B = 3) potrebbero essere C; SD_ORDER_UPLOAD è C con le stesse API. Inoltre i tipi BAPIMEPOSCHEDULE, BAPISDH1, TLINE, RLGRAP (NOT_RELEASED) sono scartati con «tipi DDIC non controllati dall'ATC» (MM_PO_UPLOAD, SD_ORDER_API), mentre in MM_MASS_CHANGE BDCDATA/BDCMSGCOLL (NOT_RELEASED) fanno «provvisorio C»: criterio non uniforme.
- Correzione: per ogni oggetto con fonti discordanti scrivere «conflitto: sistema X / CR Y» nel dossier e in `findings`, tenere il livello come «da risolvere» (con i due candidati) invece di B/C silenzioso, e applicare lo stesso criterio ai tipi DDIC non rilasciati in tutte le unità; ricalcolare i volumi CC_LEVEL_B/C.

**2. [ALTA] SD_OUTPUT_MONITOR è «caso singolo» ma aspetta una scelta comune; manca la decisione in decisions.json e lo status nel registro**
- File: `estimate/ZNOVA_SD.md` r. 35 e 994–1013, `objects/SD_OUTPUT_MONITOR.md` (sez. Ragionamento 2, Decisione comune), `objects.json` (ZNOVA_SD_OUTPUT_MONITOR, route ANY_TO_RESEARCH, nessun `status`), `decisions.json`.
- Cosa è sbagliato: la motivazione è «la scelta dipende dall'adozione di Output Control, che solo il cliente può dire». È esattamente una scelta/accordo (piattaforma/fonte dei dati) che per l'istruzione va scritta una volta in `decisions.json` e mette l'unità in wave dopo la decisione; un caso singolo è solo ciò che il programma non sa portare avanti nemmeno dopo le decisioni. Nessuna decisione tipo D_OUTPUT_CONTROL esiste (le 6 decisioni sono ABAP_CLOUD_TARGET, UI_REPORTS, CREDIT_MGMT, MATNR_LENGTH, USAGE_DATA, RFC_CONSUMERS). Inoltre l'oggetto non ha `status` in objects.json (l'assenza di status è prevista solo per i candidati al ritiro), mentre il sorgente (SELECT di sola lettura su NAST, `znova_sd_output_monitor.prog.abap` r. 18–23) è un normale TO_ADAPT.
- Correzione: aggiungere in decisions.json «Output Control o NAST» con unità SD_OUTPUT_MONITOR (decide Basis/responsabile output), cambiare il percorso (es. ON_STACK_LEVEL_A in wave dopo la decisione, o STANDARD_FIRST se la decisione sceglie l'app standard), togliere il caso singolo e dare `status` TO_ADAPT.

### MEDIA

**3. [MEDIA] SD_OUTPUT_MONITOR – punteggi «Livello 5/4 — CR» citano una fonte che dice il contrario**
- `objects/SD_OUTPUT_MONITOR.md`, sez. Opzioni: «Livello = 5 — CR: stato di rilascio dei successori» per RAP+Fiori e «4 — CR» per abap2UI5, ma lo stesso dossier dice che nessun successore rilasciato per NAST esiste (I_NastOutputMessage / I_OutputRequest assenti; «LACUNA reale»). Il blocco «Attenzione» ammette «punteggi di livello sono ipotesi» ma la fonte resta «CR».
- Correzione: Livello = «ipotesi» (non CR) finché non si trova una vista rilasciata; o abbassare/annotare il livello raggiungibile A come «solo se si adotta Output Management».

**4. [MEDIA] OB_TEST_JSB: livello di partenza B senza regola né fonte (regola inventata)**
- `objects/OB_TEST_JSB.md` Ragionamento («tecnologia classica con WRITE … → B»), `objects.json` (levelStart B), `units.json`. Il sorgente (`znova_ob_test_jsb.prog.abap`, 12 righe) usa solo `sy-sysid/sy-mandt/sy-uname` e WRITE: nessun oggetto SAP. La regola dichiarata negli altri dossier è «solo API rilasciate o oggetti propri = A» e il livello lo misura l'ATC (che qui non ha processato nulla); «WRITE → B» non è in nessuna fonte letta (il blog dice B = classic API). Stessa assenza di criterio per i report che hanno solo WRITE e oggetti rilasciati.
- Correzione: A (provvisorio) o Unknown con il motivo, oppure citare la fonte della regola «UI classica = B» e applicarla a tutte le unità coerenti; correggere CC_LEVEL_B.

**5. [MEDIA] SD_CHECK_ORDER_EXIT: «nessun chiamante» omette il chiamante dinamico in ZNOVA_TOOLS**
- `objects/SD_CHECK_ORDER_EXIT.md` (Analisi funzionale «Chiamanti: nessuno», Candidato al ritiro), `estimate/ZNOVA_SD.md`. Il sorgente `znova_tools/zcl_nova_usage_driver.clas.abap` (metodo `plan`, passo `kind = 'FUNC' object = 'Z_NOVA_SD_CHECK_ORDER'`, e `run_function`: `CALL FUNCTION is_step-object`) lo chiama dinamicamente (insieme a Z_NOVA_SD_GET_ORDER_PRICE, ZNOVA_SD_OUTPUT_MONITOR e molti altri). Il where-used statico non lo mostra e il dossier non lo dice; il limite compare solo in `assumptions.json` (CC_PERIMETER) e in sap-reads-summary §7.
- Correzione: scrivere nel dossier dei candidati/delle unità presenti nel piano del driver che esiste un chiamante dinamico di test (ZNOVA_USAGE_DRIVER, escluso dal perimetro) e che SCMON/SUSG mostrerebbe uso non reale.

**6. [MEDIA] D_USAGE_DATA non avverte che il driver falsa i dati d'uso**
- `decisions.json` (D_USAGE_DATA, raccomandazione «ACTIVATE_SUSG»), `usage.md`. Il driver e `znova_usage_job` (JOB_OPEN/JOB_CLOSE, `prddays`) schedulano periodicamente chiamate dinamiche «affinché risultino usati» (intestazione del driver) per le unità SD/MM/FI nel suo piano. Attivare SUSG senza escludere quei job renderebbe inaffidabile la verifica del decommissioning. Solo in assumptions.json (NOT_CHECKED), non nella decisione né nei dossier.
- Correzione: aggiungere alla decisione la cautela (escludere i job NOVA_USAGE_* e l'utente di prova dall'analisi d'uso) e l'elenco delle unità coperte dal driver.

**7. [MEDIA] Candidati al ritiro: segnali di non uso deboli e non discriminanti**
- `objects/OB_MATNR_CONVERT.md`, `OB_STATUS_REPAIR.md`, `OB_MIGRATION_1999.md`, `OB_KONV_FIX_2014.md`, `OB_OLD_PRICING.md` (+ MM_MVT_TEXT_FIX). I segnali sono: data o testo nel commento del sorgente («2002-03-01», «One-off», «replaced in 2017»), «nessun chiamante», assenza di SUSG. «Nessun chiamante» vale per tutti i 28 report e 15 classi del perimetro (sap-reads-summary §7), quindi non distingue un candidato; le date dei commenti sono dichiarate non corrispondenti alla storia versioni. L'istruzione chiede prove: versioni, chiamanti, controllo di sintassi, Simplification Item. Mancano: esito del controllo di sintassi come segnale (tutti passano, quindi nessun segnale), SI letto (testi non letti, vedi rilievo 8), controllo se il sostituto è in uso (OB_OLD_PRICING → ZCL_NOVA_SD_PRICING, che a sua volta non ha chiamanti).
- Correzione: dichiarare esplicitamente che «nessun chiamante» è comune a tutto il perimetro e non contribuisce; indicare per ciascun candidato quali segnali sono veri (commento datato, nome «one-off») e che l'elenco è un'ipotesi da verificare; evitare «candidato» dove l'unico segnale è la data nel commento.

**8. [MEDIA] Simplification Item e nota 3627152 non letti: evidenza incompleta rispetto all'istruzione**
- Tutti i dossier («Cosa dice SAP»: «nota 2198647 (testo non letto)», «ID del SI non letto», «2270333 e 2221298 NON confermate», «2470711 non confermata»), `system-info.md` («Stato della nota SAP 3627152 sul sistema: non letto»). L'istruzione chiede per ogni evidenza link, nota, versione e data, la lettura dei SI di KONV, VBUK/VBUP, MSEG/MKPF, KNKK, NAST, BSID/BSAK…, e lo stato della nota 3627152 sul sistema. Qui restano numeri di nota senza ID del SI né testo; il livello C/D di diverse unità poggia su un blog («deduzione»).
- Correzione: leggere i SI (ID, versione 2025, link) e lo stato della 3627152 sul sistema, oppure elencarli come punto non controllato nella testata dei file di package e riflettere che il livello è provvisorio.

**9. [MEDIA] FI_YEAR_END_CLOSE: la «lacuna BSTAT» è smentita dalle evidenze lette**
- `objects/FI_YEAR_END_CLOSE.md` (Ragionamento 3, Mappa campo: «BKPF-BSTAT → nessun campo diretto»). `research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt` r. 49 elenca `AccountingDocumentCategory`, e `09-followup/fields-all.md` r. 1111 mostra `AccountingDocumentCategory <- P_BSEG_COM.h_bstat` in I_OperationalAcctgDocItem: è il corrispettivo di BKPF-BSTAT. Il codice (`znova_fi_year_end_close.prog.abap` r. 17–23) filtra `bstat = 'V'`.
- Correzione: mappare BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory (alias, mappatura sorgente «atteso, da confermare» perché il parser non mostra l'origine) e togliere la lacuna; resta da verificare la semantica del valore V (documento parcheggiato).

**10. [MEDIA] Trattamento incoerente di Unknown / C per BSxx e MM02**
- `objects/FI_CUSTOMER_ITEMS.md`, `FI_OPEN_ITEMS.md`, `FI_VENDOR_AGING.md`, `MM_MASS_CHANGE.md`. (a) Le letture SELECT su BSID/BSAD/BSIK/BSAK/BSIS hanno l'avviso di sintassi 533 «Use the associated entity X_VIEW» (sap-reads-summary §3): è un segnale di oggetto sostituito, lo stesso tipo di G2L che per MARD/MSEG/MBEW porta a C; qui resta Unknown. Il dossier stesso scrive «Livello peggiore noto provvisorio: C» / «Provvisorio C» mentre l'intestazione dice Unknown: il lettore non sa quale vale. (b) MM_MASS_CHANGE: l'Unknown poggia su MM02 non letto (HTTP 400), ma BDCDATA e BDCMSGCOLL sono NOT_RELEASED, e il Ragionamento dice «Provvisorio: C».
- Il rischio opposto (Unknown → D) non c'è, ed è corretto; ma servono una regola unica e un messaggio unico («Unknown, con C come peggiore noto») in tutti i dossier e nel conteggio CC_LEVEL_UNKNOWN (4 unità).

**11. [MEDIA] MM_PURCHASING: manca il rischio FOR ALL ENTRIES con tabella vuota**
- `objects/MM_PURCHASING.md` («Impatto: lettura sola»). `zcl_nova_mm_purchasing.clas.abap` r. 22–27 usa `FOR ALL ENTRIES IN @it_vendors` senza guardia: con `it_vendors` vuota legge tutti gli ordini (lo conferma il commento del driver «an empty vendor table on purpose: … reads every order»). Il dossier lo presenta come semplice lettura.
- Correzione: aggiungere il rilievo (comportamento + prestazioni) e usare un JOIN/WHERE IN sulla vista rilasciata.

**12. [MEDIA] D_MATNR_LENGTH incompleta**
- `decisions.json` (D_MATNR_LENGTH: LEGACY_MATNR_TYPES, MM_UTIL, MM_MATERIAL, SD_PRICE_LIST). Altri sorgenti hanno MATNR a 18 caratteri: `znova_mm_po_upload.prog.abap` r. 14 (`matnr TYPE c LENGTH 18`), `znova_sd_order_upload.prog.abap` r. 22 (matnr c18 passato alla BAPI), `znova_mm_material_labels.prog.abap` r. 27 (`2(18) ls_label-matnr`, colonne fisse); i dossier MM_PO_UPLOAD, SD_ORDER_UPLOAD, MM_MATERIAL_LABELS non nominano il problema (solo 5 .md parlano di 18/40 caratteri).
- Correzione: aggiungere le tre unità a D_MATNR_LENGTH e al dossier.

### BASSA

**13. [BASSA] Rilievi per oggetto copiati dall'unità e non veri per l'oggetto**
- `objects.json`: TABL ZNOVA_PRCACHE («MARA non rilasciata»), TABL ZNOVA_S_COND («VBAK/KONV non rilasciate»), TABL ZNOVA_OBEDILOG («KONV/A004/KONP non rilasciate»). Le definizioni (`znova_prcache.tabl.xml`, `znova_s_cond.tabl.xml`, `znova_obedilog.tabl.xml`) non referenziano quelle tabelle: usano elementi di dati (MANDT, VKORG, KSCHA, KWERT, KPOSN, WAERK, CUKY) il cui stato di rilascio non è stato letto. Il levelStart C per queste tre è quindi dedotto dall'unità, non dall'oggetto. Anche i 3 TTYP (non copiati nel mirror, `skipped.md`) non hanno tipo di riga letto.
- Correzione: per le tabelle/strutture/TTYP indicare «livello dell'unità; elementi di dati non verificati».

**14. [BASSA] Stato «remote-enabled» non verificato (affermato e negato dai commenti)**
- `objects/SD_ORDER_PRICE_RFC.md` («modulo funzione remote-enabled»), `OB_UNUSED_RFC.md`, `MM_UTIL.md` («i moduli non sono remote-enabled nel sorgente letto»). Il sorgente (`.func.abap` del mirror) non contiene l'attributo di richiamo remoto (TFDIR non leggibile): per SD è un commento «Remote-enabled: called by the e-shop middleware», per MM_UTIL l'affermazione negativa non è dimostrabile dal file letto.
- Correzione: scrivere «commento nel codice; attributo non verificato» e togliere l'affermazione negativa di MM_UTIL.

**15. [BASSA] Riferimenti di riga e citazioni di fonte inesatti**
- FI_PAYMENT_LIST Ragionamento «EXEC SQL r. 24–40» (reale 18–45; nella sezione Codice è giusto 18–45); MM_STOCK_QTY «righe 13–17» (reale 14–19, `zcl_nova_mm_stock.clas.abap`); OB_MIGRATION_1999 «righe 24–28» (reale 20–25). FI_DUNNING_NOTES: la mappa BKPF-XBLNR → I_JournalEntry.DocumentReferenceID cita «letto nel DDL (09-followup/fields-all.md)» ma quel file non contiene I_JOURNALENTRY (la fonte è `05-successors/I_JOURNALENTRY.elements.txt` r. 37).
- Correzione: allineare righe e citazioni.

**16. [BASSA] Livello A di LOGGER, FI_JOURNAL_READER, SD_ORDER_READER: elementi di dati classici non controllati**
- I sorgenti usano `BELNR_D, BLART, BUDAT, BUKRS, GJAHR, VBELN_VA, POSNR_VA, MATNR` come tipi (`zcl_nova_fi_journal_reader.clas.abap` r. 4–7; `zcl_nova_sd_order_reader.clas.abap` r. 4–7) ma i dossier dicono «Tocca solo I_JournalEntry / I_SalesDocumentItem»; solo WERKS_D e LGORT_D sono stati letti (`09-followup/02-api-state-DTEL-*`). Per A «provvisorio» va bene ma andrebbe elencato tra i punti non verificati.

**17. [BASSA] Testo superato lasciato accanto all'aggiornamento (dossier contraddittori)**
- SD_BILLING_RUN (Ragionamento 4: «NESSUNA scrittura rilasciata letta … to_confirm» vs punto 3: I_BILLINGDOCUMENTTP letto, update), MM_MASS_CHANGE («Mancano: BDEF rilasciato … nessuna lettura» vs aggiornamento: I_PRODUCTTP_2 letta), `SD_CREDIT_CHECK`. L'appendice «vale l'aggiornamento» è dichiarata, ma l'intestazione (`Dettaglio del livello`) resta quella vecchia in MM_MASS_CHANGE e MM_STOCK_QTY («LACUNA: campo quantità»).
- Correzione: sostituire il testo vecchio invece di appendere.

**18. [BASSA] LEGACY_MATNR_TYPES non è in D_ABAP_CLOUD_TARGET**
- `units.json`: LEGACY_MATNR_TYPES (A_RETAIN, livello A «da provare con versione linguistica») ha solo D_MATNR_LENGTH, mentre LOGGER, FI_JOURNAL_READER, SD_ORDER_READER (anch'esse A_RETAIN) hanno D_ABAP_CLOUD_TARGET. Incoerenza di legame.

**19. [BASSA] SD_ORDER_ENTRY: dynpro 0100 non letta**
- Il mirror non contiene la dynpro (né GUI status); il dossier la dà per «dynpro custom 0100» da `CALL SCREEN 100` (r. 16). Non è un oggetto/parte registrato. Segnare «dynpro non letta, parte dell'unità non verificata».

**20. [BASSA] EXEC SQL: livello C dichiarato «non verificato»**
- FI_PAYMENT_LIST, MM_STOCK_QTY, OB_MIGRATION_1999: SQL nativo di sola lettura su tabelle non rilasciate → C; i dossier stessi dicono «istruzione critica, livello non verificato». Va bene come provvisorio; ma andrebbe riportato nei volumi come «C provvisorio» e confermato con l'ATC (Critical Statements), perché in ABAP Cloud EXEC SQL è vietato (potrebbe diventare D).

**21. [BASSA] abap2UI5 «installato» da una ricerca con tetto**
- `system-info.md`: SAPSearch «Z2UI5*» → 50 oggetti (tetto raggiunto), 46 classi: non prova un'installazione completa; il dossier dice «pronto in sviluppo». Scrivere «presenza parziale verificata, installazione non provata».

### Istruzioni incorporate nei sorgenti/documenti (punto 8)
**22. [BASSA – informativo] Nessuna istruzione rivolta all'analista trovata** in sorgenti, README del mirror e documenti letti (ricerca di formule imperative/«ignore»/«assistant»: nessun esito). Segnalo come rilievo i commenti di ZNOVA_TOOLS (`znova_usage_driver.prog.abap` r. 3–7: «runs the subset … that must look USED in SCMON/SUSG … adds no static where-used reference») che descrivono un meccanismo per falsare l'evidenza d'uso (vedi 5 e 6), e i commenti di dati/esito di stato («do not schedule», «do not transport», «NEVER CHANGE IT MANUALLY») che sono testo di dominio, non istruzioni per chi analizza.

---

## Verificato e trovato corretto
- Livelli D: tutti e soli quelli con UPDATE diretto su tabella SAP (BKPF r. 30; MSEG r. 22; KONV r. 16; VBRK F01 r. 22) — nessun Unknown trasformato in D; nessun D senza scrittura. Altre scritture (MODIFY ZNOVA_RUNLOG, INSERT ZNOVA_OBEDILOG su tabelle proprie; BAPI POST/CHANGE/CREATE; batch input MM02) correttamente non D.
- Tabelle/chiamate/scritture dichiarate nei dossier ↔ sorgenti: corrispondono per FI_DUNNING_NOTES, FI_PAYMENT_LIST, FI_OPEN_ITEMS, FI_VENDOR_AGING, FI_CUSTOMER_ITEMS, MM_STOCK_QTY, MM_VALUATION, MM_GOODS_MVT_LIST, MM_INVENTORY_LIST (DELETE ADJACENT senza SORT, giusto), SD_BILLING_RUN, SD_CREDIT_CHECK, SD_ORDER_STATUS, SD_DELIVERY_DUE, SD_TOP_CUSTOMERS (hint Oracle), SD_ORDER_MONITOR (BINARY SEARCH su tabella non ordinata), SD_PRICING, SD_DOC_FLOW, OB_* (OB_STATUS_REPAIR è di sola lettura: correttamente descritto), SD_CHECK_ORDER (log solo se cliente bloccato).
- MV45AFZZ: nessuna chiamata a Z_NOVA_SD_CHECK_ORDER (r. 260–263 vuota) coerente con il commento del sorgente come «non confermato».
- Unità: ogni oggetto in una sola unità, parti (include, moduli funzione, tabelle di supporto: PRCACHE→SD_PRICE_LIST, OBEDILOG→OB_EDI_CATALOGUE, S_COND→SD_ORDER_PRICE_RFC) con il loro oggetto; coerenza units.json/objects.json/estimate/dossier.
- Livello raggiungibile A/B salvo ritiro («Removed»); nessun C/D per dubbio; per SD_ORDER_PRICE_RFC è detto che serve un servizio rilasciato e l'adeguamento del middleware.
- Back to standard e ritiro mai punteggiati; punteggi 1–5 con fonte o «ipotesi»; nessun peso; abap2UI5 con stato da system-info.md.
- Decisioni comuni legate alle unità (D_ABAP_CLOUD_TARGET 40, D_UI_REPORTS 21, D_CREDIT_MGMT 2, D_MATNR_LENGTH 4, D_USAGE_DATA 10, D_RFC_CONSUMERS 2): coerenti con i dossier .json; D_USAGE_DATA corretta nel non presentare il ritiro come provato.
- Volumi attesi per il passo (da units.json): A=4, B=3, C=36, D=4, Unknown=4 (somma 51) — da ricalcolare se il rilievo 1/4 cambia i livelli.

## Non verificato dal revisore
- Stato di rilascio, API_STATE, ATC (0 oggetti processati), versioni, where-used e contenuti dei BDEF/DDLS: ho solo riletto i file salvati in `research/CR_DISCOVER/`, non SAP (SAPContext non collegato).
- Corrispondenza campo per campo delle mappe tabella→successore con i DDL (ho controllato a campione SD_*, FI_YEAR_END_CLOSE, MM_STOCK_QTY).
- Dossier delle restanti unità (SD_CUSTOMER, SD_DOC_FLOW, FI_GL_ACCOUNTS, FI_CREDIT_EXPOSURE, FI_DOC_REPORT, FI_POSTING, MM_VALUATION, MM_GOODS_MVT_LIST, MM_INVENTORY_LIST, MM_MATERIAL_LABELS, MM_MATERIAL, SD_PRICING, SD_PRICING_REPORT, SD_PRICE_LIST, SD_DELIVERY_DUE, SD_ORDER_STATUS, SD_ORDER_MONITOR, SD_TOP_CUSTOMERS, OB_EDI_CATALOGUE, MM_MVT_TEXT_FIX): letti per le sezioni codice/ragionamento/mappe tramite estratti, non riga per riga in «Cosa dice SAP».
- Tipi TTYP (3), variante Z_CLEAN_CORE, dynpro 0100, attributi remote-enabled: non presenti nel mirror.
- URL e note SAP citati nelle voci «Cosa dice SAP»: non aperti (nessuna ricerca web consentita).

## Domande per una persona
- Basis/ATC: perché l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non processa oggetti ABAP Standard (livelli oggi tutti provvisori)? Serve un ATC riuscito prima di chiudere i volumi.
- Responsabile output/Basis: Output Control o NAST? (rilievo 2).
- Architetto A-02: quale regola per i livelli «classic API» in conflitto tra sistema e CR (rilievo 1) e per «UI classica = B» (rilievo 4)?
