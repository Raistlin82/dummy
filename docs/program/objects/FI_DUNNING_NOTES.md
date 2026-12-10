# Unità FI_DUNNING_NOTES — Riferimento del sollecito sul documento contabile

- **Unità:** FI_DUNNING_NOTES
- **Oggetti:** `PROG ZNOVA_FI_DUNNING_NOTES`, `PROG ZNOVA_FI_DUNNING_NOTES_TOP`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** D → A (A con EML su I_JournalEntryTP (azione Change) — da confermare che DocumentReferenceID sia modificabile; lettura su I_OperationalAcctgDocItem (LastDunningDate)) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: Oggi D (UPDATE diretto di BKPF-XBLNR). A con EML Change su I_JournalEntryTP: DocumentReferenceID (xblnr1) è nel parametro Change; resta il «conflitto» sullo stato di D_JournalEntryChangeParameter (sistema NTBR-S cloud / repository D) e la modificabilità a runtime del riferimento su documenti registrati.
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**; motivo invariato, fonti aggiunte.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_DUNNING_NOTES.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Report del 2011 del team incassi: legge le partite cliente sollecitate in una data (BSID, campo data ultimo sollecito MADAT) e, se la casella di aggiornamento è attiva, scrive nel campo riferimento (XBLNR) del documento contabile (BKPF) il testo «DUN<data>». Poi stampa documento, esercizio e testo.

Chi lo usa e quando: team incassi (commento nel sorgente), frequenza non nota; nessuna transazione né SUBMIT, nessun dato d'uso.

