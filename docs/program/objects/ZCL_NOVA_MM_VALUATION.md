# Dossier unità ZCL_NOVA_MM_VALUATION

- **Unità**: ZCL_NOVA_MM_VALUATION
- **Oggetti**: CLAS ZCL_NOVA_MM_VALUATION (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile**: C → A (da confermare)
- **Strada**: adeguamento on-stack a livello A
- **Impegno (ipotesi, qualitativo)**: medio · **Rischio**: medio
- **Revisione A-02**: da fare in CC_POTENTIAL_REVIEW

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Servizio per il controllo di gestione e il magazzino: dato un'area di valutazione (BWKEY) restituisce per ogni materiale con quantità diversa da zero la quantità valorizzata (LBKUM) e il valore (SALK3) di MBEW. Chi la usa non è noto (nessun chiamante statico, proprietario di business non letto, dati d'uso assenti). Impatto: i valori di valutazione sono dati contabili; con la semplificazione della valutazione di S/4HANA il valore corrente proviene da ACDOCA e MATDOC, quindi un cambio di fonte può cambiare il numero restituito.

## Codice e where-used

Classe ZCL_NOVA_MM_VALUATION (29 righe lette), un metodo pubblico:
- **GET_VALUES** (IV_BWKEY → RT_VALUES TY_VALUES): `SELECT matnr, bwkey, lbkum, salk3 FROM mbew WHERE bwkey = @iv_bwkey AND lbkum <> 0 INTO TABLE @rt_values` (r.22-26; rilievo ATC a r.23).

Tabelle lette: MBEW (MATNR, BWKEY, LBKUM, SALK3); nessuna scritta. Chiamate SAP: nessuna. Dipendenze interne: nessuna. Chiamanti: nessun chiamante statico (where-used 12/12/2026).

Righe lette: 29 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MBEW | SELECT di MATNR, BWKEY, LBKUM, SALK3 con filtro per area di valutazione (r.22-26) | NOT_RELEASED (C0, C1, C3), nessun successore dichiarato | nessuno dichiarato; candidato I_PRODUCTVALUATION | Stato di rilascio sul sistema S4H, 12/12/2026; nel dataset del ricercatore MBEW non è presente | Il significato di LBKUM e SALK3 con il modello semplificato è da confermare. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Stato di rilascio sul sistema S4H, TABL MBEW.. Stato di rilascio: NOT_RELEASED → nessuno dichiarato; candidato I_PRODUCTVALUATION. Estratto: MBEW: C0, C1 e C3 NOT_RELEASED, nessun successore indicato; nel dataset del ricercatore MBEW non è presente. I_PRODUCTVALUATION: C1=RELEASED con TotalValStockQuantity e TotalValStockValue. Perché conta: MBEW non ha un successore dichiarato: I_PRODUCTVALUATION è un candidato per analogia di campi, non un successore confermato. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — S4TWL - Material Valuation Data Model Simplification (Simplification List 2022, voce 25.10). Estratto: Modello dati della valutazione semplificato in S/4HANA: il valore attuale proviene da ACDOCA/MATDOC. L'ID per la release 2025 non è verificato. Perché conta: Cambia il significato di LBKUM e SALK3: la vista I_PRODUCTVALUATION è dato anagrafico, il valore corrente va confermato. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 23 | `FROM mbew` | SELECT Product, ValuationArea, TotalValStockQuantity, TotalValStockValue FROM I_PRODUCTVALUATION WHERE ValuationArea = @iv_bwkey AND TotalValStockQuantity <> 0 INTO TABLE @rt_values, dopo aver confrontato su un'area di valutazione campione i valori della vista con quelli di MBEW; altrimenti vista rilasciata su ACDOCA/MATDOC (non letta). |

Warning SLIN (priorità 3) sulla tabella MBEW («has a replacement object»); avviso sui fusi orari del sistema S4H (cache SLIN): non Clean Core.

## Ragionamento

I fatti: un rilievo Clean Core, la SELECT su MBEW (livello C; il messaggio non dice «successor available» e API_STATE non dà un successore). Le fonti: I_PRODUCTVALUATION è rilasciata (C1) e i campi TotalValStockQuantity e TotalValStockValue esistono nel sorgente della vista, ma con la semplificazione del modello dati della valutazione (Simplification Item «Material Valuation Data Model», lista 2022 voce 25.10; ID 2025 non verificato) il valore corrente deriva da ACDOCA e MATDOC, e la vista è dato anagrafico. Quindi il livello A è raggiungibile solo se la semantica dei due campi è confermata: la destinazione resta «da confermare» e il rischio è medio. La strada è sullo stack perché il dato è locale di S/4. Il ritorno allo standard non è punteggiato: l'app «Material Valuation» non è stata trovata dal ricercatore.

