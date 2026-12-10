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
   funzione standard, fonti, dossier e diagrammi;
2. `node <skill>/scripts/nova-config.mjs potential <ID dell'analisi> --outcome docs/program/outcome.json` le registra.

Un'unità che il configuratore non conosce viene segnalata (`unknown`): va allineata al potenziale registrato.

