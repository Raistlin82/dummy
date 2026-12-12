# Dossier — unità ZNOVA_OB_EDI_EXPORT

- **Unità**: ZNOVA_OB_EDI_EXPORT
- **Oggetti**: PROG ZNOVA_OB_EDI_EXPORT; FUGR ZNOVA_OB_EDI; CLAS ZCL_NOVA_OB_EDI_MAPPER; INTF ZIF_NOVA_OB_EDI_FORMAT; TABL ZNOVA_OBEDILOG
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Portale spento dal 31/01/2019 (dichiarato dal sorgente).
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

> Rettifica dopo la revisione di A-02: la mappa di KONV è corretta: KNUMV non è un elemento «PricingDocument» delle viste PricingElement; la chiave è SalesDocument (la vista unisce per SalesDocumentCondition), KPOSN → SalesDocumentItem, la posizione 000000 è solo in I_SalesDocumentPricingElement. Restano un vuoto per KONP e A004 (nessun successore per A004) e per la consegna del file al posto di GUI_DOWNLOAD, da fare solo se l'uso fosse confermato.

## Analisi funzionale

- **Processo di business**: Produzione del catalogo prezzi in formato EDI per il portale del gruppo d'acquisto (prima versione 2006-05-02): il report chiama Z_NOVA_OB_EDI_BUILD (legge le condizioni prezzo A004+KONP per il tipo condizione scelto, default PR00, fino a 5000 righe, e le trasforma in record da 80 caratteri con ZCL_NOVA_OB_EDI_MAPPER) e Z_NOVA_OB_EDI_SEND (scrive il file con GUI_DOWNLOAD, default C:\temp\catalogue.txt, e registra l'esito in ZNOVA_OBEDILOG). Legge anche fino a 100 righe KONV di tipo ZPOR e ne stampa solo il conteggio: nessuna riga entra nel catalogo.
- **Chi la usa**: Segnale di non uso dichiarato dal sorgente: «2019-01-31 portal switched off (do not schedule)». Utenti e owner di business: non letti.
- **Quando**: Era un'esecuzione manuale (GUI_DOWNLOAD richiede il PC locale: non gira in background); oggi, secondo il commento, non va schedulato.
- **Impatti**: Se confermato non usato, il ritiro toglie 5 oggetti (report, gruppo di funzioni con 2 moduli, classe, interfaccia, tabella di log); ZNOVA_OBEDILOG contiene un log storico delle esecuzioni (contenuto non letto: dati da conservare?).

## Codice e where-used

**Struttura**
- PROG ZNOVA_OB_EDI_EXPORT (37 righe): PARAMETERS P_KSCHL (PR00) e P_FILE; chiama Z_NOVA_OB_EDI_BUILD (r.19), SELECT knumv, kposn, kbetr FROM konv WHERE kschl = 'ZPOR' UP TO 100 ROWS (r.26-30), WRITE del conteggio (r.31-32), Z_NOVA_OB_EDI_SEND (r.35).
- FUGR ZNOVA_OB_EDI (88 righe): Z_NOVA_OB_EDI_BUILD (SELECT p~matnr, k~kbetr FROM a004 AS p INNER JOIN konp AS k ON k~knumh = p~knumh WHERE kschl e datbi >= sy-datum UP TO 5000 ROWS; per ogni riga ZIF_NOVA_OB_EDI_FORMAT->MAP_PRICE) e Z_NOVA_OB_EDI_SEND (GUI_DOWNLOAD filetype ASC, INSERT znova_obedilog con sent_on, sent_by, records, rc).
- CLAS ZCL_NOVA_OB_EDI_MAPPER (20 righe): MAP_PRICE costruisce il record: 'P' + matnr a 18 caratteri + prezzo a 15 (WRITE … NO-GROUPING).
- INTF ZIF_NOVA_OB_EDI_FORMAT (10 righe): record di 80 caratteri, metodo MAP_PRICE.
- TABL ZNOVA_OBEDILOG: chiave MANDT, SENT_ON (DATS), SENT_BY (CHAR 12); campi RECORDS e RC (INT4); classe di consegna A.

**Tabelle lette**: KONV, A004, KONP. **Scritte**: ZNOVA_OBEDILOG. **Chiamate**: GUI_DOWNLOAD. **Dynpro/Native SQL/batch input**: nessuno.

**Where-used** (statico): PROG → Z_NOVA_OB_EDI_BUILD e Z_NOVA_OB_EDI_SEND; FUGR → CLAS, INTF, TABL; nessun chiamante fuori dai package ZNOVA*. **Cloni**: nessun indizio di copia da oggetti SAP.

