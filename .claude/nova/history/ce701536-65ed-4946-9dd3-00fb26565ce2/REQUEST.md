# Request · Test

What the application must do, from the NOVA configurator. Written by the NOVA installer from the manifest:
change it in the configurator (section "What to build", Request), then apply the new manifest.

Change of the existing development: ZNOVA

## What the application must do

## Obiettivo
Portare il codice custom del sistema al livello Clean Core più alto che il sistema permette, secondo il *clean core level concept* di SAP (white paper *Clean core extensibility*, agosto 2025), perché gli aggiornamenti di release non lo rompano. Il comportamento resta invariato: si cambia come il codice usa SAP, non cosa fa.

## Perimetro
- il codice custom del sistema (oggetti Z, Y e dei namespace del cliente), tutto o i package scelti alla creazione, più i candidati che il backlog di un programma di adeguamento ha passato al refactoring;
- dove sta il sistema, chiesto alla creazione: ancora SAP ERP (il programma comprende anche l'adeguamento alla conversione), già SAP S/4HANA, o un upgrade di release (dopo l'upgrade, le «nuove opportunità» della release di arrivo);
- fuori: gli oggetti SAP e le modifiche che non si possono togliere, che restano sotto il livello con una deroga.

## Regole del programma
- **Livello obiettivo**: non si sceglie. È **A** (ABAP Cloud) se la release del sistema ha ABAP Cloud, altrimenti **B** (le API classiche consigliate da SAP, nota 3578329 e Cloudification Repository). Le wave ereditano il livello del programma. Un programma aperto a B su un sistema che ora permette A riceve la proposta di salire, che decide una persona.
- **Livelli**: A, B, C (oggetti interni SAP non rilasciati), D (oggetti che SAP indica da non usare, modifiche), Unknown. Unknown è un'evidenza mancante, mai un D.
- **Deroghe**: un oggetto che resta sotto l'obiettivo si chiude solo con una deroga approvata da una persona, con il motivo, un **responsabile** e una **scadenza** (al massimo `cleancore.levelWaiverMaxDays` giorni, 365 di base). Una deroga scaduta non vale più: l'oggetto ferma di nuovo la chiusura finché è rinnovata o l'oggetto arriva all'obiettivo.
- **Cosa non si fa**: nessuna modifica a oggetti SAP né scrittura diretta su tabelle SAP; il codice non usato si ritira, non si rifattorizza; nessun oggetto di un'unità non approvata si tocca; nessun rilascio senza la revisione di una persona; due programmi aperti sullo stesso sistema non cambiano gli stessi oggetti nello stesso momento.

## Fasi e cosa produce ciascuna
1. **Sistema e perimetro** (`CC_SYSTEM_READY`, `CC_ATC_CLEAN_CORE_SETUP`, `CC_PERIMETER`, `CC_INVENTORY_DOCS`): Nova ARC-1 raggiungibile, la variante ATC Clean Core registrata per il sistema (di solito una copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT estesa con i controlli Clean Core; senza, l'ATC Clean Core non parte); perimetro e inventario documentato.
2. **Uso a runtime** (`CC_USAGE_SETUP`, `CC_USAGE`, `CC_RETIRE_CANDIDATES`; SCMON, SUSG, almeno 12 mesi): la lista del codice non usato, che va al ritiro.
3. **Scoperta e stima** (`CR_DISCOVER`, `CR_ESTIMATE`) in sola lettura: livello di partenza e livello raggiungibile di ogni oggetto, unità logiche, dipendenze, effort a intervalli con la confidenza.
4. **Piano delle wave** (`CC_AS_IS_REPORT`, `CC_WAVE_PLAN`, `CC_ATC_GOVERNANCE`) per cluster o per dominio, con le unità, l'effort e le dipendenze; baseline ATC del debito di partenza.
5. **Wave di refactoring** (`CC_WAVES_RUN`), un'unità alla volta con il piano approvato: API rilasciate al posto degli oggetti interni (i successori del Cloudification Repository), estensibilità key user o developer al posto di modifiche ed enhancement impliciti, side-by-side su SAP BTP dove l'estensione nel sistema non basta; a livello B le API classiche consigliate dove un'API rilasciata non c'è. Ogni wave produce test, delta ATC, documentazione e il change request.
6. **Ritiro** del codice non usato (`CC_RETIRE_CONFIRM`, `CC_RETIRE_QUARANTINE`, `CC_RETIRE_USAGE`, `CC_RETIRE_DELETE`): quarantena, uso controllato, cancellazione.
7. **Governo e chiusura** (`CR_GOVERN`, `CC_FINAL_REPORT`, `CC_PROGRAM_CLOSE`): registro Clean Core con i KPI, rapporto finale.

## Decisioni che spettano a una persona
- la proposta di salire ad A di un programma aperto a B;
- ogni deroga al livello, con il responsabile e la scadenza, e il suo rinnovo;
- l'approvazione del piano per unità logica: la squadra (A-02) approva quelle che le evidenze sostengono; effort oltre la soglia, dati, casi sensibili e unità che parte dal livello D vanno a una persona;
- le conversioni del database, all'amministratore SAP;
- le due conferme del ritiro di un oggetto;
- la revisione prima del rilascio e il rilascio della change request;
- l'accettazione delle wave da parte del referente funzionale.

## Criteri di fine
- ogni oggetto del perimetro al livello obiettivo, o con una deroga valida (non scaduta);
- comportamento invariato, provato dai test di caratterizzazione e di regressione, nessun dump nuovo;
- delta ATC Clean Core senza violazioni nuove;
- wave chiuse e accettate, nessun oggetto in ritiro;
- il configuratore rifiuta la chiusura se uno di questi manca.

## Evidenze e rapporti
- inventario del perimetro e rapporto della situazione di partenza (as-is), con i diagrammi di architettura;
- per ogni oggetto il livello di partenza, di arrivo e le evidenze (finding ATC, API usate);
- stima a intervalli e, durante il lavoro, effort reale per unità;
- per ogni wave test, delta ATC, documentazione tecnica e funzionale, diagrammi prima e dopo;
- registro Clean Core con i KPI e le deroghe (responsabile, scadenza), rapporto finale.
