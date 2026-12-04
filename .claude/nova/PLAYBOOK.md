# Playbook · Analisi Interna

The standard procedure of this development, from the NOVA configurator: follow the steps in order.
Written by the NOVA installer from the manifest and `progress.json`; do not edit it, use
`node .claude/nova/install.mjs next`, `done <step>`, `skip <step>`.

Ask the user every question with the AskUserQuestion tool, with choices: 2 to 4 options drawn from the configurator, the repository or the request, the recommended one first, up to 4 questions a call; confirmations and approvals are choices too. Never ask for a secret. Without the tool, a numbered list of the same options.

- Modalità: Modifica di uno sviluppo esistente
- Tipologia: Analisi Clean Core
- Sistema sorgente: SAP S/4HANA (on-premise)
- Release sorgente: SAP S/4HANA 2025
- Target di deployment: SAP S/4HANA (on-premise)
- Release: SAP S/4HANA 2025
- Percorso della modifica: Nello stesso sistema
- Livello Clean Core obiettivo: Livello A
- Versione del linguaggio ABAP: ABAP Standard
- SAP Cloud ALM: Sì
- Consegna dello sviluppo: Progetto del cliente
- Diagrammi di una modifica: Solo lo stato finale
- Brand dei documenti per il cliente: Dell'azienda che sviluppa
- Situazione del sistema: Già SAP S/4HANA alla release di arrivo
- Proprietario del repository: Dell'azienda che sviluppa
- Dati d'uso della produzione: No
- Analisi delle modifiche SAP: No

Existing development: ZNOVA*

## SAP systems

- **S/4HANA 2025 sviluppo** (S4H), the development is built on: the team's Nova ARC-1 on SAP BTP, https://nova-dev-org-arc1-s4d-arc1-mcp-server.cfapps.eu10-005.hana.ondemand.com/mcp: the first time, sign in in the browser (`/mcp` in Claude Code); in SAP you act as yourself.

What the application must do: [REQUEST.md](REQUEST.md).

Playbook: 7/7 steps closed. Every step is closed.

## A · Fondamenta

- [x] **SOURCES_CHECK** · Fonti SAP raggiungibili · _gate_ · `mcp-sap-docs` · optional — done 2026-12-04 in 1 min: sap-docs: search via nova-researcher returned results (first /abap-docs-cloud/ABENRESTRICTED_APIS_ATC_CONSI); nova-arc-1: SAPRead SYSTEM answered (user KEY2_DEV), COMPONENTS S4CORE 109 SP01, SAP_BASIS 8.16 onprem; docs/sources-check.md
## B · Discovery & Design

- [x] **CC_PERIMETER** · Perimetro del programma · _action_ · `setup-abap-mirror` · delegated to A-04 · optional — done 2026-12-04 in 25 min: docs/program/perimeter.md (8 ZNOVA* packages incl. ZNOVA_CLEAN empty-not-proven, namespaces, no customer routines found, 5 exclusion groups with reasons); docs/program/objects.json 76 objects with parts; raw SAP reads docs/program/perimeter-raw (2026-12-04, read-only); mirror .nova-work/abap-mirror 90 files not committed; configurator registration pending (no program ID, configurator unreachable); table data not readable in this run
- [x] **CR_DISCOVER** · Discover su tutto il perimetro · _action_ · by hand · delegated to A-04 · optional — done 2026-12-04 in 48 min: docs/program/estimate/ (8 package files + SUMMARY.md), objects.json 76 objects/54 units with levelStart, levelReachable (A17/B15/Unknown22), route, alternatives; ATC Z_CLEAN_CORE on 76/76 objects (276 findings) docs/program/discover-raw; release states docs/program/research/CR_DISCOVER-answers.md; challenge explain-abap-code 13 accepted · reviewed by explain-abap-code
- [x] **CR_ESTIMATE** · Stima di tutto il perimetro · _action_ · by hand · delegated to A-13 · optional — done 2026-12-04 in 30 min: docs/program/estimate/summary.md (54 units, effort ranges with confidence, sums per cluster/level/route, cost and time per route on ASSUMPTION wave parameters), estimate-model.json, Estimate section in the 8 package files, effort fields in objects.json; planned 40 units 109-211 PD, program total 130.25-248.5 PD, optional A rewrite of reports 103-185 PD
- [x] **CC_POTENTIAL_REVIEW** · Revisione dell'architetto del livello raggiungibile · _action_ · by hand · delegated to A-02 · optional — done 2026-12-04 in 20 min, decided by A-02 SAP Technical Architect Agent: confermate 25, abbassate 1, a una persona 28 (54 unita, docs/program/potential-review.md; oggetti dopo la revisione A 23, B 14, C 34, D 4, Unknown 1; i 28 casi restano al livello di oggi per CRW_APPROVE)
- [x] **CC_POTENTIAL_REPORT** · Potenziale Clean Core registrato · _action_ · by hand · delegated to A-07 · optional — done 2026-12-04 in 37 min, decided by c.ferraro@key2.it (decision: procedi): docs/program/potential.json written by A-07 and checked by the Lead: 76 objects, 54 units, levels now A15/B2/C54/D4/Unknown1, reachable after A-02 review A23/B14/C34/D4/Unknown1, effort 130.25-248.5 PD, confidence bassa, roadmap, SIMULAZIONE. NOT registered in the configurator (no analysis ID, configurator unreachable, nova-config.mjs without potential command): registration left to a person (ask), decided by c.ferraro@key2.it, run 8aee4590, docs/handoff.md
## E · Release & handover

