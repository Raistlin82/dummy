# Dossier — unità ZCL_NOVA_SD_CUSTOMER — Anagrafica cliente e verifica dei blocchi

- **Unità**: ZCL_NOVA_SD_CUSTOMER
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_CUSTOMER (C, TO_ADAPT)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): basso / basso
- **Revisione A-02**: confermata; KNA1 → I_Customer con mappa interamente verificata. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Classe di servizio per i dati cliente: restituisce codice, nome, città e paese di un cliente (metodo get) e dice se il cliente ha un blocco ordini o un blocco di registrazione (is_blocked).

Chi la usa: nessun chiamante statico (where-used); i consumer non sono verificati. Quando: non letto (SCMON/SUSG non attivi). Impatti: è un servizio di lettura usato probabilmente da report e classi dello stesso package (ipotesi: nessun chiamante letto); i tipi pubblici ty_customer usano gli elementi di dati KUNNR, NAME1_GP, ORT01_GP, LAND1_GP, il cui stato di rilascio non è stato letto.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_CUSTOMER (38 righe lette): tipo ty_customer (KUNNR, NAME1, ORT01, LAND1) e due metodi, get e is_blocked.
- **Tabelle SAP**: Letta: KNA1 — get: kunnr, name1, ort01, land1; is_blocked: aufsd, sperr (vero se uno dei due è valorizzato). Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 38 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL KNA1 | SELECT SINGLE (kunnr, name1, ort01, land1) e SELECT SINGLE (aufsd, sperr) | NOT_RELEASED | I_Customer | API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED), 12/12/2026; I_CUSTOMER C1=RELEASED. quick fix ATC su entrambe le letture |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella di oggi al successore rilasciato, riconfermata dall'architetto A-02 sui DDLS letti sul sistema (revisione del 12/12/2026).

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KNA1-NAME1 | I_Customer.OrganizationBPName1 | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KNA1-ORT01 | I_Customer.CityName | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KNA1-LAND1 | I_Customer.Country | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KNA1-SPERR | I_Customer.PostingIsBlocked | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL KNA1 · stato: NOT_RELEASED · successore: I_Customer · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED), 12/12/2026; I_CUSTOMER C1=RELEASED. quick fix ATC su entrambe le letture Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_CUSTOMER: decide il livello di partenza e la sostituzione.
- **CR** — Cloudification Repository, KNA1 → I_CUSTOMER; nota 2265093 (Business Partner) · stato: KNA1 NOT_RELEASED; I_CUSTOMER RELEASED · successore: I_Customer · letto il 12/12/2026. Estratto: Il modello cliente/fornitore passa all'approccio Business Partner; testo della nota 2265093 non letto. Perché conta: Giustifica la lettura da I_Customer invece che da KNA1.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | FROM kna1 | I_Customer (Customer, OrganizationBPName1, CityName, Country) |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 32 | FROM kna1 | I_Customer (OrderIsBlockedForCustomer, PostingIsBlocked) |

## Ragionamento

Fatti: la classe legge solo KNA1, in due punti, con quick fix ATC su entrambi (priorità 2, C). Nessuna scrittura, nessuna chiamata SAP. Livello di partenza C.

Dalle fonti: I_Customer è RELEASED (API_STATE C1) e il suo DDLS letto contiene tutti i campi usati (Customer, OrganizationBPName1, CityName, Country, OrderIsBlockedForCustomer, PostingIsBlocked), mappati su kna1.* nel sorgente della vista.

Conclusione: A raggiungibile sullo stack con due SELECT; nessun dubbio sui campi; il resto (package di destinazione) è nella decisione comune D-ABAP-CLOUD-TARGET. Estimate: impegno e rischio bassi.

**Giudizio di A-02 (12/12/2026)**: confermata. Le due letture di KNA1 passano a I_Customer e la mappa dei campi è interamente verificata: nessun vuoto reale. Piano confermato; impegno invariato (1.25–2.25 giorni persona).

- Stima (CR_ESTIMATE): l'impegno è 1.25–2.25 giorni persona con confidenza alta; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: viste e API rilasciate

