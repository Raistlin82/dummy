# Il rapporto cliente dell'analisi Clean Core

Il rapporto cliente è il documento che il cliente legge e conserva: la sintesi per chi decide, la scheda completa di ogni
oggetto o unità funzionale, i rischi, le ipotesi e le decisioni. Lo prepara il passo CC_CLIENT_REPORT con
`program-docs.mjs client`. Il rapporto tecnico del potenziale resta un documento interno.

Che cosa produce e da dove:

- `docs/program/client-report.md`: il testo, generato dai dati del programma. Le parti scritte dall'agente stanno tra i
  marcatori `<!-- author:<nome>:start -->` e `<!-- author:<nome>:end -->`, e una nuova generazione non le tocca.
- `docs/program/client-report.json`: i numeri e i grafici. Li usano il Word, il PDF e il PowerPoint, e li risolvono i
  segnaposto `{{...}}`.
- `docs/program/objects/<UNITÀ>.json`: la scheda di ogni unità funzionale, scritta dall'agente durante l'analisi. Le
  schede si scrivono a blocchi e il lavoro riprende da dove si era fermato: una scheda già completa non si riscrive.
- `docs/program/charts/*.drawio` e `*.png`: i grafici generati dai dati, mai ritoccati a mano.
- `docs/deliverables/client-report.docx`, `.pdf` e `.pptx`: si producono con
  `program-docs.mjs deliver docs/program/client-report.md --brand docs/brand --pptx`.

## Una sola cifra

Numeri di oggetti, livelli, giorni-persona, costi e tempi vengono dai dati registrati da Nova: dall'export
`docs/program/potential-recorded.json` (`nova-config.mjs potential <ANALISI> --export ...`), altrimenti da
`potential.json` letto con le stesse regole del configuratore. Il testo scritto dall'agente questi numeri non li scrive
a mano: usa i segnaposto, per esempio `{{objects}}`, `{{today.A}}`, `{{target.B}}`, `{{effort.low}}`, `{{effort.high}}`,
`{{units}}`, `{{area.FI.objects}}`. `--check` fallisce se in una parte scritta compare un numero di questo tipo
(«23 oggetti», «A 23», «130 gg-p», «130-248 giorni persona»). Se l'agente aveva stimato diversamente, la differenza si
spiega in una nota senza la seconda cifra.

## La scheda di un'unità (`docs/program/objects/<UNITÀ>.json`)

```json
{
  "unit": "ZNOVA_LOGGER",
  "title": "Registro delle esecuzioni",
  "functional": "Che cosa fa per il business, chi lo usa e quando.",
  "technical": "Come è fatto: oggetti, tabelle, API SAP usate, chiamanti.",
  "asIs": {
    "why": "Perché oggi è a quel livello, in parole semplici.",
    "findings": ["Il rilievo principale spiegato: che cosa fa il codice e perché non è rilasciato."]
  },
  "toBe": {
    "where": "Sullo stack, con API rilasciate.",
    "how": "Che cosa cambia nel codice.",
    "when": "In quale fase della roadmap e con quale priorità.",
    "priority": "alta | media | bassa",
    "prerequisites": ["Che cosa deve essere vero prima."]
  },
  "approaches": [
    { "kind": "ON_STACK", "applicable": true, "summary": "...", "pros": ["..."], "cons": ["..."],
      "effort": "basso | medio | alto", "risk": "basso | medio | alto" },
    { "kind": "SIDE_BY_SIDE", "applicable": false, "why": "Perché qui non conviene." },
    { "kind": "STANDARD", "applicable": false, "why": "..." },
    { "kind": "RETIRE", "applicable": false, "why": "..." }
  ],
  "recommendation": { "kind": "ON_STACK", "why": "La scelta raccomandata e il motivo." },
  "singleReason": "Solo per un caso singolo: perché il programma non lo sa portare avanti nemmeno dopo le decisioni.",
  "unverified": ["Che cosa non è stato possibile verificare, e perché."],
  "sources": ["ATC", "CR", "SOURCE"]
}
```

Le quattro strade, ognuna sempre presente, con le sue ragioni anche quando non si applica:

- `ON_STACK`: livello A o B sullo stack, con API rilasciate e successori;
- `SIDE_BY_SIDE`: un'estensione separata su SAP BTP;
- `STANDARD`: si torna alla funzione standard di SAP;
- `RETIRE`: l'oggetto si ritira perché non serve più.