- [-] **IMPORT_QA_PROD** · Import in qualità e produzione · _gate_ · by hand · optional — skipped 2026-12-04: Read-only Clean Core simulation: no transport was created, nothing to import into quality or production. Skip decided by c.ferraro@key2.it (run 8aee4590, procedi), as proposed in docs/handoff.md; request S4HK903412 (KEY2_ADMIN setup) predates this development and is not imported or released by it

## Steps in full

### SOURCES_CHECK · Fonti SAP raggiungibili

gate, optional · category Grounding su fonti SAP · skill `mcp-sap-docs` · applies because: Sempre

Verifica che i server MCP del piano rispondano con una ricerca di prova (sap-docs sempre, sap-developers quando il piano lo ha; ui5, fiori, cap, nova-arc-1 secondo il piano).
Claude Code legge .mcp.json all'avvio della sessione: i server che install o apply hanno appena scritto non sono caricati in quella sessione, e il passo non può passare lì (l'installatore lo dice dopo apply e in next, ready e verify). Il passo si fa da una sessione nuova, non con un altro connettore al posto del server: il connettore SAP Docs di claude.ai è un'altra voce del piano, non il server sap-docs.
Prova solo i server che il piano di questo sviluppo assegna alle sue categorie, non ogni server di .mcp.json: un server di un altro prodotto (le BW Modeling Tools senza SAP BW/4HANA, SAP Cloud ALM senza CLOUD_ALM=YES) non si prova e non blocca; se il piano ne contiene uno che lo sviluppo non usa, segnalalo agli amministratori come condizione mancante.
Per nova-arc-1 una lettura del sistema (SAPRead type SYSTEM): risponde il sistema dello sviluppo, con il tuo utente.
Da qui in avanti ogni scelta tecnica cita la documentazione SAP della release target, non la memoria.

**Check:** ogni server MCP del piano risponde a una ricerca di prova

### CC_PERIMETER · Perimetro del programma

action, optional · category Requisiti, specifica & accettazione · skill `setup-abap-mirror` · applies because: Tipologia: Analisi Clean Core

