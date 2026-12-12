# Dossier unità ZNOVA_MM_GOODS_MVT_LIST

- **Unità**: ZNOVA_MM_GOODS_MVT_LIST
- **Oggetti**: PROG ZNOVA_MM_GOODS_MVT_LIST (package ZNOVA_MM, livello di partenza C)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata)
- **Impegno (ipotesi, qualitativo)**: medio · **Rischio**: basso
- **Revisione A-02**: confermato, 12/12/2026, MKPF e MSEG → I_MaterialDocumentHeader_2 e I_MaterialDocumentItem_2 con mappa verificata; interfaccia nuova dopo D-CLASSIC-REPORT-UI

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 2009 per l'audit di magazzino: elenca i movimenti merci di uno stabilimento (default 1000) per tipo movimento (default 101, entrata merci) negli ultimi N giorni (default 7), unendo testata (MKPF) e righe (MSEG) del documento materiale. Chi lo usa, quanto spesso e con quanti utenti non è noto (nessun chiamante, proprietario di business non letto, dati d'uso assenti). Impatto: è una lista di sola lettura; il cambio di tabelle non cambia il contenuto atteso, ma la lista WRITE non è un'interfaccia ABAP Cloud.

## Codice e where-used

Report ZNOVA_MM_GOODS_MVT_LIST (29 righe lette). Schermata di selezione: P_WERKS, P_BWART, P_DAYS. START-OF-SELECTION: calcolo della data iniziale e `SELECT h~mblnr, h~mjahr, h~budat, i~zeile, i~matnr, i~menge, i~meins FROM mkpf AS h INNER JOIN mseg AS i ON i~mblnr = h~mblnr AND i~mjahr = h~mjahr WHERE h~budat >= @gv_from AND i~werks = @p_werks AND i~bwart = @p_bwart INTO TABLE @DATA(lt_mvt)` (r.18-24, rilievi ATC a r.19 e r.20), poi LOOP con WRITE.

Tabelle lette: MKPF, MSEG; nessuna scritta. Chiamate SAP: nessuna. Interfaccia: PARAMETERS e WRITE (non rilasciate per ABAP Cloud). Chiamanti: nessun chiamante statico (where-used 12/12/2026): si lancia a mano o da job, non visibile. Clonazione: confronto con RM07DOCS (7382 righe) con 11% di righe uguali, solo costrutti generici: nessun clone.

Righe lette: 29 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MKPF | Testata del documento materiale in JOIN (r.19) | NOT_TO_BE_RELEASED (C1) | I_MATERIALDOCUMENTHEADER_2 | Stato di rilascio sul sistema S4H, 12/12/2026; dato del ricercatore: C notToBeReleased | — |
| TABL MSEG | Righe del documento materiale in JOIN con filtro su stabilimento e tipo movimento (r.20) | NOT_TO_BE_RELEASED (C1) | I_MATERIALDOCUMENTITEM_2 | Stato di rilascio sul sistema S4H, 12/12/2026; dato del ricercatore: C notToBeReleased | — |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MKPF e TABL MSEG.. Stato di rilascio: NOT_TO_BE_RELEASED → I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2. Estratto: MKPF: C1=NOT_TO_BE_RELEASED con successore I_MATERIALDOCUMENTHEADER_2; MSEG: C1=NOT_TO_BE_RELEASED con successore I_MATERIALDOCUMENTITEM_2; entrambe le viste CDS hanno C1=RELEASED. Perché conta: Sono i due successori che sostituiscono la lettura diretta e coincidono con il dato del ricercatore (C notToBeReleased). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Documenti materiale: MKPF/MSEG → MATDOC (community.sap.com, «New MM tables in SAP S/4HANA», ba-p/13974217). Estratto: MKPF e MSEG sono sostituite dal modello MATDOC; successori CDS I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 (C notToBeReleased nel dataset). ID del Simplification Item 2025 non verificato; la fonte è un blog di membri della community, non SAP. Perché conta: Conferma che la lettura di MKPF/MSEG passa alle viste rilasciate; volumi e semantica vanno confermati sul modello MATDOC. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Estratto: I report non fanno più parte di ABAP Cloud; successori: app Fiori (RAP) e application job. Il livello B comprende tecnologie classiche come IDoc o ALV Grid. Perché conta: La lista WRITE o la schermata di selezione dell'unità non sono rilasciate per ABAP Cloud: l'obiettivo A richiede una nuova interfaccia o un job. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5). Estratto: Interfacce UI5 scritte solo in ABAP, senza OData né RAP; licenza MIT; progetto community senza supporto SAP; installazione con abapGit; il ramo per S/4HANA 2025 candidato è main; compatibilità esplicita con SAP_BASIS 816 non trovata. Perché conta: Alternativa per la nuova interfaccia di un report piccolo e interno. Sul sistema S4H il frontend Z2UI5 risulta presente ma il ramo non è determinato e abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 abapGit fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis». (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 19 | `FROM mkpf AS h` | FROM I_MATERIALDOCUMENTHEADER_2 AS h; campi h~MaterialDocument, h~MaterialDocumentYear, h~PostingDate. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 20 | `INNER JOIN mseg AS i ON i~mblnr = h~mblnr AND i~mjahr = h~mjahr` | INNER JOIN I_MATERIALDOCUMENTITEM_2 AS i ON i~MaterialDocument = h~MaterialDocument AND i~MaterialDocumentYear = h~MaterialDocumentYear, con i~Plant, i~GoodsMovementType, i~Material, i~QuantityInBaseUnit, i~MaterialBaseUnit. |

Rilievi non Clean Core: warning SLIN su MKPF e MSEG («has a replacement object»), «WRITE in LOOP» senza ORDER BY (priorità 3, con quick fix), avviso sui fusi orari del sistema S4H; non conteggiati.

## Ragionamento

I fatti: due rilievi Clean Core, la lettura di MKPF e MSEG (livello C, successori disponibili senza quick fix). Le fonti: i due successori I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 hanno C1 = RELEASED sul sistema, coincidono con il dato del ricercatore (C notToBeReleased) e tutti i campi usati sono verificati nel sorgente delle viste. Il livello raggiungibile è A (destinazione confermata per i dati). Resta la lista WRITE con la schermata di selezione, non rilasciate per ABAP Cloud (guida DSAG): la UI dell'obiettivo A dipende dalla decisione comune sui report classici. Per un report piccolo e interno la scelta naturale è abap2UI5 (stato: framework presente sul sistema, ramo e compatibilità con SAP_BASIS 816 non verificati, installazione «dopo l'installazione da parte di Basis»); per un uso diffuso, RAP con Fiori elements: utenti e criticità non sono verificati. Nessuna app standard verificata per i documenti materiale, quindi nessun back to standard punteggiato. Il rischio è basso: lettura sola e campi corrispondenti verificati.

