# Dossier — unità ZNOVA_FI_PAYMENT_LIST

- **Unità**: ZNOVA_FI_PAYMENT_LIST
- **Oggetti**: PROG ZNOVA_FI_PAYMENT_LIST
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 3 finding «Use of Native SQL» di Critical Statements, prio 2) → A (confermato: mappa campi verificata)
- **Strada**: adeguamento on-stack a livello A (stato del livello raggiungibile nel registro: confirmed)
- **Revisione A-02**: confermato, 12/12/2026, Native SQL su BKPF → ABAP SQL con GROUP BY su I_JournalEntry (C1 RELEASED); I_JournalEntry legge P_BKPF_COM senza filtro: stesso insieme di documenti di BKPF (P_BKPF_COM non letta).
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2013 (richiesta del DBA, «native SQL for speed»): per società e tipo documento (default «ZP», pagamenti) conta quanti documenti di pagamento ci sono in ogni giorno di registrazione e stampa data e numero con una lista WRITE.

**Chi la usa e quando**: Richiesta del DBA nel 2013 (dal commento); chi lo usa oggi e quanto non è noto. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Basso: sola lettura. Il risultato deve restare identico (conteggio per giorno).

## Codice e where-used

**Struttura**: report con p_bukrs (default 1000) e p_blart (default ZP); variabili gv_budat, gv_last, gv_count.

**Logica** (r.16-51): EXEC SQL OPEN c_days FOR SELECT budat FROM bkpf WHERE mandt = :sy-mandt AND bukrs = :p_bukrs AND blart = :p_blart ORDER BY budat (r.18-25); ciclo DO con EXEC SQL FETCH NEXT (r.27-30); al cambio di data PERFORM write_line (r.35-38); conteggio in ABAP; EXEC SQL CLOSE (r.43-45); FORM write_line con WRITE di data e conteggio (r.47-51).

**Tabelle**: legge BKPF via Native SQL; nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BKPF | Native SQL: cursore SELECT budat WHERE mandt, bukrs, blart ORDER BY budat (r.18-25) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_JOURNALENTRY | API_STATE sul sistema e dataset, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico; lanciato a mano o da job (non visibile).

**Righe lette**: znova_fi_payment_list.prog.abap: 50 righe, per intero.

## Cosa dice SAP

- **CR** — Cloudification Repository, TABL BKPF; stato di rilascio sul sistema S4H. Release: dataset SAP/abap-atc-cr-cv-s4hc (on_premise, release non dichiarata); API_STATE sul sistema (SAP_BASIS 816). Dice: BKPF: notToBeReleased, livello C, successore I_JOURNALENTRY. API_STATE: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED. Perché conta: Dà il successore rilasciato per ogni accesso a BKPF dell'unità; la corrispondenza fra release del dataset e S4CORE 109 non è verificata. (letto il 12/12/2026)
- **API_HUB** — I_JOURNALENTRY (DDLS), stato di rilascio sul sistema S4H e sorgente DDLS letto. Release: S4CORE 109 (sistema S4H). Dice: API_STATE: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. Il sorgente DDLS espone CompanyCode, AccountingDocument, FiscalYear, AccountingDocumentType, PostingDate, DocumentDate, TransactionCurrency, AccountingDocumentCategory, AccountingDocCreatedByUser, DocumentReferenceID. Perché conta: Vista rilasciata (C1) su cui si rifanno le letture di BKPF; la mappa campi è verificata sul sorgente. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 1 finding di altri check non Clean Core non conteggiato.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_PAYMENT_LIST | Critical Statements | Use of Native SQL | 2 | 18 | no | EXEC SQL OPEN c_days → SELECT ... GROUP BY su I_JOURNALENTRY. |
| PROG ZNOVA_FI_PAYMENT_LIST | Critical Statements | Use of Native SQL | 2 | 28 | no | EXEC SQL FETCH NEXT: non serve più (il conteggio lo fa il GROUP BY). |
| PROG ZNOVA_FI_PAYMENT_LIST | Critical Statements | Use of Native SQL | 2 | 43 | no | EXEC SQL CLOSE: non serve più. |