Regole del testo della scheda e delle parti scritte:

- italiano o inglese, come il documento, in frasi semplici: niente sigle dei passi, nomi di file o percorsi, codici delle
  rotte, nomi degli strumenti interni;
- livelli, impegno in giorni-persona, wave e conteggi vengono dai dati: nella scheda l'impegno si dice solo come basso,
  medio o alto;
- un'informazione mancante si scrive in `unverified`, o come «non verificato», e non si inventa;
- `sources` dice da dove viene ogni affermazione e il documento lo riporta come riferimento della scheda: `INVENTORY`
  (inventario del perimetro), `SOURCE` (codice sorgente), `ATC` (rilievi ATC), `CR` (Cloudification Repository e API
  rilasciate), `RELATIONS` (relazioni e chiamanti), `USAGE` (dati d'uso), `REVIEW` (revisione dell'architetto),
  `RESEARCH` (ricerca su documentazione SAP), `ESTIMATE` (modello di stima), `PERSON` (risposta di una persona).

## Soluzione tecnica e piano di implementazione (`solution`, `implementation`)

Decisione del PO del 10/12/2026: l'analisi Clean Core è il progetto esecutivo del refactoring. La scheda dice **quali**
API rilasciate, successori e tecniche portano l'unità al Clean Core, con tutte le informazioni tecniche dell'analisi, e il
piano passo per passo per arrivare al livello A o B, da cui il programma di refactoring parte direttamente con
l'implementazione. Sono due campi della scheda; `technical` resta il testo semplice per il cliente.

Chi li scrive (una volta per passo, alla fine, dopo la revisione e le correzioni):
- CR_DISCOVER scrive `solution` dai fatti letti (codice e where-used, oggetti usati con lo stato di rilascio letto sul
  sistema e il successore, rilievi ATC, cosa dice SAP);
- CR_ESTIMATE scrive la bozza di `implementation` per ogni unità: l'impegno del piano è la somma dei passi e coincide con
  la stima dell'unità;
- CC_POTENTIAL_REVIEW (l'architetto) conferma o corregge piano e soluzione (mappa dei campi letta sul sistema, sostituzioni,
  livello obiettivo);
- CC_OBJECT_CARDS completa la scheda per il cliente senza togliere i due campi; CC_POTENTIAL_REPORT li copia in
  `potential.json` (`"technical": [{ "unit", "solution", "implementation" }]`); CC_CLIENT_REPORT li porta nei documenti
  per il cliente e in `outcome.json`.

Dove vanno: il rapporto per il cliente (Word, PDF; nella scheda di ogni unità «Soluzione tecnica» e «Piano di
implementazione», in tabelle; prima delle schede gli oggetti SAP usati dal codice in tre gruppi: non rilasciati, API
classiche ammesse al livello B, deprecati), il PowerPoint (gli oggetti SAP in tre gruppi e una slide di piano per unità),
il rapporto tecnico interno del configuratore, il banco «Esito dell'analisi» (sola lettura). Il configuratore li tiene
sull'unità come copia per il banco e i rapporti (`srv/potential-technical.js`); il programma di refactoring legge invece
il piano nel repository dell'analisi, al commit registrato con l'esito, mai dalla copia del configuratore.
Nomi di oggetti, campi e righe si scrivono come sono; quello che non è nelle evidenze resta fuori o va in `gaps`, in
`openPoints` e nelle ipotesi, mai inventato.

