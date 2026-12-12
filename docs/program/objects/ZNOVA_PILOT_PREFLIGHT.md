# Dossier — unità ZNOVA_PILOT_PREFLIGHT

- **Unità**: ZNOVA_PILOT_PREFLIGHT
- **Oggetti**: PROG ZNOVA_PILOT_PREFLIGHT
- **Package**: ZNOVA_TOOLS
- **Livello oggi → raggiungibile**: C → A (da confermare)
- **Strada**: adeguamento on-stack a livello A con API rilasciate; in wave dopo D-NOVA-TOOLS (dipende anche da D-CLASSIC-REPORT-UI e D-ABAP-CLOUD-TARGET)
- **Revisione A-02**: DA CONFERMARE, 12/12/2026: TADIR per i package cliente ha un successore rilasciato letto (I_CustABAPObjDirectoryEntry, C1 rilasciata, elementi letti); per l'esistenza di oggetti SAP (tabelle, viste CDS, funzioni) ci sono API rilasciate (XCO_CP_ABAP_REPOSITORY e CL_ABAP_TYPEDESCR, rilasciate); I_ABAPObjectDirectoryEntry non è rilasciata.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_TOOLS.md

> Rettifica dopo la revisione di A-02: (1) non è più un caso singolo: dipende da D-NOVA-TOOLS, D-CLASSIC-REPORT-UI e D-ABAP-CLOUD-TARGET; (2) la vista successore di TADIR è letta (I_CustABAPObjDirectoryEntry, C1 rilasciata) con la mappa PGMID, OBJECT, OBJ_NAME, DEVCLASS → ABAPObjectCategory, ABAPObjectType, ABAPObject, ABAPPackage, ma contiene solo i package cliente; (3) il controllo delle funzioni non si toglie (cambierebbe il comportamento): l'esistenza del modulo si controlla con XCO_CP_ABAP_REPOSITORY (rilasciata); (4) TABCLASS e VIEWREF restano senza successore: o si riduce il controllo all'esistenza (scelta del team Nova in D-NOVA-TOOLS) o si tiene un wrapper isolato; (5) impegno per passo: 0,25-0,5; 0,5-1; 0,25-0,5; 0,25-0,5; 0,25-0,5; 1-2,5; 0,25-0,5 (totale invariato 2,75-6).

## Analisi funzionale

- **Processo di business**: Strumento del pilota Nova WOLF (preflight): prima di caricare gli oggetti Acme, controlla che gli oggetti SAP referenziati dal loro codice esistano sulla release S/4HANA e mostra l'oggetto sostitutivo (DD02L-VIEWREF) delle tabelle che lo hanno. Controlla 30 voci: 20 tabelle (TABL), 6 funzioni (FUNC) e 4 viste CDS (DDLS); alla fine elenca gli oggetti già presenti per package ZNOVA*. Non è un'applicazione di business.
- **Chi la usa**: Il team Nova, lanciandolo a mano. Utenti: non letti (ipotesi: pochi, interni).
- **Quando**: Una volta, prima del caricamento degli oggetti del pilota («load this report first», dal commento del sorgente).
- **Impatti**: Se non gira non c'è nessun impatto su dati o processi di business. PRCD_ELEMENTS, MATDOC e ACDOCA compaiono solo come stringhe, mai in SQL.

## Codice e where-used

