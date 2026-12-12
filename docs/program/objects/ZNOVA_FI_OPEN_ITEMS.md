# Dossier — unità ZNOVA_FI_OPEN_ITEMS

- **Unità**: ZNOVA_FI_OPEN_ITEMS
- **Oggetti**: PROG ZNOVA_FI_OPEN_ITEMS
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 1 finding «Usage of internal API», prio 2) → A (confermato dopo la revisione di A-02: BSIS = righe G/L non compensate, tutti i campi sono nella vista rilasciata)
- **Strada**: adeguamento sullo stack a livello A (stato del livello raggiungibile nel registro: confermato)
- **Revisione A-02**: confermato, 12/12/2026, tutti i campi della vista letti; partite aperte = tipo conto G/L e documento di compensazione iniziale, anche per i conti senza gestione partite aperte
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2009 (passo 14 della checklist di chiusura): per una società e un conto di mastro di transito elenca le partite aperte (documento, esercizio, riga, data di registrazione, segno, importo) e calcola il saldo (dare positivo, avere negativo) con lista WRITE.

**Chi la usa e quando**: Contabilità, per la chiusura (passo 14 della checklist, 2009, dal commento); frequenza, utenti e owner non letti. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Basso: sola lettura; il saldo deve restare uguale alla somma delle partite di oggi (da confrontare su dati reali).

## Codice e where-used

**Struttura**: report con parametri p_bukrs (default 1000, obbligatorio) e p_hkont (obbligatorio).

**Logica** (r.12-29): SELECT belnr, gjahr, buzei, budat, shkzg, dmbtr FROM bsis WHERE bukrs = p_bukrs AND hkont = p_hkont INTO TABLE (r.14-18); saldo con REDUCE: shkzg = S somma, altrimenti sottrae (r.20-22); LOOP con WRITE di ogni riga (r.24-27), ULINE e «Balance of open items» (r.28-29).

**Tabelle**: legge BSIS; nessuna scrittura. Interfaccia classica: schermata di selezione + lista WRITE.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BSIS | SELECT belnr, gjahr, buzei, budat, shkzg, dmbtr WHERE bukrs, hkont (r.14-18) | nessun contratto restituito (vista, C3=NOT_RELEASED) | I_OPERATIONALACCTGDOCITEM (o I_JOURNALENTRYITEM), da fonti del ricercatore | API_STATE sul sistema S4H e ricerca, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico; lanciato a mano o da job (non visibile).

**Righe lette**: znova_fi_open_items.prog.abap: 28 righe, per intero.

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — BSID/BSAD/BSIK/BSAK/BSIS come viste di compatibilità su BKPF/BSEG (ACDOCA); ID del Simplification Item 2025 non verificato (https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021). Release: S/4HANA (2025 non verificata; la pagina community su Cloud Public non è una fonte on-premise). Dice: Le tabelle BSID, BSAD, BSIK, BSAK, BSIS sono indici secondari / viste di compatibilità di BKPF/BSEG; il dato è in ACDOCA. Su S4H sono viste (C3=NOT_RELEASED, nessun contratto, nessun successore da API_STATE); non sono nel Cloudification Repository letto. Perché conta: Spiega perché l'ATC dà «Usage of internal API» (C) e perché il successore va cercato fra le viste CDS operative. Il PDF SIMPL_OP2025 non è stato letto: ID e nota 2025 «non verificato». (letto il 12/12/2026)
- **API_HUB** — I_OPERATIONALACCTGDOCITEM e I_JOURNALENTRYITEM (DDLS), stato di rilascio sul sistema S4H. Release: S4CORE 109 (sistema S4H). Dice: I_OPERATIONALACCTGDOCITEM: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. I_JOURNALENTRYITEM: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED. La prima ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate, ClearingAccountingDocument; la seconda non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). Perché conta: Successore rilasciato per BSEG e per le viste logiche BSID, BSAD, BSIK, BSAK, BSIS. La semantica aperta/compensata su ClearingAccountingDocument è un'ipotesi (campo presente, semantica da confermare). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **HELP** — SAP Help 2025.002: «Display Line Items in General Ledger» (F2217) e «Manage Journal Entries - New Version» (F0717A) (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/5866bce8a9694933b4ef1f50f7acd83f/484056a8a72343f69e31c61a3164b275.html?version=2025.002). Release: S/4HANA 2025.002 (pagina letta intera). Dice: Le due app standard visualizzano e gestiscono partite e registrazioni del libro mastro. L'app standalone «Display Journal Entry»/FB03 non è stata trovata. Perché conta: Candidate per un back to standard di DOC_REPORT e OPEN_ITEMS; la parità con i report custom non è verificata, quindi niente punteggio. (letto il 12/12/2026)
- **HELP** — SAP Help 2025.002: «Display G/L Account Balances - Summary/Journal Entry Views» (F2141) (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/91ff4cde197c4db0b4a322f74b1cd6c8/f90ca257107aa30be10000000a44147b.html?version=2025.002). Release: S/4HANA 2025.002. Dice: App verificata dal ricercatore; filtri diversi da «Display Line Items». Perché conta: Non copre l'elenco partite aperte di un conto di transito. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 11 finding di altri check non Clean Core non conteggiati (SLIN, ORDER BY).

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_OPEN_ITEMS | Usage of APIs | Usage of internal API | 2 | 15 | no | FROM bsis → I_OPERATIONALACCTGDOCITEM con FinancialAccountType = 'S' e ClearingJournalEntry iniziale. |

