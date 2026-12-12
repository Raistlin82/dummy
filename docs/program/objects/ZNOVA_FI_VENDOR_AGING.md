# Dossier — unità ZNOVA_FI_VENDOR_AGING

- **Unità**: ZNOVA_FI_VENDOR_AGING
- **Oggetti**: PROG ZNOVA_FI_VENDOR_AGING
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 2 finding «Usage of internal API», prio 2) → A (confermato dopo la revisione di A-02: tutti i campi usati sono nella vista rilasciata)
- **Strada**: adeguamento sullo stack a livello A (stato del livello raggiungibile nel registro: confermato)
- **Revisione A-02**: confermato, 12/12/2026, tutti i campi della vista letti (fornitore, data base, giorni di sconto, data di compensazione, importi)
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2012 (tesoreria): per una società somma per fornitore le partite aperte in tre fasce (fino a 30 giorni, fino a 60, oltre) in base ai giorni trascorsi dalla scadenza netta (data base + giorni di pagamento), con importi di segno secondo dare/avere (H positivo), e stampa il numero di partite compensate negli ultimi 30 giorni.

**Chi la usa e quando**: Tesoreria (dal commento del 2012); frequenza, utenti e owner non letti. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Medio-basso: sola lettura, ma i numeri delle fasce devono restare gli stessi; la distinzione aperta/compensata va provata.

## Codice e where-used

**Struttura**: report con p_bukrs (default 1000, obbligatorio), tipo ty_bucket (lifnr, due30, due60, older) e tabella ordinata gt_buckets.

**Logica** (r.20-51): SELECT lifnr, zfbdt, zbd1t, dmbtr, shkzg FROM bsik WHERE bukrs (r.22-25); per ogni riga giorni = sy-datum − (zfbdt + zbd1t) (r.28), importo con segno (H positivo, S negativo, r.29), accumulo nelle fasce <=30, <=60, oltre (r.30-40); SELECT COUNT(*) FROM bsak WHERE bukrs AND augdt >= sy-datum − 30 (r.44-46) e WRITE di sy-dbcnt (r.47); WRITE per fornitore (r.49-51).

**Tabelle**: legge BSIK e BSAK; nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BSIK | SELECT lifnr, zfbdt, zbd1t, dmbtr, shkzg WHERE bukrs (r.22-25) | nessun contratto restituito (vista, C3=NOT_RELEASED) | I_OPERATIONALACCTGDOCITEM | API_STATE sul sistema S4H e ricerca, 12/12/2026 |
| TABL BSAK | SELECT COUNT(*) WHERE bukrs, augdt >= sy-datum − 30 (r.44-46) | nessun contratto restituito (vista) | I_OPERATIONALACCTGDOCITEM | API_STATE sul sistema S4H e ricerca, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico; lanciato a mano o da job (non visibile).

**Righe lette**: znova_fi_vendor_aging.prog.abap: 50 righe, per intero.

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — BSID/BSAD/BSIK/BSAK/BSIS come viste di compatibilità su BKPF/BSEG (ACDOCA); ID del Simplification Item 2025 non verificato (https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021). Release: S/4HANA (2025 non verificata; la pagina community su Cloud Public non è una fonte on-premise). Dice: Le tabelle BSID, BSAD, BSIK, BSAK, BSIS sono indici secondari / viste di compatibilità di BKPF/BSEG; il dato è in ACDOCA. Su S4H sono viste (C3=NOT_RELEASED, nessun contratto, nessun successore da API_STATE); non sono nel Cloudification Repository letto. Perché conta: Spiega perché l'ATC dà «Usage of internal API» (C) e perché il successore va cercato fra le viste CDS operative. Il PDF SIMPL_OP2025 non è stato letto: ID e nota 2025 «non verificato». (letto il 12/12/2026)
- **API_HUB** — I_OPERATIONALACCTGDOCITEM e I_JOURNALENTRYITEM (DDLS), stato di rilascio sul sistema S4H. Release: S4CORE 109 (sistema S4H). Dice: I_OPERATIONALACCTGDOCITEM: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. I_JOURNALENTRYITEM: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED. La prima ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate, ClearingAccountingDocument; la seconda non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). Perché conta: Successore rilasciato per BSEG e per le viste logiche BSID, BSAD, BSIK, BSAK, BSIS. La semantica aperta/compensata su ClearingAccountingDocument è un'ipotesi (campo presente, semantica da confermare). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **HELP** — SAP Help 2022.002: «Display Customer Balances» F0703 (deprecata, successore F0703A) e «Display Supplier Balances» F0701 (deprecata, successore F0701A) (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f5d3e1005efd4e86acf9a65abf428082/cf8363bb7c3248199713f56b3c9dd5f1.html?version=2022.002 ; https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f5d3e1005efd4e86acf9a65abf428082/1d66668944e6462b9a3325cd0a861864.html?version=2022.002). Release: S/4HANA 2022.002 (snippet); release 2025 non verificata. Dice: Le app di saldo clienti e fornitori sono deprecate dal 2022.002; successori F0703A e F0701A. Perché conta: Coprono i saldi, non le partite singole né le fasce di scadenza: nessuna parità con la lista partite o con l'aging. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 7 finding di altri check non Clean Core non conteggiati (SLIN, ORDER BY).

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_VENDOR_AGING | Usage of APIs | Usage of internal API | 2 | 23 | no | FROM bsik → I_OPERATIONALACCTGDOCITEM (Supplier, DueCalculationBaseDate, CashDiscount1Days, importo, segno). |
| PROG ZNOVA_FI_VENDOR_AGING | Usage of APIs | Usage of internal API | 2 | 44 | no | SELECT COUNT(*) FROM bsak → COUNT(*) su I_OPERATIONALACCTGDOCITEM con ClearingDate >= sy-datum − 30. |

