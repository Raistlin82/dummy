# Dossier — unità ZNOVA_FI_YEAR_END_CLOSE

- **Unità**: ZNOVA_FI_YEAR_END_CLOSE
- **Oggetti**: PROG ZNOVA_FI_YEAR_END_CLOSE
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 1 finding «Reading from DDIC database tables… (successor available)», prio 2, con quick fix) → A (confermato dopo la revisione di A-02: la vista non filtra per stato e include i documenti parcheggiati)
- **Strada**: adeguamento sullo stack a livello A (stato del livello raggiungibile nel registro: confermato)
- **Revisione A-02**: confermato, 12/12/2026, AccountingDocumentCategory è nella vista e la vista non filtra per stato: include i documenti parcheggiati
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2004, lanciato una volta all'anno dalla contabilità il 31 dicembre: per una società e un esercizio (default anno corrente) elenca i documenti parcheggiati non contabilizzati (stato V), con numero, tipo, data documento e utente; se non ce ne sono scrive «No parked documents: the year can be closed.».

**Chi la usa e quando**: La contabilità, una volta all'anno il 31 dicembre (dal commento del 2004); chi lo lancia e quanti sono non è noto. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Medio: report di controllo della chiusura annuale; se la vista rilasciata non espone i documenti parcheggiati il report darebbe un falso «l'anno si può chiudere». Va provato prima del 31 dicembre successivo.

## Codice e where-used

**Struttura**: report con p_bukrs (default 1000) e p_gjahr (default anno corrente da INITIALIZATION, r.12-13).

**Logica** (r.15-32): SELECT belnr, blart, bldat, usnam FROM bkpf WHERE bukrs, gjahr AND bstat = V ORDER BY belnr INTO TABLE (r.17-23); se vuota, WRITE «No parked documents: the year can be closed.» e RETURN (r.25-28); LOOP con WRITE di belnr, blart, bldat, usnam (r.30-32).

**Tabelle**: legge BKPF; nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BKPF | SELECT belnr, blart, bldat, usnam WHERE bukrs, gjahr, bstat = V ORDER BY belnr (r.17-23) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_JOURNALENTRY | API_STATE sul sistema e dataset, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico; lanciato a mano il 31 dicembre (dal commento).

**Righe lette**: znova_fi_year_end_close.prog.abap: 31 righe, per intero.

## Cosa dice SAP

- **CR** — Cloudification Repository, TABL BKPF; stato di rilascio sul sistema S4H. Release: dataset SAP/abap-atc-cr-cv-s4hc (on_premise, release non dichiarata); API_STATE sul sistema (SAP_BASIS 816). Dice: BKPF: notToBeReleased, livello C, successore I_JOURNALENTRY. API_STATE: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED. Perché conta: Dà il successore rilasciato per ogni accesso a BKPF dell'unità; la corrispondenza fra release del dataset e S4CORE 109 non è verificata. (letto il 12/12/2026)
- **API_HUB** — I_JOURNALENTRY (DDLS), stato di rilascio sul sistema S4H e sorgente DDLS letto. Release: S4CORE 109 (sistema S4H). Dice: API_STATE: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. Il sorgente DDLS espone CompanyCode, AccountingDocument, FiscalYear, AccountingDocumentType, PostingDate, DocumentDate, TransactionCurrency, AccountingDocumentCategory, AccountingDocCreatedByUser, DocumentReferenceID. Perché conta: Vista rilasciata (C1) su cui si rifanno le letture di BKPF; la mappa campi è verificata sul sorgente. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 2 finding di altri check non Clean Core non conteggiati.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_YEAR_END_CLOSE | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 18 | sì | FROM bkpf → FROM I_JOURNALENTRY con AccountingDocumentCategory = V (la vista non filtra per stato). |

## Ragionamento

**Fatti**: BKPF ha C1=NOT_TO_BE_RELEASED con successore I_JOURNALENTRY (C1=RELEASED, letto); l'ATC dà C con quick fix. AccountingDocumentCategory (BSTAT) è un elemento verificato, ma che la vista contenga i documenti parcheggiati (BSTAT = V) non è verificato.