```json
"solution": {
  "code": { "text": "Struttura, tabelle lette e scritte, chiamate, dynpro, EXEC SQL, batch input (Markdown, anche tabelle)", "lines": 1240, "callers": ["Job ZFI_YEC_MONTHLY"] },
  "uses": [{ "object": "TABL BKPF", "kind": "TABL", "how": "SELECT su BSTAT", "releaseState": "NOT_RELEASED", "successor": "I_JournalEntry", "source": "Cloudification Repository, 9/12/2026", "note": "" }],
  "replacements": [{ "from": "FUNC BAPI_PO_CHANGE", "to": "MODIFY ENTITIES OF I_PurchaseOrderTP_2", "toKind": "RAP BO + EML", "releaseState": "C1 RELEASED", "source": "api.sap.com", "note": "" }],
  "technique": ["On-stack: vista rilasciata al posto della SELECT; wrapper tier-2 per l'API classica"],
  "fieldMap": [{ "from": "BKPF-BSTAT", "to": "I_JournalEntry.AccountingDocumentCategory", "note": "stessi valori" }],
  "atc": [{ "check": "Usage of APIs", "message": "…", "priority": 1, "count": 4, "quickFix": "…", "solution": "…" }],
  "objectFindings": [{ "object": "CLAS ZCL_X", "check": "…", "message": "…", "priority": 1, "line": "118", "quickFix": "…", "solution": "…" }],
  "sap": [{ "type": "CR", "ref": "Cloudification Repository, BKPF", "releaseState": "NOT_RELEASED", "successor": "I_JournalEntry", "says": "…", "why": "…", "date": "2026-12-09" }],
  "options": [{ "option": "Sullo stack, livello A", "kind": "ON_STACK", "level": "A", "total": 82, "scores": { "CLEAN_CORE": 5 }, "sources": { "CLEAN_CORE": "Cosa dice SAP: …" }, "why": "" }],
  "discarded": [{ "option": "Ritorno allo standard", "why": "…" }],
  "decision": "Il titolo della decisione comune, o perché resta un caso singolo",
  "gaps": [{ "what": "Ciò che non ha un successore rilasciato", "handling": "Come si gestisce" }],
  "sources": [{ "kind": "API_HUB", "title": "I_JournalEntry", "ref": "api.sap.com/cdsviews/I_JournalEntry", "date": "2026-12-09" }],
  "sections": [{ "title": "Codice e where-used", "text": "La sezione del dossier così com'è" }]
},
"implementation": {
  "target": "A",
  "summary": "In breve, i passi",
  "prerequisites": ["Package ZFI_CLOUD con ABAP for Cloud Development"],
  "steps": [{ "n": 1, "title": "SELECT su I_JournalEntry al posto di BKPF", "objects": ["CLAS ZCL_FI_YEC_RUNNER"],
    "places": [{ "object": "CLAS ZCL_FI_YEC_RUNNER", "include": "CCIMP", "block": "ZCL_FI_YEC_RUNNER->SELECT_DOCUMENTS", "lines": "112-138" }],
    "technique": "SELECT sulla vista rilasciata", "change": "Che cosa cambia nel codice, da → a",
    "fieldMap": [{ "from": "BKPF-BSTAT", "to": "I_JournalEntry.AccountingDocumentCategory" }],
    "tests": ["ltc_select_documents con CL_CDS_TEST_ENVIRONMENT"], "check": "ATC Clean Core a 0 rilievi sul metodo",
    "effortPd": [1, 1.5], "risks": ["Campi ZZ* di BKPF"] }],
  "tests": ["…"],
  "acceptance": ["ATC con la variante Clean Core a 0 rilievi", "Sintassi in ABAP for Cloud Development", "Test unitari verdi"],
  "effortLowPd": 3, "effortHighPd": 5,
  "risks": [{ "what": "…", "mitigation": "…" }],
  "openPoints": ["…"],
  "sources": [{ "kind": "NOTE", "ref": "3088062" }]
}
```

### Un'istruzione di lavoro, non un riassunto (decisione del PO del 10/12/2026)

Sul primo campione il PO: «non sta dando per ogni caso passo passo cosa fare. Servirebbero più informazioni specifiche di
intervento e di valutazione fatta». Per ogni unità che non va al ritiro la scheda porta quindi anche:
- **nel piano**: `package` (`{ "name", "languageVersion": "ABAP for Cloud Development" }`), `ui` (`{ "today", "technology":
  ABAP2UI5 | RAP_FIORI | FIORI | SAP_BTP | NONE, "why", "decision" }`: ALV, dynpro, WRITE e schermate di selezione non
  sono rilasciati per ABAP Cloud, un obiettivo A con loro chiede un'interfaccia nuova, secondo la decisione comune sui
  report), `order` (ordine di lavoro e trasporto), `dependsOn` (altre unità, decisioni comuni);
