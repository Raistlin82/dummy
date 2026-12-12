# Perimetro dell'analisi

Tutte le informazioni sono state lette in sola lettura sul sistema S4H (S/4HANA 2025, SAP_BASIS 816). Nessun dato è stato modificato.

## Namespace richiesto
ZNOVA* (oggetti custom con prefisso ZNOVA e contenuto dei package ZNOVA*).

## Package e oggetti
Package radice: ZNOVA, sotto la struttura ZNOVA_STR. Sotto-package: ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_TOOLS, ZNOVA_CLEAN.

| Package | Oggetti per tipo | Totale |
|---|---|---|
| ZNOVA | Tipi tabella 1; Domini 3; Elementi dati 4; Tabelle/strutture 3; Classi 1; Interfacce 1; Varianti di controllo 1 | 14 |
| ZNOVA_FI | Tipi tabella 2; Gruppi di funzioni 1; Programmi/include 7; Classi 4; Interfacce 1 | 15 |
| ZNOVA_MM | Gruppi di funzioni 1; Programmi/include 7; Classi 4; Interfacce 1 | 13 |
| ZNOVA_OBSOLETE | Tabelle/strutture 1; Gruppi di funzioni 2; Classi 2; Interfacce 1; Programmi/include 6 | 12 |
| ZNOVA_SD | Tabelle/strutture 1; Gruppi di funzioni 2; Programmi/include 11; Classi 7; Interfacce 1 | 22 |
| ZNOVA_TOOLS | Classi 1; Programmi/include 3 | 4 |
| ZNOVA_CLEAN | nessun contenuto restituito (non verificato, ha l'aspetto di vuoto) | 0 |

Totale oggetti nel perimetro: 80 (esclusi i 6 package). Per tipo: Tipi tabella 3; Domini 3; Elementi dati 4; Tabelle/strutture 5; Classi 19; Interfacce 5; Varianti di controllo 1; Gruppi di funzioni 6; Programmi/include 34.

Note: tre include (ZNOVA_FI_DUNNING_NOTES_TOP, ZNOVA_MM_MASS_CHANGE_TOP, ZNOVA_SD_BILLING_RUN_F01) appartengono al report che li include e sono analizzati con esso. I gruppi di funzioni sono analizzati insieme ai loro include. Il package ZNOVA_OBSOLETE, per il nome, contiene probabili candidati alla dismissione: da confermare con i dati d'uso, oggi non disponibili.

## Oggetti esclusi e motivo
- Package ZNOVA_STR: package di sola struttura, non contiene codice.
- Namespace SAP non Z (/ACCGO/, /1BS/, /1CRMES/, /1CRMWSC/, /1FTLM/, /1SAP1/, /1SDBF12L/, /1WDA/): codice standard SAP, non custom. La ricerca è stata troncata a 200 risultati (188 in /ACCGO/); nessun namespace di partner o cliente è stato riconosciuto.
- Routine cliente nel namespace SAP (VOFM, GGB0/GGB1, workflow, HR): fuori perimetro perché non controllate.

## Punti non controllati
- Namespace registrati (TRNSPACE): non controllato.
- Routine di formula (TFRM) e T80D: non controllato.
- Collegamenti eventi (SWETYPECOU): non controllato.
- Ricerche workflow (PDWS/PDTS), GGB0/GGB1, HR: non controllato.
- Contenuto del package ZNOVA_CLEAN: non verificato.
- Dati d'uso: non disponibili (monitor d'uso non attivo); vedere il documento sull'uso.
- Il controllo Z_CLEAN_CORE (tipo CHKV) non è stato letto nel dettaglio.
