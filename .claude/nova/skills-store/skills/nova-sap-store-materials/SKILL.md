---
name: nova-sap-store-materials
description: "Materiali per pubblicare un prodotto NOVA sullo SAP Store, da un solo file dati del prodotto (store-materials.json) e dagli screenshot veri dell'applicazione: il walkthrough annotato in PDF che SAP accetta al posto del video demo (marker numerati controllati sui pixel, legenda, pagina dei componenti SAP, tracciamento), i tre PDF di marketing sul design system Key2Business (solution brief 2 A4, architecture 1 A4 orizzontale, security and trust 1 A4), i deck overview e technical (PPTX con PptxGenJS, PDF con LibreOffice) e il controllo Store finale, rosso con i motivi: limiti dei campi SAP Store, parole di immaturità, dati personali, dimensioni delle immagini. PDF da HTML con Playwright e il Chromium di sistema, senza rete. Usala al passo STORE_MATERIALS, prima di STORE_READINESS, quando l'utente chiede walkthrough, brochure, solution brief, deck o materiali per lo SAP Store, o per migrare un prodotto che ha i suoi generatori copiati."
---

# Materiali per lo SAP Store

Un solo motore per tutti i prodotti: i generatori stanno in questa skill e leggono il file dati del prodotto. Il progetto tiene solo **dati e screenshot**:

```
docs/store-listing/
  store-materials.json     # testi, step con i marker, componenti SAP, tracciamento, contatti, listing, controlli
  screenshots/             # screenshot veri dell'app, in inglese, con dati dimostrativi
  pdf/                     # ciò che il motore scrive (walkthrough, 3 PDF di marketing, deck)
```

| Comando (`node <skill>/scripts/store-materials.mjs …`) | Cosa fa |
|---|---|
| `init --data docs/store-listing/store-materials.json` | scrive il modello di partenza (`templates/store-materials.json`) |
| `validate` | il JSON contro lo schema (`references/store-materials.schema.json`), i file che nomina, i marker dentro l'immagine |
| `walkthrough` | il walkthrough annotato: si rifiuta di scriverlo se due marker si toccano, se un marker copre testo o un bottone, se una pagina sborda nel piè di pagina; per ogni marker in errore suggerisce la posizione libera più vicina |
| `marketing` | solution brief, architecture, security and trust; si rifiuta se un testo non entra nella pagina |
| `deck` | overview e technical, PPTX e PDF |
| `diagrams` | dopo lo script del progetto che traduce i diagrammi (`translate-diagrams.py`), le ricevute dei diagrammi Store di `diagrams` in store-materials.json: hash della sorgente e dell'output |
| `check` | il controllo Store: esce con 1 e i motivi, oppure verde |
| `all` | tutto in ordine, fermandosi a `validate` rosso |
| `compare --sources <dir o file>[,...]` | le frasi dei vecchi generatori del prodotto (script, `.dc.html`) che `store-materials.json` non ha parola per parola: perse, o cambiate con la frase più vicina. Per la migrazione; uscita 1 se ce ne sono |
| `selftest` | i test del motore, senza browser |

**Un walkthrough da solo.** Un file dati senza la sezione `marketing` (e senza `store` e `decks`) descrive solo il walkthrough, per esempio il materiale di una funzione e non un listing: `all` esegue `validate` e `walkthrough`, e `marketing`, `deck` e `check` si rifiutano con il motivo. Esempio: `docs/materiale/walkthrough/programmi-codice-custom/` del repository NOVA.

**Brand.** Il tema è quello di tutti i documenti per il cliente e il mercato: `docs/brand/brand.json` del repository (chiave BRAND del profilo NOVA; `logoOnDark`, `mark`, `pattern`, `legal`, `colors`), trovato risalendo dalla cartella del file dati fino alla radice del repository, oppure `--brand <dir>`. Le chiavi e le regole sono quelle delle guide di nova-wolf (un colore sconosciuto o un logo non PNG sono errori); i colori chiari (`accentText`, `ink`, `muted`, `rule`) colorano le pagine bianche del walkthrough. Senza, il design system Key2Business della skill; per usarlo anche nelle guide, il kit `assets/key2business/assets/` (con `brand.json` e il logo per carta bianca) si copia in `docs/brand/`. La copertina del walkthrough è scura con logo e pattern; ogni pagina ha marchio e ragione sociale nel piede; marketing e deck prendono logo, marchio, pattern e colori dallo stesso file. Il controllo Store verifica il logo sulla prima pagina e la ragione sociale (o il nome del vendor) in ogni pagina dei PDF del motore.

