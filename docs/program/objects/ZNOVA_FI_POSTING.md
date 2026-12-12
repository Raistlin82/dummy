# Dossier — unità ZNOVA_FI_POSTING

- **Unità**: ZNOVA_FI_POSTING
- **Oggetti**: FUGR ZNOVA_FI_POSTING; TTYP ZNOVA_TT_ACCCR; TTYP ZNOVA_TT_ACCGL
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: B (misura ATC Z_CLEAN_CORE: 2 finding «Usage of classic API», prio 3) → A (da confermare dopo la revisione di A-02: BDEF letta, azione Post e funzione Validate coprono i campi usati; restano i campi senza parametro). **Conflitto**: ATC = B, API_STATE del sistema = C1 NOT_TO_BE_RELEASED, dataset = C notToBeReleased: nessun livello scelto in silenzio, il conflitto resta aperto. I due TTYP: Unknown (ATC non eseguibile sui tipi), mai D.
- **Strada**: adeguamento sullo stack a livello A con l'azione Post e la funzione Validate di I_JournalEntryTP (stato del livello raggiungibile nel registro: da confermare)
- **Revisione A-02**: da confermare, 12/12/2026, BDEF I_JournalEntryTP rilasciata letta: Post e Validate coprono i campi usati; vuoto reale su OBJ_TYPE, OBJ_KEY, OBJ_SYS e ACC_PRINCIPLE
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Il modulo funzione Z_NOVA_FI_POST_DOCUMENT registra in contabilità le scritture di accantonamento mensile che arrivano dal foglio di budget: riceve una testata, le righe di conto di mastro e gli importi, e in modalità di prova (IV_TEST = X, valore predefinito) controlla soltanto la registrazione senza contabilizzarla; in modalità reale registra il documento, restituisce la chiave oggetto (EV_OBJ_KEY) e i messaggi (ET_RETURN) e, se non ci sono messaggi di errore, esegue il commit con attesa. I due tipi tabella ZNOVA_TT_ACCGL e ZNOVA_TT_ACCCR sono tabelle di righe BAPIACGL09 e BAPIACCR09.

**Chi la usa e quando**: Il commento del sorgente dice che registra gli accantonamenti mensili del foglio di budget: chi lo chiama (foglio, middleware, job) e con quale frequenza non è noto. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Scrive dati contabili SAP (documenti FI): un errore di riscrittura ha impatto diretto sul bilancio; per questo impegno e rischio sono alti. Eventuali chiamanti esterni (RFC) non sono visibili: la rottura dell'interfaccia è un impatto da verificare (remote enablement non letto).

## Codice e where-used

**Struttura**: gruppo di funzioni ZNOVA_FI_POSTING (include TOP, UXX, U01) con un solo modulo funzione Z_NOVA_FI_POST_DOCUMENT; due TTYP (standard table, chiave non unica, riga BAPIACGL09 e BAPIACCR09).

**Interfaccia** (U01 r.1-14): IMPORTING IS_HEADER TYPE BAPIACHE09, IT_GLACCOUNT TYPE ZNOVA_TT_ACCGL, IT_AMOUNT TYPE ZNOVA_TT_ACCCR, IV_TEST TYPE ABAP_BOOL DEFAULT ABAP_TRUE; EXPORTING EV_OBJ_KEY TYPE AWKEY, ET_RETURN TYPE BAPIRET2_T.

**Logica** (U01 r.15-47): copia le tabelle di input in lt_glaccount (BAPIACGL09) e lt_amount (BAPIACCR09); se IV_TEST = X chiama BAPI_ACC_DOCUMENT_CHECK (r.22) e termina con RETURN; altrimenti BAPI_ACC_DOCUMENT_POST (r.32) e, se ET_RETURN non ha righe di tipo E, BAPI_TRANSACTION_COMMIT con WAIT = X (r.43-46).

**Tabelle**: nessuna SELECT/UPDATE diretta; i dati contabili sono scritti dalla BAPI (documento FI). Nessuna AUTHORITY-CHECK nel sorgente letto.