## Ragionamento

**Fatti**: BSIK e BSAK sono viste di compatibilità (C3=NOT_RELEASED, nessun contratto); l'ATC dà C. I_OPERATIONALACCTGDOCITEM (C1=RELEASED) ha DueCalculationBaseDate, CashDiscount1Days e ClearingDate verificati; I_JOURNALENTRYITEM non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente): la vista giusta è quella operativa.

**Livello raggiungibile**: A, **confirmed** dopo la revisione di A-02. **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60). L'UI classica richiede D-CLASSIC-REPORT-UI. Back to standard: F0701/F0701A coprono i saldi fornitori, non le fasce di scadenza; nessuna app di analisi scadenze fornitori verificata.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BSIK/BSAK-BUKRS | I_OperationalAcctgDocItem.CompanyCode | verificato; fonte: DDLS I_OPERATIONALACCTGDOCITEM |
| BSIK-LIFNR | …Supplier (r.438) + FinancialAccountType = 'K' | verificato |
| BSIK-ZFBDT | …DueCalculationBaseDate (r.444) | verificato |
| BSIK-ZBD1T | …CashDiscount1Days (r.446) | verificato |
| BSIK-DMBTR/SHKZG | …AbsoluteAmountInCoCodeCrcy/DebitCreditCode | verificato |
| BSAK-AUGDT | …ClearingDate (r.290) | verificato |
| aperta/compensata | ClearingJournalEntry = space / <> space | verificato; fonte: idem r.304 |

**Tecnica**: On-stack livello A: due SELECT su I_OPERATIONALACCTGDOCITEM (non su I_JOURNALENTRYITEM, che non ha DueCalculationBaseDate e CashDiscount1Days) · Calcolo delle fasce invariato; il conteggio delle compensate con INTO al posto di sy-dbcnt · Interfaccia secondo D-CLASSIC-REPORT-UI

**Stima dell'impegno**: 2.8-5.6 giorni persona, confidenza media. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano corretto. BSIK/BSAK → I_OperationalAcctgDocItem con tutti i campi usati (Supplier, DueCalculationBaseDate, CashDiscount1Days, ClearingDate, importi): nessun campo manca.

Rettifica dopo la revisione di A-02: ClearingAccountingDocument è deprecato nella definizione della vista: il codice usa ClearingJournalEntry (stesso campo di AUGBL, successore indicato dalla vista); il filtro sul fornitore diventa tipo conto K (FinancialAccountType = K) al posto di «Supplier <> space», perché BSIK contiene solo righe con tipo conto K e il solo filtro sul fornitore non lo garantisce (ipotesi, da provare con un test); il conteggio delle compensate degli ultimi 30 giorni filtra tipo conto K, documento di compensazione valorizzato e data di compensazione.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: letture da viste rilasciate + interfaccia abap2UI5 (livello A)

