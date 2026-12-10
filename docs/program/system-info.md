# System Info: S4H

_Generato: 2026-12-10 (passo CR_DISCOVER, A-04) · Fonte: letture di Nova ARC-1 fatte dalla copia del Lead (SOURCES_CHECK.md del 2026-12-05 e docs/program/research/CR_DISCOVER/sap-reads-summary.md del 2026-12-10). A-04 non ha una connessione SAP: nessuna lettura propria._

## Identità

| Campo | Valore |
|---|---|
| SID | S4H |
| Tipo di sistema | on-premise (systemType onprem, da configurazione) |
| Release | SAP S/4HANA 2025 FPS01 (S4CORE 109 SP01, SAP_BASIS 816 SP01) |
| Versione ABAP | ABAP Standard (codice del cliente non in ABAP for Cloud Development) |
| Kernel | non letto |
| Client | non letto |
| Lingua | non letta |
| Utente ARC-1 | KEY2_DEV |

## Componenti principali

| Componente | Release | Note |
|---|---|---|
| SAP_BASIS | 816 | SP 0001 (SAPK-81601INSAPBASIS) |
| SAP_ABA | 816 | SP 0001 |
| SAP_GWFND | 816 | SP 0001 |
| SAP_UI | 816 | SP 0001 |
| S4CORE | 109 | SP 0001 (SAPK-10901INS4CORE) |
| S4FND | 109 | SP 0001 |

Totale componenti letti: 90 (SOURCES_CHECK.md §2).

## Funzioni disponibili (SAPManage features, probedAt 2026-12-05T12:30:48Z)

| Funzione | Disponibile | Note |
|---|---|---|
| HANA | sì | |
| abapGit | sì | |
| RAP / CDS | sì | |
| AMDP | sì | |
| UI5 BSP | sì | |
| Trasporti CTS | sì | ma authProbe transportAccess = false (HTTP 503) |
| gCTS, ui5repo, FLP | no | disattivati da configurazione |
| Ricerca (SAPSearch) | parziale | authProbe searchAccess = false (HTTP 503); la ricerca per nome funziona, quella nel sorgente NON è supportata dal backend (SADT_REST 020) |

## Capacità e limiti della connessione ARC-1 per questa analisi

- Sola lettura. Nessuna scrittura, nessun trasporto, nessun quick fix applicato (analisi in simulazione).
- Tabelle di sistema non leggibili: manca l'ambito «data» sulla connessione (TRNSPACE, TFRM, T80D, SWETYPECOU, T77S0 non lette: assunzioni e punti non controllati in docs/program/assumptions.json).
- Ricerca nel sorgente (SAPSearch source_code): non supportata → i chiamanti dentro modifiche e user exit non sono esclusi.
- API_STATE delle viste BSID_VIEW … BSIS_VIEW come DDLS: HTTP 400; come TABL: nessun contratto.
- Chiamate in parallelo: 5 letture hanno risposto una volta HTTP 503; rilette in sequenza con successo.
- Estrazione dei campi delle viste CDS: il parser omette alcuni campi chiave e annotati; i nomi non visibili sono marcati «atteso, da confermare» nelle mappe campo per campo.

## ATC

| Voce | Valore |
|---|---|
| Variante di valutazione usata | ABAP_CLEAN_CORE_DEVELOPMENT («Variant for clean core development», esiste sul sistema: 01-atc-variants.json) |
| Variante di default del sistema | ZABAP_CLOUD_DEVELOPMENT (non usata) |
| ABAP_CLOUD_READINESS | non verificata (non emersa nella lista letta) |
| Esito delle corse | **0 oggetti processati** su 72 oggetti (4 lotti + singoli, resultFormat structured e legacy): `ATC_NO_OBJECTS_PROCESSED`. I finding sono **sconosciuti**, non zero. Risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208 (createdAt 2026-12-10T14:13:21Z): objectCount 0 |
| Causa | non accertata (possibili: la variante non si applica a oggetti in ABAP Standard, configurazione ATC/oggetti esenti): da far verificare a una persona in transazione ATC |
| Stato della nota SAP 3627152 sul sistema | non letto (punto non controllato: serve per risolvere i «conflitti» tra API_STATE e Cloudification Repository sulle classic API) |
| Quick fix | nessuna proposta (4 provati sugli avvisi di sintassi) |
| Evidenza sostitutiva per i livelli | stato di rilascio sul sistema (API_STATE) + controllo di sintassi |

## abap2UI5

- **Presente in sviluppo (presenza certa, completezza non provata)**: SAPSearch «Z2UI5*» restituisce 50 oggetti (tetto di ricerca raggiunto: l'elenco può essere parziale, quindi l'installazione completa non è provata) nei package locali `$ABAP2UI5_*` (46 classi Z2UI5_CL_*, applicazione BSP Z2UI5, 3 servizi SICF Z2UI5). Nessun oggetto nello spazio dei nomi /ABAP2UI5/.
- I package locali (`$`) non sono trasportabili: **pronto in sviluppo; per la produzione serve l'installazione da parte di Basis** in un pacchetto trasportabile.
- Licenza MIT secondo il README (LICENSE non letto). Il livello Clean Core di un'app abap2UI5 lo misura l'ATC sul codice dell'app: il framework non lo alza da solo.

## Revisione indipendente (CR_DISCOVER-explain-abap-code.md)

- Conflitto API_STATE (C1 NOT_RELEASED) / Cloudification Repository (classicAPI B) su BAPI_PO_CHANGE, GUI_UPLOAD, GUI_DOWNLOAD, READ_TEXT, BAPI_SALESORDER_CHANGE, CONVERSION_EXIT_MATN1_INPUT: dichiarato, tenuto B (regola skill).
- Strumenti NOVA nel package ZNOVA_TOOLS (ZNOVA_USAGE_DRIVER, ZNOVA_USAGE_JOB) chiamano dinamicamente oggetti del perimetro: i dati SCMON/SUSG sarebbero falsati.
- Simplification Item (ID/testo) e nota 3627152 non letti; elementi di dati classici e attributo remote-enabled non verificati.

## Vincoli di package e trasporto

- Struttura: ZNOVA_STR (struttura) → ZNOVA, ZNOVA_FI, ZNOVA_MM, ZNOVA_OBSOLETE, ZNOVA_SD, ZNOVA_TOOLS (escluso). Dettaglio in docs/program/perimeter.md.
- Trasporti: nessuna chiamata di trasporto in questa analisi. Dalle versioni campione: S4HK903412 / S4HK903413 (caricamento del 2026-11-20, «NOVA - Setup package»).
- Pacchetto ABAP Cloud di destinazione per il codice riscritto: non esiste/non approvato (decisione D_ABAP_CLOUD_TARGET).

## Vincoli RAP (istantanea)

- RAP/CDS disponibile (probe 2026-12-05); l'analisi non genera RAP. SAPLint non letto (preset e dialetto ABAP non letti).

## Indicazioni di lavoro

- Release 2025 on-premise: sono ammessi A (ABAP Cloud on-stack, side-by-side) e B (classic API); C solo come eccezione governata.
- Preferire API rilasciate (C1 RELEASED sul sistema) e verificarle con API_STATE prima di ogni uso.
- Rigenerare dopo un aggiornamento di release/support package.
