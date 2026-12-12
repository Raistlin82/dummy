# La strada verso lo SAP Store: ordine dei passi e fonti

Riferimento unico dell'ordine dei passi per pubblicare un prodotto di partner sullo SAP Store. Lo citano il passo
`STORE_READINESS` della procedura NOVA, il comando `/nova-sap-store-compliance` (Fase 8) e
`references/sap-store-requirements.md`. Letto il **2026-11-04** con il server MCP **sap-docs** (pagine SAP Help del
prodotto *SAP Solution Hub*, versione DEV, build 106), con la FAQ e le slide dell'SAP Integration Certification Center
(ICC) e con la pagina dei marchi di sap.com. Le righe segnate *da verificare* non sono confermate da una fonte SAP letta:
si chiedono a SAP prima di contarci.

`SH/` sta per `https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/`.

## Ordine

I passi 1→4 sono in sequenza: SAP abilita il contenuto Store solo dopo l'approvazione dei dettagli della soluzione
(«If the solution details are approved, then the button Next: SAP Store Content is enabled automatically»,
[SH/5d52bb36d1004842b6178b0baacf71cf](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/5d52bb36d1004842b6178b0baacf71cf.html)).
Il passo 5 va fatto **prima** della pubblicazione; il passo 6 corre in parallelo dal passo 2.