**Chiamate**: BAPI_ACC_DOCUMENT_CHECK, BAPI_ACC_DOCUMENT_POST, BAPI_TRANSACTION_COMMIT.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| FUNC BAPI_ACC_DOCUMENT_CHECK | CALL FUNCTION r.22: controllo della registrazione (IV_TEST) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | nessuno in API_STATE | API_STATE sul sistema S4H, 12/12/2026; dataset: C notToBeReleased senza successore (seconda tornata) — conflitto con l'ATC (B) |
| FUNC BAPI_ACC_DOCUMENT_POST | CALL FUNCTION r.32: registra il documento | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | I_JOURNALENTRYTP (dataset; non restituito da API_STATE) | API_STATE sul sistema S4H e dataset (proxy private_cloud), 12/12/2026 — conflitto con l'ATC (B) |
| FUNC BAPI_TRANSACTION_COMMIT | commit con attesa dopo la registrazione | C1=RELEASED | — | API_STATE sul sistema S4H, 12/12/2026 |
| TABL BAPIACHE09 | tipo di IS_HEADER | C0=NOT_RELEASED; C1=NOT_RELEASED | — | API_STATE sul sistema S4H, 12/12/2026; non nel dataset |
| TABL BAPIACGL09 | riga di lt_glaccount e di ZNOVA_TT_ACCGL | C0=NOT_RELEASED; C1=NOT_RELEASED | — | API_STATE sul sistema S4H, 12/12/2026; non nel dataset |
| TABL BAPIACCR09 | riga di lt_amount e di ZNOVA_TT_ACCCR | C0=NOT_RELEASED; C1=NOT_RELEASED | — | API_STATE sul sistema S4H, 12/12/2026; non nel dataset |
| TABL BAPIRET2 | ET_RETURN (BAPIRET2_T) | C1=RELEASED | — | API_STATE sul sistema S4H, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: FUGR ZNOVA_FI_POSTING e FUNC Z_NOVA_FI_POST_DOCUMENT: nessun chiamante statico. I due TTYP sono referenziati solo dal gruppo di funzioni. Chiamanti esterni (foglio di budget, middleware, RFC): non verificati.