Sostituire le letture con le viste rilasciate (quick fix ATC dove c'è) e rifare la schermata di selezione e la lista in abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend). La lista WRITE e la schermata di selezione non sono ABAP Cloud (DSAG: «reports are no longer part of ABAP Cloud»): il livello A richiede anche un'interfaccia nuova. Stato di abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Va usata I_OPERATIONALACCTGDOCITEM, non I_JOURNALENTRYITEM, che non ha DueCalculationBaseDate e CashDiscount1Days.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_OPERATIONALACCTGDOCITEM C1=RELEASED con DueCalculationBaseDate, CashDiscount1Days, ClearingDate verificati. Il livello lo misura l'ATC sul codice dell'app: abap2UI5 non lo alza da solo. |
| impegno | 3 | Stima qualitativa dell'analisi (ipotesi): impegno medio. Due SELECT su viste rilasciate, calcolo delle fasce da conservare, lista WRITE e schermata da rifare. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; punto aperto: semantica aperta/compensata. |
| impatto sul business | 4 | Fatto: stessa funzione (aging fornitori per fasce di scadenza); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 2 | Fatto: abap2UI5 installato, ramo e compatibilità con SAP_BASIS 816 non verificati; abapGit non disponibile su S4H e da SAP_BASIS 816 fallisce sui package (issue abapGit #7479); serve il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 3 | Ipotesi: progetto community senza supporto SAP (MIT), compatibilità con SAP_BASIS 816 non verificata; le viste rilasciate sono stabili (C1 RELEASED). |
| costo | 3 | Ipotesi: segue l'impegno medio più l'installazione/aggiornamento del framework da parte del Basis. |

### On-stack livello A: letture da viste rilasciate + RAP con Fiori elements (livello A)

Stesse letture rilasciate, ma l'interfaccia diventa un servizio RAP con app Fiori elements: strada standard per le app di business; per un report piccolo e interno con pochi utenti (ipotesi: il numero di utenti non è noto) è sproporzionata. Va usata I_OPERATIONALACCTGDOCITEM, non I_JOURNALENTRYITEM, che non ha DueCalculationBaseDate e CashDiscount1Days.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_OPERATIONALACCTGDOCITEM C1=RELEASED con DueCalculationBaseDate, CashDiscount1Days, ClearingDate verificati. Il livello lo misura l'ATC sul codice dell'app. |
| impegno | 2 | Ipotesi: modello CDS, BDEF/servizio e app Fiori elements in più rispetto a abap2UI5; impegno medio → più alto. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso. Sola lettura; punto aperto: semantica aperta/compensata. |
| impatto sul business | 4 | Fatto: stessa funzione (aging fornitori per fasce di scadenza); la forma della lista cambia; utenti non noti. |
| dipendenze e prerequisiti | 3 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta) e il frontend Fiori; nessun framework community da installare. |
| sostenibilità negli upgrade | 5 | Fonte DSAG: successore Fiori app (RAP) dei report classici; modello supportato da SAP. |
| costo | 2 | Ipotesi: più oggetti da sviluppare e da trasportare (CDS, servizio, app). |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire l'aging dei fornitori fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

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

Nessuna funzione standard identificata con parità verificata: «Display Supplier Balances» F0701 è deprecata dal 2022.002 (successore F0701A) e copre i saldi, non le fasce di scadenza; «Supplier Payment Aging» non trovata. Nessun punteggio.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: F0701A copre i saldi fornitori, non l'aging per fasce; «Supplier Payment Aging» non trovata: nessun back to standard senza conferma.
- **Key User on-stack**: Non applicabile a ZNOVA_FI_VENDOR_AGING: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_VENDOR_AGING.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_VENDOR_AGING richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non serve: I_OPERATIONALACCTGDOCITEM è il successore rilasciato per BSIK e BSAK.
- **Livello B**: Ripiego ammesso on-premise (A preferito, B permesso; DSAG: classic API = B, nota 3578329 non letta), non primario perché A è raggiungibile. Per ZNOVA_FI_VENDOR_AGING il B non è dimostrato: BSIK e BSAK non sono un'API classica documentata e la lista WRITE resta non ABAP Cloud.
- **Ritiro**: Nessun segnale di non uso letto (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dipende da **D-CLASSIC-REPORT-UI** (strada dei report classici: abap2UI5, RAP con Fiori elements, app standard dove verificata, B come ripiego) e da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud di destinazione), entrambe aperte. L'unità entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Semantica aperta/compensata: letta nella vista (stesso campo di AUGBL), da provare su dati reali.
- sy-datum nel package ABAP Cloud: ipotesi, lo dirà l'ATC sul package di destinazione.
- abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 2.8-5.6 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: report di 50 righe con due SELECT mappate sui campi verificati e una schermata da rifare in abap2UI5; la semantica aperta o compensata va provata su dati reali. Dipendenze: D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Le due SELECT su BSIK e BSAK diventano SELECT su I_OperationalAcctgDocItem (non su I_JournalEntryItem, che non ha data base e giorni di sconto); il calcolo delle fasce non cambia; la lista WRITE diventa un'app abap2UI5.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud; la lista per fornitore è interna alla tesoreria, quindi abap2UI5. Nessuna app standard di analisi scadenze verificata).

- Passo 1: Partite aperte fornitori: SELECT su I_OperationalAcctgDocItem al posto di BSIK — 0.6-1.2 giorni persona. una SELECT di 4 righe diventa di 11, la mappa di 6 voci e due test; il calcolo delle fasce non si tocca ma la data va letta dalla classe di contesto.
- Passo 2: Conteggio delle compensate degli ultimi 30 giorni: SELECT COUNT su I_OperationalAcctgDocItem al posto di BSAK — 0.4-0.8 giorni persona. una SELECT COUNT di 4 righe, la mappa di 3 voci e un test; il comportamento di sy-dbcnt di oggi va chiarito.
- Passo 3: App abap2UI5 ZCL_NOVA_FI_VENDOR_AGING_APP al posto di PARAMETERS e WRITE — 1.5-3 giorni persona. una classe di circa 60 righe con il ciclo di calcolo spostato, un campo, un numero e una tabella, e prove manuali; abap2UI5 non è stato provato su questo sistema.
- Passo 4 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Valore stampato oggi dal conteggio con sy-dbcnt: da verificare sul report vecchio
- Tipo di CashDiscount1Days: non letto
- Funzione standard di analisi scadenze fornitori: non verificata
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL delle viste: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
