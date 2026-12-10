# Unità FI_CREDIT_EXPOSURE — Credito residuo del cliente

- **Unità:** FI_CREDIT_EXPOSURE
- **Oggetti:** `CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE`
- **Package:** ZNOVA_FI
- **Livello oggi → raggiungibile:** C → A (A con I_CreditManagementAccount (C1 RELEASED); LACUNA: campi di esposizione (SKFOR, SSOBL) non presenti nella vista → to_confirm) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `ON_STACK_LEVEL_A`
- **Stato nel registro:** TO_ADAPT
- **Decisioni comuni:** D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: A con I_CreditManagementAccount (limite) + somma di I_CreditExposureItem (esposizione), entrambe C1 RELEASED; vuoto reale: quale CreditExposureCategory corrisponde a SKFOR e SSOBL (valori in UKMCOMM_TYPES, non letti); KNKK non è un obiettivo in S/4HANA.
- **Revisione A-02 (secondo giro, 2026-12-10):** risposta invariata **TO_CONFIRM**, livello dopo la revisione **A**. Motivo aggiornato: A con I_CreditManagementAccount + somma di I_CreditExposureItem (C1 RELEASED). Categorie standard documentate (100, 200, 300, 400, 500); mappatura KNKK → categorie non documentata: ipotesi SKFOR ≈ 200 (eventualmente +400/500), SSOBL ≈ 300, da confermare sul customizing UKMCOMM_TYPES.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/FI_CREDIT_EXPOSURE.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

La classe calcola il credito ancora disponibile di un cliente in un'area di controllo crediti: limite di credito (KLIMK) meno gli importi di esposizione SKFOR e SSOBL, letti dalla tabella KNKK (r. 16–22).

Chi la usa e quando: owner e utenti non noti, nessun chiamante statico, nessun dato d'uso. Ipotesi: serve al credito/finanza clienti; potrebbe essere richiamata da altro codice dinamico o da un job (non verificato).

