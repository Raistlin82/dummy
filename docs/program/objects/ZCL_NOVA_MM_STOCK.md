# Dossier unità ZCL_NOVA_MM_STOCK

- **Unità**: ZCL_NOVA_MM_STOCK
- **Oggetti**: CLAS ZCL_NOVA_MM_STOCK (package ZNOVA_MM, livello di partenza C); INTF ZIF_NOVA_MM_STOCK (package ZNOVA_MM, livello di partenza A)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: basso · **Rischio**: basso
- **Revisione A-02**: confermato, 12/12/2026, MARD → I_MaterialStock_2 rilasciata, nessun campo manca; il valore del tipo stock si prova con un test

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Restituisce lo stock libero totale (somma LABST su MARD) di uno stabilimento. La classe implementa l'interfaccia ZIF_NOVA_MM_STOCK. Il commento del 2016 dice che la versione in ABAP SQL era «troppo lenta sul vecchio Oracle» e per questo c'è Native SQL: il sistema oggi è S/4HANA, con piattaforma database dedotta HANA (verifica diretta non riuscita). Chi la usa non è noto (nessun chiamante statico, proprietario di business non letto, dati d'uso assenti).

## Codice e where-used

Interfaccia ZIF_NOVA_MM_STOCK (7 righe lette): tipo TY_QUANTITY (P 13,3) e metodo GET_UNRESTRICTED (IV_WERKS → RV_QUANTITY). Classe ZCL_NOVA_MM_STOCK (24 righe lette) la implementa:
- **ZIF_NOVA_MM_STOCK~GET_UNRESTRICTED**: blocco `EXEC SQL … SELECT SUM( labst ) INTO :lv_total FROM mard WHERE mandt = :sy-mandt AND werks = :iv_werks … ENDEXEC` (r.14-19, rilievo ATC a r.14) e assegnazione al valore di ritorno.

Tabelle lette: MARD (LABST), con Native SQL; nessuna scritta. Chiamate SAP: nessuna. Dipendenze interne: l'interfaccia (livello A, nessun rilievo). Chiamanti: nessun chiamante statico oltre alla classe stessa sull'interfaccia (where-used 12/12/2026); richiami dinamici non visibili.

Righe lette: 31 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MARD | SUM( labst ) per stabilimento con EXEC SQL (r.14-19) | NOT_TO_BE_RELEASED (C1) | I_MaterialStock_2 (quantità); I_PRODUCTSTORAGELOCATIONBASIC (solo chiave) | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulle viste lette | Valore di InventoryStockType per il libero utilizzo: ipotesi. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARD.. Stato di rilascio: NOT_TO_BE_RELEASED → I_MATERIALSTOCK (quantità); I_PRODUCTSTORAGELOCATIONBASIC (solo chiave). Estratto: MARD: C1=NOT_TO_BE_RELEASED con successore I_PRODUCTSTORAGELOCATIONBASIC (solo chiave, nessuna quantità). I_MATERIALSTOCK: C1=RELEASED (released A nel dato del ricercatore). Perché conta: Le quantità LABST e INSME non stanno in I_PRODUCTSTORAGELOCATIONBASIC: il successore per le quantità è I_MATERIALSTOCK. (letto il 12/12/2026)
- **HELP** — SAP Help, app «Stock - Multiple Materials» (help.sap.com/docs/SAP_S4HANA_ON-PREMISE/…/59983f796784482296672f560f34e166.html?version=2021.000). Estratto: App documentata per la versione 2021 (snippet); la pagina e l'ID per la 2025 non sono stati verificati. Perché conta: Possibile back to standard per la lettura delle giacenze, ma la parità con la somma di LABST per stabilimento non è verificata: non si scrive una funzione standard senza conferma. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Critical Statements | Use of Native SQL | 2 | C | no | 14 | `EXEC SQL.` | Eliminare il blocco EXEC SQL: SELECT SUM( MatlWrhsStkQtyInMatlBaseUnit ) FROM I_MaterialStock_2 WHERE Plant = @iv_werks AND InventoryStockType = '01' INTO @DATA(lv_total); il valore '01' è ipotesi da confermare e il tempo di risposta va misurato sul volume reale. |

Nessun altro rilievo se non l'avviso sui fusi orari del sistema S4H (cache SLIN); sull'interfaccia solo lo stesso avviso.

## Ragionamento

I fatti: un rilievo Clean Core, l'uso di Native SQL (EXEC SQL) su MARD (livello C, nessun quick fix). Le fonti: l'interfaccia è già a livello A; il successore per le quantità è I_MaterialStock_2 (C1 = RELEASED, elemento della quantità verificato) mentre I_PRODUCTSTORAGELOCATIONBASIC non ha quantità. Il livello raggiungibile è A, da confermare per il valore di InventoryStockType del libero utilizzo. La strada è sullo stack perché il dato è locale di S/4 e il motivo del Native SQL (prestazioni su Oracle, 2016) è superato dal sistema HANA dedotto, da verificare con una misura. L'app standard «Stock - Multiple Materials» non è verificata per la 2025, quindi il back to standard non è punteggiato.

Stima: l'impegno del piano è 0,75-1,75 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. I_MaterialStock_2 ha Material, Plant, InventoryStockType, InventorySpecialStockType e la quantità: nessun campo manca.

Rettifica dopo la revisione di A-02: la vista I_MaterialStock citata è deprecata, il successore è I_MaterialStock_2 (rilasciato, C1) e sostituisce quella nel codice proposto; il filtro è InventoryStockType = 01 e InventorySpecialStockType vuoto (MARD contiene solo stock proprio; valore 01 ipotesi, da provare contro MARD).

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARD-WERKS | I_MaterialStock_2.Plant | verificato | definizione di I_MATERIALSTOCK_2 r.53 |
| MARD-MATNR | I_MaterialStock_2.Material | verificato | idem r.51 |
| MARD-LABST | SUM(MatlWrhsStkQtyInMatlBaseUnit) WHERE InventoryStockType = '01' AND InventorySpecialStockType = space | elementi verificati; valori ipotesi | idem r.67-69, r.88 |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Sostituire EXEC SQL con ABAP SQL su I_MaterialStock_2 nella classe, mantenendo invariata l'interfaccia ZIF_NOVA_MM_STOCK, nel package ABAP Cloud di destinazione.

Pro: Elimina il Native SQL e la dipendenza da MARD; L'interfaccia pubblica non cambia. Contro: Il valore di InventoryStockType va confermato; Prove di prestazioni sul volume reale. Impegno basso, rischio basso.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_MaterialStock_2 ha C1=RELEASED sul sistema S4H e l'elemento della quantità è verificato. |
| Impegno | 4 | Stima dell'analisi: un solo metodo e una sola SELECT; impegno basso. |
| Rischio | 4 | Stima dell'analisi: rischio basso; valore '01' e prestazioni sono da verificare (ipotesi). |
| Impatto sul business | 4 | Nessun chiamante statico; l'interfaccia non cambia (ipotesi). |
| Dipendenze e prerequisiti | 4 | Dipendenza dal package ABAP Cloud di destinazione (decisione comune aperta). |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata, contratto stabile negli upgrade (C1=RELEASED). |
| Costo | 4 | Ipotesi: costo basso, proporzionale all'impegno. |

### Sullo stack, livello B

Livello B: nessuna API classica letta per le giacenze; resterebbe il Native SQL (livello C) o un wrapper classico.

Pro: Nessuna modifica del metodo. Contro: Il Native SQL resta un rilievo di livello C; Sostenibilità negli upgrade peggiore. Impegno basso, rischio medio.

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

ZCL_NOVA_MM_STOCK legge MARD-LABST, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZCL_NOVA_MM_STOCK e ZIF_NOVA_MM_STOCK: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_STOCK con parità approvata; «Stock - Multiple Materials» è documentata per la 2021 (SAP Help 2021.000, snippet): ID e pagina 2025 non verificati e la parità con la lettura delle giacenze per stabilimento non è letta; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_STOCK con parità approvata; «Stock - Multiple Materials» è documentata per la 2021 (SAP Help 2021.000, snippet): ID e pagina 2025 non verificati e la parità con la lettura delle giacenze per stabilimento non è letta; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZCL_NOVA_MM_STOCK è logica di lettura di MARD dietro l'interfaccia ZIF_NOVA_MM_STOCK, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZCL_NOVA_MM_STOCK legge MARD-LABST, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZCL_NOVA_MM_STOCK non ha una parte da tenere on-stack e una da portare su BTP: un solo metodo di lettura giacenza.
- **Wrapper**: Non serve un wrapper per ZCL_NOVA_MM_STOCK: I_MaterialStock_2 è rilasciata e copre la quantità.
- **Livello B**: Livello B per ZCL_NOVA_MM_STOCK: ripiego ammesso on-premise, non primario perché A è raggiungibile con ABAP SQL su I_MaterialStock_2.
- **Ritiro**: Nessun segnale di non uso per ZCL_NOVA_MM_STOCK e ZIF_NOVA_MM_STOCK: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Valore di InventoryStockType per il libero utilizzo: ipotesi.
- Piattaforma database dedotta HANA: la verifica diretta non ha risposto.
- Pagina e ID 2025 dell'app «Stock - Multiple Materials»: non verificati.
- Chiamanti dinamici e uso reale: non visibili, dati d'uso non attivi.

Cosa servirebbe per verificare:

- Valore di InventoryStockType per il libero utilizzo: Dominio dell'elemento in ADT e confronto con MARD
- Piattaforma DB e prestazioni: Conferma Basis e misura dei tempi dopo la riscrittura
- App standard «Stock - Multiple Materials» per la 2025: Fiori Apps Reference Library

## Stima dell'impegno

- **Intervallo**: 0,75-1,75 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: un blocco di Native SQL di sei righe e una interfaccia invariata; l'incertezza è il valore del tipo stock e la misura dei tempi.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Il Native SQL su MARD diventa ABAP SQL su I_MaterialStock_2 con filtro sul tipo stock; l'interfaccia ZIF_NOVA_MM_STOCK non cambia.

1. Metodo ZIF_NOVA_MM_STOCK~GET_UNRESTRICTED: ABAP SQL su I_MaterialStock_2 al posto del Native SQL: 0,5-1 giorni persona. un blocco EXEC SQL di sei righe da riscrivere, due campi in mappa, un test con test double e un confronto con MARD
2. Misura dei tempi e conferma del tipo stock libero: 0,25-0,75 giorni persona. una misura dei tempi sul volume reale e la lettura dei valori del dominio in ADT, senza codice nuovo

**Punti aperti**:
- Valore di InventoryStockType per il libero utilizzo: ipotesi 01
- Piattaforma database dedotta HANA, non confermata
- App standard Stock - Multiple Materials per la 2025: non verificata
