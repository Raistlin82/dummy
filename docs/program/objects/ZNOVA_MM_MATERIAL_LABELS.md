# Dossier unità ZNOVA_MM_MATERIAL_LABELS

- **Unità**: ZNOVA_MM_MATERIAL_LABELS
- **Oggetti**: PROG ZNOVA_MM_MATERIAL_LABELS (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (da confermare: canale di stampa senza uscita rilasciata letta)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: medio · **Rischio**: medio
- **Revisione A-02**: da confermare, 12/12/2026, MARD → I_ProductStorageLocationBasic e MAKT → I_ProductText rilasciate; la stampa a colonne fisse non ha un'uscita rilasciata letta

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 2005: stampa etichette per gli scaffali a colonne fisse (80 caratteri, bordi con sy-vline) per una stampante ad aghi, con materiale e descrizione dei materiali di un magazzino (default stabilimento 1000, magazzino 0001), al massimo 100 righe. Chi lo usa, dove e con quale stampante non è noto (nessun chiamante, dati d'uso assenti, proprietario di business non letto). Impatto: è un output fisico di magazzino; il formato a colonne fisse non si riproduce con ABAP Cloud, e la colonna del materiale è di 18 caratteri mentre il numero materiale di S/4HANA 2025 è di 40 caratteri.

## Codice e where-used

Report ZNOVA_MM_MATERIAL_LABELS (28 righe lette), NO STANDARD PAGE HEADING LINE-SIZE 80. PARAMETERS P_WERKS e P_LGORT; `SELECT d~matnr, t~maktx FROM mard AS d INNER JOIN makt AS t ON t~matnr = d~matnr AND t~spras = @sy-langu WHERE d~werks = @p_werks AND d~lgort = @p_lgort INTO TABLE @DATA(lt_labels) UP TO 100 ROWS` (r.14-20, rilievi ATC a r.15 e r.16); LOOP con WRITE a colonne fisse (materiale 2(18), descrizione 22(40), bordi a 1, 21 e 63).

Tabelle lette: MARD (MATNR, WERKS, LGORT), MAKT (MATNR, MAKTX, SPRAS); nessuna scritta. Chiamate SAP: nessuna. Interfaccia: PARAMETERS e WRITE a colonne fisse. Chiamanti: nessun chiamante statico (where-used 12/12/2026). Osservazioni: la SELECT UP TO 100 ROWS senza ORDER BY rende la scelta delle prime 100 righe non deterministica (rilievo non Clean Core); il materiale è stampato su 18 colonne.

Righe lette: 28 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MARD | JOIN per stabilimento e magazzino (r.15) | NOT_TO_BE_RELEASED (C1) | I_PRODUCTSTORAGELOCATIONBASIC (solo chiave) | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulla vista letta | Il codice usa solo la chiave di MARD: il successore per la sola chiave è sufficiente. |
| TABL MAKT | JOIN per descrizione nella lingua di accesso (r.16) | NOT_RELEASED (C0, C1, C3), nessun successore dichiarato | I_PRODUCTTEXT (candidato, campo verificato) | Stato di rilascio sul sistema S4H, 12/12/2026; nel dataset del ricercatore MAKT non è presente | ProductDescription verificato; Language da confermare. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARD.. Stato di rilascio: NOT_TO_BE_RELEASED → I_MATERIALSTOCK (quantità); I_PRODUCTSTORAGELOCATIONBASIC (solo chiave). Estratto: MARD: C1=NOT_TO_BE_RELEASED con successore I_PRODUCTSTORAGELOCATIONBASIC (solo chiave, nessuna quantità). I_MATERIALSTOCK: C1=RELEASED (released A nel dato del ricercatore). Perché conta: Le quantità LABST e INSME non stanno in I_PRODUCTSTORAGELOCATIONBASIC: il successore per le quantità è I_MATERIALSTOCK. (letto il 12/12/2026)
- **CR** — Stato di rilascio sul sistema S4H, TABL MAKT.. Stato di rilascio: NOT_RELEASED → I_PRODUCTTEXT (candidato, campo verificato). Estratto: MAKT: C0, C1 e C3 NOT_RELEASED senza successore dichiarato (non presente nel dataset del ricercatore); I_PRODUCTTEXT: C1=RELEASED con ProductDescription. Perché conta: La descrizione materiale si legge da I_PRODUCTTEXT; il successore non è dichiarato da API_STATE ma il campo è verificato. (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Field Length Extension MATNR 18 → 40 caratteri (SAP Help 2025.002, help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html). Estratto: «the field length of the MATNR field on the database has been extended from 18 to 40 characters» (Simplification List 2025, snippet). ID e nota del Simplification Item 2025 non verificati (PDF SIMPL_OP2025 non leggibile). Perché conta: I campi di 18 caratteri dell'unità troncano i numeri materiale lunghi: non è un rilievo ATC ma un rischio funzionale da trattare nello stesso intervento. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Estratto: I report non fanno più parte di ABAP Cloud; successori: app Fiori (RAP) e application job. Il livello B comprende tecnologie classiche come IDoc o ALV Grid. Perché conta: La lista WRITE o la schermata di selezione dell'unità non sono rilasciate per ABAP Cloud: l'obiettivo A richiede una nuova interfaccia o un job. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5). Estratto: Interfacce UI5 scritte solo in ABAP, senza OData né RAP; licenza MIT; progetto community senza supporto SAP; installazione con abapGit; il ramo per S/4HANA 2025 candidato è main; compatibilità esplicita con SAP_BASIS 816 non trovata. Perché conta: Alternativa per la nuova interfaccia di un report piccolo e interno. Sul sistema S4H il frontend Z2UI5 risulta presente ma il ramo non è determinato e abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 abapGit fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis». (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 15 | `FROM mard AS d` | FROM I_PRODUCTSTORAGELOCATIONBASIC AS d WHERE d~Plant = @p_werks AND d~StorageLocation = @p_lgort, con d~Product al posto di d~matnr. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `INNER JOIN makt AS t ON t~matnr = d~matnr AND t~spras = @sy-langu` | INNER JOIN I_PRODUCTTEXT AS t ON t~Product = d~Product AND t~Language = @sy-langu (sy-langu va sostituito dal metodo rilasciato per la lingua dell'utente, da verificare), con ORDER BY d~Product prima di UP TO 100 ROWS; elemento Language da confermare. |

Rilievi non Clean Core: warning SLIN su MARD («has a replacement object»), «WRITE in LOOP» senza ORDER BY (priorità 3, con quick fix), avviso sui fusi orari del sistema S4H.

## Ragionamento

I fatti: due rilievi Clean Core sulla SELECT con JOIN MARD-MAKT (livello C; per MARD il successore è disponibile, per MAKT API_STATE non ne dichiara uno). Le fonti: I_PRODUCTSTORAGELOCATIONBASIC e I_PRODUCTTEXT sono rilasciate (C1) e i campi usati (chiave e descrizione) sono verificati, salvo l'elemento di lingua. Il livello raggiungibile è A solo se anche l'output a colonne fisse per stampante ad aghi trova una soluzione ABAP Cloud: WRITE e schermata di selezione non sono rilasciati (guida DSAG) e la strada di stampa (form, Adobe Forms, stampante) non è stata letta: per questo la destinazione resta «da confermare» e il rischio è medio. La parte dati è sullo stack e a basso rischio; la parte output dipende dalla decisione comune sui report classici e da chi stampa le etichette. Il ritorno allo standard non è punteggiato: nessuna app per le etichette scaffale è stata trovata.

Stima: l'impegno del piano è 3-6 giorni persona con confidenza bassa; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: da confermare, livello A. Le letture (MARD → I_ProductStorageLocationBasic, MAKT → I_ProductText) sono rilasciate e mappate; il punto aperto è il canale di stampa a colonne fisse, per il quale non c'è un'uscita rilasciata letta.

Rettifica dopo la revisione di A-02: l'associazione _Stock di I_ProductStorageLocationBasic è deprecata (successore _MaterialStock): non usarla se serve la giacenza; la stampa taglia Product oltre le diciotto colonne mentre MATNR è CHAR 40 sul sistema: il layout dell'etichetta si decide con D-MATNR-40.

Punto da verificare e impegno: canale di stampa (oggi lista WRITE stampata) senza API di stampa rilasciata letta; elemento Language di I_ProductText non letto. Impegno 0,5-1 pd (passo 3).

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARD-MATNR | I_PRODUCTSTORAGELOCATIONBASIC.Product | verificato (scheda) | mappa precedente della scheda |
| MARD-WERKS | I_PRODUCTSTORAGELOCATIONBASIC.Plant | verificato (scheda) | mappa precedente della scheda |
| MARD-LGORT | I_PRODUCTSTORAGELOCATIONBASIC.StorageLocation | verificato (scheda) | mappa precedente della scheda |
| MAKT-MATNR | I_PRODUCTTEXT.Product | chiave del JOIN; ipotesi per conoscenza del modello | mappa precedente della scheda |
| MAKT-MAKTX | I_PRODUCTTEXT.ProductDescription | verificato (scheda) | mappa precedente della scheda |
| MAKT-SPRAS | I_PRODUCTTEXT.Language | ipotesi: elemento di lingua da confermare nella vista | mappa precedente della scheda |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Leggere I_PRODUCTSTORAGELOCATIONBASIC e I_PRODUCTTEXT in una classe del package ABAP Cloud di destinazione e sostituire la lista a colonne fisse con una soluzione di output approvata con chi stampa.

Pro: Successori rilasciati con campi verificati; Libera dalla stampante ad aghi se il processo lo consente. Contro: La soluzione di output non è definita; Dipende dalla decisione comune sui report classici. Impegno medio, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: le due viste hanno C1=RELEASED, ma l'output a colonne fisse non è ABAP Cloud e la soluzione di stampa non è letta: A da confermare. |
| Impegno | 3 | Stima dell'analisi: lettura semplice ma output da riprogettare; impegno medio. |
| Rischio | 3 | Stima dell'analisi: strada di stampa e stampante non lette; rischio medio. |
| Impatto sul business | 3 | Output fisico di magazzino: un'interruzione si vede subito sugli scaffali (ipotesi). |
| Dipendenze e prerequisiti | 2 | Dipendenze: decisione sui report classici, package ABAP Cloud e soluzione di stampa con chi la usa. |
| Sostenibilità negli upgrade | 4 | Cosa dice SAP: viste rilasciate stabili; la parte di output dipende dalla tecnologia scelta. |
| Costo | 3 | Ipotesi: costo medio per il nuovo output. |

### Sullo stack, livello B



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

ZNOVA_MM_MATERIAL_LABELS legge MARD e MAKT, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_MATERIAL_LABELS: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MATERIAL_LABELS con parità approvata; nessuna app per le etichette scaffale è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MATERIAL_LABELS con parità approvata; nessuna app per le etichette scaffale è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_MATERIAL_LABELS è un report di stampa su MARD e MAKT, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_MATERIAL_LABELS legge MARD e MAKT, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_MATERIAL_LABELS non ha una parte da tenere on-stack e una da portare su BTP: un report di etichette sullo stesso dato locale.
- **Wrapper**: Non serve un wrapper per ZNOVA_MM_MATERIAL_LABELS: I_PRODUCTSTORAGELOCATIONBASIC e I_PRODUCTTEXT sono rilasciate e coprono i campi usati.
- **Livello B**: Livello B per ZNOVA_MM_MATERIAL_LABELS: ripiego ammesso on-premise (WRITE e PARAMETERS restano), non primario perché A è raggiungibile se la soluzione di output è confermata.
- **Interfaccia per il livello A**: Per l'interfaccia di ZNOVA_MM_MATERIAL_LABELS (la lettura di MARD e MAKT): abap2UI5: il frontend Z2UI5 è presente sul sistema S4H ma il ramo (main o cloud) e la compatibilità con SAP_BASIS 816 non sono verificati; abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis»; progetto community MIT senza supporto SAP. Per un'app di business a uso diffuso la strada è RAP con Fiori elements. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo.
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_MATERIAL_LABELS: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-CLASSIC-REPORT-UI** — Strada dei report classici (WRITE, ALV, dynpro, upload) (stato OPEN, decide: Architetto A-02, Basis (installazione) e proprietari dei report). Le unità elencate entrano in wave dopo questa decisione.
- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Strada di stampa etichette (form/Adobe, stampante): non verificata.
- Uso reale: non verificato (dati d'uso assenti).
- Elemento di lingua di I_PRODUCTTEXT: da confermare.
- MAKT senza successore dichiarato da API_STATE.

Cosa servirebbe per verificare:

- Soluzione di output per le etichette a colonne fisse: Colloquio con chi stampa e verifica delle opzioni di stampa con Basis
- Elemento Language di I_PRODUCTTEXT: Elementi della vista in ADT
- Uso reale: SCMON/SUSG con Basis

## Stima dell'impegno

- **Intervallo**: 3-6 giorni persona (somma dei passi del piano).
- **Confidenza**: bassa.
- **Da cosa dipende**: una SELECT con JOIN da riscrivere e un'uscita di stampa a colonne fisse il cui successore non è letto; il peso maggiore è la strada di stampa.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Lettura dalle viste rilasciate in una classe, anteprima abap2UI5 e una nuova uscita di stampa da decidere con chi stampa.

1. Classe di lettura: JOIN fra I_ProductStorageLocationBasic e I_ProductText con ORDER BY: 0,5-1 giorni persona. una SELECT con JOIN di sei righe, sei campi in mappa (due da confermare), UP TO senza ordine da rendere deterministico e un test con test double
2. Anteprima abap2UI5 e uscita di stampa delle etichette: 2-4 giorni persona. app di anteprima di circa quaranta righe e un'uscita di stampa il cui percorso (stampante ad aghi, form, Adobe Forms) non è letto; il layout va rifatto per il materiale di 40 caratteri
3. Colloquio con chi stampa e decisione sulla strada di stampa: 0,5-1 giorni persona. un colloquio con il magazzino sulla stampante e sul formato delle etichette e una verifica con Basis sulle opzioni di stampa

**Punti aperti**:
- Strada di stampa delle etichette: non letta
- Elemento di lingua di I_ProductText: ipotesi
- Uso reale del report: dati d'uso non disponibili
- Compatibilità di abap2UI5 con SAP_BASIS 816: non verificata; Metodi e nomi del framework come nel ramo main di abap2UI5: da confrontare con la versione installata sul sistema (ramo non determinato).
- Layout dell'etichetta con MATNR di 40 caratteri (la stampa oggi taglia a 18 colonne): decisione D-MATNR-40
- L'associazione _Stock di I_ProductStorageLocationBasic è deprecata: se serve la giacenza usare _MaterialStock