## Ragionamento

**Fatti**: l'unica lettura è su BKPF via Native SQL (Critical Statements, prio 2, C); BKPF ha il successore I_JOURNALENTRY (C1=RELEASED) con PostingDate, AccountingDocumentType e CompanyCode verificati. Il motivo storico (velocità sul vecchio DB) non regge su HANA (dedotta dai componenti).

**Livello raggiungibile**: A, confermato (mappa campi interamente verificata). **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60): il conteggio passa a una SELECT con GROUP BY. L'UI classica richiede la scelta D-CLASSIC-REPORT-UI. Nessuna funzione standard verificata per questo conteggio.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BKPF-BUKRS | I_JOURNALENTRY.CompanyCode | verificato |
| BKPF-BLART | I_JOURNALENTRY.AccountingDocumentType | verificato |
| BKPF-BUDAT | I_JOURNALENTRY.PostingDate | verificato |
| BKPF-MANDT (WHERE mandt = :sy-mandt) | — | implicito in ABAP SQL, non serve |

**Tecnica**: On-stack livello A: ABAP SQL con GROUP BY su I_JOURNALENTRY al posto del Native SQL e del conteggio manuale · Interfaccia secondo D-CLASSIC-REPORT-UI · Il motivo storico (velocità sul vecchio DB) non regge su HANA (HANA dedotta dai componenti, verifica diretta non riuscita)

**Stima dell'impegno**: 2-4.1 giorni persona, confidenza media. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano confermato. Native SQL su BKPF → ABAP SQL con GROUP BY su I_JournalEntry (C1 RELEASED); I_JournalEntry legge P_BKPF_COM senza filtro: stesso insieme di documenti di BKPF (P_BKPF_COM non letta).

Rettifica dopo la revisione di A-02: nessun cambio al codice; si aggiunge al test il confronto del conteggio per giorno con il report di oggi, includendo i documenti con categoria diversa da spazio, perché la vista legge P_BKPF_COM senza filtro (P_BKPF_COM non letta).

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: letture da viste rilasciate + interfaccia abap2UI5 (livello A)

Sostituire le letture con le viste rilasciate (quick fix ATC dove c'è) e rifare la schermata di selezione e la lista in abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend). La lista WRITE e la schermata di selezione non sono ABAP Cloud (DSAG: «reports are no longer part of ABAP Cloud»): il livello A richiede anche un'interfaccia nuova. Stato di abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY C1=RELEASED con PostingDate, AccountingDocumentType, CompanyCode verificati; ABAP SQL al posto di Native SQL. Il livello lo misura l'ATC sul codice dell'app: abap2UI5 non lo alza da solo. |
| impegno | 4 | Stima qualitativa dell'analisi (ipotesi): impegno basso. Un solo conteggio da riscrivere in ABAP SQL con GROUP BY; lista WRITE e schermata da rifare. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; la mappa campi è tutta verificata. |
| impatto sul business | 4 | Fatto: stessa funzione (documenti di pagamento per giorno); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 2 | Fatto: abap2UI5 installato, ramo e compatibilità con SAP_BASIS 816 non verificati; abapGit non disponibile su S4H e da SAP_BASIS 816 fallisce sui package (issue abapGit #7479); serve il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 3 | Ipotesi: progetto community senza supporto SAP (MIT), compatibilità con SAP_BASIS 816 non verificata; le viste rilasciate sono stabili (C1 RELEASED). |
| costo | 4 | Ipotesi: segue l'impegno basso più l'installazione/aggiornamento del framework da parte del Basis. |

### On-stack livello A: letture da viste rilasciate + RAP con Fiori elements (livello A)

Stesse letture rilasciate, ma l'interfaccia diventa un servizio RAP con app Fiori elements: strada standard per le app di business; per un report piccolo e interno con pochi utenti (ipotesi: il numero di utenti non è noto) è sproporzionata. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY C1=RELEASED con PostingDate, AccountingDocumentType, CompanyCode verificati; ABAP SQL al posto di Native SQL. Il livello lo misura l'ATC sul codice dell'app. |
| impegno | 3 | Ipotesi: modello CDS, BDEF/servizio e app Fiori elements in più rispetto a abap2UI5; impegno basso → più alto. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; la mappa campi è tutta verificata. |
| impatto sul business | 4 | Fatto: stessa funzione (documenti di pagamento per giorno); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 3 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta) e il frontend Fiori; nessun framework community da installare. |
| sostenibilità negli upgrade | 5 | Fonte DSAG: successore Fiori app (RAP) dei report classici; modello supportato da SAP. |
| costo | 2 | Ipotesi: più oggetti da sviluppare e da trasportare (CDS, servizio, app). |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire il conteggio dei pagamenti fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 4 | Ipotesi: A raggiungibile anche side-by-side; nessun servizio rilasciato né destinazione letti in questa analisi. |
| impegno | 1 | Ipotesi: riscrittura completa, servizio rilasciato di lettura/scrittura e connessione di destinazione da costruire. |
| rischio | 2 | Ipotesi: replica o chiamata remota dei dati contabili locali, consistenza da garantire. |
| impatto sul business | 2 | Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). |
| dipendenze e prerequisiti | 1 | Ipotesi: richiede SAP BTP, destinazione e servizi rilasciati; nessuno di questi è stato letto. |
| sostenibilità negli upgrade | 4 | Ipotesi: gli oggetti BTP seguono il ciclo cloud di SAP. |
| costo | 1 | Ipotesi: costo di piattaforma e di sviluppo oltre a quello della riscrittura. |

