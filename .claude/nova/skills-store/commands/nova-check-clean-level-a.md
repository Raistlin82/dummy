---
description: Clean Core dello sviluppo senza liste scritte a mano — scopre API e oggetti SAP usati a runtime, ne verifica rilascio e disponibilità per edizione e release (sap-docs, Business Accelerator Hub, Nova ARC-1), classifica gli artefatti custom con l'ATC, controlla destination e autenticazione, misura la deriva del catalogo e dà livello A–D e Clean Core Share contro l'obiettivo.
argument-hint: "[all|discovery-only|matrix-only|drift-only|<servizio-o-oggetto>] [report|fix]"
---

Misura se lo sviluppo usa solo API e oggetti SAP rilasciati per il suo target, se sono proprio quelli chiamati a runtime e a quale livello Clean Core (A–D) arriva rispetto all'obiettivo. È il comando del passo `SIDE_BY_SIDE_CLEAN_CORE` del playbook NOVA (categoria C12), dà l'evidenza a `TARGET_LEVEL` e `NO_WORSENING`, e va rilanciato ogni volta che lo sviluppo aggiunge un servizio remoto o un oggetto SAP.

Comando generico del toolkit NOVA, derivato da `nova-check-clean-level-a` di un prodotto CAP + Fiori elements: i valori del progetto non sono scritti qui, si leggono o si misurano a ogni esecuzione.

## Argomento: $ARGUMENTS

```text
[scope] [mode]
```

**Scope**:
- vuoto / `all` → scoperta, verifica sulle fonti SAP, artefatti custom, destination, deriva, livello e KPI;
- `discovery-only` → solo l'inventario di ciò che lo sviluppo usa, senza interrogare le fonti SAP;
- `matrix-only` → solo la verifica sulle fonti SAP, sull'inventario dell'ultimo rapporto del comando in `AUDIT_DIR`; se il rapporto è di un altro commit, dichiaralo o rifai la scoperta;
- `drift-only` → solo il confronto fra catalogo dichiarato e uso reale, senza fonti SAP;
- `<nome>` → un solo servizio remoto, destination o oggetto SAP: il nome, o la sua parte finale.

**Mode**:
- vuoto / `report` → misura e rapporto, nessuna modifica (default);
- `fix` → in più allinea il catalogo dove le fonti SAP lo smentiscono, nei limiti di *Correzioni*.

Un passo del playbook si chiude solo con `all report`: uno scope parziale non chiude un gate.

Esempi: `/nova-check-clean-level-a` · `/nova-check-clean-level-a all fix` · `/nova-check-clean-level-a API_PURCHASEORDER_PROCESS_SRV` · `/nova-check-clean-level-a discovery-only`

## Contesto — Fase 0, sempre

Prima di giudicare, leggi e misura. Non chiedere all'utente ciò che il repository o lo sviluppo NOVA già dicono, e non usare una lista scritta a mano dove si può derivare. Quello che resta da chiedere lo chiedi con lo strumento AskUserQuestion, a scelta: da 2 a 4 opzioni con i valori misurati o ammessi, la consigliata per prima con «(consigliato)», fino a 4 domande per chiamata; senza lo strumento, un elenco numerato. Mai segreti.

1. **Lo sviluppo NOVA**, se il repository ha `.claude/nova/skills.manifest.json`:
   - `development`: tipologia, target e release, modalità (nuovo o modifica; per una modifica, `change` con lo sviluppo esistente, il sistema sorgente, il percorso e il livello Clean Core obiettivo) `profile`, le risposte del profilo in parole, e `answers`, le stesse in codici (per esempio `SAP_STORE` e `PROCESS`, `YES` o `NO`): su quelle si decide che cosa si applica;
   - la richiesta, in `.claude/nova/REQUEST.md`: cosa deve fare l'applicazione, per chi, con quali regole. È il **dominio**: distingue un difetto di dominio da uno di stile;
   - le skill del piano: le voci di `items`, con le loro `categories`. Per ogni area usa quelle installate (sezione *Skill e MCP*);
   - il passo del playbook per cui il comando gira: `node .claude/nova/install.mjs status`.

   Senza manifest il comando vale lo stesso: dichiaralo nel rapporto e ricava tutto dal repository.
2. **Il profilo d'audit**, `docs/audit/AUDIT_PROFILE.md`: le decisioni che il codice non dice. Questo comando usa `PROJECT_NAME`, `REPORT_LANG`, `AUDIT_DIR`, `PENDING_REGISTER`, `REMOTE_API_CATALOG`, `CLEAN_CORE_EDITIONS` e, in `fix`, `BRANCH_CONVENTION` e `COMMIT_TRAILER`. Se il file manca, esegui prima `/nova-audit-profile`; se manca solo una chiave, chiedila e aggiungila. Un valore del profilo che il repository smentisce è un finding, non un dato.
3. **Il repository**, misurato adesso:
   ```bash
   git rev-parse --show-toplevel && git branch --show-current && git log -1 --oneline
   git status --short                      # file già modificati da altri: non si toccano
   node -e "console.log(JSON.stringify(require('./package.json').scripts ?? {}, null, 1))" 2>/dev/null
   ```
   Poi ciò che serve a questo comando:
   ```bash
   ls package.json .cdsrc.json mta.yaml xs-app.json xs-security.json .abapgit.xml 2>/dev/null; ls -d srv/external src chart k8s 2>/dev/null
   git ls-files 'srv/external/*'                           # contratti dei servizi importati: EDMX, CSN, CDS
   git ls-files | grep -E '(^|/)webapp/manifest\.json$' | sed -E 's#/webapp/manifest\.json$##' | sort -u
   git ls-files | grep -E '(^|/)webapp/manifest\.json$' | xargs grep -h '"uri"' 2>/dev/null | grep '/sap/opu/' | sort -u
   ```
