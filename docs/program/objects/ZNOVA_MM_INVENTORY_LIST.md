# Dossier unità ZNOVA_MM_INVENTORY_LIST

- **Unità**: ZNOVA_MM_INVENTORY_LIST
- **Oggetti**: PROG ZNOVA_MM_INVENTORY_LIST (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: basso · **Rischio**: basso
- **Revisione A-02**: confermato, 12/12/2026, MARA → I_Product con mappa verificata; interfaccia nuova dopo D-CLASSIC-REPORT-UI

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 2010 per l'inventario: per un tipo materiale (default HAWA) elenca i gruppi merce con un materiale per gruppo, escludendo i materiali con flag di cancellazione. L'intestazione parla di «gruppi merce con giacenza», ma il codice non legge alcuna giacenza: legge solo MARA. Chi lo usa non è noto (nessun chiamante, proprietario di business non letto, dati d'uso assenti). Impatto: lista di sola lettura; il materiale mostrato per ogni gruppo dipende dall'ordine di lettura, perché DELETE ADJACENT DUPLICATES lavora su una SELECT senza ORDER BY.

## Codice e where-used

Report ZNOVA_MM_INVENTORY_LIST (30 righe lette). PARAMETERS P_MTART; `SELECT matkl matnr FROM mara INTO TABLE gt_groups WHERE mtart = p_mtart AND lvorm = space` (r.20-23, rilievo ATC a r.20); `DELETE ADJACENT DUPLICATES FROM gt_groups COMPARING matkl` (r.26, commento «the list comes sorted by group» ma nessun ORDER BY); LOOP con WRITE di gruppo e materiale.

Tabelle lette: MARA (MATKL, MATNR; filtri MTART e LVORM); nessuna scritta. Chiamate SAP: nessuna. Interfaccia: PARAMETERS e WRITE (non rilasciate per ABAP Cloud). Chiamanti: nessun chiamante statico (where-used 12/12/2026). Clonazione: confronto con RM07MLBS (6180 righe), 13% di righe uguali, solo costrutti generici: nessun clone.

Righe lette: 30 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MARA | SELECT matkl matnr con filtro MTART e LVORM (r.20-23) | NOT_TO_BE_RELEASED (C1) | I_PRODUCT | Stato di rilascio sul sistema S4H, 12/12/2026; mappa dei campi sulla vista letta | Quick fix ATC disponibile. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MARA.. Stato di rilascio: NOT_TO_BE_RELEASED → I_PRODUCT. Estratto: MARA: C0=NOT_RELEASED, C1=NOT_TO_BE_RELEASED con successori I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2; C3=NOT_RELEASED. I_PRODUCT: C1=RELEASED. Perché conta: La lettura diretta di MARA è il rilievo ATC di livello C; la vista I_PRODUCT rilasciata la sostituisce (campi verificati nel sorgente della vista). (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Estratto: I report non fanno più parte di ABAP Cloud; successori: app Fiori (RAP) e application job. Il livello B comprende tecnologie classiche come IDoc o ALV Grid. Perché conta: La lista WRITE o la schermata di selezione dell'unità non sono rilasciate per ABAP Cloud: l'obiettivo A richiede una nuova interfaccia o un job. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5). Estratto: Interfacce UI5 scritte solo in ABAP, senza OData né RAP; licenza MIT; progetto community senza supporto SAP; installazione con abapGit; il ramo per S/4HANA 2025 candidato è main; compatibilità esplicita con SAP_BASIS 816 non trovata. Perché conta: Alternativa per la nuova interfaccia di un report piccolo e interno. Sul sistema S4H il frontend Z2UI5 risulta presente ma il ramo non è determinato e abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 abapGit fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis». (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì (quick fix ATC, non applicato) | 20 | `SELECT matkl matnr FROM mara` | SELECT ProductGroup, Product FROM I_PRODUCT WHERE ProductType = @p_mtart AND IsMarkedForDeletion = @abap_false ORDER BY ProductGroup, Product INTO TABLE @gt_groups; il quick fix ATC propone lo stesso successore. |

Rilievi non Clean Core: «No field of a HDB table index in WHERE condition» su MARA (priorità 1, r.20), «DELETE ADJACENT DUPLICATES» senza ORDER BY (priorità 1, r.26), «WRITE in LOOP» senza ORDER BY (priorità 3, con quick fix); avviso sui fusi orari del sistema S4H. Sono difetti a parte: l'ORDER BY risolve i primi due casi di ordine, l'indice su MTART va misurato dopo il passaggio alla vista.

## Ragionamento

I fatti: un rilievo Clean Core, la SELECT su MARA (livello C, successore disponibile, quick fix ATC). Le fonti: I_PRODUCT è rilasciata (C1) e ProductGroup, Product, ProductType, IsMarkedForDeletion sono verificati nel sorgente della vista. Il livello raggiungibile è A (destinazione confermata per i dati). Resta la lista WRITE con la schermata di selezione, non rilasciate per ABAP Cloud (guida DSAG): la UI dipende dalla decisione comune sui report classici; per un report piccolo e interno abap2UI5 (framework presente sul sistema, ramo e compatibilità con SAP_BASIS 816 non verificati, installazione «dopo l'installazione da parte di Basis»), per un uso diffuso RAP con Fiori elements. La riscrittura è l'occasione per correggere il difetto dell'ordine: senza ORDER BY il materiale per gruppo è casuale. Nessuna app standard verificata per l'elenco, quindi nessun back to standard punteggiato.

Stima: l'impegno del piano è 2,5-4,5 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. La mappa campo per campo è verificata e il piano è confermato senza correzioni; i fatti nuovi letti sul sistema non lo toccano.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARA-MATKL | I_PRODUCT.ProductGroup | verificato (scheda) | mappa precedente della scheda |
| MARA-MATNR | I_PRODUCT.Product | verificato (scheda) | mappa precedente della scheda |
| MARA-MTART | I_PRODUCT.ProductType | verificato (scheda) | mappa precedente della scheda |
| MARA-LVORM | I_PRODUCT.IsMarkedForDeletion | verificato (scheda) | mappa precedente della scheda |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Leggere I_PRODUCT con ORDER BY in una classe del package ABAP Cloud di destinazione e sostituire WRITE e schermata di selezione con la nuova interfaccia scelta dalla decisione sui report classici.

Pro: Successore rilasciato verificato, quick fix ATC disponibile; Corregge il difetto dell'ordine dei gruppi. Contro: Serve una nuova interfaccia; Dipende dalla decisione comune sui report classici. Impegno basso, rischio basso.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_PRODUCT ha C1=RELEASED sul sistema S4H e i quattro campi usati sono verificati. |
| Impegno | 4 | Stima dell'analisi: una SELECT e una lista breve; impegno basso. |
| Rischio | 4 | Stima dell'analisi: report di sola lettura; rischio basso. |
| Impatto sul business | 4 | Lista di sola lettura: nessun dato modificato (ipotesi sull'uso). |
| Dipendenze e prerequisiti | 3 | Dipendenze: decisione comune sui report classici e package ABAP Cloud di destinazione, entrambe aperte. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata, contratto stabile negli upgrade (C1=RELEASED). |
| Costo | 4 | Ipotesi: costo basso, proporzionale all'impegno. |

### Sullo stack, livello B

Livello B: nessuna API classica letta per l'anagrafica materiale; resterebbe la lettura di MARA (livello C) o un wrapper classico, con la lista WRITE invariata.

Pro: Nessuna nuova interfaccia. Contro: La lettura di MARA resta livello C senza wrapper; Il difetto dell'ordine resta. Impegno basso, rischio medio.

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

ZNOVA_MM_INVENTORY_LIST legge MARA, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_INVENTORY_LIST: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_INVENTORY_LIST con parità approvata; nessuna app per l'elenco dei gruppi merce per tipo materiale è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_INVENTORY_LIST con parità approvata; nessuna app per l'elenco dei gruppi merce per tipo materiale è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_INVENTORY_LIST è un report di lettura di MARA, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_INVENTORY_LIST legge MARA, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_INVENTORY_LIST non ha una parte da tenere on-stack e una da portare su BTP: una lista di sola lettura sull'anagrafica locale MARA.
- **Wrapper**: Non serve un wrapper per ZNOVA_MM_INVENTORY_LIST: I_PRODUCT è rilasciata e copre i campi usati.
- **Livello B**: Livello B per ZNOVA_MM_INVENTORY_LIST: ripiego ammesso on-premise (WRITE e PARAMETERS restano), non primario perché A è raggiungibile.
- **Interfaccia per il livello A**: Per l'interfaccia di ZNOVA_MM_INVENTORY_LIST (la lettura di MARA): abap2UI5: il frontend Z2UI5 è presente sul sistema S4H ma il ramo (main o cloud) e la compatibilità con SAP_BASIS 816 non sono verificati; abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis»; progetto community MIT senza supporto SAP. Per un'app di business a uso diffuso la strada è RAP con Fiori elements. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo.
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_INVENTORY_LIST: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-CLASSIC-REPORT-UI** — Strada dei report classici (WRITE, ALV, dynpro, upload) (stato OPEN, decide: Architetto A-02, Basis (installazione) e proprietari dei report). Le unità elencate entrano in wave dopo questa decisione.
- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Uso reale: non verificato (dati d'uso assenti).
- Differenza fra il titolo («con stock») e il codice (nessuna lettura di giacenza): da chiarire.
- Ramo e compatibilità di abap2UI5 con SAP_BASIS 816: non verificati.

Cosa servirebbe per verificare:

- Utenti e criticità del report: SCMON/SUSG con Basis e intervista ai responsabili dell'inventario
- Se il report deve includere la giacenza: Conferma con i responsabili dell'inventario
- Compatibilità di abap2UI5 con SAP_BASIS 816: Ramo del frontend Z2UI5 presente sul sistema, a cura di Basis

## Stima dell'impegno

- **Intervallo**: 2,5-4,5 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: una SELECT con cancellazione dei duplicati di sette righe e un'app di interfaccia nuova; l'incertezza è il bisogno di giacenza e il framework.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Lettura da I_Product con GROUP BY in una classe e app abap2UI5 al posto di PARAMETERS e WRITE.

1. Classe di lettura: un materiale per gruppo merce da I_Product con GROUP BY e ORDER BY: 0,5-1 giorni persona. una SELECT con DELETE ADJACENT DUPLICATES di sette righe da riscrivere in una SELECT con GROUP BY, quattro campi in mappa e un test con test double
2. App abap2UI5 ZCL_NOVA_MM_INVENTORY_APP al posto di PARAMETERS e WRITE: 1,5-2,5 giorni persona. una classe applicativa di circa quaranta righe con un campo e una tabella di due colonne, framework con ramo non determinato
3. Conferma funzionale: la lista deve includere la giacenza?: 0,5-1 giorni persona. un colloquio con i responsabili dell'inventario e, se serve la giacenza, la lettura di I_MaterialStock in ADT e una colonna in più

**Punti aperti**:
- Utenti e criticità del report: dati d'uso non disponibili
- Compatibilità di abap2UI5 con SAP_BASIS 816: non verificata; Metodi e nomi del framework come nel ramo main di abap2UI5: da confrontare con la versione installata sul sistema (ramo non determinato).
- Se la lista deve includere la giacenza: da confermare
