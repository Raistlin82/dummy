# Migrare un prodotto sul motore comune

Nova ALM Bridge e Nova ArchiveLink Gateway hanno ciascuno i propri generatori, copiati e adattati (2026-10-17 →
2026-10-28). La migrazione li sostituisce con un `store-materials.json` e questa skill. Si fa **nel repository del
prodotto**, su un ramo, con la sua pull request: questo documento dice come, non la esegue.

## Passi comuni

1. **La skill nel progetto**: dal piano dello sviluppo (`STORE_MATERIALS`, `node .claude/nova/install.mjs apply`), o dal
   plugin `nova-sap-store-materials` del marketplace `nova`. Poi, una volta, `npm ci --ignore-scripts` nella cartella
   della skill.
2. **Il file dati**: `node <skill>/scripts/store-materials.mjs init --data docs/store-listing/store-materials.json`, poi:
   - `walkthrough.steps` e `walkthrough.trace` con lo strumento di migrazione, che legge solo i due array del vecchio
     script, mai lo esegue:
     ```sh
     node <skill>/scripts/migrate-walkthrough.mjs <vecchio build-walkthrough.mjs> > /tmp/walkthrough.json
     ```
     e si incollano `steps`, `trace.rows`, `parts`, `anchorWidth`, `markerPlacement`, `markerSize` nella sezione
     `walkthrough`;
   - copertina, pagina della soluzione, pagina di setup e riquadro *Not shown* sono HTML nei vecchi script: il loro
     testo va in `walkthrough.cover`, `walkthrough.solution` (+ `sapSolutions` per la tabella), `walkthrough.setup`
     (blocchi `h`, `p`, `small`, `table`, `list`, `steps`, `box`), `walkthrough.notShown`;
   - i testi dei PDF di marketing vengono dai `.dc.html` (`docs/marketing/src/`) e dalla tabella `DATA` di
     `scripts/render-marketing.mjs`: vanno in `marketing.brief.page1/page2`, `marketing.architecture`,
     `marketing.security`. L'architettura non è più posizionata a mano: è una griglia di corsie (`lanes`), frecce
     (`flows`) e una riga in alto (`top`);
   - copiati i testi, nessuna frase deve essersi persa per strada:
     ```sh
     node <skill>/scripts/store-materials.mjs compare --data docs/store-listing/store-materials.json \
       --sources scripts/build-walkthrough.mjs,scripts/render-marketing.mjs,docs/marketing/src
     ```
     elenca le frasi dei vecchi generatori che il file dati non ha parola per parola: *lost* (sparita) o *changed* (con
     la frase più vicina). Ogni differenza resta solo se è voluta (un testo corretto, una funzione che non c'è più);
   - i deck in `decks.overview` e `decks.technical`, una voce per slide (`cover`, `bullets`, `cards`, `steps`,
     `table`, `image`, `closing`);
   - `store.listing` e `store.uploads` dal listing che si sta preparando; `checks.personalNames` con i nomi delle persone
     del progetto e dei semi di prova.
3. **Verifica**: `validate`, poi `all`. Ogni rifiuto di `walkthrough` nomina il marker e una posizione libera; il
   controllo Store nomina la frase. Si guardano tutte le anteprime.
4. **Pulizia**, nella stessa pull request: si tolgono i generatori copiati (`build-walkthrough.mjs`,
   `render-marketing.mjs`, `docs/marketing/src/` con `ds/` e `fonts/`), lo script npm `report:marketing`, e i README
   delle cartelle dei materiali che il prodotto ha (per esempio `docs/store-listing/README.md`,
   `docs/marketing/README.md`, `docs/presentazioni/README.md`) rimandano a questa skill; se non ne ha, ne basta uno in
   `docs/store-listing/README.md`. `.store-materials/` va nel `.gitignore`.
5. **La verità interna resta nel README** del prodotto: cosa il documento non mostra e perché (per ALM Bridge i record
   di Cloud ALM non raccolti da account Boomi o MuleSoft vivi e le schermate 12 e 13 del runbook; per ArchiveLink
   SAP S/4HANA, l'acquisizione, SharePoint e l'installazione su SAP BTP).

## Nova ALM Bridge (`Raistlin82/nova-alm-bridge`)

L'esempio completo è `example.nova-alm-bridge.store-materials.json`, pensato per stare in
`docs/store-listing/store-materials.json`.

**È una fotografia del 2026-10-28, non il testo da pubblicare.** Il prodotto è andato avanti dopo: dal 2026-10-30 (commit
aa45498 di nova-alm-bridge, ARCH-04) dice «subaccount creato da Key2» e «Work Zone o link diretto» dove l'esempio dice
ancora «launchpad» del cliente, e i «never» e lo «still open» del passo 5 sono già riscritti. Alla migrazione i testi si
rileggono dai sorgenti di `main` del prodotto (i suoi generatori di allora e il README), non da questo file: l'esempio
serve per la struttura, i marker e le misure. Lo stesso vale per la tabella qui sotto, che confronta con i PDF di quella
data.

Si prova senza toccare il repository:

```sh
node <skill>/scripts/store-materials.mjs all \
  --data <skill>/references/example.nova-alm-bridge.store-materials.json \
  --base <clone di nova-alm-bridge>/docs/store-listing --out /tmp/alm/pdf --preview /tmp/alm/preview
```

Cosa cambia rispetto ai PDF attuali (2026-10-28):

| Dove | Prima | Dopo | Perché |
|---|---|---|---|
| Walkthrough, marker | step 1 (1, 2), step 2 (3, 4), step 4 (3, 6), step 12 (4, 6), step 13 (2) | spostati di pochi pixel, sulla posizione libera che il controllo suggerisce | cerchi sovrapposti o sopra il testo (il 2 del passo 1 copriva «Environment») |
| Walkthrough, peso | 3,8 MB | 2,6 MB | screenshot ridotti a 1600 px: il campo *Solution Demo* prende al massimo 4 MB |
| Walkthrough, testi | «never reports into the production view», «never in this app», «never sits in the business traffic», «Monitoring data never passes through Key2», «Business traffic is never proxied» | «reports only into the test view», «not in this app», «stays outside the business traffic», «goes … straight to SAP Cloud ALM, without passing through Key2», «is not proxied» | regola di contenuto: «never» |
| Brief, architecture, security | «never map a field», «Never business payloads, never secrets», «never proxied», «never transits», «never reaches», «never the credential», «never runs as code», «never from data» | stesse garanzie in positivo | idem |
| Brief, architettura | artboard disegnati a mano sul canvas | stessa grafica Key2Business, generata dai dati | motore unico |
| Deck | non c'erano | overview (8 slide) e technical (7), dai testi già nei materiali | richiesta 3 |

Da guardare prima della pubblicazione, non toccato dalla migrazione: gli screenshot 01-08 mostrano l'avatar del
demo user («DU») nella barra della shell; lo step 5 parla di versioni di adapter «whose verification is still open».

## Nova ArchiveLink Gateway (`Raistlin82/nova-archivelink-gateway`)

- Il walkthrough usa screenshot 1600 × 900 e marker al **centro** del cerchio, di 16 px: `migrate-walkthrough.mjs` lo
  riconosce da `const SIZE` e scrive `anchorWidth: 1600`, `markerPlacement: "centre"`, `markerSize: 16`. Così le
  coordinate restano quelle misurate il 2026-10-28 e i 17 passi si generano senza toccarle (provato con il motore).
  Passare a `left-of-anchor` è facoltativo: le ancore andrebbero rimisurate.
- Gli screenshot vengono da `amministrazione/scripts/scatta-schermate.js`: i suoi controlli (parole italiane,
  etichette, istanti ISO, nomi, popover) sono quelli di `scripts/lib/screenshot-guard.mjs`; lo script può importarli
  (`await import(...)` da CommonJS) invece di tenerne una copia, e chiamare `blank(page)` per l'icona utente della
  shell.
- I deck (`docs/presentazioni/`) sono stati generati con PptxGenJS fuori dal repository e corretti a mano, con il PDF
  esportato da LibreOffice: vanno trascritti in `decks.overview` e `decks.technical` (21 slide ciascuno; tabelle,
  passi e schede hanno il loro tipo di slide). Il PDF si rigenera con lo stesso LibreOffice.
- Il controllo Store sui PDF attuali di ArchiveLink è rosso: «never» nel walkthrough, nel security and trust,
  nell'architettura e nei due deck, e «to be confirmed» due volte nel deck overview (la slide dei costi: «figures to be
  confirmed with SAP»). Vanno riscritti con la stessa regola; la slide dei costi, che è una stima di
  implementazione, si delimita con la sua fonte e la data dei listini (SAP Discovery Center, 13/10/2026) senza
  «to be confirmed», o resta fuori dal deck pubblicato.
