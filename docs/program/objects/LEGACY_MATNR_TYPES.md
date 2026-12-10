# Unità LEGACY_MATNR_TYPES — Tipi dati del vecchio WMS (materiale a 18 caratteri)

- **Unità:** LEGACY_MATNR_TYPES
- **Oggetti:** `TTYP ZNOVA_TT_MATKEY`, `TABL ZNOVA_S_MATKEY`, `DOMA ZNOVA_MATNR18`, `DTEL ZNOVA_MATNR18`, `DOMA ZNOVA_DOC_KEY`, `DTEL ZNOVA_DOC_KEY`
- **Package:** ZNOVA
- **Livello oggi → raggiungibile:** A → A (già A sul piano Clean Core; rischio funzionale: il dominio a 18 caratteri non segue il numero materiale esteso (vedi D_MATNR_LENGTH)) — livello di partenza provvisorio (ATC non processato)
- **Strada:** `A_RETAIN` (mantenere com'è)
- **Stato nel registro:** NO_CHANGE
- **Decisioni comuni:** D_MATNR_LENGTH — **superato:** decisioni comuni: D_MATNR_LENGTH, D_ABAP_CLOUD_TARGET
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → livello dopo la revisione **A**. Motivo: Già A: solo tipi propri ed elementi di dati SAP WERKS_D, LGORT_D (C1 RELEASED); la lunghezza a 18 è una scelta funzionale (D_MATNR_LENGTH), non di livello.
- **Contesto:** analisi «WOLF - Analisi Dicembre RUN 1» (89db08dd-9c82-43ba-8b25-158f57b71039), sistema S4H (SAP S/4HANA 2025 FPS01 on-premise), simulazione in sola lettura, letture SAP del 2026-12-10. Scheda: `docs/program/objects/LEGACY_MATNR_TYPES.json`.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

Tipi del dizionario dati del vecchio WMS: il numero materiale a 18 caratteri (ZNOVA_MATNR18), la chiave documento «stabilimento + materiale» di 30 caratteri (ZNOVA_DOC_KEY), la struttura chiave materiale (ZNOVA_S_MATKEY: materiale, stabilimento, magazzino) e il suo tipo tabella (ZNOVA_TT_MATKEY).

Chi li usa: ZNOVA_MATNR18 è usato da ZCL_NOVA_MM_MATERIAL, Z_NOVA_MM_MATNR_INPUT, Z_NOVA_OB_GET_STOCK_OLD, ZNOVA_S_MATKEY e dalla tabella cache dei prezzi ZNOVA_PRCACHE; ZNOVA_DOC_KEY da ZCL_NOVA_MM_MATERIAL; ZNOVA_TT_MATKEY non ha chiamanti. Utenti e frequenza non noti.

Impatti: sul piano Clean Core non c'è nulla da fare; il rischio è funzionale. Se il cliente attivasse il numero materiale esteso (40 caratteri), il dominio custom a 18 resterebbe a 18 e il codice delle unità elencate sopra, in altri package, andrebbe riesaminato.

- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni sul sistema è KEY2_ADMIN, utente del caricamento in blocco del 2026-11-20, titolo «NOVA - Setup package»). Le date nei commenti dei sorgenti non corrispondono alla storia delle versioni.
- **Utenti e frequenza:** non noti (SCMON/SUSG non attivi: nessun dato d'uso).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Struttura:** DOMA/DTEL ZNOVA_MATNR18 (CHAR 18) e ZNOVA_DOC_KEY (CHAR 30), TABL ZNOVA_S_MATKEY (struttura: MATNR18, WERKS con WERKS_D, LGORT con LGORT_D), TTYP ZNOVA_TT_MATKEY. Cinque definizioni DDIC più il tipo tabella.
- **Tabelle:** Nessuna tabella SAP letta; usa gli elementi di dati SAP WERKS_D e LGORT_D (C1 RELEASED letti il 2026-12-10).
- **Chiamate:** Nessuna (sono tipi).
- **Dimensione:** 5 definizioni DDIC. Cloni: nessuno (cloneOf = null). Touchpoint: WERKS_D, LGORT_D: stato di rilascio non letto (ipotesi rilasciati).
- **Chiamanti e dipendenze (where-used):** DTEL ZNOVA_MATNR18 ← ZCL_NOVA_MM_MATERIAL, Z_NOVA_MM_MATNR_INPUT, Z_NOVA_OB_GET_STOCK_OLD, ZNOVA_S_MATKEY, ZNOVA_PRCACHE; DTEL ZNOVA_DOC_KEY ← ZCL_NOVA_MM_MATERIAL; ZNOVA_S_MATKEY ← ZNOVA_TT_MATKEY; ZNOVA_TT_MATKEY senza chiamanti (07-usages). Il where-used non è un inventario completo (chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend).
- **Righe lette:** `znova/znova_matnr18.doma.xml` (definizione); `znova/znova_matnr18.dtel.xml` (definizione); `znova/znova_doc_key.doma.xml` (definizione); `znova/znova_doc_key.dtel.xml` (definizione); `znova/znova_s_matkey.tabl.xml` (8 righe); `TTYP ZNOVA_TT_MATKEY` (nessun sorgente nella copia locale) (copia locale in `.nova-work/abap-mirror/S4H/src/`).
- **Cloni dello standard:** nessuno (cloneOf = null).

## Cosa dice SAP (una voce per fonte)

- **[SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata)**
  - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10.
  - Estratto: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT
  - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
  - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.
  - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
  - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[CR] WERKS_D e LGORT_D (elementi di dati SAP)**
  - Fonte e data: letto sul sistema S4H il 2026-12-10 (follow-up)
  - Estratto: C1 RELEASED (key user apps e cloud development), nessun successore.
  - Perché conta per l'unità: Chiude il punto sui due elementi di dati usati da ZNOVA_S_MATKEY.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[HELP] Material Number Field Length Extension — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (2025.002); nota 2267140 «S4TWL – Material Number Field Length Extension» citata, non letta**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: Il numero materiale può essere esteso a 40 caratteri.
  - Perché conta per l'unità: Il codice a 18 caratteri dipende da D_MATNR_LENGTH; il livello non cambia.
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC (check e messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED, risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 con objectCount 0, 72 oggetti in 4 lotti più singoli, formati structured e legacy): i rilievi ATC di questa unità sono **sconosciuti, non zero**. Causa non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC): da far verificare a una persona in transazione ATC. Il controllo di sintassi non dà errori reali per questa unità. Quick fix: nessuno (nessun finding ATC; i quick fix provati sugli avvisi di sintassi di altre unità non hanno dato proposte).