4. **Dentro `/nova-audit-all`** (modalità incorporata) leggi `BASELINE` e `STRUMENTI` e non rimisurare: commit, stack, servizi e ATC per priorità vengono da lì. Restituisci i finding nelle cinque parti del Metodo, con la gravità, senza scrivere rapporto né registro.
5. **Lo stack**, da `development.type`, `target`, righe di `profile` e file: `cap` (estensione side-by-side che chiama il sistema SAP), `abap` (oggetti sul sistema), `fiori` (app su un servizio esistente), o più d'uno. Scrivi quali blocchi della *Procedura* si applicano.
6. **Le edizioni** (`CLEAN_CORE_EDITIONS`), per default dal target NOVA:

   | Target | Edizione da verificare | `system_type` di `sap-docs` |
   |---|---|---|
   | `S4_PUBLIC` | Public Edition | `public_cloud` |
   | `S4_PCE` | Private Edition, con la release | `private_cloud` |
   | `S4_ONPREM` | on-premise, con la release | `on_premise` |
   | `BTP_ABAP` | SAP BTP ABAP environment | `btp` |
   | `ECC` | nessun repository dello stato di rilascio: solo la readiness con l'ATC remoto (Fase 5) | — |
   | `BTP_CF`, `BTP_KYMA` | quella del sistema S/4HANA che l'estensione chiama | secondo il sistema |

   Per un'estensione side-by-side l'edizione viene, in una modifica, dal sistema sorgente (`change.source`, `change.sourceRelease`); per un prodotto venduto a clienti su più edizioni, da tutte quelle che dichiara di supportare; altrimenti chiedi la chiave, una volta. Verifica anche le edizioni che il catalogo dichiara oltre la chiave: una disponibilità dichiarata e mai verificata è ciò che il comando esiste per trovare.
7. **Il livello obiettivo**:
   - nuovo sviluppo: A. Dove il target non ha ABAP Cloud on-stack (S/4HANA fino alla 2021, ECC) il livello A on-stack non si raggiunge: l'obiettivo è B, dichiarato e approvato come chiede il passo `CLEAN_CORE_ATC`;
   - modifica: `change.cleanCoreTarget`. `KEEP` vuol dire «non peggiore della baseline»: la baseline è quella del passo `AS_IS_BASELINE` (la sua evidenza in `.claude/nova/progress.json` e i file che cita), con la sua variante ATC; senza baseline il verdetto `KEEP` è `NON VERIFICATO`. `A` o `B` è il livello che ogni unità modificata deve raggiungere (`TARGET_LEVEL`).

## Metodo

