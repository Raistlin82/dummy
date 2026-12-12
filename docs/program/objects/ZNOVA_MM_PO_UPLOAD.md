# Dossier unità ZNOVA_MM_PO_UPLOAD

- **Unità**: ZNOVA_MM_PO_UPLOAD
- **Oggetti**: PROG ZNOVA_MM_PO_UPLOAD (package ZNOVA_MM, livello di partenza B)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: B → A (da confermare: la simulazione TESTRUN non ha un parametro nel business object)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata); il livello B resta il ripiego solo se la prova a runtime fallisce
- **Impegno (ipotesi, qualitativo)**: alto · **Rischio**: medio
- **Revisione A-02**: da confermare, 12/12/2026, ScheduleLineDeliveryDate di I_PurchaseOrderTP_2 è modificabile e il mapping usa le stesse strutture della BAPI; restano la simulazione e il file

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 2015 degli acquisti: legge da un file CSV del portale fornitori (ordine;posizione;materiale;nuova data AAAAMMGG) le nuove date di consegna e le applica agli ordini d'acquisto con BAPI_PO_CHANGE. È in modalità test per default; fuori dal test fa BAPI_TRANSACTION_COMMIT. Chi lo usa sono gli acquisti (dal commento); frequenza, utenti e criticità non sono noti (dati d'uso assenti, proprietario di business non letto). Impatto: scrive le date di consegna degli ordini, quindi influenza pianificazione e solleciti; il report non legge l'esito della BAPI (la tabella RETURN non è valutata), quindi un rifiuto di SAP resta invisibile.

## Codice e where-used

Report ZNOVA_MM_PO_UPLOAD (73 righe lette). PARAMETERS P_FILE (RLGRAP-FILENAME) e P_TEST (default 'X'). START-OF-SELECTION: `CALL FUNCTION 'GUI_UPLOAD'` (r.30, filetype ASC, file locale sul PC) in una tabella di stringhe; SPLIT di ogni riga su ';' in TY_LINE (EBELN, EBELP, MATNR a 18, EINDT di 8 caratteri); per ogni riga riempie BAPIMEPOSCHEDULE (po_item, sched_line '0001', delivery_date) e BAPIMEPOSCHEDULX e chiama `CALL FUNCTION 'BAPI_PO_CHANGE'` (r.58) con TESTRUN = P_TEST; se non è test, `BAPI_TRANSACTION_COMMIT` con WAIT; scrive ordine, posizione, materiale e data.

Tabelle SAP lette o scritte direttamente: nessuna (la scrittura passa dalla BAPI). Chiamate: GUI_UPLOAD, BAPI_PO_CHANGE, BAPI_TRANSACTION_COMMIT. Strutture: BAPIMEPOSCHEDULE, BAPIMEPOSCHEDULX, BAPIRET2. Interfaccia: PARAMETERS, WRITE e lettura di un file dal PC locale. Chiamanti: nessun chiamante statico (where-used 12/12/2026). Osservazioni: la riga di schedulazione è fissa '0001', il materiale letto dal file non è usato dalla BAPI e il campo è di 18 caratteri, l'esito RETURN non è valutato.