**Righe lette**: znova_fi_posting.fugr.abap: 77 righe (main, TOP, UXX, U01; il modulo è alle righe 32-78 del file locale, 1-47 dell'include U01); TTYP ZNOVA_TT_ACCCR e ZNOVA_TT_ACCGL: metadati letti (rowType BAPIACCR09 e BAPIACGL09), file di 0 righe di sorgente.

## Cosa dice SAP

- **CR** — Cloudification Repository e API_STATE: FUNC BAPI_ACC_DOCUMENT_CHECK, BAPI_ACC_DOCUMENT_POST, BAPI_TRANSACTION_COMMIT; strutture BAPIACHE09, BAPIACGL09, BAPIACCR09, BAPIRET2. Release: API_STATE sul sistema S4H; dataset (proxy private_cloud, seconda e quinta tornata, release non dichiarata). Dice: BAPI_ACC_DOCUMENT_POST: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; dataset: C notToBeReleased -> I_JOURNALENTRYTP (A). BAPI_ACC_DOCUMENT_CHECK: C1=NOT_TO_BE_RELEASED, nessun successore. BAPI_TRANSACTION_COMMIT: C1=RELEASED (dataset: A released). BAPIACHE09/ACGL09/ACCR09: C1=NOT_RELEASED, non nel dataset. BAPIRET2: C1=RELEASED. Perché conta: Conflitto: l'ATC dà B («Usage of classic API», prio 3), il sistema e il dataset danno C/NOT_TO_BE_RELEASED. Nessun livello scelto in silenzio. (letto il 12/12/2026)
- **API_HUB** — BDEF I_JOURNALENTRYTP (AC-INT), dataset Cloudification Repository, sesta tornata. Release: S4CORE (dataset on_premise, release non dichiarata); API_STATE non letto sul sistema. Dice: I_JOURNALENTRYTP è released A (AC-INT). Campi modificabili e azioni non letti: il tool non espone le BDEF. Perché conta: È il successore di scrittura candidato per la registrazione e per la modifica di XBLNR; senza la lettura della BDEF in ADT la copertura è un'ipotesi. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 1 finding di altri check non Clean Core (prerequisiti SLIN) non conteggiato. Su FUGR nessun quick fix.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| FUGR ZNOVA_FI_POSTING (Z_NOVA_FI_POST_DOCUMENT) | Usage of APIs | Usage of classic API | 3 | 22 | no | CALL FUNCTION BAPI_ACC_DOCUMENT_CHECK: da sostituire con la EML sul BO (controllo senza registrazione: funzione Validate letta nella BDEF). |
| FUGR ZNOVA_FI_POSTING (Z_NOVA_FI_POST_DOCUMENT) | Usage of APIs | Usage of classic API | 3 | 32 | no | CALL FUNCTION BAPI_ACC_DOCUMENT_POST: da sostituire con MODIFY ENTITIES OF I_JournalEntryTP e COMMIT ENTITIES. |

## Ragionamento

**Fatti**: il codice scrive dati contabili con BAPI_ACC_DOCUMENT_POST e usa strutture BAPIAC* che il sistema dà come non rilasciate (C1=NOT_RELEASED). L'ATC Z_CLEAN_CORE misura B (due finding «Usage of classic API», prio 3); API_STATE del sistema dà alle due BAPI C1=NOT_TO_BE_RELEASED e il dataset del ricercatore C notToBeReleased con successore I_JOURNALENTRYTP (A). **Conflitto** fra ATC (B) e repository/API_STATE (C): scritto con le due fonti, il livello di partenza registrato è la misura ATC (B), nessun livello scelto in silenzio. I due TTYP non hanno ATC (tipo non eseguibile): Unknown, non D.

**Livello raggiungibile**: A, con EML su I_JournalEntryTP (released A, AC-INT, dataset), senza estensione su SAP BTP. Resta «to_confirm» dopo la revisione di A-02: la BDEF è letta (azione Post e funzione Validate coprono i campi usati da conti G/L e importi), ma OBJ_TYPE, OBJ_KEY, OBJ_SYS e ACC_PRINCIPLE non hanno parametro in Post e i campi realmente usati dal chiamante non sono noti.

**Strada**: DECISION_MATRIX — STANDARD_FIRST e ANY_TO_REMOVED non hanno evidenza (parità e uso non verificati); KEY_USER non si applica; adeguamento on-stack a livello A (riga 60) ha il successore rilasciato ed è la prima riga con i fatti completi; WRAPPER_CLASSIC (70) non regge perché la BAPI risulta NOT_TO_BE_RELEASED sul sistema, quindi non è una classic API documentata. Impegno e rischio alti perché scrive dati contabili. La strada dipende dalla decisione D-WRITE-API (strategia delle scritture) e da D-ABAP-CLOUD-TARGET.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BAPIACHE09-COMP_CODE | Post.CompanyCode | verificato; fonte: DDLS D_JOURNALENTRYPOSTPARAMETER |
| BAPIACHE09-DOC_DATE | Post.DocumentDate | verificato |
| BAPIACHE09-PSTNG_DATE | Post.PostingDate | verificato |
| BAPIACHE09-DOC_TYPE | Post.AccountingDocumentType | verificato |
| BAPIACHE09-HEADER_TXT | Post.AccountingDocumentHeaderText | verificato |
| BAPIACHE09-REF_DOC_NO | Post.DocumentReferenceID | verificato |
| BAPIACHE09-USERNAME | Post.CreatedByUser | verificato |
| BAPIACHE09-BUS_ACT | Post.BusinessTransactionType | verificato |
| BAPIACHE09-TRANS_DATE | Post.ExchangeRateDate | verificato |
| BAPIACHE09-FIS_PERIOD | Post.PostingFiscalPeriod | verificato |
| BAPIACHE09-VATDATE | Post.TaxReportingDate | verificato |
| BAPIACHE09-INVOICE_REC_DATE | Post.InvoiceReceiptDate | verificato |
| BAPIACHE09-TAX_CALC_DATE | Post.TaxDeterminationDate | verificato |
| BAPIACHE09-NEG_POSTNG | Post.IsNegativePosting | verificato |
| BAPIACHE09-LEDGER_GROUP | Post.LedgerGroup | verificato |
| BAPIACHE09-OBJ_TYPE/OBJ_KEY/OBJ_SYS | — nessun parametro | GAP; fonte: letture sul sistema A1 |
| BAPIACHE09-ACC_PRINCIPLE/CLOSINGSTEP/FULFILLDATE | — nessun parametro | GAP; fonte: letture sul sistema A1 |
| BAPIACHE09-FISC_YEAR | derivato da PostingDate/PostingFiscalPeriod | verificato (nessun parametro); fonte: letture sul sistema A1 |
| BAPIACGL09-ITEMNO_ACC | _GLItems.GLAccountLineItem | verificato; fonte: DDLS D_JOURNALENTRYPOSTGLITEMP |
| BAPIACGL09-GL_ACCOUNT | _GLItems.GLAccount | verificato |
| BAPIACGL09-ITEM_TEXT | _GLItems.DocumentItemText | verificato |
| BAPIACGL09-ALLOC_NMBR | _GLItems.AssignmentReference | verificato |
| BAPIACGL09-COSTCENTER/PROFIT_CTR | _GLItems.CostCenter/ProfitCenter | verificato |
| BAPIACGL09-TAX_CODE/PLANT/QUANTITY/BASE_UOM | _GLItems.TaxCode/Plant/Quantity/BaseUnit | verificato |
| BAPIACGL09-ORDERID/WBS_ELEMENT/VALUE_DATE/FUNC_AREA | _GLItems.OrderID/WBSElement/ValueDate/FunctionalArea | verificato |
| BAPIACGL09-MATERIAL | _GLItems.Material (matnr40) | verificato |
| BAPIACCR09-ITEMNO_ACC | _GLItems (riga padre) → _CurrencyAmount | verificato; fonte: DDLS D_JOURNALENTRYPOSTCURRENCYAMTP |
| BAPIACCR09-CURR_TYPE | _CurrencyAmount.CurrencyRole | verificato |
| BAPIACCR09-CURRENCY | _CurrencyAmount.Currency | verificato |
| BAPIACCR09-AMT_DOCCUR | _CurrencyAmount.JournalEntryItemAmount | verificato |
| BAPIACCR09-EXCH_RATE | _CurrencyAmount.ExchangeRate | verificato |
| BAPIACCR09-AMT_BASE/TAX_AMT/DISC_BASE | _CurrencyAmount.TaxBaseAmount/TaxAmount/CashDiscountBaseAmount | verificato |
| IV_TEST (BAPI_ACC_DOCUMENT_CHECK) | funzione Validate | verificato; fonte: BDEF I_JOURNALENTRYTP |
| BAPI_TRANSACTION_COMMIT | COMMIT ENTITIES | pratica RAP, non letta |
| EV_OBJ_KEY (AWKEY) | chiave tornata dopo COMMIT (CompanyCode+FiscalYear+AccountingDocument, late numbering) | da ricostruire e confrontare; fonte: letture sul sistema A1 |

**Tecnica**: On-stack livello A: riscrittura con EML (azione Post con MODIFY ENTITIES e COMMIT ENTITIES, funzione Validate per la prova) sul business object rilasciato I_JournalEntryTP; la BDEF è letta · I tipi tabella ZNOVA_TT_ACCGL/ACCCR e le strutture BAPIAC* escono dall'interfaccia: i chiamanti passano al nuovo tipo · Nessun wrapper: la BAPI non è un'API classica documentata (NOT_TO_BE_RELEASED sul sistema) · Se la funzione è chiamata da fuori (RFC) l'interfaccia va sostituita con un servizio rilasciato (remote enablement non letto)

**Stima dell'impegno**: 4-8.5 giorni persona, confidenza bassa. La stima conferma che l'impegno è alto: la BDEF è letta ma restano campi senza parametro, i chiamanti sono sconosciuti e si scrivono dati contabili; l'alto impegno non abbassa il livello A.

**Revisione di A-02** (12/12/2026): da confermare; piano corretto. BDEF I_JournalEntryTP (C1 RELEASED) letta: azione statica Post e funzione Validate con parametro D_JournalEntryPostParameter; la mappa BAPIACHE09/BAPIACGL09/BAPIACCR09 → Post/_GLItems/_CurrencyAmount è completa per i campi usati da conti G/L e importi. Validate sostituisce BAPI_ACC_DOCUMENT_CHECK.

Rettifica dopo la revisione di A-02: (1) il passo di lettura della BDEF è già fatto: resta la sola chiusura di D-WRITE-API (0,25-0,5 giorni persona); (2) il codice non usa un CREATE ma l'azione statica Post, con parametro D_JournalEntryPostParameter (righe G/L e importi per valuta nelle sue parti); (3) il gap «nessun equivalente di BAPI_ACC_DOCUMENT_CHECK» è chiuso: la funzione Validate prende lo stesso parametro e sostituisce la modalità di prova (la modalità di prova non è più ROLLBACK ENTITIES); (4) la chiave del documento (società, esercizio, numero) si ottiene dopo COMMIT ENTITIES con CONVERT KEY perché la numerazione è tardiva, e AWKEY va ricostruita nel formato di oggi e confrontata con il valore della BAPI; (5) BAPIACGL09-MATERIAL corrisponde a Material di tipo matnr40; (6) i tipi tabella ZNOVA_TT_ACCGL e ZNOVA_TT_ACCCR sono sostituiti da TABLE FOR ACTION IMPORT i_journalentrytp~post e si cancellano con il gruppo di funzioni dopo il passaggio dei chiamanti; (7) impegno 0,25-0,5 + 3-5,5 + 0,5-2 + 0,25-0,5 = 4-8,5 giorni persona (era 4,25-9).

**Da verificare**: Vuoto reale: BAPIACHE09-OBJ_TYPE, OBJ_KEY, OBJ_SYS, ACC_PRINCIPLE (e FISC_YEAR, CLOSINGSTEP, FULFILLDATE) non hanno parametro in Post; EV_OBJ_KEY (AWKEY) cambia origine. Va verificato quali campi passa il chiamante (foglio di budget, fuori perimetro) e il remote enablement; impegno 0,5-1 pd (incluso nel passo 3).

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: EML su I_JournalEntryTP (livello A)

Riscrivere la registrazione con MODIFY ENTITIES/COMMIT ENTITIES sul BO rilasciato; i tipi BAPIAC* e i due TTYP escono dall'interfaccia.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRYTP released A (AC-INT), dataset Cloudification Repository, sesta tornata; livello A con ABAP Cloud. |
| impegno | 1 | Stima qualitativa dell'analisi (ipotesi): impegno alto; BDEF da leggere, mappa campi da costruire, interfaccia (tipi) da cambiare per i chiamanti. |
| rischio | 2 | Stima qualitativa dell'analisi (ipotesi): rischio alto; scrive dati contabili e la copertura dei campi del BO è una supposizione. |
| impatto sul business | 3 | Ipotesi: stessa funzione di business e stesso LUW (dati locali S/4); impatto sui chiamanti non letti (foglio di budget/middleware). |
| dipendenze e prerequisiti | 2 | Fatto: dipende da D-WRITE-API e D-ABAP-CLOUD-TARGET (aperte) e dalla lettura della BDEF in ADT. |
| sostenibilità negli upgrade | 5 | Cosa dice SAP: BO rilasciato A, successore previsto dalle API di rilascio; nessun oggetto non rilasciato resta. |
| costo | 1 | Ipotesi: segue l'impegno alto. |

### On-stack livello B: mantenere le BAPI come API classiche (livello B)

Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta). Non dimostrato: la BAPI è B per l'ATC ma NOT_TO_BE_RELEASED/C per API_STATE e dataset (conflitto aperto).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 3 | Ipotesi: B solo se il conflitto si chiude a favore dell'ATC; oggi API_STATE e dataset danno C. |
| impegno | 5 | Fatto: nessun cambiamento di codice. |
| rischio | 3 | Ipotesi: la BAPI funziona già, ma il livello B non è provato e potrebbe risultare C. |
| impatto sul business | 5 | Fatto: nessun cambiamento per i chiamanti. |
| dipendenze e prerequisiti | 4 | Fatto: nessuna dipendenza nuova; resta da chiudere il conflitto con Basis/SAP. |
| sostenibilità negli upgrade | 2 | Cosa dice SAP: le BAPI risultano notToBeReleased con successore I_JOURNALENTRYTP: rischio che spariscano nelle release future. |
| costo | 5 | Ipotesi: costo nullo oggi. |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire la registrazione contabile fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). La BAPI e il BO restano comunque nel S/4 locale.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 4 | Ipotesi: A raggiungibile anche side-by-side; nessun servizio rilasciato né destinazione letti in questa analisi. |
| impegno | 1 | Ipotesi: riscrittura completa, servizio rilasciato di lettura/scrittura e connessione di destinazione da costruire. |
| rischio | 2 | Ipotesi: replica o chiamata remota dei dati contabili locali, consistenza da garantire. |
| impatto sul business | 2 | Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). |
| dipendenze e prerequisiti | 1 | Ipotesi: richiede SAP BTP, destinazione e servizi rilasciati; nessuno di questi è stato letto. |
| sostenibilità negli upgrade | 4 | Ipotesi: gli oggetti BTP seguono il ciclo cloud di SAP. |
| costo | 1 | Ipotesi: costo di piattaforma e di sviluppo oltre a quello della riscrittura. |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata: nessuna app SAP verificata che registri accantonamenti da un foglio di budget con parità approvata. Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_FI_POSTING (BAPI_ACC_DOCUMENT_POST): nessuna funzione SAP standard verificata che copra la registrazione degli accantonamenti con parità approvata (ricerca fino alla settima tornata); si scriverebbe «non verificato».
- **Key User on-stack**: Non applicabile a Z_NOVA_FI_POST_DOCUMENT: è logica di registrazione dati, non un'estensione di campo, UI o form.
- **Side-by-side su SAP BTP**: Per ZNOVA_FI_POSTING (registra su dati locali con BAPI_ACC_DOCUMENT_POST): fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Nessun servizio rilasciato di registrazione né destinazione letti; nessun requisito indipendente (utenti non SAP, hub multi-sistema).
- **Ibrido**: Per ZNOVA_FI_POSTING: nessuna divisione fra parte on-stack e parte side-by-side nella funzione di registrazione.
- **Wrapper**: Non regge: BAPI_ACC_DOCUMENT_POST e _CHECK risultano NOT_TO_BE_RELEASED (C1) sul sistema, non API classiche documentate; esiste un successore rilasciato (I_JOURNALENTRYTP).
- **Livello B**: Per ZNOVA_FI_POSTING: non primario: A è raggiungibile; e il B non è dimostrato per il conflitto ATC/repository.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_FI_POSTING; dati d'uso non disponibili.

