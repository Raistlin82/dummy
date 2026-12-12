# Come si producono gli screenshot

Dalle due implementazioni: `docs/store-listing/src/capture-screenshots.mjs` e `docs/runbooks/cloud-alm-store-demo.md` di
Nova ALM Bridge, `amministrazione/scripts/scatta-schermate.js` di Nova ArchiveLink Gateway.

## L'applicazione del prodotto

- **L'app vera**, avviata in locale o in un ambiente dimostrativo, con i suoi servizi veri: nessun mock-up, nessun
  HTML scritto per lo scatto. ALM Bridge avvia il Control Plane con il profilo `mt-local` in un database di prova e
  popola i dati con le API dell'applicazione; ArchiveLink avvia gateway, servizio CAP e launchpad di prova.
- **Un seme dimostrativo coerente**, distinto da quello dei test quando questo contiene nomi o valori italiani
  (ArchiveLink: `SEME_PER_GLI_SCATTI=1` dà autori `config.admin.1/2`, certificati validi, una configurazione coerente
  con la mappa). Numeri di documento riconoscibili come dimostrativi (`DEMO-SO-100207`).
- **Gesti veri, in ordine**: il percorso esegue sull'app le azioni che il walkthrough racconta (aggiungere, salvare,
  attivare, approvare), così gli scatti dopo mostrano gli effetti di quelli prima (il registro mostra l'attivazione).
- **In inglese**: `sap-language=EN` nell'URL della shell anche se l'inglese è il default.
- **Dimensioni**: viewport 1600 × 900 CSS px, `deviceScaleFactor: 2` (3200 px di larghezza) per i PDF; il motore
  le riduce a 1600 px all'incorporamento. Una List Report si ritaglia sulle sue righe (`clip`, per esempio 3200 × 1100),
  una Object Page resta a schermo intero. Le schermate di un sistema SAP prese dal browser (Cloud ALM) restano alla
  loro dimensione (2000 px), senza ingrandimenti.
- **Tema** SAP Horizon, dentro la shell del launchpad (o l'anteprima `fiori-tools-preview`) perché la barra porti il
  titolo dell'app.

Nello script di scatto, prima di ogni `screenshot`, i controlli comuni:

```js
import { blank, guardShot } from '<skill>/scripts/lib/screenshot-guard.mjs';

await blank(page);                                    // avatar e notifiche: nascosti, niente al loro posto
const problems = await guardShot(page, path.join(dir, '03-runtimes-list.png'), {
  personalNames: ['<nomi delle persone del progetto e dei semi>'],
  extraWords: ['<parole italiane del dominio che l'inglese sostituisce>'],
  valueLabels: ['saved'],                             // valori che Fiori disegna dentro un'etichetta
  clip: { x: 0, y: 0, width: 1600, height: 550 },     // una List Report ritagliata sulle righe
});
if (problems.length) failures.push(...problems);      // lo scatto non viene scritto
```

`guardShot` scrive il PNG solo se la pagina non mostra parole italiane, etichette che sembrano nomi di variabile,
istanti ISO grezzi, nomi della lista, indirizzi email, popover/toast/tooltip aperti, un bordo di focus, avatar o
notifiche. Lo script del progetto finisce in rosso se uno scatto non è stato scritto.

## Un sistema SAP che il prodotto alimenta

Quando ciò che il cliente vede è un sistema SAP (Nova ALM Bridge: SAP Cloud ALM), gli screenshot vengono da un
**tenant interno** popolato **dal codice del prodotto**, mai da un mock-up: lo script di popolamento costruisce ogni
record con le funzioni di mapping e di trasporto del prodotto e lo invia attraverso una destination SAP BTP come fa
il runtime del cliente. Da `cloud-alm-store-demo.md` di ALM Bridge:

- **Scrivere su un tenant vivo richiede l'approvazione esplicita dell'owner** (CLAUDE.md): lo script rifiuta di inviare
  senza una variabile che nomina il tenant; un dry-run scrive i payload in una cartella senza inviare nulla.
- Servizi dimostrativi dedicati, nomi senza spazi né trattini (il dialogo li rifiuta), **URL vuoti**: Cloud ALM li
  mostra come link su ogni schermata, e un dominio inventato finirebbe negli screenshot.
- Ogni record porta un marcatore dimostrativo nei dati applicativi (`nova.demo = true`), che è anche il filtro del
  business service.
- Finestra di 24 ore: i record sono datati rispetto a *adesso* e Cloud ALM rifiuta quelli più vecchi di un giorno;
  si popola e si scatta nella stessa sessione, con il periodo *Last 24 hours*.
- Interfaccia in inglese, pagina **senza barra degli indirizzi e dei preferiti**, toast, tooltip, bordi di focus e
  icone di notifica chiusi prima dello scatto. Le finestre di configurazione mostrano l'email di chi ha modificato
  (*Last Changed By*): **non** sono screenshot da pubblicare.
- Dopo: si spegne la raccolta dati dei servizi dimostrativi.

Ciò che si copre in un'immagine già presa (icona utente, notifiche, un tooltip, un URL non usato) si copre con il
colore dello sfondo, senza disegnare nulla al suo posto, e la copertina lo dice.

## Un sistema SAP che non si può mostrare

Se il prodotto non ha girato contro un sistema SAP vero (ArchiveLink e SAP S/4HANA, 2026-10-28), quel sistema **non
compare**, né catturato né ricostruito: la pagina di setup ne descrive la configurazione con le transazioni
(OAC0, OAC2, OAC3, STRUST), dalla guida di configurazione del prodotto, e il riquadro *Not shown in this document*
lo motiva con il perimetro del documento («standard SAP customizing, configured as SAP documents it»).

## Dopo lo scatto

Il motore controlla le dimensioni (`checks.screenshotMinWidth`, 1600 px) e, nel walkthrough, i marker sui pixel. Chi
pubblica guarda ogni pagina nell'anteprima.