- **in ogni passo**: `create` (`[{ "type", "name", "what" }]`, gli oggetti nuovi con il nome: wrapper, viste CDS del
  cliente, classi con la EML, app abap2UI5 o servizio RAP), `objects` da cambiare, `places`, `before` (`{ "object",
  "include", "lines", "code" }`: l'estratto vero dalla copia locale), `after` (`{ "object", "code" }`: il codice proposto,
  completo per implementarlo: la SELECT con tutti i campi e le JOIN o associazioni al posto di FOR ALL ENTRIES, la MODIFY o
  READ ENTITIES con i campi e la gestione di failed e reported, la firma del wrapper), `fieldMap` (`{ "from", "to", "type",
  "note" }`, con tipo, lunghezza e conversione), `authorization`, `performance`, `ui`, `callers` (`[{ "caller", "where",
  "change" }]`), `dependsOn`, `testCases` (`[{ "case", "input", "expected", "compare" }]`), `check`, l'impegno con
  `effortWhy` (righe, oggetti, test), `risks`. Un passo solo organizzativo ha `"kind": "ORGANISATIONAL"` e dice in
  `change` che cosa si fa;
- **nella valutazione**: ogni punteggio di ogni opzione come `{ "score", "source" }` con l'evidenza (almeno una frase:
  che cosa l'analisi ha trovato); ogni opzione scartata con un motivo che nomina oggetti dell'unità, gli oggetti SAP che
  usa o i loro successori; in `solution` i rilievi ATC uno per uno (`objectFindings` con `object`, `line`, `check`,
  `message`, `quickFix` applicabile o no, `solution`), `verified` (che cosa l'analisi ha verificato) e `notVerified`
  (`[{ "what", "how" }]`, come si verifica il resto).

`client --check` (`planProblems`) rifiuta: una frase generica (`GENERIC`: «non porta beneficio», «strada … per …», «da
definire», «vedi dossier», «adeguare il codice», «best practice»…), un'opzione scartata che non nomina niente dell'unità,
un punteggio senza evidenza, un passo senza `before` o `after` (tranne quello organizzativo), senza casi di test,
controllo, perché dell'impegno o rischi, una mappa dei campi che non ha un campo che il codice di oggi legge o scrive
(`fieldsOfCode`: SELECT … FROM e UPDATE … SET), un'interfaccia non rilasciata tenuta al livello A, il gergo interno nella
prosa e nei riferimenti che il documento stampa (`sources` e `sap[].ref` della soluzione: nomi di passi, file, percorsi,
strumenti come SAPRead o SAPQuery, codici delle opzioni come ON_STACK; i nomi degli oggetti no), conteggi di oggetti, unità o
giorni persona scritti a mano nella prosa. Nel documento per il cliente gli stati di rilascio sono in parole semplici (non
rilasciato, API classica, deprecato, rilasciato), i codici delle opzioni non compaiono, le sezioni del dossier, la `source`
di ogni uso e le righe di codice lette (`code.lines`) restano nel rapporto tecnico interno; l'impegno del piano è la stima di
WOLF, i giorni di ogni passo compaiono solo quando la loro somma è quella stima, e il totale di un'opzione è quello che WOLF
calcola dai punteggi.

Esempio completo di tre unità (report con ALV su BKPF e BSEG, caricamento con BAPI_PO_CHANGE e GUI_UPLOAD, UPDATE su VBAK di
livello D): `configurator/test/fixtures/executive-design.js`.

- Tutti i campi sono facoltativi; un elenco è sempre un elenco. Una stringa dove si aspetta una riga vale come il suo primo
  campo (`"uses": ["TABL BKPF"]`). In `implementation`: `target` è A o B, ogni passo ha `title`, ogni punto del codice
  (`places`) ha `object`; `block` è la classe e il metodo, la form o il modulo; `lines` le righe dello specchio;
  `effortPd: [basso, alto]` vale come `effortLowPd` e `effortHighPd` (giorni persona); i passi senza numero si numerano
  nell'ordine. `program-docs.mjs client --check` segnala la forma sbagliata (`partProblems`) e, per ogni unità che non va
  al ritiro, la scheda senza `solution` (con `uses`, `replacements` o `technique`) o senza `implementation` (con `target`,
  i passi, il punto del codice e l'impegno di ogni passo, l'impegno del piano somma dei passi e uguale alla stima
  dell'unità) (`planProblems`). Quando le evidenze non danno un piano (sorgente non letto, decisione comune che cambia
  tutto), `"noPlan": "<perché>"` lo dice e il controllo non lo chiede; il programma rifà allora l'analisi di quell'unità.
- Limiti del configuratore: una cella 2.000 caratteri, un testo 20.000, una sezione del dossier 60.000, 1.000 righe per
  elenco, 60 sezioni, 1 MB per unità (oltre, le ultime sezioni del dossier restano fuori e il rapporto lo dice), 20.000
  unità. Un'analisi di 51 unità con dossier completi pesa circa 1-3 MB.
- Un potenziale registrato senza questi campi resta valido: il configuratore legge allora una volta schede, dossier, mappe
  dei campi e rilievi ATC dal ramo dell'analisi, al commit registrato, e li salva sull'unità (decisione del PO del
  10/12/2026); li rilegge solo quando il commit registrato cambia. Se il repository non si legge non salva niente e dice
  unità per unità il motivo, nel rapporto e nel banco.

## Classifica delle opzioni

Ogni strada della scheda (le quattro sempre, più `ON_STACK` una seconda volta con l'altro livello e le varianti che
servono, con `name`) ha i punteggi da 1 a 5 sui criteri del metodo, 5 il migliore:

```json
"approaches": [{ "kind": "ON_STACK", "level": "A", "applicable": true, "summary": "...",
  "scores": { "CLEAN_CORE": { "score": 5, "source": "Cosa dice SAP: I_SalesDocument rilasciata" },
    "EFFORT": { "score": 3, "source": "Stima dell'analisi" }, "RISK": 4, "BUSINESS": 4, "DEPENDENCIES": 4, "SUSTAINABILITY": 5, "COST": 3 } }],
"firstVsSecond": "Perché la prima batte la seconda.",
"reversal": "Le condizioni che cambierebbero la classifica.",
"sap": [{ "type": "CR", "ref": "Cloudification Repository, VBAK", "says": "Che cosa dice.", "why": "Perché conta.", "reread": true }],
"reasoning": "Perché questa conclusione, con l'analisi funzionale e tecnica."
```

- I pesi sono fissi nel metodo, mai nella scheda: livello Clean Core raggiunto 25, impegno 15, rischio 15, impatto sul
  business 15, dipendenze e prerequisiti 10, sostenibilità agli aggiornamenti 10, costo 10. Il documento calcola il
  totale su 100 e la posizione, e mette i pesi nel capitolo del metodo.
- La fonte di un punteggio è una sezione del dossier dell'unità (`docs/program/objects/<UNITÀ>.md`: «Cosa dice SAP»,
  «Codice e where-used», «Rilievi ATC», la stima…); un punteggio senza fonte è un'«ipotesi da confermare».