Righe lette: 73 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| FUNC GUI_UPLOAD | Lettura del file CSV dal PC locale (r.30) | NOT_RELEASED (C0, C1); API classica (B) | nessuno letto | Stato di rilascio sul sistema S4H e Cloudification Repository (classicAPI B), 12/12/2026 | In ABAP Cloud non esiste l'accesso al PC locale: serve un'altra gestione del file. |
| FUNC BAPI_PO_CHANGE | Modifica della data di consegna della schedulazione (r.58) | NOT_RELEASED (C0, C1); API classica transazionale (B) | business object I_PURCHASEORDERTP_2 (released A, MM-PUR-PO, dato del ricercatore) per analogia; successore non dichiarato da API_STATE | Stato di rilascio sul sistema S4H, ATC Z_CLEAN_CORE e Cloudification Repository, 12/12/2026 | Definizione letta: copertura delle schedulazioni confermata dal mapping. |
| FUNC BAPI_TRANSACTION_COMMIT | Commit dopo la BAPI fuori dal test | C1 RELEASED | non necessario con EML (COMMIT ENTITIES) | Stato di rilascio sul sistema S4H, 12/12/2026 | — |
| TABL BAPIMEPOSCHEDULE | Struttura della schedulazione per BAPI_PO_CHANGE | NOT_RELEASED (C0, C1) | nessuno | Stato di rilascio sul sistema S4H, 12/12/2026 | Nessun finding ATC; non nel dataset del ricercatore. |
| TABL BAPIMEPOSCHEDULX | Struttura dei flag della schedulazione | NOT_RELEASED (C0, C1) | nessuno | Stato di rilascio sul sistema S4H, 12/12/2026 | Nessun finding ATC; non nel dataset del ricercatore. |
| TABL BAPIRET2 | Tabella dei messaggi della BAPI | C1 RELEASED | non necessario con EML (failed e reported) | Stato di rilascio sul sistema S4H, 12/12/2026 | — |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **NOTE** — Nota SAP 3578329 (API classiche, livello B). Estratto: La guida DSAG indica il livello B per le tecnologie classiche (IDoc, ALV Grid, API classiche) con rimando alla nota 3578329; il testo della nota non è stato letto. Perché conta: Sostiene il livello B come ripiego ammesso on-premise per le API classiche usate o candidate in questa unità. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Estratto: I report non fanno più parte di ABAP Cloud; successori: app Fiori (RAP) e application job. Il livello B comprende tecnologie classiche come IDoc o ALV Grid. Perché conta: La lista WRITE o la schermata di selezione dell'unità non sono rilasciate per ABAP Cloud: l'obiettivo A richiede una nuova interfaccia o un job. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5). Estratto: Interfacce UI5 scritte solo in ABAP, senza OData né RAP; licenza MIT; progetto community senza supporto SAP; installazione con abapGit; il ramo per S/4HANA 2025 candidato è main; compatibilità esplicita con SAP_BASIS 816 non trovata. Perché conta: Alternativa per la nuova interfaccia di un report piccolo e interno. Sul sistema S4H il frontend Z2UI5 risulta presente ma il ramo non è determinato e abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 abapGit fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis». (letto il 12/12/2026)
- **CR** — Cloudification Repository (dataset on_premise), FUNC BAPI_PO_CHANGE, FUNC GUI_UPLOAD, BAPI_TRANSACTION_COMMIT e business object I_PURCHASEORDERTP_2.. Stato di rilascio: BAPI_PO_CHANGE e GUI_UPLOAD: API classica (B); I_PURCHASEORDERTP_2: released A → I_PURCHASEORDERTP_2 (per analogia). Estratto: BAPI_PO_CHANGE e GUI_UPLOAD: livello B, API classiche; BAPI_TRANSACTION_COMMIT: released A; I_PURCHASEORDERTP_2: released A (MM-PUR-PO). Campi e azioni modificabili della BDEF non letti: il tool non espone le BDEF. Perché conta: Dà il livello B di partenza e il candidato di scrittura rilasciata per il livello A; la copertura delle schedulazioni resta ipotesi. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API | 3 | B | no | 30 | `CALL FUNCTION 'GUI_UPLOAD'` | Livello B (API classica). Per il livello A: sostituire la lettura del file da PC con un'altra gestione del file (schermata di upload abap2UI5 o file su server applicativo), da verificare; nessuna API rilasciata di sostituzione letta. |
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 58 | `CALL FUNCTION 'BAPI_PO_CHANGE'` | Livello B (API classica). Per il livello A: MODIFY ENTITIES OF I_PURCHASEORDERTP_2 con le date di consegna delle schedulazioni, leggendo failed e reported, e COMMIT ENTITIES; la copertura di BAPIMEPOSCHEDULE e BAPIMEPOSCHEDULX è confermata dal mapping della definizione letta. |

Rilievi non Clean Core: stringa senza elemento di testo («No file given», priorità 3) e avviso sui fusi orari del sistema S4H (cache SLIN).

## Ragionamento

