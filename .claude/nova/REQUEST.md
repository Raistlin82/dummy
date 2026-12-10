# Request · WOLF - Analisi Dicembre RUN 1

What the application must do, from the NOVA configurator. Written by the NOVA installer from the manifest:
change it in the configurator (section "What to build", Request), then apply the new manifest.

Change of the existing development: ZNOVA*

## What the application must do

## Obiettivo
Misurare il potenziale Clean Core del codice custom del sistema, **come simulazione**: per ogni oggetto il livello di oggi e il livello che può raggiungere, le unità logiche e l'impegno per arrivarci, secondo il *clean core level concept* di SAP (white paper *Clean core extensibility*, agosto 2025). Serve a decidere se e come aprire un programma di refactoring Clean Core; l'analisi non cambia niente.

## Perimetro
- il codice custom del sistema (oggetti Z, Y e dei namespace del cliente), tutto o i package scelti; collegata a un programma di adeguamento («Analizza il potenziale»), il suo perimetro o gli oggetti di una sua wave aperta;
- dove sta il sistema, chiesto alla creazione: ancora SAP ERP (i livelli sono quelli dopo la conversione, sulla release SAP S/4HANA di arrivo), già SAP S/4HANA, o un upgrade di release (i livelli sulla release di arrivo).

## Regole del programma
- **Livello raggiungibile**: mai sopra il più alto che il sistema permette sulla release dell'analisi: **A** (ABAP Cloud) solo se la release ha ABAP Cloud, altrimenti **B** (le API classiche consigliate da SAP, nota 3578329 e Cloudification Repository). Il configuratore lo limita da sé.
- **Livelli**: A, B, C (oggetti interni SAP non rilasciati), D (oggetti che SAP indica da non usare, modifiche), Unknown. Unknown è un'evidenza mancante, mai un D.
- **Solo lettura**: Nova ARC-1 legge e basta; nessuna scrittura in SAP, nessuna change request, nessun cambio al registro degli oggetti di un programma, nessuna deroga (le deroghe, con responsabile e scadenza, sono del programma di refactoring che nascerà).
- **Cosa non si fa**: nessun refactoring, nessun ritiro; il codice non usato si segnala come candidato al ritiro, non si stima come refactoring; un oggetto che arriva ad A solo con un'estensione su SAP BTP lo dice nell'evidenza.

## Fasi e cosa produce ciascuna
1. **Perimetro** (`CC_PERIMETER`): copia locale e inventario documentato degli oggetti.
2. **Scoperta** (`CR_DISCOVER`) in sola lettura: landscape, release, varianti ATC Clean Core, unità logiche, touchpoint, livello di oggi di ogni oggetto con le evidenze.
3. **Stima** (`CR_ESTIMATE`): livello raggiungibile per oggetto, cluster, candidati al ritiro, effort a intervalli con la confidenza.
4. **Revisione dell'architetto** (`CC_POTENTIAL_REVIEW`): A-02 conferma o abbassa il livello raggiungibile di ogni unità logica con il motivo; un caso dubbio resta al livello di oggi e lo decide una persona nel programma di refactoring.
5. **Potenziale registrato** (`CC_POTENTIAL_REPORT`): il risultato mandato al configuratore, che tiene ogni analisi e prepara il rapporto per il cliente.

## Decisioni che spettano a una persona
- il perimetro e dove sta il sistema;
- l'avvio dell'esecuzione (budget e approvazione, con le regole di Run);
- se aprire il programma di refactoring Clean Core: «Crea programma Clean Core» prepara una bozza con il sistema, il perimetro e la stima; una persona la completa e la salva.

## Criteri di fine
- ogni oggetto del perimetro con il livello di oggi e il livello raggiungibile, o Unknown con l'evidenza che manca;
- effort a intervalli con la confidenza, per unità logica;
- il potenziale registrato nel configuratore e il rapporto prodotto.

## Evidenze e rapporti
- il rapporto del potenziale per il cliente in Word e in PDF, segnato come simulazione: oggetti, livelli di oggi e raggiungibili, effort, note (dopo la conversione, senza ABAP Cloud, estensioni su SAP BTP);
- il dettaglio per oggetto (tipo, package, livello di oggi e raggiungibile, unità, effort, evidenza);
- ogni analisi resta: la storia del potenziale del sistema o del programma di adeguamento.
