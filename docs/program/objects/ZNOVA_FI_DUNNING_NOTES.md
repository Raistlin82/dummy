# Dossier — unità ZNOVA_FI_DUNNING_NOTES

- **Unità**: ZNOVA_FI_DUNNING_NOTES
- **Oggetti**: PROG ZNOVA_FI_DUNNING_NOTES; PROG ZNOVA_FI_DUNNING_NOTES_TOP
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: D (ATC: «Updating DDIC database tables… is not allowed», prio 1, r.30; include TOP coperto dall'ATC del padre) → A (da confermare dopo la revisione di A-02: azione Change di I_JournalEntryTP rilasciata e letta; restano le restrizioni dinamiche da provare su sviluppo)
- **Strada**: adeguamento sullo stack a livello A con l'azione Change di I_JournalEntryTP (non più ricerca né caso singolo; stato nel registro: da confermare)
- **Revisione A-02**: da confermare, 12/12/2026, la scrittura rilasciata esiste: azione Change di I_JournalEntryTP con DocumentReferenceID (xblnr1); il caso singolo di ricerca è chiuso
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

Report del 2011 (ufficio incassi): legge da BSID le partite sollecitate alla data indicata (campo MADAT = p_laufd, società p_bukrs) e, con la spunta p_upd, scrive il riferimento «DUN<data>» nel campo XBLNR del documento contabile con un UPDATE diretto su BKPF. Senza la spunta mostra solo la lista (documento, esercizio, riferimento).

**Chi la usa e quando**: Ufficio incassi (collections team, 2011), secondo il commento del sorgente; frequenza, utenti e owner non letti. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Alto: scrive un campo di un documento contabile già contabilizzato fuori dai controlli SAP; un'API di scrittura che non consenta di cambiare XBLNR su un documento contabilizzato cambierebbe il processo di sollecito. Chi legge «DUN…» in altri report o interfacce non è noto.

## Codice e where-used

**Struttura**: report ZNOVA_FI_DUNNING_NOTES con include ZNOVA_FI_DUNNING_NOTES_TOP (tipo ty_dunned: bukrs, belnr, gjahr, madat; gt_dunned, gs_dunned, gv_xblnr TYPE xblnr1).

**Logica** (r.9-37): parametri p_bukrs (default 1000), p_laufd (default sy-datum), p_upd (spunta, default vuoto); read_dunned_items: SELECT bukrs belnr gjahr madat FROM bsid ... WHERE bukrs = p_bukrs AND madat = p_laufd (r.20-23); mark_documents: per ogni riga gv_xblnr = «DUN» + madat (r.28) e, se p_upd = X, UPDATE bkpf SET xblnr = gv_xblnr WHERE bukrs, belnr, gjahr (r.30-33); WRITE di belnr, gjahr, xblnr (r.35).

**Tabelle**: legge BSID; **scrive BKPF (UPDATE diretto, r.30)**. Nessuna AUTHORITY-CHECK nel sorgente letto. Controllo di sintassi: nessun errore, un warning SELECT(533) «Use the associated entity BSID_VIEW» a r.20.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BSID | SELECT bukrs belnr gjahr madat WHERE bukrs, madat (r.20-23) | nessun contratto restituito (vista, C3=NOT_RELEASED) | I_OPERATIONALACCTGDOCITEM (da fonti del ricercatore); MADAT → LastDunningDate (DDLS letta, r.487) | API_STATE sul sistema S4H e ricerca, 12/12/2026 |
| TABL BKPF | UPDATE bkpf SET xblnr WHERE bukrs, belnr, gjahr (r.30-33) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_JOURNALENTRY (sola lettura); I_JOURNALENTRYTP released A, modifica di XBLNR non verificata | API_STATE sul sistema S4H e dataset (quarta e sesta tornata), 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: PROG ZNOVA_FI_DUNNING_NOTES: nessun chiamante statico; PROG ZNOVA_FI_DUNNING_NOTES_TOP è incluso solo dal report padre. Lanciato a mano o da job (non visibile).

**Righe lette**: znova_fi_dunning_notes.prog.abap (36 righe) e znova_fi_dunning_notes_top.prog.abap (12 righe), per intero; syntax-ZNOVA_FI_DUNNING_NOTES.txt.

## Cosa dice SAP

- **CR** — Cloudification Repository, TABL BKPF; stato di rilascio sul sistema S4H. Release: dataset SAP/abap-atc-cr-cv-s4hc (on_premise, release non dichiarata); API_STATE sul sistema (SAP_BASIS 816). Dice: BKPF: notToBeReleased, livello C, successore I_JOURNALENTRY. API_STATE: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED. Perché conta: Dà il successore rilasciato per ogni accesso a BKPF dell'unità; la corrispondenza fra release del dataset e S4CORE 109 non è verificata. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — BSID/BSAD/BSIK/BSAK/BSIS come viste di compatibilità su BKPF/BSEG (ACDOCA); ID del Simplification Item 2025 non verificato (https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021). Release: S/4HANA (2025 non verificata; la pagina community su Cloud Public non è una fonte on-premise). Dice: Le tabelle BSID, BSAD, BSIK, BSAK, BSIS sono indici secondari / viste di compatibilità di BKPF/BSEG; il dato è in ACDOCA. Su S4H sono viste (C3=NOT_RELEASED, nessun contratto, nessun successore da API_STATE); non sono nel Cloudification Repository letto. Perché conta: Spiega perché l'ATC dà «Usage of internal API» (C) e perché il successore va cercato fra le viste CDS operative. Il PDF SIMPL_OP2025 non è stato letto: ID e nota 2025 «non verificato». (letto il 12/12/2026)
- **API_HUB** — I_OPERATIONALACCTGDOCITEM e I_JOURNALENTRYITEM (DDLS), stato di rilascio sul sistema S4H. Release: S4CORE 109 (sistema S4H). Dice: I_OPERATIONALACCTGDOCITEM: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. I_JOURNALENTRYITEM: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED. La prima ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate, ClearingAccountingDocument; la seconda non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). Perché conta: Successore rilasciato per BSEG e per le viste logiche BSID, BSAD, BSIK, BSAK, BSIS. La semantica aperta/compensata su ClearingAccountingDocument è un'ipotesi (campo presente, semantica da confermare). (letto il 12/12/2026)
- **API_HUB** — BDEF I_JOURNALENTRYTP (AC-INT), dataset Cloudification Repository, sesta tornata. Release: S4CORE (dataset on_premise, release non dichiarata); API_STATE non letto sul sistema. Dice: I_JOURNALENTRYTP è released A (AC-INT). Campi modificabili e azioni non letti: il tool non espone le BDEF. Perché conta: È il successore di scrittura candidato per la registrazione e per la modifica di XBLNR; senza la lettura della BDEF in ADT la copertura è un'ipotesi. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Release: guida (nessuna release); nota 3578329 citata dalla guida, testo non letto. Dice: «Level B ... classic technologies such as IDOC or the ALV Grid ... note 3578329»; «reports are no longer part of ABAP Cloud ... successors: Fiori App (RAP), Application Job». Perché conta: Per un report classico il livello A richiede un'interfaccia nuova (Fiori app con RAP, o abap2UI5); la stessa guida fonda il livello B ammesso on-premise per le API classiche. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5) e stato sul sistema S4H (https://github.com/abap2UI5/abap2UI5). Release: progetto community (MIT), CI su Standard ABAP e ABAP Cloud; ramo main candidato per S/4HANA 2025. Dice: «Build UI5 Apps Purely in ABAP - no JavaScript, OData, or RAP needed». Sul sistema S4H il frontend Z2UI5 è presente (WAPA Z2UI5, package $ABAP2UI5_03_02); il ramo (main/cloud) non è determinato. Perché conta: Alternativa per un report classico piccolo e interno; stato: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Nessun supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. (letto il 12/12/2026)
- **GUIDE** — abapGit issue #7479 (16/12/2025) (https://github.com/abapGit/abapGit/issues/7479). Release: da SAP_BASIS 816. Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit. Perché conta: abapGit non è disponibile su S4H (servizio ICF non attivo): installare o aggiornare abap2UI5 e portare il codice in un package nuovo passa da CTS e dal Basis. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 4 finding di altri check non Clean Core non conteggiati. ZNOVA_FI_DUNNING_NOTES_TOP: 0 finding propri (include coperto dall'ATC del padre).

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_FI_DUNNING_NOTES | Usage of APIs | Usage of internal API | 2 | 20 | no | FROM bsid → I_OPERATIONALACCTGDOCITEM; MADAT → LastDunningDate. |
| PROG ZNOVA_FI_DUNNING_NOTES | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | 30 | no | UPDATE bkpf SET xblnr: da sostituire con l'azione Change di I_JournalEntryTP (rilasciata). |

## Ragionamento

**Fatti**: UPDATE diretto su BKPF-XBLNR (ATC prio 1, D); lettura di BSID (C). Il controllo di sintassi non dà errori. Le viste CDS trovate per BKPF sono di sola lettura; I_JournalEntryTP è released A (AC-INT, sesta tornata) e dopo la revisione di A-02 la BDEF è letta: l'azione Change espone DocumentReferenceID (xblnr1) e DocumentHeaderText, quindi la modifica di XBLNR è possibile staticamente; le restrizioni dinamiche (regole di modifica, periodo chiuso, autorizzazione) non sono leggibili e restano da provare. MADAT è mappabile: la DDLS di I_OPERATIONALACCTGDOCITEM ha madat as LastDunningDate (r.487); il gap sulla scrittura di BKPF-XBLNR è chiuso dalla lettura (azione Change), con le restrizioni dinamiche da provare.

**Strada**: adeguamento sullo stack a livello A (to_confirm) con l'azione Change di I_JournalEntryTP: dopo la revisione di A-02 non è più ricerca, perché la scrittura rilasciata esiste. Rettifica rispetto a un'assunzione precedente: «successore rilasciato verificato sul sistema» era falsa per questa unità (il dataset dà solo successori di lettura). **Livello**: D oggi, A (da confermare); B non è disponibile (UPDATE diretto non ammesso a nessun livello e nessuna API classica di scrittura letta). Non è più un caso singolo: la scrittura ha un'API rilasciata (azione Change); dipende da D-WRITE-API.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BSID-BUKRS/BELNR/GJAHR | I_OperationalAcctgDocItem.CompanyCode/AccountingDocument/FiscalYear | verificato; fonte: DDLS I_OPERATIONALACCTGDOCITEM |
| BSID-MADAT | …LastDunningDate | verificato (r.487); fonte: idem; letture sul sistema B2 |
| BSID (aperta, cliente) | FinancialAccountType = 'D' AND ClearingJournalEntry = space | verificato (r.304, r.315) |
| BKPF-XBLNR (UPDATE) | I_JournalEntryTP azione Change → DocumentReferenceID : xblnr1 | verificato (modificabile staticamente); fonte: DDLS D_JOURNALENTRYCHANGEPARAMETER r.8 |
| BKPF-BUKRS/BELNR/GJAHR (WHERE) | chiave CompanyCode/AccountingDocument/FiscalYear | verificato (readonly:update); fonte: BDEF R_JOURNALENTRYTP |

**Tecnica**: On-stack livello A: azione Change di I_JournalEntryTP (BDEF letta); restrizioni dinamiche da provare su sviluppo · Lettura: I_OPERATIONALACCTGDOCITEM, con MADAT → LastDunningDate (DDLS letta, r.487) · Dove registrare il sollecito nel modello standard (dunning SAP): non verificato

**Stima dell'impegno**: 4.3-9.6 giorni persona, confidenza bassa. La stima cambia un punto del ragionamento: la mappa campo per campo del ricercatore dava MADAT come gap, ma la DDLS di I_OperationalAcctgDocItem letta in CR_DISCOVER contiene `madat as LastDunningDate` (riga 487): la lettura è quindi interamente mappabile e il gap resta solo la scrittura di XBLNR; la scrittura è un passo condizionato (intervallo largo, confidenza bassa).

**Revisione di A-02** (12/12/2026): da confermare; piano corretto. Oggetto D che scrive (UPDATE BKPF-XBLNR): la scrittura rilasciata esiste: azione Change di I_JournalEntryTP (C1 RELEASED) con DocumentReferenceID : xblnr1, lo stesso tipo di gv_xblnr; la lettura BSID-MADAT ha LastDunningDate (r.487). Il caso singolo di l'analisi precedente («nessuna API di scrittura verificata») è chiuso: dipende ora solo da D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.

Rettifica dopo la revisione di A-02: (1) il passo di ricerca della scrittura è chiuso dalla lettura: diventa la prova di Change su un documento di sviluppo e il controllo delle regole di modifica (OB32) per XBLNR, 0,5-1 giorni persona (era 1-2); (2) il codice del passo 3 usa MODIFY ENTITIES OF i_journalentrytp ENTITY journalentry EXECUTE change con DocumentReferenceID nel parametro (il nome del componente %param è da confermare in ADT) e COMMIT ENTITIES solo con la spunta di aggiornamento (senza spunta nessun MODIFY, come oggi); (3) un documento ha più righe sollecitate: si deduplica per società, esercizio e documento prima di Change, perché oggi l'UPDATE ripetuto è innocuo e un'azione ripetuta no; (4) la lettura usa ClearingJournalEntry (ClearingAccountingDocument è deprecato nella vista) con tipo conto cliente e LastDunningDate; (5) test: esecuzione senza spunta, esecuzione con spunta su un documento di prova (XBLNR = DUN più la data) e documento in periodo chiuso (errore atteso nei messaggi); (6) impegno 0,5-1 + 0,5-1 + 1,5-4 + 1,5-3 + 0,3-0,6 = 4,3-9,6 giorni persona (era 4,8-10,6); rischio alto dichiarato.

**Da verificare**: Restrizioni dinamiche di Change non leggibili (CL_FINS_JE_BDEF_IMPL): regole di modifica dei documenti (OB32) per XBLNR, periodo chiuso, autorizzazione F_BKPF_BUK; i documenti sono aperti (letti da BSID), quindi non compensati. Impegno 0,5-1 pd (prova su sviluppo). Livello di oggi D: rischio alto.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: azione Change di I_JournalEntryTP + letture rilasciate + UI nuova (livello A)

Destinazione da confermare a runtime: UPDATE → azione Change di I_JournalEntryTP (DocumentReferenceID modificabile nella BDEF letta), lettura da I_OPERATIONALACCTGDOCITEM, UI secondo D-CLASSIC-REPORT-UI. Report con lista WRITE e schermata di selezione: per il livello A serve un'interfaccia nuova (decisione D-CLASSIC-REPORT-UI, aperta). abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_JOURNALENTRYTP released A (AC-INT); livello A: la BDEF copre XBLNR con l'azione Change (letta); restrizioni dinamiche da provare. |
| impegno | 1 | Stima qualitativa dell'analisi (ipotesi): impegno alto; BDEF da leggere, scrittura da riprogettare, UI da rifare. |
| rischio | 1 | Stima qualitativa dell'analisi (ipotesi): rischio alto; scrive un documento contabile e non c'è un successore di scrittura verificato. |
| impatto sul business | 2 | Ipotesi: il processo di sollecito potrebbe cambiare se XBLNR non è modificabile su documenti contabilizzati. |
| dipendenze e prerequisiti | 1 | Fatto: dipende da D-WRITE-API, D-CLASSIC-REPORT-UI e D-ABAP-CLOUD-TARGET (tutte aperte) e dalla lettura della BDEF. |
| sostenibilità negli upgrade | 4 | Cosa dice SAP: BO rilasciato; l'UI (abap2UI5: installato, ramo e compatibilità con SAP_BASIS 816 non verificati) è la parte meno stabile. |
| costo | 1 | Ipotesi: segue l'impegno alto. |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire la registrazione del sollecito fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). Scrivere un documento S/4 da BTP non è stato letto in nessuna fonte.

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

Nessuna funzione standard identificata: «Manage Dunning» e «Dunning Proposal» non trovate dal ricercatore (settima tornata). Nessun punteggio.

### Livello B

Non disponibile: l'UPDATE diretto non è ammesso a nessun livello e nessuna API classica di scrittura è stata letta.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_FI_DUNNING_NOTES (lettura di BSID, scrittura di BKPF-XBLNR): «Manage Dunning» e «Dunning Proposal» non trovate dal ricercatore: nessun back to standard; dove registrare il sollecito nel modello standard non è verificato.
- **Key User on-stack**: Non applicabile a ZNOVA_FI_DUNNING_NOTES: è un report/logica dati, non un'estensione di campo, UI o form di un'app standard; nessun punto di estensione Key User letto.
- **Ibrido**: Nessuna divisione fra parte transazionale on-stack e parte side-by-side in ZNOVA_FI_DUNNING_NOTES.
- **Side-by-side su SAP BTP**: Seconda scelta in classifica (punteggi bassi, quasi tutti ipotesi): Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per ZNOVA_FI_DUNNING_NOTES richiederebbe servizi rilasciati e una destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo autonomo) letto.
- **Wrapper**: Non valutabile: nessun successore di scrittura verificato per BKPF-XBLNR (i successori CDS sono di lettura).
- **Livello B**: Non disponibile: l'UPDATE diretto non è ammesso a nessun livello e nessuna API classica di scrittura è stata letta.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_FI_DUNNING_NOTES (una sola revisione per oggetto, SCMON/SUSG non letti, l'assenza di chiamanti statici è normale per report lanciati a mano o da job); candidato alla verifica nel decommissioning solo con uso nullo provato. Nessun punteggio.

