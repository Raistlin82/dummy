# Unità SD_CREDIT_CHECK — dossier

- **Unità:** SD_CREDIT_CHECK
- **Oggetti:** `PROG ZNOVA_SD_CREDIT_CHECK`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** C → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (`ON_STACK_LEVEL_A_ABAP2UI5`)
- **Decisioni comuni:** D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: KNKK → I_CreditManagementAccount (limite) + somma di I_CreditExposureItem (C1 RELEASED); il job notturno → application job (IF_APJ_*, C1 RELEASED). Vuoto reale: categorie di esposizione per SKFOR, SSOBL, SAUFT (customizing UKMCOMM_TYPES non letto).
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: A con I_CreditManagementAccount + somma di I_CreditExposureItem e application job (C1 RELEASED). Categorie standard documentate; mappatura non documentata: ipotesi SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100 (+400/500) — totale = somma delle categorie non statistiche; da confermare sul customizing.
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Controllo notturno del credito: clienti oltre la soglia percentuale del fido rispetto all'esposizione, per area di controllo. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Job notturno del credito: clienti oltre la soglia % del fido (KLIMK) rispetto a SKFOR+SSOBL+SAUFT da KNKK, per area di controllo.
- **Chi la usa:** Dichiarato nel commento come job notturno; il job non è visibile (SM37 non letta). Utenti non noti.
- **Quando:** Di notte, per commento nel codice (schedulazione non verificata).
- **Impatti:** Dipende da D_CREDIT_MGMT: se il cliente usa SAP Credit Management il dato del fido cambia fonte; l'esposizione non è nella vista rilasciata letta.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 27 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 27 in 1 file.
- `znova_sd_credit_check.prog.abap` — 27 righe; punti salienti (riga: testo): `15: SELECT kunnr, klimk, skfor, ssobl, sauft`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL KNKK`: C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** PARAMETERS, WRITE
- **Touchpoint (dalla stima):** KNKK: C (NOT_RELEASED); I_CreditManagementAccount: C1 RELEASED.
- **Chiamanti e dipendenze:** Dichiarato «nightly job» (commento): job non visibile (SM37 non letta).
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[SIMPLIFICATION_ITEM] SAP Credit Management (FIN-FSCM-CR) — nota 2270544 (testo non letto)**
   - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10
   - Estratto: Il credit management classico (KNKK) è sostituito da SAP Credit Management FSCM (UKMBP_CMS_SGM, conto crediti per business partner e segmento); collegamento KNKK→FIN-FSCM come SI non trovato esplicitamente
   - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
2. **[CR] KNKK — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_RELEASED, nessun successore (I_CreditManagementAccount C1 RELEASED è il candidato)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
4. **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app**
   - Fonte e data: https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10
   - Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili)
   - Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
5. **[CR] KNKK — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1b §5): KNKK non trovata; I_CreditManagementAccount released, A, FIN-FSCM-CR.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
6. **[HELP] ABAP Cloud — released APIs: https://help.sap.com/doc/abapdocu_cp_index_htm/CLOUD/en-US/ABENRELEASED_APIS.html; versioni linguistiche: ABENABAP_LANGUAGE_VERSIONS (help.sap.com/doc/abapdocu_latest_index_htm)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (researcher-1 §3 e researcher-3 §1); riferimento a D_UI_REPORTS: da verificare nella pagina
   - Estratto: Solo estratto letto dal ricercatore: in ABAP for Cloud Development si usano solo API rilasciate. Il divieto di report, WRITE, ALV classica e dynpro è un'affermazione della decisione D_UI_REPORTS e delle fonti dell'analisi; il testo preciso della pagina non è stato riletto qui.
   - Perché conta per l'unità: Spiega perché la UI del report va riprogettata e non solo la lettura dei dati.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.
- **[CR] I_CreditExposureItem — stato di rilascio on-premise (S4CORE, FIN-FSCM-CR)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: released, Clean Core A; campi BusinessPartner, CreditSegment, CreditManagementLineItem, BusinessObjectType, CreditExposureCategory, ExposureAmount, HedgedAmount, Currency, OriginalLiableBusinessPartner; autorizzazioni B_BUPA_GRP, B_BUPA_RLT, B_BUP_DCPD, B_BUP_PCPT, F_UKM_SGMT. Mappa da KNKK SKFOR/SSOBL/SAUFT a CreditExposureCategory NON verificata. Perché conta per l'unità: è la fonte rilasciata dell'esposizione di credito che mancava a I_CreditManagementAccount: riduce la lacuna e l'intervallo d'impegno.
- **[HELP] I_CreditExposureItem — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/93e5af96e585443b9481349e9fec8545.html (2025.002); task list di conversione FI-AR-CR → FIN-FSCM-CR: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/0bfd0ef8ac604566b03299809b86b10e/3c71a457bc4a6c10e10000000a441470.html (2025 FPS02)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: «current credit exposure items associated with specific business partners and credit segments». Simplification Item di KNKK non trovato. Perché conta per l'unità: conferma lo scopo della vista e la dipendenza dall'adozione di FSCM (D_CREDIT_MGMT).
- **[CR] IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT, CL_APJ_RT_API — stato di rilascio on-premise (SAP_BASIS, BC-SRV-APS-APJ)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: released, Clean Core A; anche IF_APJ_DT_DEFAULTS, IF_APJ_RT_RUN, IF_APJ_TYPES, IF_APJ_JT_CHECK_20, CL_APJ_DT_CREATE_CONTENT; deprecati IF_APJ_JT_CHECK e CL_APJ_SCP_TOOLS. SAJC/SAJT come API e release di partenza: da verificare. Perché conta per l'unità: il «nightly job» del credito ha una strada rilasciata (application job ABAP Cloud).
- **[HELP] Application jobs: https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/99dcde1a72ed4e7fb0959ead46a7fbf5.html ; https://help.sap.com/docs/BTP/65de2977205c403bbc107264b8eccf4b/e58737f463534a23bff0e9f21f7ee6d0.html** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: documentazione BTP degli application job (solo estratto). Perché conta per l'unità: modello del job applicativo che sostituisce il job classico.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_CreditExposureItem (DDLS) — stato di rilascio e DDL letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.api-state.json, .ddls.txt
  - Estratto: C1 RELEASED con useInSAPCloudPlatform=true (C0/C2 non rilasciati); select from ukm_item (voci singole FSCM); chiavi BusinessPartner, CreditSegment, CreditManagementLineItem; CreditExposureCategory ← comm_typ; ExposureAmount ← amount; HedgedAmount; Currency; il tipo di somma (sum_typ) è commentato.
  - Perché conta per l'unità: È la fonte rilasciata dell'esposizione di credito: l'esposizione si ottiene sommando le voci per business partner, segmento e categoria.
- **[CR] I_CreditExposureTotal, I_CreditExposureCategory(+Text), DTEL/DOMA UKM_COMM_TYP, TABL UKMCOMM_TYPES — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSURETOTAL.api-state.json, I_CREDITEXPOSURECATEGORY.api-state.json, DOMA-UKM_COMM_TYP.txt, TABL-UKMCOMM_TYPES.txt
  - Estratto: Totali e categorie: NOT_RELEASED. Dominio UKM_COMM_TYP CHAR 3 senza valori fissi, tabella valori UKMCOMM_TYPES (customizing, classe di consegna E, campi x_ignore_date, x_use_aging, statistical_val): contenuto non letto.
  - Perché conta per l'unità: Quale categoria corrisponde a partite aperte (SKFOR), impegni speciali (SSOBL) e ordini aperti (SAUFT) si sa solo dal customizing: è il vuoto reale della mappa.
- **[SIMPLIFICATION_ITEM] Simplification List 1511 FPS02, Credit Management — https://help.sap.com/doc/pdfa4322f56824ae221e10000000a4450e5/1511%20002/en-US/SIMPL_OP1511_FPS02.pdf (nota 2270544 «S4TWL - Credit Management» citata, non letta); ID del SI per la 2025 non ottenuto**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §3, letto dal ricercatore il 2026-12-10
  - Estratto: «Credit Management (FI-AR-CR) is not available as part of SAP S/4HANA. The functional equivalent in SAP S/4HANA is SAP Credit Management (FIN-FSCM-CR).»
  - Perché conta per l'unità: KNKK (FI-AR-CR) non è un obiettivo in S/4HANA: la scelta di D_CREDIT_MGMT è di fatto FSCM; resta da verificare che FSCM sia attivo e alimentato sul sistema.
- **[HELP] CDS Views for Receivables Management — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/ef6799c84da64eb3aa51ba8b4eed8d3c.html?version=2025.002**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §3, letto dal ricercatore il 2026-12-10
  - Estratto: I_CreditExposureItem, I_CreditManagementAccount, I_CreditManagementBP, I_CreditManagementSegment(+Txt): released, A (FIN-FSCM-CR). Mappa KNKK-SKFOR/SSOBL/SAUFT → categorie: non trovata.
  - Perché conta per l'unità: Conferma da una seconda fonte il rilascio delle viste del credito sulla release dell'analisi.
- **[CR] IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT, CL_APJ_RT_API, CL_APJ_DT_CREATE_CONTENT — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/INTF-IF_APJ_*.api-state.json, CLAS-CL_APJ_*.api-state.json
  - Estratto: C1 RELEASED, utilizzabili in ABAP Cloud.
  - Perché conta per l'unità: Il job notturno si sostituisce con un application job rilasciato.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[HELP] Liability Categories (S/4HANA on-premise 2025 FPS02) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/c4cec0e941fb4163959cb7d9916c0256.html; Credit Exposure Category (S/4HANA Cloud 2608.500) — https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/4afbe04131d54863868d5afd7c6d6ba3.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2, letto dal ricercatore il 2026-12-10
  - Estratto: Categorie standard: 100 Open Orders, 200 Open Invoices, 300 Special Credit Exposure, 400 Delivery Value, 500 Billing Document Value (in cloud anche 110, 150, 410, 550). Customizing: FSCM > Credit Management > Credit Risk Monitoring > Credit Exposure Update > Define Liability Categories.
  - Perché conta per l'unità: Dà i valori candidati di CreditExposureCategory; la corrispondenza con i campi KNKK non è documentata.
- **[HELP] BI Content 7.57, campi KNKK — https://help.sap.com/docs/BI_CONTENT_757/a8bf810ad0e94bb4a6527e93881dab18/607d895360b93d58e10000000a174cb4.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2, letto dal ricercatore il 2026-12-10
  - Estratto: SKFOR = «Total receivables (for credit limit check)»; SSOBL = «Relevant special liability for credit limit check»; SAUFT non trovato. Mappatura esplicita KNKK → categorie non trovata; inferenza del ricercatore (non documentata): SKFOR ≈ 200 (+500/400), SSOBL ≈ 300, SAUFT ≈ 100.
  - Perché conta per l'unità: Base dell'ipotesi di mappatura delle categorie, da confermare sul customizing.



## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- PROG ZNOVA_SD_CREDIT_CHECK: passed — warning MESSAGE(G5I) r. 22: For the result of a computation with type P, the type P(8,0) is used here implicitly because it is not possible to determine the needed length and decimal places in general. (avviso non Clean Core)
- PROG ZNOVA_SD_CREDIT_CHECK: passed — warning MESSAGE(G5I) r. 23: For the result of a computation with type P, the type P(8,0) is used here implicitly because it is not possible to determine the needed length and decimal places in general. (avviso non Clean Core)

**Rilievi dal codice (non ATC, dalla stima):** KNKK non rilasciata; lacuna campi esposizione.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL KNKK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | nessun successore dal sistema; candidato I_CreditManagementAccount (C1 RELEASED) | Dipende da D_CREDIT_MGMT; il limite si legge in I_CreditManagementAccount, l'esposizione non è esposta dalla vista letta: fonte rilasciata alternativa da cercare |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** KNKK: C1 NOT_RELEASED, nessun successore dal sistema; assente nel Cloudification Repository. SI credit management (nota 2270544). Avvisi G5C/G5I (P(8,0) implicito, r. 22–23).
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
3. **Aggiornamento dopo le letture di approfondimento (09-followup, 2026-12-10):** Confermata la lacuna reale: I_CreditManagementAccount non espone SKFOR/SSOBL/SAUFT (esposizione); fonte rilasciata alternativa non ancora cercata. A resta to_confirm per questo; in attesa di D_CREDIT_MGMT.
4. **Livello raggiungibile (A):** A con I_CreditManagementAccount (limite) — LACUNA: esposizione (SKFOR, SSOBL, SAUFT) assente nella vista → to_confirm; job → job applicativo (classe IF_APJ) (testo della stima scritto prima delle letture di approfondimento: dove dice «to_confirm» o «non letto» vale l'aggiornamento al punto 3)
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: come FI_CREDIT_EXPOSURE (I_CreditExposureItem rilasciata, totali e categorie non rilasciati, valori di categoria solo nel customizing). Qui il programma somma tutto l'utilizzo (SKFOR + SSOBL + SAUFT): la somma di tutte le categorie non statistiche è il candidato più semplice, ma l'equivalenza va provata.
2. Application job: IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT, CL_APJ_RT_API C1 RELEASED: la parte di schedulazione è coperta.
3. Dipendenze: stessa decisione comune di FI_CREDIT_EXPOSURE (D_CREDIT_MGMT); le due unità vanno nella stessa wave.

**Punti da verificare (il livello resta A):**
- Categorie (UKMCOMM_TYPES.comm_typ, flag statistical_val) che corrispondono a SKFOR, SSOBL e SAUFT; in alternativa somma di tutte le categorie non statistiche (equivalenza da provare).
- FSCM attivo (D_CREDIT_MGMT) e mappatura KKBER → CreditSegment; soglia % per segmento.

**Impegno nell'evidenza:** Evidenza: lettura del customizing UKMCOMM_TYPES; confronto dei totali con il credit management in sviluppo; conferma del responsabile credito. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-KUNNR | I_CreditExposureItem.BusinessPartner / I_CreditManagementAccount.BusinessPartner (cliente → BP: ipotesi CVI) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt |
| KNKK-KKBER (parametro p_kkber) | CreditSegment (mappatura area → segmento da definire) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| KNKK-KLIMK (> 0) | I_CreditManagementAccount.CustomerCreditLimitAmount (CreditLimitIsZero disponibile) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| KNKK-SKFOR | SOMMA ExposureAmount con categoria «partite aperte» — LACUNA: valore non letto | docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt, TABL-UKMCOMM_TYPES.txt |
| KNKK-SSOBL | SOMMA ExposureAmount con categoria «impegni speciali» — LACUNA: valore non letto | docs/program/research/CC_POTENTIAL_REVIEW/TABL-UKMCOMM_TYPES.txt |
| KNKK-SAUFT | SOMMA ExposureAmount con categoria «ordini aperti» — LACUNA: valore non letto | docs/program/research/CC_POTENTIAL_REVIEW/TABL-UKMCOMM_TYPES.txt |
| SKFOR+SSOBL+SAUFT (totale) | candidato: SOMMA di ExposureAmount su tutte le categorie con statistical_val vuoto (da provare) | docs/program/research/CC_POTENTIAL_REVIEW/TABL-UKMCOMM_TYPES.txt (campo statistical_val) |
| job notturno (SM36/SM37) | application job: IF_APJ_DT_EXEC_OBJECT / IF_APJ_RT_EXEC_OBJECT | docs/program/research/CC_POTENTIAL_REVIEW/INTF-IF_APJ_*.api-state.json |

**Vuoti reali dopo la lettura:** KNKK-SKFOR; KNKK-SSOBL; KNKK-SAUFT.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: categorie standard documentate (100, 200, 300, 400, 500); SAUFT non documentato. Ipotesi (ricercatore e mia, non documentata): SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100, con 400/500 più vicini al valore di vendita (SAUFT) che ai crediti. Per questa unità conta il totale SKFOR+SSOBL+SAUFT: la somma di tutte le categorie non statistiche resta il candidato più semplice. Risposta invariata: TO_CONFIRM, livello A.

**Punti da verificare aggiornati (il livello resta A):**
- Confermare sul customizing (Define Liability Categories / UKMCOMM_TYPES) l'ipotesi SKFOR ≈ 200, SSOBL ≈ 300, SAUFT ≈ 100 (+400/500), o direttamente l'equivalenza del totale con la somma delle categorie non statistiche; FSCM attivo; KKBER → CreditSegment.

#### Mappa campo per campo — righe aggiunte nel secondo giro (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-SKFOR (revisione, 2° giro) | categoria '200' (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |
| KNKK-SSOBL (revisione, 2° giro) | categoria '300' (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |
| KNKK-SAUFT (revisione, 2° giro) | categoria '100' (+ '400', '500': ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |
| SKFOR+SSOBL+SAUFT | somma di ExposureAmount su 100, 200, 300, 400, 500 (categorie non statistiche; ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |



## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 2 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
| 3 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5)**
  - Livello = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (sezione Cosa dice SAP)
  - Impegno = 4 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 4 — ipotesi da confermare
  - Impatto business = 3 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 2 — fatto: installazione Basis per la produzione (sezione Decisione comune)
  - Sostenibilità upgrade = 3 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 4 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 3 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare (UI nuova per gli utenti)
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (27 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5); Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 (ON_STACK_LEVEL_A_ABAP2UI5) è prima di Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements (ON_STACK_LEVEL_A_RAP_FIORI) (ordine della stima): vince su Impegno, Rischio, Costo; perde su Livello, Impatto business, Dipendenze, Sostenibilità upgrade. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. I due casi sono vicini: la classifica va confermata in revisione (A-02).

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–8 giorni persona (rivisto dopo le risposte del ricercatore, era 4–10; tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatore UI»: report di 27 righe: KNKK → SAP Credit Management secondo D_CREDIT_MGMT; lacuna reale sull'esposizione (SKFOR/SSOBL/SAUFT); dichiarato «nightly job»: l'esecuzione notturna in ABAP Cloud richiede un application job (estremo alto), oltre all'app abap2UI5 primaria.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punti 3 e 6): I_CreditExposureItem rilasciata (A) on-premise per l'esposizione (mappa SKFOR/SSOBL/SAUFT → CreditExposureCategory da verificare); le API degli application job (IF_APJ_DT_EXEC_OBJECT, IF_APJ_RT_EXEC_OBJECT, CL_APJ_RT_API) sono rilasciate (A) on-premise: il job notturno ha una strada rilasciata. Intervallo ridotto da 4–10 a 3–8.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — On-stack A (viste del credito + application job) con lista abap2UI5 | 5 | 3 | 3 | 4 | 2 | 5 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — On-stack A con RAP/Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A_ABAP2UI5`: Livello (5): Cosa dice SAP: I_CreditExposureItem, I_CreditManagementAccount, IF_APJ_* C1 RELEASED; Impegno (3): ipotesi (3–8 gg); Rischio (3): ipotesi: categorie non provate; Impatto business (4): ipotesi; Dipendenze (2): Fatto: D_CREDIT_MGMT, D_UI_REPORTS, D_ABAP_CLOUD_TARGET aperte; Sostenibilità upgrade (5): Cosa dice SAP: C1 RELEASED; Costo (3): ipotesi
- `ON_STACK_LEVEL_A_RAP_FIORI`: Livello (5): come sopra; Impegno (2): ipotesi; Rischio (3): ipotesi; Impatto business (4): ipotesi; Dipendenze (3): ipotesi; Sostenibilità upgrade (5): ipotesi; Costo (2): ipotesi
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