Impatti: è l'unico oggetto del package che scrive direttamente su una tabella SAP (livello D). La scrittura sostituisce il riferimento esistente del documento senza controllo (r. 30): se il campo contiene già un riferimento utile, viene perso — da verificare con il team incassi. Ipotesi: l'UPDATE diretto non passa dai controlli e dalla cronologia modifiche del documento.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** PROG ZNOVA_FI_DUNNING_NOTES (36 righe): PARAMETERS P_BUKRS, P_LAUFD, P_UPD (casella); FORM READ_DUNNED_ITEMS (SELECT su BSID, r. 20–23) e FORM MARK_DOCUMENTS (UPDATE BKPF r. 30–33, WRITE r. 35).
- **Struttura:** INCLUDE ZNOVA_FI_DUNNING_NOTES_TOP (12 righe): tipo TY_DUNNED e dati globali.
- **Tabelle:** BSID (lettura), BKPF (UPDATE di XBLNR).
- **Chiamate:** Nessuna.
- **Dimensione:** 37 + 13 righe. Cloni: nessuno (cloneOf = null). Touchpoint: UPDATE BKPF: D (scrittura su tabella SAP); BSID: Unknown; I_JOURNALENTRYTP: C1 RELEASED (azione Change).
- **Chiamanti e dipendenze (where-used):** Nessuna transazione/SUBMIT. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/znova_fi_dunning_notes.prog.abap` (36 righe); `znova_fi/znova_fi_dunning_notes_top.prog.abap` (12 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate**
  - Fonte e data: https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10.
  - Estratto: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema)
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] BKPF**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED → I_JournalEntry
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BSID**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: nessun contratto API (lista vuota)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate
  - Perché conta per l'unità: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
  - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.
  - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
  - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] Cloudification Repository: BKPF**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: BKPF: notToBeReleased, livello C; successore rilasciato I_JournalEntry (livello A, componente FI-FIO-GL-IS)
  - Perché conta per l'unità: Conferma che la tabella usata dall'unità non è rilasciata e indica il successore da usare.
- **[CR] Cloudification Repository: BSID**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: BSID: nessun record nel dataset di release (stato non determinabile da questa fonte); candidato rilasciato: I_OperationalAcctgDocItem (released, livello A, componente FI-FIO-GL-IS)
  - Perché conta per l'unità: Il Cloudification Repository non dà un livello per la tabella: il livello resta Unknown, provvisoriamente C.
- **[CR] R_JournalEntryTP, azione Change, D_JournalEntryChangeParameter**
  - Fonte e data: letto sul sistema S4H il 2026-12-10 (follow-up)
  - Estratto: Campi di testata modificabili: DocumentHeaderText (bktxt), DocumentReferenceID (xblnr1), JrnlEntryCntrySpecificRef1…5 e Date1…5; composizioni _GLItems e _APARItems (non lette).
  - Perché conta per l'unità: Conferma che la scrittura di XBLNR è coperta dall'azione Change di I_JournalEntryTP.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[CR] I_JOURNALENTRYTP (BDEF), D_JOURNALENTRYPOSTPARAMETER, BAPI_ACC_DOCUMENT_POST — stato di rilascio on-premise** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: I_JOURNALENTRYTP released, Clean Core A (S4CORE, AC-INT); D_JOURNALENTRYPOSTPARAMETER on-premise (BDEF e CDS_STOB) notToBeReleasedStable, Clean Core D «No API» (su public cloud la DDLS è released A); BAPI_ACC_DOCUMENT_POST notToBeReleased, Clean Core C (FUGR ACC9). BAPIACHE09/BAPIACGL09/BAPIACCR09 non trovate: confronto campo per campo non fatto. Perché conta per l'unità: la scrittura rilasciata su I_JournalEntryTP usa un parametro non rilasciato on-premise: il livello A va confermato (nessuna classic API B), impegno e rischio più alti.
- **[HELP] Journal Entry — Post (cloud): https://help.sap.com/docs/SAP_S4HANA_CLOUD/ee9ee0ca4c3942068ea584d2f929b5b1/3b7c47d7546642f094ecf6890e373845.html (2602.00)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: documentazione dell'azione Post per S/4HANA Cloud (public): non vale come prova per on-premise. Perché conta per l'unità: mostra il contratto previsto dell'azione; la differenza di rilascio on-premise resta da verificare.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_JournalEntryTP (BDEF interfaccia e DDLS), R_JournalEntryTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_JOURNALENTRYTP.ddls.api-state.json, R_JOURNALENTRYTP.bdef.txt, R_JOURNALENTRYTP.bdef.api-state.json; docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRYTP.bdef.txt
  - Estratto: BDEF e vista I_JournalEntryTP C1 RELEASED (cloud); la BDEF interfaccia espone use action Post, Reverse, Change e use function Validate («with privileged mode»); la base R_JournalEntryTP è NOT_RELEASED (si usa l'interfaccia). Post = static factory action con deep parameter D_JournalEntryPostParameter; Change con deep parameter D_JournalEntryChangeParameter.
  - Perché conta per l'unità: È la scrittura rilasciata dei documenti contabili, al posto delle BAPI e degli UPDATE diretti.
- **[CR] D_JournalEntryPostParameter, D_JournalEntryPostGLItemP, D_JournalEntryPostCurrencyAmtP, D_JournalEntryChangeParameter, D_JournalEntryChangeAPARItemP, D_JournalEntryReverseParameter — API_STATE letto sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRY*.api-state.json e .ddls.txt
  - Estratto: Post e Change: C1 NOT_TO_BE_RELEASED_STABLE con useInSAPCloudPlatform=true (stato «non da rilasciare, stabile», usabile come tipo del parametro dell'azione rilasciata); Reverse: C1 RELEASED.
  - Perché conta per l'unità: Fonte 1 del «conflitto»: sul sistema dell'analisi i parametri sono utilizzabili in ABAP Cloud.
- **[CR] Repository degli oggetti rilasciati SAP/abap-atc-cr-cv-s4hc: D_JOURNALENTRYPOSTPARAMETER, D_JOURNALENTRYPOSTCURRENCYAMTP, D_JOURNALENTRYPOSTGLITEMP, D_JOURNALENTRYCHANGEPARAMETER, D_JOURNALENTRYCHANGEAPARITEMP; BAPI_ACC_DOCUMENT_POST/CHECK; BAPI_ACC_DOCUMENT_REV_POST**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §1, letto dal ricercatore il 2026-12-10
  - Estratto: Parametri di Post e Change: notToBeReleasedStable, livello D «No API» on-premise. BAPI_ACC_DOCUMENT_POST e _CHECK: notToBeReleased, C. BAPI_ACC_DOCUMENT_REV_POST: classicAPI, B. Nessuna nota SAP ufficiale sul posting da ABAP Cloud on-premise trovata.
  - Perché conta per l'unità: Fonte 2 del «conflitto»: per il repository il parametro è D; non esiste una classic API B per registrare né per modificare il documento.
- **[GUIDE] Community SAP (fonte secondaria, NON ufficiale): https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: BSID/BSAD/BSIK/BSAK/BSIS: nuovo modello dati FI; ID del SI non ottenuto.
  - Perché conta per l'unità: Conferma secondaria che le tabelle indice FI vanno sostituite dalle viste rilasciate.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[HELP] ABAP Keyword Documentation, ABENABAP_RELEASE_CONTRACTS — https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENABAP_RELEASE_CONTRACTS.html (glossari ABENC1_CONTRACT_GLOSRY, ABENRAP_DERIVED_TYPE_GLOSRY)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §1, letto dal ricercatore il 2026-12-10
  - Estratto: Contratto C1: «This contract ensures a technically stable public interface for system-internal use. Existing visible components, for example parameters, elements, or CDS associations, must not be changed in an incompatible way.» Nessuna definizione di «notToBeReleasedStable» e nessuna pagina che confermi EML su Post/Change; il repository dà i parametri D «No API» (private_cloud; on_premise non riverificato in questo giro).
  - Perché conta per l'unità: Il «conflitto» resta aperto: nessuna fonte SAP lo risolve; vale la prova di sintassi/ATC (D_JE_ACTION_PARAMS).



## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità (l'include TOP controllato da solo dà l'errore G46, atteso per un include), ma segnala gli avvisi riportati sotto. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| PROG ZNOVA_FI_DUNNING_NOTES, r. 30 | UPDATE diretto su BKPF: scrittura su tabella SAP non rilasciata (C1 NOT_TO_BE_RELEASED). Secondo la mappa «Usage of APIs» dell'ATC la scrittura è un errore (livello D: deduzione, non confermata dall'ATC). | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: modifica con EML su I_JournalEntryTP, azione Change (DocumentReferenceID e DocumentHeaderText sono modificabili: letto il parametro D_JournalEntryChangeParameter). Successore: I_JOURNALENTRYTP (C1 RELEASED). |
| PROG ZNOVA_FI_DUNNING_NOTES, r. 20 | Lettura di BSID: nessun contratto API; avviso di sintassi SELECT (533) «Use the associated entity BSID_VIEW». Interfaccia classica (PARAMETERS, WRITE). | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: SELECT su I_OperationalAcctgDocItem (campo LastDunningDate al posto di MADAT). Successore: I_OperationalAcctgDocItem (C1 RELEASED). |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-MADAT | I_OperationalAcctgDocItem.LastDunningDate | letto nel DDL (09-followup/fields-all.md) |
| BKPF-XBLNR | I_JournalEntry.DocumentReferenceID | letto nel DDL (09-followup/fields-all.md) |


## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** UPDATE bkpf SET xblnr (r. 30): scrittura diretta su tabella SAP non rilasciata (C1 NOT_TO_BE_RELEASED). La regola «Usage of APIs» dell'ATC classifica la scrittura come errore (blog SAP ATC ba-p/14186130, letto 2026-12-10; mappa errore→D è una deduzione, CR_DISCOVER-researcher-3-concetti.md §3). BSID: nessun contratto (Unknown), ma D già determinato dalla scrittura. ATC non processato: conferma pendente.
2. **Livello oggi: D.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con EML su I_JournalEntryTP (azione Change) — da confermare che DocumentReferenceID sia modificabile; lettura su I_OperationalAcctgDocItem (LastDunningDate). Aggiornamento dopo le letture di follow-up: Letto D_JournalEntryChangeParameter (R_JournalEntryTP, azione Change): DocumentReferenceID (xblnr1) e DocumentHeaderText sono modificabili → la scrittura di XBLNR è coperta da I_JournalEntryTP Change (confermato, non più to_confirm). BSID-MADAT → I_OperationalAcctgDocItem.LastDunningDate (letto). Livello D e percorso invariati. Resta da vedere solo se serve scrivere sulle posizioni (qui no).
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: letto D_JournalEntryChangeAPARItemP (posizioni cliente/fornitore modificabili: LastDunningDate, DunningLevel, DunningKey, DunningBlockingReason, AssignmentReference…) e lo stato dei parametri di Change: C1 NOT_TO_BE_RELEASED_STABLE, useInSAPCloudPlatform=true. DocumentReferenceID (xblnr1) del parametro di testata era già letto (09-followup/03-extra3).
2. Il dato scritto oggi (BKPF-XBLNR, CHAR 16, tipo XBLNR1 nel programma) ha lo stesso elemento di dati del campo DocumentReferenceID del parametro Change: copertura di campo completa.
3. Regola dell'analisi per un D che scrive dati SAP: scelta primaria la scrittura rilasciata al livello A, con impegno e rischio alti dichiarati. Il «conflitto» sullo stato del parametro è lo stesso di FI_POSTING → decisione comune D_JE_ACTION_PARAMS. Nessuna B: nessuna classic API per modificare la testata del documento è stata trovata dal ricercatore.
4. Alternativa di processo: se lo scopo è la tracciabilità del sollecito, la cronologia standard del sollecito sulla partita (LastDunningDate, DunningLevel su I_OperationalAcctgDocItem) potrebbe rendere inutile la marcatura: da verificare col team incassi (non punteggiata, nessuna fonte SAP).

**Punti da verificare (il livello resta A):**
- Conflitto sullo stato di D_JournalEntryChangeParameter / D_JournalEntryChangeAPARItemP: prova di sintassi e ATC su una classe ABAP Cloud che esegue l'azione Change (decisione comune D_JE_ACTION_PARAMS).
- Modificabilità di DocumentReferenceID su documenti già registrati (regole di modifica dei documenti del customizing FI) e scopo della marcatura «DUN<data>» rispetto alla cronologia standard dei solleciti (team incassi).

**Impegno nell'evidenza:** Evidenza: esito sintassi/ATC della classe di prova; prova in sviluppo di Change su un documento registrato; conferma scritta del team incassi sullo scopo della marcatura. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSID-BUKRS / BELNR / GJAHR | I_OperationalAcctgDocItem.CompanyCode / AccountingDocument / FiscalYear (filtro: posizioni cliente, ClearingDate vuota) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| BSID-MADAT (filtro = data del giro) | I_OperationalAcctgDocItem.LastDunningDate | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| BKPF-BUKRS / BELNR / GJAHR (chiave dell'UPDATE) | chiave dell'istanza I_JournalEntryTP (CompanyCode, FiscalYear, AccountingDocument: attese; DDL di I_JournalEntryTP non tra le letture grezze) | docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt (chiavi della vista di lettura) |
| BKPF-XBLNR (scrittura) | D_JournalEntryChangeParameter.DocumentReferenceID (xblnr1), azione Change | docs/program/research/CR_DISCOVER/09-followup/03-extra3-ddls-D_JOURNALENTRYCHANGEPARAMETER.txt (r. 8) |
| BKPF-XBLNR (lettura del valore attuale) | I_JournalEntry.DocumentReferenceID | docs/program/research/CR_DISCOVER/05-successors/I_JOURNALENTRY.elements.txt |
| (alternativa: dati di sollecito sulla partita) | D_JournalEntryChangeAPARItemP.LastDunningDate / DunningLevel / DunningKey | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYCHANGEAPARITEMP.ddls.txt |

**Vuoti reali dopo la lettura:** nessuno.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: come FI_POSTING, nessun documento SAP conferma EML su Change con D_JournalEntryChangeParameter; il «conflitto» resta. Risposta invariata: TO_CONFIRM, livello A.



## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A_ABAP2UI5`** — On-stack livello A con interfaccia abap2UI5.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack livello A con RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A_ABAP2UI5`:
  - Livello (4): Cosa dice SAP: I_JournalEntryTP, I_OperationalAcctgDocItem sono C1 RELEASED, letti sul sistema S4H il 2026-12-10; il framework Z2UI5_* non è rilasciato SAP: il livello A dell'app va provato con l'ATC
  - Impegno (3): Ipotesi: circa 48 righe lette da riscrivere più una nuova interfaccia
  - Rischio (2): Ipotesi: la scrittura con Change è coperta (campi letti) ma da provare; livello di partenza D
  - Impatto business (3): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (2): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte); abap2UI5 è installato solo nei package locali $ABAP2UI5_*, non trasportabili: per la produzione serve Basis
  - Sostenibilità upgrade (3): Fatto: abap2UI5 non è un'API rilasciata SAP (licenza MIT secondo il README); ipotesi sul resto
  - Costo (3): Ipotesi: segue l'impegno
- `ON_STACK_LEVEL_A_RAP_FIORI`:
  - Livello (5): Cosa dice SAP: I_JournalEntryTP, I_OperationalAcctgDocItem sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (1): Ipotesi: circa 48 righe lette da riscrivere più CDS, servizio e app Fiori elements
  - Rischio (2): Ipotesi: la scrittura con Change è coperta (campi letti) ma da provare; livello di partenza D
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud e interfaccia dei report (decisioni aperte). Ipotesi: Fiori elements richiede ui5repo/FLP, oggi disattivati da configurazione (probe del 2026-12-05)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (1): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 48 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata con una fonte; ipotesi: la cronologia solleciti è già tenuta dal processo standard (F150, storico sollecito per partita): marcare XBLNR potrebbe non servire — ipotesi da verificare col team incassi.
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** abap2UI5 passa avanti perché costa meno (impegno e costo migliori) per un report interno piccolo, in linea con la raccomandazione della decisione sull'interfaccia dei report; RAP e Fiori elements è migliore sul livello, sulla sostenibilità e sull'impatto per il business. La distanza tra le due è corta: con i pesi fissi del metodo la seconda può superare la prima. Il side-by-side è dietro su impegno, dipendenze e costo.
- **Cosa cambierebbe la classifica:** Se Basis non potesse installare abap2UI5 in un pacchetto trasportabile, o se l'ATC sul codice dell'app non lo desse a livello A, RAP e Fiori elements passerebbe avanti. Se una funzione standard SAP che copre il bisogno fosse provata con una fonte, il ritorno allo standard diventerebbe valutabile e il codice custom andrebbe al decommissioning. Se nascessero requisiti di utenti non SAP, più sistemi o cadenza indipendente, il side-by-side diventerebbe confrontabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello D → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–12 giorni persona (rivisto dopo le risposte del ricercatore, era 5–10; tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatori scrittura e UI»: livello oggi D: UPDATE BKPF-XBLNR → EML Change su I_JournalEntryTP (DocumentReferenceID modificabile, letto); lettura BSID Unknown → vista rilasciata; app abap2UI5 con modalità prova; impegno e rischio alti dichiarati; parità con il sollecito standard non provata.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 5): il parametro dell'azione Post di I_JournalEntryTP è notToBeReleasedStable on-premise; lo stato on-premise del parametro dell'azione Change (D_JournalEntryChangeParameter) non è stato letto e potrebbe avere lo stesso limite: estremo alto alzato da 10 a 12.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack livello A: EML Change su I_JournalEntryTP + UI abap2UI5 | 5 | 2 | 2 | 4 | 2 | 4 | 2 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A_ABAP2UI5`: Livello (5): Cosa dice SAP: BDEF I_JournalEntryTP C1 RELEASED; parametro Change in «conflitto»; Impegno (2): ipotesi: 36+12 righe, UI da rifare (5–12 gg); Rischio (2): ipotesi: scrittura contabile su documenti registrati; conflitto sul parametro; Impatto business (4): ipotesi; Dipendenze (2): Fatto: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_JE_ACTION_PARAMS aperte; Sostenibilità upgrade (4): ipotesi: abbassato a 4 per il parametro «non da rilasciare, stabile»; Costo (2): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** la cronologia solleciti è già tenuta dal processo standard (F150, storico sollecito per partita): marcare XBLNR potrebbe non servire — ipotesi da verificare col team incassi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **Interfaccia abap2UI5 / RAP e Fiori elements:** entrambe sono opzioni punteggiate qui sopra; non è una scelta scartata ma una decisione comune aperta sull'interfaccia dei report.
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- UPDATE diretto mantenuto: D, non ammesso come obiettivo.
- LOWERED a B: nessuna classic API per modificare XBLNR trovata (ricercatore §1).
- STANDARD_FIRST (cronologia del sollecito standard): non punteggiato, ipotesi senza fonte.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.
- **D_UI_REPORTS** — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements (stato: OPEN). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione dell'analisi: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione. Chi decide: Architetto (A-02), Basis e responsabili di processo.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_JE_ACTION_PARAMS (nuova), D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Ragione di business della marcatura XBLNR e se il processo standard di sollecito (F150, storico per partita) rende la marcatura inutile: ipotesi, nessuna fonte SAP letta. **Per verificarlo:** Chiedere al team incassi perché si scrive «DUN<data>» nel riferimento e chi lo legge.
- Se si dovessero modificare anche i testi delle posizioni: le entità D_JournalEntryChangeGLItemP e D_JournalEntryChangeAPARItemP non sono state lette (qui non serve).
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** Letto D_JournalEntryChangeParameter (R_JournalEntryTP, azione Change): DocumentReferenceID (xblnr1) e DocumentHeaderText sono modificabili → la scrittura di XBLNR è coperta da I_JournalEntryTP Change (confermato, non più to_confirm). BSID-MADAT → I_OperationalAcctgDocItem.LastDunningDate (letto). Livello D e percorso invariati. Resta da vedere solo se serve scrivere sulle posizioni (qui no).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Conflitto sullo stato dei parametri di Change.
- Regole di modifica dei documenti (customizing FI) per DocumentReferenceID su documenti registrati: non lette.
- Scopo di business della marcatura XBLNR.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- Nessuna fonte SAP risolve il «conflitto» sul parametro Change.

## Allineamento del potenziale (CC_POTENTIAL_REPORT, 2026-12-10, A-07 architetto Clean Core)

- **Decisioni comuni:** aggiunta D_JE_ACTION_PARAMS nella scheda (campo decisions e prerequisiti): era già elencata per l'unità in docs/program/decisions.json e nella revisione, mancava solo nella scheda.
- **Potenziale:** livello oggi D → raggiungibile A, revisione TO_CONFIRM, percorso ON_STACK_LEVEL_A, impegno 5–12 giorni persona invariato (docs/program/potential.json).
