# Playbook · Test

The standard procedure of this development, from the NOVA configurator: follow the steps in order.
Written by the NOVA installer from the manifest and `progress.json`; do not edit it, use
`node .claude/nova/install.mjs next`, `done <step>`, `skip <step>`.

Ask the user every question with the AskUserQuestion tool, with choices: 2 to 4 options drawn from the configurator, the repository or the request, the recommended one first, up to 4 questions a call; confirmations and approvals are choices too. Never ask for a secret. Without the tool, a numbered list of the same options.

- Modalità: Modifica di uno sviluppo esistente
- Tipologia: Programma di refactoring Clean Core
- Sistema sorgente: SAP S/4HANA (on-premise)
- Release sorgente: SAP S/4HANA 2025
- Target di deployment: SAP S/4HANA (on-premise)
- Release: SAP S/4HANA 2025
- Percorso della modifica: Nello stesso sistema
- Livello Clean Core obiettivo: Livello A
- Versione del linguaggio ABAP: ABAP Standard
- SAP Cloud ALM: No
- Consegna dello sviluppo: Progetto del cliente
- Diagrammi di una modifica: Solo lo stato finale
- Brand dei documenti per il cliente: Dell'azienda che sviluppa
- Situazione del sistema: Già SAP S/4HANA alla release di arrivo
- Proprietario del repository: Dell'azienda che sviluppa
- Ambiti del programma: Codice ABAP
- Clienti e fornitori: Sì

Existing development: ZNOVA

## SAP systems

- **S/4HANA 2025 sviluppo** (S4H), the development is built on: the team's Nova ARC-1 on SAP BTP, https://nova-dev-org-arc1-s4d-arc1-mcp-server.cfapps.eu10-005.hana.ondemand.com/mcp: the first time, sign in in the browser (`/mcp` in Claude Code); in SAP you act as yourself.

What the application must do: [REQUEST.md](REQUEST.md).

Playbook: 15/32 steps closed, 1 deviation. Next: CC_MOD_INVENTORY · Inventario delle modifiche al codice SAP e delle note (action, skill mcp-nova-arc-1, delegated to A-04). Run: node .claude/nova/install.mjs next

## A · Fondamenta

- [x] **TOOLKIT_VERIFY** · Verifica degli strumenti del piano · _gate_ · `nova-wolf` · optional — done 2026-12-03 in 2 min, decided by A-01 Lead (deviation per decision of c.ferraro@key2.it): Recorded deviation per decision of c.ferraro@key2.it (docs/handoff.md, Decision): verify exit 1 only for cli-sap-odata (sap-odata CLI, required SYSTEM_TOOL); the steps that use it are skipped, OData read with Nova ARC-1 or marked manual. All else non-blocking: 92 AVAILABLE, 4 MISSING, 8 MANUAL. Report: docs/steps/TOOLKIT_VERIFY.md (deviation: closed while verify blocks: cli-sap-odata)
- [x] **SKILLS_DISCOVERY** · Skill per le funzioni ancora da coprire · _action_ · `find-skills` · optional — done 2026-12-03 in 2 min: One uncovered function (IMPORT_QA_PROD). Ecosystem search by nova-researcher 2026-12-03: 0 candidates meeting the rule (5 non-official, installs unverified, rejected); npx not run (no downloads in sandbox). Gap text written in docs/steps/SKILLS_DISCOVERY.md; registration in the configurator left to a person (configurator unreachable: ECONNREFUSED), recorded as ask. IMPORT_QA_PROD stays by hand.
- [x] **PROJECT_CONVENTIONS** · Convenzioni del progetto in CLAUDE.md · _action_ · `init` · optional — done 2026-12-03 in 1 min: CLAUDE.md written (40 lines): purpose/type/target/release from the profile, layout, commands (npm install, npx abaplint, ARC-1 for activation/ABAP Unit/ATC, install.mjs next), working rule (one step at a time, no gate without evidence, no secrets, nova(<STEP>) commits), AskUserQuestion rule, guardrails.
- [x] **BRANCH_AND_PR** · Branch di sviluppo e pull request · _action_ · `cli-git` · optional — done 2026-12-03 in 0 min: Branch feature/test on origin https://github.com/Raistlin82/dummy (= development.repository), commits nova(<STEP>) per step; the draft pull request feature/test -> main is opened by the Managed Agents executor at the end of the session (no gh in the sandbox), as the run instructions state.
- [x] **SOURCES_CHECK** · Fonti SAP raggiungibili · _gate_ · `mcp-sap-docs` · optional — done 2026-12-03 in 3 min: sap-docs: test search answered (5 results, nova-researcher 2026-12-03); sap-developers: SearchService describe answered (search reserved to nova-researcher, which lacks the server); nova-arc-1: SAPRead SYSTEM answered (user KEY2_DEV, onprem), SAPManage features and ZNOVA* package search OK. adt, btp-administration, lisa, exa unused by any step, flagged for admins. Open: transport access HTTP 400, release/client not confirmed by system. Report docs/steps/SOURCES_CHECK.md
- [-] **CC_USAGE_SETUP** · Raccolta dell'uso in produzione attiva · _gate_ · a person's · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [ ] **CC_MOD_INVENTORY** · Inventario delle modifiche al codice SAP e delle note · _action_ · `mcp-nova-arc-1` · delegated to A-04 · optional
- [ ] **CC_MOD_DECISION** · Decisione su ogni modifica e su ogni nota · _approval_ · `mcp-nova-arc-1` · optional
- [ ] **CC_MOD_CLEANUP** · Pulizia delle modifiche e delle note nel sistema di sviluppo · _gate_ · `mcp-nova-arc-1` · optional
- [ ] **CC_SYSTEM_READY** · Sistema del programma pronto · _gate_ · `bootstrap-system-context` · optional
## B · Discovery & Design

- [ ] **CC_PERIMETER** · Perimetro del programma · _action_ · `setup-abap-mirror` · delegated to A-04 · optional
- [-] **CC_INVENTORY_DOCS** · Inventario documentato del perimetro · _action_ · not done · delegated to A-04 · optional — skipped , decided by the rigor of the development (STANDARD): Solo nel livello di rigore Completo: si aggiunge con una scelta sulla funzione
- [-] **CC_USAGE** · Uso a runtime del perimetro · _action_ · `sap-unused-code` · delegated to A-16 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [ ] **CC_DOSSIER** · Dossier dall'ECC di partenza · _action_ · `sap-migration-dossier` · delegated to A-04 · optional
- [-] **CC_RETIRE_CANDIDATES** · Candidati al ritiro · _action_ · `sap-unused-code` · delegated to A-16 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [ ] **CR_DISCOVER** · Discover su tutto il perimetro · _action_ · `sap-erp-clean-core-refactor` · delegated to A-04 · optional
- [ ] **CR_ESTIMATE** · Stima di tutto il perimetro · _action_ · `sap-erp-clean-core-refactor` · delegated to A-13 · optional
- [ ] **CC_ARCH_DIAGRAMS** · Mappa del codice custom del programma in draw.io · _action_ · `drawio` · delegated to A-14 · optional · challenge required
- [ ] **CC_AS_IS_REPORT** · Documento di analisi AS-IS del programma · _action_ · NOVA toolkit · delegated to A-14 · optional
- [ ] **CC_WAVE_PLAN** · Piano delle wave · _action_ · NOVA toolkit · delegated to A-13 · optional
- [ ] **CC_WAVES_RUN** · Wave in parallelo · _action_ · NOVA toolkit · optional
- [-] **CC_RETIRE_CONFIRM** · Conferma della quarantena, oggetto per oggetto · _approval_ · a person's · optional — skipped 2026-12-03, approved by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
## D · Quality gate

- [ ] **CC_ATC_CLEAN_CORE_SETUP** · Variante ATC Clean Core del programma · _action_ · `mcp-nova-arc-1` · optional
- [ ] **CC_ATC_GOVERNANCE** · Esenzioni e baseline ATC del programma · _action_ · `sap-clean-core-atc` · optional
- [ ] **CR_GOVERN** · Registro Clean Core del sistema · _action_ · `sap-erp-clean-core-refactor` · delegated to A-07 · optional
- [-] **CC_RETIRE_QUARANTINE** · Quarantena degli oggetti confermati · _action_ · `mcp-nova-arc-1` · delegated to A-16 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [-] **CC_RETIRE_USAGE** · Controllo dell'uso in quarantena · _action_ · `mcp-nova-arc-1` · delegated to A-16 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
## E · Release & handover

- [-] **CC_RETIRE_DELETE** · Cancellazione degli oggetti ritirati · _action_ · `sap-transport-review` · delegated to A-16 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [-] **CC_RETIRE_RELEASED** · Cancellazione rilasciata, letta da Nova in SAP · _gate_ · NOVA toolkit · delegated to A-12 · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Dati d'uso facoltativi: non disponibili
- [-] **IMPORT_QA_PROD** · Import in qualità e produzione · _gate_ · by hand · optional — skipped 2026-12-03, decided by c.ferraro@key2.it: Decision of c.ferraro@key2.it (docs/handoff.md): Clean Core-only program, the import into QA and production does not concern it and is manual
- [ ] **CC_FINAL_REPORT** · Documento finale del programma · _action_ · NOVA toolkit · delegated to A-14 · optional
- [ ] **CC_PROGRAM_CLOSE** · Chiusura del programma · _gate_ · `sap-clean-core-atc` · optional

## Steps in full

### TOOLKIT_VERIFY · Verifica degli strumenti del piano

gate, optional · category Toolkit & bootstrap · skill `nova-wolf` · applies because: Sempre

