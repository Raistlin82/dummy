# Dossier unità ZCL_NOVA_MM_MATERIAL

- **Unità**: ZCL_NOVA_MM_MATERIAL
- **Oggetti**: CLAS ZCL_NOVA_MM_MATERIAL (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: basso · **Rischio**: medio
- **Revisione A-02**: confermato, 12/12/2026, MARA → I_Product con mappa verificata; il livello A non dipende dalla lunghezza della chiave WMS, tema funzionale di D-MATNR-40

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Supporto all'integrazione con il vecchio sistema di magazzino (WMS): costruisce e scompone la chiave documento di 22 posizioni (stabilimento di 4 caratteri più materiale di 18, tipo ZNOVA_DOC_KEY) e legge il tipo materiale (MARA-MTART). Chi la usa e quando non è noto (nessun chiamante statico, proprietario di business non letto, nessun dato d'uso). Impatto funzionale da notare, non misurato dall'ATC: la chiave tronca di 18 caratteri i numeri materiale di S/4HANA 2025, che sono di 40 caratteri.

## Codice e where-used

Classe ZCL_NOVA_MM_MATERIAL (41 righe lette, include di classe vuoti), tre metodi pubblici:
- **BUILD_WMS_KEY** (IV_WERKS WERKS_D, IV_MATNR MATNR → ZNOVA_DOC_KEY): copia il materiale in una variabile CHAR 18 e compone stabilimento (4) + materiale (offset 4, lunghezza 18).
- **SPLIT_WMS_KEY** (IV_KEY → EV_WERKS, EV_MATNR ZNOVA_MATNR18): scompone la chiave per offset.
- **GET_MATERIAL_TYPE** (IV_MATNR → RV_MTART): `SELECT SINGLE mtart FROM mara WHERE matnr = @iv_matnr INTO @rv_mtart` (r.36).

Tabelle lette: MARA (solo MTART); nessuna scritta. Chiamate SAP: nessuna. Dipendenze interne: DTEL ZNOVA_DOC_KEY e DTEL ZNOVA_MATNR18 (unità ZNOVA_MATNR18). Chiamanti: nessun chiamante statico (where-used 12/12/2026); richiami dinamici non visibili.

Righe lette: 41 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MARA | SELECT SINGLE mtart per materiale (r.36) | NOT_TO_BE_RELEASED (C1) | I_PRODUCT (ProductType) | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulla vista letta | Quick fix ATC disponibile. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARA.. Stato di rilascio: NOT_TO_BE_RELEASED → I_PRODUCT. Estratto: MARA: C0=NOT_RELEASED, C1=NOT_TO_BE_RELEASED con successori I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2; C3=NOT_RELEASED. I_PRODUCT: C1=RELEASED. Perché conta: La lettura diretta di MARA è il rilievo ATC di livello C; la vista I_PRODUCT rilasciata la sostituisce (campi verificati nel sorgente della vista). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Field Length Extension MATNR 18 → 40 caratteri (SAP Help 2025.002, help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html). Estratto: «the field length of the MATNR field on the database has been extended from 18 to 40 characters» (Simplification List 2025, snippet). ID e nota del Simplification Item 2025 non verificati (PDF SIMPL_OP2025 non leggibile). Perché conta: I campi di 18 caratteri dell'unità troncano i numeri materiale lunghi: non è un rilievo ATC ma un rischio funzionale da trattare nello stesso intervento. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì (quick fix ATC, non applicato) | 36 | `SELECT SINGLE mtart FROM mara` | SELECT SINGLE ProductType FROM I_PRODUCT WHERE Product = @iv_matnr INTO @rv_mtart; il quick fix ATC propone lo stesso successore. |

Avviso sulla configurazione dei fusi orari del sistema S4H (cache SLIN): non Clean Core, non conteggiato.

## Ragionamento

I fatti: un solo rilievo Clean Core, la SELECT SINGLE su MARA (livello C, successore disponibile, quick fix ATC). La classe non chiama altre API SAP e le altre due funzioni sono logica di stringhe. Le fonti: I_PRODUCT è rilasciata (C1) e ProductType è verificato nel sorgente della vista. Il livello raggiungibile è A senza condizioni aperte (destinazione confermata): basta un SELECT su vista rilasciata. La strada è sullo stack perché il dato è un'anagrafica locale di S/4. Il rischio medio non viene dal rilievo ATC ma dal troncamento di 18 caratteri del numero materiale (MATNR di 40 in S/4HANA 2025): la chiave WMS ZNOVA_DOC_KEY con materiale di 18 caratteri taglia i numeri lunghi, e il comportamento con numeri oltre 18 caratteri non è verificato.

Stima: l'impegno del piano è 0,75-1,5 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. La mappa MARA → I_Product è verificata e il piano è corretto; la lunghezza della chiave WMS non cambia il livello, ma il formato va deciso.