Due SELECT su I_Customer, interfaccia invariata.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_Customer C1=RELEASED; tutti i campi letti trovati nel DDLS (mappe campi verificate sui DDLS) |
| Impegno | 5 | due letture con quick fix ATC applicabile (hasQuickfix vero su entrambe) |
| Rischio | 4 | estimate: rischio basso; modello Business Partner (nota 2265093, testo non letto) può cambiare il significato dei blocchi: ipotesi |
| Impatto sul business | 4 | nessun chiamante statico; chiamanti dinamici non visibili |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisione comune, aperta): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 5 | vista con contratto rilasciato; kna1 mappata nella vista (DDLS) |
| Costo | 4 | ipotesi: impegno minimo |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma la lettura dei dati cliente di ZCL_NOVA_SD_CUSTOMER resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_CUSTOMER |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra la lettura dell'anagrafica cliente e dei blocchi: il ricercatore non ha confermato nessuna app per l'anagrafica cliente in ZCL_NOVA_SD_CUSTOMER (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_CUSTOMER va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_CUSTOMER: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_CUSTOMER è una sola logica sui dati locali (KNA1).
- **Wrapper**: Non serve: per KNA1 esiste un successore rilasciato (I_Customer), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B**: Non raggiungibile con la lettura diretta di KNA1: l'ATC la classifica C (priorità 2) e non esiste un'API classica che la sostituisca; B non è un ripiego per questa unità, e A è raggiungibile con I_Customer.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_CUSTOMER: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo la scelta del package ABAP Cloud di destinazione e della language version.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Testo della nota 2265093 (modello Business Partner) e suo effetto sul significato dei blocchi AUFSD e SPERR — per verificare: Leggere la nota e provare il risultato su un cliente bloccato prima di chiudere il livello A.
- Stato di rilascio degli elementi di dati KUNNR, NAME1_GP, ORT01_GP, LAND1_GP nei tipi pubblici — per verificare: Leggere l'API Release State di ciascun elemento; sostituire con i tipi di I_Customer se non rilasciati.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository (dataset senza release dichiarata). — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Nota 2265093 e note 3627152/3578329: testo non letto. — per verificare: Lettura della nota su me.sap.com (non accessibile al ricercatore).
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 1.25–2.25 giorni persona (somma dei passi del piano), confidenza alta.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Dopo D-ABAP-CLOUD-TARGET; i passi 1-3 nel package classico con i test, il passo 4 è il trasporto. Può viaggiare con ZNOVA_SD_EXIT e le altre unità che leggono I_Customer.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: Le due SELECT SINGLE su KNA1 diventano SELECT SINGLE su I_Customer con alias sui nomi di oggi; i tipi di ty_customer e dei parametri passano a elementi di I_Customer; la classe si trasferisce nel package cloud.

Passi:
- Passo 1: get: SELECT SINGLE su I_Customer al posto di KNA1 — 0.5–0.75 giorni persona. una SELECT di 4 righe, mappa di 4 campi, la classe di test locale con il doppio di I_Customer (creata qui e usata anche nel passo 2) e un confronto su un cliente reale
- Passo 2: is_blocked: SELECT SINGLE su I_Customer al posto di KNA1 — 0.25–0.5 giorni persona. una SELECT di 5 righe, mappa di 3 campi e tre casi nella classe di test già creata nel passo 1
- Passo 3: Tipi di ty_customer e dei parametri da elementi di I_Customer — 0.25–0.5 giorni persona. quattro tipi e tre parametri in 15 righe, nessuna logica; il tempo va nella verifica dello stato di rilascio degli elementi di dati
- Passo 4 (organizzativo): Spostare CLAS ZCL_NOVA_SD_CUSTOMER nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Testo della nota 2265093 (modello Business Partner) e effetto sul significato dei blocchi AUFSD e SPERR: non letto
- Stato di rilascio di KUNNR, NAME1_GP, ORT01_GP, LAND1_GP: non letto (il passo 3 cade se sono rilasciati)
- DCL di I_Customer non letto
- Tipi e lunghezze delle colonne dai nomi nel sorgente della vista, non dal dizionario del sistema
