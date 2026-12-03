---
description: Cablato contro configurabile, nei due versi. Parametri letti e mai forniti, forniti e mai letti o irraggiungibili, decisioni di business scritte nel codice, dati anagrafici digitati a mano dove esiste un elenco
argument-hint: "[all|<app>|srv-only|app-only|<cartella>] [report|fix]"
---

Audit del customizing onorato: ogni parametro letto dal codice ha il suo seed, ogni parametro fornito ha un lettore ed è raggiungibile da una schermata, nessuna decisione di business è cablata, e ogni campo che rimanda a un dato anagrafico si sceglie da un elenco, nei filtri e nei form. Una decisione cablata costa un rilascio per cambiarla; una configurabile che nessuno legge è peggio: il cliente la cambia, non succede niente, e nessuno se ne accorge. È il comando del passo facoltativo `CUSTOMIZING_CHECK` del playbook NOVA (categoria C14).

Comando generico del toolkit NOVA, derivato da `nova-enforce-customizing` di un prodotto CAP + Fiori elements: i valori del progetto non sono scritti qui, si leggono o si misurano a ogni esecuzione.

## Argomento: $ARGUMENTS

```text
[all|<app>|srv-only|app-only|<cartella>] [report|fix]
```

- vuoto o `all`: tutto il repository, servizio e UI (in un workspace, tutti i pacchetti).
- `<app>`: un'app, per nome della cartella o per la sua parte finale (le app si scoprono con `git ls-files`, vedi *Contesto*).
- `srv-only`, `app-only`: solo il servizio (`srv/` in `cap`, `src/` in `abap`) o solo le UI. `<cartella>`: un percorso esatto.
- `report` (default): audit e rapporto, nessuna modifica. `fix`: in più le correzioni sicure (sezione *Correzioni*).

L'ambito restringe i finding riportati, non la misura: il confronto fra seed e codice si fa sempre su tutto il repository, perché un lettore fuori dall'ambito è comunque un lettore, e un orfano calcolato su una cartella sola è falso.

Esempi: `/nova-enforce-customizing` · `/nova-enforce-customizing <app>` · `/nova-enforce-customizing srv/<cartella> fix` · `/nova-enforce-customizing all fix`.

## Contesto — Fase 0, sempre

Prima di giudicare, leggi e misura. Non chiedere all'utente ciò che il repository o lo sviluppo NOVA già dicono, e non usare una lista scritta a mano dove si può derivare. Quello che resta da chiedere lo chiedi con lo strumento AskUserQuestion, a scelta: da 2 a 4 opzioni con i valori misurati o ammessi, la consigliata per prima con «(consigliato)», fino a 4 domande per chiamata; senza lo strumento, un elenco numerato. Mai segreti.

1. **Lo sviluppo NOVA**, se il repository ha `.claude/nova/skills.manifest.json`:
   - `development`: tipologia, target e release, modalità (nuovo o modifica; per una modifica, `change` con lo sviluppo esistente, il sistema sorgente, il percorso e il livello Clean Core obiettivo) `profile`, le risposte del profilo in parole, e `answers`, le stesse in codici (per esempio `SAP_STORE` e `PROCESS`, `YES` o `NO`): su quelle si decide che cosa si applica;
   - la richiesta, in `.claude/nova/REQUEST.md`: cosa deve fare l'applicazione, per chi, con quali regole. È il **dominio**: distingue un difetto di dominio da uno di stile;
   - le skill del piano: le voci di `items`, con le loro `categories`. Per ogni area usa quelle installate (sezione *Skill e MCP*);
   - il passo del playbook per cui il comando gira: `node .claude/nova/install.mjs status`.

   Senza manifest il comando vale lo stesso: dichiaralo nel rapporto e ricava tutto dal repository.
2. **Il profilo d'audit**, `docs/audit/AUDIT_PROFILE.md`: le decisioni che il codice non dice. Questo comando usa `CONFIG_ENTITY`, `CONFIG_SEED`, `TENANT_SCOPE_FIELD`, `DOMAIN`, `REPORT_LANG`, `AUDIT_DIR`, `PENDING_REGISTER`, `BRANCH_CONVENTION`, `COMMIT_TRAILER`. Se il file manca, esegui prima `/nova-audit-profile`; se manca solo una chiave, chiedila e aggiungila. Un valore del profilo che il repository smentisce è un finding, non un dato.
3. **Il repository**, misurato adesso:
   ```bash
   git rev-parse --show-toplevel && git branch --show-current && git log -1 --oneline
   git status --short                      # file già modificati da altri: non si toccano
   node -e "console.log(JSON.stringify(require('./package.json').scripts ?? {}, null, 1))" 2>/dev/null
   git ls-files | grep -E '(^|/)webapp/manifest\.json$' | sed -E 's#/webapp/manifest\.json$##' | sort -u
   git ls-files '*.csv' | grep -E '(^|/)(db|data|csv)/' | head -80             # i seed
   git ls-files mta.yaml 'chart/*' 'helm/*' 'k8s/*' '*.env' | head           # la seconda sorgente: l'ambiente
   ```
   Cerca con `git grep`: solo file tracciati, quindi niente `node_modules/`, niente residui e niente `gen/`, che `cds build` rigenera da `srv/` (misurato: senza escluderla, ogni finding compariva due volte e la seconda copia puntava a un file ignorato).
