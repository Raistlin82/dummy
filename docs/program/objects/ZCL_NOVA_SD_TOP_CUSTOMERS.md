# Dossier — unità ZCL_NOVA_SD_TOP_CUSTOMERS — Primi clienti per valore degli ordini

- **Unità**: ZCL_NOVA_SD_TOP_CUSTOMERS
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_TOP_CUSTOMERS (C, TO_ADAPT)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): basso / basso
- **Revisione A-02**: confermata; VBAK aggregata → I_SalesDocument senza hint Oracle: mappa verificata. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Restituisce i dieci clienti con il maggior valore d'ordini di un'organizzazione commerciale a partire da una data: somma NETWR per cliente, ordina in modo decrescente e tiene i primi dieci. Il commento dichiara una messa a punto del 2015 per l'ottimizzatore Oracle (hint sull'indice VBAK~VKO).

Chi la usa: nessun chiamante statico (where-used); consumer non verificati (probabilmente un report o una classe di analisi vendite: ipotesi). Quando: non letto. Impatti: il risultato somma importi in valuta di documento senza conversione (VBAK-NETWR); è un comportamento da conservare o da chiarire con il business, non un effetto del refactoring.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_TOP_CUSTOMERS (36 righe lette): tipo ty_top (KUNNR, NETWR) e il metodo get_top (SELECT con GROUP BY e hint, SORT, DELETE oltre la decima riga).
- **Tabelle SAP**: Letta: VBAK (kunnr, SUM(netwr) WHERE vkorg, erdat >= data GROUP BY kunnr, con %_HINTS ORACLE su VBAK~VKO). Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 36 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL VBAK | SELECT aggregata (SUM di NETWR per KUNNR) con hint Oracle | NOT_RELEASED | I_SalesDocument / I_SalesOrder | API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. quick fix ATC sulla lettura; nessun quick fix sull'hint |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella di oggi al successore rilasciato, riconfermata dall'architetto A-02 sui DDLS letti sul sistema (revisione del 12/12/2026).

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-KUNNR | I_SalesDocument.SoldToParty | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-NETWR | …TotalNetAmount | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-VKORG | …SalesOrganization | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-ERDAT | …CreationDate | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-VBTYP (non usato oggi) | I_SalesOrder: SDDocumentCategory = C | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL VBAK · stato: NOT_RELEASED · successore: I_SalesDocument / I_SalesOrder · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. quick fix ATC sulla lettura; nessun quick fix sull'hint Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_TOP_CUSTOMERS: decide il livello di partenza e la sostituzione.
- **CR** — Cloudification Repository, VBAK → I_SALESDOCUMENT / I_SALESORDER; DDLS I_SalesOrder · stato: VBAK NOT_RELEASED; I_SALESDOCUMENT e I_SALESORDER RELEASED (C1) · successore: I_SalesDocument, I_SalesOrder · letto il 12/12/2026. Estratto: I_SalesOrder legge da I_SalesDocument con SDDocumentCategory = C (DDLS letto); I_SalesDocument espone SalesOrganization, SoldToParty, TotalNetAmount, CreationDate. Perché conta: Fissa la vista di arrivo e la differenza di filtro rispetto alla SELECT attuale.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 23 | FROM vbak | I_SalesDocument / I_SalesOrder |
| Critical Statements | Use of Database Hint: %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")' | 2 | C | no | 28 | %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")'. | eliminare l'hint (database dedotto HANA, non confermato) |

## Ragionamento

Fatti: SELECT aggregata su VBAK (ATC C priorità 2, quick fix sì) e un hint Oracle (Critical Statements, priorità 2, C, nessun quick fix). Livello di partenza C.

Dalle fonti: I_SalesDocument espone tutti i campi usati; I_SalesOrder aggiunge il filtro categoria ordine (DDLS letto). L'hint non ha successore: si elimina. Il database è dedotto HANA dai componenti (le informazioni di sistema), non confermato.

Conclusione: A raggiungibile sullo stack con una SELECT; resta da scegliere fra I_SalesDocument (stesso insieme di righe di oggi) e I_SalesOrder (solo ordini). Estimate: impegno e rischio bassi.