## Ragionamento

**Fatti**: BSIS è una vista di compatibilità su BKPF/BSEG (fonti del ricercatore), senza contratto in API_STATE (C3=NOT_RELEASED); l'ATC dà «Usage of internal API» (C). Il successore I_OPERATIONALACCTGDOCITEM (C1=RELEASED) ha tutti i campi usati, verificati nel DDLS; la selezione delle partite aperte via ClearingJournalEntry è letta nella vista (stesso campo di AUGBL): resta il test su dati reali.

**Livello raggiungibile**: A, **confirmed** dopo la revisione di A-02. **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60). L'UI classica richiede la scelta comune D-CLASSIC-REPORT-UI. F2217 è candidata come back to standard (partite di un conto GL) ma la parità non è verificata; F2141 non copre il caso (filtri diversi).

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BSIS-BUKRS/HKONT | I_OperationalAcctgDocItem.CompanyCode/GLAccount (r.434) | verificato; fonte: DDLS I_OPERATIONALACCTGDOCITEM |
| BSIS-BELNR/GJAHR/BUZEI | …AccountingDocument/FiscalYear/AccountingDocumentItem | verificato |
| BSIS-BUDAT | …PostingDate (r.688) | verificato |
| BSIS-SHKZG | …DebitCreditCode (r.321) | verificato |
| BSIS-DMBTR | …AbsoluteAmountInCoCodeCrcy | verificato |
| BSIS (non compensata, G/L) | FinancialAccountType = 'S' AND ClearingJournalEntry = space | verificato (r.304, r.315) |

**Tecnica**: On-stack livello A: SELECT su I_OPERATIONALACCTGDOCITEM con FinancialAccountType = 'S' e ClearingJournalEntry iniziale al posto di BSIS · Saldo con REDUCE invariato su DebitCreditCode e importo assoluto · Interfaccia secondo D-CLASSIC-REPORT-UI; app standard F2217 candidata (parità non verificata)

**Stima dell'impegno**: 2.3-4.3 giorni persona, confidenza media. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano corretto. BSIS ha il successore rilasciato I_OperationalAcctgDocItem con tutti i campi usati; BSIS = righe G/L non compensate (augbl iniziale) anche per i conti senza gestione partite aperte: nessun campo manca.

Rettifica dopo la revisione di A-02: il join con I_GLAccountInCompanyCode («solo conti a partite aperte») è tolto: BSIS contiene anche le righe dei conti non gestiti a partite aperte; il filtro equivalente è tipo conto G/L (FinancialAccountType = S) con documento di compensazione iniziale; ClearingAccountingDocument è deprecato nella definizione della vista, si usa ClearingJournalEntry (stesso campo di AUGBL, successore indicato dalla vista); la semantica di partita aperta non è più un'ipotesi sul campo ma un test su dati reali.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: letture da viste rilasciate + interfaccia abap2UI5 (livello A)

