# Dossier — unità ZNOVA_FI_DOC_REPORT

- **Unità**: ZNOVA_FI_DOC_REPORT
- **Oggetti**: PROG ZNOVA_FI_DOC_REPORT
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 2 finding «Reading from DDIC database tables… (successor available)», prio 2, con quick fix) → A (confermato per le letture; l'UI classica richiede una scelta, D-CLASSIC-REPORT-UI)
- **Strada**: adeguamento on-stack a livello A (stato del livello raggiungibile nel registro: confirmed)
- **Revisione A-02**: confermato, 12/12/2026, BKPF e BSEG hanno successori rilasciati con mappa verificata (I_JournalEntry, I_OperationalAcctgDocItem); la UI WRITE diventa abap2UI5 (D-CLASSIC-REPORT-UI); F2217/F0717A restano l'alternativa standard da provare con l'utente.
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2007 (prima versione 19/03/2007): dati società, numero documento ed esercizio (obbligatori) mostra la testata (documento, tipo, data di registrazione, valuta) e le righe (riga, tipo di conto, conto, segno dare/avere, importo) di un documento contabile, con una lista WRITE. Se il documento non esiste scrive «Document not found».

**Chi la usa e quando**: Un report di consultazione lanciato a mano (nessun chiamante statico); chi lo usa e quanto non è noto. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Basso: sola lettura. Cambia l'aspetto (da lista WRITE a nuova interfaccia) per chi lo lancia a mano; il numero di utenti non è noto.

## Codice e where-used

**Struttura**: report con tre parametri (p_bukrs default 1000, p_belnr, p_gjahr, tutti obbligatori), strutture globali gs_bkpf (BKPF), gt_bseg/gs_bseg (BSEG).

**Logica** (r.17-38): SELECT SINGLE * FROM bkpf (r.19-22); se non trovato WRITE «Document not found» e RETURN; SELECT * FROM bseg INTO TABLE (r.28-31); WRITE testata (belnr, blart, budat, waers, r.33), ULINE, LOOP con WRITE di buzei, koart, hkont, shkzg, dmbtr (r.35-38).

**Tabelle**: legge BKPF e BSEG; nessuna scrittura. Interfaccia classica: schermata di selezione + lista WRITE.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BKPF | SELECT SINGLE * (r.19-22); usati belnr, blart, budat, waers | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_JOURNALENTRY | API_STATE sul sistema e dataset, 12/12/2026 |
| TABL BSEG | SELECT * INTO TABLE (r.28-31); usati buzei, koart, hkont, shkzg, dmbtr | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_OPERATIONALACCTGDOCITEM | API_STATE sul sistema e dataset, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico; lanciato a mano o da job (non visibile).

**Righe lette**: znova_fi_doc_report.prog.abap: 37 righe, per intero.

## Cosa dice SAP

- **CR** — Cloudification Repository, TABL BKPF; stato di rilascio sul sistema S4H. Release: dataset SAP/abap-atc-cr-cv-s4hc (on_premise, release non dichiarata); API_STATE sul sistema (SAP_BASIS 816). Dice: BKPF: notToBeReleased, livello C, successore I_JOURNALENTRY. API_STATE: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED. Perché conta: Dà il successore rilasciato per ogni accesso a BKPF dell'unità; la corrispondenza fra release del dataset e S4CORE 109 non è verificata. (letto il 12/12/2026)
- **CR** — Cloudification Repository, TABL BSEG; stato di rilascio sul sistema S4H. Release: dataset SAP/abap-atc-cr-cv-s4hc (on_premise, release non dichiarata); API_STATE sul sistema. Dice: BSEG: notToBeReleased, livello C, successore I_OPERATIONALACCTGDOCITEM. API_STATE: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_OPERATIONALACCTGDOCITEM; C3=NOT_RELEASED. Perché conta: Successore rilasciato per le righe documento. (letto il 12/12/2026)
- **API_HUB** — I_JOURNALENTRY (DDLS), stato di rilascio sul sistema S4H e sorgente DDLS letto. Release: S4CORE 109 (sistema S4H). Dice: API_STATE: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. Il sorgente DDLS espone CompanyCode, AccountingDocument, FiscalYear, AccountingDocumentType, PostingDate, DocumentDate, TransactionCurrency, AccountingDocumentCategory, AccountingDocCreatedByUser, DocumentReferenceID. Perché conta: Vista rilasciata (C1) su cui si rifanno le letture di BKPF; la mappa campi è verificata sul sorgente. (letto il 12/12/2026)
- **API_HUB** — I_OPERATIONALACCTGDOCITEM e I_JOURNALENTRYITEM (DDLS), stato di rilascio sul sistema S4H. Release: S4CORE 109 (sistema S4H). Dice: I_OPERATIONALACCTGDOCITEM: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. I_JOURNALENTRYITEM: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED. La prima ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate, ClearingAccountingDocument; la seconda non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). Perché conta: Successore rilasciato per BSEG e per le viste logiche BSID, BSAD, BSIK, BSAK, BSIS. La semantica aperta/compensata su ClearingAccountingDocument è un'ipotesi (campo presente, semantica da confermare). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **HELP** — SAP Help 2025.002: «Display Line Items in General Ledger» (F2217) e «Manage Journal Entries - New Version» (F0717A) (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/5866bce8a9694933b4ef1f50f7acd83f/484056a8a72343f69e31c61a3164b275.html?version=2025.002). Release: S/4HANA 2025.002 (pagina letta intera). Dice: Le due app standard visualizzano e gestiscono partite e registrazioni del libro mastro. L'app standalone «Display Journal Entry»/FB03 non è stata trovata. Perché conta: Candidate per un back to standard di DOC_REPORT e OPEN_ITEMS; la parità con i report custom non è verificata, quindi niente punteggio. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 10 finding di altri check non Clean Core non conteggiati (SELECT *, SLIN, ORDER BY).

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_DOC_REPORT | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 19 | sì | SELECT SINGLE * FROM bkpf → SELECT SINGLE (campi) FROM I_JOURNALENTRY. |
| PROG ZNOVA_FI_DOC_REPORT | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 28 | sì | SELECT * FROM bseg → SELECT (campi) FROM I_OPERATIONALACCTGDOCITEM. |