## Decisione comune

La strada dipende da due decisioni comuni (docs/program/decisions.json), entrambe aperte: **D-WRITE-API** (strategia per le scritture sui dati SAP: EML sul BO rilasciato dopo la lettura delle BDEF, o API classica solo senza conflitto) e **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione e language version). L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP»; va in una wave dopo di esse.

## Dubbi

- Campi senza parametro in Post (OBJ_TYPE, OBJ_KEY, OBJ_SYS, ACC_PRINCIPLE, FISC_YEAR, CLOSINGSTEP, FULFILLDATE): da verificare con il chiamante, fuori perimetro. Per i campi dei conti G/L e degli importi la copertura è letta nella BDEF.
- Conflitto ATC/repository sulle BAPI: aperto.
- TTYP ZNOVA_TT_ACCCR/ACCGL: ATC non eseguibile sui tipi.
- Chiamanti esterni e remote enablement: non verificati (il commento dice «foglio di budget»).
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Revisione A-02: Vuoto reale: BAPIACHE09-OBJ_TYPE, OBJ_KEY, OBJ_SYS, ACC_PRINCIPLE (e FISC_YEAR, CLOSINGSTEP, FULFILLDATE) non hanno parametro in Post; EV_OBJ_KEY (AWKEY) cambia origine. Va verificato quali campi passa il chiamante (foglio di budget, fuori perimetro) e il remote enablement; impegno 0,5-1 pd (incluso nel passo 3).

