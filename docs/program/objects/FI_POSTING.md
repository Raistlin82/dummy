# Unità FI_POSTING — Registrazione dei ratei mensili

- **Unità:** FI_POSTING
- **Oggetti:** `FUGR ZNOVA_FI_POSTING`, `TTYP ZNOVA_TT_ACCCR`, `TTYP ZNOVA_TT_ACCGL`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** C → A (A con EML su I_JOURNALENTRYTP (azione Post) — copertura dei campi da confermare) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: A con EML Post/Validate su I_JournalEntryTP (BDEF C1 RELEASED); i campi BAPI hanno tutti un campo nel parametro Post, ma il parametro D_JournalEntryPostParameter è in «conflitto» (sistema: NOT_TO_BE_RELEASED_STABLE utilizzabile in ABAP Cloud; repository: D «No API» on-premise). Nessuna B disponibile.
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**; motivo invariato, fonti aggiunte.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_POSTING.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Il modulo funzione Z_NOVA_FI_POST_DOCUMENT registra in contabilità generale le scritture di competenza mensili (ratei) che arrivano dal foglio di budget (lo dice il commento nel sorgente). Ha una modalità di prova (parametro IV_TEST, attivo per impostazione predefinita) che esegue solo il controllo con BAPI_ACC_DOCUMENT_CHECK; in modalità reale registra con BAPI_ACC_DOCUMENT_POST e, se non ci sono errori, conferma con BAPI_TRANSACTION_COMMIT.