Scrivi il perimetro in docs/program/perimeter.md e nella scheda del programma nel configuratore: namespace, package con i loro sottopackage, oggetti esclusi e perché. L'inventario viene da Nova ARC-1 (TADIR, per namespace e package): ogni oggetto ha il suo package.
Un package si controlla per nome con la lettura diretta (SAPRead type DEVC, packageScope direct) prima di dire che non esiste: la ricerca indicizzata (SAPSearch) non trova un package vuoto o creato da poco. Esiste e non ha oggetti: scrivilo nel perimetro come vuoto.
Il codice non è solo Z e Y: elenca gli spazi dei nomi non Z del sistema (/XYZ/ di un partner, di un add-on, di una soluzione di settore), ognuno con proprietario, fornitore e versione rilasciata, e se è nel perimetro. Il codice di un fornitore lo adegua il fornitore con la sua versione per la release del target: scrivilo con la versione che serve. CC_SYSTEM_READY li fa registrare nel sistema ATC centrale, dove c'è, e CC_REMOTE_ATC prova che ognuno dà risultati.
Entrano nel perimetro come oggetti espliciti, anche fuori dai package Z, le routine del cliente nello spazio dei nomi SAP: gli include delle routine VOFM (requisiti, formule, copia) e i programmi delle exit di validazione e sostituzione (GGB0, GGB1); e i workflow custom con i loro task (oggetti PDWS e PDTS) e i collegamenti agli eventi (SWE2). Il codice HR custom, se HR è attivo, va nel perimetro con la sua area: con SAP S/4HANA 2025 H4S4 lo cambia (CC_UPGRADE_SIMPL_ITEMS).
Con setup-abap-mirror fai una copia locale dei sorgenti del perimetro, in sola lettura, per cercare e confrontare senza andare ogni volta sul sistema; la copia non si committa se il cliente non lo vuole.
Registra l'inventario nel registro degli oggetti del programma (docs/10, sezione 7.3): un oggetto per riga di TADIR in docs/program/objects.json ([{"type": "CLAS", "name": "ZCL_X", "package": "ZSD_ORDINI"}]), con le sue parti lette con Nova ARC-1: di un report gli include, le transazioni e gli enhancement che lo estendono, di un gruppo di funzioni i suoi include ({"type": "PROG", "name": "ZREP", "parts": ["PROG ZREP_TOP", "PROG ZREP_F01", "TRAN ZREP"]}). Un oggetto e le sue parti vanno sempre nella stessa wave: una wave di singoli oggetti prende l'unità intera, da qualunque parte la si nomini; poi node <skill>/scripts/nova-config.mjs objects <ID del programma> --file docs/program/objects.json. Ogni oggetto parte da analizzare; i passi dopo ne aggiornano lo stato, e il configuratore conta quanti sono fatti e quanti restano.

**Output:** docs/program/perimeter.md

### CR_DISCOVER · Discover su tutto il perimetro

action, optional · category Requisiti, specifica & accettazione · skill none: done by hand, no skill covers this function yet · applies because: Tipologia: Analisi Clean Core · Livello Clean Core obiettivo: Livello A