4. **La superficie configurabile**, misurata prima e poi confrontata con `CONFIG_ENTITY` e `CONFIG_SEED`:
   - `cap`: il modello caricato una volta dal runtime del progetto (o `search_model` del server MCP `cap-js`); poi le entità che il nome o la forma marcano come configurazione, e i loro seed in `db/data` (`<namespace>-<Entità>.csv`):
     ```bash
     CSN="${TMPDIR:-/tmp}/nova-$(basename "$PWD").csn.json"   # ridefiniscilo in ogni chiamata: la shell non lo conserva
     node -e "require('@sap/cds').load('*').then(m => require('fs').writeFileSync(process.argv[1], JSON.stringify(m)))" "$CSN"
     node -e 'const { definitions: d } = JSON.parse(require("fs").readFileSync(process.argv[1])); for (const [n, e] of Object.entries(d)) { if (e.kind !== "entity" || e.query || e.projection || /\.(texts|drafts)$/.test(n)) continue; const els = Object.keys(e.elements || {}), kv = els.some(k => /^(param|setting|config)?(value|val)$/i.test(k)); if (kv || /param|setting|config|customiz|tunable/i.test(n.split(".").pop())) console.log(n, "·", kv ? "chiave/valore" : "nome", "·", els.slice(0, 8).join(" ")) }' "$CSN"
     ```
     Il CLI `cds` c'è solo con `@sap/cds-dk`; senza, non usare `npx cds`: misurato, risolve un pacchetto npm omonimo che non è CAP.
   - `abap`: le tabelle di customizing (classe di consegna `C`: `<CONTFLAG>C</CONTFLAG>` nei `*.tabl.xml` di abapGit, o `SAPRead` del server MCP `nova-arc-1`), la loro superficie di manutenzione (in ABAP Cloud un oggetto di manutenzione della Business Configuration, nell'app *Custom Business Configurations*; on-premise vista di manutenzione, SM30 o attività IMG), i BC Set che ne consegnano il contenuto, i value help CDS (`@Consumption.valueHelpDefinition`) e le costanti di classi e interfacce.
   - Se non c'è una tabella chiave/valore, dillo e misura dove sta la superficie configurabile: entità di configurazione con campi propri, vocabolari chiusi (enum, schemi condivisi fra servizio e client), tabelle di default del fornitore. Trappola misurata su un prodotto reale: senza tabella di parametri, il confronto seed ↔ codice confrontava valori delle celle con identificatori del codice, senza vocabolario comune, e quasi tutti i suoi finding erano falsi. Confronta chiavi con letture di chiavi, e campi del modello con il codice che li valuta.
5. **Il gate esistente**, cercato dal nome del seed dei parametri (un gate che li controlla lo nomina): `git grep -l -F '<file del seed dei parametri>' -- scripts .github package.json`. Se c'è, eseguilo e chiedi *cosa* misura (trappola 1); poi misura comunque con la Fase 1: un gate a zero dove la misura trova orfani è un finding. Se non esiste, crearlo è il primo finding del rapporto.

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

Prima consulta, poi giudica. Usa le skill che il piano ha installato (le voci `items` del manifest); una skill della tabella che il piano non ha non è un errore: di' quale hai usato al suo posto, o `TOOL UNAVAILABLE`.

| Se guardi… | Skill del catalogo (categoria) |
|---|---|
| modello CDS, liste di codici, seed CSV, proiezioni dei parametri | `sap-cap-capire`, `cap-developer` (C07) |
| dove sta una costante (modello, servizio, bundle), anti-pattern CAP + Fiori elements | `sap-cap-best-practices` (C07) |
| tabelle di customizing, costanti, CDS di value help e di testo | `sap-abap`, `sap-abap-cds`, `explain-abap-code` (C08) |
| parametri che pilotano adapter, destinazioni e servizi remoti | `sap-btp-connectivity` (C09), `cap-add-remote-service` (C07) |
| parametri di sicurezza e segreti | `sap-dependency-security`, `security-review` (C13) |
| intervalli, finestre e tentativi dei job | `sap-btp-job-scheduling` (C16) |
| aiuti alla ricerca, filtri e form di modifica | `sap-fiori-app-development` (C05), `sap-fiori-guidelines` (C04) |
| testi scritti nel codice UI e bundle i18n | `ui5-best-practices` (C06) |
| lint che non vede i pattern applicativi; il gate e la sua prova | `fix-linter-blind-spots` (C14), `generate-cap-cds-test`, `generate-abap-unit-test` (C15), `sap-cap-ci-gates-pattern` (C16) |

Server MCP: `search_model` di `cap-js` per il modello compilato; `sap-docs` per i default dei servizi SAP, quando devi giudicare se un valore cablato è in realtà un default di prodotto; `nova-arc-1` (`SAPRead`, `SAPSearch`) per `abap`. Se uno strumento fallisce, prova l'istanza alternativa esposta nella sessione o dichiara `TOOL UNAVAILABLE`.

## Procedura

Cinque fasi, una sezione del rapporto ciascuna. Tieni la lista delle attività aggiornata a ogni fase.

### Fase 1 — Verifica bidirezionale e superficie di modifica

Tre direzioni, più una:

1. **seed → codice**: ogni parametro fornito ha un lettore. Altrimenti è un **orfano diretto**: l'amministratore crede di configurare, il codice ignora il valore.
2. **codice → seed**: ogni parametro letto ha il suo seed. Altrimenti è un **orfano inverso**: l'amministratore non vede il parametro e non sa di poterlo cambiare, il codice usa il default cablato.
3. **seed → superficie di modifica**: ogni parametro è raggiungibile da una schermata. Un parametro che nessun amministratore può raggiungere non è configurabile.
4. **valore → dominio**: un parametro enumerabile ha il suo elenco di valori ammessi.

`cap`, direzioni 1 e 2, con il seed e la colonna chiave misurati (e, se lo conosci, il nome della funzione che legge il customizing):

```bash
node - "<seed dei parametri>.csv" "<colonna chiave>" "<funzione lettore, facoltativa>" <<'EOF'
const fs = require('fs'), { execFileSync } = require('child_process')
const [seed, keyCol, reader] = process.argv.slice(2), esc = s => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&')
const t = fs.readFileSync(seed, 'utf8').replace(/\r\n/g, '\n'), sep = t.split('\n', 1)[0].includes(';') ? ';' : ','
const rows = []; let row = [], v = '', q = false                        // CSV con le virgolette, non per posizione
for (let i = 0; i <= t.length; i++) { const c = t[i]
  if (q) { if (c === '"' && t[i + 1] === '"') { v += c; i++ } else if (c === '"') q = false; else v += c; continue }
  if (c === '"') q = true; else if (c === sep) { row.push(v); v = '' }
  else if (c === '\n' || c === undefined) { if (row.length || v) { row.push(v); rows.push(row) } row = []; v = '' } else v += c }
const [head, ...data] = rows, k = head.indexOf(keyCol)
if (k < 0) { console.error(`colonna ${keyCol} assente dall'header di ${seed}`); process.exit(2) }
const keys = new Set(data.map(r => r[k])), bad = data.filter(r => r.length !== head.length).length
const odd = [...keys].filter(x => !/^[A-Z][A-Z0-9_]*$/.test(x))
const files = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n')    // codice del prodotto, senza test né strumenti
  .filter(f => /\.(js|ts|mjs|cjs)$/.test(f) && !/(^|\/)(gen|dist|node_modules|test|tests|__tests__|scripts|tools|docs|\.github)\/|\.(test|spec)\./.test(f))
const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1')
const acc = /(^|[^\w$.])([a-z_$][\w$]*)(?:\?\.|\.|\[['"])([A-Z][A-Z0-9_]{3,})(?![\w$])/g   // alias.CHIAVE, ancorato ai due lati
const aliases = new Set(); for (const m of src.matchAll(acc)) if (keys.has(m[3])) aliases.add(m[2])   // per prova
const byEvidence = aliases.size
if (reader) for (const m of src.matchAll(new RegExp(`(?:const|let|var)\\s+([a-z_$][\\w$]*)\\s*=\\s*\\(?\\s*(?:await\\s+)?${esc(reader)}`, 'g'))) aliases.add(m[1])
if (!aliases.size) { console.error('nessun alias derivato: la misura sarebbe vuota, mi fermo'); process.exit(2) }
const read = new Set(); for (const m of src.matchAll(acc)) if (aliases.has(m[2])) read.add(m[3])
const inverse = [...read].filter(x => !keys.has(x)).sort()
const forward = [...keys].filter(x => !new RegExp(`(^|[^\\w$])${esc(x)}(?![\\w$])`).test(src)).sort()
console.log(`seed: ${data.length} righe, ${bad} malformate, ${keys.size} chiavi, ${odd.length} fuori forma ${odd.slice(0, 5).join(' ')}`)
console.log(`alias: ${aliases.size} (${byEvidence} per prova) · ${[...aliases].sort().join(' ')}`)
console.log(`chiavi lette: ${read.size} · orfani inversi: ${inverse.length} ${inverse.join(' ')}`)
console.log(`orfani diretti: ${forward.length} ${forward.join(' ')}`)
process.exitCode = bad || inverse.length || forward.length ? 1 : 0
EOF
```

Esce con 1 sugli orfani: è già il gate che manca. Stampa i conteggi a ogni run invece di scriverli in un commento (misurato: un conteggio scritto a mano si è mosso di uno mentre il finding che lo citava era aperto). Verifica ogni orfano prima di riportarlo (`git grep -n -w '<CHIAVE>'`): un alias generico (`p`, `map`, `cfg`) che contiene anche altro produce falsi orfani inversi. La lettura per alias vede chiavi in maiuscolo (`MAX_ROWS`): se il seed ne ha molte «fuori forma», per quelle la direzione 2 si fa leggendo i lettori, ed è `NON VERIFICATO` finché non l'hai fatto.

Trappole misurate su un prodotto reale:

- **Gli alias si derivano, non si elencano.** La lista a mano degli alias divergeva nei due versi: una voce morta, una che non era un contenitore di parametri (una sezione di `cds.env`, il cui primo accesso in maiuscolo sarebbe diventato un falso orfano inverso), e tre chiavi reali fuori dal gate perché lette da un alias che nessuno aveva aggiunto. Punto cieco residuo: un lettore nuovo che legge solo chiavi non ancora seedate sfugge alla prova; lo prende la derivazione per assegnazione, se passi il lettore. Il rimedio è che il seed arrivi con il lettore, non un alias aggiunto a mano.
- **Una deroga è «questo valore non può essere letto dal codice misurato»**, non «il gate non ci arriva». Due volte sullo stesso elenco la deroga è sopravvissuta alla sua ragione: una copriva una chiave letta col nome sbagliato, che non arrivava mai all'adapter; l'altra è diventata un buco quando il valore è passato al canale previsto. Chi collega il lettore toglie la deroga nello stesso passaggio.
- **Colonne di configurazione, non solo chiavi.** Una colonna di un'entità di configurazione, esposta in un form di modifica, non era letta da nessun gestore (l'unico riferimento era la colonna di una `SELECT`): il gate chiave/valore non la vedeva. Estendi la direzione 1 alle colonne delle entità di configurazione del punto 4 del Contesto: `git grep -n -w '<colonna>' -- srv` deve trovare chi la valuta.

`cap`, direzione 3: ogni proiezione dell'entità dei parametri, con il suo filtro e l'app che la instrada:

```bash
CSN="${TMPDIR:-/tmp}/nova-$(basename "$PWD").csn.json"
node - "$CSN" '<entità dei parametri>' <<'EOF'
const fs = require('fs'), { execFileSync } = require('child_process')
const { definitions: d } = JSON.parse(fs.readFileSync(process.argv[2])), base = process.argv[3], routed = {}
for (const m of execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(f => /(^|\/)webapp\/manifest\.json$/.test(f)))
  for (const t of Object.values(JSON.parse(fs.readFileSync(m, 'utf8'))['sap.ui5']?.routing?.targets || {})) {
    const s = t.options?.settings || {}, set = (s.contextPath || s.entitySet || '').replace(/^\//, '')
    if (set) (routed[set] ??= new Set()).add(m.replace(/\/?webapp\/manifest\.json$/, '') || '.') }
const from = e => (e.query?.SELECT?.from || e.projection?.from)?.ref?.[0]
const root = n => { for (let i = 0; i < 10 && d[n] && from(d[n]); i++) n = from(d[n]); return n }
const show = w => w.map(t => t.list ? '(' + t.list.map(x => x.val).join(', ') + ')' : t.val ?? t.ref?.join('.') ?? t).join(' ')
for (const [n, e] of Object.entries(d)) {
  if (e.kind !== 'entity' || n === base || n.endsWith('.drafts') || root(n) !== base) continue
  const w = e.query?.SELECT?.where || e.projection?.where, apps = routed[n.split('.').pop()]
  console.log(`${n} · ${w ? 'filtro: ' + show(w) : 'nessun filtro'} · ${apps ? 'app: ' + [...apps].join(', ') : 'NESSUNA app la instrada'}`)
}
EOF
```

Trappola misurata su un prodotto reale, la direzione che il comando originale non copriva: il gate bidirezionale era verde e corretto, eppure due categorie di parametri non comparivano in nessuna delle proiezioni instradate nei manifest, cioè in nessuna schermata. Confronta i valori della colonna di raggruppamento del seed (categoria, area) con l'unione dei filtri delle proiezioni instradate.

Direzione 4: un parametro dal nome enumerabile (`*_MODE`, `*_TYPE`, `*_POLICY`, `*_STRATEGY`, `*_ADAPTER`, `*_PROVIDER`, `*_SOURCE`, `*_TRIGGER`) o che contiene un elenco di codici ha il suo dominio, derivato dalla lista di codici e non scritto a mano. Misurato: un parametro fatto di stati separati da virgola non aveva dominio, il validatore lo saltava, e un refuso disattivava la funzione in silenzio.

`abap`: il seed è il contenuto della tabella di customizing (BC Set, righe `TABU` in abapGit, o lette sul sistema con Nova ARC-1); le letture sono le `SELECT` su quella tabella con la chiave letterale o costante (`git grep -n -i -E 'from\s+<tabella>' -- src`); la superficie di modifica è l'oggetto di manutenzione del punto 4. Se il contenuto non è nel repository e Nova ARC-1 non lo legge, la direzione 1 è `NON VERIFICATO`.

Esempi. Orfano inverso: `const max = parseInt(params.MY_LIMIT, 10) || 100` con `MY_LIMIT` assente dal seed; correzione, la riga `MY_LIMIT;100;"<descrizione>";<CATEGORIA>`. Orfano diretto: `MY_DEAD_FLAG;false;"Vecchio flag mai collegato"` senza lettori; correzione, collegare il lettore o togliere la riga, con una decisione nel piano.

### Fase 2 — Decisioni cablate

Il criterio: **cambierebbe il cliente?** Se sì è customizing, se no è codice. Cerca soglie, limiti, percentuali, importi, giorni di conservazione, periodi e date di taglio, codici, ruoli che decidono (chi approva sopra una soglia), indirizzi e-mail, intervalli e tentativi dei job, testi.

```bash
X=(':!*.test.*' ':!*.spec.*')
git grep -n -E '([<>]=?|[!=]==?)\s*[0-9]{2,}\b' -- 'srv/*.[jt]s' 'app/*.[jt]s' "${X[@]}" \
  | grep -v -E '^[^:]+:[0-9]+:\s*(//|\*)|\.length|\.status\b|statusCode|HTTP|[<>]=?\s*(100|1000)\b|===?\s*[1-5][0-9][0-9]\b'   # A. soglie nei confronti
git grep -n -i -E '\b[a-z]\w*(days|hours|minutes|seconds|limit|max|min|threshold|tolerance|retention|timeout|interval|attempts|retries|percent|pct|amount)\s*:\s*[0-9]{2,}' -- 'srv/*.[jt]s' "${X[@]}"   # B. tabelle di politica
git grep -n -E '^\s*(export\s+)?const\s+[A-Z][A-Z0-9_]*(THRESHOLD|LIMIT|DAYS|HOURS|MINUTES|PCT|PERCENT|AMOUNT|TOLERANCE|RETENTION|GRACE|CUTOFF|WINDOW|MAX|MIN|ATTEMPTS|RETRIES|INTERVAL)[A-Z0-9_]*\s*(:[^=]+)?=\s*[0-9]' -- 'srv/*.[jt]s' "${X[@]}"   # C. costanti di politica
git grep -n -E 'get(UTC)?(Date|Day|Month|Hours)\(\)\s*[<>=!]=?\s*[0-9]+|[0-9]+\s*\*\s*24\s*\*\s*60|86400' -- 'srv/*.[jt]s' "${X[@]}"   # D. calendario e periodi
git grep -n -E "['\"\`][A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}['\"\`]|\.is\(\s*['\"][A-Za-z]+['\"]\s*\)" -- 'srv/*.[jt]s' 'app/*.[jt]s' "${X[@]}"   # E. e-mail e ruoli letterali
git grep -n -E '\{=[^}]*[<>]=?\s*[0-9]{2,}' -- 'app/*.xml'                                           # F. soglie nelle espressioni XML
git grep -n -E "(MessageBox\.[a-z]+|MessageToast\.show|req\.notify)\(\s*['\"\`]" -- 'srv/*.[jt]s' 'app/*.[jt]s' "${X[@]}"   # G. testi inline
```

Trappola misurata su un prodotto reale: una ricerca che pretende `if`, `case` o `===` sulla stessa riga del numero trovava solo costanti tecniche e mancava tutte le decisioni vere, che stavano in una **tabella di oggetti** (`overlapSeconds: 300`) senza un operatore in vista: per questo le ricerche B e C. Guarda anche il manifest (intervalli di date predefiniti, soglie delle card) e i timer della UI (`setTimeout` con millisecondi). I messaggi del servizio con testo letterale (`req.error`, `req.reject`) contali soltanto: il loro testo lo misura `/nova-text-polish`.

**H. Insiemi scritti a mano**, la classe di difetto più costosa: array di codici che copiano un insieme che esiste già (stati, categorie, tipi). Per ognuno: si può **derivare** dalla fonte? Si può **invertire** in denylist, così che l'elemento dimenticato cada nel caso sicuro? Altrimenti un **gate** lo confronta con la fonte nei due versi.

```bash
CSN="${TMPDIR:-/tmp}/nova-$(basename "$PWD").csn.json"
node - "$CSN" <<'EOF'
const fs = require('fs'), { execFileSync } = require('child_process')
const { definitions: d } = JSON.parse(fs.readFileSync(process.argv[2])), known = new Set()
for (const x of Object.values(d)) {                                          // i valori che il modello conosce
  for (const [k, v] of Object.entries(x.enum || {})) known.add(v.val ?? k)
  for (const el of Object.values(x.elements || {})) for (const [k, v] of Object.entries(el.enum || {})) known.add(v.val ?? k)
}
const tracked = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n')
for (const f of tracked.filter(f => /(^|\/)(db|data)\/.*\.csv$/.test(f)))                // e i codici dei seed
  for (const l of fs.readFileSync(f, 'utf8').split('\n').slice(1)) { const c = l.split(/[;,]/)[0].replace(/"/g, ''); if (c) known.add(c) }
for (const f of tracked.filter(f => /\.(js|ts|mjs|cjs)$/.test(f) && !/(^|\/)(gen|dist|test|tests|__tests__|scripts|tools)\/|\.(test|spec)\./.test(f))) {
  const src = fs.readFileSync(f, 'utf8')
  for (const m of src.matchAll(/\[\s*(['"][A-Z][A-Z0-9_]+['"]\s*(?:,\s*['"][A-Z][A-Z0-9_]+['"]\s*){2,}),?\s*\]/g)) {
    const items = m[1].match(/[A-Z][A-Z0-9_]+/g), unknown = items.filter(i => !known.has(i))
    if (unknown.length < items.length) console.log(`${f}:${src.slice(0, m.index).split('\n').length} · ${items.length} valori · ${unknown.length ? 'sconosciuti al modello: ' + unknown.join(' ') : 'copia di valori del modello: si può derivare?'}`)
  }
}
EOF
```

Un valore sconosciuto al modello è un fossile (uno stato rimosso, un valore di un'altra entità) o un vocabolario del framework (metodi HTTP, eventi CRUD: falsi positivi, dillo). Il controllo non vede un valore che appartiene a un'altra enumerazione del modello: per gli array che filtrano un campo, confronta con l'enumerazione di quel campo. Quando una lista di codici non ha colonne da cui derivare (attivo, terminale), la correzione è aggiungerle alla lista e derivare, con un gate che diventa rosso se la costante ricompare.

**Falsi positivi**, da declassare ciascuno con la sua prova (il commento che lo dichiara, la riga che lo usa): confini di sicurezza (limiti di dimensione di un upload: superficie di un attacco di negazione del servizio, non un parametro), codici e intervalli HTTP, `.length` e `substring`, TTL di cache e di lock infrastrutturali, invarianti (percentuale ≤ 100, mese ≤ 12), intervalli di rete, configurazione di deploy dichiarata come tale, un controllo di autorizzazione (`req.user.is('<ruolo>')` in una guardia: lo misura `/nova-security-matrix`), e la costante `DEFAULT_*` che fa da ripiego a un parametro letto (è il suo default documentato: verifica in Fase 1 che il parametro esista).

Esempi. `if (riskScore >= 75)` è una decisione del cliente: parametro `<AREA>.HIGH_SCORE_THRESHOLD`. `if (now.getDate() <= 5)` in un job che sceglie il periodo è un taglio di calendario: parametro dei giorni di tolleranza. `MessageToast.show("Operazione completata")` va nel bundle: `getText("msg.done")`. La stessa finestra scritta due volte in due notazioni (`600000` e `10 * 60 * 1000`) non è customizing: è una sola costante tecnica.

`abap`: `CONSTANTS` nelle classi e nelle interfacce, letterali in `IF`, `CASE` e `WHERE` (`git grep -n -i -E "(\bif\b|\bwhen\b|\bwhere\b|\band\b).*(=|<>|>=?|<=?|\b(eq|ne|gt|ge|lt|le)\b)\s*'?[0-9]{2,}'?" -- src ':!*.testclasses.abap'`), unità organizzative e utenti scritti come letterali, e-mail, `MESSAGE '<testo>'` con testo letterale invece della classe di messaggi.

### Fase 3 — Copertura dei controlli configurabili

Solo se il prodotto ha un catalogo di controlli configurabili (codice, gravità, attivo; la matrice completa la misura `/nova-check-matrix`). Ogni codice attivo deve avere un punto di sollevamento nel codice, o è un **controllo fantasma**: l'amministratore ne configura gravità, deroga e motivazione, e il runtime non lo solleva mai. Senza catalogo, scrivilo in una riga: la fase non si applica.

```bash
for c in <codici attivi del catalogo>; do printf '%-30s citato nel servizio: %s · test: %s\n' "$c" \
  "$(git grep -l -w "$c" -- srv ':!*.test.*' | wc -l)" "$(git grep -l -w "$c" -- test tests '*.test.*' | wc -l)"; done
```

Trappole misurate su un prodotto reale: il seed letto per posizione perdeva la riga con una virgola in una descrizione, e il conteggio restava «tutti coperti» perché la riga persa non entrava nemmeno nel totale (stampa «attivi su righe lette»; una lettura che produce zero righe è un verde vuoto e fallisce). Un codice citato solo come ancora di una regola non è sollevabile: stampa citati e sollevabili separati. E il registro che decide dove si mostra ogni controllo va verificato anche lui: un controllo sollevato e assente dal registro non compare dove l'utente lo cerca.

`abap`: i numeri della classe di messaggi usata dai controlli; un numero che nessuna validazione solleva (`new_message( id = '<classe>' number = '<nnn>'`, `MESSAGE e<nnn>(<classe>)`) è un controllo fantasma, un messaggio sollevato con un numero che la classe non ha è l'orfano inverso.

### Fase 4 — Doppia sorgente

Un valore letto sia dal customizing sia dall'ambiente, senza una precedenza dichiarata, è un difetto che si vede solo in produzione. Misura le letture dell'ambiente in tutte e tre le forme:

```bash
git grep -h -o -E "process\.env(\.[A-Z0-9_]+|\[['\"][A-Z0-9_]+['\"]\])" -- srv app ':!*.test.*' | grep -o -E '[A-Z][A-Z0-9_]{2,}' | sort | uniq -c   # 1. dirette
git grep -n -E "process\.env\[\s*[a-z_\$][A-Za-z0-9_\$]*\s*\]" -- srv ':!*.test.*'   # 2. un helper indicizza l'ambiente: le sue chiamate con un nome letterale sono letture
git grep -h -o -E "cds\.env\.[a-zA-Z0-9_]+" -- srv ':!*.test.*' | grep -v -E "cds\.env\.(requires|features|profiles?|build|sql|hana|odata|log|i18n|folders|server|fiori|cdsc|query|protocols|env|effective|for)\b" | sort | uniq -c   # 3. sezioni proprie del progetto
```

Trappola misurata su un prodotto reale: la ricerca guardava solo `process.env.X`, la forma che un modulo testabile evita di proposito; le tabelle di nomi lette attraverso una mappa `env` iniettata e i nomi passati a un helper erano invisibili, e la prima forma vedeva una piccola parte delle variabili di customizing. Per ogni valore letto dall'ambiente chiediti se è impostabile anche dal customizing: se sì, nomina la precedenza e dove è applicata. I descrittori di deploy (`mta.yaml`, valori Helm, `.env`) sono la seconda sorgente: confrontali con i parametri. Escludi, dichiarandolo, gli interruttori di deploy (`NODE_ENV`, `CDS_ENV`, `PORT`, `HOSTNAME`, `VCAP_SERVICES`, `VCAP_APPLICATION`). Due casi sembrano finding e non lo sono: una fixture ostile dei test (un letterale che il parser deve rifiutare) e una costante che è il default documentato di una funzione che legge la configurazione, con il test che lo prova.

Factory di adapter, solo se il prodotto ne ha (file che istanziano implementazioni alternative in base a un valore: `git grep -n -E "new [A-Z]\w*(Adapter|Client|Provider|Strategy)\(" -- srv`): la precedenza canonica è parametro → `cds.env` → variabile d'ambiente → default, in un solo punto; un factory che non legge il parametro non è guidato dal customizing. Il dominio di un parametro che sceglie un adapter vive spesso in tre posti (i valori ammessi, la UI che lo modifica, lo `switch` del factory): misurato, un gate ne confrontava due, e il terzo divergeva. Se non ci sono factory, la parte si dichiara non applicabile.

`abap`: le variabili d'ambiente non esistono e la parte ambiente non si applica; l'analogo è un valore letto da una tabella di customizing e, in mancanza, da una costante, senza una precedenza dichiarata.

### Fase 5 — Riferimenti ai dati anagrafici, nei filtri e nei form

Ogni campo che rimanda a un dato anagrafico (lista di codici, catalogo del processo, anagrafica SAP, tabella di configurazione, oggetto di costo) ha un aiuto alla ricerca nella barra dei filtri (`UI.SelectionFields`) e nei form di inserimento e modifica (`UI.FieldGroup`, `UI.LineItem` modificabile): un elenco leggibile, con integrità referenziale, invece del testo libero.

`cap`: misura sull'EDMX che la UI riceve, non sui sorgenti. Così conti anche l'aiuto scritto sull'associazione (CAP lo porta sulla chiave esterna `<associazione>_ID`: misurato) e quello che CAP genera da solo per le associazioni verso entità `@cds.odata.valuelist`, come le liste di codici di `@sap/cds/common`; sui sorgenti, entrambi darebbero falsi positivi.

```bash
node - <<'EOF'
const cds = require('@sap/cds')
cds.load('*').then(m => {
  for (const s of Object.keys(m.definitions).filter(n => m.definitions[n].kind === 'service')) {
    let x; try { x = cds.compile.to.edmx(m, { service: s }) } catch { continue }
    const ns = x.match(/<Schema Namespace="([^"]+)"/)?.[1], ann = {}, type = {}, keys = {}, draft = new Set()
    for (const [, et, body] of x.matchAll(/<EntityType Name="([^"]+)"[^>]*>([\s\S]*?)<\/EntityType>/g)) {
      for (const [, p, ty] of body.matchAll(/<Property Name="([^"]+)" Type="([^"]+)"/g)) type[`${ns}.${et}/${p}`] = ty
      keys[`${ns}.${et}`] = [...body.matchAll(/<PropertyRef Name="([^"]+)"/g)].map(k => k[1])
      if (/Name="IsActiveEntity"/.test(body)) draft.add(`${ns}.${et}`)
    }
    for (const [, t, b] of x.matchAll(/<Annotations Target="([^"]+)">([\s\S]*?)<\/Annotations>/g)) ann[t] = (ann[t] || '') + b
    const check = (t, p, where) => {
      const own = ann[`${t}/${p}`] || '', ty = type[`${t}/${p}`] || ''
      if (!/^Edm\.(String|Guid)$/.test(ty) || keys[t]?.includes(p) || p === 'IsActiveEntity') return
      if (/Term="(Common\.ValueList(References|Mapping)?|Core\.(Computed|Immutable))"/.test(own)) return
      if (/ValueListWithFixedValues/.test(own) && /Validation\.AllowedValues/.test(own)) return   // tendina dai valori dell'enum
      console.log(`${where} · ${t}/${p}${/Term="Common\.Text"/.test(own) ? '' : ' · senza Common.Text'}`)
    }
    for (const [t, b] of Object.entries(ann)) {
      const sf = b.match(/<Annotation Term="UI\.SelectionFields">([\s\S]*?)<\/Annotation>/)
      if (sf) for (const [, p] of sf[1].matchAll(/<PropertyPath>([^<]+)<\/PropertyPath>/g)) check(t, p, 'filtro')
      if (draft.has(t)) for (const [, p] of b.matchAll(/<PropertyValue Property="Value" Path="([^"/]+)"/g)) check(t, p, 'modifica')
    }
  }
})
EOF
```

Ne escono i campi stringa senza aiuto alla ricerca, esclusa la chiave dell'entità stessa (filtrare una lista di codici per il suo codice non è un rimando). Un'enumerazione con `@assert.range` arriva nell'EDMX come `Validation.AllowedValues`, e con `@Common.ValueListWithFixedValues` diventa una tendina (misurato su un prodotto reale): lo script la conta come aiuto presente. Per ogni campo rimasto decidi con queste due tabelle:

| Nome o forma del campo | Dato anagrafico probabile |
|---|---|
| `*Status*`, `*State*`, `*Type*`, `*Category*`, `*Kind*`, `*Severity*`, `*Priority*`, `*Level*` | la lista di codici del dominio |
| `<associazione>_ID`, `<associazione>_code` | l'entità destinazione dell'associazione |
| `*Role*`, `*Approver*`, `*Step*`, `*Phase*`, `*Check*`, `*Rule*` | ruoli e catalogo del processo |
| `*Currency*`, `*Country*`, `*Language*`, `*Unit*` | `sap.common` o l'anagrafica SAP |
| codice società, organizzazione, stabilimento, centro di costo, conto, ordine interno, elemento WBS, partner, fornitore, cliente, materiale | anagrafica S/4HANA, da un servizio remoto su API rilasciate |
| il campo di `TENANT_SCOPE_FIELD` | l'anagrafica dell'ambito |
| `*Mode*`, `*Policy*`, `*Strategy*`, `*Adapter*`, il valore di un parametro | il dominio del parametro (Fase 1, direzione 4) |

| Testo libero legittimo: non segnalare |
|---|
| descrittivi: `Description`, `Name`, `Notes`, `Comment`, `Justification`, `Reason` |
| identificativi esterni naturali: numeri di documento di terzi, identificativi fiscali, IBAN, riferimenti del mittente (arrivano dall'esterno, non si scelgono) |
| importi, quantità, percentuali, punteggi; date e timestamp; chiavi tecniche gestite dal framework; nomi di file, percorsi, URL |

Gravità: **P1** su un filtro (l'utente digita un codice sbagliato e ottiene una lista vuota senza spiegazione), **P2** su un form di modifica (dati incoerenti: il confronto a runtime fallisce), **P3** solo in visualizzazione.

Poi, per ogni aiuto alla ricerca esistente:

- **filtri dipendenti**: dove il dominio va ristretto (voci attive, l'ambito del padre), `Common.ValueListParameterIn` o `Common.ValueListParameterConstant`;
- **testo leggibile**: `Common.Text` con `UI.TextArrangement: #TextOnly` su ogni chiave esterna che altrimenti mostra l'identificativo grezzo;
- **copertura della lista di codici.** Trappola misurata, dal metodo: un valore che la lista non contiene mostra una cella **vuota**, non il codice grezzo, peggio del problema che la lista risolve. E su un prodotto reale enumerazione (`@assert.range`) e lista di codici agganciata divergevano nei due versi: un valore scritto con un `INSERT` a livello di database, che salta `@assert.range`, stava nel seed ma non nell'enumerazione, così il database conteneva un valore che il contratto OData dichiarava impossibile. Confronta enumerazione ⊆ lista e lista ⊆ enumerazione. Uno stato visibile all'utente è una lista di codici con il suo seed, non un'enumerazione di stringhe: con la sola enumerazione Fiori elements mostra il valore tecnico.

`abap`: `@Consumption.valueHelpDefinition` sui campi della vista di proiezione (`*.ddls.asddls`), `@UI.selectionField` e i campi dei form nelle metadata extension (`*.ddlx.asddlxs`), `@ObjectModel.text.element` con `@UI.textArrangement: #TEXT_ONLY`, `@ObjectModel.resultSet.sizeCategory: #XS` sulla vista del value help per un elenco a tendina, `useForValidation: true` per rifiutare un valore fuori elenco, i valori fissi del dominio. Meglio ancora, la stessa lettura dello script sopra sul `$metadata` del servizio pubblicato.

Esempi. Filtro (P1): `UI.SelectionFields: [ department_ID, status_code ]` con `department_ID` senza aiuto, mentre i reparti esistono come entità: l'amministratore digita un codice sbagliato, la lista è vuota. Form (P2): `approverRole : String(50)` libero mentre i ruoli del processo sono un catalogo: tre amministratori scrivono lo stesso ruolo in tre modi e l'instradamento fallisce a runtime. Falso positivo: `description : String(500)`, `iban : String(34)`, `amount : Decimal(15,2)`, testo libero legittimo.

## Correzioni (`fix`)

- Mai sul ramo di default: un ramo dedicato, con la convenzione del profilo (`BRANCH_CONVENTION`).
- Mai file già modificati da altri, salvo richiesta esplicita.
- Solo quick win: impatto locale e reversibile, pochi file, nessuna migrazione di dati, nessun contratto di servizio nuovo, nessuna decisione di prodotto (ruoli, separazione dei compiti, stati del processo), nessuna credenziale reale.
- Correzioni in parallelo solo su file disgiunti: si raggruppa per proprietario del file, non per tema.
- Ogni finding chiuso porta il test o il gate che lo tiene chiuso, con la prova di sensibilità.
- Test e compilazione mirati, commit con il trailer del profilo, push e pull request. Niente `[skip ci]`.

Qui, in più, sono sicure due sole correzioni:

1. **Il seed di un orfano inverso**: una riga con il default che il codice usa già, una descrizione neutra e la categoria del modulo che la legge; un commit per seed (`chore(seed): add <CHIAVE> for inverse-orphan fix`).
2. **L'aiuto alla ricerca su un filtro**: `@Common.ValueList` con il `CollectionPath` giusto, più `Common.Text` e `TextArrangement`, scritto sull'associazione; solo se l'EDMX non ne ha già uno, perché un aiuto duplicato (sull'entità e sulla proiezione) manda in errore il filtro («Invalid property definition»: misurato). Un commit per annotazione (`feat(masterdata): add ValueList on <Entità>.<campo>`).

Mai in `fix`: togliere un orfano diretto (può essere un lettore sfuggito o una funzione da collegare: revisione semantica), correggere una decisione cablata (è logica), aggiungere aiuti ai form di modifica (cardinalità e filtri dipendenti possono rompere la modifica). Dopo le correzioni rimisura Fase 1 e Fase 5: zero orfani, zero filtri senza aiuto. Se il gate bidirezionale manca, proponilo: lo script della Fase 1 esce già con 1 sugli orfani; cablalo nella pipeline con la prova di sensibilità (un seed senza lettore e una lettura senza seed costruiti nel test, con il testo atteso). Se lo scrivi in shell: con `set -euo pipefail` un `grep` senza risultati termina lo script prima del messaggio (misurato: «gate rotto» e «lettore rinominato» davano lo stesso log vuoto), quindi `|| true` sulle derivazioni e un errore esplicito se l'insieme derivato è vuoto; e niente `awk -v FPAT`, che mawk e l'awk di macOS non hanno. `abap`: si scrive con Nova ARC-1 solo se il playbook ha abilitato le scritture; altrimenti il diff va nel piano.

## Esito

Il rapporto si chiama `<aaaa-mm-gg>-nova-enforce-customizing[-<ambito>].md` e ha queste sezioni:

1. **Sintesi**: orfani inversi, orfani diretti, parametri irraggiungibili o senza dominio, decisioni cablate (per tipo), insiemi scritti a mano, riferimenti anagrafici senza aiuto (filtri, form, senza testo), controlli fantasma (citati e sollevabili), doppie sorgenti; ognuno con `PASSA`, `FALLISCE` o `NON VERIFICATO`.
2. **Orfani inversi**: | Chiave | file:riga | Default usato | Categoria proposta |
3. **Orfani diretti**: | Chiave | riga del seed | Verifica (`git grep`) | Azione: collegare un lettore o togliere il seed |
4. **Superficie di modifica**: categorie e parametri che nessuna app raggiunge, parametri enumerabili senza dominio.
5. **Decisioni cablate e insiemi a mano**: | file:riga | Pattern | Tipo | Gravità | Correzione proposta |
6. **Dati anagrafici senza aiuto alla ricerca**: | Entità.campo | Posizione (filtro, modifica, testata) | file:riga | Dato anagrafico | Gravità | Correzione |
7. **Controlli fantasma e doppie sorgenti**, o perché non si applicano.
8. **Falsi positivi declassati**, ognuno con la sua prova.
9. **Piano di correzione**, con il diff proposto. Per esempio:
   ```diff
   - if (riskScore >= 75) escalate(row)
   + const HIGH_SCORE_DEFAULT = 75                                  // lo stesso default, anche nel seed
   + const params = await <lettore>('<CATEGORIA>', <ambito>)        // il lettore misurato in Fase 1
   + const limit = Number.parseInt(params.HIGH_SCORE_THRESHOLD, 10)
   + if (riskScore >= (Number.isFinite(limit) && limit > 0 ? limit : HIGH_SCORE_DEFAULT)) escalate(row)
   ```
   ```cds
   annotate AdminService.Requests with {
     department @Common.ValueList: { CollectionPath: 'Departments', Parameters: [
                  { $Type: 'Common.ValueListParameterInOut', LocalDataProperty: department_ID, ValueListProperty: 'ID' },
                  { $Type: 'Common.ValueListParameterDisplayOnly', ValueListProperty: 'name' } ] }
                @Common.Text: department.name @Common.TextArrangement: #TextOnly;
   };
   ```
   Per un elenco corto, `@Common.ValueListWithFixedValues` lo rende una tendina.
10. **Verifiche**: i gate eseguiti con l'esito (la misura della Fase 1, il modello che compila, gli script `lint*` e `test*` del progetto che esistono). **Rischio residuo**: ciò che le misure non vedono, dichiarato.

Poi, sempre:

- **Rapporto** in `AUDIT_DIR/<aaaa-mm-gg>-<nome-del-comando>.md`, nella lingua `REPORT_LANG`, con `file:riga` come link. Ogni finding ha cinque parti: dove (`file:riga` o il comando che l'ha prodotto), impatto su un utente o su un dato, evidenza (l'output, il numero, la riga), azione, quick win sì/no.
- **Registro dei pendenti** (`PENDING_REGISTER`): i finding già registrati cambiano stato (`Chiuso`, `Ancora aperto`, `Parzialmente corretto`, `Superato`, `Rinviato`) con l'evidenza; i nuovi si aggiungono. Non si cancella niente.
- **Costo**: tempo per fase, cosa non è stato eseguito e perché.
- **Playbook**: se il comando gira per un passo del playbook NOVA, chiudilo solo se l'esito lo consente, con `node .claude/nova/install.mjs done <PASSO> --evidence "<rapporto>: <esito in una riga>"`. Con finding bloccanti aperti il passo resta aperto.

Qui il passo è `CUSTOMIZING_CHECK` e sono bloccanti i P1. Se il team decide di non eseguirlo, il passo facoltativo si salta con `node .claude/nova/install.mjs skip CUSTOMIZING_CHECK --reason "<perché>"`, non si chiude con `done`.

## Regole

- **Mai modificare una riga di seed esistente**: rinominare o cancellare una chiave è una modifica incompatibile per le installazioni che la usano. Solo aggiunte; una chiave morta si toglie con una decisione nel piano.
- **Mai disattivare il gate bidirezionale**, né farlo passare con una deroga: la deroga vale solo per un valore che il codice misurato non può leggere, e muore con la sua ragione.
- **Nessun falso positivo spedito**: ogni decisione cablata segnalata passa il criterio «cambierebbe il cliente?», ogni campo anagrafico segnalato non è testo libero legittimo, ogni orfano è verificato con `git grep` prima del rapporto.
- **I riferimenti anagrafici hanno un aiuto alla ricerca almeno sui filtri.** Nei form di modifica è raccomandato, ma può chiedere filtri dipendenti dal contesto: revisione manuale, non `fix`.
- **Gli insiemi si derivano**: alias, chiavi, categorie, domini e valori escono dal seed, dal modello e dal codice a ogni run, mai da un elenco scritto qui o copiato dal rapporto precedente.
- **Il primo run su un repository è una taratura**: aspettati falsi positivi dalle ricerche della Fase 2, restringile e scrivi nel rapporto come, invece di correggere il codice su un riscontro non verificato.