### Ritorno allo standard

Nessuna funzione standard identificata (nessuna app confermata per il conteggio dei documenti di pagamento per giorno). Nessun punteggio.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_FI_PAYMENT_LIST (conteggio su BKPF): nessuna app SAP confermata per il conteggio dei documenti di pagamento per giorno: «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_FI_PAYMENT_LIST: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_PAYMENT_LIST.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_PAYMENT_LIST richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non serve: I_JOURNALENTRY è il successore rilasciato per BKPF.
- **Livello B**: Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta), non primario perché A è raggiungibile. Per ZNOVA_FI_PAYMENT_LIST il B non è dimostrato: il Native SQL è un'istruzione critica (C) e non una classic API.
- **Ritiro**: Nessun segnale di non uso letto (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dipende da **D-CLASSIC-REPORT-UI** (strada dei report classici: abap2UI5, RAP con Fiori elements, app standard dove verificata, B come ripiego) e da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione), entrambe aperte. L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Piattaforma DB reale: dedotta dai componenti, non confermata.
- abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 2-4.1 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: report di 50 righe con un blocco di Native SQL sostituito da una SELECT con GROUP BY (mappa campi verificata) e schermata da rifare in abap2UI5. Dipendenze: D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Il blocco di Native SQL con cursore e il conteggio manuale diventano una sola SELECT con GROUP BY su I_JournalEntry; la lista WRITE diventa un'app abap2UI5.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud; la lista è di due colonne e interna, quindi abap2UI5).

- Passo 1: Conteggio per giorno: SELECT con GROUP BY su I_JournalEntry al posto del Native SQL — 0.5-1 giorni persona. un blocco di 28 righe di Native SQL e conteggio sostituito da una SELECT di 8 righe, la mappa di 5 voci e due test.
- Passo 2: App abap2UI5 ZCL_NOVA_FI_PAYMENT_LIST_APP al posto di PARAMETERS e WRITE — 1.2-2.5 giorni persona. una classe di circa 40 righe con due campi e una tabella, la rimozione della FORM e prove manuali; abap2UI5 non è stato provato su questo sistema.
- Passo 3 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Piattaforma del database: dedotta dai componenti, non confermata (la riscrittura in ABAP SQL non ne dipende)
- Contenuto di I_JournalEntry rispetto a tutti i documenti di BKPF (per esempio i parcheggiati): non verificato
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL della vista: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