## Ragionamento

**Fatti**: BKPF e BSEG hanno C1=NOT_TO_BE_RELEASED con successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM (C1=RELEASED, campi verificati nei DDLS letti); l'ATC dà C con quick fix sui due SELECT *. Il report usa una lista WRITE e una schermata di selezione.

**Livello raggiungibile**: A (confermato per i dati: mappa campi interamente verificata). Il livello A richiede anche la UI: la lista WRITE non è ABAP Cloud (DSAG), quindi serve una scelta comune per l'interfaccia (D-CLASSIC-REPORT-UI). **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60). Back to standard: F2217 e F0717A (SAP Help 2025.002) sono candidate ma la parità con il report non è verificata: nessun punteggio, nessuna scelta.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BKPF-BUKRS | I_JOURNALENTRY.CompanyCode | verificato |
| BKPF-BELNR | I_JOURNALENTRY.AccountingDocument | verificato |
| BKPF-GJAHR | I_JOURNALENTRY.FiscalYear | verificato |
| BKPF-BLART | I_JOURNALENTRY.AccountingDocumentType | verificato |
| BKPF-BUDAT | I_JOURNALENTRY.PostingDate | verificato |
| BKPF-WAERS | I_JOURNALENTRY.TransactionCurrency | verificato |
| BSEG-BUKRS, BELNR, GJAHR | I_OPERATIONALACCTGDOCITEM.CompanyCode, AccountingDocument, FiscalYear | verificato |
| BSEG-BUZEI | I_OPERATIONALACCTGDOCITEM.AccountingDocumentItem | verificato |
| BSEG-KOART | I_OPERATIONALACCTGDOCITEM.FinancialAccountType | verificato |
| BSEG-HKONT | I_OPERATIONALACCTGDOCITEM.GLAccount | verificato |
| BSEG-SHKZG | I_OPERATIONALACCTGDOCITEM.DebitCreditCode | verificato |
| BSEG-DMBTR | I_OPERATIONALACCTGDOCITEM.AbsoluteAmountInCoCodeCrcy | verificato: importo assoluto, come DMBTR; con segno esiste AmountInCompanyCodeCurrency |