Rettifica dopo la revisione di A-02: MATNR è CHAR 40 sul sistema (dominio letto): la chiave WMS di 22 posizioni (4+18) tronca i numeri oltre 18 caratteri; il dominio ZNOVA_DOC_KEY di 30 caratteri non contiene 4+40; il formato si decide in D-MATNR-40.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARA-MTART | I_PRODUCT.ProductType | verificato (scheda) | mappa precedente della scheda |
| MARA-MATNR | I_PRODUCT.Product | verificato (scheda) | mappa precedente della scheda |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Sostituire la SELECT su MARA con ABAP SQL su I_PRODUCT in una classe del package ABAP Cloud di destinazione, lasciando invariata la logica della chiave WMS.

Pro: Quick fix ATC disponibile e successore verificato; Una sola riga di accesso ai dati da cambiare. Contro: Il troncamento di 18 caratteri resta da trattare a parte. Impegno basso, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_PRODUCT ha C1=RELEASED sul sistema S4H e ProductType è verificato nella vista; nessun altro tocco SAP nella classe. |
| Impegno | 4 | Stima dell'analisi: un solo accesso, quick fix ATC disponibile; impegno basso. |
| Rischio | 3 | Il materiale di 18 caratteri nella chiave WMS tronca i numeri lunghi (Simplification Item MATNR 40): rischio medio nella stima dell'analisi. |
| Impatto sul business | 4 | Nessun chiamante statico; il cambio non altera l'interfaccia dei metodi (ipotesi). |
| Dipendenze e prerequisiti | 4 | Dipendenza dal package ABAP Cloud di destinazione (decisione comune aperta); nessun altro prerequisito. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata, contratto stabile negli upgrade (C1=RELEASED). |
| Costo | 4 | Ipotesi: costo basso, proporzionale all'impegno. |

### Sullo stack, livello B

Livello B: nessuna API classica letta che legga il tipo materiale; resterebbe un wrapper classico attorno alla lettura di MARA.

Pro: Nessuna modifica della classe. Contro: La lettura diretta di MARA resta livello C senza wrapper; Peggiora la sostenibilità negli upgrade. Impegno basso, rischio medio.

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

ZCL_NOVA_MM_MATERIAL legge MARA-MTART, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZCL_NOVA_MM_MATERIAL: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_MATERIAL con parità approvata; è logica di integrazione con il vecchio WMS; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZCL_NOVA_MM_MATERIAL con parità approvata; è logica di integrazione con il vecchio WMS; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZCL_NOVA_MM_MATERIAL è logica di composizione della chiave WMS e lettura di MARA, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZCL_NOVA_MM_MATERIAL legge MARA-MTART, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZCL_NOVA_MM_MATERIAL non ha una parte da tenere on-stack e una da portare su BTP: tre metodi brevi sullo stesso dato locale MARA.
- **Wrapper**: Non serve un wrapper per ZCL_NOVA_MM_MATERIAL: il successore I_PRODUCT è rilasciato e copre MTART.
- **Livello B**: Livello B per ZCL_NOVA_MM_MATERIAL: ripiego ammesso on-premise, non primario perché A è raggiungibile con una SELECT su I_PRODUCT.
- **Ritiro**: Nessun segnale di non uso per ZCL_NOVA_MM_MATERIAL: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Comportamento con material number oltre 18 caratteri: non verificato.
- Chiamanti dinamici e uso reale: non visibili al where-used statico, dati d'uso non attivi.
- ID del Simplification Item MATNR 40 per la 2025 e stato della nota 3627152 sul sistema: non letti.

Cosa servirebbe per verificare:

- Comportamento con numeri materiale oltre 18 caratteri: Prova su materiali di 40 caratteri e confronto con chi gestisce il WMS
- Chiamanti e uso reale della classe: SCMON/SUSG e log con Basis

## Stima dell'impegno

- **Intervallo**: 0,75-1,5 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: una sola SELECT da sostituire in tre righe; l'incertezza è la lunghezza della chiave WMS e il tipo ZNOVA_DOC_KEY.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): SELECT SINGLE da I_Product; i due metodi di chiave non toccano oggetti SAP e restano; la lunghezza della chiave WMS va confermata.

1. Metodo GET_MATERIAL_TYPE: SELECT SINGLE da I_Product al posto di MARA: 0,25-0,5 giorni persona. una SELECT di tre righe in un metodo, due campi in mappa e un test con test double della vista
2. Chiave WMS di 22 posizioni e spostamento della classe nel package ABAP Cloud: 0,5-1 giorni persona. una decisione con chi usa il WMS sulla lunghezza della chiave, lo spostamento della classe con i tipi ZNOVA_DOC_KEY e ZNOVA_MATNR18 e un campione con materiali di 40 caratteri

**Punti aperti**:
- Comportamento con numeri materiale oltre 18 caratteri: non verificato
- Se MTART, MATNR e WERKS_D come tipi dei parametri sono usabili in ABAP for Cloud Development: da confermare in ADT
- Formato della chiave WMS con MATNR di 40 caratteri (4+40 supera i 30 caratteri di ZNOVA_DOC_KEY): decisione D-MATNR-40