Esegui sap-erp-clean-core-refactor in modalità discover, in sola lettura, su ogni package del perimetro (WORKFLOW, 1): landscape e release, capacità di Nova ARC-1, varianti ATC, vincoli di package e trasporto, unità logiche, touchpoint, owner ed evidenze mancanti. Il livello di partenza di ogni unità lo dà sap-clean-core-atc; Unknown è un'evidenza che manca, mai un D. Scrivi un file per package in docs/program/estimate/<package>.md. Nel registro il livello di partenza di ogni oggetto: NO_CHANGE se è già al livello obiettivo, TO_ADAPT altrimenti (node <skill>/scripts/nova-config.mjs objects --file con type, name, status, levelStart). Per un oggetto copiato da un oggetto SAP (un report o una classe clonati dallo standard) aggiungi l'originale e quanto è ancora uguale, confrontando i sorgenti con Nova ARC-1 (SAPRead): cloneOf "PROG RFITEMGL" e cloneSimilarity 0-100. È un indizio per l'architetto A-02, con il dossier «coperto dallo standard» e il debito ATC: decide lui, con la revisione di una persona.
In un'Analisi Clean Core è una simulazione: nessuna scrittura in SAP; il livello obiettivo è il più alto che il sistema permette sulla release dell'analisi (A solo con ABAP Cloud, altrimenti B); su un sistema ancora SAP ERP vale la release SAP S/4HANA di arrivo scelta nel profilo, e i livelli sono quelli dopo la conversione. Per ogni oggetto scrivi anche il livello raggiungibile e, se arriva ad A solo con un'estensione su SAP BTP, dillo nell'evidenza.
Se CC_ATC_EXTRACT è chiuso, i finding Clean Core del perimetro sono già nel configuratore (node <skill>/scripts/nova-config.mjs findings <ID del programma>): parti da quelli e riesegui l'ATC solo dove mancano.
Per ogni unità il percorso: la decisione della matrice (DECISION_MATRIX, la prima riga con le evidenze complete) con la giustificazione (i segnali AEM), e le alternative valide scartate con il perché non sono la prima: back to standard, Key User, side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o su Kyma), ibrido, wrapper, livello B, ritiro. Nel registro con objects --file: route (l'ID della decisione, per esempio ON_STACK_LEVEL_A) e alternatives (testo breve, al massimo 500 caratteri); la versione lunga nel file del package. Un percorso che fa una persona (STANDARD_FIRST, KEY_USER_LEVEL_A, SIDE_BY_SIDE_BTP_ABAP, SIDE_BY_SIDE_CF, SIDE_BY_SIDE_KYMA, HYBRID, ANY_TO_RESEARCH) mette l'oggetto tra i «Casi singoli», ANY_TO_REMOVED tra i candidati al ritiro, per il decommissioning (per questi oggetti non dare status: lo decide il percorso); gli altri (ON_STACK_LEVEL_A, WRAPPER_CLASSIC, WRAPPER_INTERNAL, CUSTOM_API_RELEASE, B_KEEP_PRIVATE, MECHANICAL_REMEDIATION) entrano nelle wave automatiche, A_RETAIN è già al livello A.
Chiudi il passo con le unità per livello di partenza: done CR_DISCOVER --volume CC_LEVEL_A=<n> --volume CC_LEVEL_B=<n> --volume CC_LEVEL_C=<n> --volume CC_LEVEL_D=<n> --volume CC_LEVEL_UNKNOWN=<n>.

**Challengers:** explain-abap-code (challenge optional)

- Review of explain-abap-code: 13 accepted, 0 rejected (docs/program/challenges/CR_DISCOVER-explain-abap-code.md)

**Output:** docs/program/estimate/<package>.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CR_ESTIMATE · Stima di tutto il perimetro

action, optional · category Requisiti, specifica & accettazione · skill none: done by hand, no skill covers this function yet · applies because: Tipologia: Analisi Clean Core · Livello Clean Core obiettivo: Livello A

Esegui sap-erp-clean-core-refactor in modalità estimate su ogni package del perimetro (WORKFLOW, 2), riusando il discover: cluster, livello A, B, C, D o Unknown, candidati al ritiro, effort a intervalli e confidenza. Somma per cluster, per livello e per percorso (le wave automatiche, i casi singoli, il ritiro, con l'effort di ciascuno) in docs/program/estimate/summary.md: sono i volumi del programma.
Nell'analisi anche il costo e il tempo per percorso, con i parametri delle wave (oggetti per wave, costo di una wave, wave in parallelo: node .claude/nova/install.mjs status li dice), in docs/program/estimate/summary.md: sono la base della roadmap del rapporto.
Chiudi il passo con i volumi: done CR_ESTIMATE --evidence "<...>" --volume UNITS_PLANNED=<n> --volume EFFORT_LOW_PD=<giorni> --volume EFFORT_HIGH_PD=<giorni>.

**Check:** estimate di ogni package del perimetro, con effort a intervalli e confidenza; somma per cluster e livello

**Output:** docs/program/estimate/summary.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CC_POTENTIAL_REVIEW · Revisione dell'architetto del livello raggiungibile

action, optional · category Requisiti, specifica & accettazione · skill none: done by hand, no skill covers this function yet · applies because: Tipologia: Analisi Clean Core

L'architetto A-02 rivede, unità logica per unità logica, il livello raggiungibile che il discover e la stima propongono (docs/program/estimate/), in sola lettura: è una simulazione, niente cambia in SAP né nel registro. Per ogni unità una delle tre risposte, con il motivo architetturale (API rilasciate davvero sulla release dell'analisi, punti di estensione, dipendenze tra le unità, accesso ai dati):
- CONFIRMED: il livello proposto regge;
- LOWERED: il livello si abbassa (per esempio da A a B, o A solo con un'estensione su SAP BTP), con il livello nuovo;
- PERSON: un caso dubbio che decide una persona: livello di oggi Unknown o D, area sensibile del programma, o una risposta di cui A-02 non è sicuro. L'unità resta al livello di oggi; nell'analisi non c'è una pagina per decidere: la decide una persona in CRW_APPROVE del programma Clean Core che nasce dall'analisi.
Il risultato va in docs/program/potential-review.md: una riga per unità con il livello proposto, la risposta, il livello dopo la revisione e il motivo, poi il livello raggiungibile per area e per package (quanti oggetti per livello, dopo la revisione), e in fondo i conteggi (confermate, abbassate, lasciate a una persona).
Chiusura del passo con i numeri: done CC_POTENTIAL_REVIEW --by "A-02 <nome>" --evidence "<confermate n, abbassate n, a una persona n>".

**Check:** ogni unità logica del perimetro rivista da A-02 con la risposta (CONFIRMED, LOWERED, PERSON) e il motivo; i casi dubbi lasciati a una persona al livello di oggi

**Output:** docs/program/potential-review.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CC_POTENTIAL_REPORT · Potenziale Clean Core registrato

action, optional · category Requisiti, specifica & accettazione · skill none: done by hand, no skill covers this function yet · applies because: Tipologia: Analisi Clean Core

Dal discover e dalla stima scrivi docs/program/potential.json: {"source": "ASSESSMENT", "release": "<release dell'analisi>", "units": <n>, "confidence": "<alta|media|bassa>", "summary": "<due righe per il cliente>", "objects": [{"type": "CLAS", "name": "ZCL_X", "package": "ZSD", "levelNow": "C", "levelReachable": "A", "unit": "<unità logica>", "effortLowPd": 1, "effortHighPd": 2, "review": "CONFIRMED", "route": "ON_STACK_LEVEL_A", "evidence": "<API rilasciate o motivo>"}], "roadmap": "<i programmi proposti e il loro ordine, con sforzo e tempo>"}, un oggetto per riga del perimetro. Il livello raggiungibile e la revisione di ogni oggetto sono quelli della sua unità in docs/program/potential-review.md (CC_POTENTIAL_REVIEW): review CONFIRMED, LOWERED o PERSON, il motivo di A-02 nell'evidence; con PERSON il livello raggiungibile è quello di oggi. Registralo con node <skill>/scripts/nova-config.mjs potential <ID dell'analisi> --file docs/program/potential.json: il configuratore tiene ogni analisi, limita il livello raggiungibile al più alto del sistema e prepara il rapporto per il cliente in Word e PDF. È una simulazione: il registro degli oggetti e SAP non cambiano.
Il percorso di ogni oggetto è quello del registro (CR_DISCOVER); il rapporto lo somma: wave automatiche, casi singoli, ritiro, con lo sforzo. La roadmap propone i programmi che seguono, ognuno con il suo pulsante nella pagina dell'analisi: «Apri il refactoring da questa analisi» (sullo stesso perimetro, con il registro dell'analisi), «Crea decommissioning» per i candidati al ritiro, «Apri l'adeguamento» quando il sistema è ancora da convertire o da aggiornare. Una persona rivede e approva il rapporto prima di consegnarlo: nessun passo dell'analisi la aspetta.
Per rifare l'analisi si rieseguono i passi: ogni nuova registrazione si aggiunge alla storia, la pagina mostra l'ultima.

**Check:** potenziale registrato nel configuratore con i livelli di oggi e raggiungibili e la stima

**Output:** docs/program/potential.json

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### IMPORT_QA_PROD · Import in qualità e produzione

gate, optional · category Audit & release readiness · skill none: done by hand, no skill covers this function yet · applies because: Target di deployment: SAP S/4HANA (on-premise)

Segui l'import nei sistemi successivi (STMS: Import Queue; oppure la feature in SAP Cloud ALM) e verifica il return code di ogni richiesta. Un return code 8 o superiore si analizza prima di proseguire. Importa in produzione solo dopo il collaudo in qualità, con l'esito registrato.
Dopo ogni import: il service group è pubblicato (/IWFND/V4_ADMIN) e $metadata risponde; per un'app, l'indice SAPUI5 è ricalcolato (/UI5/APP_INDEX_CALCULATE per la BSP, o il job periodico) e con /UI2/FLIA tile e target mapping arrivano agli utenti del ruolo. In Private Edition lo fa l'amministratore del cliente, non SAP ECS.

**Check:** import con return code 0 o 4 in qualità e produzione; servizio pubblicato e indice SAPUI5 aggiornato dopo ogni import

**SAP documentation:** https://help.sap.com/docs/ABAP_PLATFORM_NEW/4a368c163b08418890a406d413933ba7/44b4a3c57acc11d1899e0000e829fbbd.html