Esegui la verifica dell'installazione (node .claude/nova/install.mjs verify).
Se esce con 0 il passo è fatto: chiudilo subito, con l'esito come evidenza. Le voci MISSING o MANUAL che non bloccano, quelle che servono a un passo solo, quelle informative e le righe della connessione vanno nel rapporto del passo: non sono domande per lo sviluppatore.
Se esce con 1, risolvi prima di tutto il resto quello che blocca:
- strumenti di sistema mancanti: non scaricarli e non installarli tu da internet (nessun programma senza un checksum pubblicato che il catalogo fissa); li mette una persona nello script di setup dell'ambiente (sessione cloud), nei pacchetti dell'ambiente di Claude Managed Agents (wolf managed-setup --packages) o sulla macchina;
- la connessione ai sistemi SAP, che la verifica mostra (PLAYBOOK.md, sezione SAP systems): con il Nova ARC-1 del team su SAP BTP accedi una volta nel browser con il tuo utente (/mcp in Claude Code, poi nova-arc-1), senza password; con Nova ARC-1 sul PC imposta le variabili che la verifica elenca (SAP_USER e SAP_PASSWORD, o SAP_BTP_SERVICE_KEY_FILE per BTP ABAP; SAP_SOURCE_USER e SAP_SOURCE_PASSWORD per il sistema di origine di una modifica) nell'ambiente da cui parte Claude Code, mai nel repository. Senza un sistema nello sviluppo servono anche SAP_URL e SAP_CLIENT;
- le altre variabili dei server MCP che la verifica elenca;
- skill dell'account (docx, xlsx, pptx, pdf): da abilitare su claude.ai;
- plugin: da installare in locale con claude plugin install.
Ripeti finché la verifica esce con 0.
In un'esecuzione senza una persona (Claude Managed Agents, il runtime di Nova WOLF, una sessione nel cloud) nella sandbox non imposti variabili, non colleghi server MCP e non installi strumenti: sono fatti di «Prepara l'esecuzione», e li scrivi nel rapporto. Se qualcosa blocca, fermati con HANDOFF che lo nomina.

**Check:** node .claude/nova/install.mjs verify esce con 0 (nessuna voce obbligatoria bloccante); le voci che non bloccano sono nel rapporto del passo

### SKILLS_DISCOVERY · Skill per le funzioni ancora da coprire

action, optional · category Toolkit & bootstrap · skill `find-skills` · applies because: Sempre