| # | Passo | Chi | Cosa dice la fonte | Fonte |
|---|---|---|---|---|
| 1 | **Partnership con accesso completo a SAP Solution Hub** | Il partner, da SAP Partner Portal | Solo SAP PartnerEdge – Build, SAP Cloud Solution Partner, SAP OEM, SAP Solution Extension, SAP Global Technology Partner e SAP Global Partner Services pubblicano sullo SAP Store; PartnerEdge – Sell, Service e Run creano e fanno approvare la soluzione, ma non la pubblicano. Le soluzioni descritte nella domanda PartnerEdge Build sono già in Solution Hub (marzo 2024) | [Access](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/fdf31d4bb8ad461da73e51b146ce4505.html); [What's New](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a16276a685364070b393386e0c4e781e.html) |
| 2 | **Dettagli della soluzione approvati** (Solution Details, con l'Application Readiness Check) | Il partner compila, SAP rivede | «To pass the Application Readiness Check, you must confirm your solution is fully developed, tested, and market-ready.» Solution Description fino a 1050 caratteri, Demo e Marketing Materials da 1 a 3 elementi da 4 MB. **Vincolo**: «If your solution is an on-premise solution and it integrates with an on-premise solution of SAP, then such solutions won't be permitted to go on SAP store.» Per le API dei servizi cloud SAP serve la chiave AIR | [Solution Details](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a7f14017d33b40d4a21bdcf7e9069d5a.html) |
| 3 | **Contenuto Store** (SAP Store Content: At a Glance, Benefits and Features, Plans and Pricing, Technical Information, Resources, Publisher, Processing Content, Contact Information) | Il partner, con i materiali di `STORE_MATERIALS` | Le otto sezioni, con i loro limiti, sono in `sap-store-requirements.md` e `sap-store-limits.json`; dal marzo 2025 la revisione DCP non c'è più | [SAP Store Content](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/8d3e0820ae1e45f58be06a75816c2088.html); [What's New](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a16276a685364070b393386e0c4e781e.html) (marzo 2025) |
| 4 | **Pubblicazione sullo SAP Store** | SAP, dopo l'approvazione del contenuto | «Approved: … The solution is listed in the SAP Store»; si delista se non soddisfa i criteri Go-To-Market del programma PartnerEdge, e si riattiva da sola quando torna conforme (giugno 2025) | [Status](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/d6838898fc7143e1aea2bef672805bd8.html); [What's New](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a16276a685364070b393386e0c4e781e.html) |
| 5 | **Badge e tag prima della pubblicazione**: tag di certificazione BTP, Business AI, report di security scan (SAST) | Il partner, prima del passo 4 | Dal dicembre 2025 «You can no longer update published solutions with BTP certification and Business AI tags» e «You can no longer upload security code scans for published solutions»: dopo il passo 4 non si aggiungono più | [What's New](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a16276a685364070b393386e0c4e781e.html) (dicembre 2025, marzo 2024) |
| 6 | **Certificazione dell'integrazione o Interoperability Review (ICC)**, facoltativa | Il partner, dalla sezione *Certification and Review* di Solution Hub, per una soluzione già registrata | Da agosto 2026 si chiede da Solution Hub; la soluzione certificata deve essere quella registrata. Non dipende dalla pubblicazione: si può chiedere dal passo 2. Il quadro dal 19 luglio 2026 è nella sezione seguente | [What's New](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/a16276a685364070b393386e0c4e781e.html) (agosto 2026); [Certification](https://help.sap.com/docs/SAP_SOLUTION_HUB/4da7ac8f7a0542499f1ff94d021c418f/c4dc18aee1a14699b8dce9e95c7c98ef.html) |

Le fonti dei canali di richiesta ICC non coincidono: la FAQ ICC dice di scrivere a icc@sap.com, le slide del Partner
Benefits Catalog, SAP Help la sezione Certification and Review di Solution Hub. Si usa Solution Hub e, in caso di dubbio,
si chiede all'ICC.

## Il quadro ICC dal 19 luglio 2026

Fonti: *SAP Certification Framework FAQ* ([d.dam.sap.com/x/zGyJ4kM](https://d.dam.sap.com/x/zGyJ4kM), PDF del
2026-07-01) e le slide *Integration Certification Framework* ([d.dam.sap.com/x/mNhQknB](https://d.dam.sap.com/x/mNhQknB/Integration_Certification_Framework_Slide_DAM.pdf), giugno 2026).

- **Integration Certification**: solo per partner SAP riconosciuti, per un caso d'uso del portafoglio certificabile, con
  API rilasciate e i controlli ATC; «Only integrations with SAP cloud products are eligible», «SAP's ICC no longer
  certifies purely on-premise solutions». Costo indicativo da 3.000 a 20.000 €; vale un anno (due per le estensioni
  ABAP on-stack clean core). È obbligatoria per la designazione Spotlight+ sullo SAP Store.
- **Portafoglio certificabile** (slide 9): app su SAP BAIP con Business AI, agenti Joule custom, SAP Build, Clean Core
  (estensioni side-by-side), contenuti di Integration Suite, Digital Payments, **Document Repositories using SAP BTP DMS
  (CMIS protocol)**, motori fiscali, SAP Cloud Print Manager, SAP S/4HANA Cloud Private e Public Edition, Ariba, Digital
  Supply Chain, SuccessFactors, Customer Experience, Sustainability.
- **Interoperability Review** (slide 10: casi non certificabili, middleware di terzi, integrazioni dirette con prodotti
  cloud SAP, ETL, tecnologie rilasciate legacy come RFC e BAPI): 10.000 € al lancio, vale un anno; «does not include any
  marketing or branding benefits», la soluzione è segnata «Interoperable with SAP Solutions» nella SAP Note 3652960, e
  «It is not equivalent to certification». **Nei materiali non si chiama certificazione**: il documento SAP
  *Interoperability Review Communication Do's & Don'ts* ([d.dam.sap.com/x/E8gTXBp](https://d.dam.sap.com/x/E8gTXBp),
  2026) dà come corrette «Our product is interoperable with SAP solutions», «Our product is compatible with SAP
  solutions», «Our product has been reviewed to be interoperable with SAP solutions», e come sbagliate «We are
  SAP-certified partner», «We have SAP-certified integration», «We provide SAP-reviewed integration», «We align with all
  SAP architecture or development guidelines».
- **ArchiveLink**: «ArchiveLink integrations will be offered for Interoperability Review to companies with previous BC-AL
  certification or extensive knowledge of the underlying technology». Non è nel portafoglio certificabile: per un
  prodotto ArchiveLink il percorso è l'Interoperability Review, senza badge; un'integrazione documentale certificabile
  passa da SAP BTP Document Management Service (CMIS).
- Gli scenari approvati sono nella *SAP Integration Certification Framework Reference Guide* dell'ICC (luglio 2026,
  [d.dam.sap.com/x/HUtVDrE](https://d.dam.sap.com/x/HUtVDrE), capitoli *Eligibility criteria* e *Approved integration
  scenarios for certification*), che tra quelli per SAP Cloud ERP elenca i sistemi di gestione documentale con il
  protocollo CMIS.

## Il nome del prodotto e i marchi SAP

La pagina dei marchi di sap.com ([Trademark](https://www.sap.com/about/legal/trademark.html), in vigore dal 2026-01-12):
«SAP partners and other third parties cannot use the SAP logo or include the name "SAP", a trademark of SAP, the name of
an SAP offering or similar variations in their own company/product/service names»; si può dire l'ambiente SAP con
«for»: «… for SAP S/4HANA®». La guida SAP ai nomi dei partner
([QuickGuide](https://partneredge.sap.com/content/dam/public/QuickGuide_SAP_Partner_Prospect_Naming.pdf), marzo 2019)
aggiunge: non mettere «SAP» o il nome di un'offerta SAP subito accanto al nome del partner o del prodotto, includere il
nome dell'azienda o del brand, non scrivere soltanto «for SAP». Il controllo Store lo applica al nome del prodotto e al
`solutionName` del listing (`checks.sapOfferingNames` aggiunge nomi all'elenco). Che «ArchiveLink» sia nell'elenco dei
nomi approvati di PartnerEdge è *da verificare* (pagina riservata ai partner).

## Clienti RISE with SAP (Private Edition)

Il blog ICC del 2021 sulla categoria «Works with RISE with SAP» non è più la regola: dal 19 luglio 2026 vale il quadro
sopra, e già dal 2022 gli add-on dei partner erano attesi compatibili con la Private Edition per default
([blog ICC](https://community.sap.com/t5/technology-blog-posts-by-sap/sap-integration-certification-program-to-increase-focus-on-enabling/ba-p/13570664)).
Nella Private Edition il firewall è gestito da SAP: un'app su SAP BTP chiamata dal sistema S/4HANA del cliente richiede
l'apertura verso internet con un caso in SAP for Me sul componente XX-HST-OPR-INC (esempio di una guida SAP:
[SAP Multi-Bank Connectivity](https://help.sap.com/docs/SAP_MULTI_BANK_CONNECTIVITY/3fa51d2862684bcfa3183bf499792673/35450025974c4cb88c009cf9402a7c70.html)).
Le voci della matrice SAP *Roles & Responsibilities* della Private Edition (v7-2026,
[PDF](https://assets.cdn.sap.com/agreements/product-policy/hec/roles-responsibilities/sap-s4hana-cloud-private-edition-and-sap-erp-pce-and-sap-business-data-cloud-roles-and-responsibilities-english-v7-2026.pdf),
righe 760 e 761) sono **TO_LRP_1.1.17** «Configure outgoing connections to Internet» e **TO_LRP_1.1.18** «Enable access
from managed system to internet/public domain», entrambe *Standard Services* di SAP ECS: si chiedono, non si pagano a
parte. Il ramo tecnico (STRUST, OAC0 per un content server HTTP) è nel passo `CONNECTIVITY` della procedura.

## Conseguenze per il passo

- Il tag di certificazione BTP e il report SAST si preparano **prima** della pubblicazione (passo 5).
- La certificazione o la review ICC non bloccano il listing; un'Interoperability Review non dà badge e non si chiama
  certificazione nei materiali.
- Una soluzione on-premise che si integra con un prodotto SAP on-premise non va sullo SAP Store.
- Il nome del prodotto non contiene «SAP» né il nome di un'offerta SAP, se non dopo «for».
- Almeno un'edizione di prezzo deve essere valida alla pubblicazione; se scadono tutte, la soluzione esce dallo SAP Store
  (avvisi a 30 e 7 giorni e il giorno stesso): le date di validità delle edizioni si tengono in
  `store-materials.json` e il controllo Store avvisa prima della scadenza.
- Il pacchetto di evidenze di `STORE_READINESS` riporta lo stato di ogni riga della tabella, con data e fonte.
