# Perimetro dell'analisi

Sistema analizzato: S4H (SAP S/4HANA 2025, sviluppo). L'analisi è una simulazione: sul sistema è stato eseguito solo lo scarico in sola lettura, senza alcuna modifica e senza trasporti.

## Spazio dei nomi e package

Lo sviluppo esistente usa il prefisso `ZNOVA*` (spazio dei nomi del cliente, senza prefisso di partner).

| Package | Livello | Oggetti nel perimetro |
|---|---|---|
| ZNOVA_STR | struttura (package principale) | 0 propri |
| ZNOVA | sottopackage di ZNOVA_STR | 13 |
| ZNOVA_FI | sottopackage di ZNOVA | 15 |
| ZNOVA_MM | sottopackage di ZNOVA | 13 |
| ZNOVA_OBSOLETE | sottopackage di ZNOVA | 12 |
| ZNOVA_SD | sottopackage di ZNOVA | 22 |
| ZNOVA_TOOLS | sottopackage di ZNOVA | 0 (escluso, vedi sotto) |

Totale: **75 oggetti** nel perimetro: 31 programmi (inclusi 3 include di programma), 18 classi, 5 interfacce, 6 gruppi di funzioni (con 8 moduli funzione e i relativi include), 5 tabelle o strutture, 4 elementi di dati, 3 domini, 3 tipi tabella. Ogni oggetto è registrato con il proprio package; le parti (include, moduli funzione) sono associate all'oggetto che le contiene e vanno analizzate insieme.

Il package ZNOVA_CLEAN esiste (descrizione «Clean Test») ma sul sistema non sono stati trovati oggetti; la lettura non permette di dimostrare che sia vuoto. Non è incluso nel perimetro.

I sorgenti degli oggetti del perimetro sono stati copiati in locale in sola lettura (90 sorgenti). Non sono copiabili i 3 tipi tabella e la variante di controllo, che non hanno sorgente.

## Oggetti esclusi e motivo

| Oggetto | Motivo |
|---|---|
| Package ZNOVA_TOOLS: ZCL_NOVA_USAGE_DRIVER, ZNOVA_PILOT_PREFLIGHT, ZNOVA_USAGE_DRIVER, ZNOVA_USAGE_JOB | Strumenti usati per svolgere l'analisi: non sono codice del cliente. |
| Variante di controllo Z_CLEAN_CORE (package ZNOVA) | Configurazione del controllo di qualità del codice, non codice da adeguare. |
| Altri 22 package Z del sistema (es. ZDPR_*, ZAIF_DEMO, ZLOCAL) | Non appartengono a questo sviluppo. |
| Oggetti dei namespace SAP (/IWBEP/, /SCWM/ e simili) | Codice standard SAP: non è codice del cliente. |

## Spazi dei nomi non Z

Nei package con nome tra barre letti sul sistema (la lettura si ferma a 1000 righe, da /1BS/ a /CPD/) non è emerso alcuno spazio dei nomi del cliente o di un partner: sono tutti di SAP o generati. Il codice di un eventuale fornitore sarebbe comunque da adeguare a cura del fornitore.

## Punti non controllati

- Non è stato possibile leggere le tabelle di sistema con spazi dei nomi registrati, routine di calcolo VOFM, exit di validazione e sostituzione, collegamenti tra workflow ed eventi, e configurazione HR (per mancanza di autorizzazione di lettura dati sulla connessione). Restano quindi non controllati: routine VOFM del cliente (600-999; le 600-899 vanno controllate da una persona in VOFM), exit di validazione/sostituzione, workflow custom ed eventi, codice HR custom. Le ricerche per nome non hanno trovato oggetti di questi tipi, ma per le routine VOFM la ricerca non è affidabile.
- Spazi dei nomi con nome tra barre dopo /CPD/ in ordine alfabetico: non controllati.
- Transazioni ed enhancement associati ai programmi sono stati cercati tramite le relazioni d'uso del sistema, che non sono un inventario completo: nessuno trovato; chiamate dinamiche potrebbero non emergere.
- Il modulo funzione Z_NOVA_SD_CHECK_ORDER dichiara nel codice di essere chiamato da USEREXIT_SAVE_DOCUMENT_PREPARE (include MV45AFZZ, oggetto SAP modificato): punto di contatto con una modifica a un oggetto standard, da verificare.
- Non sono disponibili dati d'uso del sistema.