**Struttura** (PROG ZNOVA_PILOT_PREFLIGHT, 94 righe): tabella GT_CHECKS di 30 voci (VALUE #, r.22-42); LOOP con CASE per tipo (r.44-79): TABL → SELECT SINGLE tabname, tabclass, viewref FROM dd02l WHERE tabname e as4local = 'A' (r.47-51); FUNC → SELECT COUNT(*) FROM tfdir WHERE funcname (r.59-60); DDLS → SELECT COUNT(*) FROM tadir WHERE pgmid = 'R3TR' AND object = 'DDLS' AND obj_name (r.68-71); poi riepilogo dei mancanti (r.81-82) e SELECT devclass, COUNT(*) FROM tadir WHERE pgmid = 'R3TR' AND devclass LIKE 'ZNOVA%' GROUP BY devclass (r.85-91) con WRITE per package.

**Tabelle lette**: DD02L (campi TABNAME, TABCLASS, VIEWREF, AS4LOCAL), TFDIR (FUNCNAME), TADIR (PGMID, OBJECT, OBJ_NAME, DEVCLASS). **Scritte**: nessuna. **Chiamate**: nessuna funzione o classe; nessun Native SQL, nessuna chiamata dinamica; interfaccia: liste WRITE, nessuna schermata di selezione.

**Where-used**: nessun chiamante statico (si lancia a mano). **Cloni**: nessun indizio di copia da un oggetto SAP (clones.md).

- **Righe lette**: 94
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL DD02L | SELECT SINGLE tabname, tabclass, viewref (r.47-51) | C0, C1, C3 = NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: non trovata — nessun conflitto; nessun successore letto |
| TABL TFDIR | SELECT COUNT(*) per nome funzione (r.59) | C0, C1, C3 = NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: non trovata — nessun conflitto; nessun successore letto |
| TABL TADIR | SELECT COUNT(*) per DDLS (r.68) e SELECT … GROUP BY devclass (r.86) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_CUSTABAPOBJDIRECTORYENTRY | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: TADIR C notToBeReleased → I_CUSTABAPOBJDIRECTORYENTRY — nessun conflitto; stato del CDS e campi non letti |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| DD02L-TABNAME | nessun successore letto (gap) | RTTI CL_ABAP_TYPEDESCR per l'esistenza: ipotesi |
| DD02L-TABCLASS | nessun successore letto (gap) |  |
| DD02L-VIEWREF | nessun successore letto (gap) | oggetto sostitutivo della tabella: nessuna API rilasciata trovata |
| DD02L-AS4LOCAL | nessun successore letto (gap) | filtro sulla versione attiva |
| TFDIR-FUNCNAME | nessun successore letto (gap) | DD02L e TFDIR non sono nel dataset; non è prova di assenza |
| TADIR-PGMID | I_CUSTABAPOBJDIRECTORYENTRY (elemento non letto) | successore da API_STATE; elementi della vista non letti |
| TADIR-OBJECT | I_CUSTABAPOBJDIRECTORYENTRY (elemento non letto) |  |
| TADIR-OBJ_NAME | I_CUSTABAPOBJDIRECTORYENTRY (elemento non letto) |  |
| TADIR-DEVCLASS | I_CUSTABAPOBJDIRECTORYENTRY (elemento non letto) |  |

**Mappa campo per campo dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Stato |
|---|---|---|
| TADIR-PGMID | I_CustABAPObjDirectoryEntry.ABAPObjectCategory | verificato (review/DDLS-I_CUSTABAPOBJDIRECTORYENTRY.txt) |
| TADIR-OBJECT | I_CustABAPObjDirectoryEntry.ABAPObjectType | verificato |
| TADIR-OBJ_NAME | I_CustABAPObjDirectoryEntry.ABAPObject | verificato |
| TADIR-DEVCLASS | I_CustABAPObjDirectoryEntry.ABAPPackage | verificato, solo package cliente |
| TADIR (oggetti SAP, R3TR DDLS) | XCO_CP_ABAP_REPOSITORY (esistenza) | API rilasciata, comportamento non provato |
| DD02L-TABNAME / AS4LOCAL | XCO_CP_ABAP_REPOSITORY o CL_ABAP_TYPEDESCR=>DESCRIBE_BY_NAME | API rilasciata, prova a runtime (review/API_STATE-CLAS-CL_ABAP_TYPEDESCR.json) |
| DD02L-TABCLASS | nessun elemento rilasciato | VUOTO REALE (review/summary.md, punto 15) |
| DD02L-VIEWREF | nessun elemento rilasciato | VUOTO REALE |
| TFDIR-FUNCNAME | XCO_CP_ABAP_REPOSITORY (esistenza del modulo) | API rilasciata, non provata |

## Cosa dice SAP

- **CR** — Cloudification Repository / API Release State, TADIR · stato: C1 NOT_TO_BE_RELEASED -> I_CUSTABAPOBJDIRECTORYENTRY · successore: I_CUSTABAPOBJDIRECTORYENTRY · letto il 2026-12-12. Dice: API_STATE sul sistema S4H e dataset (quinta tornata): TADIR è notToBeReleased livello C con successore CDS I_CUSTABAPOBJDIRECTORYENTRY. Stato di rilascio ed elementi del CDS non letti. Perché conta: Spiega i 2 finding con successore e la strada di correzione per la parte TADIR.
- **CR** — Cloudification Repository / API Release State, DD02L e TFDIR · stato: C0/C1/C3 NOT_RELEASED, nessun successore · letto il 2026-12-12. Dice: API_STATE sul sistema: non rilasciate e senza successore; non presenti nel dataset del ricercatore (non è prova di assenza). Perché conta: Senza un successore verificato per DD02L e TFDIR la matrice dà ricerca.
- **CR** — Cloudification Repository, CL_ABAP_TYPEDESCR · stato: A released (dataset) · letto il 2026-12-12. Dice: Classe RTTI rilasciata (dataset on_premise, sesta tornata). Perché conta: Candidata (ipotesi) per il solo controllo di esistenza di una tabella o di un tipo; non copre VIEWREF né le funzioni.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach: marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ (nota 3578329 citata, testo non letto) · letto il 2026-12-12. Dice: Livello A = rilasciato / ABAP Cloud; livello B = API classiche (per esempio IDoc o ALV Grid); livello C = oggetti interni SAP; livello D = nessuna API. Perché conta: Definisce i quattro livelli e dice che il livello B è ammesso on-premise come ripiego.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (stessa pagina) · letto il 2026-12-12. Dice: «reports are no longer part of ABAP Cloud»; successori: app Fiori (RAP) e application job. Perché conta: Un report con WRITE o dynpro non è ABAP Cloud: il livello A chiede un'interfaccia nuova.
- **GUIDE** — abap2UI5: github.com/abap2UI5/abap2UI5 · letto il 2026-12-12. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed»; licenza MIT; CI su ABAP standard e ABAP Cloud; per S/4HANA 2025 candidato il ramo main; progetto community senza supporto SAP; compatibilità esplicita con SAP_BASIS 816 non trovata. Sul sistema S4H è stato trovato il frontend (applicazione WAPA Z2UI5, package $ABAP2UI5_03_02), ramo non determinato (le informazioni di sistema). Perché conta: Alternativa per report piccoli, interni e con pochi utenti; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati; il livello lo misura l'ATC sul codice, il framework non lo alza.

- **API_HUB** — I_CustABAPObjDirectoryEntry (vista CDS), stato di rilascio e elementi letti sul sistema · stato: C1 RELEASED · letto il 2026-12-12. Dice: Elementi ABAPObjectCategory, ABAPObjectType, ABAPObject, ABAPObjectResponsibleUser, ABAPObjectIsDeleted, ABAPPackage, ABAPSoftwareComponent; solo oggetti di package cliente (review/DDLS-I_CUSTABAPOBJDIRECTORYENTRY.txt). Perché conta: Sostituisce l'ultima SELECT su TADIR del preflight; I_ABAPObjectDirectoryEntry (tutti gli oggetti) non è rilasciata.
- **HELP** — SAP Help «SAP Object Types», XCO_CP_ABAP_REPOSITORY e IF_XCO_AR_OBJECT~EXISTS · stato: released A (secondo il ricercatore) · letto il 2026-12-12. Dice: Esistenza di un oggetto del repository senza leggere le tabelle di sistema; CL_ABAP_TYPEDESCR è C1 rilasciata (review/API_STATE-CLAS-CL_ABAP_TYPEDESCR.json). Perché conta: Sostituisce i controlli di esistenza su DD02L, TFDIR e TADIR per gli oggetti SAP; il comportamento sugli oggetti non rilasciati si prova in ADT.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | 2 | no | DD02L (r.48) e TFDIR (r.59): nessun successore verificato; strada di ricerca (ricerca). |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 2 | sì su r.86, no su r.68 | TADIR (r.68 e r.86) → I_CUSTABAPOBJDIRECTORYENTRY; quick fix ATC alla r.86. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_PILOT_PREFLIGHT | 48 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | FROM dd02l: successore non verificato (RTTI per l'esistenza: ipotesi). |
| PROG ZNOVA_PILOT_PREFLIGHT | 59 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | SELECT COUNT(*) FROM tfdir: successore non verificato. |
| PROG ZNOVA_PILOT_PREFLIGHT | 68 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | SELECT COUNT(*) FROM tadir → I_CUSTABAPOBJDIRECTORYENTRY. |
| PROG ZNOVA_PILOT_PREFLIGHT | 86 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì | FROM tadir (GROUP BY devclass) → I_CUSTABAPOBJDIRECTORYENTRY con il quick fix; verificare che la vista esponga DEVCLASS. |

4 finding Clean Core (tutti prio 2 = C), 5 di altri check non conteggiati (SLIN fusi orari, SELECT SINGLE non univoco r.47 con quick fix, testi non traducibili, 2 buffer su TADIR). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) 4 finding Clean Core prio 2 (C) per tre tabelle di sistema (DD02L, TFDIR, TADIR), nessun altro touchpoint SAP; (2) TADIR ha il successore CDS I_CUSTABAPOBJDIRECTORYENTRY e un quick fix ATC (r.86); DD02L e TFDIR sono NOT_RELEASED senza successore e non sono nel dataset: nessun successore verificato; (3) il report è un'utility del pilota con output WRITE, piccola e interna. La matrice non ha una riga con evidenze complete (manca il successore per due delle tre tabelle) → ricerca. Livello raggiungibile provvisorio A (to_confirm): la parte TADIR ha un successore rilasciato indicato e l'esistenza di tabelle/classi potrebbe leggersi con RTTI rilasciato, ma questo non è stato verificato; se per DD02L/TFDIR non si trova un'API, il ripiego è la riscrittura limitando l'uso (per esempio togliendo i controlli) o B con una funzione di libreria classica non identificata. Il ritiro non ha segnali di non uso: lo strumento si lancia a mano e il where-used statico non ne mostra l'uso; dopo il pilota il team può decidere di ritirarlo (D-NOVA-TOOLS), ma non è un'evidenza di questa analisi.
- Stima (CR_ESTIMATE): il piano dà da 2,75 a 6,0 giorni persona con confidenza bassa; non cambia il livello né la strada.

**Giudizio di A-02 (12/12/2026): DA CONFERMARE, livello A, piano corretto.** TADIR ha un successore rilasciato letto (I_CustABAPObjDirectoryEntry, C1) per i package cliente; per l'esistenza di oggetti SAP ci sono XCO_CP_ABAP_REPOSITORY e CL_ABAP_TYPEDESCR (rilasciate). Vuoto reale: DD02L-TABCLASS e DD02L-VIEWREF senza elemento rilasciato; se XCO vede gli oggetti SAP non rilasciati in ABAP Cloud: prova in ADT (impegno incluso nel passo 2). Non più caso singolo: dipende da D-NOVA-TOOLS, D-CLASSIC-REPORT-UI e D-ABAP-CLOUD-TARGET; in wave dopo D-NOVA-TOOLS.

## Opzioni

### Livello A: successore CDS per TADIR e API rilasciate per l'esistenza (ipotesi), interfaccia abap2UI5 o senza output  (ON_STACK, livello A)

Sostituire TADIR con I_CUSTABAPOBJDIRECTORYENTRY (quick fix) e cercare un'API rilasciata per DD02L/TFDIR (RTTI per le tabelle: ipotesi); la lista WRITE si sostituisce o si elimina.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: TADIR → I_CUSTABAPOBJDIRECTORYENTRY (successore indicato); DD02L/TFDIR senza successore verificato: ipotesi che A sia raggiungibile. |
| Impegno | 3 | Fatto: 4 SELECT da riscrivere (r.48, 59, 68, 86) in 94 righe; ipotesi: serve ricerca per DD02L/TFDIR. |
| Rischio | 4 | Ipotesi: strumento temporaneo senza dati di business; rischio di perdere il controllo VIEWREF. |
| Impatto sul business | 5 | Fatto: nessun processo di business dipende dallo strumento. |
| Dipendenze e prerequisiti | 3 | Fatto: dipende da D-NOVA-TOOLS; ipotesi: un package ABAP Cloud (D-ABAP-CLOUD-TARGET non elenca questa unità) e abap2UI5 «installato, ramo e compatibilità non verificati». |
| Sostenibilità negli upgrade | 4 | Cosa dice SAP: il successore CDS è rilasciato; ipotesi per RTTI. |
| Costo | 3 | Ipotesi: costo medio-basso. |

Pro:
- livello A se le API per DD02L/TFDIR esistono
- strumento piccolo (94 righe)

Contro:
- successori di DD02L e TFDIR non verificati
- UI da rifare

### Livello B: tenere come utility con letture non raccomandate  (ON_STACK, livello B)

Tenere così com'è o con le sole sostituzioni possibili (TADIR). Le letture DDIC di DD02L e TFDIR restano C per l'ATC: il B richiederebbe un'API classica documentata, non identificata.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 2 | Cosa dice SAP/ATC: «Reading from DDIC database tables … not recommended» = C (prio 2) su DD02L e TFDIR; nessuna API classica verificata che porti a B. |
| Impegno | 4 | Ipotesi: poche modifiche (solo TADIR). |
| Rischio | 4 | Ipotesi: nessun impatto su dati di business. |
| Impatto sul business | 5 | Fatto: nessun processo di business dipende dallo strumento. |
| Dipendenze e prerequisiti | 4 | Fatto: dipende solo da D-NOVA-TOOLS. |
| Sostenibilità negli upgrade | 2 | Cosa dice SAP: DD02L e TFDIR sono NOT_RELEASED (API_STATE); rischio negli upgrade (ipotesi). |
| Costo | 4 | Ipotesi: costo basso. |

Pro:
- nessuna riscrittura

Contro:
- le letture dirette di DD02L/TFDIR restano C per l'ATC
- non c'è un'API classica verificata

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_PILOT_PREFLIGHT: Non applicabile: il report legge DD02L, TFDIR e TADIR del sistema S4H per sapere cosa esiste su questa release; un'app su SAP BTP non vede il dizionario del sistema.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZNOVA_PILOT_PREFLIGHT su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZNOVA_PILOT_PREFLIGHT senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZNOVA_PILOT_PREFLIGHT. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZNOVA_PILOT_PREFLIGHT. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZNOVA_PILOT_PREFLIGHT. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZNOVA_PILOT_PREFLIGHT. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZNOVA_PILOT_PREFLIGHT. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZNOVA_PILOT_PREFLIGHT: Nessuna funzione standard identificata (nessuna app o transazione SAP letta che confronti gli oggetti referenziati dal codice Acme con la release).

_Nessuna funzione standard identificata: non punteggiata._

### Ritiro a fine pilota  (RETIRE)

Opzione RETIRE_AT_END di D-NOVA-TOOLS: non punteggiata; da verificare nel programma di decommissioning se lo strumento non serve più dopo il pilota.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

## Alternative scartate

- **Back to standard**: ZNOVA_PILOT_PREFLIGHT: Nessuna funzione SAP verificata fa il controllo di esistenza degli oggetti referenziati dal codice Acme su una release: «non verificato».
- **Key User on-stack**: ZNOVA_PILOT_PREFLIGHT: Non è un'estensione di campo, UI o form di un'app standard.
- **Side-by-side BTP / ibrido**: ZNOVA_PILOT_PREFLIGHT: Lo strumento legge il dizionario locale del sistema; nessuna divisione di responsabilità.
- **Wrapper**: ZNOVA_PILOT_PREFLIGHT: Servirebbe un'API classica documentata per DD02L/TFDIR, non identificata; un wrapper C (eccezione tempificata) per due SELECT di un'utility non è giustificato.
- **Ritiro**: ZNOVA_PILOT_PREFLIGHT: Nessun segnale di non uso letto; dati d'uso non disponibili. Non punteggiato.

## Decisione comune

D-NOVA-TOOLS (strumenti del pilota Nova e controllo ATC): fuori dalle wave di refactoring finché dura il pilota. Caso singolo per motivo tecnico: mancano successori rilasciati verificati per DD02L e TFDIR (non nel dataset: non è prova di assenza); l'attesa di D-NOVA-TOOLS è separata e da sola darebbe «in wave dopo la decisione».

Dopo la revisione di A-02: non più caso singolo. L'unità dipende da D-NOVA-TOOLS, D-CLASSIC-REPORT-UI e D-ABAP-CLOUD-TARGET; entra in wave dopo D-NOVA-TOOLS. TABCLASS e VIEWREF: ridurre il controllo all'esistenza o tenere un wrapper isolato, scelta del team Nova in D-NOVA-TOOLS.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Strumenti di misura Nova e controllo di qualità»; va in una wave dopo di esse.

## Dubbi

- Successore rilasciato per DD02L e TFDIR (introspezione DDIC e funzioni): non verificato; RTTI come ipotesi. — Cercare nel Cloudification Repository della release esatta e in api.sap.com le API di introspezione; leggere CL_ABAP_TYPEDESCR e classi affini.
- Stato di rilascio ed elementi del CDS I_CUSTABAPOBJDIRECTORYENTRY: non letti; mappa campo per campo di TADIR non completata. — lettura del sorgente DDLS sul sistema.
- Se il preflight serve ancora dopo il pilota; numero di utenti: non letti. — Decisione del team Nova (D-NOVA-TOOLS).
- Incoerenza nelle fonti: nel documento di stima del package ZNOVA_TOOLS la sezione «Mappa campo per campo» dice «nessuna vista candidata», mentre la scheda dell'unità rimanda alla mappa per DD02L e TADIR. — Segnalata al responsabile del programma; il documento di stima non è stato modificato.
- Language version del report non letta; ATC A/C solo come misura. — Lettura in ADT.
- Se ZNOVA_TOOLS sia escluso dal potenziale (cleancore.excludedPackages): non letto. — Chiedere al Lead/architetto A-02.

- Punto da verificare dopo la revisione (conferma nel programma Clean Core, CRW_APPROVE): TABCLASS e VIEWREF senza elemento rilasciato; comportamento di XCO e RTTI sugli oggetti SAP non rilasciati in ABAP Cloud. — Prova in ADT (impegno incluso nel passo 2).
- Chiusi dalla revisione: stato di rilascio ed elementi di I_CustABAPObjDirectoryEntry; la mappa di TADIR è completa.

## Stima dell'impegno

- Impegno: da 2,75 a 6,0 giorni persona; confidenza bassa.
- Perché: sette passi su un report di 94 righe con quattro letture di tabelle di sistema; la vista successore di TADIR è letta, l'esistenza degli oggetti SAP ha API rilasciate da provare a runtime, restano TABCLASS e VIEWREF senza successore e la UI è nuova (abap2UI5, compatibilità non verificata)
- Livello obiettivo del piano: A.

Sintesi del piano:
Quattro sostituzioni di letture di tabelle di sistema (esistenza con RTTI o XCO, successore di TADIR letto), poi interfaccia abap2UI5 e controllo finale. Il livello A regge se TABCLASS e VIEWREF si riducono all'esistenza o si isolano.

- Passo 1: Aggiungere la tabella dei risultati al posto dell'output diretto (0,25-0,5 giorni persona).
- Passo 2: Sostituire la lettura di DD02L con la RTTI rilasciata (0,5-1 giorni persona).
- Passo 3: Sostituire il controllo delle funzioni (TFDIR) con l'esistenza del modulo tramite XCO_CP_ABAP_REPOSITORY (0,25-0,5 giorni persona).
- Passo 4: Sostituire la lettura di TADIR per i DDLS con la RTTI rilasciata o con XCO (0,25-0,5 giorni persona).
- Passo 5: Sostituire l'elenco dei package con I_CUSTABAPOBJDIRECTORYENTRY (0,25-0,5 giorni persona).
- Passo 6: Sostituire la lista WRITE con un'applicazione abap2UI5 (1-2,5 giorni persona).
- Passo 7 (organizzativo): Controllo finale nel package cloud (0,25-0,5 giorni persona).

Dipende da: D-NOVA-TOOLS, D-ABAP-CLOUD-TARGET, D-CLASSIC-REPORT-UI.

Punti aperti:
- TABCLASS e VIEWREF di DD02L: nessun elemento rilasciato; si decide in D-NOVA-TOOLS se ridurre il controllo all'esistenza o tenere un wrapper isolato.
- Se XCO e la RTTI vedono gli oggetti SAP non rilasciati in ABAP Cloud (tabelle, viste CDS, moduli funzione): prova in ADT.
- Firme di abap2UI5 e versione installata: non verificate.