## Stima dell'impegno

- **Impegno**: 4-8.5 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: bassa.
- **Da cosa dipende**: tre oggetti, 77 righe di codice; la BDEF di I_JournalEntryTP è letta (azione Post e funzione Validate), restano da chiudere i campi senza parametro e i chiamanti sconosciuti, e le regole di controllo si provano solo a runtime: intervallo largo e confidenza bassa. Dipendenze: D-WRITE-API, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Si chiude D-WRITE-API (la BDEF di I_JournalEntryTP è già letta), si scrive una classe nel package cloud che registra con l'azione Post (MODIFY ENTITIES e COMMIT ENTITIES) e controlla con la funzione Validate, si portano i chiamanti alla classe e si cancellano il gruppo di funzioni e i due tipi tabella.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: NONE (non c'è un'interfaccia utente da sostituire: cambia solo l'interfaccia di programmazione della registrazione (da BAPI a EML)).

- Passo 1 (organizzativo): Chiudere D-WRITE-API: BDEF di I_JournalEntryTP già letta, restano i campi usati dal chiamante — 0.25-0.5 giorni persona. nessun codice: BDEF già letta; si chiudono con il chiamante i campi senza parametro (OBJ_TYPE, OBJ_KEY, OBJ_SYS, ACC_PRINCIPLE) e il remote enablement.
- Passo 2: Classe ZCL_NOVA_FI_POST_DOC con azione Post e funzione Validate di I_JournalEntryTP al posto delle due BAPI — 3-5.5 giorni persona. una classe di circa 50 righe, la mappa dei campi già letta, la gestione di failed e reported, la ricostruzione di AWKEY, quattro casi di test con confronto contabile; la scrittura di dati contabili richiede cautela e le regole di controllo si provano solo a runtime.
- Passo 3 (organizzativo): Portare i chiamanti dalla funzione alla classe — 0.5-2 giorni persona. nessun chiamante statico: il numero dei chiamanti esterni è sconosciuto; da mezza giornata (un solo chiamante) a due giorni (più chiamanti o un servizio RFC).
- Passo 4 (organizzativo): Cancellare il gruppo di funzioni e i due tipi tabella — 0.25-0.5 giorni persona. tre oggetti da cancellare e un trasporto, senza riscrittura.

**Punti aperti del piano**:
- Nome del componente dei parametri (%param), dell'entità e dei campi usati nel codice proposto: da confermare in ADT sulla BDEF letta
- Funzione Validate: letta nella BDEF; la forma EML di invocazione (le funzioni si invocano con READ ENTITIES) da confermare in ADT
- Nome del test double della EML per i test unitari: non verificato
- Chiamanti esterni e remote enablement della funzione: non verificati
- Ordine di composizione di AWKEY e campi di BAPIACHE09 realmente usati: da confrontare con il valore prodotto oggi dalla BAPI

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