Nessun rilievo dal codice: l'unità usa solo oggetti propri e API rilasciate (livello A provvisorio).
- **Elementi di dati e tipo di riga:** MANDT, KSCHA, KWERT, ZNOVA_MATNR18… non verificati (solo WERKS_D e LGORT_D letti, C1 RELEASED); i 3 TTYP non sono nel mirror (tipo di riga non letto): livello dell'unità, non dell'oggetto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Fatti.** Solo tipi DDIC custom e elementi di dati SAP generici (WERKS_D, LGORT_D) che l'ATC «Usage of APIs» non controlla (blog SAP ATC ba-p/14186130, letto 2026-12-10). WERKS_D e LGORT_D sono stati letti nel follow-up del 2026-12-10: C1 RELEASED (non più ipotesi). Provvisorio: ATC non processato; TTYP non accettato dall'ATC di ARC-1 (02-atc-single-ZNOVA_TT_MATKEY).
2. **Livello oggi: A.** Regola usata: lettura di tabella non rilasciata = C, scrittura diretta su tabella SAP = D (mappa «Usage of APIs» del blog SAP ATC ba-p/14186130; mappa errore→D è una deduzione), tocco senza contratto API = Unknown con peggiore provvisorio C, solo API rilasciate o oggetti propri = A. Provvisorio fino a un ATC riuscito.
3. **Livello raggiungibile: A.** già A sul piano Clean Core; rischio funzionale: il dominio a 18 caratteri non segue il numero materiale esteso (vedi D_MATNR_LENGTH). Aggiornamento dopo le letture di follow-up: WERKS_D e LGORT_D sono C1 RELEASED (02-api-state-DTEL-WERKS_D.txt, 02-api-state-DTEL-LGORT_D.txt): il punto mancante «API_STATE di WERKS_D/LGORT_D» è chiuso. Livello e percorso invariati.
4. **Strada.** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale). (Percorso letto a mano dalla matrice delle decisioni: il resolver non è stato eseguito.)
5. **Cosa lo rende provvisorio.** ATC non processato; nessun pacchetto ABAP Cloud approvato; nessun dato d'uso; owner non noto.
- **Dopo la revisione:** LEGACY_MATNR_TYPES aggiunta a D_ABAP_CLOUD_TARGET (come le altre A_RETAIN): il livello A è provvisorio finché non si prova la versione linguistica.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti: domini, elementi di dati, struttura e tipo tabella del cliente; usa WERKS_D e LGORT_D, C1 RELEASED (CR_DISCOVER/09-followup/02-api-state-DTEL-*).
2. D_MATNR_LENGTH decide se allargare ZNOVA_MATNR18 a 40 caratteri: cambia il contenuto, non il livello (un dominio proprio CHAR 40 resta A).
3. Dipendenze: i tipi sono usati da MM_MATERIAL, MM_UTIL e (concettualmente) dalle unità che trattano MATNR a 18; la loro revisione segue la stessa decisione. Prova del livello in wave: ATC con la variante di Clean Core su un oggetto in versione linguistica ABAP for Cloud Development nel pacchetto di D_ABAP_CLOUD_TARGET (oggi l'ATC processa 0 oggetti).

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| (nessuna tabella SAP) | —: elementi di dati SAP usati: WERKS_D, LGORT_D (C1 RELEASED) | docs/program/research/CR_DISCOVER/09-followup/02-api-state-DTEL-* |
| ZNOVA_MATNR18 (CHAR 18) | resta proprio; con EXTEND_40 diventa CHAR 40 (allineato a MATNR40/ Product) | D_MATNR_LENGTH |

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
  - Rischio (5): Ipotesi: nessuna modifica; il rischio funzionale sul numero materiale esteso è nelle dipendenze
  - Impatto business (5): Ipotesi: nessuna modifica, nessun impatto
  - Dipendenze (3): Fatto: per dichiararlo A serve provarlo in un pacchetto ABAP for Cloud Development (decisione sul pacchetto aperta) e la decisione sul numero materiale esteso è aperta
  - Sostenibilità upgrade (4): Ipotesi: oggetti e API con contratto stabile; il livello resta da provare
  - Costo (5): Ipotesi: nessun lavoro

- **Back to standard:** non punteggiato. Nessuna funzione standard identificata (app, transazione o processo, con release e fonte).
- **Ritiro:** non punteggiato. Nessun segnale di non uso (nessun dato SCMON/SUSG): non è candidato alla verifica nel programma di decommissioning su evidenze; resta valutabile se i dati d'uso lo mostrassero.
- **Perché la prima:** È l'unica opzione applicabile: l'unità è già a livello A, quindi mantenerla non costa nulla; le altre strade non portano un livello migliore.
- **Cosa cambierebbe la classifica:** Se il numero materiale esteso fosse attivato, i tipi a 18 caratteri andrebbero allargati insieme al codice che li usa; se l'ATC o la prova della versione linguistica trovassero rilievi, l'unità passerebbe all'on-stack.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** A_RETAIN — livello A → A, percorso `A_RETAIN`.
- **Impegno:** 0,1–0,5 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K1 · Già A: prova del livello, nessuna riscrittura.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «No action/document (0,1–0,5)»: nessuna riscrittura: 5 definizioni DDIC + 1 tipo tabella; scelta primaria STAY_18 (raccomandazione di D_MATNR_LENGTH): l'impegno è la prova del livello e la documentazione del vincolo a 18 caratteri. Con EXTEND_40 servirebbe un adeguamento DDIC (non stimato: non è la scelta primaria).
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_MATNR_LENGTH, D_ABAP_CLOUD_TARGET).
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
- Nessuna alternativa nuova.