**Livello raggiungibile**: A, **confirmed** dopo la revisione di A-02: I_JOURNALENTRY non filtra per stato e include i parcheggiati. **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60). L'UI classica richiede D-CLASSIC-REPORT-UI. Rischio medio: report di chiusura annuale.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BKPF-BUKRS | I_JOURNALENTRY.CompanyCode | verificato |
| BKPF-GJAHR | I_JOURNALENTRY.FiscalYear | verificato |
| BKPF-BSTAT | I_JOURNALENTRY.AccountingDocumentCategory | verificato: elemento AccountingDocumentCategory (r.164 della definizione) e nessun filtro sullo stato nella vista (r.47); prova su dati reali di controllo |
| BKPF-BELNR | I_JOURNALENTRY.AccountingDocument | verificato |
| BKPF-BLART | I_JOURNALENTRY.AccountingDocumentType | verificato |
| BKPF-BLDAT | I_JOURNALENTRY.DocumentDate | verificato |
| BKPF-USNAM | I_JOURNALENTRY.AccountingDocCreatedByUser | verificato |

**Tecnica**: On-stack livello A: quick fix ATC su BKPF → I_JOURNALENTRY con AccountingDocumentCategory · Prova su dati reali di controllo: la definizione di I_JOURNALENTRY non filtra per stato e include i parcheggiati · Interfaccia secondo D-CLASSIC-REPORT-UI

**Stima dell'impegno**: 2-4.6 giorni persona, confidenza media. La stima tiene conto che I_JournalEntry potrebbe non esporre i documenti parcheggiati: se è così serve un'altra vista (non letta) e l'impegno del primo passo sale.

**Revisione di A-02** (12/12/2026): confermato; piano corretto. BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory; la vista legge P_BKPF_COM senza WHERE (r.47), quindi espone anche i parcheggiati (BSTAT = V): nessun campo manca.

Rettifica dopo la revisione di A-02: la domanda «la vista contiene i parcheggiati?» è chiusa dalla definizione della vista: nessun filtro sullo stato (la vista legge P_BKPF_COM senza condizioni) e AccountingDocumentCategory corrisponde a BSTAT, quindi il valore V è incluso; resta una prova su dati reali perché P_BKPF_COM non è stata letta (passo 1, 0,5-1,5 giorni persona); lo stato dell'obiettivo passa da da confermare a confermato.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: letture da viste rilasciate + interfaccia abap2UI5 (livello A)

