# Unità LOGGER — Registro delle esecuzioni (run log)

- **Unità:** LOGGER
- **Oggetti:** `CLAS ZCL_NOVA_LOGGER`, `INTF ZIF_NOVA_LOGGER`, `TABL ZNOVA_RUNLOG`, `DTEL ZNOVA_RUN_ID`, `DTEL ZNOVA_RUN_STATUS`, `DOMA ZNOVA_RUN_STATUS`
- **Package:** ZNOVA
- **Livello oggi → raggiungibile:** A → A (già A) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `A_RETAIN` (mantenere com'è)
- **Stato nel registro:** NO_CHANGE
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: Già A: tocchi SAP solo CL_SYSTEM_UUID e CX_UUID_ERROR (C1 RELEASED) e una tabella propria; nessun successore da cercare.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/LOGGER.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Il registro delle esecuzioni del codice del cliente: la classe raccoglie righe di log (oggetto, stato S/W/E, testo, utente, data e ora) con un identificativo di esecuzione (UUID) e le salva nella tabella ZNOVA_RUNLOG con MODIFY.

Chi la usa e quando: l'unico chiamante statico noto è il modulo Z_NOVA_SD_CHECK_ORDER del gruppo ZNOVA_SD_EXIT (unità SD_CHECK_ORDER_EXIT, altro package). Chi legge la tabella di log e con quale frequenza non è noto.

Impatti: se l'unità SD_CHECK_ORDER_EXIT fosse ritirata dal decommissioning, il logger resterebbe senza chiamanti noti: va riconsiderata insieme.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** CLAS ZCL_NOVA_LOGGER (48 righe): costruttore con run id opzionale (UUID con CL_SYSTEM_UUID, in caso di errore SY-UZEIT), metodi LOG e SAVE dell'interfaccia.
- **Struttura:** INTF ZIF_NOVA_LOGGER (18 righe): costanti di stato S/W/E, metodi LOG e SAVE.
- **Struttura:** TABL ZNOVA_RUNLOG (16 righe): chiave MANDT, RUN_ID, SEQNR; campi OBJ_NAME, STATUS, MSG_TEXT, CREATED_BY, CREATED_AT. DTEL ZNOVA_RUN_ID (CHAR 32), DTEL e DOMA ZNOVA_RUN_STATUS (CHAR 1, valori S, W, E).
- **Tabelle:** ZNOVA_RUNLOG (tabella custom, MODIFY).
- **Chiamate:** CL_SYSTEM_UUID=>CREATE_UUID_C32_STATIC e CX_UUID_ERROR (C1 RELEASED); SY-UNAME, SY-UZEIT, GET TIME STAMP.
- **Dimensione:** classe 49 righe, interfaccia 19, tabella 17. Cloni: nessuno (cloneOf = null). Touchpoint: CL_SYSTEM_UUID, CX_UUID_ERROR: C1 RELEASED; Tabella custom ZNOVA_RUNLOG (MODIFY).
- **Chiamanti e dipendenze (where-used):** Z_NOVA_SD_CHECK_ORDER (FUGR ZNOVA_SD_EXIT) usa classe e interfaccia (07-usages-summary.json). Nessun altro chiamante statico. Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova/zcl_nova_logger.clas.abap` (48 righe); `znova/zif_nova_logger.intf.abap` (18 righe); `znova/znova_runlog.tabl.xml` (16 righe); `znova/znova_run_id.dtel.xml` (definizione); `znova/znova_run_status.dtel.xml` (definizione); `znova/znova_run_status.doma.xml` (definizione) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).

## Cosa dice SAP (una voce per fonte)

- **[CR] CL_SYSTEM_UUID**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 RELEASED (A)
  - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] CX_UUID_ERROR**
  - Fonte e data: letto sul sistema S4H il 2026-12-10
  - Estratto: C1 RELEASED (livello A).
  - Perché conta per l'unità: Completa i tocchi rilasciati della classe.
- **[HELP] SAP ABAP Keyword Documentation, ABAP Language Versions (ABENABAP_LANGUAGE_VERSIONS), https://help.sap.com/doc/abapdocu_latest_index_htm**
  - Fonte e data: letto dal ricercatore il 2026-12-10
  - Estratto: La versione linguistica «ABAP for Cloud Development» limita le istruzioni e gli oggetti utilizzabili.
  - Perché conta per l'unità: Il codice del cliente è in ABAP Standard: il livello A on-stack richiede un pacchetto con questa versione linguistica.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

Nessun rilievo dal codice: l'unità usa solo oggetti propri e API rilasciate (livello A provvisorio).
- **Elementi di dati classici non verificati:** i tipi usati nelle definizioni (MANDT, abap.*, timestampl) non sono stati letti con API_STATE; il livello A è provvisorio. ZNOVA_RUNLOG: livello dell'unità.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** Tocca solo oggetti propri (ZNOVA_RUNLOG) e CL_SYSTEM_UUID / CX_UUID_ERROR (C1 RELEASED sul sistema, 04-api-state-sap-objects.json). Nessun finding di sintassi (03-syntax-batch*). Provvisorio: ATC non processato (ATC_NO_OBJECTS_PROCESSED), versione linguistica ABAP for Cloud Development non provata (classe in ABAP Standard); sy-uname/sy-uzeit non verificati contro la versione Cloud.
2. **Livello oggi: A.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** già A.
4. **Strada.** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale). (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** livello A provvisorio (elementi di dati classici non verificati).

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: l'unità usa solo oggetti propri (ZNOVA_RUNLOG, ZNOVA_RUN_ID, ZNOVA_RUN_STATUS) e CL_SYSTEM_UUID / CX_UUID_ERROR, C1 RELEASED sul sistema (CR_DISCOVER/04-api-state-sap-objects.json). Nessuna tabella SAP, nessun punto di estensione.
2. Il livello A non dipende da nuove letture: dipende solo dalla prova con ATC e versione linguistica, che è un'attività della wave e non una lacuna di API. Prova del livello in wave: ATC con la variante di Clean Core su un oggetto in versione linguistica ABAP for Cloud Development nel pacchetto di D_ABAP_CLOUD_TARGET (oggi l'ATC processa 0 oggetti).
3. Dipendenze tra unità: LOGGER è usato da SD_CHECK_ORDER_EXIT (candidato al ritiro); il ritiro di quell'unità non cambia LOGGER.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| (nessuna tabella SAP) | —: tocchi già rilasciati: CL_SYSTEM_UUID=>CREATE_UUID_C32_STATIC, CX_UUID_ERROR (C1 RELEASED) | docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json |
| ZNOVA_RUNLOG (tabella propria, MODIFY) | resta tabella propria (accesso ammesso in ABAP Cloud a tabelle del cliente) | sorgente dell'unità (dossier, sezione Codice) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni (punteggi 1–5, 5 = migliore; nessun peso; ordinale: la prima è la firstOption)

**firstOption: `A_RETAIN`** — Mantenere com'è (già livello A, nessuna azione).

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `A_RETAIN` — Mantenere com'è (già livello A, nessuna azione) | 5 | 5 | 5 | 5 | 3 | 4 | 5 |

**Fonte di ogni punteggio** (un punteggio senza fonte è «ipotesi»):

- `A_RETAIN`:
  - Livello (5): Già A secondo lo stato di rilascio letto sul sistema S4H il 2026-12-10; provvisorio: ATC non processato e versione linguistica ABAP Cloud non provata
  - Impegno (5): Nessuna azione (fatto)
  - Rischio (5): Ipotesi: nessuna modifica
  - Impatto business (5): Ipotesi: nessuna modifica, nessun impatto
  - Dipendenze (3): Fatto: per dichiararlo A serve provarlo in un pacchetto ABAP for Cloud Development (decisione sul pacchetto aperta)
  - Sostenibilità upgrade (4): Ipotesi: oggetti e API con contratto stabile; il livello resta da provare
  - Costo (5): Ipotesi: nessun lavoro

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (ha un chiamante statico): non è candidato.
- **Perché la prima:** È l'unica opzione applicabile: l'unità è già a livello A, quindi mantenerla non costa nulla; le altre strade non portano un livello migliore.
- **Cosa cambierebbe la classifica:** Se l'ATC (quando funzionerà) o la prova della versione linguistica ABAP for Cloud Development trovassero rilievi, l'unità passerebbe all'on-stack.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** A_RETAIN — livello A → A, percorso `A_RETAIN`.
- **Impegno:** 0,1–0,5 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K1 · Già A: prova del livello, nessuna riscrittura.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «No action/document (0,1–0,5)»: nessuna riscrittura: classe di 48 righe e DDIC propri che toccano solo CL_SYSTEM_UUID (C1 RELEASED); l'impegno è la prova del livello A (ATC riuscito con la variante Clean Core, versione linguistica nel pacchetto di D_ABAP_CLOUD_TARGET) e la documentazione. Moltiplicatore: evidenza mancante (ATC 0 oggetti processati).
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `A_RETAIN` — Mantenere com'è (già livello A, nessuna azione) | 5 | 5 | 5 | 5 | 3 | 4 | 5 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Nessuna alternativa nuova: A_RETAIN resta la strada; riscrivere non serve.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_ABAP_CLOUD_TARGET** — Pacchetto ABAP Cloud di destinazione e versione linguistica (stato: OPEN). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione dell'analisi: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. Chi decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; dipende dalla decisione solo per provare il livello A.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET: serve solo per provare il livello (versione linguistica); non cambia la risposta.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Livello A non provato: ATC non processato; classe in ABAP Standard, versione linguistica ABAP for Cloud Development non provata; SY-UNAME e SY-UZEIT non verificati rispetto alla versione Cloud. **Per verificarlo:** Una persona verifica l'ATC; provare la classe in un pacchetto ABAP for Cloud Development.
- Uso reale della tabella di log e chi la legge. **Per verificarlo:** Attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile sviluppo chi consulta ZNOVA_RUNLOG.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.
- **Dopo la revisione:** Elementi di dati classici non verificati: livello A provvisorio.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- SY-UZEIT/SY-UNAME e GET TIME STAMP nella versione ABAP for Cloud Development: da provare con il controllo di sintassi in wave (impegno nell'evidenza: esito del controllo di sintassi e dell'ATC sul pacchetto di D_ABAP_CLOUD_TARGET).