I fatti: due rilievi Clean Core di priorità 3, le API classiche GUI_UPLOAD e BAPI_PO_CHANGE: livello B di partenza; l'ATC e API_STATE concordano (NOT_RELEASED senza successore dichiarato). Le fonti: il business object I_PURCHASEORDERTP_2 è rilasciato A nel dato del ricercatore e può sostituire BAPI_PO_CHANGE con EML, ma la BDEF non è stata letta: copertura delle schedulazioni (BAPIMEPOSCHEDULE e BAPIMEPOSCHEDULX) e modificabilità delle date di consegna sono ipotesi, quindi la destinazione A è «da confermare». GUI_UPLOAD non ha un'API rilasciata di sostituzione: la lettura del file dal PC locale va riprogettata, con abap2UI5 solo per la schermata (stato «dopo l'installazione da parte di Basis») o con un file su server: non verificato. Il livello raggiungibile è A con riscrittura (EML più gestione del file), impegno alto e rischio medio; il livello B, già quello di oggi, resta il ripiego ammesso on-premise. La strada è sullo stack: l'ordine d'acquisto è un dato transazionale locale. L'unità dipende dalle decisioni comuni sulle scritture, sui report classici e sul package ABAP Cloud.

Stima: l'impegno del piano è 4-8,5 giorni persona con confidenza bassa; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: da confermare, livello A. BAPI_PO_CHANGE → I_PurchaseOrderTP_2 (rilasciata, C1): ScheduleLineDeliveryDate (mapping eindt) è modificabile, le chiavi sono PurchaseOrder, PurchaseOrderItem e ScheduleLine e il mapping usa le stesse strutture BAPIMEPOSCHEDULE e BAPIMEPOSCHEDULX. Restano due vuoti reali: la simulazione (nessun TESTRUN nel business object) e GUI_UPLOAD.

Rettifica dopo la revisione di A-02: il passo «leggere la definizione» è fatto e diventa la prova a runtime della simulazione; il codice proposto usa l'entità di schedulazione (nome da confermare in ADT) con UPDATE FIELDS ( ScheduleLineDeliveryDate ); con P_TEST attivo si fa ROLLBACK ENTITIES, altrimenti COMMIT ENTITIES; il campo MATNR del file (CHAR 18) è solo stampato e con MATNR di 40 caratteri va allargato o tolto (D-MATNR-40). Impegno 3,75-7,5 giorni persona (era 4-8,5).

Punto da verificare e impegno: TESTRUN senza parametro nel business object (simulazione = MODIFY senza COMMIT + ROLLBACK ENTITIES, da provare a runtime); GUI_UPLOAD senza successore (file da abap2UI5). Impegno 0,25-0,5 pd (impegno totale 3,75-7,5 pd, era 4-8,5).

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| BAPI_PO_CHANGE-PURCHASEORDER | I_PurchaseOrderTP_2.PurchaseOrder (chiave) | verificato | definizione di R_PURCHASEORDERTP |
| BAPIMEPOSCHEDULE-PO_ITEM | PurchaseOrderItem (chiave, readonly:update) | verificato | idem |
| BAPIMEPOSCHEDULE-SCHED_LINE | ScheduleLine (chiave, mapping etenr) | verificato | idem |
| BAPIMEPOSCHEDULE-DELIVERY_DATE | ScheduleLineDeliveryDate (mapping eindt, modificabile) | verificato | idem r.633-640 |
| BAPIMEPOSCHEDULX | %control dell'EML | verificato (mapping for meposchedule control meposchedulex) | idem |
| TESTRUN | — nessun parametro | GAP | letture sul sistema, punto A5 |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Riscrivere la modifica delle date di consegna con EML su I_PURCHASEORDERTP_2 in una classe del package ABAP Cloud di destinazione e sostituire GUI_UPLOAD e la schermata di selezione con una nuova gestione del file e dell'interfaccia.

Pro: Elimina BAPI_PO_CHANGE, GUI_UPLOAD e il commit esplicito; L'esito della modifica diventa leggibile (failed e reported). Contro: Simulazione (TESTRUN) da provare a runtime: il business object non ha un parametro di test; Il caricamento da PC locale va riprogettato; impegno alto. Impegno alto, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: I_PURCHASEORDERTP_2 è rilasciato (C1) sul sistema; ScheduleLineDeliveryDate è modificabile e il mapping usa le stesse strutture della BAPI: livello A raggiungibile. |
| Impegno | 2 | Stima dell'analisi: riscrittura della scrittura più gestione del file e nuova interfaccia; impegno alto. |
| Rischio | 3 | Stima dell'analisi: copertura dei campi non verificata e file da riprogettare; rischio medio. |
| Impatto sul business | 3 | Scrive le date di consegna degli ordini: impatto su pianificazione e solleciti (ipotesi sull'uso). |
| Dipendenze e prerequisiti | 2 | Dipendenze: decisioni comuni sulle scritture, sui report classici e sul package ABAP Cloud, tutte aperte. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: business object rilasciato, contratto stabile negli upgrade. |
| Costo | 2 | Ipotesi: costo alto, proporzionale all'impegno. |

### Sullo stack, livello B

Restare a livello B: tenere GUI_UPLOAD e BAPI_PO_CHANGE (API classiche) con la UI invariata.

Pro: Nessuna modifica: il codice è già a livello B; Nessuna dipendenza dalla BDEF. Contro: Livello finale B; Le API classiche non hanno la stabilità dei contratti rilasciati (ipotesi). Impegno basso, rischio basso.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Cosa dice SAP: il livello B è ammesso on-premise per le API classiche (guida DSAG, nota 3578329 citata, testo non letto). |
| Impegno | 5 | Nessuna modifica del codice, già a livello B secondo l'ATC. |
| Rischio | 4 | Ipotesi: comportamento invariato e già in uso. |
| Impatto sul business | 4 | Ipotesi: nessuna differenza per gli acquisti. |
| Dipendenze e prerequisiti | 4 | Ipotesi: nessun prerequisito nuovo. |
| Sostenibilità negli upgrade | 2 | Ipotesi: le API classiche non hanno garanzie di contratto negli upgrade (la guida DSAG indica A come preferito). |
| Costo | 5 | Ipotesi: nessun costo di sviluppo. |

### Side-by-side su SAP BTP (non è la strada proposta)

ZNOVA_MM_PO_UPLOAD scrive le schedulazioni degli ordini d'acquisto con BAPI_PO_CHANGE, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Ipotesi: il livello A sarebbe misurato su BTP, ma nessun servizio rilasciato né destinazione è stato letto. |
| Impegno | 1 | Ipotesi: nuovo progetto su SAP BTP con replica o API dei dati locali. |
| Rischio | 2 | Ipotesi: consistenza e latenza dei dati locali S/4. |
| Impatto sul business | 2 | Ipotesi: cambia il canale di accesso per gli utenti. |
| Dipendenze e prerequisiti | 1 | Ipotesi: richiede subaccount BTP, destinazione e servizi rilasciati inesistenti in questa simulazione. |
| Sostenibilità negli upgrade | 4 | Ipotesi: disaccoppiato dagli upgrade S/4 se usa API rilasciate. |
| Costo | 1 | Ipotesi: licenze e operatività BTP in più. |

### Ritiro

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_PO_UPLOAD: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), il file arriva dal portale fornitori (uso ricorrente plausibile), i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_PO_UPLOAD con parità approvata; nessuna app per il caricamento di date di consegna da file del portale fornitori è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_PO_UPLOAD con parità approvata; nessuna app per il caricamento di date di consegna da file del portale fornitori è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_PO_UPLOAD è logica di caricamento file e scrittura con BAPI_PO_CHANGE, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_PO_UPLOAD scrive le schedulazioni degli ordini d'acquisto con BAPI_PO_CHANGE, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_PO_UPLOAD non ha una parte da tenere on-stack e una da portare su BTP: il caricamento del file e la scrittura delle schedulazioni vanno insieme sullo stesso ordine locale.
- **Wrapper**: Un wrapper non è la prima scelta per ZNOVA_MM_PO_UPLOAD: BAPI_PO_CHANGE e GUI_UPLOAD sono già classic API B e il candidato I_PURCHASEORDERTP_2 porta al livello A; il wrapper di livello B è il ripiego.
- **Livello B**: Livello B per ZNOVA_MM_PO_UPLOAD: è il livello di oggi (GUI_UPLOAD e BAPI_PO_CHANGE, API classiche) e il ripiego ammesso on-premise; non primario perché A è raggiungibile con riscrittura (la data di consegna è modificabile, letto nella revisione).
- **Interfaccia per il livello A**: abap2UI5: il frontend Z2UI5 è presente sul sistema S4H ma il ramo (main o cloud) e la compatibilità con SAP_BASIS 816 non sono verificati; abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis»; progetto community MIT senza supporto SAP. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per questo report abap2UI5 vale solo per la schermata di selezione e di upload: la lettura del file da PC locale (GUI_UPLOAD) va riprogettata, non verificato.
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_PO_UPLOAD: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), il file arriva dal portale fornitori (uso ricorrente plausibile), i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-WRITE-API** — Strategia per le scritture dirette sui dati SAP (stato OPEN, decide: Architetto A-02 con i responsabili funzionali FI, SD e MM). Le unità che scrivono dati SAP entrano in wave dopo questa decisione.
- **D-CLASSIC-REPORT-UI** — Strada dei report classici (WRITE, ALV, dynpro, upload) (stato OPEN, decide: Architetto A-02, Basis (installazione) e proprietari dei report). Le unità elencate entrano in wave dopo questa decisione.
- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Simulazione (TESTRUN) con MODIFY senza COMMIT e ROLLBACK ENTITIES: da provare a runtime.
- Nome dell'entità di schedulazione nel codice proposto: da confermare in ADT.
- Gestione del file in ABAP Cloud: abap2UI5 o server applicativo, da decidere con gli acquisti e Basis.
- Uso reale e utenti: dati d'uso assenti.
- Ramo e compatibilità di abap2UI5 con SAP_BASIS 816: non verificati.