Le quattro trappole di verifica, dal metodo degli audit che misurano (`.claude/audit-template/METHOD.md`, se il piano l'ha installato):

1. **Il gate verde non è una prova.** Un linter può essere verde su tutti i progetti con finding gravi sotto: vede i simboli del framework e non i pattern del namespace applicativo. Prima di citare un gate come evidenza, chiedi *cosa* misura, non *se* passa.
2. **Il validatore che passa non valida ciò che credi.** Un validatore di schema dice che il file è conforme allo schema, non che i suoi valori abbiano senso nel framework che li consuma: su un prodotto reale, nove manifest validi contenevano un'impostazione che Fiori elements non conosce.
3. **Il layer dichiarativo non è il layer attivo.** Un'annotazione di autorizzazione che il runtime non applica su un certo percorso è documentazione, non un controllo. Per ogni controllo che dichiari conforme, di' quale funzione lo applica e con quale query.
4. **Un test che non diventa rosso quando il guard sparisce non prova nulla.** Si valida neutralizzando il guard e guardando quali test diventano rossi.

E le regole che ne seguono:

- **Derivare, invertire, cablare.** Un insieme si calcola dalla fonte (le app da `git ls-files`, i ruoli dal descrittore e dal codice). Se non si può, un'allowlist diventa denylist; altrimenti un gate confronta la lista con la sua fonte, nei due versi.
- **Prova di sensibilità.** Un gate che proponi o cabli deve diventare rosso sul caso col difetto, con il testo atteso, e restare verde su quello sano.
- **Verificare prima di correggere.** Nessun fix senza aver letto il codice reale: su un audit misurato, un finding critico su tre era falso. Quando rimisuri, i finding cambiano nei due versi.
- **Lo strumento assente si dichiara.** `TOOL UNAVAILABLE`, con l'impatto sulla completezza. Un controllo che non puoi verificare è `NON VERIFICATO`, un terzo esito accanto a `PASSA` e `FALLISCE`: il silenzio si legge come «verificato e a posto».
- **Il rapporto è immutabile, il registro no.** Il rapporto datato non si riscrive; cambia lo stato dei finding nel registro dei pendenti.

## Skill e MCP

Regola: **prima consulta, poi giudica.** Usa le skill installate dal piano (voci `items` del manifest); una skill della tabella che il piano non ha non è un errore: di' quale hai usato al suo posto, oppure `TOOL UNAVAILABLE`.

| Se guardi… | Skill del catalogo (categoria) |
|---|---|
| livelli A–D, varianti ATC, unità logiche e wrapper | `sap-clean-core-atc` (C12) |
| definizione dei livelli, Clean Core Share, quando un wrapper è accettabile, principi fuori perimetro | `sap-clean-core-expert` (C12), comando `/clean-core-ask` |
| modifica di uno sviluppo esistente: registro, KPI, eccezioni e wrapper con scadenza | `sap-erp-clean-core-refactor` (C12) |
| destination, autenticazione, Cloud Connector, propagazione dell'utente | `sap-btp-connectivity` (C09), `sap-btp-cloud-identity-services` (C13) |
| policy delle API consumate | `sap-api-policy` (C09) |
| contratto delle CDS custom consumate, codice ABAP da capire | `sap-abap-cds`, `explain-abap-code` (C08) |
| servizio remoto da aggiungere, solo in correzione e dopo la voce di catalogo | `cap-add-remote-service`, `sap-cap-capire` (C07) |

Server MCP, per nome del server e dello strumento:
- `sap-docs`: `sap_get_object_details` (stato, livello, componente e successore di un oggetto per `system_type`, con `target_clean_core_level`), `sap_search_objects` (l'oggetto che rappresenta un tema), `abap_feature_matrix` (disponibilità per release), `search` e `fetch` (documentazione e note);
- `nova-arc-1` sul sistema del target e `nova-arc-1-source` sul sistema sorgente di una modifica, in sola lettura: `SAPRead` (`type="DEVC"`, `type="API_STATE"`), `SAPSearch`, `SAPContext` (`action="deps"`), `SAPNavigate` (`action="references"`), `SAPDiagnose` (`atc_variants`, `atc`; `atc_ci` solo su SAP BTP ABAP environment);
- `cap-js`: `search_model` sul modello compilato;
- il Business Accelerator Hub (`api.sap.com`), via web: nessun server del piano lo espone (la query è in Fase 3).

**Dati e giudizio non si scambiano.** Stato e disponibilità vengono solo dalle fonti autorevoli: `sap-docs`, che legge il repository SAP dello stato di rilascio (il Cloudification Repository, `SAP/abap-atc-cr-cv-s4hc`), il Hub, Nova ARC-1 sul sistema. Le skill danno il quadro di giudizio: nessuna skill può dichiarare rilasciata un'API.

Trappola misurata su un prodotto reale, due volte: una skill dichiarata assente c'era. La prima volta la misura era `ls .claude/skills`, che vede solo le skill del progetto; la seconda il nome portava il prefisso di un plugin che non risolveva, e per un ciclo di audit intero una fase è stata saltata per un nome sbagliato, non per uno strumento mancante. L'assenza è una misura: `node .claude/nova/install.mjs inventory` (progetto, skill personali, plugin, account, organizzazione) o il fallimento vero dell'invocazione. Se uno strumento fallisce, prova l'istanza alternativa esposta nella sessione prima di dichiararlo.

## Procedura

**Perimetro.** Dei cinque principi Clean Core il comando misura **Integration**, per intero, ed **Extensibility** per gli oggetti dello sviluppo e gli artefatti custom che consuma. Business Processes, Data e Operations non li giudica: se il rapporto ne parla, cita `sap-clean-core-expert` e scrivi «non misurato da questo comando». Due assi, stesse lettere: l'estendibilità (nota SAP 3578329: quali API e tecnologie di estensione usa il codice) e l'integrazione (nota SAP 3690029: RFC, IDoc, OData SEGW, file). Non fonderli in un solo punteggio. Un'estensione side-by-side è di livello A come tecnologia: il suo livello lo decidono i touchpoint che chiama.

### Fase 1 — Scoperta: cosa usa davvero lo sviluppo

Parti dal codice, non dal catalogo; il confronto nei due versi è in Fase 7. Per ogni fonte scrivi quante voci ha dato, o perché non l'hai letta.

**cap**:
1. I servizi remoti della configurazione effettiva, per profilo (`cds` di `node_modules/.bin/` se c'è); aggiungi i profili che il deploy attiva:
   ```bash
   for p in production development; do
     cds env requires --profile "$p" --json 2>/dev/null | node -e '
       const r = JSON.parse(require("fs").readFileSync(0, "utf8"));
       for (const [n, s] of Object.entries(r)) {
         if (!s || !/odata|rest|hcql|rfc/.test(String(s.kind))) continue;
         const c = s.credentials ?? {};
         console.log(process.argv[1], n, s.kind, "dest=" + (c.destination ?? "-"), "url=" + (c.url ? "sì" : "no"), "impl=" + (s.impl ?? "-"));
       }' "$p"
   done
   ```
   CAP Java: `cds.remote.services` in `application.yaml`, per profilo Spring.
2. I contratti importati (`srv/external/`): ogni EDMX, CSN o CDS è un servizio del sistema SAP, col nome del file dopo `cds import` o del namespace dello schema.
3. Le chiamate nel codice, e i nomi passati a `cds.connect.to` in qualunque forma, minuscole e trattini compresi:
   ```bash
   S=$(git ls-files | grep -E '\.(js|ts|mjs|cjs|java)$' | grep -vE '(^|/)(webapp|test|tests|__tests__|gen|node_modules)/')
   echo "$S" | xargs grep -nHE "cds\.connect\.to\(|executeHttpRequest|useOrFetchDestination|getDestination\(|DestinationAccessor|RemoteService|destinationName|axios|[^.[:alnum:]_]fetch\(" 2>/dev/null
   echo "$S" | xargs grep -ohE "cds\.connect\.to\([[:space:]]*['\"\`][^'\"\`]+" 2>/dev/null | sed -E "s/.*['\"\`]//" | sort -u
   echo "$S" | xargs grep -nHE "cds\.connect\.to\([[:space:]]*[^'\"\` )]" 2>/dev/null   # nomi non letterali
   ```
   Un nome non letterale è una risoluzione dinamica: segui da dove viene (configurazione, tabella o seed dei connettori) e tratta quella fonte come fonte di scoperta. Una chiamata HTTP con URL o credenziali nel codice aggira le destination: finding.
4. Le destination: `mta.yaml` (servizio destination e `init_data`), `xs-app.json` (`routes[].destination`), values di Helm e `k8s/`, file locali (`.cdsrc-private.json`, `default-env.json`) solo per la struttura.
5. Eventi e RFC: gli eventi di business ricevuti dal sistema SAP (messaging, Event Mesh, Event Hub) e le funzioni RFC importate con `@sap/cds-rfc` sono touchpoint come le API. Il polling di un'API dove esiste un evento rilasciato è un finding di architettura.
6. Il catalogo `REMOTE_API_CATALOG`, se il profilo ne ha uno: voci, edizioni dichiarate, oggetti, destination.

Escludi i servizi di piattaforma (database, autenticazione, code, audit log, multitenancy, connettività, cache, messaging senza eventi SAP) e dichiarali nel rapporto.

Trappola misurata su un prodotto reale, sulla forma dell'estrazione: un'espressione regolare che accettava solo maiuscole saltava ogni servizio in minuscolo o con trattini, e quelli sono spesso proprio i custom, cioè ciò che il controllo esiste per trovare.

Trappola misurata su un prodotto reale: una fonte di scoperta, il seed dei connettori, era cercata con il nome sbagliato dietro un `[ -f … ] &&`. Il ramo saltava in silenzio e ogni run ha letto una fonte in meno senza che un rapporto se ne accorgesse: un ramo «check saltato» che è l'unico imboccato non è un check. Scrivi `if … else echo "fonte non letta: <perché>"`.

**abap**:
1. Gli oggetti dello sviluppo: il package (da `change.objects`, da `package.devc.xml` di abapGit o dal package approvato al passo `ABAP_WRITE_APPROVAL`; se nessuna fonte lo dice, chiedilo) con `SAPRead(type="DEVC", name="<package>")` e i sottopackage, oppure il repository abapGit (`src/`). Se ci sono entrambi devono coincidere: la differenza è deriva, nei due versi.
2. Gli oggetti SAP che usano: `SAPContext(action="deps", …)` per ogni unità e i finding *Usage of APIs* dell'ATC (Fase 5). Registra tipo e nome (`CLAS`, `INTF`, `DDLS`, `FUGR` o `FUNC`, `TABL`, BAdI), se l'accesso è in lettura o in scrittura (una scrittura su una tabella SAP è livello D) e, in Fase 3, lo stato di ciascuno: API rilasciata (contratto C1), API classica, oggetto interno.
3. Le chiamate remote (`CALL FUNCTION … DESTINATION`, client HTTP e communication arrangement): vanno in Fase 6.

**fiori**: per ogni app scoperta, i `dataSources` di `webapp/manifest.json`. Un servizio dello sviluppo si classifica con i suoi oggetti; un servizio SAP (URI sotto `/sap/opu/`) si verifica come le altre API.

Esito della fase: l'inventario deduplicato, voce → oggetti consumati.

Trappola misurata su un prodotto reale: contare «una voce = un oggetto» sottostima. Una voce di catalogo consumava tre oggetti e ne dichiarava uno: due terzi del rischio di quella voce non li aveva misurati nessuno, e il conteggio li dava per verificati. **La copertura si conta sugli oggetti, non sulle voci.**

### Fase 2 — Gli oggetti da verificare per ogni servizio

Il nome di un servizio OData non compare nel repository dello stato di rilascio: per ogni voce individua gli oggetti che lo rappresentano, in quest'ordine:
1. quello dichiarato nel catalogo, se c'è;
2. la convenzione SAP: sotto un servizio `API_<X>…_SRV` c'è di solito la CDS `I_<X>API01` (per esempio `API_PURCHASEORDER_PROCESS_SRV` → `I_PURCHASEORDERAPI01`); una CDS consumata direttamente rappresenta sé stessa;
3. `sap_search_objects` di `sap-docs`, con una parola chiave in inglese, il `system_type` dell'edizione, `clean_core_level` `A` e il tipo di oggetto;
4. se il candidato resta ambiguo, o in Fase 3 risulta `found: false`, `abap_feature_matrix` e la ricerca per tema: separano l'oggetto sbagliato (MEDIUM) dall'API assente su quell'edizione (HIGH).

Una voce senza oggetto identificabile è un finding LOW «non tracciabile», con la proposta di dichiararlo nel catalogo. Sullo stack abap gli oggetti da verificare sono i riferimenti stessi.

### Fase 3 — Stato di rilascio e disponibilità, per edizione e release

**Gli oggetti.** Per ogni oggetto × ogni edizione, `sap_get_object_details` di `sap-docs` con il `system_type` dell'edizione e `target_clean_core_level` `A` (`B` se l'obiettivo è B); registra `found`, `state`, `cleanCoreLevel`, `applicationComponent`, `softwareComponent`, `successor`. Un oggetto può essere rilasciato su un'edizione e sconosciuto su un'altra: non generalizzare da un esito. Lo strumento non prende la release: per quella del target conferma sul sistema con `SAPRead(type="API_STATE", …)` di Nova ARC-1 e, se le due fonti si contraddicono, registrale entrambe. Per gli oggetti ABAP conta il contratto: C1 (uso interno al sistema, da ABAP Cloud), C0 (punti di estensione), C2 (uso come API remota).

| Esito | Giudizio |
|---|---|
| `found`, `released`, livello A | disponibile su quell'edizione |
| `deprecated` | MEDIUM, in uso ma da migrare: cerca la nota SAP con data di dismissione e successore (un server MCP delle note se la sessione ne ha uno, altrimenti `search` di `sap-docs` o il portale SAP for Me via web): senza la data il finding non dice *entro quando* migrare |
| non rilasciato, o livello B–D oltre l'obiettivo | HIGH. Con l'albero di decisione del wrapper di `sap-clean-core-expert` la correzione proposta è il wrapper, dove è pratica accettata, altrimenti la migrazione. Cita la definizione del livello dalla skill, non a memoria |
| `found: false` | torna alla Fase 2, punto 4: oggetto sbagliato (MEDIUM) o API assente (HIGH) |

La colonna Private Edition non si legge come la Public: lì convivono ABAP Cloud e ABAP classico, e una cella negativa può venire dalla classificazione pensata per il cloud pubblico o avere un percorso proprio (API classica ammessa, developer extensibility). Declassala a LOW solo con motivazione e fonte (per `sap-clean-core-atc`, in Private Edition e on-premise A è preferito, B ammesso, C solo come eccezione governata). Mai una cella negativa silenziata senza motivazione.

**I servizi, sul Business Accelerator Hub.** Per ogni servizio remoto, lo stato del servizio stesso:
```bash
curl -sS "https://api.sap.com/odata/1.0/catalog.svc/APIContent.APIs?\$filter=Name%20eq%20'<ID>'&\$format=json" \
  | node -e 'const r = JSON.parse(require("fs").readFileSync(0, "utf8")).d.results[0]; console.log(r ? JSON.stringify({ Name: r.Name, State: r.State, Successors: r.Successors, ReleaseInfo: r.ReleaseInfo, ChangeLog: r.ChangeLog }) : "non trovato")'
```
`<ID>` è, in Public Edition, il nome tecnico (`API_…` per OData V2, `CE_…` per OData V4); on-premise e in Private Edition la voce `OP_…` (per esempio `OP_API_PURCHASEORDER_PROCESS_SRV_0001`), il cui `ReleaseInfo` elenca le release che la contengono: la release del target deve esserci (confronta ignorando gli spazi). `State` è `ACTIVE` o `DEPRECATED`; `Successors` può mancare sulla voce `OP_…`: cercalo su quella Public o nella nota di dismissione. Il communication scenario (`SAP_COM_…`) si legge sulla pagina dell'API o nella sua documentazione di business. «Non trovato» per nome non vuol dire assente: cerca per titolo prima di concludere. Hub irraggiungibile: colonna `NON VERIFICATO`.

Trappola verificata sulle fonti SAP: l'oggetto rappresentativo rilasciato non dice lo stato del servizio. La CDS sotto il servizio OData degli ordini d'acquisto è `released`, livello A, nel repository dello stato di rilascio; il servizio, nel Hub, è `DEPRECATED` sia in Public sia on-premise, con un successore OData V4 che on-premise compare solo in una release recente. Verifica l'oggetto **e** il servizio, e la release del target contro `ReleaseInfo`.

### Fase 4 — Risoluzione a runtime

Copertura e risoluzione a runtime sono indipendenti, e nessuna delle due basta: un'API rilasciata che nessuna richiesta raggiunge non prova nulla.

Trappola misurata su un prodotto reale: quasi tutti i servizi remoti risolvevano al mock su ogni profilo di produzione, per una chiave di configurazione al livello sbagliato, e per un ciclo di audit intero la copertura ha certificato API che nessuna richiesta raggiungeva. **Un'attestazione che riporta solo la copertura è fuorviante.**

**cap**: per ogni servizio remoto, nel profilo `production` e in quelli che il deploy attiva davvero (`NODE_ENV`, `CDS_ENV` o `--profile` in `mta.yaml`, nei values di Helm, nel Dockerfile), l'output della Fase 1 deve mostrare una destination o un URL, il `kind` atteso e nessun `impl` che punti a codice locale (quello di default è il servizio remoto di CAP). Il mock è ammesso solo nel profilo di sviluppo: un `.js` accanto al contratto in `srv/external/` è l'implementazione che CAP usa quando mocka quel servizio, e va bene finché non è ciò che risponde in produzione.

**abap**: la chiamata locale si risolve nel sistema e il controllo non si applica in questa forma; le destination RFC e HTTP vanno in Fase 6.

### Fase 5 — Artefatti custom e livello degli oggetti (ATC)

Riguarda ogni oggetto che non risolve a un'API SAP rilasciata: servizi e CDS custom sul sistema SAP che l'estensione consuma (`cap`) e tutti gli oggetti dello sviluppo (`abap`). Dentro `/nova-audit-all` l'ATC viene dalla baseline: non rilanciarlo.

1. **La variante**: quella registrata in `system-info.md` al passo `SYSTEM_CONTEXT`, confermata con `SAPDiagnose(action="atc_variants", variant="*")`:

   | Sistema | Variante Clean Core |
   |---|---|
   | ATC di SAP BTP; S/4HANA dalla 2025 FPS01 con l'ATC centrale | `ABAP_CLEAN_CORE_DEVELOPMENT` |
   | S/4HANA 2023 e 2025, in locale | la copia di `ABAP_CLOUD_DEVELOPMENT_DEFAULT` con i controlli Clean Core (Usage of APIs, Allowed Enhancement Technologies, Critical Statements); sulla 2023 serve la nota 3565942 |
   | ECC e S/4HANA fino alla 2022 | nessun controllo Clean Core in locale: ATC remoto, dall'ATC di SAP BTP con `ABAP_CLEAN_CORE_READINESS` o da un sistema di controllo centrale S/4HANA 2023 o 2025. Lo esegui tu con Nova ARC-1 sul sistema di partenza: `SAPDiagnose(action="atc_remote", objects=[…], variant="<variante proxy>")`, con la variante proxy che punta a quella del sistema di controllo (scenario sviluppatore); il risultato salvato di una serie lo leggi con `SAPDiagnose(action="atc_results", atcResult={scope: "central"})` e poi `id=<display id>`. Non chiederlo a una persona |

   Non provare una variante lanciandola: per un nome che non esiste SAP risponde comunque con successo ed esegue la variante del Code Inspector che si chiama `DEFAULT`. Un risultato vale solo con la variante confermata, `variantSource` `requested` o `systemDefault` e `complete: true`; `requestedUnverified` e `sapFallback` sono evidenza degradata, da dichiarare.
2. **L'esecuzione**: `SAPDiagnose(action="atc", objects=[…], variant="<variante>", resultFormat="structured")`, o sul package intero, sottopackage compresi, `SAPDiagnose(action="atc", type="DEVC", name="<package>", variant="<variante>", resultFormat="structured")`, un package per chiamata: vale solo con `complete: true`. `atc_ci` (`packageTrees`, `failOnSeverity`) solo su SAP BTP ABAP environment: on-premise e in Private Edition SAP non avvia il run, e il Nova ARC-1 allineato a ARC-1 upstream lo rifiuta. Mai `url` con `atc`: l'oggetto si dà con `type` e `name`, o con `objects`.
3. **Il livello**: nessun finding dei controlli Clean Core → A; solo priorità 3 (informazione) → B; priorità 2 (warning) → C; priorità 1 (errore) → D. Un oggetto vale il suo finding peggiore; un'estensione vale il livello più basso che usa. On-stack il livello A chiede anche il package ABAP Cloud e la versione del linguaggio *ABAP for Cloud Development* dimostrata: un ATC verde da solo non basta. Nessun finding su un oggetto che l'ATC ha saltato non è A. Un'evidenza mancante è `Unknown`, non D: tienila a parte, con il peggiore livello noto.
4. **La classificazione** delle unità logiche con `sap-clean-core-atc`: un wrapper è un componente a sé, riportato come consumatore A più wrapper B o C, mai come A. Incapsulare non promuove il livello: si calcola sul riferimento peggiore. Il contratto di ogni CDS custom consumata con `sap-abap-cds` (nomi, campi esposti, stabilità): un contratto custom instabile si rompe a ogni upgrade.

Finding attesi: `CUSTOM_NOT_IN_CATALOG` (MEDIUM: artefatto consumato e non dichiarato), `CUSTOM_LEVEL_UNVERIFIED` (MEDIUM: livello scritto a mano e mai classificato), `CUSTOM_LEVEL_C_OR_D` (HIGH: oggetti interni o modifiche, rottura probabile all'upgrade). Ogni riferimento a oggetti del namespace cliente usato a runtime si classifica, non si elenca soltanto. Senza artefatti custom scrivi «nessun artefatto custom rilevato», con i comandi che lo mostrano.

Trappola misurata su un prodotto reale: lo stesso artefatto custom ha avuto quattro etichette di livello diverse in documenti diversi, e la classificazione citata come fonte non era mai avvenuta. Il livello si legge dalla fonte unica del progetto (catalogo o registro Clean Core) e dal run ATC che l'ha prodotto, con data e variante; non si ricopia a mano altrove, così non può divergere.

Trappola misurata su un prodotto reale: la skill di classificazione era installata, ma l'unico artefatto custom era una specifica mai deployata su un sistema, e non c'era niente da scansionare. Resta la tabella dei livelli della nota 3578329 come quadro di giudizio: il livello che ne esce si dichiara «non da un run ATC» e il controllo resta `NON VERIFICATO`.

### Fase 6 — Destination e autenticazione

Un'API di livello A raggiunta con l'autenticazione sbagliata non è conforme. Con `sap-btp-connectivity`, per ogni destination dei servizi scoperti:

1. **Tipo di autenticazione**: propagazione dell'utente (`OAuth2SAMLBearerAssertion`, `OAuth2JWTBearer`, `OAuth2UserTokenExchange` da cloud a cloud; `PrincipalPropagation` verso l'on-premise, con il Cloud Connector) oppure utente tecnico (`OAuth2ClientCredentials`, `ClientCertificateAuthentication`, `BasicAuthentication`, `OAuth2Password`, `OAuth2TechnicalUserPropagation`).
2. **Coerenza con la chiamata e con il communication scenario**: un'operazione fatta per conto dell'utente, che il sistema SAP deve autorizzare e registrare a suo nome, con un utente tecnico è un finding (si perdono il controllo delle sue autorizzazioni e la traccia di chi ha agito); un job senza utente configurato con la propagazione è un finding di configurazione. Raggruppa per communication scenario sulle edizioni cloud.
3. `BasicAuthentication` verso un sistema produttivo: finding (credenziale statica, ruotata a mano, nessuna propagazione), accettabile solo con un'eccezione registrata.
4. Destination dichiarata (catalogo, codice, `mta.yaml`) ma assente o non configurata nel landscape: MEDIUM.

Fonti: `mta.yaml`, `xs-app.json`, Helm e `k8s/`, i file locali solo per la struttura; le destination del sottoaccount con la CLI o le API di SAP BTP se la sessione è autorizzata, altrimenti `NON VERIFICATO`. Sullo stack abap: destination RFC e communication arrangement, letti con Nova ARC-1 se lo espone. **Mai stampare il valore di una credenziale**: tipo di autenticazione e presenza, nient'altro.

### Fase 7 — Deriva del catalogo

Confronta catalogo (`REMOTE_API_CATALOG`), codice (Fase 1) e fonti SAP (Fase 3), nei due versi:
- usato a runtime e assente dal catalogo, oppure dichiarato e usato da nessuno: entrambi finding, perché una lista con voci morte mente quanto una che ne omette di vive;
- disponibilità dichiarata contro verificata: `OVER_DECLARED` (il catalogo promette un'edizione che le fonti negano: in produzione quel cliente fallisce, HIGH), `UNDER_DECLARED` (un cliente bloccato senza motivo, MEDIUM), `MISSING_FIELD` (nessuna disponibilità dichiarata, LOW);
- oggetto dichiarato diverso dagli oggetti consumati.

Con `REMOTE_API_CATALOG` a `nessuno` la deriva si misura fra le fonti del codice: servizi dichiarati e mai chiamati, chiamati e mai dichiarati, contratti importati che nessuno usa. Se il repository ha un gate che confronta catalogo e uso a runtime (cercalo fra gli script `lint*` e `check*` e nei workflow), eseguilo con la prova di sensibilità; se non c'è, proponilo.

### Fase 8 — Livello, verdetto e Clean Core Share

1. **La matrice** voce × edizione e release, con il rollup per communication scenario sulle edizioni cloud.
2. **Il livello dello sviluppo**: il più basso che usa, su ciascuno dei due assi.
3. **Il verdetto contro l'obiettivo** (Contesto, punto 7):

   | Obiettivo | `PASSA` quando |
   |---|---|
   | A, nuovo sviluppo | ogni touchpoint è rilasciato per edizione e release del target, e ogni oggetto custom è al livello A |
   | A, modifica (`A`) | ogni unità modificata è al livello A, oppure ha un'eccezione registrata con owner e scadenza |
   | B (`B`, o nuovo sviluppo su un target senza ABAP Cloud) | nessun oggetto interno SAP, nessuna modifica, nessuna scrittura su tabelle SAP; le API classiche documentate sono ammesse e i loro finding di priorità 3 non si esentano. Side-by-side: solo API rilasciate o classiche documentate (per esempio BAPI via RFC), nessun accesso diretto alle tabelle |
   | `KEEP` | nessun finding nuovo di priorità 1 o 2 rispetto alla baseline, con la stessa variante; i finding ricomparsi nelle parti toccate sono corretti o esentati con motivazione e scadenza; gli oggetti nuovi sono al livello A dove il target ha ABAP Cloud, altrimenti B. Side-by-side: nessuna API non rilasciata in più rispetto allo stato di partenza |

   Senza baseline, o con una variante diversa da quella della baseline, il verdetto `KEEP` è `NON VERIFICATO`. Ogni eccezione di livello C o D è esplicita, per singolo finding, con owner e scadenza.
4. **Il Clean Core Share**, la metrica di SAP Cloud ALM: la distribuzione degli oggetti custom sui livelli A, B, C e D secondo l'ATC con la variante Clean Core. Riporta (A + B) / totale con i quattro conteggi, la formula e la fonte; gli `Unknown` non entrano in nessun livello: contali a parte e scrivi che il KPI è parziale. Le modifiche al codice SAP sono livello D, ma si contano a parte. Accanto, il Technical Debt Score: 10 punti per finding di priorità 1, 5 per priorità 2, 1 per priorità 3. Per un'estensione solo side-by-side, che non ha oggetti ABAP propri, calcolalo sugli oggetti consumati, con il livello del repository dello stato di rilascio, e scrivi questa base accanto al numero. Una scala sintetica (A, A-, B, C) è ammessa solo accanto al KPI, con la soglia scritta e marcata «non standard SAP». KPI non calcolabile (ATC assente, skill assente): scrivilo, non stimarlo, perché un rating inventato assomiglia a una misura.
5. **I conteggi non si tengono a mano**: se la documentazione scrive quanti oggetti × edizioni sono verificati, un test lo ricalcola dal catalogo e fallisce quando diverge.

## Correzioni (`fix`)

- Mai sul ramo di default: un ramo dedicato, con la convenzione del profilo (`BRANCH_CONVENTION`).
- Mai file già modificati da altri, salvo richiesta esplicita.
- Solo quick win: impatto locale e reversibile, pochi file, nessuna migrazione di dati, nessun contratto di servizio nuovo, nessuna decisione di prodotto (ruoli, separazione dei compiti, stati del processo), nessuna credenziale reale.
- Correzioni in parallelo solo su file disgiunti: si raggruppa per proprietario del file, non per tema.
- Ogni finding chiuso porta il test o il gate che lo tiene chiuso, con la prova di sensibilità.
- Test e compilazione mirati, commit con il trailer del profilo, push e pull request. Niente `[skip ci]`.

In più, per questo comando:

- Si applicano da sole, nel catalogo `REMOTE_API_CATALOG` e solo con la conferma delle fonti SAP del run: aggiungere un'edizione che le fonti confermano; aggiungere l'oggetto verificato che manca (tipo, nome, componente); annotare fonte e data della verifica.
- Mai da sole: togliere un'edizione dichiarata (può rompere clienti che la usano: va in revisione); aggiungere la voce di un servizio usato e non dichiarato (voce completa, a mano: prima il catalogo, poi il codice con `cap-add-remote-service`); cambiare l'autenticazione di una destination o il landscape; creare esenzioni ATC (owner, motivazione e scadenza, mai per finding di priorità 3); decidere se un uso custom resta al livello B o migra.
- Questo comando non scrive sul sistema SAP: Nova ARC-1 può scrivere, ma qui legge soltanto.

## Esito

Il rapporto (`<PROJECT_NAME> · Clean Core · <aaaa-mm-gg> · <sha>`) ha queste sezioni:

1. **Pre-flight**: ramo, commit, scope, stack; edizioni verificate con la loro fonte (chiave del profilo, target, catalogo); obiettivo con la sua fonte.
2. **Scoperta**: una riga per fonte, con il numero di voci o il motivo per cui non è stata letta; le esclusioni; l'inventario voce → oggetti.
3. **Oggetti verificati**: voce, oggetto, tipo, componente applicativo, come è stato trovato (catalogo, convenzione, ricerca).
4. **Matrice per edizione**: oggetto × edizione con stato, livello, successore e data di dismissione; lo stato dei servizi nel Hub, con `ReleaseInfo`; la lettura della Private Edition, con motivazione e fonte.
5. **Risoluzione a runtime**, per profilo, accanto alla copertura e mai al suo posto.
6. **Artefatti custom**: artefatto, file o oggetto, livello e variante ATC, nel catalogo sì/no, contratto CDS, gravità.
7. **Destination e autenticazione**: destination, servizio, tipo di autenticazione, propagazione o utente tecnico, communication scenario, conforme sì/no.
8. **Deriva**: dichiarato, verificato, tipo, gravità.
9. **Livello e verdetto**: livello per asse, obiettivo, `PASSA`, `FALLISCE` o `NON VERIFICATO`, eccezioni registrate.
10. **Clean Core Share e debito tecnico**: formula, valori, base, fonte, oppure «non calcolato: <perché>».
11. **Finding**, dai più gravi, con l'evidenza delle fonti SAP (edizione, stato, livello) e la correzione.
12. **Correzioni applicate** (`fix`): voce, campo, prima, dopo.
13. **Perimetro e rischio residuo**: principi non misurati, voci senza oggetto o con oggetto ambiguo, celle `NON VERIFICATO`.
14. **Riesame**: a ogni rilascio, a ogni upgrade del sistema SAP e quando SAP annuncia una deprecazione, perché stato e successori cambiano anche se il codice non cambia.

Il passo `SIDE_BY_SIDE_CLEAN_CORE` si chiude solo con `PASSA`; per `TARGET_LEVEL`, `NO_WORSENING` e `SIDE_BY_SIDE_TOUCHPOINTS` il rapporto è l'evidenza, insieme al run ATC.

Poi, sempre:

- **Rapporto** in `AUDIT_DIR/<aaaa-mm-gg>-<nome-del-comando>.md`, nella lingua `REPORT_LANG`, con `file:riga` come link. Ogni finding ha cinque parti: dove (`file:riga` o il comando che l'ha prodotto), impatto su un utente o su un dato, evidenza (l'output, il numero, la riga), azione, quick win sì/no.
- **Registro dei pendenti** (`PENDING_REGISTER`): i finding già registrati cambiano stato (`Chiuso`, `Ancora aperto`, `Parzialmente corretto`, `Superato`, `Rinviato`) con l'evidenza; i nuovi si aggiungono. Non si cancella niente.
- **Costo**: tempo per fase, cosa non è stato eseguito e perché.
- **Playbook**: se il comando gira per un passo del playbook NOVA, chiudilo solo se l'esito lo consente, con `node .claude/nova/install.mjs done <PASSO> --evidence "<rapporto>: <esito in una riga>"`. Con finding bloccanti aperti il passo resta aperto.

## Regole

- **Dalla scoperta, non dalla lista.** Il catalogo è una delle fonti, mai l'unica.
- **Ogni edizione, ogni cella.** Nessuna edizione della chiave o del catalogo si salta, e non esiste «le API SAP sono rilasciate ovunque»: si verifica ogni cella.
- **Ogni voce ha i suoi oggetti verificati.** Una voce senza oggetto è un finding, non un'assenza.
- **La promessa pesa più del silenzio**: `OVER_DECLARED` è HIGH, `MISSING_FIELD` è LOW.
- **Deprecato senza data non è un finding completo**: servono la nota, la data di dismissione e il successore.
- **Un livello porta la sua fonte**, il run ATC o il documento citato: senza, è un'opinione con l'aria di un verdetto.
- **Copertura e risoluzione a runtime vanno insieme**, nel rapporto e nel verdetto.
- **Il perimetro si dichiara**: Integration ed Extensibility; Business Processes, Data e Operations non misurati.
- **Zero segreti nel rapporto**: tipi di autenticazione, mai valori.
- **Il rating è quello SAP**: prima il Clean Core Share, la scala di comodo solo accanto e marcata.