Impatti: dipende dalla scelta del cliente tra credit management classico (KNKK) e SAP Credit Management FSCM; la stessa scelta riguarda l'unità SD_CREDIT_CHECK (altro package). I dati di esposizione non sono coperti dalla vista rilasciata letta: oggi la riscrittura completa non è dimostrata.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE: classe pubblica finale, un metodo GET_FREE_CREDIT (IV_KUNNR, IV_KKBER → importo P15,2), 25 righe.
- **Tabelle:** KNKK (SELECT SINGLE KLIMK, SKFOR, SSOBL; r. 16–20).
- **Chiamate:** Nessuna chiamata a classi o moduli funzione.
- **Dimensione:** 26 righe. Cloni: nessuno (cloneOf = null). Touchpoint: KNKK: C (NOT_RELEASED); I_CreditManagementAccount: C1 RELEASED; I_CreditManagementBP: RELEASED; I_CreditManagementPartner: NOT_RELEASED.
- **Chiamanti e dipendenze (where-used):** Nessun chiamante statico (07-usages). Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova_fi/zcl_nova_fi_credit_exposure.clas.abap` (25 righe) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] SAP Credit Management (FIN-FSCM-CR) — nota 2270544 (testo non letto)**
  - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10.
  - Estratto: Il credit management classico (KNKK) è sostituito da SAP Credit Management FSCM (UKMBP_CMS_SGM, conto crediti per business partner e segmento); collegamento KNKK→FIN-FSCM come SI non trovato esplicitamente
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] KNKK**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 NOT_RELEASED, nessun successore (I_CreditManagementAccount C1 RELEASED è il candidato)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] Cloudification Repository: KNKK**
  - Fonte e data: Cloudification Repository (SAP/abap-atc-cr-cv-s4hc), letto dal ricercatore il 2026-12-10
  - Estratto: KNKK: nessun record nel dataset di release (stato non determinabile da questa fonte); candidato rilasciato: I_CreditManagementAccount (released, livello A, componente FIN-FSCM-CR)
  - Perché conta per l'unità: Il Cloudification Repository non dà un livello per la tabella: il livello resta Unknown, provvisoriamente C.
- **[HELP] SAP Help, «Payment Behavior Summary» (SAP ERP 6.18), https://help.sap.com/docs/SAP_ERP/3eb91abaa20c4dc696ab706d9d50cb74/e04d382e6c474e4cb66cb7014407eb28.html**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: UKMBP_CMS_SGM è la struttura dati del conto crediti di SAP Credit Management FSCM.
  - Perché conta per l'unità: Spiega il modello di destinazione (conto crediti per business partner e segmento); il collegamento esplicito KNKK → FIN-FSCM come Simplification Item non è stato trovato.
- **[CR] I_CREDITMANAGEMENTACCOUNT, campi (DDL letto nel follow-up)**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: Presenti: CustomerCreditLimitAmount, CreditLimitCalculatedAmount, CreditLimitRequestedAmount, CreditSegmentCurrency, CreditAccountIsBlocked. Assente: l'esposizione di credito (equivalenti di SKFOR, SSOBL, SAUFT). Chiave: BusinessPartner, CreditSegment.
  - Perché conta per l'unità: Mostra la lacuna reale che impedisce di dichiarare completa la riscrittura.
- **[NOTE] Nota SAP 3752345 (richiede 3762392), quick fix del check «Usage of APIs»**
  - Fonte e data: citata nel blog ATC ba-p/14186130 del 26/08/2025, letta dal ricercatore il 2026-12-10; la nota su me.sap.com non è leggibile
  - Estratto: Il quick fix copre solo le SELECT dirette su tabelle standard con un CDS successore e tutti i campi mappabili.
  - Perché conta per l'unità: Spiega perché nessun quick fix è stato proposto: senza finding ATC non c'è un campione, e i quick fix provati sugli avvisi di sintassi non hanno dato proposte.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[CR] I_CreditExposureItem — stato di rilascio on-premise (S4CORE, FIN-FSCM-CR)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: released, Clean Core A; campi BusinessPartner, CreditSegment, CreditManagementLineItem, BusinessObjectType, CreditExposureCategory, ExposureAmount, HedgedAmount, Currency, OriginalLiableBusinessPartner; autorizzazioni B_BUPA_GRP, B_BUPA_RLT, B_BUP_DCPD, B_BUP_PCPT, F_UKM_SGMT. Mappa da KNKK SKFOR/SSOBL/SAUFT a CreditExposureCategory NON verificata. Perché conta per l'unità: è la fonte rilasciata dell'esposizione di credito che mancava a I_CreditManagementAccount: riduce la lacuna e l'intervallo d'impegno.
- **[HELP] I_CreditExposureItem — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/ee6ff9b281d8448f96b4fe6c89f2bdc8/93e5af96e585443b9481349e9fec8545.html (2025.002); task list di conversione FI-AR-CR → FIN-FSCM-CR: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/0bfd0ef8ac604566b03299809b86b10e/3c71a457bc4a6c10e10000000a441470.html (2025 FPS02)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: «current credit exposure items associated with specific business partners and credit segments». Simplification Item di KNKK non trovato. Perché conta per l'unità: conferma lo scopo della vista e la dipendenza dall'adozione di FSCM (D_CREDIT_MGMT).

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

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**

- **[HELP] Liability Categories (S/4HANA on-premise 2025 FPS02) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/c4cec0e941fb4163959cb7d9916c0256.html; Credit Exposure Category (S/4HANA Cloud 2608.500) — https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/4afbe04131d54863868d5afd7c6d6ba3.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2, letto dal ricercatore il 2026-12-10
  - Estratto: Categorie standard: 100 Open Orders, 200 Open Invoices, 300 Special Credit Exposure, 400 Delivery Value, 500 Billing Document Value (in cloud anche 110, 150, 410, 550). Customizing: FSCM > Credit Management > Credit Risk Monitoring > Credit Exposure Update > Define Liability Categories.
  - Perché conta per l'unità: Dà i valori candidati di CreditExposureCategory; la corrispondenza con i campi KNKK non è documentata.
- **[HELP] BI Content 7.57, campi KNKK — https://help.sap.com/docs/BI_CONTENT_757/a8bf810ad0e94bb4a6527e93881dab18/607d895360b93d58e10000000a174cb4.html**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2, letto dal ricercatore il 2026-12-10
  - Estratto: SKFOR = «Total receivables (for credit limit check)»; SSOBL = «Relevant special liability for credit limit check»; SAUFT non trovato. Mappatura esplicita KNKK → categorie non trovata; inferenza del ricercatore (non documentata): SKFOR ≈ 200 (+500/400), SSOBL ≈ 300, SAUFT ≈ 100.
  - Perché conta per l'unità: Base dell'ipotesi di mappatura delle categorie, da confermare sul customizing.



## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

| Dove | Check e messaggio (rilievo dal codice, non ATC) | Priorità | Quick fix | Soluzione progettata |
|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE, r. 16–20 | Lettura di KNKK: C1 NOT_RELEASED sul sistema, nessun successore indicato dal sistema; assente nel Cloudification Repository. Il successore candidato I_CreditManagementAccount è C1 RELEASED ma non ha l'esposizione (SKFOR, SSOBL). | non assegnata (ATC non eseguito) | nessuno proposto | Pattern: leggere il limite da I_CreditManagementAccount (CustomerCreditLimitAmount, per business partner e segmento di credito). Esposizione: nessuna vista rilasciata individuata, da cercare. Successore: I_CreditManagementAccount (C1 RELEASED), con lacuna. |

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount (livello conto crediti per segmento, non per area di controllo KKBER) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-KKBER | I_CreditManagementAccount.CreditSegment (mappatura area→segmento da definire) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-SKFOR | LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata | LACUNA reale (DDL letto) |
| KNKK-SSOBL | LACUNA reale: come sopra | LACUNA reale (DDL letto) |

**Lacune di campo reali:** KNKK-SKFOR → LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata; KNKK-SSOBL → LACUNA reale: come sopra.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** KNKK: C1 NOT_RELEASED, nessun successore dal sistema; assente nel Cloudification Repository (CR_DISCOVER-researcher-1-tabelle.md). Il Simplification Item sul credit management (nota 2270544) segnala il passaggio a SAP Credit Management FSCM. Nessun errore di sintassi.
2. **Livello oggi: C.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** A con I_CreditManagementAccount (C1 RELEASED); LACUNA: campi di esposizione (SKFOR, SSOBL) non presenti nella vista → to_confirm. Aggiornamento dopo le letture di follow-up: Confermata la lacuna reale: I_CreditManagementAccount ha il limite (CustomerCreditLimitAmount) ma NON l'esposizione; un'altra fonte rilasciata non è stata cercata. Raggiungibile A resta to_confirm per questo solo motivo; resta in attesa di D_CREDIT_MGMT.
4. **Strada.** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json. (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: I_CreditExposureItem è C1 RELEASED (cloud) e ha ExposureAmount per BusinessPartner, CreditSegment e CreditExposureCategory; i totali (I_CreditExposureTotal) e la vista delle categorie non sono rilasciati, quindi in ABAP Cloud l'esposizione si somma dalle voci.
2. Il campo che manca: la corrispondenza tra SKFOR / SSOBL e i valori di CreditExposureCategory. Il dominio UKM_COMM_TYP non ha valori fissi: i valori sono nel customizing UKMCOMM_TYPES, non letto. Senza questa corrispondenza il calcolo «limite − partite aperte − impegni speciali» (che esclude gli ordini aperti) non è riproducibile in modo provato.
3. Prerequisito di processo: Simplification List 1511 — FI-AR-CR non è disponibile in S/4HANA, l'equivalente è FIN-FSCM-CR. KNKK non può essere l'obiettivo: D_CREDIT_MGMT ha una sola opzione ammessa (FSCM); la raccomandazione è aggiornata in decisions.json.
4. Il livello resta A: tutte le fonti candidate sono rilasciate; il dubbio è di mappatura e di dati, non di API.

**Punti da verificare (il livello resta A):**
- Categorie di esposizione (UKMCOMM_TYPES.comm_typ e flag statistical_val) che corrispondono a KNKK-SKFOR (partite aperte) e KNKK-SSOBL (impegni speciali).
- FSCM Credit Management attivo e alimentato sul sistema (decisione D_CREDIT_MGMT), mappatura area di controllo crediti (KKBER) → segmento di credito (CreditSegment) e cliente → business partner.

**Impegno nell'evidenza:** Evidenza da produrre: lettura del customizing UKMCOMM_TYPES (e testi) sul sistema di sviluppo e conferma del responsabile credito; tabella KKBER → CreditSegment approvata. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-KUNNR | I_CreditManagementAccount.BusinessPartner / I_CreditExposureItem.BusinessPartner (cliente → business partner tramite CVI: ipotesi) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md (I_CREDITMANAGEMENTACCOUNT); docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt |
| KNKK-KKBER | …CreditSegment (area di controllo → segmento: mappatura di customizing da definire) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md; docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt |
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount (valuta: CreditSegmentCurrency) | docs/program/research/CR_DISCOVER/09-followup/fields-all.md |
| KNKK-SKFOR | SOMMA I_CreditExposureItem.ExposureAmount per BusinessPartner + CreditSegment con CreditExposureCategory = «partite aperte» — LACUNA reale: valore della categoria (UKMCOMM_TYPES) non letto | docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt, DOMA-UKM_COMM_TYP.txt, TABL-UKMCOMM_TYPES.txt |
| KNKK-SSOBL | come sopra con la categoria «impegni speciali» — LACUNA reale: valore non letto | docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt, TABL-UKMCOMM_TYPES.txt |
| (valuta dell'esposizione) | I_CreditExposureItem.Currency: conversione nella valuta del segmento da verificare se le voci sono in valute diverse | docs/program/research/CC_POTENTIAL_REVIEW/I_CREDITEXPOSUREITEM.ddls.txt |

**Vuoti reali dopo la lettura:** KNKK-SKFOR; KNKK-SSOBL.

### Ragionamento della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md)

1. Secondo giro: SAP Help documenta le categorie standard (100 ordini aperti, 200 fatture aperte, 300 esposizione speciale, 400 valore consegne, 500 valore fatture) ma nessuna mappatura con KNKK; KNKK-SKFOR = crediti totali, SSOBL = impegni speciali (BI Content).
2. Ipotesi di mappatura (non documentata, del ricercatore e mia): SKFOR ≈ categoria 200; SSOBL ≈ 300. Le categorie 400 e 500 (consegne e fatture non ancora in contabilità) nel credit management classico SD non stavano in SKFOR: la loro attribuzione è ambigua (ipotesi). Il vuoto passa da «valori non noti» a «ipotesi da confermare sul customizing». Risposta invariata: TO_CONFIRM, livello A.

**Punti da verificare aggiornati (il livello resta A):**
- Confermare sul customizing del cliente (Define Liability Categories / UKMCOMM_TYPES) l'ipotesi SKFOR ≈ 200 (eventualmente +400/500) e SSOBL ≈ 300, e le categorie statistiche; FSCM attivo; KKBER → CreditSegment.

#### Mappa campo per campo — righe aggiunte nel secondo giro (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNKK-SKFOR (revisione, 2° giro) | SOMMA I_CreditExposureItem.ExposureAmount con CreditExposureCategory = '200' (ipotesi; 400/500 da attribuire) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |
| KNKK-SSOBL (revisione, 2° giro) | SOMMA …ExposureAmount con CreditExposureCategory = '300' (ipotesi) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |
| KNKK-KLIMK − SKFOR − SSOBL | CustomerCreditLimitAmount − somma(200) − somma(300) (ipotesi; categorie statistiche escluse) | docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md §2 |



## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `ON_STACK_LEVEL_A`** — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate.

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: riscrittura in ABAP Cloud su viste e behavior definition rilasciate | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `ON_STACK_LEVEL_A`:
  - Livello (5): Cosa dice SAP: I_CreditManagementAccount sono C1 RELEASED, letti sul sistema S4H il 2026-12-10
  - Impegno (3): Ipotesi: circa 25 righe lette da riscrivere
  - Rischio (4): Ipotesi: lacuna dell'esposizione di credito non coperta dalla vista rilasciata letta
  - Impatto business (4): Ipotesi: owner e utenti non noti, nessun dato d'uso (Analisi funzionale)
  - Dipendenze (3): Fatto: pacchetto ABAP Cloud di destinazione non approvato (decisione aperta) e quella sul credit management
  - Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED dei successori; ipotesi sul resto
  - Costo (3): Ipotesi: segue l'impegno
- `SIDE_BY_SIDE_BTP`:
  - Livello (4): Ipotesi: il livello A su BTP richiede la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita e ritiro (invarianti della skill)
  - Impegno (1): Ipotesi: nuova app, connessione e identità (circa 25 righe lette da rifare)
  - Rischio (2): Ipotesi: nessun requisito non SAP o multi-sistema, ma servono consistenza e identità
  - Impatto business (2): Ipotesi: owner e utenti non noti
  - Dipendenze (1): Ipotesi: connessione ARC-1 dedicata, identità, confine rilasciato; i dati sono in S/4 e serve consistenza locale (Analisi funzionale)
  - Sostenibilità upgrade (4): Ipotesi
  - Costo (1): Ipotesi: nuovo ambiente BTP

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** L'on-stack batte il side-by-side perché i dati sono in S/4HANA e serve consistenza locale: il side-by-side costa di più in impegno, dipendenze e costo e non c'è nessun requisito che lo giustifichi.
- **Cosa cambierebbe la classifica:** Se nascessero requisiti di utenti non SAP, più sistemi o cadenza di rilascio indipendente (oggi nessuna evidenza), il side-by-side diventerebbe confrontabile. Se la decisione sul pacchetto ABAP Cloud non creasse un pacchetto dedicato, l'on-stack a livello A non sarebbe dimostrabile. Se il cliente mantenesse i dati classici di KNKK, il livello A non sarebbe raggiungibile.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 3–8 giorni persona (rivisto dopo le risposte del ricercatore, era 4–10; tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K2 · Classi e moduli di lettura → viste CDS rilasciate.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20)»: KNKK → SAP Credit Management (I_CreditManagementAccount, C1 RELEASED) secondo D_CREDIT_MGMT (FSCM_CR raccomandata); lacuna reale: l'esposizione (SKFOR/SSOBL/SAUFT) non è in I_CreditManagementAccount e un'altra fonte rilasciata non è stata cercata; mappa KKBER → segmento di credito. L'adozione di FSCM come processo è fuori dall'unità.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET); il collaudo dei responsabili di processo.
- **Aggiornamento dopo le risposte del ricercatore** (docs/program/research/CR_ESTIMATE-researcher.md, punto 3): I_CreditExposureItem è rilasciata (A) on-premise (FIN-FSCM-CR) con CreditExposureCategory ed ExposureAmount per business partner e segmento: la fonte rilasciata dell'esposizione esiste (lacuna ridotta); resta da verificare la mappa SKFOR/SSOBL → categorie di esposizione. Intervallo ridotto da 4–10 a 3–8.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — On-stack livello A: I_CreditManagementAccount + somma di I_CreditExposureItem | 5 | 3 | 3 | 4 | 2 | 5 | 3 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A`: Livello (5): Cosa dice SAP: I_CreditExposureItem e I_CreditManagementAccount C1 RELEASED (letti il 2026-12-10); Impegno (3): ipotesi: 25 righe; somma per categoria; Rischio (3): ipotesi: mappatura delle categorie non provata; Impatto business (4): ipotesi; Dipendenze (2): Fatto: D_CREDIT_MGMT e D_ABAP_CLOUD_TARGET aperte; customizing UKMCOMM_TYPES non letto; Sostenibilità upgrade (5): Cosa dice SAP: contratto C1 RELEASED; Costo (3): ipotesi: segue l'impegno (3–8 gg)
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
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
- KEEP_KNKK: scartata, non è un obiettivo in S/4HANA (Simplification List 1511: FI-AR-CR non disponibile).
- I_CreditExposureTotal (totali per categoria): scartata, NOT_RELEASED.
- LOWERED a B: nessuna classic API per l'esposizione e nessun motivo: le viste rilasciate esistono.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.
- **D_CREDIT_MGMT** — Credit management: KNKK o SAP Credit Management (FIN-FSCM-CR) (stato: OPEN). Domanda: Il cliente gestisce il credito con SAP Credit Management FSCM (conto crediti per business partner e segmento) o i dati classici di KNKK sono ancora la fonte? Le due unità che leggono KNKK dipendono da questa risposta. Raccomandazione dell'analisi: FSCM_CR: è il modello SAP di S/4HANA (SI nota 2270544); l'analisi non può confermarlo dai dati del sistema. Chi decide: Responsabile credito/finanza del cliente con l'architetto.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; va in wave dopo le decisioni indicate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_CREDIT_MGMT (aggiornata): FSCM come unica opzione ammessa; la mappatura delle categorie va chiusa nella stessa decisione. Con SD_CREDIT_CHECK.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Vista o API rilasciata che espone l'esposizione di credito (SKFOR, SSOBL, SAUFT): in I_CreditManagementAccount non c'è e un'altra fonte non è stata cercata (ricerche SAPSearch I_CREDITMANAGEMENT* e I_CRDTMGMT* fatte una volta). **Per verificarlo:** Cercare sul sistema altre viste rilasciate di credit management o l'API FSCM, con il responsabile credito.
- Il cliente usa SAP Credit Management FSCM o i dati classici di KNKK? **Per verificarlo:** Chiedere al responsabile credito/finanza del cliente: è la decisione comune sul credit management (aperta).
- Mappatura area di controllo crediti (KKBER) → segmento di credito (CreditSegment). **Per verificarlo:** Chiedere al responsabile credito come i segmenti FSCM corrispondono alle aree di controllo.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** Confermata la lacuna reale: I_CreditManagementAccount ha il limite (CustomerCreditLimitAmount) ma NON l'esposizione; un'altra fonte rilasciata non è stata cercata. Raggiungibile A resta to_confirm per questo solo motivo; resta in attesa di D_CREDIT_MGMT.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Valori di CreditExposureCategory per SKFOR/SSOBL (customizing UKMCOMM_TYPES non letto).
- FSCM attivo e dati di esposizione aggiornati (job/eventi di aggiornamento delle voci UKM_ITEM) sul sistema: non verificato.

**Aggiunte della revisione A-02, secondo giro (CC_POTENTIAL_REVIEW, 2026-12-10, risposte in docs/program/research/CC_POTENTIAL_REVIEW-researcher-2.md):**
- Mappatura KNKK → categorie solo ipotetica (non documentata da SAP); attribuzione di 400/500 ambigua.