- La prima della classifica è la raccomandazione, e nell'analisi è sempre A o B (tranne il ritiro).
- Il ritiro (`RETIRE`) non ha punteggi (decisione del PO del 5/12/2026): con i segnali di non uso e le loro prove la scheda
  dice «candidata alla verifica nel programma di decommissioning», che decide con uso verificato, quarantena e
  ripristino.
- Il ritorno allo standard (`STANDARD`) ha punteggi solo con la funzione SAP che copre il bisogno:
  `"standardFunction": { "name", "kind": "APP" | "TRANSACTION" | "PROCESS", "release", "source": { "type", "ref" } }`.
  Senza, la scheda dice «nessuna funzione standard identificata».
- La sintesi e la roadmap contano le unità da verificare nel programma di decommissioning e quelle con ritorno allo
  standard possibile.
- `sap`: i riferimenti precisi (`HELP`, `NOTE`, `SIMPLIFICATION_ITEM`, `CR`, `API_HUB`, `GUIDE`) con che cosa dicono e
  perché contano; `reread: true` quando la fonte è stata riletta per il rapporto.
- La sintesi mostra la prima scelta per opzione e i casi vicini (meno di 5 punti tra la prima e la seconda).
- `--check` rifiuta un ritiro con punteggi, uno standard con punteggi senza `standardFunction`, una strada senza punteggi o
  con un criterio senza punteggio, una prima che non è la
  raccomandazione, `firstVsSecond`, `reversal` o `reasoning` vuoti, una scheda senza un riferimento SAP.

## Rilievi ATC Clean Core

