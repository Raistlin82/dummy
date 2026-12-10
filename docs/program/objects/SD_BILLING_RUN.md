# Unità SD_BILLING_RUN — dossier

- **Unità:** SD_BILLING_RUN
- **Oggetti:** `PROG ZNOVA_SD_BILLING_RUN`, `PROG ZNOVA_SD_BILLING_RUN_F01`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** D → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (`ON_STACK_LEVEL_A_ABAP2UI5`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: Oggi D (UPDATE VBRK-ZUONR). Vuoto reale: AssignmentReference (= VBRK-ZUONR) è readonly nella BDEF di I_BillingDocumentTP, nessuna B. A regge solo spostando la scrittura: assegnazione sulla posizione cliente del documento contabile della fattura (EML Change su I_JournalEntryTP, _APARItems.AssignmentReference) o valorizzazione alla creazione della fattura.
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: Oggi D. VBRK-ZUONR non è scrivibile con API rilasciate (AssignmentReference readonly) e nessuna BAdI rilasciata della fatturazione riguarda l'assegnazione (secondo giro): resta una sola strada A, l'assegnazione sulla posizione cliente del documento contabile (EML Change su I_JournalEntryTP, «conflitto» sul parametro); lo scopo di business va confermato.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Assegnazione del numero di assegnazione (organizzazione commerciale + numero fattura) alle fatture del giorno che ne sono prive. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Assegna il numero di assegnazione (ZUONR = org. commerciale + numero fattura) alle fatture del giorno senza riferimento: UPDATE diretto su VBRK con checkbox di aggiornamento; le fatture sono già contabilizzate.
- **Chi la usa:** Non noto; nessuna transazione o SUBMIT trovati.
- **Quando:** Non noto (report lanciato a mano, con checkbox di aggiornamento).
- **Impatti:** Scrive direttamente sulla tabella delle fatture già contabilizzate: la scrittura rilasciata passa dal BDEF delle fatture e va validata con il responsabile della fatturazione (il campo potrebbe non propagarsi alla contabilità).
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 22 + 37 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 59 in 2 file.
- `znova_sd_billing_run.prog.abap` — 22 righe
- `znova_sd_billing_run_f01.prog.abap` — 37 righe; punti salienti (riga: testo): `5: FORM read_invoices.`; `6: SELECT * FROM vbrk INTO TABLE gt_vbrk`; `12: FORM set_assignment.`; `22: UPDATE vbrk SET zuonr = lv_zuonr`; `26: MODIFY gt_vbrk FROM gs_vbrk.`; `29: COMMIT WORK.`; `33: FORM write_log.`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL VBRK`: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_BILLINGDOCUMENTBASIC; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** COMMIT WORK, PARAMETERS, WRITE
- **Touchpoint (dalla stima):** UPDATE VBRK: D; VBRK SELECT *: C; I_BillingDocumentBasic: sola lettura.
- **Chiamanti e dipendenze:** Nessuna transazione/SUBMIT.
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[CR] VBRK — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_BillingDocumentBasic
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
2. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
3. **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
   - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10
   - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
   - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
4. **[CR] VBRK — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1/3 §2): notToBeReleased, C; successore I_BillingDocumentBasic (released, A, SD-BIL).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
5. **[HELP] ABAP Cloud — released APIs: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html; versioni linguistiche: ABENABAP_LANGUAGE_VERSIONS (help.sap.com/doc/abapdocu_latest_index_htm)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (researcher-1 §3 e researcher-3 §1); riferimento a D_UI_REPORTS: da verificare nella pagina
   - Estratto: Solo estratto letto dal ricercatore: in ABAP for Cloud Development si usano solo API rilasciate. Il divieto di report, WRITE, ALV classica e dynpro è un'affermazione della decisione D_UI_REPORTS e delle fonti dell'analisi; il testo preciso della pagina non è stato riletto qui.
   - Perché conta per l'unità: Spiega perché la UI del report va riprogettata e non solo la lettura dei dati.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).
- **[CR] I_BILLINGDOCUMENTTP — letta (aggiornamento dopo la revisione)** — fonte: letto sul sistema S4H il 2026-12-10. update e PostToAccounting; SUPERATO «nessuna scrittura rilasciata». Perché conta: scrittura rilasciata sulla fattura.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_BillingDocumentTP (DDLS) e R_BillingDocumentTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_BILLINGDOCUMENTTP.api-state.json, .ddls.txt, R_BILLINGDOCUMENTTP.bdef.txt (r. 99–106, 183–184)
  - Estratto: I_BillingDocumentTP C0/C1 RELEASED; nella BDEF base AssignmentReference (= zuonr) e DocumentReferenceID sono field ( readonly ); sulla testata è modificabile solo BillingDocumentDate (features : instance); update ( features : instance ). La vista espone CompanyCode, FiscalYear, AccountingDocument.
  - Perché conta per l'unità: La scrittura di VBRK-ZUONR non è coperta da un'API rilasciata: il livello A regge solo cambiando il punto in cui si scrive l'assegnazione.
- **[CR] I_BillingDocumentTP (BDEF e CDS_STOB) — repository SAP/abap-atc-cr-cv-s4hc**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §5, letto dal ricercatore il 2026-12-10
  - Estratto: released, A (SD-BIL); operazioni e campi aggiornabili non verificati dalla documentazione.
  - Perché conta per l'unità: Conferma il rilascio, non la scrivibilità del campo (che la BDEF letta esclude).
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

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[CR] Repository SAP/abap-atc-cr-cv-s4hc — BAdI rilasciati SD-BIL**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Trovati SD_BIL_FLEX_NUMBERING, LE_SHP_ICO_BILLINGDATA, BADI_J3RM_RN_BILLING, JVA_BADI_INVOICE_HEADER, FKK_EVENT_*, BADI_SD_UPDATE_PLVAL: nessuno riguarda il numero di assegnazione.
  - Perché conta per l'unità: La variante «valorizzare l'assegnazione alla creazione della fattura» con un punto di estensione rilasciato non ha un candidato.



## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- PROG ZNOVA_SD_BILLING_RUN: passed, nessun avviso.
- PROG ZNOVA_SD_BILLING_RUN_F01: failed — error MESSAGE(G46) r. 5: The REPORT/PROGRAM statement is missing, or the program type is INCLUDE. (falso positivo: è un include controllato da solo; il programma principale passa il controllo)

**Rilievi dal codice (non ATC, dalla stima):** UPDATE diretto su VBRK (D).

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL VBRK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_BILLINGDOCUMENTBASIC; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) + scrittura UPDATE diretta (errore) | I_BillingDocumentBasic (lettura); I_BillingDocumentTP (scrittura) | Lettura da I_BillingDocumentBasic; la scrittura (UPDATE diretto) diventa EML update su I_BillingDocumentTP |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (D):** UPDATE vbrk SET zuonr (include F01 r. 22) su fatture già contabilizzate: scrittura diretta su tabella SAP (VBRK C1 NOT_TO_BE_RELEASED, successore I_BillingDocumentBasic). Regola ATC scrittura→errore (deduzione D). Rischio funzionale: il campo non viene propagato alla registrazione contabile (ipotesi). ATC non processato.
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); dati S/4 in locale; estensione di un'applicazione S/4; nessun utente non SAP; nessun hub multi-sistema; nessuna cadenza di rilascio indipendente → on-stack. Prima di 60: STANDARD_FIRST (parità non provata), ANY_TO_REMOVED (nessuna prova di non uso), KEY_USER_LEVEL_A (nessun punto di estensione), A_RETAIN (non è A), CUSTOM_API_RELEASE (no). La scrittura rilasciata ora è evidenziata (09-followup); restano ipotesi il pacchetto ABAP Cloud (D_ABAP_CLOUD_TARGET) e il resolver non eseguito.
3. **Aggiornamento dopo le letture di approfondimento (09-followup, 2026-12-10):** AGGIORNAMENTO DI PERCORSO. Letta I_BILLINGDOCUMENTTP (C1 RELEASED): update (BillingDocument readonly), azioni CreateFromSDDocument, CreateCancellationDocument, PostToAccounting; I_BILLINGDOCUMENTREQUESTTP: CreateFromExternalData, Reject. Esiste quindi una scrittura rilasciata sulla fattura: percorso da ANY_TO_RESEARCH a ON_STACK_LEVEL_A (TO_ADAPT); non è più un caso singolo. Resta to_confirm che il campo di assegnazione (VBRK-ZUONR → AssignmentReference, letto in I_BillingDocumentBasic) sia aggiornabile con update di I_BillingDocumentTP: il controllo campo non è stato letto. Il livello D di partenza non cambia. Alternativa STANDARD_FIRST (valorizzare l'assegnazione alla creazione della fattura) resta ipotesi. Decisioni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
4. **Livello raggiungibile (A):** A solo se esiste un oggetto rilasciato che permetta di scrivere l'assegnazione sulla fattura: NESSUNA scrittura rilasciata letta sulla fatturazione [**superato:** I_BILLINGDOCUMENTTP è stata letta (update, PostToAccounting)] (solo vista di lettura I_BillingDocumentBasic, campo AssignmentReference) → to_confirm (testo della stima scritto prima delle letture di approfondimento: dove dice «to_confirm» o «non letto» vale l'aggiornamento al punto 3)
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: nella BDEF base R_BillingDocumentTP AssignmentReference (mapping zuonr) e DocumentReferenceID sono field ( readonly ); sulla testata solo BillingDocumentDate è modificabile. Il campo che manca è quindi proprio VBRK-ZUONR: nessuna update rilasciata lo scrive.
2. Nessuna classic API B per modificare la testata di una fattura è nota dalle letture: abbassare a B non è possibile.
3. Lettura del codice: la fattura è già registrata («the invoice is already posted»), quindi l'UPDATE su VBRK non cambia la partita contabile; se lo scopo è contabile, la scrittura rilasciata coerente è sulla posizione cliente del documento contabile (I_BillingDocumentTP espone CompanyCode, FiscalYear, AccountingDocument; D_JournalEntryChangeAPARItemP ha AssignmentReference).
4. Regola dell'analisi per un D che scrive dati SAP: scelta primaria la scrittura rilasciata ad A con impegno e rischio alti; qui l'equivalenza semantica (VBRK contro partita contabile) non è mostrata e resta il punto da verificare; la stima 5–12 gg può crescere (riprogettazione).

**Punti da verificare (il livello resta A):**
- Campo mancante: scrittura di VBRK-ZUONR (I_BillingDocumentTP.AssignmentReference readonly). Da verificare: lo scopo di business (assegnazione usata in contabilità clienti, cioè sulla partita, o solo sulla fattura SD?).
- Se lo scopo è contabile: EML Change su I_JournalEntryTP (_APARItems.AssignmentReference, dzuonr) con lo stesso «conflitto» sul parametro di Change (D_JE_ACTION_PARAMS).

**Impegno nell'evidenza:** Evidenza: conferma scritta del responsabile fatturazione/contabilità clienti sullo scopo del campo; prova in sviluppo della variante scelta; se nessuna variante regge, il trade-off si decide in CRW_APPROVE. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBRK-VBELN | I_BillingDocumentBasic.BillingDocument / I_BillingDocumentTP.BillingDocument | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/I_BILLINGDOCUMENTTP.ddls.txt (r. 30) |
| VBRK-FKDAT | …BillingDocumentDate | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| VBRK-VKORG | …SalesOrganization | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| VBRK-FKSTO | …BillingDocumentIsCancelled | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| VBRK-ZUONR (lettura) | I_BillingDocumentBasic.AssignmentReference | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| VBRK-ZUONR (scrittura) | LACUNA reale: R_BillingDocumentTP.AssignmentReference è field ( readonly ) — nessuna update rilasciata | docs/program/research/CC_POTENTIAL_REVIEW/R_BILLINGDOCUMENTTP.bdef.txt (r. 105, 184) |
| (variante contabile) documento della fattura | I_BillingDocumentTP.CompanyCode / FiscalYear / AccountingDocument → istanza I_JournalEntryTP | docs/program/research/CC_POTENTIAL_REVIEW/I_BILLINGDOCUMENTTP.ddls.txt (r. 90–92) |
| (variante contabile) assegnazione | D_JournalEntryChangeAPARItemP.AssignmentReference (dzuonr) sulla posizione cliente, azione Change | docs/program/research/CC_POTENTIAL_REVIEW/D_JOURNALENTRYCHANGEAPARITEMP.ddls.txt |
| COMMIT WORK / p_upd | COMMIT ENTITIES solo con p_upd | regola RAP |

**Vuoti reali dopo la lettura:** VBRK-ZUONR (scrittura).

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: nessuna BAdI rilasciata della fatturazione riguarda il numero di assegnazione (SD_BIL_FLEX_NUMBERING e gli altri trovati no): la variante «alla creazione della fattura con un punto di estensione rilasciato» non ha un candidato e passa tra le alternative scartate (salvo ritorno allo standard con customizing, non verificato).
2. Resta la variante contabile (EML Change su I_JournalEntryTP), che dipende anche da D_JE_ACTION_PARAMS, il cui «conflitto» il secondo giro non ha risolto. Risposta invariata: TO_CONFIRM, livello A; se lo scopo è solo la fattura SD (non la partita), A non è dimostrabile con le letture di oggi e il trade-off va in CRW_APPROVE.



## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5)**
  - Livello = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (sezione Cosa dice SAP)
  - Impegno = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 3 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 2 — fatto: installazione Basis per la produzione (sezione Decisione comune)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5); Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato. Nota: la stima iniziale aveva riportato punteggi di ipotesi per questa strada (parità non provata): non sono stati riportati nella scheda, perché senza funzione SAP e fonte la regola del metodo non li ammette.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) è prima di Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) (ordine della stima): vince su Impegno, Costo; perde su Livello, Impatto business, Dipendenze, Sostenibilità upgrade. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello D → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–12 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatori scrittura e UI»: livello oggi D: UPDATE VBRK-ZUONR su fatture contabilizzate → EML update su I_BillingDocumentTP (letto); aggiornabilità di AssignmentReference non letta (controllo campo); app abap2UI5; impegno e rischio alti dichiarati.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack A: assegnazione sulla partita contabile (EML Change su I_JournalEntryTP) + UI abap2UI5 | 4 | 2 | 2 | 3 | 2 | 4 | 2 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack A con RAP/Fiori elements (stessa scrittura) | 4 | 1 | 2 | 3 | 2 | 4 | 1 |
| 3 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 3 | 1 | 2 | 2 | 1 | 3 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A_ABAP2UI5`: Livello (4): Cosa dice SAP: I_JournalEntryTP C1 RELEASED, parametro in «conflitto»; VBRK non scritto; Impegno (2): ipotesi: riprogettazione (5–12 gg o più); Rischio (2): ipotesi: equivalenza semantica non mostrata; Impatto business (3): ipotesi: cambia dove si vede l'assegnazione; Dipendenze (2): Fatto: D_JE_ACTION_PARAMS, D_UI_REPORTS, D_ABAP_CLOUD_TARGET aperte; Sostenibilità upgrade (4): ipotesi; Costo (2): ipotesi
- `ON_STACK_LEVEL_A_RAP_FIORI`: Livello (4): come sopra; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (3): ipotesi; Dipendenze (2): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (3): ipotesi: stessa lacuna di scrittura; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (3): ipotesi; Costo (1): ipotesi
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** l'assegnazione si può valorizzare nel processo di creazione della fattura (configurazione di copia/assegnazione) invece di correggerla dopo — ipotesi, nessuna fonte letta. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.
- **STANDARD_FIRST (punteggi della stima):** non riportati, vedi sopra.

Alternative scartate nel registro (objects.json): Scartate: KEY_USER (nessun punto di estensione), SIDE_BY_SIDE_BTP (consistenza locale), HYBRID, WRAPPER/B (nessuna classic API). STANDARD_FIRST: valorizzare l'assegnazione alla creazione della fattura (ipotesi, nessuna fonte). UI: abap2UI5 (pronta in sviluppo, produzione dopo installazione Basis) o RAP+Fiori. Scrittura: EML update su I_BillingDocumentTP (campo da confermare).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- EML update di I_BillingDocumentTP.AssignmentReference: scartata, il campo è readonly (BDEF letta).
- LOWERED a B: nessuna classic API per modificare la testata della fattura.
- UPDATE diretto mantenuto: D, non ammesso come obiettivo.
- Valorizzazione alla creazione della fattura (ritorno allo standard o punto di estensione della fatturazione): possibile, non punteggiata (nessuna funzione o BAdI letta con fonte).


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo)
  - Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis.
  - Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_JE_ACTION_PARAMS (se la variante è contabile), D_ABAP_CLOUD_TARGET, D_UI_REPORTS. Non è un caso singolo: dopo la conferma dello scopo il programma la porta avanti.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Parità del processo standard (ipotesi). Servirebbe: una fonte SAP sull'app o sul processo standard e la conferma del responsabile di processo.