Sostituire le letture con le viste rilasciate (quick fix ATC dove c'è) e rifare la schermata di selezione e la lista in abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend). La lista WRITE e la schermata di selezione non sono ABAP Cloud (DSAG: «reports are no longer part of ABAP Cloud»): il livello A richiede anche un'interfaccia nuova. Stato di abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY C1=RELEASED, AccountingDocumentCategory verificato; copertura dei parcheggiati non verificata. Il livello lo misura l'ATC sul codice dell'app: abap2UI5 non lo alza da solo. |
| impegno | 4 | Stima qualitativa dell'analisi (ipotesi): impegno basso. Una sola SELECT con quick fix ATC; lista WRITE e schermata da rifare. |
| rischio | 3 | Stima qualitativa dell'analisi (ipotesi): rischio medio. Report annuale (31 dicembre) usato per decidere la chiusura dell'esercizio; I_JOURNALENTRY potrebbe non esporre i documenti parcheggiati (non verificato). |
| impatto sul business | 4 | Fatto: lanciato una volta all'anno dalla contabilità il 31 dicembre; un errore pesa sulla chiusura; la forma della lista cambia. |
| dipendenze e prerequisiti | 2 | Fatto: abap2UI5 installato, ramo e compatibilità con SAP_BASIS 816 non verificati; abapGit non disponibile su S4H e da SAP_BASIS 816 fallisce sui package (issue abapGit #7479); serve il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 3 | Ipotesi: progetto community senza supporto SAP (MIT), compatibilità con SAP_BASIS 816 non verificata; le viste rilasciate sono stabili (C1 RELEASED). |
| costo | 4 | Ipotesi: segue l'impegno basso più l'installazione/aggiornamento del framework da parte del Basis. |

### On-stack livello A: letture da viste rilasciate + RAP con Fiori elements (livello A)

Stesse letture rilasciate, ma l'interfaccia diventa un servizio RAP con app Fiori elements: strada standard per le app di business; per un report piccolo e interno con pochi utenti (ipotesi: il numero di utenti non è noto) è sproporzionata. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY C1=RELEASED, AccountingDocumentCategory verificato; copertura dei parcheggiati non verificata. Il livello lo misura l'ATC sul codice dell'app. |
| impegno | 3 | Ipotesi: modello CDS, BDEF/servizio e app Fiori elements in più rispetto a abap2UI5; impegno basso → più alto. |
| rischio | 3 | Stima qualitativa dell'analisi (ipotesi): rischio medio. Report annuale (31 dicembre) usato per decidere la chiusura dell'esercizio; I_JOURNALENTRY potrebbe non esporre i documenti parcheggiati (non verificato). |
| impatto sul business | 4 | Fatto: lanciato una volta all'anno dalla contabilità il 31 dicembre; un errore pesa sulla chiusura; la forma della lista cambia. |
| dipendenze e prerequisiti | 3 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta) e il frontend Fiori; nessun framework community da installare. |
| sostenibilità negli upgrade | 5 | Fonte DSAG: successore Fiori app (RAP) dei report classici; modello supportato da SAP. |
| costo | 2 | Ipotesi: più oggetti da sviluppare e da trasportare (CDS, servizio, app). |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire il controllo dei documenti parcheggiati fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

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

Nessuna funzione standard identificata (nessuna app verificata per l'elenco dei documenti parcheggiati a fine anno). Nessun punteggio.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_FI_YEAR_END_CLOSE (lettura di BKPF): nessuna app SAP confermata per l'elenco dei documenti parcheggiati a fine anno; F0717A «Manage Journal Entries - New Version» (SAP Help 2025.002) è nello stesso ambito ma non è stata letta come equivalente: «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_FI_YEAR_END_CLOSE: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_YEAR_END_CLOSE.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_YEAR_END_CLOSE richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non serve: I_JOURNALENTRY è il successore rilasciato per BKPF, con la sola prova su dati reali per i parcheggiati.
- **Livello B**: Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta), non primario perché A è raggiungibile. Per ZNOVA_FI_YEAR_END_CLOSE il B non è dimostrato: BKPF non è un'API classica documentata e la lista WRITE resta non ABAP Cloud.
- **Ritiro**: Nessun segnale di non uso letto (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dipende da **D-CLASSIC-REPORT-UI** (strada dei report classici: abap2UI5, RAP con Fiori elements, app standard dove verificata, B come ripiego) e da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione), entrambe aperte. L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- La definizione di I_JOURNALENTRY non filtra per stato e include i parcheggiati; resta la prova su dati reali (la vista di base P_BKPF_COM non è stata letta).
- sy-datum nel package ABAP Cloud (default dell'anno corrente): ipotesi, lo dirà l'ATC sul package di destinazione.
- abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 2-4.6 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: report di 31 righe con una SELECT da sostituire e una schermata da rifare; la prova su dati reali conferma che la vista espone i parcheggiati (la definizione della vista non li esclude). Dipendenze: D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: La SELECT dei documenti parcheggiati su BKPF diventa una SELECT su I_JournalEntry con AccountingDocumentCategory; la vista non filtra per stato e include i parcheggiati, e si ripete la prova su dati reali come controllo; la lista WRITE diventa un'app abap2UI5.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud; il report gira una volta l'anno per il team contabile, quindi abap2UI5 (poche decine di righe). In alternativa Manage Journal Entries (F0717A), parità non verificata).

- Passo 1: Documenti parcheggiati: SELECT su I_JournalEntry al posto di BKPF — 0.5-1.5 giorni persona. una SELECT di 7 righe, la mappa di 7 voci e due test; l'intervallo comprende la prova su dati reali di controllo.
- Passo 2: App abap2UI5 ZCL_NOVA_FI_YEAR_END_APP al posto di PARAMETERS, INITIALIZATION e WRITE — 1.2-2.5 giorni persona. una classe di circa 50 righe con due campi, un messaggio e una tabella, la conversione della lista WRITE e prove manuali; abap2UI5 non è stato provato su questo sistema.
- Passo 3 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Se I_JournalEntry contiene i documenti con AccountingDocumentCategory V: la definizione della vista non filtra per stato; resta la prova su dati reali
- Parità con Manage Journal Entries (F0717A): non verificata
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL della vista: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