- **Righe lette**: 168
- **Chiamanti**: PROG ZNOVA_OB_EDI_EXPORT → Z_NOVA_OB_EDI_BUILD / Z_NOVA_OB_EDI_SEND (interno); nessun chiamante esterno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| FUNC GUI_DOWNLOAD | scrittura del file sul PC (Z_NOVA_OB_EDI_SEND, r.14 dell'include U02) | C0, C1 = NOT_RELEASED; dataset: B classicAPI | — | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset SAP/abap-atc-cr-cv-s4hc — ATC: Usage of classic API (B, prio 3); nessun conflitto |
| TABL A004 | SELECT … JOIN KONP (BUILD, r.16) | C0, C1, C3 = NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: non trovata — nessun successore letto |
| TABL KONP | JOIN con A004 (BUILD, r.17) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_SLSPRCGCONDITIONRECORD | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: KONP → I_SLSPRCGCONDITIONRECORD — nessun conflitto |
| TABL KONV | SELECT … WHERE kschl = ZPOR UP TO 100 ROWS (PROG r.27) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED; dataset: C notToBeReleased | I_SLSPRCGCONDITIONRECORD (condition record); per le condizioni del documento le viste PricingElement | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset — nessun conflitto |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SALESDOCITEMPRICINGELEMENT.SalesDocument | verificato; su I_SALESDOCUMENTPRICINGELEMENT chiave SalesDocument |
| KONV-KPOSN | I_SALESDOCITEMPRICINGELEMENT.SalesDocumentItem | verificato |
| KONV-KBETR | I_SALESDOCITEMPRICINGELEMENT.ConditionRateValue | verificato (ConditionRateAmount per i tassi in importo) |
| KONV-KSCHL | I_SALESDOCITEMPRICINGELEMENT.ConditionType | verificato |
| KONP-KNUMH, KONP-KBETR; A004-MATNR/KSCHL/DATBI/KNUMH | I_SLSPRCGCONDITIONRECORD (elementi non mappati) | gap: mappa non completata, A004 senza successore (C1 NOT_RELEASED) |

**Mappa campo per campo corretta dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SalesDocItemPricingElement.SalesDocument | la vista unisce per SalesDocumentCondition: la chiave è SalesDocument, non esiste un elemento PricingDocument (review/DDLS-I_SALESDOCITEMPRICINGELEMENT.txt r.26-36) |
| KONV-KPOSN | SalesDocumentItem (r.38) | la posizione 000000 (testata) è solo in I_SalesDocumentPricingElement (r.28 della vista di testata) |
| KONV-KSCHL | ConditionType | verificato |
| KONV-KBETR | ConditionRateValue (r.52) / ConditionRateAmount (r.109) | verificato |
| KONV-KWERT | ConditionAmount (r.79) | verificato |
| KONV-KINAK | ConditionInactiveReason (r.86; iniziale = attiva) | verificato |
| KONP-KNUMH, KONP-KBETR; A004-MATNR/KSCHL/DATBI/KNUMH | I_SlsPrcgConditionRecord (elementi non mappati) | gap: A004 senza successore (C1 NOT_RELEASED); solo se l'uso fosse confermato |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), pre-check CL_S4_CHECKS_PRICING, nota 2188735: community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 · letto il 2026-12-12. Dice: I dati di pricing sono in PRCD_ELEMENTS; KONV e PRCD_ELEMENTS sono C notToBeReleased (dataset); SAP Learning: KONV resta come struttura di comunicazione. ID 2025 non verificato. Perché conta: Le letture e gli UPDATE su KONV non sono il modo rilasciato di accedere alle condizioni del documento.
- **CR** — Cloudification Repository / API Release State, KONV, KONP, A004, GUI_DOWNLOAD · stato: KONV, KONP: C1 NOT_TO_BE_RELEASED -> I_SLSPRCGCONDITIONRECORD; A004: NOT_RELEASED senza successore; GUI_DOWNLOAD: B classicAPI · successore: I_SLSPRCGCONDITIONRECORD · letto il 2026-12-12. Dice: API_STATE sul sistema S4H e dataset (quinta tornata): KONV e KONP notToBeReleased C con successore CDS; A004 non nel dataset; GUI_DOWNLOAD B. Perché conta: Spiegano i finding; il successore funzionale per le condizioni del documento sono le viste PricingElement.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach: marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ (nota 3578329 citata, testo non letto) · letto il 2026-12-12. Dice: Livello A = rilasciato / ABAP Cloud; livello B = API classiche (per esempio IDoc o ALV Grid); livello C = oggetti interni SAP; livello D = nessuna API. Perché conta: Definisce i quattro livelli e dice che il livello B è ammesso on-premise come ripiego.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 2 | no | KONV (PROG r.27) e KONP (FUGR r.17): vista rilasciata; solo se l'uso fosse confermato. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | 1 | no | A004 (FUGR r.16): nessun successore letto. |
| Usage of APIs | Usage of classic API | 3 | 1 | no | GUI_DOWNLOAD (FUGR r.14): API classica (B); nessun sostituto rilasciato verificato. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_OB_EDI_EXPORT | 27 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | FROM konv → viste PricingElement (solo se l'uso fosse confermato; il risultato è comunque solo un conteggio). |
| FUGR ZNOVA_OB_EDI | 16 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | FROM a004: nessun successore letto. |
| FUGR ZNOVA_OB_EDI | 17 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | JOIN konp → I_SLSPRCGCONDITIONRECORD. |
| FUGR ZNOVA_OB_EDI | 14 | Usage of APIs | Usage of classic API | 3 | no | CALL FUNCTION GUI_DOWNLOAD (include U02): API classica B. |

4 finding Clean Core (PROG 1, FUGR 3), 11 di altri check non conteggiati (SLIN, ORDER BY su cluster/pool A004 e KONV con quick fix, buffer, CURRENCY nella WRITE del mapper, testi). CLAS, INTF e TABL: 0 finding Clean Core (A). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) il sorgente dichiara «2019-01-31 portal switched off (do not schedule)»: segnale di non uso dichiarato, non prova; (2) GUI_DOWNLOAD richiede il PC locale e il default C:\temp\catalogue.txt: lo strumento non è eseguibile in background; (3) il report legge KONV (ZPOR) solo per stampare un conteggio: nessun dato entra nel catalogo; (4) 4 finding Clean Core (C su A004, KONP, KONV; B su GUI_DOWNLOAD); (5) nessun chiamante fuori dall'unità; l'assenza di chiamanti statici è normale in questo perimetro e non conta come segnale. La matrice sul livello non porta a una strada di adeguamento: portare 5 oggetti al livello A (viste PricingElement, I_SLSPRCGCONDITIONRECORD, altro canale per il file) avrebbe senso solo se il portale fosse ancora in uso, e il sorgente dice di no. Strada: ANY_TO_REMOVED, candidata alla verifica nel programma di decommissioning, che controlla l'uso e il contenuto di ZNOVA_OBEDILOG prima di togliere. L'adeguamento resta la strada alternativa se la verifica mostrasse uso.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Portale spento dal 31/01/2019 (dichiarato dal sorgente). Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel programma di decommissioning: segnale di non uso dichiarato dal sorgente (portale spento il 31/01/2019). Non è una prova: i dati d'uso non sono stati letti.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: KONV/KONP/A004 con le viste CDS rilasciate (mappa da completare), file consegnato con un altro canale al posto di GUI_DOWNLOAD, nuova UI al posto dei WRITE e dei PARAMETERS.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: KONV/KONP hanno successori rilasciati (viste PricingElement, I_SLSPRCGCONDITIONRECORD); A004 e GUI_DOWNLOAD senza successore rilasciato verificato: ipotesi che A sia raggiungibile. |
| Impegno | 2 | Fatto: 5 oggetti, 4 finding Clean Core, mappa A004/KONP non completata; ipotesi: serve un canale per il file. |
| Rischio | 3 | Ipotesi: il portale è spento per il sorgente, quindi poco rischio funzionale, ma il formato a 80 caratteri e il contenuto del log non sono validati. |
| Impatto sul business | 2 | Fatto: il portale è dichiarato spento dal 2019; investire sarebbe sproporzionato (segnale di non uso). |
| Dipendenze e prerequisiti | 2 | Fatto: richiede la decisione D-OBSOLETE-DECOM e un package ABAP Cloud (D-ABAP-CLOUD-TARGET non elenca questa unità: ipotesi). |
| Sostenibilità negli upgrade | 4 | Cosa dice SAP: le viste successore sono rilasciate; ipotesi sul canale del file. |
| Costo | 2 | Ipotesi: costo medio per un oggetto dichiarato non usato. |

Pro:
- livello A possibile se servisse

Contro:
- sproporzionato rispetto al segnale di non uso
- canale del file non esaminato

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZNOVA_OB_EDI_EXPORT su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZNOVA_OB_EDI_EXPORT senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZNOVA_OB_EDI_EXPORT. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZNOVA_OB_EDI_EXPORT. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZNOVA_OB_EDI_EXPORT. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZNOVA_OB_EDI_EXPORT. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZNOVA_OB_EDI_EXPORT. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_EDI_EXPORT: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_EDI_EXPORT: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_EDI_EXPORT: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Mappa A004/KONP → I_SLSPRCGCONDITIONRECORD non completata (oggetto candidato al ritiro); A004 senza successore in API_STATE. — Da fare solo se la verifica d'uso mostra uso.
- Contenuto di ZNOVA_OBEDILOG (dati da conservare?): non letto. — Lettura dei dati della tabella prima del ritiro (decommissioning).
- ID dei Simplification Item 2025 (KONV) e testo delle note 2188735/2267306: non verificati. — Lettura del PDF SIMPL_OP2025 o delle note con credenziali SAP.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (portale spento dal 31/01/2019, dichiarato dal sorgente). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