Le funzioni del piano Da coprire (nessuna skill del catalogo le fa) sono quelle che .claude/nova/PLAYBOOK.md segna «none: done by hand, no skill covers this function yet», e il configuratore elenca nella sezione Funzioni con la copertura Da coprire. Se non ce ne sono, il passo si chiude subito.
Per ognuna cerca nell'ecosistema aperto con find-skills, come prescrive la skill: prima la classifica di skills.sh, poi npx skills@1.8.1 find <dominio della funzione> e npx skills@1.8.1 find <dominio> --owner sap per le fonti SAP.
Un candidato vale solo con una fonte ufficiale (SAP, Anthropic, Vercel, il produttore dello strumento) o con almeno cento installazioni e un repository mantenuto: registralo nel gap della funzione per gli amministratori del catalogo, con installazioni, fonte e il comando npx skills add <owner/repo@skill> (node <skill>/scripts/nova-config.mjs gap <ID> --step <PASSO> --text "<candidato>" --source https://skills.sh/<owner>/<repo>/<skill>). Senza candidati, scrivilo nel gap.
Non installarlo tu: una skill entra in uno sviluppo solo dal catalogo, valutata e pinnata dagli amministratori; intanto la funzione si fa a mano, come il piano dice.

**Check:** ogni funzione Da coprire del piano con i candidati trovati, o con la ricerca senza esito, registrata nel suo gap

### PROJECT_CONVENTIONS · Convenzioni del progetto in CLAUDE.md

action, optional · category Toolkit & bootstrap · skill `init` · applies because: Sempre

Crea o aggiorna CLAUDE.md con:
- scopo dello sviluppo, tipologia, target e release (dal profilo);
- struttura del repository, comandi di build, test e lint;
- la regola di lavoro: un passo del playbook per volta (node .claude/nova/install.mjs next), nessun gate chiuso senza evidenza, nessun segreto nel repository;
- la regola delle domande: ogni domanda all'utente con lo strumento AskUserQuestion e risposte a scelta (da 2 a 4 opzioni ricavate da configuratore, repository o richiesta, la consigliata per prima; conferme e approvazioni comprese), mai per segreti.

**Output:** CLAUDE.md

### BRANCH_AND_PR · Branch di sviluppo e pull request

action, optional · category Toolkit & bootstrap · skill `cli-git` · applies because: Sempre

Lavora su un branch dedicato (feature/<nome-sviluppo>) e apri una pull request in bozza al primo commit.
Variante dichiarata: se il proprietario del repository ha deciso rami brevi, uno per passo o per gruppo di passi, con squash in main e senza un ramo feature/* di lunga durata, lo scrivi in PLAYBOOK.md come decisione (chi, quando, perché) e lavori così: un branch per passo (nova/<PASSO>), la sua pull request in bozza al primo commit, squash in main alla chiusura del passo. La storia del playbook sta allora nei commit dei passi e nei rapporti dei gate, non in un'unica pull request.
Un programma di codice custom ha un repository solo (docs/10): il programma lavora nella radice, ogni wave nella sua cartella waves/<id>/ e sul ramo wave/<id>, con la sua pull request in bozza; due wave non toccano gli stessi file.
Il repository è quello dello sviluppo nel configuratore (development.repository del manifest, con il ramo principale): la sessione lavora in un suo clone; se il remote origin della cartella è un altro, fermati e chiedi all'utente se clonare quello registrato o correggere lo sviluppo. Le wave di un programma usano il repository del programma, salvo uno diverso registrato sulla wave.
Ogni passo chiuso è un commit con il riferimento al passo: nova(<PASSO>): <cosa è stato fatto>.
La pull request raccoglie la storia del playbook (PLAYBOOK.md) e le evidenze dei gate.
Con git crea il branch; la pull request (merge request su GitLab) la apri in bozza con gh o glab, autenticati con il loro login nel browser, oppure con il server MCP di GitHub se il piano lo ha. Nessun token nel repository.

**Check:** branch feature/* sul remoto e pull request in bozza aperta; con rami brevi dichiarati nel PLAYBOOK, almeno un ramo di passo e la sua pull request

**Output:** branch feature/*, pull request in bozza

### SOURCES_CHECK · Fonti SAP raggiungibili

gate, optional · category Grounding su fonti SAP · skill `mcp-sap-docs` · applies because: Sempre

Verifica che i server MCP del piano rispondano con una ricerca di prova (sap-docs e sap-developers sempre; ui5, fiori, cap, nova-arc-1 secondo il piano).
Claude Code legge .mcp.json all'avvio della sessione: i server che install o apply hanno appena scritto non sono caricati in quella sessione, e il passo non può passare lì (l'installatore lo dice dopo apply e in next, ready e verify). Il passo si fa da una sessione nuova, non con un altro connettore al posto del server: il connettore SAP Docs di claude.ai è un'altra voce del piano, non il server sap-docs.
Prova solo i server che il piano di questo sviluppo assegna alle sue categorie, non ogni server di .mcp.json: un server di un altro prodotto (le BW Modeling Tools senza SAP BW/4HANA, SAP Cloud ALM senza CLOUD_ALM=YES) non si prova e non blocca; se il piano ne contiene uno che lo sviluppo non usa, segnalalo agli amministratori come condizione mancante.
Per nova-arc-1 una lettura del sistema (SAPRead type SYSTEM): risponde il sistema dello sviluppo, con il tuo utente.
Da qui in avanti ogni scelta tecnica cita la documentazione SAP della release target, non la memoria.

**Check:** ogni server MCP del piano risponde a una ricerca di prova

### CC_USAGE_SETUP · Raccolta dell'uso in produzione attiva

gate, optional · category Grounding su fonti SAP · skill none: a person's, prepare the evidence and ask them with choices · applies because: Tipologia: Programma di refactoring Clean Core

Il ritiro del codice inutile e l'analisi dell'uso valgono solo con almeno un anno di dati di uso della produzione (Custom Code Migration Guide 2025, 1.2): un job annuale o un'interfaccia chiamata di rado non si vedono in un periodo più corto. All'inizio del programma chiedi a Basis, con la data:
- SCMON attivo in produzione (o /SDF/SCMON sulle release che non lo hanno, nota SAP 2679723) con l'aggregazione giornaliera, e SUSG che ne raccoglie i dati;
- la data di inizio della raccolta, che scrivi in docs/program/usage.md: CC_USAGE dice il periodo osservato da quella data;
- come arriveranno i dati, perché la produzione non si collega mai (docs/wolf/27, sezione 8): gli snapshot di SUSG trasferiti da Basis nel sistema di sviluppo (Transferring Usage Data Between Systems, da file o via RFC), o il loro export in docs/program/exports/, con la data e il periodo coperto.
Se la raccolta era già attiva, scrivi da quando; se parte adesso, il programma va avanti e CC_USAGE non propone ritiri finché il periodo non arriva a 12 mesi, salvo che una persona accetti un periodo più corto.

**Check:** SCMON e SUSG attivi in produzione, con la data di inizio della raccolta e il modo in cui Basis consegna gli snapshot

**Output:** docs/program/usage.md

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf

### CC_MOD_INVENTORY · Inventario delle modifiche al codice SAP e delle note

action, optional · category Grounding su fonti SAP · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

Le modifiche al codice SAP sono livello Clean Core D, e SPDD e SPAU le ripropongono a ogni conversione, upgrade o support package (SUM 2.0 SP27, Modification and Enhancement Adjustment Planning). Fai l'inventario con Nova ARC-1 in sola lettura, senza scrivere nulla sul sistema, nel sistema di sviluppo del programma.
Cosa leggi:
- le modifiche registrate: SMODILOG (e SMODISRC per le parti di sorgente) con SAPQuery, solo se il tuo Nova ARC-1 permette l'SQL libero (SAP_ALLOW_FREE_SQL e lo scope sql); altrimenti dall'export di SE95 qui sotto;
- per ogni oggetto modificato le versioni (SAPRead VERSIONS e VERSION_SOURCE, solo on-premise), il diff fra la versione modificata e quella SAP (action diff) e le richieste di trasporto che l'hanno toccato (SAPTransport history);
- l'ATC con il controllo Search for customer modifications, eseguito da te con Nova ARC-1, mai chiesto all'amministratore: SAPDiagnose atc_variants per confermare una variante che lo contiene (sul sistema stesso da SAP S/4HANA 2023; per un ERP sul sistema di controllo centrale, con l'ATC remoto e la nota 2485231 sull'ERP, che copra questo controllo è da verificare), poi SAPDiagnose atc sugli oggetti modificati, fino a 20 per chiamata, o per package con type DEVC, un package per chiamata. Con il parametro Only Business Modifications (nota 3679781) conti a parte le Business Modifications. Se nessuna variante ha il controllo, scrivilo tra le deviazioni: l'inventario resta su SMODILOG e su SE95;
- da una persona (sviluppatore o Basis) in SAP GUI: l'export del Modification Browser (SE95), i numeri di SPDD e SPAU ancora aperti (la fase PREP_GENCHECKS/SPAU_FILL_LEVEL_DEC di SUM, o SPAU con la selezione standard) e le note implementate con SNOTE, con quelle obsolete e quelle che hanno creato a mano oggetti DDIC (nota 2513585).
Scrivi docs/program/modifications.md: per ogni modifica l'oggetto SAP, la categoria (DDIC, che passa da SPDD; MODASS con il Modification Assistant; NO_MODASS senza; NOTE_DDIC per gli oggetti DDIC creati da una nota), l'ultima modifica, chi e con quale richiesta; per ogni nota lo stato (implementata, obsoleta, da adeguare). Registra ogni voce nel registro del programma, fuori dal perimetro Z: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json>, con {"type": "MOD", "name": "PROG SAPMV45A", "package": "VA", "category": "MODASS", "levelStart": "D"} per una modifica (il nome è il tipo TADIR e il nome dell'oggetto SAP) e {"type": "NOTE", "name": "2513585", "category": "NOTE_DDIC"} per una nota.
Chiudi il passo con i volumi: done CC_MOD_INVENTORY --volume MODIFICATIONS_FOUND=<n> --volume SAP_NOTES_FOUND=<n>. Zero modifiche e zero note da adeguare (SMODILOG vuoto per il sistema, SPAU senza voci) è un'evidenza, non una scelta: i passi che seguono si chiudono con quella, «nessuna modifica: SPDD/SPAU senza oggetti del cliente».

**Output:** docs/program/modifications.md

**SAP documentation:** https://help.sap.com/docs/SLTOOLSET/3fc22502e0cd43a1a037e2ec36681558/46ebfbd34e3c46918ab73cc6919971f2.html

### CC_MOD_DECISION · Decisione su ogni modifica e su ogni nota

approval, optional · category Grounding su fonti SAP · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

Per ogni voce dell'inventario (CC_MOD_INVENTORY) prepara tu la proposta con le evidenze, in docs/program/modifications.md; la decisione la prende una persona, mai tu né un agente della squadra:
- per ogni modifica: l'uso (SUSG e SCMON, o il carico delle transazioni che la eseguono), se l'oggetto SAP cambia o sparisce in SAP S/4HANA (elementi di semplificazione, con mcp-sap-docs), l'alternativa senza modifica (BAdI, enhancement spot, API rilasciata del Cloudification Repository) e quanto costa;
- la proposta, una fra RESET (riportarla allo standard: la modifica non serve più), KEEP (tenerla: livello Clean Core D, con owner, scadenza e chiave SSCR per gli adeguamenti futuri), REPLACE (sostituirla con BAdI, enhancement o API rilasciata: va nel backlog del refactoring Clean Core), OBSOLETE (lo standard del target la copre: si toglie con il reset);
- per ogni nota: CONFIRM (la correzione resta, o è obsoleta e si conferma in SPAU) o UNDO (si toglie con «Undo implementation» in SNOTE: una nota non si toglie con il reset).
Registra le proposte: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, proposal, note>. Poi chiedi a chi decide (l'architetto del programma con il referente funzionale dell'area) di decidere nel configuratore, tabella Registro degli oggetti del programma, azione Decidi la modifica: la decisione, e per KEEP owner e scadenza. Il configuratore registra chi ha deciso e quando, e rifiuta una decisione data da un passo o dalla riga di comando.
Dopo le decisioni:
- KEEP va nel registro Clean Core come livello D, con owner, scadenza e chiave SSCR: in docs/program/governance.md nel refactoring (CR_GOVERN), in docs/program/backlog-clean-core.md nell'adeguamento, che il refactoring dello stesso sistema legge;
- REPLACE va nel backlog del refactoring (docs/program/backlog-clean-core.md): nel perimetro del programma di refactoring Clean Core dello stesso sistema, o di questo se è un refactoring, come unità di una wave che crea la sostituzione nel perimetro Z;
- RESET, OBSOLETE e UNDO vanno a CC_MOD_CLEANUP.
Chiudi il passo con le modifiche che restano: done CC_MOD_DECISION --volume KPI_BUSINESS_MODIFICATIONS=<KEEP più REPLACE>. Senza modifiche e senza note (CC_MOD_INVENTORY con zero e zero) il passo si chiude con quell'evidenza, «nessuna modifica: SPDD/SPAU senza oggetti del cliente».
In un programma avviato senza persona questo passo aspetta la persona in «Da decidere» e il programma va avanti: le wave partono con gli oggetti che non dipendono da questa decisione, quelli che ne dipendono restano fuori (waitsFor nel registro, CC_WAVE_PLAN). Chiuso il passo, il configuratore mette quegli oggetti in una wave; con una persona la crei tu (Nuova wave, o nova-config.mjs wave --objects).

**Check:** ogni modifica e ogni nota dell'inventario decisa da una persona nel configuratore (chi e quando), KEEP con owner e scadenza; oppure l'inventario con zero modifiche e zero note

**Output:** docs/program/modifications.md

**SAP documentation:** https://help.sap.com/docs/CloudALM/877c96cf971648b09ee0d0a64f7f4fef/eaa61d6ae6744ccdb0d18820fb8998c9.html

### CC_MOD_CLEANUP · Pulizia delle modifiche e delle note nel sistema di sviluppo

gate, optional · category Grounding su fonti SAP · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

Le decisioni RESET, OBSOLETE e UNDO le esegue una persona (sviluppatore o Basis) in SAP GUI, nel sistema di sviluppo, su una richiesta di trasporto; tu non scrivi oggetti SAP con Nova ARC-1 (una scrittura ADT su un oggetto SAP aggirerebbe il Modification Assistant):
- SE95, Reset to Original, per le modifiche RESET e OBSOLETE; «Undo implementation» in SNOTE per le note UNDO;
- le note obsolete confermate e gli oggetti non adeguati con una versione SAP attiva riportati allo standard: il report RSUPG_AUTO_ADJ_SPAU li elenca e, con p_check vuoto e una richiesta esistente in p_trkorr, li riporta allo standard (SUM 2.0 SP27, Important Entries for the Checks Roadmap Step);
- una modifica REPLACE torna allo standard solo dopo la wave che costruisce la sostituzione: allora la registri con node .claude/nova/install.mjs amend CC_MOD_CLEANUP.
Poi ricontrolli tu con Nova ARC-1, in sola lettura: le versioni degli oggetti riportati allo standard (SAPRead VERSIONS), e le richieste con sap-transport-overview e SAPTransport (rilasciate, importate). Nel registro ogni voce fatta: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, note con la richiesta> --status ADAPTED; il configuratore lo rifiuta su una voce che nessuno ha deciso.
Ricontrolla anche SMODILOG con SAPQuery, se l'SQL libero è permesso sul sistema.
Scrivi in docs/program/modifications.md la riduzione misurata (prima e dopo) e le richieste, con la data di import; chiudi il passo con done CC_MOD_CLEANUP --volume MODIFICATIONS_RESET=<n>. Senza voci da togliere (CC_MOD_INVENTORY con zero e zero, o nessuna decisione RESET, OBSOLETE o UNDO) il gate si chiude con quell'evidenza, «nessuna modifica: SPDD/SPAU senza oggetti del cliente».
In un programma avviato senza persona questo passo aspetta la persona in «Da decidere» e il programma va avanti: le wave partono con gli oggetti che non dipendono da questa decisione, quelli che ne dipendono restano fuori (waitsFor nel registro, CC_WAVE_PLAN). Chiuso il passo, il configuratore mette quegli oggetti in una wave; con una persona la crei tu (Nuova wave, o nova-config.mjs wave --objects).

**Fallback:** sap-transport-overview, when the skill cannot run

**Check:** voci RESET, OBSOLETE e UNDO riportate allo standard con la loro richiesta, ricontrollate con Nova ARC-1 e registrate ADAPTED; oppure nessuna voce da togliere, con l'evidenza dell'inventario

**Output:** docs/program/modifications.md

**SAP documentation:** https://help.sap.com/docs/SLTOOLSET/4ef702b5d27d4bc69f7133b473ce4985/f7ea358527c040dba58f480bf3d0dc5a.html

### CC_SYSTEM_READY · Sistema del programma pronto

gate, optional · category Grounding su fonti SAP · skill `bootstrap-system-context` · applies because: Tipologia: Programma di refactoring Clean Core

Il programma lavora sul sistema convertito (o, per il refactoring, sul sistema da portare a livello; prima della conversione sul sistema SAP ERP e sul sistema di controllo centrale): con Nova ARC-1 in sola lettura, scrivi docs/program/system-info.md con bootstrap-system-context: release, componenti, capacità di Nova ARC-1, varianti ATC del sistema e quella predefinita, package e trasporti. In testa una tabella dei sistemi del programma, una riga per sistema, con le colonne Sistema, Ruolo, Release e Collegamento (in Collegamento come il sistema è raggiunto: per esempio «RFC da S4C» lo collega al sistema S4C): da questa tabella nasce la vista del landscape dei diagrammi del programma (CC_ARCH_DIAGRAMS).
Una transazione ancora aperta, o un sistema che Nova ARC-1 non raggiunge, ferma il programma: è una decisione dello sviluppatore, non un passo da saltare.

**Fallback:** mcp-nova-arc-1, when the skill cannot run

**Check:** docs/program/system-info.md con release, varianti ATC e capacità di Nova ARC-1

**Output:** docs/program/system-info.md

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf

### CC_PERIMETER · Perimetro del programma

action, optional · category Requisiti, specifica & accettazione · skill `setup-abap-mirror` · applies because: Tipologia: Programma di refactoring Clean Core

Scrivi il perimetro in docs/program/perimeter.md e nella scheda del programma nel configuratore: namespace, package con i loro sottopackage, oggetti esclusi e perché. L'inventario viene da Nova ARC-1 (TADIR, per namespace e package): ogni oggetto ha il suo package.
Il codice non è solo Z e Y: elenca gli spazi dei nomi non Z del sistema (/XYZ/ di un partner, di un add-on, di una soluzione di settore), ognuno con proprietario, fornitore e versione rilasciata, e se è nel perimetro. Il codice di un fornitore lo adegua il fornitore con la sua versione per la release del target: scrivilo con la versione che serve. CC_SYSTEM_READY li fa registrare nel sistema ATC centrale, dove c'è, e CC_REMOTE_ATC prova che ognuno dà risultati.
Entrano nel perimetro come oggetti espliciti, anche fuori dai package Z, le routine del cliente nello spazio dei nomi SAP: gli include delle routine VOFM (requisiti, formule, copia) e i programmi delle exit di validazione e sostituzione (GGB0, GGB1); e i workflow custom con i loro task (oggetti PDWS e PDTS) e i collegamenti agli eventi (SWE2). Il codice HR custom, se HR è attivo, va nel perimetro con la sua area: con SAP S/4HANA 2025 H4S4 lo cambia (CC_UPGRADE_SIMPL_ITEMS).
Con setup-abap-mirror fai una copia locale dei sorgenti del perimetro, in sola lettura, per cercare e confrontare senza andare ogni volta sul sistema; la copia non si committa se il cliente non lo vuole.
Registra l'inventario nel registro degli oggetti del programma (docs/10, sezione 7.3): un oggetto per riga di TADIR in docs/program/objects.json ([{"type": "CLAS", "name": "ZCL_X", "package": "ZSD_ORDINI"}]), con le sue parti lette con Nova ARC-1: di un report gli include, le transazioni e gli enhancement che lo estendono, di un gruppo di funzioni i suoi include ({"type": "PROG", "name": "ZREP", "parts": ["PROG ZREP_TOP", "PROG ZREP_F01", "TRAN ZREP"]}). Un oggetto e le sue parti vanno sempre nella stessa wave: una wave di singoli oggetti prende l'unità intera, da qualunque parte la si nomini; poi node <skill>/scripts/nova-config.mjs objects <ID del programma> --file docs/program/objects.json. Ogni oggetto parte da analizzare; i passi dopo ne aggiornano lo stato, e il configuratore conta quanti sono fatti e quanti restano.
Aggiungi al perimetro i candidati del backlog dell'adeguamento (docs/program/backlog-clean-core.md del programma di adeguamento dello stesso sistema), se c'è, con le modifiche al codice SAP da sostituire (REPLACE di CC_MOD_DECISION): il package Z dove nascerà la sostituzione (BAdI, enhancement, uso di API rilasciate) entra nel perimetro; la voce MOD resta nel registro del programma, fuori dalle wave, finché CC_MOD_CLEANUP non la riporta allo standard.

**Fallback:** mcp-nova-arc-1-source, when the skill cannot run

**Output:** docs/program/perimeter.md

### CC_INVENTORY_DOCS · Inventario documentato del perimetro

action, optional · category Requisiti, specifica & accettazione · skill none: left out by the rigor of the development (STANDARD) (Solo nel livello di rigore Completo: si aggiunge con una scelta sulla funzione) · applies because: Tipologia: Programma di refactoring Clean Core

Con sap-object-documenter documenta, per package, gli oggetti del perimetro: cosa fa ogni oggetto, a quale stile appartiene, cosa usa. È la base per smistare i finding e per decidere le wave; i package grandi si documentano a pezzi.

**Output:** docs/program/inventory/<package>.md

### CC_USAGE · Uso a runtime del perimetro

action, optional · category Requisiti, specifica & accettazione · skill `sap-unused-code` · applies because: Tipologia: Programma di refactoring Clean Core

I dati di uso della produzione arrivano solo come export, perché la produzione non si collega mai (docs/wolf/27, sezione 8): gli snapshot di SCMON e SUSG che Basis ha trasferito nel sistema di sviluppo, o il loro export in docs/program/exports/ (CC_USAGE_SETUP). Scrivi in docs/program/usage.md la data dell'export e il periodo coperto.
Con sap-unused-code leggi i dati di SCMON e SUSG della produzione dagli snapshot che Basis ha trasferito nel sistema di sviluppo, attraverso Nova ARC-1 (SQL libero, se il sistema lo consente), per l'incrocio qui sotto.
Incrocia i dati di uso della produzione con i where-used statici: usato, non osservato, candidato al ritiro. SAP raccomanda almeno un anno di dati di uso (Custom Code Migration Guide 2025, 1.2): con un periodo osservato sotto i 12 mesi non proponi candidati al ritiro, salvo che una persona accetti il periodo più corto, con il suo nome e il motivo in docs/program/usage.md. Quello che non si usa non si adegua e non si rifattorizza: può ritirarsi, dopo la conferma di una persona, una quarantena e una seconda conferma (CC_RETIRE_CANDIDATES e i passi che seguono). Scrivi in docs/program/usage.md il periodo osservato e i suoi limiti, e la classe di ogni oggetto nel registro: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, usage>. Una classe UNUSED è un possibile candidato al ritiro, non una decisione: le statistiche di uso possono essere incomplete, e i candidati li sceglie CC_RETIRE_CANDIDATES con le evidenze.
Chiudi il passo con gli oggetti per classe di uso: done CC_USAGE --volume USAGE_USED=<n> --volume USAGE_LIKELY_UNUSED=<n> --volume USAGE_UNUSED=<n> --volume USAGE_INDETERMINATE=<n>.

**Output:** docs/program/usage.md

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf

### CC_DOSSIER · Dossier dall'ECC di partenza

action, optional · category Requisiti, specifica & accettazione · skill `sap-migration-dossier` · applies because: Tipologia: Programma di refactoring Clean Core

Solo se l'ECC di partenza, o una sua copia, è ancora raggiungibile: con sap-migration-dossier, in sola lettura, il dossier del perimetro, con user exit, BAdI, enhancement e modifiche al codice SAP (SMODILOG) e, per ogni oggetto, la proposta REMOVE, KEEP, ADAPT o COVERED_BY_STANDARD. Se l'ECC non c'è più, scrivilo e vai avanti. La proposta di ogni oggetto va nel registro (node <skill>/scripts/nova-config.mjs objects --file con type, name, dossier); REMOVE è una proposta, mai una cancellazione.
Con il dossier, chiudi il passo con gli oggetti per classificazione: done CC_DOSSIER --volume DOSSIER_REMOVE=<n> --volume DOSSIER_KEEP=<n> --volume DOSSIER_ADAPT=<n> --volume DOSSIER_COVERED_BY_STANDARD=<n> --volume DOSSIER_UNDETERMINED=<n>.

**Fallback:** mcp-nova-arc-1-source, when the skill cannot run

**Challengers:** clean-core-integration, sap-clean-core-expert (challenge optional)

**Output:** docs/migration-dossiers/<perimetro>/<data>/report.md

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf

### CC_RETIRE_CANDIDATES · Candidati al ritiro

action, optional · category Requisiti, specifica & accettazione · skill `sap-unused-code` · applies because: Tipologia: Programma di refactoring Clean Core

Dagli oggetti UNUSED e LIKELY_UNUSED di sap-unused-code e dai REMOVE del dossier, i candidati al ritiro: una proposta, mai una decisione. Le statistiche di uso possono essere incomplete (un periodo corto, un job annuale, un'interfaccia chiamata di rado, un sistema senza SCMON o SUSG): per ogni candidato scrivi in docs/program/retirement.md le evidenze, cioè periodo osservato, ultimo uso noto, where-used statici, chiamate RFC e job, classe del dossier e il suo motivo, e cosa manca per esserne certi. Un oggetto INDETERMINATE non è un candidato.
Registra i candidati: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, note> --status RETIRE_CANDIDATE. Un candidato non entra in nessuna wave finché una persona non decide.
Se il programma è collegato a un programma di decommissioning, i candidati che registri vanno nel decommissioning (la risposta lo dice in toDecommissioning) e restano qui con il loro adeguamento: la likelihood, le conferme, la quarantena e la cancellazione si fanno lì, nell'app Decommissioning, e i passi del ritiro di questo programma non si aspettano. Se non è collegato, il primo candidato mette in «Da decidere» la domanda a chi gestisce il programma: creare un decommissioning, collegarne uno esistente o proseguire senza; il decommissioning non è obbligatorio.

**Fallback:** sap-migration-dossier, when the skill cannot run

**Output:** docs/program/retirement.md

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf

### CR_DISCOVER · Discover su tutto il perimetro

action, optional · category Requisiti, specifica & accettazione · skill `sap-erp-clean-core-refactor` · applies because: Tipologia: Programma di refactoring Clean Core

Esegui sap-erp-clean-core-refactor in modalità discover, in sola lettura, su ogni package del perimetro (WORKFLOW, 1): landscape e release, capacità di Nova ARC-1, varianti ATC, vincoli di package e trasporto, unità logiche, touchpoint, owner ed evidenze mancanti. Il livello di partenza di ogni unità lo dà sap-clean-core-atc; Unknown è un'evidenza che manca, mai un D. Scrivi un file per package in docs/program/estimate/<package>.md. Nel registro il livello di partenza di ogni oggetto: NO_CHANGE se è già al livello obiettivo, TO_ADAPT altrimenti (node <skill>/scripts/nova-config.mjs objects --file con type, name, status, levelStart). Per un oggetto copiato da un oggetto SAP (un report o una classe clonati dallo standard) aggiungi l'originale e quanto è ancora uguale, confrontando i sorgenti con Nova ARC-1 (SAPRead): cloneOf "PROG RFITEMGL" e cloneSimilarity 0-100. È un indizio per l'architetto A-02, con il dossier «coperto dallo standard» e il debito ATC: decide lui, con la revisione di una persona.
Chiudi il passo con le unità per livello di partenza: done CR_DISCOVER --volume CC_LEVEL_A=<n> --volume CC_LEVEL_B=<n> --volume CC_LEVEL_C=<n> --volume CC_LEVEL_D=<n> --volume CC_LEVEL_UNKNOWN=<n>.

**Challengers:** explain-abap-code (challenge optional)

**Output:** docs/program/estimate/<package>.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CR_ESTIMATE · Stima di tutto il perimetro

action, optional · category Requisiti, specifica & accettazione · skill `sap-erp-clean-core-refactor` · applies because: Tipologia: Programma di refactoring Clean Core

Esegui sap-erp-clean-core-refactor in modalità estimate su ogni package del perimetro (WORKFLOW, 2), riusando il discover: cluster, livello A, B, C, D o Unknown, candidati al ritiro, effort a intervalli e confidenza. Somma per cluster e per livello in docs/program/estimate/summary.md: sono i volumi del programma.
Chiudi il passo con i volumi: done CR_ESTIMATE --evidence "<...>" --volume UNITS_PLANNED=<n> --volume EFFORT_LOW_PD=<giorni> --volume EFFORT_HIGH_PD=<giorni>.

**Check:** estimate di ogni package del perimetro, con effort a intervalli e confidenza; somma per cluster e livello

**Output:** docs/program/estimate/summary.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CC_ARCH_DIAGRAMS · Mappa del codice custom del programma in draw.io

action, optional · category Architettura & solution design · skill `drawio` · applies because: Tipologia: Programma di refactoring Clean Core

I diagrammi del programma si generano dai dati, non si disegnano a mano: l'agente di documentazione e diagrammi (nel runtime WOLF A-14, guidato dall'architetto tecnico A-02) esporta il registro degli oggetti (node <skill>/scripts/nova-config.mjs objects <ID del programma> --export docs/program/register.json) e i volumi (node <skill>/scripts/nova-config.mjs volumes <ID del programma> --export docs/program/volumes.json), poi dalla radice del repository del programma esegue node <skill>/scripts/program-diagrams.mjs as-is. Lo script legge il registro, i where-used tra gli oggetti (docs/program/uses.json, [{"from": "CLAS ZCL_A", "to": "CLAS ZCL_B"}], letti con Nova ARC-1), il landscape (docs/program/system-info.md), i volumi e, quando c'è, il piano delle wave (docs/program/waves.json), e scrive in docs/program/diagrams/:
- as-is-landscape.drawio: i sistemi del programma (sistema di partenza, sistema convertito o da portare a livello, sistema di controllo centrale, SAP Cloud ALM, SAP BTP se c'è), con i collegamenti che il programma usa (RFC, Nova ARC-1, API di Cloud ALM);
- as-is-custom-code-map.drawio: i package del perimetro, ognuno con il numero di oggetti, l'uso e il livello Clean Core di partenza, e i where-used tra package;
- as-is-waves.drawio: le wave del piano sulla mappa, con l'ordine e le dipendenze; prima del piano la vista dice che il piano manca, e CC_WAVE_PLAN la rigenera;
- as-is-clean-core.drawio: la distribuzione dei livelli A-D per package, alla partenza.
Gli stessi dati danno lo stesso file: un diagramma generato non si ritocca, si correggono i dati e si rigenera. Poi node <skill>/scripts/program-diagrams.mjs as-is --check, fino a problems: 0: ogni numero del disegno è quello dei dati, ogni package del registro è nel disegno e nessuno in più, nessuna forma sovrapposta, nessun testo fuori dalla sua forma, file aggiornati rispetto ai dati.
Lo script esporta anche i PNG con l'XML incorporato quando la riga di comando di draw.io c'è (cli-drawio); se manca lo dice: installala e rilancia. Esce con 0 quando ha scritto o non trova problemi, con 1 quando ne trova, con 2 per un errore. Le immagini vanno in docs/program/architecture.md, con la legenda dei livelli. Con la skill drawio e il server drawio i diagrammi si aprono nell'editor per rivederli con il team del cliente: una correzione chiesta in revisione torna nei dati, non nel file.
In più target-architecture.drawio, che il generatore non copre e resta disegnato con la skill drawio: dove va ogni cluster (in-stack livello A, wrapper di livello B, side-by-side su SAP BTP, ritiro), dalla stima. Questo file passa il linter di drawio-skill-sap (validate.py --strict, 0 errori) e si esporta in PNG con l'XML incorporato (cli-drawio).

**Fallback:** mcp-drawio, cli-drawio, when the skill cannot run

**Challengers:** drawio-skill-sap (challenge required)

**Check:** diagrammi AS-IS del landscape, del codice custom, delle wave e dei livelli Clean Core generati dai dati; program-diagrams.mjs as-is --check con problems: 0; PNG esportati

**Output:** docs/program/architecture.md, docs/program/diagrams/as-is-*.drawio, docs/program/diagrams/as-is-*.png

### CC_AS_IS_REPORT · Documento di analisi AS-IS del programma

action, optional · category Architettura & solution design · skill none: the NOVA toolkit does it (node .claude/nova/install.mjs) · applies because: Tipologia: Programma di refactoring Clean Core

Prima del piano delle wave il cliente riceve un solo documento di analisi della situazione di partenza, docs/program/as-is.md, con un indice fisso, lo stesso per ogni programma perché i programmi si confrontino. Lo fa l'agente di documentazione e diagrammi (nel runtime WOLF A-14, guidato dall'architetto tecnico A-02): scrive solo documenti, non tocca né il codice né il sistema.
1. I livelli Clean Core di partenza sono nel registro degli oggetti (levelStart): li scrive CC_ATC_RUN in un adeguamento, CR_DISCOVER in un refactoring. Sono il «prima» del documento finale (CC_FINAL_REPORT).
2. I dati del documento: node <skill>/scripts/nova-config.mjs objects <ID del programma> --export docs/program/register.json (il registro alla partenza: resta la fotografia dell'inizio, a fine programma non si riscrive) e node <skill>/scripts/nova-config.mjs volumes <ID del programma> --export docs/program/volumes.json (ogni misura del programma e delle wave, con il passo che l'ha presa).
3. node <skill>/scripts/program-docs.mjs as-is (con --lang en il documento in inglese, con --program <titolo> il titolo del programma quando il repository non ha l'installazione): scrive o aggiorna docs/program/as-is.md dai file del programma (system-info.md, perimeter.md, register.json, usage.md, retirement.md, modifications.md, l'ultima worklist/<data>.json, estimate/summary.md, volumes.json, scopes/<ambito>.json, diagrams/as-is-*.png; gli ambiti scelti dal manifest dell'installazione). Le sezioni, in quest'ordine: sintesi per chi decide; sistema, release e landscape; perimetro e registro degli oggetti; uso reale e candidati al ritiro; modifiche al codice SAP e loro decisione; finding ATC per priorità e per gruppo; livelli Clean Core di partenza, per package; stima (refactoring Clean Core); ambiti del programma (quelli scelti con il loro elenco, gli altri «non nel perimetro di questo programma»); rischi e punti aperti; diagrammi AS-IS (CC_ARCH_DIAGRAMS); che cosa non è stato possibile rilevare, e perché. Tabelle e numeri vengono dai dati: non si scrivono e non si correggono a mano.
4. Scrivi tu le parti che lo script lascia tra i suoi marcatori, e solo quelle (una nuova esecuzione non le tocca). I marcatori sono commenti HTML, author:<nome>:start e author:<nome>:end, e le parti sono quattro: summary (la sintesi per chi decide), recommendations (le raccomandazioni), risks (i rischi e i punti aperti), limits (che cosa non è stato possibile rilevare, e perché). Ogni affermazione ha il suo numero nel documento. Una sezione senza dati dice che il dato manca e quale passo lo produce: non si lascia vuota e non si inventa.
5. node <skill>/scripts/program-docs.mjs as-is --check, fino a problems: 0 (esce con 1 quando trova problemi, con 2 per un errore): il documento c'è, ha tutte le sezioni dell'indice, nessuna sezione e nessuna parte tra i marcatori è vuota, è aggiornato rispetto ai dati, e non manca nessun dato di un passo del piano che viene prima di questo e non è stato saltato (il passo scrive il suo dato, o si salta con il motivo e il dato resta detto mancante). Un problema si chiude rigenerando o completando, mai togliendo la sezione.
6. node <skill>/scripts/program-docs.mjs deliver docs/program/as-is.md --version 1.0: Word e PDF per il cliente in docs/deliverables/, con il marchio del team (docs/brand/brand.json, come le guide; una volta npm ci --prefix <skill>/scripts/guide); il PDF con LibreOffice, se c'è: se manca lo script lo dice, e il Word resta. Poi lo stesso comando con --check.
Chiudi il passo con gli oggetti per livello di partenza, contati dal registro: done CC_AS_IS_REPORT --volume CC_LEVEL_A=<n> --volume CC_LEVEL_B=<n> --volume CC_LEVEL_C=<n> --volume CC_LEVEL_D=<n> --volume CC_LEVEL_UNKNOWN=<n>. Il piano delle wave (CC_WAVE_PLAN) non parte senza questo documento.

**Check:** docs/program/as-is.md con tutte le sezioni dell'indice, nessuna sezione e nessuna parte tra i marcatori vuota, aggiornato rispetto ai dati (program-docs.mjs as-is --check con problems: 0); Word e PDF in docs/deliverables; livelli Clean Core di partenza nei volumi del programma

**Output:** docs/program/as-is.md, docs/deliverables/as-is.docx, docs/deliverables/as-is.pdf

### CC_WAVE_PLAN · Piano delle wave

action, optional · category Architettura & solution design · skill none: the NOVA toolkit does it (node .claude/nova/install.mjs) · applies because: Tipologia: Programma di refactoring Clean Core

Il piano parte dall'analisi AS-IS consegnata al cliente (CC_AS_IS_REPORT): senza docs/program/as-is.md e senza il suo controllo superato (node <skill>/scripts/program-docs.mjs as-is --check) non proporre le wave, torna a quel passo.
Proponi tu le wave, dal registro degli oggetti e dai where-used:
1. node <skill>/scripts/nova-config.mjs objects <ID del programma> --export docs/program/register.json; node <skill>/scripts/nova-config.mjs graph <ID del programma> --export docs/program/graph.json (la priorità degli oggetti e i cluster confermati da una persona, G5); con Nova ARC-1 i where-used tra gli oggetti da adeguare, in docs/program/uses.json ([{"from": "CLAS ZCL_A", "to": "CLAS ZCL_B"}]: ZCL_A usa ZCL_B);
   se un passo deciso da una persona prima del piano aspetta (CC_MOD_DECISION, CC_MOD_CLEANUP, CC_SPDD_PLAN, CC_SPAU: node .claude/nova/install.mjs status lo dice in attesa), gli oggetti che ne dipendono restano fuori dalle wave: quelli che usano un oggetto SAP modificato o una nota del registro (where-used delle voci MOD e NOTE) aspettano CC_MOD_DECISION, e CC_MOD_CLEANUP per RESET, OBSOLETE e UNDO; il DDIC custom legato al DDIC SAP modificato (append, include, NOTE_DDIC) aspetta CC_SPDD_PLAN; gli enhancement del cliente su oggetti SAP modificati e gli oggetti che SPAU_ENH adegua aspettano CC_SPAU. Segnali nel registro (node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, waitsFor: ["CC_SPAU"]>), prima di creare le wave, e toglili da docs/program/waves.json: un package con oggetti in attesa va nel piano per singoli oggetti, senza di loro. Il configuratore li lascia fuori comunque, e chiuso il passo li mette in una wave (in un programma senza persona da solo, una wave per package); in docs/program/waves.md scrivi quali oggetti aspettano e quale passo;
2. node <skill>/scripts/wave-plan.mjs --objects docs/program/register.json --uses docs/program/uses.json --graph docs/program/graph.json --output docs/program/waves.json --markdown docs/program/waves.md (con --graph gli oggetti di un cluster confermato restano in una wave e prima vengono le wave a priorità più alta, e la dimensione del programma: Oggetti di una wave, Tetto di spesa di una wave e Wave insieme per sistema SAP delle impostazioni; ogni wave resta sotto quel numero di oggetti e sotto il tetto con un margine, e la proposta dice per ogni wave costo e tempo stimati, quante wave vanno insieme e il tempo di tutte; con --focus CODE le wave del codice; con --scopes docs/program/scopes anche quelle degli altri ambiti scelti, dai loro elenchi): un package per wave, i package che si usano a vicenda insieme, i package piccoli dello stesso dominio insieme, un package troppo grande diviso in wave di oggetti; prima le wave degli oggetti usati da altri;
3. mostra la proposta allo sviluppatore e chiedi, a scelta: crearla così · cambiarla (titoli, raggruppamenti, ordine, dimensione) · rifarla con un'altra dimensione (--max oggetti, --cap USD, --parallel wave insieme; i valori del programma restano quelli delle impostazioni). Le sue modifiche vanno in docs/program/waves.json. In un programma avviato senza persona (il contesto dell'esecuzione lo dice) non chiedi: la proposta si crea così dopo la prova a vuoto, e scrivi in docs/program/waves.md «creata senza persona dopo la prova a vuoto del <data>», con l'elenco della prova;
4. node <skill>/scripts/nova-config.mjs waves <ID del programma> --file docs/program/waves.json (prima con --dry-run): crea le wave una dopo l'altra, e ognuna prende dal registro gli oggetti dei suoi package. In una sessione del gestore delle esecuzioni, che non raggiunge il configuratore, il comando registra la richiesta e il gestore la manda al configuratore dopo la sessione. Nel configuratore le wave restano modificabili (perimetro) e si possono togliere finché non partono: gli oggetti tornano al programma.
5. con le wave create rigenera i diagrammi del programma, che ora hanno la vista delle wave: node <skill>/scripts/program-diagrams.mjs as-is, poi --check fino a problems: 0 (CC_ARCH_DIAGRAMS).
Le regole del piano, scritte in docs/program/waves.md:
- un ambito per wave, tra quelli scelti dal programma (docs/wolf/27): Codice ABAP (per package o per elemento di semplificazione), e per ogni altro ambito una wave per gruppo del suo elenco in docs/program/scopes/<ambito>.json, per applicazione i moduli, per sistema partner le interfacce. node <skill>/scripts/wave-plan.mjs --objects docs/program/register.json --scopes docs/program/scopes --output docs/program/waves.json --markdown docs/program/waves.md propone le wave di ogni ambito dal suo elenco, con l'ambito (focus) e le voci (items) di ognuna. Un ambito non scelto resta fuori dal piano, e il documento AS-IS lo dice («non nel perimetro di questo programma»);
- un cluster o un dominio per wave, con le sue unità logiche e l'effort a intervalli della stima;
- per ogni wave il volume, l'ordine e le dipendenze (where-used): prima gli oggetti usati da altri;
- un package sta in una sola wave aperta, e il configuratore lo rifiuta in due; le richieste aperte di altri sugli stessi oggetti le dice sap-transport-overview.
Una wave in più, fuori dal piano, la crei nel configuratore (Nuova wave, o node <skill>/scripts/nova-config.mjs wave <ID del programma> --title <titolo> --packages <package>, con --focus UI5 o PERFORMANCE per una wave di app o di prestazioni; con --objects "CLAS ZCL_X (ZSD_ORDINI), PROG ZREP_Y" una wave di singoli oggetti, quando un package è troppo grande per una wave o un cluster ne attraversa più d'uno): ha la sua cartella waves/<nome>/ e il suo ramo wave/<nome> nel repository del programma, e si installa dalla radice con nova-config.mjs install <ID della wave>.

**Output:** docs/program/waves.md

### CC_WAVES_RUN · Wave in parallelo

action, optional · category Architettura & solution design · skill none: the NOVA toolkit does it (node .claude/nova/install.mjs) · applies because: Tipologia: Programma di refactoring Clean Core

In un programma avviato senza persona le wave non le avvii tu: le mette in coda il configuratore, al massimo tante insieme per sistema SAP quante dice l'impostazione «Wave insieme per sistema SAP», le porta avanti dopo ogni esecuzione e dopo ogni decisione, e le chiude quando i loro passi sono chiusi. Gli oggetti che aspettavano una decisione di una persona (CC_MOD_DECISION, CC_MOD_CLEANUP, CC_SPDD_PLAN, CC_SPAU) li mette in una wave lui, quando il passo si chiude. Chiudi il passo appena le wave sono create, con l'evidenza «wave in coda del configuratore»; quello che aspetta una persona arriva in «Da decidere».
Con una persona, le wave create non aspettano l'una l'altra: ognuna lavora nel suo worktree git fuori dal repository del programma (<radice>-waves/<nome>, sul ramo wave/<nome>), con una sessione di Claude Code sua che segue il playbook della wave fino alla chiusura, o fino alla prima decisione di una persona (un'approvazione, una scelta, una conversione del database), che scrive in docs/handoff.md della wave.
1. node <skill>/scripts/nova-config.mjs run-waves <ID del programma> --project <radice del repository> --parallel <n>: dice per ogni wave se parte, gira, aspetta una persona, è in coda o è chiusa;
2. con --launch le fa partire, fino a n insieme (di solito 2-4: quante ne reggono il sistema SAP, le sessioni di Nova ARC-1 e chi approva), con --permission-mode o le regole di .claude/settings.json del progetto per i permessi;
3. quando una sessione si ferma su docs/handoff.md, porta la decisione a chi la deve prendere; poi la sessione riparte con claude --continue nella cartella della wave, o con run-waves --launch;
4. rilancia run-waves quando una sessione finisce: partono le wave in coda. I contatori del registro degli oggetti e i grafici del programma dicono quanto è fatto.
Con più sviluppatori, ognuno lancia run-waves dal suo PC con la sua licenza: avvia le sue wave e prende quelle libere; una wave presa da un altro resta sua (Prendi wave e Lascia wave nel configuratore, take e leave da riga di comando).
Senza Claude Code da riga di comando, le wave si fanno una dopo l'altra, dalla radice del repository.

**Output:** docs/program/waves.md (stato delle sessioni)

### CC_RETIRE_CONFIRM · Conferma della quarantena, oggetto per oggetto

approval, optional · category Architettura & solution design · skill none: a person's, prepare the evidence and ask them with choices · applies because: Tipologia: Programma di refactoring Clean Core

Nessun oggetto si ritira senza la conferma esplicita di una persona, oggetto per oggetto. Prepara per chi decide (il referente funzionale, con chi conosce il codice) docs/program/retirement.md con le evidenze di ogni candidato e cosa succede in quarantena; poi chiedi di decidere nel configuratore, tabella Registro degli oggetti del programma: Conferma quarantena, o Tieni con il motivo. Il configuratore registra chi ha confermato e quando; la data di fine quarantena (Giorni di quarantena del programma, 90 di default) parte quando Nova ha fatto davvero la quarantena in SAP (CC_RETIRE_QUARANTINE). Un oggetto senza dati d'uso certi (INDETERMINATE) non si conferma. Tu non confermi mai: né con un comando, né al posto di qualcuno.

**Check:** ogni candidato al ritiro confermato in quarantena o tenuto, da una persona, nel configuratore

### CC_ATC_CLEAN_CORE_SETUP · Variante ATC Clean Core del programma

action, optional · category Clean Core & estendibilità · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

I livelli Clean Core (A, B, C, D) del registro, del delta delle wave e dei KPI vengono dai controlli ATC della categoria Clean Core: senza la loro variante sul sistema che esegue l'ATC, nessun livello è misurato. La prepara l'amministratore del sistema (in Private Edition quello del cliente, non SAP ECS): tu la verifichi in lettura con Nova ARC-1 (SAPDiagnose atc_variants) e raccogli le evidenze.
- l'ATC centrale: SAP raccomanda l'ATC su SAP BTP; in alternativa un SAP S/4HANA 2023 o 2025 come sistema di controllo, collegato via RFC ai sistemi di sviluppo e di qualità;
- la variante, registrata per il sistema nell'app «Sistemi SAP» (senza, l'ATC Clean Core di Nova non parte): di solito una copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT (SAP Help; il nome ABAP_CLEAN_CORE_DEVELOPMENT di un post della SAP Community è solo un esempio, non confermato dalla documentazione SAP) con i controlli Allowed SAP enhancement technologies, Usage of APIs, Search for customer modifications (con il parametro Only Business Modifications, nota SAP 3679781) e Critical statements (parametrizzato come SAP indica), più il Code Vulnerability Analyzer se è in licenza;
- le note: 3565942 su SAP S/4HANA 2023 (i controlli Clean Core) e, su 2023 e 2025 dopo ogni support package, il Note Analyzer con il file della nota 3627152, tutto verde;
- il Cloudification Repository (objectClassifications_SAP.json del repository SAP abap-atc-cr-cv-s4hc): letto da GitHub, o caricato con il report SYCM_API_CLASSIFICATION_MANAGR dove il sistema non va su internet, e ricaricato a ogni nuova versione;
- il changelog degli oggetti SAP, che rende verificabile il livello C: scaricato con la nota 3693326, abilitato con la nota 3758771, caricato con SYCM_API_CLASSIFICATION_MANAGR (tipo Changelog) nel sistema dove gira l'ATC; sull'ATC su SAP BTP non c'è ancora: lì si carica nel sistema SAP S/4HANA locale. Senza changelog un oggetto al livello C è «C non verificato»;
- i quick fix del controllo Usage of APIs (note 3752345 e 3762392): sostituiscono una SELECT su una tabella SAP con la vista CDS che le succede, dove esiste;
- il blocking mode dell'ATC nel sistema di sviluppo, per i finding di priorità 1 e 2 al rilascio di task e richieste, se il cliente lo vuole.
Scrivi in docs/program/atc-clean-core-setup.md: sistema di controllo, nome della variante, note con lo stato del Note Analyzer, data del Cloudification Repository e del changelog caricati, chi e quando.

**Fallback:** sap-clean-core-atc, when the skill cannot run

**Check:** variante Clean Core sul sistema di controllo; Note Analyzer della 3627152 verde; Cloudification Repository e changelog caricati, o il changelog dichiarato mancante; evidenze in docs/program

**Output:** docs/program/atc-clean-core-setup.md

**SAP documentation:** https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130

### CC_ATC_GOVERNANCE · Esenzioni e baseline ATC del programma

action, optional · category Clean Core & estendibilità · skill `sap-clean-core-atc` · applies because: Tipologia: Programma di refactoring Clean Core

Prima delle wave fissa con il responsabile della qualità del cliente, in docs/program/atc-governance.md:
- la variante ATC del programma e chi la può cambiare: la variante Clean Core (CC_ATC_CLEAN_CORE_SETUP);
- dopo il go-live la variante S4HANA_READINESS entra nei controlli ATC regolari del sistema di sviluppo (Custom Code Migration Guide 2025, 4);
- dopo il go-live entra nei controlli ATC regolari anche la variante Clean Core;
- chi approva le esenzioni (il quality manager nell'ATC, o l'app Approve ATC Exemptions dove c'è) e i motivi ammessi: falso positivo, oggetto in ritiro, correzione rimandata a una wave nominata, standard SAP che lo copre; un'esenzione la chiede lo sviluppatore in ADT con il motivo, mai l'agente da solo, e la approva una persona;
- la baseline ATC del debito legacy: i finding di Clean Core del perimetro di partenza vanno nella baseline, così i nuovi sviluppi e le wave vedono solo i finding nuovi o cambiati; la baseline non sostituisce l'esenzione di un finding da correggere;
- come gli oggetti esenti vanno nel registro: stato EXEMPT con il motivo (node <skill>/scripts/nova-config.mjs objects ... --status EXEMPT), e il delta ATC della wave li conta come chiusi solo con l'esenzione approvata.

**Fallback:** mcp-nova-arc-1, when the skill cannot run

**Check:** variante, approvatori delle esenzioni e motivi ammessi scritti e confermati dal responsabile della qualità

**Output:** docs/program/atc-governance.md

**SAP documentation:** https://help.sap.com/docs/ABAP_PLATFORM_NEW/ba879a6e2ea04d9bb94c7ccd7cdac446/59513bfbf0084cb88386bd8f07d03efb.html

### CR_GOVERN · Registro Clean Core del sistema

action, optional · category Clean Core & estendibilità · skill `sap-erp-clean-core-refactor` · applies because: Tipologia: Programma di refactoring Clean Core

Esegui sap-erp-clean-core-refactor in modalità govern (WORKFLOW, 7): il registro Clean Core del sistema, con il livello di ogni unità e le eccezioni approvate, in docs/program/governance.md. Si aggiorna a ogni wave chiusa.
Chiudi il passo con i KPI di governance della skill (chain.json, governance.mandatoryBaseline): done CR_GOVERN --volume KPI_CLEAN_CORE_SHARE=<percentuale> --volume KPI_TECHNICAL_DEBT=<punteggio> --volume KPI_UNUSED_SHARE=<percentuale> --volume KPI_BUSINESS_MODIFICATIONS=<n>, e le unità per livello di oggi (--volume CC_LEVEL_A=<n> --volume CC_LEVEL_B=<n> --volume CC_LEVEL_C=<n> --volume CC_LEVEL_D=<n> --volume CC_LEVEL_UNKNOWN=<n>). A ogni wave chiusa registra i valori nuovi senza riaprire il passo: node .claude/nova/install.mjs amend CR_GOVERN --evidence "<registro aggiornato>" --volume ... con le stesse misure. Il configuratore ne tiene la storia e ne disegna l'andamento.
Il Technical Debt Score si calcola come SAP lo calcola: 10 punti per errore, 5 per warning, 1 per messaggio di informazione dei controlli Clean Core, sugli oggetti di livello B, C e D; un oggetto di livello C senza il changelog degli oggetti SAP (CC_ATC_CLEAN_CORE_SETUP) è «C non verificato» nel registro.
I valori del registro sono quelli del configuratore. Con lo stesso ZIP, con o senza SAP Cloud ALM, genera la dashboard di clean-core-extensibility-atc-assessment (python3) in docs/program/atc-assessment/<data>.html, un documento per il cliente: conta solo gli oggetti con finding, solo i tre controlli Clean Core, senza i finding DPRCTD_SUC e con i finding di un modulo funzione sul modulo. Scrivi i suoi valori accanto a quelli del registro, con la data dell'export; una differenza che queste regole, il perimetro e la data non spiegano è un rilievo da verificare.

**Challengers:** atc-cloudification, abap-cloud-migration, clean-core-extensibility (challenge optional)

**Output:** docs/program/governance.md

**SAP documentation:** https://github.com/Raistlin82/arc-1-fork/blob/main/skills/sap-erp-clean-core-refactor/WORKFLOW.md

### CC_RETIRE_QUARANTINE · Quarantena degli oggetti confermati

action, optional · category Clean Core & estendibilità · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

Per gli oggetti in quarantena (registro: In quarantena), con una richiesta di trasporto della quarantena (SAPTransport create): spostali con Nova ARC-1 nel package di ritiro del programma (per esempio Z<namespace>_RETIRE; SAPManage change_package, se Nova ARC-1 scrive nei due package), blocca le loro transazioni (SM01_DEV, in SAP GUI: lo fa una persona) e togli i loro job; lascia attivo il monitoraggio dell'uso.
Controlla tu il monitoraggio dell'uso con SCMON e SUSG, con sap-unused-code.
Scrivi in docs/program/retirement.md cosa hai fatto per ogni oggetto e come si torna indietro. Poi riporta la quarantena fatta, oggetto per oggetto, con il pacchetto da cui veniva e cosa è stato bloccato o fermato: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, quarantineDone: true, previousPackage, locks: ["SM01 <transazione>", "job <nome>"]>. La data di fine quarantena parte da lì.
Un oggetto che una persona ha tenuto dopo la quarantena (registro: «Tieni» chiesto) torna nel pacchetto da cui veniva (SAPManage change_package) e lo riporti con packageRestored: true; una persona sblocca SM01 e rimette i job con l'elenco, poi conferma «Blocchi rimessi»: solo allora l'oggetto esce dal ritiro.

**Output:** docs/program/retirement.md

### CC_RETIRE_USAGE · Controllo dell'uso in quarantena

action, optional · category Clean Core & estendibilità · skill `mcp-nova-arc-1` · applies because: Tipologia: Programma di refactoring Clean Core

Ogni settimana durante la quarantena, e comunque prima della seconda conferma, rileggi l'uso degli oggetti in quarantena (registro: In quarantena) dall'inizio della quarantena.
Leggilo tu con SCMON e SUSG, con Nova ARC-1.
Riportalo oggetto per oggetto: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, quarantineUsed: true o false>. Un oggetto usato non si cancella: torna a una persona, che lo tiene o allunga la quarantena. Il configuratore ricorda il controllo in «Da decidere» quando l'ultimo ha più di una settimana, e rifiuta la seconda conferma senza un controllo dell'ultima settimana.

**Output:** docs/program/retirement.md

### CC_RETIRE_DELETE · Cancellazione degli oggetti ritirati

action, optional · category Build, deploy, CI/CD & operations · skill `sap-transport-review` · applies because: Tipologia: Programma di refactoring Clean Core

Solo dopo la fine della quarantena e solo per gli oggetti non usati nel frattempo:
rileggi SCMON e SUSG del periodo con sap-unused-code.
Poi chiedi a chi decide la seconda conferma, oggetto per oggetto, nel configuratore (Conferma cancellazione, o Tieni). Il configuratore la rifiuta prima della data di fine quarantena, senza un controllo dell'uso dell'ultima settimana (CC_RETIRE_USAGE) e per un oggetto usato in quarantena. La seconda conferma rimette in coda questo passo. Poi, per gli oggetti con la cancellazione approvata, la richiesta di trasporto di cancellazione (con Nova ARC-1: SAPWrite delete di ogni oggetto su quella richiesta), rivista con sap-transport-review e rilasciata da una persona, e nel registro la richiesta di ogni oggetto: node <skill>/scripts/nova-config.mjs objects <ID del programma> --file <json con type, name, transport>. «Ritirato» non lo riporti tu: lo segna Nova quando legge in SAP la richiesta rilasciata (CC_RETIRE_RELEASED), o una persona nel registro (Cancellazione rilasciata) se Nova non la legge. Un oggetto con la quarantena ancora in corso aspetta: il programma non si chiude finché ogni oggetto in ritiro non è ritirato o tenuto.

**Fallback:** mcp-nova-arc-1, when the skill cannot run

### CC_RETIRE_RELEASED · Cancellazione rilasciata, letta da Nova in SAP

gate, optional · category Build, deploy, CI/CD & operations · skill none: the NOVA toolkit does it (node .claude/nova/install.mjs) · applies because: Tipologia: Programma di refactoring Clean Core

Nova legge in SAP, con Nova ARC-1 e senza modello (SAPTransport get), la change request di cancellazione di ogni oggetto con la cancellazione approvata, e segna ritirato nel registro l'oggetto della richiesta rilasciata. Quando il programma lo esegue il runtime WOLF, il passo lo fa Nova da sola. Una richiesta ancora aperta aspetta il rilascio di una persona; una richiesta che Nova non riesce a leggere la conferma una persona nel registro, oggetto per oggetto, con l'azione Cancellazione rilasciata e la nota di dove l'ha vista rilasciata (STMS o SE09). La parola di una sessione non basta.

**Check:** ogni oggetto con la cancellazione approvata ritirato con la richiesta letta rilasciata da Nova, o confermata da una persona, o in attesa del rilascio

**Output:** il registro del programma

### IMPORT_QA_PROD · Import in qualità e produzione

gate, optional · category Audit & release readiness · skill none: done by hand, no skill covers this function yet · applies because: Target di deployment: SAP S/4HANA (on-premise)

Segui l'import nei sistemi successivi (STMS: Import Queue; oppure la feature in SAP Cloud ALM) e verifica il return code di ogni richiesta. Un return code 8 o superiore si analizza prima di proseguire. Importa in produzione solo dopo il collaudo in qualità, con l'esito registrato.
Dopo ogni import: il service group è pubblicato (/IWFND/V4_ADMIN) e $metadata risponde; per un'app, l'indice SAPUI5 è ricalcolato (/UI5/APP_INDEX_CALCULATE per la BSP, o il job periodico) e con /UI2/FLIA tile e target mapping arrivano agli utenti del ruolo. In Private Edition lo fa l'amministratore del cliente, non SAP ECS.

**Check:** import con return code 0 o 4 in qualità e produzione; servizio pubblicato e indice SAPUI5 aggiornato dopo ogni import

**SAP documentation:** https://help.sap.com/docs/ABAP_PLATFORM_NEW/4a368c163b08418890a406d413933ba7/44b4a3c57acc11d1899e0000e829fbbd.html

### CC_FINAL_REPORT · Documento finale del programma

action, optional · category Audit & release readiness · skill none: the NOVA toolkit does it (node .claude/nova/install.mjs) · applies because: Tipologia: Programma di refactoring Clean Core

Con tutte le wave chiuse e prima della chiusura del programma (CC_PROGRAM_CLOSE, che lo controlla) il cliente riceve il documento finale, docs/program/final-report.md: che cosa è cambiato, con i KPI prima e dopo e i diagrammi TO-BE accanto agli AS-IS. Lo fa l'agente di documentazione e diagrammi (nel runtime WOLF A-14, guidato dall'architetto tecnico A-02): scrive solo documenti e diagrammi.
1. Il registro di oggi: node <skill>/scripts/nova-config.mjs objects <ID del programma> --export docs/program/register-final.json, con il livello di partenza e di oggi di ogni oggetto, i finding rimasti e gli oggetti ritirati. docs/program/register.json resta la fotografia dell'inizio: non si riscrive.
2. I valori di arrivo, prima del documento: il «dopo» di un KPI è l'ultimo valore del programma, e c'è solo se la misura è stata presa di nuovo. Contali dal registro di oggi e registrali senza riaprire il passo che li ha misurati alla partenza, poi esporta le misure:
- node .claude/nova/install.mjs amend CR_GOVERN --evidence "<registro Clean Core a fine programma>" --volume FINDINGS_OPEN=<n> --volume CC_LEVEL_A=<n> --volume CC_LEVEL_B=<n> --volume CC_LEVEL_C=<n> --volume CC_LEVEL_D=<n> --volume CC_LEVEL_UNKNOWN=<n> --volume KPI_CLEAN_CORE_SHARE=<percentuale> --volume KPI_TECHNICAL_DEBT=<punteggio> --volume KPI_UNUSED_SHARE=<percentuale> --volume KPI_BUSINESS_MODIFICATIONS=<n>;
- node <skill>/scripts/nova-config.mjs volumes <ID del programma> --export docs/program/volumes.json: ogni misura del programma e delle wave, con il passo che l'ha presa. I rapporti delle wave (docs/report.md e docs/lessons.md di ogni wave) e i documenti dei pattern di correzione (docs/patterns/ di ogni wave) sono già nel repository.
3. node <skill>/scripts/program-diagrams.mjs to-be --now docs/program/register-final.json: le stesse viste dell'AS-IS (landscape, custom-code-map, waves, clean-core) con lo stato di arrivo e la partenza accanto, in docs/program/diagrams/to-be-*.drawio con i PNG; poi lo stesso comando con --check, fino a problems: 0. I diagrammi AS-IS restano quelli consegnati con l'analisi (CC_ARCH_DIAGRAMS): non si rigenerano.
4. node <skill>/scripts/program-docs.mjs final (con --lang en il documento in inglese): scrive o aggiorna docs/program/final-report.md. Le sezioni, in quest'ordine: sintesi; che cosa è stato fatto, wave per wave; KPI prima e dopo (finding aperti, livelli Clean Core A-D, codice ritirato, modifiche al codice SAP); pattern di correzione applicati; deviazioni approvate e ciò che resta; governance dopo il programma; diagrammi TO-BE accanto agli AS-IS; lezioni. I KPI e la tabella per wave vengono dai dati: non si scrivono e non si correggono a mano.
   - i KPI dicono anche la quota A+B e il debito tecnico (CR_GOVERN);
5. Scrivi tu le parti che lo script lascia tra i suoi marcatori (commenti HTML author:<nome>:start e author:<nome>:end), e solo quelle: summary (la sintesi), deviations (le deviazioni approvate e ciò che resta, con il motivo), lessons (le lezioni, dalle docs/lessons.md delle wave). Un KPI senza il «prima» o senza il «dopo» dice quale misura manca e quale passo la registra: non si stima. La governance dopo il programma lo script la prende da docs/program/atc-governance.md (CC_ATC_GOVERNANCE)
   - e anche da docs/program/governance.md (CR_GOVERN).
6. node <skill>/scripts/program-docs.mjs final --check, fino a problems: 0: tutte le sezioni dell'indice, nessuna sezione e nessuna parte tra i marcatori vuota, documento aggiornato rispetto ai dati.
7. node <skill>/scripts/program-docs.mjs deliver docs/program/final-report.md --version 1.0: Word e PDF per il cliente in docs/deliverables/, con il marchio del team; poi lo stesso comando con --check.
Chiudi il passo con l'evidenza dei due controlli (problems: 0 per il documento e per i diagrammi): done CC_FINAL_REPORT --evidence "<esito dei due controlli>".

**Check:** valori di arrivo registrati nei volumi; docs/program/final-report.md con tutte le sezioni dell'indice, nessuna vuota, aggiornato rispetto ai dati (program-docs.mjs final --check con problems: 0); diagrammi TO-BE generati (program-diagrams.mjs to-be --check con problems: 0); Word e PDF in docs/deliverables

**Output:** docs/program/final-report.md, docs/program/register-final.json, docs/program/diagrams/to-be-*.drawio, docs/deliverables/final-report.docx, docs/deliverables/final-report.pdf

### CC_PROGRAM_CLOSE · Chiusura del programma

gate, optional · category Audit & release readiness · skill `sap-clean-core-atc` · applies because: Tipologia: Programma di refactoring Clean Core

Il programma si chiude quando tutte le sue wave sono chiuse (il configuratore lo controlla):
- livello obiettivo raggiunto per ogni unità, o deviazioni approvate; registro Clean Core aggiornato;
- il documento finale del programma (CC_FINAL_REPORT, segnato fatto: il configuratore rifiuta la chiusura finché non lo è): docs/program/final-report.md c'è e passa il suo controllo (node <skill>/scripts/program-docs.mjs final --check, problems: 0), con i diagrammi TO-BE (node <skill>/scripts/program-diagrams.mjs to-be --now docs/program/register-final.json --check, problems: 0) e Word e PDF in docs/deliverables/; se manca o non passa, il programma non si chiude: torna a quel passo;
- la governance che resta dopo il programma: S4HANA_READINESS nei controlli ATC regolari, il Runtime Check Monitor pianificato, le esenzioni con il loro approvatore (CC_ATC_GOVERNANCE);
- nella governance anche la variante Clean Core nei controlli ATC regolari e il blocking mode per le priorità 1 e 2;
- volumi finali del programma nel configuratore; nel registro degli oggetti nessun oggetto ancora da fare (node <skill>/scripts/nova-config.mjs objects <ID del programma>), o ognuno con la sua deviazione approvata;
- ogni voce degli elenchi degli ambiti (docs/program/scopes/<ambito>.json) in una wave chiusa o con la sua deviazione dichiarata (decision diversa da ADAPT, con reason): node <skill>/scripts/nova-config.mjs scopes <ID del programma> le conta, e il configuratore rifiuta la chiusura finché una voce resta aperta; ogni ambito scelto ha il suo elenco, mandato anche vuoto per dire che non c'è niente da adattare (il configuratore lo controlla);
- ogni passo del piano chiuso, fatto o saltato con il motivo (install.mjs done o skip): il configuratore rifiuta la chiusura finché un passo resta aperto e li elenca;

**Check:** wave chiuse; registro degli oggetti senza oggetti ancora da fare, o con deviazioni approvate; ogni voce degli elenchi degli ambiti in una wave chiusa o con la sua deviazione; documento finale del programma presente e verificato (program-docs.mjs final --check)
livello obiettivo raggiunto o deviazioni approvate, registro aggiornato

**SAP documentation:** https://help.sap.com/doc/9dcbc5e47ba54a5cbb509afaa49dd5a1/2025.000/en-US/CustomCodeMigration_EndtoEnd.pdf