Opzioni: `--data <file>` (default `store-materials.json` nella cartella corrente), `--brand <dir>` (la cartella di `brand.json`), `--base <dir>` (risolve i percorsi da un'altra cartella), `--out <dir>`, `--preview <dir>`, `--force` (scrive anche con problemi, per guardarli: mai per pubblicare).

## Prima volta su una macchina

Le dipendenze eseguibili sono pinnate a versione esatta (`package.json` e `package-lock.json` della skill, policy `sap-dependency-security`, cooldown di 14 giorni): **playwright 1.63.0**, **pptxgenjs 4.0.1**; `image-size`, che pptxgenjs dichiara a `^1.2.1`, è portato a **2.0.4** con `overrides` (la 1.2.1 ha due difetti alti, GHSA-5p2g-fcmc-qvqq e GHSA-w3rx-r6r6-pgpr, cicli infiniti nei parser JXL, HEIF e ICNS; la 2.0.4 del 2026-09-14 li corregge; `npm audit`: 0 vulnerabilità, letto il 2026-11-05). pptxgenjs non lo chiama per scrivere i deck, e il motore passa solo PNG del progetto. Quando esce una pptxgenjs che dichiara `image-size` 2.x si toglie l'override. Una volta, nella cartella della skill:

```sh
npm ci --ignore-scripts      # nessuno script di installazione; il browser non si scarica
```

Il motore cerca prima la copia della skill, poi quella del progetto, poi l'installazione globale del container (`/opt/node22/lib/node_modules`, dove nelle sessioni cloud c'è Playwright 1.63.0), poi `PLAYWRIGHT_MODULE` / `PPTXGENJS_MODULE`; avvisa se la versione trovata non è quella pinnata. Dal sistema servono:

- **Chromium** di Playwright: `/opt/pw-browsers` nel container, `~/Library/Caches/ms-playwright` su Mac, o `NOVA_CHROMIUM`. Non si esegue `playwright install`.
- **LibreOffice** (`soffice`, o `NOVA_SOFFICE`) per il PDF dei deck: requisito del solo comando `deck`. Senza, il PPTX si scrive e il PDF risulta mancante, mai finto.
- **poppler-utils** (`pdftotext`, `pdfinfo`, `pdftoppm`) per il controllo Store e le anteprime dei deck.

Niente rete: font OFL locali (`assets/fonts`, Manrope e JetBrains Mono con le loro licenze), design system Key2Business in `assets/key2business`, immagini incorporate. Una richiesta http(s) dal documento viene bloccata.

## Il procedimento

1. **Screenshot** dell'applicazione vera, in inglese, con dati dimostrativi (`references/screenshots.md`). Lo script di scatto è del progetto, perché il percorso nell'app è del prodotto; i controlli di ciò che uno screenshot pubblicabile non deve mostrare sono qui, in `scripts/lib/screenshot-guard.mjs` (parole italiane, etichette che sembrano nomi di variabile, istanti ISO grezzi, nomi ed email, popover/toast/tooltip, bordo di focus, avatar e notifiche da coprire con `blank`). Nessuno screenshot simulato o ricostruito di sistemi SAP: un sistema SAP che non si può mostrare si **descrive** nella pagina di setup.
2. **Dati**: `store-materials.json` dallo schema. I marker sono `[x, y, legenda]` in pixel dell'immagine portata a **2000 px di larghezza** (`anchorWidth`); il cerchio numerato si disegna **a sinistra** del punto (`markerPlacement: left-of-anchor`), quindi un'ancora all'inizio di un'etichetta lascia l'etichetta leggibile. Con `centre` il punto è il centro del cerchio (il formato di ArchiveLink prima della migrazione). La legenda: una colonna a destra dello screenshot; per gli screenshot larghi e bassi (rapporto < 0,4) lo screenshot prende la larghezza della pagina e la legenda va sotto, **su due colonne dall'alto in basso**. La copertina ha `imagesNote`, obbligatorio: dice in modo neutro da dove vengono le immagini.
3. **Genera** (`all`) e correggi finché `walkthrough` e `marketing` non scrivono: i loro rifiuti nominano pagina, marker e posizione suggerita.
4. **Guarda ogni pagina** delle anteprime PNG (`output.preview`, una cartella per documento, 2×): il controllo dei pixel non vede un cerchio su un radio button o un anello che sfiora una riga grigia sottile, e non giudica il tono. L'anteprima non va nel repository (`.store-materials/` nel `.gitignore` del progetto).
5. **Controllo Store** (`check`): deve essere verde. Il report del passo `STORE_READINESS` (`/nova-sap-store-compliance`) cita il suo esito e i file caricati.
6. Prima della pubblicazione, il README del progetto (non i materiali) dice per esteso cosa i materiali non mostrano e perché: lì sta la verità interna.

## Regole di contenuto (obbligatorie, decise dall'owner)

Per esteso in `references/content-rules.md`. In breve:

- **Nessuna affermazione falsa**: niente certificazioni, clienti, numeri o prove contro controparti che non esistono.
- **Il documento non fa emergere l'immaturità del prodotto**: niente «not yet», «not tested», «never», «pilot», «spike», «not captured» e simili (lista di default in `scripts/lib/check.mjs`, configurabile con `checks.immatureTerms`, ogni rimozione motivata nel README del progetto). Il perimetro si delimita con ragioni che valgono comunque: funzioni standard SAP configurate come SAP le documenta, guide di deployment o di configurazione. La verità interna resta nel README del repository.
- **Screenshot**: solo l'applicazione vera, in inglese, con dati dimostrativi; nessun dato personale (nomi, email), nessuna barra del browser, avatar, notifiche, tooltip, toast o bordo di focus. Le parti private si coprono senza aggiungere nulla, e la copertina lo dice.
- La copertina del walkthrough dice **in modo neutro** da dove vengono le immagini.