Il capitolo «Rilievi ATC Clean Core» e i rilievi nelle schede vengono da due file:

- `docs/program/atc-findings.json`: l'export dei rilievi dell'analisi, `nova-config.mjs findings <ANALISI> --export
  docs/program/atc-findings.json` (`{ "variant", "findings": [{ "object": "CLAS ZCL_X", "package", "check", "message",
  "priority", "line", "quickfix", "sapObject"? }] }`; `sapObject` facoltativo, dal codice letto);
- `docs/program/atc-solutions.json`: la soluzione progettata per ogni gruppo, scritta dall'agente.

Contano solo i rilievi Clean Core (uso di API, rilascio delle API, istruzioni critiche, oggetti deprecati e dismessi);
qualità, prestazioni e readiness della conversione restano fuori e il documento dice quanti sono.

```json
{ "groups": [{
  "id": "TABLE_SUCCESSOR",
  "title": "Lettura di tabelle SAP con un successore rilasciato",
  "match": { "check": "Usage of APIs", "message": "(successor available)", "sapObjects": ["TABL VBAK"] },
  "pattern": "Come si corregge, in parole semplici.",
  "quickfix": "Il quick fix SAP, se c'è.",
  "successor": "Il successore o l'API rilasciata.",
  "effortPd": [0.2, 0.5],
  "references": [{ "type": "CR", "ref": "Cloudification Repository, VBAK", "says": "Che cosa dice.", "why": "Perché conta." }]
}] }
```

- `match`: parti del testo del controllo e del messaggio (e, se servono, gli oggetti SAP); vale il primo gruppo che
  corrisponde, quindi il più specifico va prima;
- `effortPd`: l'impegno di un rilievo, da–a, in giorni persona; il documento moltiplica per i rilievi e calcola la parte
  con Nova come per le wave; questo impegno spiega quello delle unità, non si somma;
- `references.type`: `HELP`, `NOTE`, `SIMPLIFICATION_ITEM`, `CR`, `API_HUB`, `GUIDE`, con il riferimento preciso.

`--check` segnala l'export che manca quando le schede citano i rilievi ATC, un rilievo Clean Core senza gruppo, un
gruppo senza pattern, senza successore o quick fix, senza impegno, senza riferimento SAP, o che non corrisponde a niente.

## Un registro, un totale, solo il codice del cliente

- Il codice da ritirare non ha livello obiettivo: nella tabella dei livelli ha la sua riga «Ritiro». Senza dati d'uso
  (fonte `USAGE` nella scheda) il ritiro è un «segnale di non uso», con le prove della scheda, che il decommissioning
  verifica prima di togliere.
- `--check` confronta `docs/program/objects.json`, se c'è, con i livelli del potenziale, e `docs/program/volumes.json`
  (`nova-config.mjs volumes <ANALISI> --export`), se c'è, con l'impegno del rapporto: un registro solo, un totale solo.
- Gli strumenti di Nova sul sistema (package `ZNOVA_TOOLS`) non sono codice del cliente e restano fuori dal potenziale,
  con i package che una persona ha deciso nell'impostazione `cleancore.excludedPackages`; un package indicato dall'agente
  resta dentro. Il metodo del rapporto elenca i package esclusi con il motivo. Nel testo nessuna nota interna sul lavoro
  di Nova.

## Fasi della roadmap e le due stime

Il documento mette ogni unità in una fase, dai dati e dalla scheda, senza che l'agente la scriva:

- **wave automatiche**: un percorso che la fabbrica porta avanti da sola;
- **wave dopo la decisione N**: l'unità è tra le `units` di una decisione di `decisions.json` e non ha `singleReason`;
  il documento dice, per ogni decisione, quante unità entrano in wave dopo di essa;
- **caso singolo**: solo con `singleReason`, il motivo per cui il programma non la sa portare avanti nemmeno dopo le
  decisioni; un'unità di un percorso di una persona senza decisione e senza `singleReason` è un problema di `--check`;
- **ritorno allo standard** (raccomandazione `STANDARD`), in due tempi: prima si adotta lo standard, poi il codice custom
  va al decommissioning;
- **ritiro** (raccomandazione `RETIRE` o percorso di ritiro): passa dal programma di decommissioning, che verifica l'uso,
  mette in quarantena e sa ripristinare.

