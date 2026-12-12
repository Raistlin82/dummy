# Dossier unità ZNOVA_MM_UTIL

- **Unità**: ZNOVA_MM_UTIL
- **Oggetti**: FUGR ZNOVA_MM_UTIL (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (da confermare: la conversione del numero materiale non ha un successore rilasciato letto)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: medio · **Rischio**: medio
- **Revisione A-02**: da confermare, 12/12/2026, le letture di MARA e MARD hanno successori rilasciati con mappa verificata; resta il vuoto della conversione MATN1

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Due funzioni di servizio per il magazzino: la prima trasforma il numero materiale letto dai lettori scanner (formato esterno di 18 cifre) nel numero interno e verifica che il materiale esista in anagrafica; la seconda restituisce la giacenza libera (LABST) e in controllo qualità (INSME) di un materiale in uno stabilimento. Chi le chiama e con che frequenza non è noto: nessun chiamante statico, nessun dato d'uso (SCMON/SUSG non attivi), proprietario di business non letto. Impatto: un errore di conversione o di giacenza si vedrebbe subito dove le funzioni sono usate (scanner di magazzino, controlli di disponibilità); l'entità non è quantificabile senza i chiamanti.

## Codice e where-used

Gruppo di funzioni ZNOVA_MM_UTIL, copia locale di 87 righe lette (include U01 e U02 compresi), due moduli funzione:
- **Z_NOVA_MM_MATNR_INPUT** (IV_EXTERNAL CLIKE → EV_MATNR di tipo ZNOVA_MATNR18, eccezione NOT_FOUND): chiama CONVERSION_EXIT_MATN1_INPUT (r.15 del modulo), poi `SELECT SINGLE matnr FROM mara INTO lv_matnr WHERE matnr = lv_matnr` (r.27); NOT_FOUND se la conversione fallisce o il materiale non esiste. La variabile locale è di tipo MATNR (40 caratteri in S/4HANA 2025), l'uscita è di 18 caratteri.
- **Z_NOVA_MM_PLANT_STOCK** (IV_MATNR, IV_WERKS → EV_LABST, EV_INSME): `SELECT SUM( labst ), SUM( insme ) FROM mard WHERE matnr = @iv_matnr AND werks = @iv_werks` (r.14 del modulo).

Tabelle lette: MARA, MARD; nessuna scritta. Chiamate: CONVERSION_EXIT_MATN1_INPUT. Dipendenze interne: DTEL ZNOVA_MATNR18 (unità ZNOVA_MATNR18, livello A, destinazione da confermare per il troncamento di 18 caratteri). Chiamanti: nessun chiamante statico (where-used del 12/12/2026); i richiami dinamici o RFC non sono visibili (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi con nomi variabili: se includano questi moduli non è verificato) e se i moduli siano remote enabled non è dichiarato dal sorgente.

Righe lette: 87 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| FUNC CONVERSION_EXIT_MATN1_INPUT | Conversione del numero materiale dal formato esterno (r.15 di Z_NOVA_MM_MATNR_INPUT) | NOT_RELEASED (C0/C1); API classica (B) per l'ATC | nessuno letto | Stato di rilascio sul sistema S4H e ATC Z_CLEAN_CORE, 12/12/2026; Cloudification Repository: API classica B | Il sostituto rilasciato non è stato letto. |
| TABL MARA | SELECT SINGLE matnr per verificare l'esistenza (r.27) | NOT_TO_BE_RELEASED (C1) | I_PRODUCT | Stato di rilascio sul sistema S4H, 12/12/2026 | Quick fix ATC disponibile. |
| TABL MARD | SUM( labst ), SUM( insme ) per materiale e stabilimento (r.14) | NOT_TO_BE_RELEASED (C1) | I_MaterialStock_2 (quantità); I_PRODUCTSTORAGELOCATIONBASIC (solo chiave) | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulle viste lette | Valore di InventoryStockType per LABST e INSME: ipotesi. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **NOTE** — Nota SAP 3578329 (API classiche, livello B). Estratto: La guida DSAG indica il livello B per le tecnologie classiche (IDoc, ALV Grid, API classiche) con rimando alla nota 3578329; il testo della nota non è stato letto. Perché conta: Sostiene il livello B come ripiego ammesso on-premise per le API classiche usate o candidate in questa unità. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARA.. Stato di rilascio: NOT_TO_BE_RELEASED → I_PRODUCT. Estratto: MARA: C0=NOT_RELEASED, C1=NOT_TO_BE_RELEASED con successori I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2; C3=NOT_RELEASED. I_PRODUCT: C1=RELEASED. Perché conta: La lettura diretta di MARA è il rilievo ATC di livello C; la vista I_PRODUCT rilasciata la sostituisce (campi verificati nel sorgente della vista). (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARD.. Stato di rilascio: NOT_TO_BE_RELEASED → I_MATERIALSTOCK (quantità); I_PRODUCTSTORAGELOCATIONBASIC (solo chiave). Estratto: MARD: C1=NOT_TO_BE_RELEASED con successore I_PRODUCTSTORAGELOCATIONBASIC (solo chiave, nessuna quantità). I_MATERIALSTOCK: C1=RELEASED (released A nel dato del ricercatore). Perché conta: Le quantità LABST e INSME non stanno in I_PRODUCTSTORAGELOCATIONBASIC: il successore per le quantità è I_MATERIALSTOCK. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Field Length Extension MATNR 18 → 40 caratteri (SAP Help 2025.002, help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html). Estratto: «the field length of the MATNR field on the database has been extended from 18 to 40 characters» (Simplification List 2025, snippet). ID e nota del Simplification Item 2025 non verificati (PDF SIMPL_OP2025 non leggibile). Perché conta: I campi di 18 caratteri dell'unità troncano i numeri materiale lunghi: non è un rilievo ATC ma un rischio funzionale da trattare nello stesso intervento. (letto il 12/12/2026)
- **CR** — Cloudification Repository, FUNC CONVERSION_EXIT_MATN1_INPUT (dataset on_premise).. Stato di rilascio: API classica (B) → nessuno. Estratto: CONVERSION_EXIT_MATN1_INPUT: livello B, API classica, nessun successore indicato. Perché conta: È l'unico tocco SAP dell'unità senza sostituto: decide se l'unità arriva ad A o resta B. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 15 | `CALL FUNCTION 'CONVERSION_EXIT_MATN1_INPUT'` | Livello B (API classica ammessa on-premise). Per il livello A serve un sostituto rilasciato della conversione MATN1, non letto: verificarlo su api.sap.com o nel Cloudification Repository; in mancanza, isolare la chiamata in un wrapper di livello B o ricostruire la conversione (zeri a sinistra e lunghezza) dopo conferma funzionale con chi usa gli scanner (ipotesi). |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì (quick fix ATC, non applicato) | 27 | `SELECT SINGLE matnr FROM mara INTO lv_matnr` | SELECT SINGLE Product FROM I_PRODUCT WHERE Product = @lv_matnr INTO @lv_matnr; il quick fix ATC propone lo stesso successore. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 14 | `FROM mard` | SELECT con SUM( CASE WHEN InventoryStockType = '01' THEN MatlWrhsStkQtyInMatlBaseUnit ELSE 0 END ) e la stessa somma con '02' per INSME FROM I_MaterialStock_2 WHERE Material = @iv_matnr AND Plant = @iv_werks; i valori '01' e '02' sono ipotesi da confermare sul sistema. |

Warning SLIN (priorità 3) sulla tabella MARD («has a replacement object») e avviso sulla configurazione dei fusi orari del sistema S4H (cache SLIN): non Clean Core, non conteggiati.

## Ragionamento

I fatti: tre rilievi Clean Core sulle due funzioni. Due sono letture di tabelle non rilasciate con successore CDS rilasciato (MARA → I_PRODUCT, MARD → I_MaterialStock_2) e valgono livello C; il terzo è la chiamata a CONVERSION_EXIT_MATN1_INPUT, API classica di livello B. Il livello di partenza è il peggiore dei tre: C. Le fonti: le due viste hanno C1 = RELEASED sul sistema e i campi usati (Product, Material, Plant, quantità) sono verificati nel sorgente delle viste; per la conversione MATN1 non c'è un sostituto letto. Il livello raggiungibile è A perché i due accessi in C hanno un successore rilasciato e, anche senza il sostituto della conversione, il codice si può riscrivere in una classe ABAP Cloud; la destinazione resta «da confermare» finché il sostituto della conversione non è letto (altrimenti il livello finale sarebbe B per quel punto). La strada è sullo stack perché i dati sono locali di S/4 e transazionali, senza requisito di utenti esterni o di ciclo di rilascio autonomo. Il passaggio da gruppo di funzioni a classe è necessario perché i moduli funzione non sono rilasciati per ABAP Cloud. Il rischio medio viene dal troncamento di 18 caratteri del numero materiale (MATNR è di 40 caratteri in S/4HANA 2025) e dai chiamanti non noti.

Stima: l'impegno del piano è 1,5-3 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: da confermare, livello A raggiungibile. MARA → I_Product e MARD → I_MaterialStock_2 sono rilasciate e mappate campo per campo; il livello dipende da un solo punto, la conversione MATN1 senza successore rilasciato letto. Piano corretto, con le rettifiche sotto.

Rettifica dopo la revisione di A-02: la vista I_MaterialStock citata nel piano è deprecata: il successore è I_MaterialStock_2 (rilasciato, C1), ora usato nel codice proposto e nella mappa; il filtro dello stock proprio richiede InventorySpecialStockType vuoto oltre a InventoryStockType (01 per LABST, 02 per INSME: valori ipotesi, da provare contro MARD); se OMSL è numerica con zeri iniziali, |{ iv_external ALPHA = IN }| sostituisce MATN1 al livello A, altrimenti resta un wrapper isolato; EV_MATNR assume il tipo di I_Product-Product (40 caratteri) se D-MATNR-40 sceglie l'allargamento.

Punto da verificare e impegno: vuoto reale sulla conversione CONVERSION_EXIT_MATN1_INPUT (ALPHA = IN solo per formato numerico, OMSL non letta), valori di InventoryStockType per LABST (01) e INSME (02) non letti, uscita EV_MATNR di 18 caratteri (D-MATNR-40), remote enablement dei moduli. Impegno 0,25-0,5 pd, incluso nel passo 3.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARA-MATNR | I_Product.Product | verificato | sorgente della vista I_PRODUCT |
| MARD-MATNR | I_MaterialStock_2.Material | verificato | definizione di I_MATERIALSTOCK_2 r.51 |
| MARD-WERKS | I_MaterialStock_2.Plant | verificato | idem r.53 |
| MARD-LGORT | I_MaterialStock_2.StorageLocation | verificato | idem r.55 |
| MARD-LABST | SUM(MatlWrhsStkQtyInMatlBaseUnit) WHERE InventoryStockType = '01' AND InventorySpecialStockType = space | elementi verificati; valori ipotesi | idem r.67-69, r.88 |
| MARD-INSME | idem con InventoryStockType = '02' | elementi verificati; valore ipotesi | idem |
| CONVERSION_EXIT_MATN1_INPUT | — nessun successore rilasciato letto (ALPHA = IN solo per numerico) | GAP | — |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Riscrivere le due funzioni come metodi di una classe nel package ABAP Cloud di destinazione, con ABAP SQL su I_PRODUCT e I_MaterialStock_2 e il sostituto rilasciato della conversione MATN1 (da verificare).

Pro: Livello A misurato dall'ATC sulle viste rilasciate; Nessuna dipendenza da MARA e MARD negli upgrade. Contro: Serve il sostituto della conversione MATN1, non ancora letto; I chiamanti dei moduli funzione, se esistono, vanno aggiornati. Impegno medio, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_PRODUCT e I_MaterialStock_2 hanno C1=RELEASED sul sistema S4H; livello A solo se la conversione MATN1 ha un sostituto (da confermare). |
| Impegno | 3 | Stima dell'analisi: due funzioni e tre punti di accesso SAP; impegno medio (ipotesi qualitativa). |
| Rischio | 3 | Il sostituto della conversione MATN1 non è letto e il numero materiale di 18 caratteri tronca i valori lunghi: rischio medio nella stima dell'analisi. |
| Impatto sul business | 4 | Nessun chiamante statico: impatto limitato, ma chiamanti dinamici e RFC non visibili (ipotesi). |
| Dipendenze e prerequisiti | 3 | Dipendenze: package ABAP Cloud di destinazione (decisione comune aperta) e sostituto MATN1 da verificare. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: le viste rilasciate sono contratti stabili negli upgrade (C1=RELEASED). |
| Costo | 3 | Ipotesi: costo medio, proporzionale all'impegno. |

### Sullo stack, livello B

Restare a livello B: isolare CONVERSION_EXIT_MATN1_INPUT (API classica B) in un wrapper e portare comunque MARA e MARD alle viste rilasciate.

Pro: Nessun bisogno del sostituto della conversione. Contro: Il livello finale dell'unità resta B; Wrapper da mantenere. Impegno basso, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Cosa dice SAP: CONVERSION_EXIT_MATN1_INPUT è API classica B e MARA e MARD passano a viste rilasciate (C1): l'unità arriva a B. |
| Impegno | 4 | Stima dell'analisi: cambiano solo le due letture; la conversione resta com'è. |
| Rischio | 3 | Il numero materiale di 18 caratteri resta da trattare e i chiamanti non sono noti: rischio medio nella stima dell'analisi. |
| Impatto sul business | 4 | Nessun chiamante statico; interfaccia dei moduli invariata (ipotesi). |
| Dipendenze e prerequisiti | 4 | Ipotesi: nessun sostituto della conversione da attendere. |
| Sostenibilità negli upgrade | 3 | Ipotesi: l'API classica non ha garanzie di contratto negli upgrade (la guida DSAG indica A come preferito). |
| Costo | 4 | Ipotesi: costo inferiore al livello A. |

### Side-by-side su SAP BTP (non è la strada proposta)

Z_NOVA_MM_PLANT_STOCK legge MARD e Z_NOVA_MM_MATNR_INPUT legge MARA, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente letto.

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

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_UTIL: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici e RFC non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Per ZNOVA_MM_UTIL: nessuna funzione SAP standard verificata che sostituisca Z_NOVA_MM_MATNR_INPUT (conversione dello scanner) e Z_NOVA_MM_PLANT_STOCK; «Stock - Multiple Materials» è documentata solo per la 2021 e la parità con la giacenza di stabilimento non è verificata.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_MM_UTIL: nessuna funzione SAP standard verificata che sostituisca Z_NOVA_MM_MATNR_INPUT (conversione dello scanner) e Z_NOVA_MM_PLANT_STOCK; «Stock - Multiple Materials» è documentata solo per la 2021 e la parità con la giacenza di stabilimento non è verificata.
- **Key User on-stack**: Per ZNOVA_MM_UTIL: z_NOVA_MM_MATNR_INPUT e Z_NOVA_MM_PLANT_STOCK sono logica dati richiamata da programmi, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: Z_NOVA_MM_PLANT_STOCK legge MARD e Z_NOVA_MM_MATNR_INPUT legge MARA, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente letto.
- **Ibrido**: Z_NOVA_MM_UTIL non ha una parte da tenere on-stack e una da portare su BTP: due funzioni sugli stessi dati locali MARA e MARD.
- **Wrapper**: Il wrapper serve solo per CONVERSION_EXIT_MATN1_INPUT se il sostituto non esiste; per MARA e MARD i successori I_PRODUCT e I_MaterialStock_2 sono rilasciati.
- **Livello B**: Livello B per Z_NOVA_MM_MATNR_INPUT: la conversione MATN1 è già API classica B; è il ripiego se il sostituto non esiste, ma non sistema le letture di MARA e MARD (livello C).
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_UTIL: l'assenza di chiamanti statici è normale per questo perimetro, i chiamanti dinamici e RFC non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi.

## Decisione comune

- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Sostituto rilasciato della conversione MATN1: vuoto reale, non letto (ALPHA = IN copre solo il formato numerico con zeri iniziali).
- Valori di InventoryStockType per LABST e INSME: ipotesi 01 e 02, dominio non letto.
- Uscita EV_MATNR di 18 caratteri con MATNR di 40 sul sistema: da decidere con D-MATNR-40.
- Chiamanti dinamici e RFC dei moduli: non visibili.

Cosa servirebbe per verificare:

- Sostituto rilasciato della conversione MATN1: Lettura di OMSL e prova di ALPHA = IN su un campione di codici
- Valori di InventoryStockType per libero utilizzo e controllo qualità: Dominio dell'elemento in ADT e confronto con MARD
- Chiamanti dinamici e RFC: Log RFC e SCMON/SUSG con Basis

## Stima dell'impegno

- **Intervallo**: 1,5-3 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: due moduli di circa quaranta righe in tutto, tre punti di accesso SAP, una classe nuova e un wrapper; il sostituto della conversione MATN1 non è letto.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Le due funzioni diventano metodi di una classe nel package ABAP Cloud: lettura da I_Product e I_MaterialStock_2, conversione MATN1 isolata in un wrapper.

1. Modulo Z_NOVA_MM_MATNR_INPUT: metodo MATNR_INPUT con lettura da I_PRODUCT e conversione isolata in un wrapper: 0,75-1,5 giorni persona. due istruzioni da riscrivere (CALL FUNCTION e SELECT SINGLE) in un modulo di venti righe, un wrapper nuovo per la conversione MATN1 e un test unitario con test double della vista
2. Modulo Z_NOVA_MM_PLANT_STOCK: metodo PLANT_STOCK con somma da I_MaterialStock_2: 0,5-1 giorni persona. una sola SELECT con due somme e il filtro per tipo stock, mappa di cinque campi, un test con test double e un confronto su campione di materiali
3. Verifica dei chiamanti RFC e passaggio dei moduli alla classe: 0,25-0,5 giorni persona. una verifica con Basis dei consumer RFC e l'adattamento dei chiamanti eventuali, senza codice nuovo

**Punti aperti**:
- Sostituto rilasciato di CONVERSION_EXIT_MATN1_INPUT: non letto
- Valori di InventoryStockType per LABST e INSME: ipotesi 01 e 02
- Il ritorno EV_MATNR di 18 caratteri taglia i numeri di 40: da decidere con ZNOVA_MATNR18
- Il nome della classe di eccezione ZCX_NOVA_MM_NOT_FOUND è proposto, non esiste
- Se la conversione OMSL è numerica con zeri iniziali, ALPHA = IN sostituisce il wrapper: da provare su un campione di codici
- EV_MATNR: tipo di I_Product-Product (40 caratteri) se la decisione sul numero materiale sceglie l'allargamento