Stima: l'impegno del piano è 1-2,5 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Leggere I_PRODUCTVALUATION in una classe del package ABAP Cloud di destinazione, dopo il confronto della semantica di TotalValStockQuantity e TotalValStockValue con LBKUM e SALK3 sul sistema.

Pro: Vista rilasciata con i campi corrispondenti; Elimina la dipendenza da MBEW non rilasciata. Contro: La semantica con la valutazione semplificata non è verificata; Può servire una seconda vista su ACDOCA o MATDOC. Impegno medio, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: I_PRODUCTVALUATION ha C1=RELEASED, ma MBEW non ha un successore dichiarato e il significato dei campi con la valutazione semplificata è da confermare. |
| Impegno | 3 | Stima dell'analisi: una sola SELECT ma con confronto dei valori per area di valutazione; impegno medio. |
| Rischio | 2 | Il Simplification Item della valutazione cambia la fonte del valore: rischio di valori diversi, medio nella stima dell'analisi. |
| Impatto sul business | 3 | Valori di valutazione sono dati contabili: un errore ha impatto sul controllo di gestione (ipotesi). |
| Dipendenze e prerequisiti | 3 | Dipendenze: package ABAP Cloud di destinazione e conferma della semantica con Finance. |
| Sostenibilità negli upgrade | 4 | Cosa dice SAP: vista rilasciata stabile; la dipendenza dal modello MATDOC/ACDOCA resta da verificare. |
| Costo | 3 | Ipotesi: costo medio, proporzionale all'impegno. |

### Sullo stack, livello B

Livello B: nessuna API classica letta per i valori di valutazione; resterebbe la lettura di MBEW (livello C) o un wrapper classico.

Pro: Nessun cambio di fonte del dato. Contro: MBEW non ha successore dichiarato e resta livello C senza wrapper; Il valore può divergere da ACDOCA nei prossimi upgrade. Impegno basso, rischio medio.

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

ZCL_NOVA_MM_VALUATION legge MBEW-LBKUM e MBEW-SALK3, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZCL_NOVA_MM_VALUATION: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_VALUATION con parità approvata; l'app «Material Valuation» non è stata trovata dal ricercatore e nessuna funzione standard è confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_VALUATION con parità approvata; l'app «Material Valuation» non è stata trovata dal ricercatore e nessuna funzione standard è confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZCL_NOVA_MM_VALUATION è logica di lettura di MBEW, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZCL_NOVA_MM_VALUATION legge MBEW-LBKUM e MBEW-SALK3, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZCL_NOVA_MM_VALUATION non ha una parte da tenere on-stack e una da portare su BTP: un solo metodo di lettura sulla valutazione locale.
- **Wrapper**: Un wrapper su MBEW non è la prima scelta per ZCL_NOVA_MM_VALUATION: esiste il candidato I_PRODUCTVALUATION; diventa l'alternativa se la semantica dei campi non coincide e non c'è una vista su ACDOCA/MATDOC.
- **Livello B**: Livello B per ZCL_NOVA_MM_VALUATION: ripiego ammesso on-premise, non primario perché A è raggiungibile con I_PRODUCTVALUATION se la semantica è confermata.
- **Ritiro**: Nessun segnale di non uso per ZCL_NOVA_MM_VALUATION: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

## Dubbi

- Semantica di LBKUM/SALK3 in S/4HANA 2025 rispetto a TotalValStockQuantity/Value: non verificata.
- ID del Simplification Item della valutazione per la release 2025: non verificato.
- Chiamanti e uso reale: non visibili, dati d'uso non attivi.

Cosa servirebbe per verificare:

- Semantica di LBKUM e SALK3 rispetto ai campi della vista: Confronto su un'area di valutazione campione con Finance
- ID 2025 del Simplification Item della valutazione: Simplification List 2025 (SIMPL_OP2025)

## Stima dell'impegno

- **Intervallo**: 1-2,5 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: una SELECT di cinque righe su MBEW; l'impegno alto dipende dal confronto con Finance e da una vista alternativa se TotalValStockQuantity non coincide con LBKUM.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): SELECT da I_ProductValuation per area di valutazione, dopo il confronto dei valori con Finance.

1. Metodo GET_VALUES: SELECT da I_ProductValuation al posto di MBEW: 0,5-1 giorni persona. una SELECT di cinque righe, quattro campi in mappa, un test con test double e un confronto dei valori su un'area di valutazione
2. Confronto dei valori con Finance e ricerca di una vista alternativa se differiscono: 0,5-1,5 giorni persona. un confronto dei valori su un'area campione con Finance e, se differiscono, la lettura in ADT di viste rilasciate su ACDOCA e MATDOC e una seconda SELECT

**Punti aperti**:
- Semantica di LBKUM e SALK3 con la valutazione semplificata del 2025: non verificata
- Vista rilasciata su ACDOCA o MATDOC: non letta
- ID del Simplification Item per la 2025: non verificato