Chi la usa e quando: owner di business e utenti non noti (nessun dato d'uso: SCMON/SUSG non attivi). Dal commento il processo è mensile (ipotesi: chiusura mensile del team contabilità). Non c'è alcun chiamante statico: il modulo è richiamato dall'esterno del repository (job, altro programma, RFC o il foglio di budget) — non verificato.

Impatti: è l'unica unità del package che scrive documenti contabili; un errore nella migrazione si vedrebbe come scritture sbagliate o mancanti. La modalità di prova va mantenuta nella versione riscritta (la funzione Validate di I_JournalEntryTP è il candidato).

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** FUGR ZNOVA_FI_POSTING: un modulo funzione (Z_NOVA_FI_POST_DOCUMENT, 46 righe), include TOP di 2 righe e include UXX generato di 5 righe.
- **Struttura:** Parametri: IS_HEADER (BAPIACHE09), IT_GLACCOUNT (ZNOVA_TT_ACCGL), IT_AMOUNT (ZNOVA_TT_ACCCR), IV_TEST; uscite EV_OBJ_KEY e ET_RETURN (BAPIRET2_T).
- **Struttura:** TTYP ZNOVA_TT_ACCGL e ZNOVA_TT_ACCCR tipizzano i parametri; la loro definizione non è stata letta (i tipi tabella non hanno sorgente nella copia locale). Dal codice (r. 15–19) sono compatibili con BAPIACGL09 e BAPIACCR09: ipotesi.
- **Tabelle:** Nessuna tabella letta o scritta direttamente: la scrittura passa dalle BAPI.
- **Chiamate:** BAPI_ACC_DOCUMENT_CHECK (r. 22), BAPI_ACC_DOCUMENT_POST (r. 32), BAPI_TRANSACTION_COMMIT (r. 43); struttura BAPIACHE09 (C1 NOT_RELEASED).
- **Dimensione:** 47 righe nel modulo. Cloni: nessuno (cloneOf = null). Touchpoint: BAPI_ACC_DOCUMENT_POST/CHECK: C (notToBeReleased); BAPI_TRANSACTION_COMMIT: A; BDEF I_JOURNALENTRYTP: C1 RELEASED (azioni Post, Reverse, Change; funzione Validate).
- **Chiamanti e dipendenze (where-used):** Nessun chiamante statico del modulo (07-usages): non è remote-enabled nel sorgente letto [**superato:** attributo non verificato]; chiamanti dinamici/job non visibili. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/z_nova_fi_post_document.func.abap` (46 righe); `znova_fi/znova_fi_posting.fugr.lznova_fi_postingtop.abap` (2 righe); `znova_fi/znova_fi_posting.fugr.lznova_fi_postinguxx.abap` (5 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Remote-enabled:** attributo non verificato (TFDIR non leggibile); SUPERATA l'affermazione «non è remote-enabled nel sorgente letto». **Findings per oggetto:** i TTYP ZNOVA_TT_ACCCR/ACCGL non sono nel mirror (tipo di riga non letto): livello dell'unità, non dell'oggetto.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate**
  - Fonte e data: https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10.
  - Estratto: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema)
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] BAPI_ACC_DOCUMENT_POST**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_TO_BE_RELEASED, successore non indicato (CR: notToBeReleased, C)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BAPI_TRANSACTION_COMMIT**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 RELEASED (A)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate
  - Perché conta per l'unità: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] Cloudification Repository: BAPI_ACC_DOCUMENT_POST, BAPI_ACC_DOCUMENT_CHECK (FUGR ACC9, AC-INT)**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: notToBeReleased, livello C; nessun successore indicato. BAPI_TRANSACTION_COMMIT: released, livello A.
  - Perché conta per l'unità: Definisce il livello dei tocchi del modulo funzione.
- **[CR] BDEF I_JOURNALENTRYTP, azioni Post, Reverse, Change e funzione Validate**
  - Fonte e data: letto sul sistema S4H il 2026-12-10 (R_JournalEntryTP e D_JournalEntryChangeParameter letti nel follow-up)
  - Estratto: Post è una factory action statica con parametro profondo D_JournalEntryPostParameter; Change ha D_JournalEntryChangeParameter. Il parametro Post non è stato letto.
  - Perché conta per l'unità: Indica la scrittura rilasciata che sostituisce BAPI_ACC_DOCUMENT_POST; la copertura dei campi resta da confermare.
- **[API_HUB] Indizio, pagina SAP Help non letta: «API for Invoice and Down Payment Posting» (I_JOURNALENTRYTP per registrare fatture e acconti), S/4HANA Cloud Public Edition 2602**
  - Fonte e data: snippet di ricerca del ricercatore, 2026-12-10
  - Estratto: Non confermato: la pagina non è stata aperta.
  - Perché conta per l'unità: Possibile documentazione d'uso di I_JOURNALENTRYTP per la registrazione; da leggere.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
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
- **[GUIDE] Community SAP (fonte NON ufficiale): https://community.sap.com/t5/technology-q-a/released-api-for-f-07-fb01-f-44-equivalent-posting-in-sap-s-4hana-public/qaq-p/14346227**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §1, letto dal ricercatore il 2026-12-10
  - Estratto: «I_JournalEntryTP is the correct business object … but its operations are limited in the public cloud».
  - Perché conta per l'unità: Indizio non ufficiale che I_JournalEntryTP è la strada di registrazione in ABAP Cloud; non prova il comportamento on-premise.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[HELP] ABAP Keyword Documentation, ABENABAP_RELEASE_CONTRACTS — https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENABAP_RELEASE_CONTRACTS.html (glossari ABENC1_CONTRACT_GLOSRY, ABENRAP_DERIVED_TYPE_GLOSRY)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §1, letto dal ricercatore il 2026-12-10
  - Estratto: Contratto C1: «This contract ensures a technically stable public interface for system-internal use. Existing visible components, for example parameters, elements, or CDS associations, must not be changed in an incompatible way.» Nessuna definizione di «notToBeReleasedStable» e nessuna pagina che confermi EML su Post/Change; il repository dà i parametri D «No API» (private_cloud; on_premise non riverificato in questo giro).
  - Perché conta per l'unità: Il «conflitto» resta aperto: nessuna fonte SAP lo risolve; vale la prova di sintassi/ATC (D_JE_ACTION_PARAMS).



## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| FUGR ZNOVA_FI_POSTING, Z_NOVA_FI_POST_DOCUMENT, r. 22 e 32 | BAPI_ACC_DOCUMENT_CHECK e BAPI_ACC_DOCUMENT_POST: C1 NOT_TO_BE_RELEASED sul sistema, successore non indicato; Cloudification Repository: notToBeReleased, livello C. Scrittura contabile. | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: sostituire le due BAPI con EML (MODIFY ENTITIES OF I_JournalEntryTP, azione Post; funzione Validate per la modalità di prova) in una classe ABAP Cloud. Successore: BDEF I_JOURNALENTRYTP (C1 RELEASED). Ipotesi: BAPI_TRANSACTION_COMMIT non serve più perché il commit lo gestisce la transazione RAP. |
| FUGR ZNOVA_FI_POSTING, r. 43 | BAPI_TRANSACTION_COMMIT: C1 RELEASED (livello A). Nessun rilievo per il tocco in sé. | non assegnata (ATC non eseguito) | nessuno proposto | Nessuna azione sul tocco; sparisce con la riscrittura EML (ipotesi). |

**Mappa campo per campo:** non applicabile (nessuna tabella SAP da sostituire; la mappa dei campi BAPI → parametro Post va fatta in plan).

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** BAPI_ACC_DOCUMENT_POST e _CHECK: C1 NOT_TO_BE_RELEASED, successore non indicato dal sistema (04-api-state); Cloudification Repository: notToBeReleased, C (CR_DISCOVER-researcher-2-api.md §1). Strutture BAPIACHE09: C1 NOT_RELEASED. BAPI_TRANSACTION_COMMIT: C1 RELEASED. Nessun errore di sintassi. ATC non processato.
2. **Livello oggi: C.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con EML su I_JOURNALENTRYTP (azione Post) — copertura dei campi da confermare.
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: letti i DDL di D_JournalEntryPostParameter, D_JournalEntryPostGLItemP e D_JournalEntryPostCurrencyAmtP: ogni campo della testata BAPIACHE09, delle posizioni BAPIACGL09 e degli importi BAPIACCR09 usato per una scrittura di ratei su conto di mastro ha un campo di destinazione (mappa sotto). La modalità di prova (BAPI_ACC_DOCUMENT_CHECK) ha la funzione Validate con lo stesso parametro.
2. «Conflitto» (da dichiarare, non risolto qui): il sistema S4H dà ai parametri C1 NOT_TO_BE_RELEASED_STABLE con useInSAPCloudPlatform=true (utilizzabili in ABAP Cloud come tipo del parametro dell'azione rilasciata); il repository SAP/abap-atc-cr-cv-s4hc (ricercatore) li dà notToBeReleasedStable = D «No API» on-premise. Regola seguita (sap-clean-core-atc): il disaccordo si registra come conflict con le due fonti; la lettura sul sistema dell'analisi è quella che l'ATC del sistema userà.
3. Perché il livello resta A e non scende: (1) l'azione Post è nella BDEF interfaccia rilasciata; (2) non esiste una B (BAPI_ACC_DOCUMENT_POST è C: notToBeReleased), quindi abbassare a B non è possibile; (3) l'analisi non porta a C o D per un dubbio. Il punto da verificare è uno e tecnico: l'accettazione del parametro da parte di sintassi e ATC in ABAP Cloud su 2025 on-premise.
4. Accesso ai dati e consistenza: la registrazione resta nello stesso sistema e nella stessa LUW RAP (COMMIT ENTITIES al posto di BAPI_TRANSACTION_COMMIT): on-stack prevale sul side-by-side.
5. Dipendenze tra unità: stessa questione di FI_DUNNING_NOTES (azione Change) e della variante contabile di SD_BILLING_RUN → decisione comune D_JE_ACTION_PARAMS (nuova in decisions.json).

**Punti da verificare (il livello resta A):**
- Conflitto sullo stato di D_JournalEntryPostParameter / D_JournalEntryPostGLItemP / D_JournalEntryPostCurrencyAmtP: provare che una classe in versione ABAP for Cloud Development nel pacchetto di D_ABAP_CLOUD_TARGET che chiama MODIFY ENTITIES OF I_JournalEntryTP … EXECUTE Post (e Validate) passi controllo di sintassi e ATC con la variante di Clean Core (decisione comune D_JE_ACTION_PARAMS).
- Definizione dei tipi tabella ZNOVA_TT_ACCGL / ZNOVA_TT_ACCCR e campi BAPI effettivamente valorizzati dal modulo (sorgente del modulo non nella copia locale).

**Impegno nell'evidenza:** Evidenza da produrre in CRW_APPROVE/plan: esito del controllo di sintassi e dell'ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, risultato con complete=true) su una classe di prova; mappa dei campi realmente usati dal modulo. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BAPIACHE09-COMP_CODE | D_JournalEntryPostParameter.CompanyCode (bukrs) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-DOC_DATE | …PostParameter.DocumentDate (bldat) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-PSTNG_DATE | …PostParameter.PostingDate (budat) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-DOC_TYPE | …PostParameter.AccountingDocumentType (blart) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-REF_DOC_NO | …PostParameter.DocumentReferenceID (xblnr) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-HEADER_TXT | …PostParameter.AccountingDocumentHeaderText (bktxt) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-USERNAME | …PostParameter.CreatedByUser (usnam) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-FIS_PERIOD | …PostParameter.PostingFiscalPeriod (monat) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-BUS_ACT | …PostParameter.BusinessTransactionType (glvor) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt |
| BAPIACHE09-OBJ_TYPE / OBJ_KEY / OBJ_SYS | nessun campo: il riferimento al documento d'origine lo assegna il BO; EV_OBJ_KEY → chiave restituita da Post (mapped/AccountingDocument dopo il salvataggio) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTPARAMETER.ddls.txt (assenza letta) |
| BAPIACGL09-ITEMNO_ACC | D_JournalEntryPostGLItemP.GLAccountLineItem (docln6) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt |
| BAPIACGL09-GL_ACCOUNT | …GLItemP.GLAccount (hkont) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt |
| BAPIACGL09-ITEM_TEXT | …GLItemP.DocumentItemText (sgtxt) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt |
| BAPIACGL09-ALLOC_NMBR | …GLItemP.AssignmentReference | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt |
| BAPIACGL09-COSTCENTER / PROFIT_CTR / ORDERID / WBS_ELEMENT / PLANT / TAX_CODE / VALUE_DATE | …GLItemP.CostCenter / ProfitCenter / OrderID / WBSElement / Plant / TaxCode / ValueDate | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt |
| BAPIACCR09-ITEMNO_ACC (legame importo↔posizione) | nessun numero: gli importi sono annidati sotto la posizione (_CurrencyAmount della GL item): ristrutturazione, non lacuna | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTGLITEMP.ddls.txt (r. _CurrencyAmount) |
| BAPIACCR09-CURR_TYPE | D_JournalEntryPostCurrencyAmtP.CurrencyRole (curtp) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTCURRENCYAMTP.ddls.txt |
| BAPIACCR09-CURRENCY | …CurrencyAmtP.Currency (waers) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTCURRENCYAMTP.ddls.txt |
| BAPIACCR09-AMT_DOCCUR | …CurrencyAmtP.JournalEntryItemAmount (wrbtr) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTCURRENCYAMTP.ddls.txt |
| BAPIACCR09-EXCH_RATE | …CurrencyAmtP.ExchangeRate (kursf) | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTCURRENCYAMTP.ddls.txt |
| BAPIACCR09-AMT_BASE / TAX_AMT / DISC_BASE | …CurrencyAmtP.TaxBaseAmount / TaxAmount / CashDiscountBaseAmount | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYPOSTCURRENCYAMTP.ddls.txt |
| BAPI_ACC_DOCUMENT_CHECK (IV_TEST) | static function Validate deep parameter D_JournalEntryPostParameter | docs/program/research/CC_POTENTIAL_REVIEW/R_JOURNALENTRYTP.bdef.txt (r. 36) |
| BAPI_TRANSACTION_COMMIT | COMMIT ENTITIES (LUW RAP) | regola RAP; ipotesi di disegno |

Nota: Nomi dei campi BAPI: struttura standard BAPIACHE09/BAPIACGL09/BAPIACCR09, non riletta sul sistema, e campi effettivamente valorizzati dal modulo non visibili (sorgente non nella copia locale): ipotesi. Lato successore: DDL letti. Nessun campo mancante per una registrazione di ratei su conti di mastro; resta aperto solo lo stato del parametro («conflitto»).

**Vuoti reali dopo la lettura:** nessuno.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: nessun documento SAP conferma EML su Post/Change con parametri «notToBeReleasedStable»; il testo del contratto C1 citato parla di stabilità dell'interfaccia per uso interno al sistema, non di uso in ABAP Cloud. Il «conflitto» resta (sistema: NOT_TO_BE_RELEASED_STABLE con useInSAPCloudPlatform=true; repository: D «No API», riverificato solo per private_cloud). Risposta invariata: TO_CONFIRM, livello A; la prova di sintassi/ATC (D_JE_ACTION_PARAMS) resta l'unico modo di chiudere il punto; ASK_SAP diventa la strada parallela consigliata.



## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A`** — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate | 5 | 2 | 2 | 4 | 3 | 5 | 2 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A`:
  - Livello (5): Cosa dice SAP: I_JournalEntryTP sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (2): Ipotesi: circa 53 righe lette da riscrivere
  - Rischio (2): Ipotesi: scrittura contabile; la copertura dei campi del parametro Post non è provata
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud di destinazione non approvato (decisione aperta)
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (2): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 53 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata con una fonte; ipotesi: non verificato (nessuna app SAP letta per i ratei da foglio).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** L'on-stack batte il side-by-side perché i dati sono in S/4HANA e serve consistenza locale: il side-by-side costa di più in impegno, dipendenze e costo e non c'è nessun requisito che lo giustifichi.
- **Cosa cambierebbe la classifica:** Se nascessero requisiti di utenti non SAP, più sistemi o cadenza di rilascio indipendente (oggi nessuna evidenza), il side-by-side diventerebbe confrontabile. Se la decisione sul pacchetto ABAP Cloud non creasse un pacchetto dedicato, l'on-stack a livello A non sarebbe dimostrabile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–15 giorni persona (rivisto dopo le risposte del ricercatore, era 5–12; tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: scrittura di dati SAP: BAPI_ACC_DOCUMENT_CHECK/POST → EML azione Post su I_JournalEntryTP (A); impegno e rischio alti dichiarati; copertura dei campi del parametro Post non letta, tipi tabella ZNOVA_TT_ACCGL/ACCCR non letti, attributo remote-enabled e chiamanti non noti.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 5): I_JournalEntryTP è rilasciato (A) on-premise, ma il parametro dell'azione Post D_JournalEntryPostParameter è notToBeReleasedStable on-premise (D, «No API»); BAPI_ACC_DOCUMENT_POST è notToBeReleased (C), quindi non c'è una classic API B. La scelta primaria resta A da confermare: serve provare che EML Post con quel parametro passa il controllo ABAP Cloud su 2025 on-premise; estremo alto alzato da 12 a 15 per il rischio (eventuale soluzione alternativa da progettare).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: EML Post/Validate su I_JournalEntryTP | 5 | 2 | 2 | 4 | 2 | 4 | 2 |
| 2 | `WRAPPER_INTERNAL` — A consumer + C wrapper su BAPI_ACC_DOCUMENT_POST (eccezione a tempo) | 2 | 3 | 3 | 4 | 2 | 2 | 3 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A`: Livello (5): Cosa dice SAP: BDEF I_JournalEntryTP C1 RELEASED; parametro in «conflitto» (sistema NTBR-S cloud / repository D); Impegno (2): ipotesi: ~53 righe + ristrutturazione importi annidati; Rischio (2): ipotesi: scrittura contabile; conflitto sullo stato del parametro; Impatto business (4): ipotesi: owner e utenti non noti; Dipendenze (2): Fatto: D_ABAP_CLOUD_TARGET e D_JE_ACTION_PARAMS aperte; Sostenibilità upgrade (4): ipotesi: abbassato da 5 a 4 per il parametro «non da rilasciare, stabile»; Costo (2): ipotesi: segue l'impegno (5–15 gg)
- `WRAPPER_INTERNAL`: Livello (2): Cosa dice SAP: BAPI_ACC_DOCUMENT_POST notToBeReleased, C (repository); Impegno (3): ipotesi; Rischio (3): ipotesi; Impatto business (4): ipotesi; Dipendenze (2): ipotesi: eccezione approvata con owner e scadenza; Sostenibilità upgrade (2): ipotesi; Costo (3): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi (prove BTP mancanti); Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- WRAPPER_INTERNAL è sotto B: resta solo come ripiego se D_JE_ACTION_PARAMS seguisse il repository (D); non è un obiettivo dell'analisi.
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **SIDE_BY_SIDE_BTP:** punteggiata ma dietro: nessun requisito la richiede (utenti non SAP, più sistemi, ciclo indipendente).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- LOWERED a B: non possibile, nessuna classic API B per la registrazione (BAPI_ACC_DOCUMENT_POST è C; BAPI_ACC_DOCUMENT_REV_POST è B ma storna, non registra).
- WRAPPER_INTERNAL (A+C): solo ripiego governato se D_JE_ACTION_PARAMS sceglie FOLLOW_REPOSITORY_D; sotto il livello obiettivo.
- SIDE_BY_SIDE_BTP: scartato (consistenza di registrazione nella LUW di S/4, nessun requisito side-by-side).


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_JE_ACTION_PARAMS (nuova): accettare EML Post/Change su I_JournalEntryTP con parametri «Not to be released, stable» come livello A dopo la prova di sintassi e ATC. L'unità entra in wave dopo questa decisione e D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Campi obbligatori e mappatura dei parametri Post di I_JournalEntryTP (D_JournalEntryPostParameter): la behavior definition è stata letta ma non il parametro dell'azione Post, quindi la copertura dei campi di BAPIACHE09/BAPIACGL09/BAPIACCR09 non è provata. **Per verificarlo:** Leggere sul sistema l'entità D_JournalEntryPostParameter e confrontarla campo per campo con le strutture BAPI.
- Il modulo è remote-enabled? L'attributo RFC non compare nel sorgente letto. **Per verificarlo:** Leggere gli attributi del modulo funzione (SE37) o il where-used lato SM59/RFC.
- Chi richiama il modulo e da dove arrivano i dati del foglio di budget. **Per verificarlo:** Chiedere al responsabile del team contabilità chi usa il modulo e con quale frequenza; verificare i job in SM37.
- Definizione dei tipi tabella ZNOVA_TT_ACCGL / ZNOVA_TT_ACCCR (nessun sorgente nella copia locale). **Per verificarlo:** Leggere i due tipi tabella sul sistema.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.
- **Dopo la revisione:** Attributo «remote-enabled» non verificato; tipo di riga dei due tipi tabella non letto (livello dell'unità, non dell'oggetto).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Conflitto sullo stato dei parametri dell'azione Post (sistema contro repository): vedi decisione D_JE_ACTION_PARAMS.
- Tipi tabella ZNOVA_TT_ACCGL / ZNOVA_TT_ACCCR non letti; campi BAPI realmente usati non visibili.
- Attributo remote-enabled del modulo e chiamanti esterni (foglio di budget): non verificati; se è chiamato via RFC serve anche D_RFC_CONSUMERS (non incluso finché non provato).

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- Nessuna fonte SAP risolve il «conflitto» (secondo giro del ricercatore): resta da provare con ATC e, se serve, con una domanda a SAP.

## Allineamento del potenziale (CC_POTENTIAL_REPORT, 2026-12-10, A-07 architetto Clean Core)

- **Decisioni comuni:** aggiunta D_JE_ACTION_PARAMS nella scheda (campo decisions e prerequisiti): era già elencata per l'unità in docs/program/decisions.json e nella revisione, mancava solo nella scheda.
- **Potenziale:** livello oggi C → raggiungibile A, revisione TO_CONFIRM, percorso ON_STACK_LEVEL_A, impegno 5–15 giorni persona invariato (docs/program/potential.json).