## Decisione comune (la decisione di decisions.json da cui dipende, oppure perché resta un caso singolo)

- **D_MATNR_LENGTH** — Numero materiale esteso (40 caratteri) (stato: OPEN). Domanda: Il numero materiale esteso sarà attivato (MATNR_EXTERNAL)? Il dominio custom ZNOVA_MATNR18 e il codice a 18 caratteri andrebbero allargati. Raccomandazione dell'analisi: STAY_18 finché non c'è un requisito di business; documentare il vincolo. Chi decide: Responsabile dati base materiali con l'architetto.

L'unità non è un caso singolo: non ha un motivo individuale che la tenga fuori dal programma; dipende dalla decisione solo per provare il livello A.
- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC. [aggiunta dopo la revisione]

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_MATNR_LENGTH (contenuto dei tipi) e D_ABAP_CLOUD_TARGET (prova del livello): nessuna delle due cambia la risposta.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi (cosa non si è potuto verificare e cosa servirebbe)

- Se il numero materiale esteso (40 caratteri) sarà attivato: comportamento del dominio custom a 18 e di CONVERSION_EXIT_MATN1_INPUT non verificato. **Per verificarlo:** Chiedere al responsabile dati base materiali (decisione comune sul numero materiale esteso, aperta); leggere la nota 2267461 e la documentazione sul materiale esteso.
- ATC non processato; il tipo tabella ZNOVA_TT_MATKEY non è accettato dall'ATC di ARC-1 nella lista oggetti (provato da solo). **Per verificarlo:** Una persona verifica l'ATC in transazione ATC.
- ATC non processato (0 oggetti): rilievi sconosciuti. **Per verificarlo:** una persona controlla l'ATC in transazione ATC (variante ABAP_CLEAN_CORE_DEVELOPMENT, nota SAP 3627152 sul sistema non letta) e si rilancia.
- Owner di business, utenti e frequenza d'uso non noti. **Per verificarlo:** attivare SCMON/SUSG in produzione (Basis) e chiedere al responsabile di processo.
- Il pacchetto ABAP Cloud di destinazione non esiste/non è approvato. **Per verificarlo:** decisione comune sul pacchetto, con Basis e responsabile sviluppo.

**Aggiornamento dopo le letture di follow-up (2026-12-10):** WERKS_D e LGORT_D sono C1 RELEASED (02-api-state-DTEL-WERKS_D.txt, 02-api-state-DTEL-LGORT_D.txt): il punto mancante «API_STATE di WERKS_D/LGORT_D» è chiuso. Livello e percorso invariati.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Tipo di riga del tipo tabella ZNOVA_TT_MATKEY non letto (nessun sorgente nella copia locale): impegno nell'evidenza: lettura del TTYP in wave.

