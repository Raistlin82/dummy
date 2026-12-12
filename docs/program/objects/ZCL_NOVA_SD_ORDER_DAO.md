# Dossier — unità ZCL_NOVA_SD_ORDER_DAO — Accesso ai dati di testata e posizioni d'ordine

- **Unità**: ZCL_NOVA_SD_ORDER_DAO
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_ORDER_DAO (C, TO_ADAPT)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): basso / basso
- **Revisione A-02**: confermata; VBAK/VBAP SELECT * → I_SalesDocument/I_SalesDocumentItem con campi espliciti: le viste ci sono, i campi si fissano col censimento dei chiamanti. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Classe di accesso ai dati (DAO) dell'ordine di vendita: get_header restituisce la testata (tutta la riga VBAK) e get_items le posizioni (tutte le righe VBAP, ordinate per chiave).

Chi la usa: nessun chiamante statico (where-used); consumer non verificati. Quando: non letto (SCMON/SUSG non attivi). Impatti: l'interfaccia pubblica restituisce strutture VBAK e VBAP intere, cioè tipi di tabelle non rilasciate: un cambio di vista obbliga a ridefinire i tipi di ritorno e quindi ogni chiamante (non visibile).

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_ORDER_DAO (31 righe lette): tipo ty_items (tabella di VBAP) e due metodi, get_header (RETURNING vbak) e get_items (RETURNING ty_items).
- **Tabelle SAP**: Letta: VBAK (SELECT SINGLE *) e VBAP (SELECT *, ORDER BY PRIMARY KEY). Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z. Modello da seguire nello stesso package: ZCL_NOVA_SD_ORDER_READER (livello A).
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 31 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL VBAK | SELECT SINGLE * (testata) e tipo di ritorno di get_header | NOT_RELEASED | I_SalesDocument / I_SalesOrder | API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. quick fix ATC; il tipo di ritorno VBAK non è rilasciato |
| TABL VBAP | SELECT * ORDER BY PRIMARY KEY e tipo ty_items | NOT_RELEASED | I_SalesDocumentItem / I_SalesOrderItem | API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM), 12/12/2026. quick fix ATC; il tipo VBAP non è rilasciato |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella di oggi al successore rilasciato, riconfermata dall'architetto A-02 sui DDLS letti sul sistema (revisione del 12/12/2026).

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-ERDAT | …CreationDate | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-VKORG | …SalesOrganization | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-KUNNR | …SoldToParty | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-NETWR | …TotalNetAmount | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-WAERK | …TransactionCurrency | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAP-POSNR | I_SalesDocumentItem.SalesDocumentItem | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAP-MATNR | …Material | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAP-KWMENG / VRKME | …OrderQuantity / OrderQuantityUnit | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAP-WERKS | …Plant | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAP-ABGRU | …SalesDocumentRjcnReason | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| Altri campi di VBAK e VBAP (SELECT *) | campi da fissare con i chiamanti | gap: i campi richiesti non sono noti | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL VBAK · stato: NOT_RELEASED · successore: I_SalesDocument / I_SalesOrder · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. quick fix ATC; il tipo di ritorno VBAK non è rilasciato Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_DAO: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL VBAP · stato: NOT_RELEASED · successore: I_SalesDocumentItem / I_SalesOrderItem · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM), 12/12/2026. quick fix ATC; il tipo VBAP non è rilasciato Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_DAO: decide il livello di partenza e la sostituzione.
- **CR** — Cloudification Repository, VBAK → I_SALESDOCUMENT, VBAP → I_SALESDOCUMENTITEM · stato: VBAK e VBAP NOT_RELEASED; I_SALESDOCUMENT e I_SALESDOCUMENTITEM RELEASED (C1) · successore: I_SalesDocument, I_SalesDocumentItem · letto il 12/12/2026. Estratto: API_STATE indica le due viste come successori; i DDLS letti espongono i campi usati dal codice (mappe campi verificate sui DDLS). Perché conta: Giustifica la sostituzione delle due SELECT.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | SELECT SINGLE * FROM vbak | I_SalesDocument con campi espliciti |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | SELECT * FROM vbap | I_SalesDocumentItem con campi espliciti |

## Ragionamento

Fatti: due SELECT * su VBAK e VBAP con quick fix ATC (priorità 2, C); i metodi restituiscono i tipi VBAK e VBAP, non rilasciati e non segnalati dall'ATC. Livello di partenza C.

Dalle fonti: I_SalesDocument e I_SalesDocumentItem sono RELEASED e coprono i campi chiave; ZCL_NOVA_SD_ORDER_READER (livello A, nessun finding) già legge I_SalesDocumentItem con lo stesso schema.

Conclusione: A raggiungibile; la difficoltà è l'interfaccia (SELECT * e tipi di tabella), non l'accesso. Senza chiamanti statici il cambio di tipo non rompe nulla di visibile, ma i chiamanti dinamici non sono verificati. Estimate: impegno e rischio bassi.