Stima: l'impegno del piano è 2,5-4,5 giorni persona con confidenza media; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. La mappa campo per campo è verificata e il piano è confermato senza correzioni; i fatti nuovi letti sul sistema non lo toccano.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MKPF-MBLNR | I_MATERIALDOCUMENTHEADER_2.MaterialDocument | verificato (scheda) | mappa precedente della scheda |
| MKPF-MJAHR | I_MATERIALDOCUMENTHEADER_2.MaterialDocumentYear | verificato (scheda) | mappa precedente della scheda |
| MKPF-BUDAT | I_MATERIALDOCUMENTHEADER_2.PostingDate | verificato (scheda) | mappa precedente della scheda |
| MSEG-MBLNR | I_MATERIALDOCUMENTITEM_2.MaterialDocument | verificato (scheda) | mappa precedente della scheda |
| MSEG-MJAHR | I_MATERIALDOCUMENTITEM_2.MaterialDocumentYear | verificato (scheda) | mappa precedente della scheda |
| MSEG-ZEILE | I_MATERIALDOCUMENTITEM_2.MaterialDocumentItem | verificato (scheda) | mappa precedente della scheda |
| MSEG-MATNR | I_MATERIALDOCUMENTITEM_2.Material | verificato (scheda) | mappa precedente della scheda |
| MSEG-MENGE | I_MATERIALDOCUMENTITEM_2.QuantityInBaseUnit | verificato (scheda) | mappa precedente della scheda |
| MSEG-MEINS | I_MATERIALDOCUMENTITEM_2.MaterialBaseUnit | verificato (scheda) | mappa precedente della scheda |
| MSEG-WERKS | I_MATERIALDOCUMENTITEM_2.Plant | verificato (scheda) | mappa precedente della scheda |
| MSEG-BWART | I_MATERIALDOCUMENTITEM_2.GoodsMovementType | verificato (scheda) | mappa precedente della scheda |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Leggere I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 in una classe del package ABAP Cloud di destinazione e sostituire WRITE e schermata di selezione con la nuova interfaccia scelta dalla decisione sui report classici.