Cosa servirebbe per verificare:

- Simulazione con ROLLBACK ENTITIES: Prova a runtime su un ordine di prova
- Gestione del file in ABAP Cloud: Decisione con gli acquisti e Basis
- Utenti, frequenza e criticità: SCMON/SUSG con Basis e intervista agli acquisti

## Stima dell'impegno

- **Intervallo**: 3,75-7,5 giorni persona (somma dei passi del piano).
- **Confidenza**: bassa.
- **Da cosa dipende**: scrittura con EML al posto di BAPI_PO_CHANGE, parsing e conversione del file e un'app con caricamento file; la definizione del business object è letta e resta la prova a runtime della simulazione.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Modifica delle date di consegna con EML su I_PurchaseOrderTP_2 in una classe e app abap2UI5 con caricamento del file al posto di GUI_UPLOAD.

1. Classe di servizio: lettura delle righe del file e modifica della data di consegna con EML su I_PurchaseOrderTP_2: 2-4 giorni persona. il blocco BAPI_PO_CHANGE di sedici righe diventa una MODIFY ENTITIES con failed e reported, più il parsing del file e la conversione CHAR 8 in data; la definizione del business object è letta
2. App abap2UI5 ZCL_NOVA_MM_PO_UPLOAD_APP con selezione del file al posto di GUI_UPLOAD e PARAMETERS: 1,5-3 giorni persona. una classe applicativa di circa cinquanta righe con caricamento del file nel browser e una lista di risultati; il componente di upload del framework va controllato sulla versione installata
3. Prova a runtime della simulazione: MODIFY senza COMMIT e ROLLBACK ENTITIES su un ordine di prova: 0,25-0,5 giorni persona. una prova a runtime su un ordine di prova e il confronto con il TESTRUN della BAPI, senza codice nuovo

**Punti aperti**:
- Nome dell'entità di schedulazione nel codice proposto: da confermare in ADT
- Simulazione (TESTRUN) con MODIFY senza COMMIT e ROLLBACK ENTITIES: da provare a runtime
- Gestione del file in ABAP Cloud: abap2UI5 o server applicativo, da decidere con gli acquisti e Basis
- Compatibilità di abap2UI5 con SAP_BASIS 816: non verificata; Metodi e nomi del framework come nel ramo main di abap2UI5: da confrontare con la versione installata sul sistema (ramo non determinato).
- Campo MATNR del file (CHAR 18) con MATNR di 40 caratteri: decisione D-MATNR-40