- Il campo di assegnazione (VBRK-ZUONR → AssignmentReference) è aggiornabile con update di I_BillingDocumentTP? Il controllo campo non è stato letto (servirebbe la lettura del BDEF/DDL di I_BillingDocumentTP).
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Scopo di business di VBRK-ZUONR dopo la registrazione.
- Punto di estensione rilasciato della fatturazione per valorizzare l'assegnazione alla creazione: non cercato (nessuna lettura).

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- Se lo scopo di business è il campo della fattura SD e non la partita contabile, nessuna strada A o B è stata trovata: trade-off in CRW_APPROVE.



## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBRK-VBELN | I_BillingDocumentBasic.BillingDocument | letto nel DDL (09-followup/fields-all.md) |
| VBRK-FKDAT | I_BillingDocumentBasic.BillingDocumentDate | letto nel DDL (09-followup/fields-all.md) |
| VBRK-VKORG | I_BillingDocumentBasic.SalesOrganization | letto nel DDL (09-followup/fields-all.md) |
| VBRK-FKSTO | I_BillingDocumentBasic.BillingDocumentIsCancelled | letto nel DDL (09-followup/fields-all.md) |
| VBRK-ZUONR | I_BillingDocumentBasic.AssignmentReference (semantica da confermare) | letto nel DDL (09-followup/fields-all.md) |