Sostituire le letture con le viste rilasciate (quick fix ATC dove c'è) e rifare la schermata di selezione e la lista in abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend). La lista WRITE e la schermata di selezione non sono ABAP Cloud (DSAG: «reports are no longer part of ABAP Cloud»): il livello A richiede anche un'interfaccia nuova. Stato di abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_OPERATIONALACCTGDOCITEM C1=RELEASED letta sul sistema; campi verificati. Il livello lo misura l'ATC sul codice dell'app: abap2UI5 non lo alza da solo. |
| impegno | 3 | Stima qualitativa dell'analisi (ipotesi): impegno medio. Una SELECT su BSIS, ma lista WRITE e schermata da rifare e semantica aperta/compensata da provare. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; il punto aperto è la prova su dati reali della semantica delle partite aperte. |
| impatto sul business | 4 | Fatto: stessa funzione (partite aperte di un conto di transito e saldo); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 2 | Fatto: abap2UI5 installato, ramo e compatibilità con SAP_BASIS 816 non verificati; abapGit non disponibile su S4H e da SAP_BASIS 816 fallisce sui package (issue abapGit #7479); serve il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 3 | Ipotesi: progetto community senza supporto SAP (MIT), compatibilità con SAP_BASIS 816 non verificata; le viste rilasciate sono stabili (C1 RELEASED). |
| costo | 3 | Ipotesi: segue l'impegno medio più l'installazione/aggiornamento del framework da parte del Basis. |

### On-stack livello A: letture da viste rilasciate + RAP con Fiori elements (livello A)

Stesse letture rilasciate, ma l'interfaccia diventa un servizio RAP con app Fiori elements: strada standard per le app di business; per un report piccolo e interno con pochi utenti (ipotesi: il numero di utenti non è noto) è sproporzionata. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_OPERATIONALACCTGDOCITEM C1=RELEASED letta sul sistema; campi verificati. Il livello lo misura l'ATC sul codice dell'app. |
| impegno | 2 | Ipotesi: modello CDS, BDEF/servizio e app Fiori elements in più rispetto a abap2UI5; impegno medio → più alto. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; il punto aperto è la prova su dati reali della semantica delle partite aperte. |
| impatto sul business | 4 | Fatto: stessa funzione (partite aperte di un conto di transito e saldo); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 3 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta) e il frontend Fiori; nessun framework community da installare. |
| sostenibilità negli upgrade | 5 | Fonte DSAG: successore Fiori app (RAP) dei report classici; modello supportato da SAP. |
| costo | 2 | Ipotesi: più oggetti da sviluppare e da trasportare (CDS, servizio, app). |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire l'elenco delle partite aperte fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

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

Nessuna funzione standard identificata con parità verificata. Candidata: F2217 «Display Line Items in General Ledger» (SAP Help 2025.002); F2141 «Display G/L Account Balances» verificata ma con filtri diversi (saldi, non partite aperte di un conto di transito). Nessun punteggio.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: F2217 è candidata per le partite di un conto GL ma la parità con l'elenco con saldo di ZNOVA_FI_OPEN_ITEMS non è verificata; F2141 non copre il caso.
- **Key User on-stack**: Non applicabile a ZNOVA_FI_OPEN_ITEMS: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_OPEN_ITEMS.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_OPEN_ITEMS richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non serve: I_OPERATIONALACCTGDOCITEM è il successore rilasciato per BSIS.
- **Livello B**: Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta), non primario perché A è raggiungibile. Per ZNOVA_FI_OPEN_ITEMS il B non è dimostrato: BSIS non è un'API classica documentata e la lista WRITE resta non ABAP Cloud.
- **Ritiro**: Nessun segnale di non uso letto (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dipende da **D-CLASSIC-REPORT-UI** (strada dei report classici: abap2UI5, RAP con Fiori elements, app standard dove verificata, B come ripiego) e da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione), entrambe aperte. L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Semantica delle partite aperte: letta nella vista (tipo conto G/L e ClearingJournalEntry iniziale), da provare su dati reali.
- abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 2.3-4.3 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: report di 28 righe con una SELECT da riscrivere e una schermata da rifare in abap2UI5; l'equivalenza di BSIS con la vista va provata su dati reali. Dipendenze: D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: La SELECT su BSIS diventa una SELECT su I_OperationalAcctgDocItem con tipo conto G/L e documento di compensazione iniziale; la lista WRITE diventa un'app abap2UI5 con il saldo.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud; il report è un elenco piccolo per la checklist di chiusura, quindi abap2UI5. In alternativa Display Line Items in General Ledger (F2217), parità non verificata).

- Passo 1: Partite aperte: SELECT su I_OperationalAcctgDocItem al posto di BSIS — 0.5-1.2 giorni persona. una SELECT di 5 righe diventa una SELECT di circa 8 righe, la mappa di 9 voci e due test; il confronto con BSIS può richiedere un aggiustamento della condizione.
- Passo 2: App abap2UI5 ZCL_NOVA_FI_OPEN_ITEMS_APP al posto di PARAMETERS e WRITE — 1.5-2.5 giorni persona. una classe di circa 50 righe con due campi, una tabella e il saldo, la conversione della lista WRITE e prove manuali; abap2UI5 non è stato provato su questo sistema.
- Passo 3 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Semantica di ClearingJournalEntry iniziale rispetto al contenuto di BSIS: letta nella vista, da provare su dati reali con un conto a partite aperte e uno senza
- Parità con Display Line Items in General Ledger (F2217): non verificata
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL delle viste: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