## Il controllo Store

`check` legge i file di ogni campo del listing (`store.uploads`; di default il walkthrough come *Solution Demo* e i tre PDF come *Marketing Materials*) e tutti i PDF che il motore scrive, e va in rosso con i motivi se:

- un campo supera i limiti dello SAP Store: *Solution Demo* e *Marketing Materials* al massimo 3 elementi, **4 MB** per file; *Architecture Diagram* al massimo 3; screenshot della galleria al massimo 10, PNG/JPG/SVG, 1280 × 720; icona 150 × 150; testi del listing (nome 108, headline 90, short description almeno 150 e senza ripetere il nome, solution description 1050, *works with* 10). Limiti e fonte in `references/sap-store-limits.json`, letti con il server MCP sap-docs sulle pagine SAP Help dello SAP Solution Hub il 2026-10-28 (`references/sap-store-requirements.md`);
- il testo di un PDF (estratto con `pdftotext`) contiene una parola di immaturità;
- il testo contiene un indirizzo email diverso dagli indirizzi di ruolo dichiarati (`contacts.email`, `checks.allowedEmails`) o un nome della lista del progetto (`checks.personalNames`);
- uno screenshot del walkthrough è più stretto di `checks.screenshotMinWidth` (1600 px);
- un testo di `store-materials.json` dichiara un **requisito aperto**: un requisito che `docs/specification.md` o il backlog del prodotto (`backlog*.md` nella radice del repository o in `docs/`, cercati dalla cartella del file dati in su; oppure i file di `checks.requirements.files`) danno come non fatto (*decided*, *planned*, *to do*, *in progress*, `[ ]`, deciso, da fare e simili; il backlog ha l'ultima parola). Il testo lo dichiara se ne nomina l'ID (`R-13`) o ne ripete le frasi distintive: tre parole significative di fila del titolo del requisito, i termini che il requisito scrive tra backtick o virgolette, e le frasi di `checks.requirements.phrases` (`{"R-13": ["automatic retry"]}`), che servono quando la specifica è in un'altra lingua dei materiali. Lo stato si legge dalla colonna *Status*/*Stato* di una tabella, da un campo `Status:`, dalla casella di una lista, da un marcatore sulla riga del requisito (`(decided)`, `**Done**`, ✅) o dal titolo della sezione (`## Done`, `## Da fare`), mai dalla descrizione. Un requisito di cui i file non dicono lo stato, e un repository senza specifica, sono note, non rosso.

Il testo dentro gli screenshot non è testo del PDF: per quello valgono i controlli allo scatto (punto 1).

## I diagrammi Store derivati

I diagrammi Store L0/L1/L2 si traducono dai diagrammi del progetto con lo script del progetto: l'output non si corregge mai a mano, si corregge la sorgente e si traduce di nuovo. In `store-materials.json` ogni diagramma derivato è una voce di `diagrams` (`source`, `output`, `command` facoltativo); dopo la traduzione `diagrams` scrive la ricevuta (`<output>.store-receipt.json`, distinta dalla ricevuta di validazione `<file>.receipt.json` di un `.drawio`; una ricevuta del formato precedente si legge ancora e `diagrams` la sposta) con l'hash di sorgente e output. Il controllo Store è rosso se una ricevuta manca, se la sorgente è cambiata dopo la ricevuta (l'output è indietro) o se l'output non corrisponde più alla ricevuta (è stato modificato a mano). Legge anche il testo delle sorgenti `.drawio` (anche compresse) e delle ricevute con le regole dei PDF: quello che un diagramma dice arriva nei PDF come immagine, che `pdftotext` non legge. `checks.supersededTerms` aggiunge i nomi di una versione precedente o di una funzione tolta, cercati nei PDF e nei diagrammi.

## Migrare un prodotto esistente

Nova ALM Bridge e Nova ArchiveLink Gateway hanno ciascuno i propri generatori copiati. I passi per portarli su questo motore, e ciò che cambia nei loro materiali, sono in `references/migration.md`; l'esempio completo di ALM Bridge è `references/example.nova-alm-bridge.store-materials.json`, una fotografia del 2026-10-28 per la struttura, i marker e le misure: i testi si rileggono dal `main` del prodotto al momento della migrazione, e `compare` dice quali frasi dei suoi generatori mancano nel file dati. La migrazione si fa nel repository del prodotto, con la sua pull request.

## Cosa non fa

- Non pubblica nulla sullo SAP Store e non scrive su sistemi SAP: produce file e un verdetto.
- Non scatta gli screenshot: li controlla allo scatto (libreria) e dopo (dimensioni).
- Non sostituisce `/nova-sap-store-compliance`, che giudica la prontezza della build: questo passo ne prepara i materiali.