## Allineamento del potenziale (CC_POTENTIAL_REPORT, 2026-12-10, A-07 architetto Clean Core)

- **Decisioni comuni:** aggiunta D_JE_ACTION_PARAMS nella scheda (campo decisions e prerequisiti): era già in docs/program/decisions.json per la variante contabile scelta dalla revisione.
- **Stima ricalcolata dopo la revisione:** 5–12 → **6–14 giorni persona** (confidenza bassa). Motivo: la scrittura passa dalla fattura SD (AssignmentReference readonly in I_BillingDocumentTP) alla posizione cliente del documento contabile della fattura: ricerca del documento (CompanyCode, FiscalYear, AccountingDocument di I_BillingDocumentTP), EML Change su I_JournalEntryTP (_APARItems.AssignmentReference), conferma dello scopo di business, collaudo congiunto vendite/contabilità. Base: FI_DUNNING_NOTES (5–12, stessa azione Change) più il passaggio tra moduli (+1/+2). La prova sui parametri dell'azione resta un'attività di D_JE_ACTION_PARAMS, fuori dall'unità.
- **Potenziale:** livello oggi D → raggiungibile A, revisione TO_CONFIRM, percorso ON_STACK_LEVEL_A (docs/program/potential.json; scheda: estimate.revisedFromLowPd/HighPd, estimate.reviewUpdate).