**Tecnica**: On-stack livello A: letture da I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM (quick fix ATC), con elenco campi esplicito · Interfaccia: abap2UI5 (report piccolo e interno, ipotesi) o RAP con Fiori elements, secondo D-CLASSIC-REPORT-UI · Alternativa: app standard F2217 / F0717A al posto di ZNOVA_FI_DOC_REPORT (parità con il report di un singolo documento non verificata)

**Stima dell'impegno**: 2.6-5.2 giorni persona, confidenza media. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano confermato. BKPF e BSEG hanno successori rilasciati con mappa verificata (I_JournalEntry, I_OperationalAcctgDocItem); la UI WRITE diventa abap2UI5 (D-CLASSIC-REPORT-UI); F2217/F0717A restano l'alternativa standard da provare con l'utente.

Rettifica dopo la revisione di A-02: nessuna, il piano è confermato.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: letture da viste rilasciate + interfaccia abap2UI5 (livello A)

Sostituire le letture con le viste rilasciate (quick fix ATC dove c'è) e rifare la schermata di selezione e la lista in abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend). La lista WRITE e la schermata di selezione non sono ABAP Cloud (DSAG: «reports are no longer part of ABAP Cloud»): il livello A richiede anche un'interfaccia nuova. Stato di abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM C1=RELEASED letti sul sistema; ATC con quick fix. Il livello lo misura l'ATC sul codice dell'app: abap2UI5 non lo alza da solo. |
| impegno | 3 | Stima qualitativa dell'analisi (ipotesi): impegno medio. Due SELECT con quick fix ATC, ma lista WRITE e schermata da rifare. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura di un documento; la mappa campi è tutta verificata. |
| impatto sul business | 4 | Fatto: stessa funzione (visualizzare testata e righe di un documento); la forma della lista cambia con la nuova UI; utenti non noti. |
| dipendenze e prerequisiti | 2 | Fatto: abap2UI5 installato, ramo e compatibilità con SAP_BASIS 816 non verificati; abapGit non disponibile su S4H e da SAP_BASIS 816 fallisce sui package (issue abapGit #7479); serve il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 3 | Ipotesi: progetto community senza supporto SAP (MIT), compatibilità con SAP_BASIS 816 non verificata; le viste rilasciate sono stabili (C1 RELEASED). |
| costo | 3 | Ipotesi: segue l'impegno medio più l'installazione/aggiornamento del framework da parte del Basis. |

### On-stack livello A: letture da viste rilasciate + RAP con Fiori elements (livello A)

Stesse letture rilasciate, ma l'interfaccia diventa un servizio RAP con app Fiori elements: strada standard per le app di business; per un report piccolo e interno con pochi utenti (ipotesi: il numero di utenti non è noto) è sproporzionata. 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM C1=RELEASED letti sul sistema; ATC con quick fix. Il livello lo misura l'ATC sul codice dell'app. |
| impegno | 2 | Ipotesi: modello CDS, BDEF/servizio e app Fiori elements in più rispetto a abap2UI5; impegno medio → più alto. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura di un documento; la mappa campi è tutta verificata. |
| impatto sul business | 4 | Fatto: stessa funzione (visualizzare testata e righe di un documento); la forma della lista cambia con la nuova UI; utenti non noti. |
| dipendenze e prerequisiti | 3 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta) e il frontend Fiori; nessun framework community da installare. |
| sostenibilità negli upgrade | 5 | Fonte DSAG: successore Fiori app (RAP) dei report classici; modello supportato da SAP. |
| costo | 2 | Ipotesi: più oggetti da sviluppare e da trasportare (CDS, servizio, app). |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire la visualizzazione del documento fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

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

Nessuna funzione standard identificata con parità verificata. Candidate: F2217 «Display Line Items in General Ledger» e F0717A «Manage Journal Entries - New Version» (SAP Help 2025.002); parità con il report non verificata; FB03 non trovata. Nessun punteggio; se si adotta, in due tempi: prima lo standard, poi il codice custom va al decommissioning.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_FI_DOC_REPORT (lettura di BKPF e BSEG): f2217 e F0717A (SAP Help 2025.002) sono candidate ma la parità con il report di un singolo documento non è verificata: non è la prima scelta senza conferma nella Fiori Apps Reference Library.
- **Key User on-stack**: Non applicabile a ZNOVA_FI_DOC_REPORT: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_DOC_REPORT.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_DOC_REPORT richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non serve: esistono successori rilasciati per BKPF e BSEG con mappa campi verificata.
- **Livello B**: Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta), non primario perché A è raggiungibile. Per ZNOVA_FI_DOC_REPORT il B non è dimostrato: la lista WRITE resta non ABAP Cloud e BKPF/BSEG non sono un'API classica documentata.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_FI_DOC_REPORT (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dipende da **D-CLASSIC-REPORT-UI** (strada dei report classici: abap2UI5, RAP con Fiori elements, app standard dove verificata, B come ripiego) e da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione), entrambe aperte. Per un report piccolo e interno la scelta probabile è abap2UI5; per app di business RAP con Fiori elements. L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Parità con le app standard F2217/F0717A non verificata.
- abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati.
- sy-datum, sy-langu e simili nel package ABAP Cloud: ipotesi, lo dirà l'ATC sul package di destinazione.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 2.6-5.2 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: report di 37 righe con tre blocchi di lavoro chiari e mappa campi verificata; la parte di interfaccia abap2UI5 non è stata provata su questo sistema. Dipendenze: D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Le due letture su BKPF e BSEG passano a I_JournalEntry e I_OperationalAcctgDocItem con elenco campi esplicito; la schermata di selezione e la lista WRITE diventano un'app abap2UI5; il report vecchio si ritira dopo il confronto.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro, WRITE e schermate di selezione non sono rilasciati per ABAP Cloud; il report è piccolo e interno (nessun dato d'uso letto), quindi abap2UI5. In alternativa le app standard Display Line Items in General Ledger (F2217) o Manage Journal Entries (F0717A), con parità non verificata).

- Passo 1: Testata del documento: SELECT SINGLE su I_JournalEntry al posto di SELECT SINGLE * FROM BKPF — 0.4-0.8 giorni persona. una SELECT di 8 righe, la mappa di 6 campi e due test con test double.
- Passo 2: Righe del documento: SELECT su I_OperationalAcctgDocItem al posto di SELECT * FROM BSEG — 0.4-0.8 giorni persona. una SELECT di 10 righe, la mappa di 6 voci e un test.
- Passo 3: App abap2UI5 ZCL_NOVA_FI_DOC_APP al posto di PARAMETERS e WRITE — 1.5-3 giorni persona. una classe di circa 50 righe, la vista XML con tre campi e una tabella, la conversione della lista WRITE e prove manuali; il framework abap2UI5 non è stato provato su questo sistema.
- Passo 4 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Parità con le app standard Display Line Items in General Ledger (F2217) e Manage Journal Entries (F0717A): non verificata
- Numero di utenti e uso reale del report: non verificati (nessun dato d'uso)
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL delle viste: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