**Giudizio di A-02 (12/12/2026)**: confermata. I_SalesDocument e I_SalesDocumentItem hanno i campi esplicitati nella mappa; i campi richiesti al posto di SELECT * si fissano con il censimento dei chiamanti (vuoto già noto nei Dubbi, non un campo mancante). Piano confermato; impegno invariato (1.75–3.5 giorni persona).

- Stima (CR_ESTIMATE): l'impegno è 1.75–3.5 giorni persona con confidenza media; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: viste e API rilasciate

Viste rilasciate con campi espliciti e tipi propri, sul modello di ZCL_NOVA_SD_ORDER_READER.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocument e I_SalesDocumentItem C1=RELEASED; ZCL_NOVA_SD_ORDER_READER è già A con lo stesso schema (ATC senza finding) |
| Impegno | 4 | due SELECT con quick fix ATC, più la ridefinizione dei tipi di ritorno (estimate: impegno basso) |
| Rischio | 3 | i chiamanti (non visibili) dipendono da VBAK/VBAP interi: chiamanti dinamici non verificati |
| Impatto sul business | 4 | nessun chiamante statico |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisione comune, aperta): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 5 | viste con contratto rilasciato |
| Costo | 4 | ipotesi: impegno basso |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma l'accesso ai dati d'ordine di ZCL_NOVA_SD_ORDER_DAO resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_ORDER_DAO |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra l'accesso ai dati di testata e posizioni d'ordine: il ricercatore non ha confermato nessuna app per il DAO d'ordine ZCL_NOVA_SD_ORDER_DAO (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_ORDER_DAO va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_ORDER_DAO: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_ORDER_DAO è una sola logica sui dati locali (VBAK e VBAP).
- **Wrapper**: Non serve: per VBAK e VBAP esiste un successore rilasciato (I_SalesDocument e I_SalesDocumentItem), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B**: Non raggiungibile con la lettura diretta di VBAK e VBAP: l'ATC la classifica C (priorità 2) e non esiste un'API classica che la sostituisca; B non è un ripiego per questa unità, e A è raggiungibile con I_SalesDocument e I_SalesDocumentItem.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_ORDER_DAO: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo la scelta del package ABAP Cloud di destinazione e della language version.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Campi di VBAK e VBAP effettivamente usati dai chiamanti (la classe restituisce SELECT *) — per verificare: Censire i chiamanti dinamici (SCMON/SUSG, non attivi) e fissare con loro i campi dei nuovi tipi prima della riscrittura.
- Consolidamento delle posizioni con ZCL_NOVA_SD_ORDER_READER (stessa vista, 3 campi) — per verificare: Valutare dopo il censimento dei chiamanti: READER espone solo SalesDocument, SalesDocumentItem e Material.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository (dataset senza release dichiarata); stato della nota 3627152: non letto. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 1.75–3.5 giorni persona (somma dei passi del piano), confidenza media.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Dopo D-ABAP-CLOUD-TARGET; il passo 1 (censimento dei chiamanti) prima dei passi 2-4; passo 5 è il trasporto.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: Le SELECT * su VBAK e VBAP diventano SELECT con campi espliciti su I_SalesDocument e I_SalesDocumentItem; i tipi di ritorno VBAK e VBAP diventano tipi propri con i campi fissati dal censimento dei chiamanti (la lista di partenza sono i campi già mappati); la classe si trasferisce nel package cloud. È l'unica unità del gruppo che cambia la propria interfaccia pubblica.

Passi:
- Passo 1 (organizzativo): Censire i chiamanti della classe e i campi di VBAK e VBAP che leggono — 0.5–1 giorni persona. lettura dei dati d'uso e del codice dei chiamanti; il tempo dipende dal numero di chiamanti dinamici trovati
- Passo 2: Tipi propri per testata e posizioni al posto di VBAK e VBAP — 0.5–1 giorni persona. due tipi di 6 e 7 campi e le firme di due metodi, più i campi aggiunti dal censimento e l'adeguamento dei chiamanti trovati
- Passo 3: get_header: SELECT SINGLE con campi espliciti su I_SalesDocument — 0.25–0.5 giorni persona. una SELECT di 5 righe con 6 campi, la classe di test con il doppio e un confronto su un ordine reale
- Passo 4: get_items: SELECT con campi espliciti su I_SalesDocumentItem — 0.25–0.5 giorni persona. una SELECT di 6 righe con 7 campi, mappa di 7 campi, test con doppio e un confronto su un ordine reale
- Passo 5 (organizzativo): Spostare CLAS ZCL_NOVA_SD_ORDER_DAO nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Campi di VBAK e VBAP usati dai chiamanti: non noti (SELECT *); la lista del piano è quella già mappata dall'analisi
- Consolidamento con ZCL_NOVA_SD_ORDER_READER (stessa vista, tre campi): da decidere dopo il censimento
- DCL delle viste non letto
- Tipi e lunghezze delle colonne dai nomi nei sorgenti delle viste, non dal dizionario del sistema