Alternative scartate nel registro (objects.json): Scartate: KEY_USER (nessun punto di estensione pertinente), SIDE_BY_SIDE_BTP (consistenza locale, nessun utente non SAP, costo alto), HYBRID (nessuna parte side-by-side), WRAPPER/B_KEEP (nessuna classic API per i tocchi C). UI: abap2UI5 (pronta in sviluppo, produzione dopo installazione Basis) o RAP+Fiori.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- KEEP_KNKK: non è un obiettivo in S/4HANA (Simplification List 1511).
- I_CreditExposureTotal: NOT_RELEASED.


## Decisione comune

- **D_CREDIT_MGMT — Credit management: KNKK o SAP Credit Management (FIN-FSCM-CR)** (stato OPEN; decide: Responsabile credito/finanza del cliente con l'architetto)
  - Domanda: Il cliente gestisce il credito con SAP Credit Management FSCM (conto crediti per business partner e segmento) o i dati classici di KNKK sono ancora la fonte? Le due unità che leggono KNKK dipendono da questa risposta.
  - Raccomandazione: FSCM_CR: è il modello SAP di S/4HANA (SI nota 2270544); l'analisi non può confermarlo dai dati del sistema.
- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo)
  - Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis.
  - Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_CREDIT_MGMT (aggiornata), D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Vista di esposizione rilasciata. Servirebbe: la ricerca di una vista rilasciata che esponga l'esposizione di credito (SKFOR, SSOBL, SAUFT).
- Se il cliente usa SAP Credit Management FSCM. Servirebbe: la risposta del responsabile credito (D_CREDIT_MGMT).
- Job schedulato: non letto. Servirebbe: la lettura dei job (SM37) sul sistema.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Valori delle categorie di esposizione.
- Job schedulato non letto (SM37).

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- Mappatura KNKK → categorie solo ipotetica; SAUFT non documentato.



## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-KKBER | I_CreditManagementAccount.CreditSegment (mappatura area→segmento da definire) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount (livello conto crediti per segmento, non per area di controllo KKBER) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-SKFOR | LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata | LACUNA reale (DDL letto) |
| KNKK-SSOBL | LACUNA reale: come sopra | LACUNA reale (DDL letto) |
| KNKK-SAUFT | LACUNA reale: come sopra | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** KNKK-SKFOR → LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata; KNKK-SSOBL → LACUNA reale: come sopra; KNKK-SAUFT → LACUNA reale: come sopra.