Pro: Successori rilasciati con tutti i campi verificati; Sola lettura: rischio basso. Contro: Serve una nuova interfaccia; Dipende dalla decisione comune sui report classici. Impegno medio, rischio basso.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 hanno C1=RELEASED sul sistema S4H e i campi usati sono verificati. |
| Impegno | 3 | Stima dell'analisi: JOIN semplice ma interfaccia da riscrivere; impegno medio. |
| Rischio | 4 | Stima dell'analisi: report di sola lettura; rischio basso. |
| Impatto sul business | 4 | Lista di audit di sola lettura: nessun dato modificato (ipotesi sull'uso). |
| Dipendenze e prerequisiti | 3 | Dipendenze: decisione comune sui report classici e package ABAP Cloud di destinazione, entrambe aperte. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: viste rilasciate, contratti stabili negli upgrade (C1=RELEASED). |
| Costo | 3 | Ipotesi: costo medio per la nuova interfaccia. |

### Sullo stack, livello B

Livello B: nessuna API classica letta per i documenti materiale; resterebbe la lettura di MKPF e MSEG (livello C) o un wrapper classico, con la lista WRITE invariata.

Pro: Nessuna nuova interfaccia. Contro: Le letture di MKPF e MSEG restano livello C senza wrapper; Peggiora la sostenibilità negli upgrade. Impegno basso, rischio medio.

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

ZNOVA_MM_GOODS_MVT_LIST legge MKPF e MSEG, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_GOODS_MVT_LIST: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_GOODS_MVT_LIST con parità approvata; nessuna app per la lista dei documenti materiale è stata trovata o confermata (la «Material Documents Overview» non è stata trovata dal ricercatore); il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_GOODS_MVT_LIST con parità approvata; nessuna app per la lista dei documenti materiale è stata trovata o confermata (la «Material Documents Overview» non è stata trovata dal ricercatore); il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_GOODS_MVT_LIST è un report di lettura di MKPF e MSEG, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_GOODS_MVT_LIST legge MKPF e MSEG, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_GOODS_MVT_LIST non ha una parte da tenere on-stack e una da portare su BTP: una lista di sola lettura sugli stessi dati locali.
- **Wrapper**: Non serve un wrapper per ZNOVA_MM_GOODS_MVT_LIST: i successori I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 sono rilasciati e coprono i campi usati.
- **Livello B**: Livello B per ZNOVA_MM_GOODS_MVT_LIST: ripiego ammesso on-premise (WRITE e PARAMETERS restano), non primario perché A è raggiungibile.
- **Interfaccia per il livello A**: Per l'interfaccia di ZNOVA_MM_GOODS_MVT_LIST (la lettura di MKPF e MSEG): abap2UI5: il frontend Z2UI5 è presente sul sistema S4H ma il ramo (main o cloud) e la compatibilità con SAP_BASIS 816 non sono verificati; abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis»; progetto community MIT senza supporto SAP. Per un'app di business a uso diffuso la strada è RAP con Fiori elements. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo.
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_GOODS_MVT_LIST: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-CLASSIC-REPORT-UI** — Strada dei report classici (WRITE, ALV, dynpro, upload) (stato OPEN, decide: Architetto A-02, Basis (installazione) e proprietari dei report). Le unità elencate entrano in wave dopo questa decisione.
- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Funzione SAP standard per la lista documenti materiale: non verificata.
- Utenti, frequenza e criticità del report: dati d'uso assenti.
- Ramo e compatibilità di abap2UI5 con SAP_BASIS 816: non verificati.
- ID del Simplification Item MKPF/MSEG → MATDOC per la 2025: non verificato (fonte community).

Cosa servirebbe per verificare:

- Utenti e criticità del report: SCMON/SUSG con Basis e intervista ai responsabili del magazzino
- Compatibilità di abap2UI5 con SAP_BASIS 816: Ramo del frontend Z2UI5 presente sul sistema, a cura di Basis
- App standard per i documenti materiale: Fiori Apps Reference Library per la 2025

## Stima dell'impegno

- **Intervallo**: 2,5-4,5 giorni persona (somma dei passi del piano).
- **Confidenza**: media.
- **Da cosa dipende**: una SELECT con JOIN di sette righe e un'app di interfaccia nuova in un framework di cui il ramo non è determinato; il peso maggiore è la schermata.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Classe di lettura sulle viste dei documenti materiale e app abap2UI5 al posto di PARAMETERS e WRITE.

1. Classe di lettura: JOIN fra I_MaterialDocumentHeader_2 e I_MaterialDocumentItem_2 con ORDER BY: 0,5-1 giorni persona. una SELECT con JOIN di sette righe, undici campi in mappa, una classe nuova e un test con test double delle due viste
2. App abap2UI5 ZCL_NOVA_MM_GOODS_MVT_APP al posto di PARAMETERS e WRITE: 1,5-2,5 giorni persona. una classe applicativa di circa sessanta righe con modulo di selezione, tabella e un evento, in un framework installato ma di cui il ramo non è determinato; un test del solo modello
3. Controllo del framework, verifica con gli utenti e ritiro del vecchio report: 0,5-1 giorni persona. un controllo della versione di abap2UI5 sul sistema con Basis, un confronto con il magazzino per un periodo e il ritiro del vecchio report dopo il parallelo

**Punti aperti**:
- Utenti e criticità del report: dati d'uso non disponibili
- Compatibilità di abap2UI5 con SAP_BASIS 816: non verificata; Metodi e nomi del framework come nel ramo main di abap2UI5: da confrontare con la versione installata sul sistema (ramo non determinato).
- App standard per i documenti materiale: non verificata