## Decisione comune

Dopo la revisione di A-02 non è più un **caso singolo**: la scrittura rilasciata esiste (azione Change di I_JournalEntryTP, rilasciata e letta sul sistema); l'unità dipende dalle decisioni comuni **D-WRITE-API**, **D-CLASSIC-REPORT-UI** e **D-ABAP-CLOUD-TARGET** (tutte aperte). Restano da provare a runtime le restrizioni dinamiche di Change.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Successore di scrittura per BKPF-XBLNR: letto (azione Change di I_JournalEntryTP, DocumentReferenceID : xblnr1); restrizioni dinamiche non leggibili (implementazione CL_FINS_JE_BDEF_IMPL).
- Livello D vs controllo di sintassi: nessun errore, il D deriva solo dall'ATC (UPDATE r.30).
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Revisione A-02: Restrizioni dinamiche di Change non leggibili (CL_FINS_JE_BDEF_IMPL): regole di modifica dei documenti (OB32) per XBLNR, periodo chiuso, autorizzazione F_BKPF_BUK; i documenti sono aperti (letti da BSID), quindi non compensati. Impegno 0,5-1 pd (prova su sviluppo). Livello di oggi D: rischio alto.

## Stima dell'impegno

- **Impegno**: 4.3-9.6 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: bassa.
- **Da cosa dipende**: tre blocchi di 48 righe; la scrittura di XBLNR ha l'azione Change rilasciata (BDEF letta), restano la prova su un documento di sviluppo e la destinazione del riferimento da decidere con l'ufficio incassi: intervallo largo e confidenza bassa. Dipendenze: D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: La lettura delle partite sollecitate passa a I_OperationalAcctgDocItem (LastDunningDate è presente nella vista); la scrittura di XBLNR su BKPF passa all'azione Change di I_JournalEntryTP (BDEF letta): prima si prova Change su un documento di sviluppo e si decide con l'ufficio incassi se il riferimento DUN va ancora scritto lì; la lista WRITE diventa un'app abap2UI5.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: ABAP2UI5 (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud; il report è piccolo e usato dall'ufficio incassi, quindi abap2UI5).