**Giudizio di A-02 (12/12/2026)**: confermata. La SELECT aggregata su VBAK passa a I_SalesDocument senza hint Oracle e la mappa dei campi è verificata, compreso il filtro di categoria documento di I_SalesOrder. Piano confermato; impegno invariato (1–2 giorni persona).

- Stima (CR_ESTIMATE): l'impegno è 1–2 giorni persona con confidenza media; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: viste e API rilasciate

Aggregazione su vista rilasciata senza hint Oracle.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocument C1=RELEASED; campi verificati; l'hint (Critical Statements) sparisce |
| Impegno | 4 | una SELECT con quick fix ATC; l'hint si elimina (estimate: impegno basso) |
| Rischio | 4 | estimate: rischio basso; differenza di insieme di righe fra I_SalesDocument e I_SalesOrder da provare; prestazioni senza hint non misurate (ipotesi) |
| Impatto sul business | 4 | nessun chiamante statico; il valore somma valute diverse come oggi |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisione comune, aperta): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 5 | vista con contratto rilasciato |
| Costo | 4 | ipotesi: impegno basso |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma il calcolo dei primi clienti di ZCL_NOVA_SD_TOP_CUSTOMERS resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_TOP_CUSTOMERS |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra la classifica dei clienti per valore d'ordini: il ricercatore non ha confermato nessuna app per la classifica clienti di ZCL_NOVA_SD_TOP_CUSTOMERS (nessuna app confermata) (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_TOP_CUSTOMERS va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_TOP_CUSTOMERS: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_TOP_CUSTOMERS è una sola logica sui dati locali (VBAK).
- **Wrapper**: Non serve: per VBAK esiste un successore rilasciato (I_SalesDocument o I_SalesOrder), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B**: Non raggiungibile con la lettura diretta di VBAK: l'ATC la classifica C (priorità 2) e non esiste un'API classica che la sostituisca; B non è un ripiego per questa unità, e A è raggiungibile con I_SalesDocument o I_SalesOrder.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_TOP_CUSTOMERS: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo la scelta del package ABAP Cloud di destinazione e della language version.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Piattaforma del database (HANA solo dedotta) e prestazioni della SELECT senza hint — per verificare: Confermare il database con una verifica diretta sul sistema e misurare la SELECT su I_SalesDocument sul volume reale.
- Scelta fra I_SalesDocument e I_SalesOrder (categoria documento) e trattamento di valute diverse nella somma — per verificare: Chiarire con il business; provare il risultato contro la SELECT attuale.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Piattaforma DB: dedotta, non confermata. — per verificare: Lettura in ADT sul sistema S4H.
- Release esatta del Cloudification Repository (dataset senza release dichiarata); stato della nota 3627152: non letto. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 1–2 giorni persona (somma dei passi del piano), confidenza media.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Dopo D-ABAP-CLOUD-TARGET; passi 1 e 2 nel package classico con i test, passo 3 trasporto.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: La SELECT aggregata su VBAK diventa una SELECT aggregata su I_SalesDocument (stesso insieme di righe di oggi) senza l'hint Oracle; i tipi passano a elementi della vista; ordinamento e taglio ai dieci primi restano in ABAP; la classe si trasferisce nel package cloud.

Passi:
- Passo 1: get_top: SELECT aggregata su I_SalesDocument senza hint Oracle — 0.5–1 giorni persona. una SELECT di 8 righe con aggregazione, mappa di 6 campi, test unitario con doppio, confronto su dati reali e misura del tempo
- Passo 2: Tipi di ty_top e dei parametri da elementi di I_SalesDocument — 0.25–0.5 giorni persona. due tipi e due parametri in 12 righe, nessuna logica; il tempo va nella verifica dello stato di rilascio degli elementi di dati
- Passo 3 (organizzativo): Spostare CLAS ZCL_NOVA_SD_TOP_CUSTOMERS nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Piattaforma del database: HANA solo dedotta dai componenti, non confermata
- Scelta tra I_SalesDocument (come VBAK) e I_SalesOrder (solo ordini, categoria C): da chiarire con il business
- Trattamento di valute diverse nella somma: da chiarire con il business
- Stato di rilascio degli elementi di dati KUNNR, NETWR_AK, VKORG, ERDAT: non letto
- DCL di I_SalesDocument non letto
