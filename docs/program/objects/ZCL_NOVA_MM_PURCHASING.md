# Dossier unità ZCL_NOVA_MM_PURCHASING

- **Unità**: ZCL_NOVA_MM_PURCHASING
- **Oggetti**: CLAS ZCL_NOVA_MM_PURCHASING (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: basso · **Rischio**: basso
- **Revisione A-02**: confermato, 12/12/2026, EKKO → I_PurchaseOrderAPI01 rilasciata con mappa verificata; il filtro per categoria è già nella vista

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Servizio per gli acquisti: data una lista di fornitori restituisce numero, fornitore e data degli ordini d'acquisto (BSTYP = 'F') non cancellati (LOEKZ vuoto). Chi la usa e quando non è noto (nessun chiamante statico, proprietario di business non letto, dati d'uso assenti). Impatto: il filtro «aperto» è espresso solo come «non cancellato»; non verifica consegne residue o stato: se serve il significato di «aperto» va definito con gli acquisti.

## Codice e where-used

Classe ZCL_NOVA_MM_PURCHASING (31 righe lette), un metodo pubblico:
- **GET_OPEN_ORDERS** (IT_VENDORS TYPE TY_VENDORS → RT_ORDERS TY_ORDERS): `SELECT ebeln, lifnr, bedat FROM ekko FOR ALL ENTRIES IN @it_vendors WHERE lifnr = @it_vendors-table_line AND loekz = @space AND bstyp = 'F' INTO TABLE @rt_orders` (r.22-28; l'ATC segnala FROM ekko a r.23).

Tabelle lette: EKKO (EBELN, LIFNR, BEDAT, filtri LOEKZ e BSTYP); nessuna scritta. Chiamate SAP: nessuna. Dipendenze: nessuna interna. Chiamanti: nessun chiamante statico (where-used 12/12/2026). Nota: FOR ALL ENTRIES senza controllo che IT_VENDORS sia vuota (rilievo ATC di priorità 3 non Clean Core): con tabella vuota la condizione WHERE sui fornitori cade e la SELECT legge tutti gli ordini.

Righe lette: 31 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL EKKO | SELECT … FOR ALL ENTRIES su EBELN, LIFNR, BEDAT con LOEKZ e BSTYP (r.22-28) | NOT_TO_BE_RELEASED (C1) | I_PURCHASEORDERAPI01 | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulla vista letta | Il filtro BSTYP non ha un elemento nella vista (ipotesi: già limitata agli ordini d'acquisto). |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL EKKO.. Stato di rilascio: NOT_TO_BE_RELEASED → I_PURCHASEORDERAPI01. Estratto: EKKO: C1=NOT_TO_BE_RELEASED con successore I_PURCHASEORDERAPI01; I_PURCHASEORDERAPI01: C1=RELEASED. Perché conta: Il successore rilasciato copre ordine, fornitore, data e cancellazione; il filtro BSTYP non ha un elemento corrispondente (ipotesi: la vista è già limitata agli ordini d'acquisto). (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 23 | `FROM ekko` | SELECT PurchaseOrder, Supplier, PurchaseOrderDate FROM I_PURCHASEORDERAPI01 WHERE Supplier IN @lr_suppliers AND PurchasingDocumentDeletionCode = @space (range costruito da IT_VENDORS, con controllo del caso lista vuota); il filtro BSTYP si toglie solo dopo la conferma che la vista contiene soli ordini d'acquisto. |

Rilievo non Clean Core: «Tenuous use of FOR ALL ENTRIES» (priorità 3, r.22): risolto dalla riscrittura con IN o JOIN. Avviso sui fusi orari del sistema S4H (cache SLIN).

## Ragionamento

I fatti: un rilievo Clean Core (SELECT con FOR ALL ENTRIES su EKKO, livello C, successore disponibile, nessun quick fix). Le fonti: EKKO ha come successore I_PURCHASEORDERAPI01 (C1 = RELEASED sul sistema); ordine, fornitore, data e codice di cancellazione sono verificati nel sorgente della vista, mentre il filtro BSTYP = 'F' non ha un elemento. Il livello raggiungibile è A, da confermare solo per il filtro BSTYP e per il significato di «aperto». La strada è sullo stack: dato transazionale locale, nessuna esigenza di utenti esterni. FOR ALL ENTRIES si sostituisce con IN o JOIN sulla vista rilasciata e risolve anche il rilievo di priorità 3 sulla lista vuota.

Stima: l'impegno del piano è 0,75-1,5 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. La mappa è verificata e il filtro BSTYP = 'F' non serve: la vista di base (R_PurchaseOrder) ha già PurchasingDocumentCategory = 'F'.

Rettifica dopo la revisione di A-02: il gap «filtro BSTYP nella vista» è chiuso: nessuna condizione sulla categoria nel codice nuovo; destinazione confermata.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| EKKO-EBELN | I_PURCHASEORDERAPI01.PurchaseOrder | verificato (scheda) | mappa precedente della scheda |
| EKKO-LIFNR | I_PURCHASEORDERAPI01.Supplier | verificato (scheda) | mappa precedente della scheda |
| EKKO-BEDAT | I_PURCHASEORDERAPI01.PurchaseOrderDate | verificato (scheda) | mappa precedente della scheda |
| EKKO-LOEKZ | I_PURCHASEORDERAPI01.PurchasingDocumentDeletionCode (alias PurchaseOrderDeletionCode) | verificato (scheda) | mappa precedente della scheda |
| EKKO-BSTYP = 'F' | nessuna condizione: la vista contiene già solo ordini d'acquisto (categoria F) | verificato | definizione di R_PURCHASEORDER r.207 |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

SELECT da I_PURCHASEORDERAPI01 in una classe del package ABAP Cloud di destinazione, con range sui fornitori al posto di FOR ALL ENTRIES.

Pro: Successore rilasciato verificato sui campi usati; Elimina il rischio della lista fornitori vuota. Contro: Il significato di «aperto» va confermato con gli acquisti. Impegno basso, rischio basso.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_PURCHASEORDERAPI01 ha C1=RELEASED sul sistema S4H e i quattro campi usati sono verificati. |
| Impegno | 4 | Stima dell'analisi: un solo metodo e una sola SELECT; impegno basso. |
| Rischio | 4 | Stima dell'analisi: rischio basso; il filtro BSTYP non serve, la vista contiene già solo ordini d'acquisto. |
| Impatto sul business | 4 | Nessun chiamante statico; interfaccia del metodo invariata (ipotesi). |
| Dipendenze e prerequisiti | 4 | Dipendenza dal package ABAP Cloud di destinazione (decisione comune aperta). |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata, contratto stabile negli upgrade (C1=RELEASED). |
| Costo | 4 | Ipotesi: costo basso, proporzionale all'impegno. |

### Sullo stack, livello B

Livello B: nessuna API classica letta per gli ordini d'acquisto aperti; resterebbe un wrapper classico attorno alla lettura di EKKO.

Pro: Nessuna riscrittura della SELECT. Contro: La lettura di EKKO resta livello C senza wrapper; Peggiora la sostenibilità negli upgrade. Impegno basso, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 2 | Cosa dice SAP: il livello B è ammesso on-premise per le API classiche (guida DSAG, nota 3578329 citata, testo non letto), ma nessuna API classica che sostituisca la lettura è stata letta: senza un wrapper la lettura resta livello C. |
| Impegno | 3 | Ipotesi: serve costruire un wrapper di API classica, meno lavoro della riscrittura completa. |
| Rischio | 3 | Ipotesi: il wrapper dipende da un API classica non letta. |
| Impatto sul business | 4 | Ipotesi: nessun cambio per chi usa il programma. |
| Dipendenze e prerequisiti | 3 | Ipotesi: il wrapper è un oggetto in più da mantenere. |
| Sostenibilità negli upgrade | 2 | Ipotesi: le API classiche non hanno la stabilità dei contratti rilasciati (la guida DSAG indica A come preferito). |
| Costo | 3 | Ipotesi: costo del wrapper e della sua manutenzione. |

### Side-by-side su SAP BTP (non è la strada proposta)

ZCL_NOVA_MM_PURCHASING legge EKKO, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZCL_NOVA_MM_PURCHASING: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_PURCHASING con parità approvata; nessuna app per gli ordini aperti per fornitore è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_PURCHASING con parità approvata; nessuna app per gli ordini aperti per fornitore è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZCL_NOVA_MM_PURCHASING è logica di lettura di EKKO, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZCL_NOVA_MM_PURCHASING legge EKKO, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZCL_NOVA_MM_PURCHASING non ha una parte da tenere on-stack e una da portare su BTP: un solo metodo che legge EKKO.
- **Wrapper**: Non serve un wrapper per ZCL_NOVA_MM_PURCHASING: I_PURCHASEORDERAPI01 è rilasciata e copre i campi usati.
- **Livello B**: Livello B per ZCL_NOVA_MM_PURCHASING: ripiego ammesso on-premise, non primario perché A è raggiungibile con una SELECT su I_PURCHASEORDERAPI01.
- **Ritiro**: Nessun segnale di non uso per ZCL_NOVA_MM_PURCHASING: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Definizione di «aperto» per gli acquisti: da confermare con gli acquisti.
- Chiamanti e uso reale: dati d'uso assenti.

Cosa servirebbe per verificare:

- Chiamanti e uso reale: SCMON/SUSG con Basis

## Stima dell'impegno

- **Intervallo**: 0,75-1,5 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: una SELECT di sette righe con FOR ALL ENTRIES da riscrivere; l'incertezza è il significato di aperto.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): SELECT da I_PurchaseOrderAPI01 con IN al posto di FOR ALL ENTRIES e controllo esplicito della lista fornitori vuota.

1. Metodo GET_OPEN_ORDERS: SELECT da I_PurchaseOrderAPI01 con range di fornitori al posto di FOR ALL ENTRIES: 0,5-1 giorni persona. una SELECT di sette righe, cinque campi in mappa, gestione della lista vuota (che oggi legge tutto) e due test con test double
2. Conferma con gli acquisti: definizione di ordine aperto e lista fornitori vuota: 0,25-0,5 giorni persona. un colloquio con gli acquisti e un confronto dei conteggi su un campione, senza codice

**Punti aperti**:
- Definizione di aperto per gli acquisti
- Il tipo ty_vendor_range va dichiarato nella classe: non esiste oggi
- I tipi EBELN, LIFNR, EBDAT sono usabili in ABAP for Cloud Development: da confermare