- Passo 1 (organizzativo): Prova di Change su DocumentReferenceID e destinazione del riferimento del sollecito — 0.5-1 giorni persona. nessun codice: la BDEF è già letta; si prova Change su un documento di sviluppo, si controllano le regole di modifica (OB32) e si chiarisce con l'ufficio incassi la destinazione del riferimento.
- Passo 2: Partite sollecitate: SELECT su I_OperationalAcctgDocItem con LastDunningDate al posto di BSID — 0.5-1 giorni persona. una SELECT di 6 righe, la mappa di 4 campi e un test; il campo LastDunningDate è già nella vista.
- Passo 3: Scrittura del riferimento DUN: azione Change di I_JournalEntryTP — 1.5-4 giorni persona. un metodo di circa 30 righe con la deduplica dei documenti, gestione di failed e reported e tre casi di test; l'intervallo è largo perché le restrizioni dinamiche di Change si conoscono solo provando.
- Passo 4: App abap2UI5 ZCL_NOVA_FI_DUNNING_APP al posto di PARAMETERS e WRITE — 1.5-3 giorni persona. una classe di circa 60 righe con tre campi, una casella e una tabella, e prove manuali; abap2UI5 non è stato provato su questo sistema.
- Passo 5 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.3-0.6 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo.

**Punti aperti del piano**:
- Restrizioni dinamiche di Change su DocumentReferenceID (regole di modifica OB32, periodo chiuso, autorizzazione F_BKPF_BUK): non leggibili, da provare su sviluppo
- Perché il riferimento del sollecito è in XBLNR e dove registra il sollecito il modello standard: non verificato
- Il ricercatore dava MADAT come gap; la DDLS letta ha madat as LastDunningDate (r.487): gap chiuso, resta il test con dati reali
- Sintassi di abap2UI5 e ramo installato: da confermare
- DCL della vista: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
