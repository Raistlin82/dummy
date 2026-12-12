# Informazioni di sistema — S4H

_Letto in sola lettura sul sistema il 12/12/2026._

## Sistemi del programma

| Sistema | Ruolo | Release | Collegamento |
|---|---|---|---|
| S4H (S/4HANA 2025 sviluppo) | Sistema di sviluppo | SAP_BASIS 816 (S/4HANA 2025, componente S4CORE 109) | Collegato in sola lettura tramite ADT |

L'analisi Clean Core è una simulazione in sola lettura: nessuna scrittura su SAP, nessuna richiesta di trasporto, nessuna ondata, nessun pacchetto di destinazione.

## Identità

| Campo | Valore |
|---|---|
| SID | S4H (indicato dalla configurazione del programma, non restituito dal sistema) |
| Tipo di sistema | On-premise (rilevato dalla verifica del sistema) |
| Release ABAP | 816 |
| Kernel | non letto |
| Mandante | non letto |
| Lingua | non letta |
| Utente tecnico di lettura | KEY2_DEV |

## Release e componenti principali

Sono installati 90 componenti; di seguito i principali.

| Componente | Release | Livello patch | Descrizione |
|---|---|---|---|
| SAP_BASIS | 816 | 0001 | Componente base |
| SAP_ABA | 816 | 0001 | Application basis |
| SAP_UI | 816 | 0001 | Interfaccia utente SAP |
| SAP_GWFND | 816 | 0001 | Gateway Foundation |
| S4CORE | 109 | 0001 | S/4HANA core |
| S4CEXT | 109 | 0001 | S/4HANA Applications EXT |
| ST-PI | 740 | 0033 | Plug-in di servizio |
| HOME / LOCAL | DEV | 0000 | Sviluppo cliente e locale |

Altri componenti rilevanti: add-on di settore e di funzione S/4HANA (release 809, per esempio IS-OIL, IS-UT, IS-PRA, IS-PS-CA, EA-PS, EA-DFPS, FI-CAX, MDG_APPL, MDG_FND), PERSONAS 300 e FIORI X1 HCM 605. Il resto dei componenti ha release tra 100 e 740.

## Funzionalità disponibili (ARC-1)

| Funzionalità | Disponibile | Modalità | Nota |
|---|---|---|---|
| RAP / CDS | sì | auto | Sviluppo RAP/CDS disponibile |
| AMDP | sì | auto | Debug AMDP disponibile |
| HANA | sì | auto | Dedotta dai componenti installati; la verifica diretta non ha risposto (servizio ICF non attivo) |
| UI5 / Fiori BSP | sì | auto | Disponibile |
| Trasporti (CTS) | sì | auto | Gestione trasporti disponibile |
| abapGit | no | auto | Servizio ICF non attivo |
| gCTS | no | disattivata | Disattivata da configurazione |
| Repository UI5 | no | disattivata | Disattivata da configurazione |
| FLP | no | disattivata | Disattivata da configurazione |
| Ricerca testuale nel sorgente | no | — | Non supportata dal backend SAP (SADT_REST 020) |

Accesso di ricerca e accesso ai trasporti: verificati, presenti.

## Varianti ATC

- Varianti presenti sul sistema: 223.
- Variante predefinita del sistema: ZABAP_CLOUD_DEVELOPMENT.
- **Variante da usare per ogni ATC di questo sviluppo: ABAP_CLEAN_CORE_DEVELOPMENT** («Variant for clean core development»), presente sul sistema, anche se la predefinita è diversa.
- Altre varianti rilevanti presenti: Z_CLEAN_CORE (cliente), ABAP_CLOUD_DEVELOPMENT_DEFAULT, ABAP_CLOUD_DEVELOPMENT_3TIER, ABAP_CLOUD_DEVELOPMENT_PARTNER, ABAP_CLOUD_READINESS.
- Variante di readiness della release di arrivo: S4HANA_READINESS_2025 (esiste anche S4HANA_READINESS_2025_NO_FLE). Sono presenti inoltre le varianti di readiness dalla 1511 alla 2023, S4HANA_READINESS, S4HANA_READINESS_REMOTE e S4HANA_READINESS_SAPQUERY.
- La registrazione della variante di readiness (per l'esecuzione remota) è un'azione che spetta a una persona; non viene eseguita in automatico.

## SPDD e SPAU

Non letto: lo stato degli adeguamenti di dizionario (SPDD) e di repository (SPAU) non è disponibile in sola lettura. Da verificare con il team Basis in occasione dell'aggiornamento.

## Sistema di controllo centrale e note SAP

Non letto: i dati non indicano un sistema centrale di controllo ATC né note SAP collegate. Dubbio da chiarire con il team Basis.

## Pacchetti e trasporti

| Layer di trasporto | Descrizione | Destinazione |
|---|---|---|
| (vuoto) | Sviluppi locali, nessun trasporto | — |
| SAP | Layer SAP | CL5 |
| ZS4H | Layer di trasporto locale | — |

Pacchetti: nessun pacchetto di destinazione definito, perché l'analisi è in sola lettura. Rotte di trasporto oltre il layer SAP verso CL5: non lette.

## abap2UI5

Una ricerca in sola lettura di Z2UI5* ha trovato sul sistema il frontend abap2UI5 (applicazione WAPA Z2UI5, descrizione «abap2UI5 frontend (generated)») e nodi SICF nel pacchetto $ABAP2UI5_03_02. Il framework è quindi presente; il ramo (main o cloud) non è determinato. Informazione puramente indicativa, non un prerequisito.

## Vincoli RAP e indicazioni di codifica

- Endpoint RAP: disponibile.
- Dialetto ABAP: non letto (preset di lint non letto); release 816 di tipo on-premise, ma per il Clean Core si applica la variante ABAP_CLEAN_CORE_DEVELOPMENT.
- Trasporti abilitati; in questa analisi non viene creato alcun trasporto.
- Cautela: ricerca testuale nel sorgente non supportata, quindi l'individuazione degli usi si basa sull'analisi ATC e sulla lettura dei singoli oggetti.

## Analisi ereditata

Nulla da ereditare: a questo sviluppo non è stata inviata alcuna unità di un'analisi Clean Core.

## Dubbi aperti

- SID indicato dalla configurazione, non confermato dal sistema.
- Kernel, mandante, lingua e preset di lint: non letti.
- SPDD/SPAU, sistema di controllo centrale e note SAP: non letti.
- Ramo di abap2UI5 non determinato.
