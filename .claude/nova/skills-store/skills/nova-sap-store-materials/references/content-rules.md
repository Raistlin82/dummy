# Regole di contenuto dei materiali SAP Store

Decise dall'owner il 2026-10-28, sui walkthrough di Nova ALM Bridge e Nova ArchiveLink Gateway. Valgono per ogni
pagina che il motore scrive: walkthrough, PDF di marketing, deck, testi del listing.

## 1. Nessuna affermazione falsa

- Niente certificazioni (ISO, SOC, SAP-certified) che il prodotto non ha, niente nomi o loghi di clienti, niente numeri
  (clienti, transazioni, risparmi, percentuali) che non vengono da una misura documentata nel repository.
- Niente «testato con», «qualificato contro», «integrato con» una controparte su cui la prova non è stata fatta. Una
  controparte non provata si descrive come ciò che il cliente fa al go-live (per esempio «RSCMST, il report di test di
  SAP, eseguito sul sistema del cliente come collaudo»), mai come cosa fatta.
- Ogni frase si può ricondurre al README, all'architettura, agli ADR o a una prova del repository.
- Un requisito deciso ma non ancora implementato (aperto nella specifica o nel backlog) non è una funzione del
  prodotto: i materiali non lo nominano e non lo descrivono. `check` lo cerca per ID e per frasi distintive
  (`scripts/lib/requirements.mjs`) e va in rosso.

## 2. Il documento non fa emergere l'immaturità del prodotto

Il materiale parla del prodotto come è quando lo si vende. Non dice cosa manca, cosa non è provato, cosa verrà:

| Non si scrive | Si scrive |
|---|---|
| «S/4HANA screens are not shown because the gateway has not run against S/4HANA yet» | «The SAP S/4HANA side is standard SAP customizing (OAC0, OAC2, OAC3, STRUST), configured as SAP documents it; it is described on page 3» |
| «Screens 12 and 13 were not captured» | (nulla: il documento segue un percorso, e quel percorso è completo) |
| «Alerting is not tested» | «Alert rules and notifications are set up in SAP Cloud ALM as SAP documents them» |
| «Deployment: pilot» | «Deploying the Data Plane is covered by the deployment guide» |

Le ragioni ammesse per delimitare il perimetro sono quelle che valgono comunque: **funzioni standard SAP configurate
come SAP le documenta**, **guide di deployment o di configurazione**, il percorso che il documento ha scelto di
seguire. La verità interna (cosa non è stato fatto, perché) resta nel **README del repository** del prodotto, dove la
legge chi ci lavora e la revisione di SAP se la chiede.

La lista che il controllo cerca, come parole intere e ignorando maiuscole e a capo, è `IMMATURE` in
`scripts/lib/check.mjs`: *not yet, yet to be, not tested, untested, never, pilot, spike, not captured, prototype,
proof of concept, PoC, beta, alpha, preview release, experimental, work in progress, WIP, TODO, TBD, coming soon, in
development, under development, roadmap, not supported yet, to be confirmed, placeholder*.

**«never».** È nella lista per decisione dell'owner, anche dove la frase è una garanzia («credentials never leave your
subaccount»): la stessa garanzia si scrive in positivo («credentials stay in your subaccount», «not in this app»).
Un prodotto che deve tenere un termine lo toglie con `checks.immatureTerms.remove` e scrive il perché nel suo README;
`check` stampa ogni termine tolto. Con `checks.immatureTerms.extra` si aggiungono le parole del dominio (per esempio i
nomi interni delle fasi: `SPIKE_PENDING`).

## 3. Gli screenshot

- Solo l'**applicazione vera**, in esecuzione, in **inglese**, con **dati dimostrativi** coerenti fra loro (un solo
  scenario dall'inizio alla fine; numeri di documento con un prefisso come `DEMO-`).
- **Nessun dato personale**: nomi di persone (sviluppatori, tester, i semi dei dati di prova), email, foto. Gli autori
  si mostrano come ID neutri (`config.admin.1`).
- Niente **barra del browser**, **avatar**, **icone di notifica**, **tooltip**, **toast**, **popover** aperti che non
  fanno parte della scena, **bordo di focus**.
- Le parti private si **coprono senza aggiungere nulla** (lo spazio resta vuoto) e la copertina dice cosa è stato
  coperto.
- **Nessuno screenshot simulato o ricostruito** di un sistema SAP. Un sistema SAP che non si può mostrare si descrive a
  parole nella pagina di setup, con le sue transazioni.

## 4. La copertina dice da dove vengono le immagini

`walkthrough.cover.imagesNote` è obbligatorio e comincia con **What the screenshots are.** Dice, in modo neutro:
quale applicazione, in quale ambiente (dimostrativo, tenant interno), quando sono state prese, che i dati sono
fittizi e senza dati di clienti o personali, cosa è stato coperto e che nulla è stato aggiunto. Esempio (ALM Bridge):

> **What the screenshots are.** Steps 1 to 8 are the Nova ALM Bridge configuration app, rendered from the application
> itself with a fictional demonstration landscape. Steps 9 to 14 were captured on 28 October 2026 in Key2's own SAP
> Cloud ALM tenant […] In the Cloud ALM screenshots the user icon, the notification icons, one tooltip and an unused
> URL field were blanked; nothing was added.

## 5. Il tono

Inglese, per il listing internazionale. Dalla prospettiva del cliente finale (cosa vede e cosa fa il suo
amministratore o il suo operatore), non dello sviluppatore. Niente gergo di marketing: SAP chiede un walkthrough
«annotated in detail; not marketing videos; show the integration with SAP modules».
