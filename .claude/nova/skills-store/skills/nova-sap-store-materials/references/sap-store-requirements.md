# Requisiti SAP Store per i materiali

Letti il **2026-10-28** (Solution Details e At a Glance) e il **2026-11-04** (le altre sezioni del contenuto Store) con il server MCP **sap-docs** (`search` e `fetch` sulle pagine SAP Help del prodotto
*SAP Solution Hub*, versione DEV, build 106), non dalla memoria. I valori che il controllo usa sono in
`sap-store-limits.json`; quando SAP cambia la pagina, si aggiorna quel file e il test `selftest`.

| Campo del listing | Limite | Fonte |
|---|---|---|
| Solution Demo | fino a 3 elementi, link o file; **4 MB** per file; almeno uno. «Each demo should clearly show your solution's functions and key features» | [Solution Details](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a7f14017d33b40d4a21bdcf7e9069d5a.html), *Business Value* |
| Marketing Materials | fino a 3 elementi, link o file; **4 MB** per file; almeno uno | idem |
| Solution Description | fino a **1050** caratteri | idem |
| Architecture Diagram | fino a 3 link o file, **4 MB** per file; almeno uno; coerente con *Solution Works With* | idem, *Basic Information* |
| Solution Works With | fino a **10** prodotti SAP | idem |
| Solution Name | fino a **108** caratteri | [At a Glance](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/85627652b38c4a0c88d2805114c79c30.html) |
| Solution Icon | quadrata **150 × 150**, JPG/SVG/PNG, 4 MB; non una foto, uno screenshot o il logo dell'azienda | idem |
| Headline | fino a **90** caratteri; valore di business, voce attiva | idem |
| Short Description | almeno **150** caratteri; benefici, capacità, integrazione con SAP; **senza ripetere il nome** | idem |
| Solution Screenshots | fino a **10**; JPG/SVG/PNG; **16:9, 1280 × 720**; 4 MB; nessuna cornice di dispositivo; una descrizione testuale per immagine | idem, *Gallery* |
| Solution Demo Video | solo un link YouTube o Vimeo | idem |

## Le otto sezioni del contenuto Store

Dopo l'approvazione dei dettagli della soluzione si compila lo *SAP Store Content* in otto sezioni
([SAP Store Content](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/8d3e0820ae1e45f58be06a75816c2088.html)):
At a Glance (sopra), e queste. Business Value non è una sezione dello Store: è di Solution Details.

| Sezione | Regole | Fonte |
|---|---|---|
| Benefits and Features | almeno **3** benefici e **3** funzioni; titolo fino a **80** caratteri, verbo al presente, senza punto finale; descrizione di almeno **150**; una funzione può avere uno screenshot 1280 × 720 con la sua etichetta | [Benefits and Features](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/d31996cab0924cc28e34e5df2237bd11.html) |
| Plans and Pricing | edizioni One-Time, Recurring, Sample Package, Private Offer, Free Trial, Price upon request; Free Trial e Price upon request chiedono **almeno un'edizione a prezzo fisso**; nome fino a **80**, funzioni fino a **200**; «At least one pricing edition must be valid at the time of publishing. If all editions expire, the solution is removed from the SAP Store.» | [Plans and Pricing](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/5996634714f1435ba007e920eaca3ae0.html) |
| Technical Information | il tipo di soluzione (API e componenti tecnici, estensioni e add-on, agenti AI) e le autodichiarazioni | [Technical Information](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/73e72916a7c04be8897c878dbe44b58f.html) |
| Resources | e-mail di supporto; privacy e condizioni con URL che **inizia con https://**; risorse (PDF, video, sito) con titolo fino a **150**, descrizione fino a **255** e URL: le guide per il cliente vanno qui, a un indirizzo pubblico | [Resources](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/844bf2b679fa44bebd0f0f2c0868f6ef.html) |
| Publisher | logo dell'azienda **150 × 150**, 4 MB; descrizione dell'azienda fino a **950**; sito | [Publisher](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/115ed618d6ce47bcaa73097985382d93.html) |
| Processing Content | linea di business, area di prodotto e categoria; descrizione breve fino a **120** (risultati di ricerca e tile), lunga fino a **250**; industria; ECCN facoltativi | [Processing Content](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/98b19f2b93f240f28eaa078f493f9ab3.html) |
| Contact Information | nome ed e-mail di chi segue deal processing, lead e rinnovi (facoltativo), marketing, business development e del **firmatario autorizzato** | [Contact Information](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a5c39dd9818743549e8211bf36e0bd00.html) |

I limiti sono in `sap-store-limits.json` (`storeContent`); il controllo Store misura le sezioni che `store.listing` ha
e segna come nota quelle che mancano. I nomi e gli indirizzi delle persone di Contact Information restano in Solution
Hub: `store.listing.contacts` dice solo se ci sono.

**Il walkthrough va in *Solution Demo*.** In mancanza di un video, la revisione di SAP accetta «annotated screenshots of
the Solution in action from the perspective of the end customer, annotated in detail; not marketing videos; show the
integration with SAP modules» (richiesta della revisione SAP riportata dall'owner, 2026-10-28). Il PDF deve quindi
stare sotto i 4 MB: per questo il motore riduce gli screenshot a `maxImageWidth` (1600 px) prima di incorporarli. Il
walkthrough di ALM Bridge passa così da 3,8 MB a 2,6 MB.

**I tre PDF di marketing vanno in *Marketing Materials*:** il campo ne prende esattamente tre.

**La strada verso lo SAP Store** (partnership, approvazione della soluzione, listing, badge prima della pubblicazione,
pubblicazione, certificazione o Interoperability Review dell'ICC, il nome contro i marchi SAP e la verifica RISE/ECS) è
in `sap-store-path.md`, con le fonti SAP e la data di lettura. Le fonti superate non si citano più: la guida
dell'Application Readiness Check del 2018 (il nome resta, le regole sono in Solution Details), il DCP di
store.sap.com/dcp (tolto nel marzo 2025) e il blog ICC del 2021 su «Works with RISE with SAP» (sostituito dal quadro ICC
del 19 luglio 2026). Le condizioni del
contratto PartnerEdge e la chiave AIR per le API cloud SAP restano materia di `/nova-sap-store-compliance` (passo
`STORE_READINESS`), non dei materiali.