L'impegno ha due stime, per fase e in totale: **approccio tradizionale (manuale)**, le giornate stimate, e **con
Nova**, la parte che resta alle persone. La parte è quella dell'export (`peopleShare`: l'impostazione
`cleancore.novaPeopleShare`, o la misura delle wave chiuse quando ce ne sono abbastanza); un caso singolo resta tutto
alle persone. Segnaposto: `{{nova.range}}`, `{{saving.range}}`, `{{share.percent}}`.

`--check` segnala una scheda che manca, è incompleta (un campo vuoto, una strada mancante, una raccomandazione senza
motivo), contiene gergo interno o numeri scritti a mano.

## Le grandi analisi: il rapporto in volumi

Sopra 150 unità (decisione del PO del 6/12/2026, D5 del lotto 6) `program-docs.mjs client` divide il rapporto in volumi,
sempre sull'analisi unita (le schede dei lotti sono già in `docs/program/objects`):
- `docs/program/client-report.md` è il volume 1, la sintesi: sintesi per la direzione, cifre, livelli, rilievi ATC,
  impegno, roadmap, decisioni, architettura, rischi e ipotesi. Al posto delle schede, il capitolo 9 «Volumi per area»
  elenca i volumi con unità, oggetti e impegno di ogni area. Le parti scritte dall'agente sono solo qui.
- `docs/program/client-report-<area>.md` è un volume per area (dal volume 2): cifre e livelli dell'area con il suo
  grafico (`docs/program/charts/<area>/levels.png`), le schede delle sue unità, i punti non verificati delle schede, il
  glossario. È scritto tutto dai dati, senza parti da scrivere. L'area è il primo package dell'unità, con il nome di
  `areas.json`; il nome del file è il package in minuscolo con ogni carattere che non è lettera o cifra cambiato in «-»
  (`/ABC/FI_X` → `client-report-abc-fi-x.md`), con un numero in coda se due package danno lo stesso nome.
- Ogni volume ha i suoi dati accanto (`client-report-<area>.json`); i dati della sintesi elencano i volumi (`volumes`).
- `deliver docs/program/client-report.md --pptx` fa Word e PowerPoint della sintesi e di ogni volume (il PDF dove c'è
  LibreOffice); il PowerPoint della sintesi elenca i volumi, quello di ogni volume ha le sue unità.
- `--check` controlla ogni volume (scritto, aggiornato, grafico fatto dai dati), che non ci sia un volume di un'area che
  l'analisi non ha, e che oggetti, unità, impegno tradizionale e livelli della sintesi siano la somma dei volumi. Una
  nuova esecuzione toglie i volumi che non servono più (solo quelli scritti da `program-docs.mjs`).
- `outcome.json` resta uno solo, con tutte le unità; `report-items --kind REPORT` registra i dati della sintesi.

Una decisione che due lotti hanno preso in modo diverso (decisione del PO del 6/12/2026) arriva in `decisions.json` con
`conflictWith` (il titolo dell'altra), `lot` e `conflictUnits`: `outcome.json` li porta così come sono (la pagina la mette
in «Da decidere» e l'unità non va avanti) e il rapporto la dice «Da armonizzare», senza il nome del lotto.

## Le schede nell'app: «Esito dell'analisi»

Le stesse schede vanno anche nel configuratore, dove una persona sceglie il trattamento di ogni unità e la manda a un
programma (decisione del PO del 5/12/2026). I comandi sono due:
1. `node <skill>/scripts/program-docs.mjs outcome` scrive `docs/program/outcome.json` dal modello del rapporto: area,
   classifica con punteggi e fonti (mai il ritiro), raccomandazione e perché, rilievi ATC Clean Core delle sue unità
   raggruppati con la soluzione di `atc-solutions.json`, decisione comune (aperta finché non ha `decided: true`),
   funzione standard, fonti, dossier e diagrammi, la soluzione tecnica e il piano di implementazione (`solution`,
   `implementation`, che il banco mostra in sola lettura nel dettaglio dell'unità);
2. `node <skill>/scripts/nova-config.mjs potential <ID dell'analisi> --outcome docs/program/outcome.json` le registra.

Un'unità che il configuratore non conosce viene segnalata (`unknown`): va allineata al potenziale registrato.

