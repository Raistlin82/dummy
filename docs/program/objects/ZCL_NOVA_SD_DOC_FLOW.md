# Dossier — unità ZCL_NOVA_SD_DOC_FLOW — Documenti successivi di un ordine (flusso documenti)

- **Unità**: ZCL_NOVA_SD_DOC_FLOW
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_DOC_FLOW (C, TO_ADAPT)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): basso / basso
- **Revisione A-02**: confermata; VBFA → I_SDDocumentProcessFlow (C1 RELEASED, output API_STATE ora archiviato) con mappa verificata. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Restituisce i documenti successivi di un ordine di vendita (numero, posizione e categoria del documento, dal flusso documenti VBFA) e dice se l'ordine ha almeno una fattura (categoria M). Il commento del metodo parla di consegne (J) e fatture (M), ma la SELECT non filtra la categoria: get_successors restituisce tutti i successori, solo has_invoice cerca la categoria M.

Chi la usa: nessun chiamante statico (where-used); consumer non verificati. Quando: non letto (SCMON/SUSG non attivi). Impatti: nessuno oltre ai chiamanti non visibili; il tipo pubblico ty_successor usa VBELN, POSNR e un campo di un carattere per la categoria.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_DOC_FLOW (45 righe lette): tipi ty_successor (VBELN, POSNN, doctype) e due metodi, get_successors e has_invoice.
- **Tabelle SAP**: Letta: VBFA (vbeln, posnn, vbtyp_n WHERE vbelv = iv_vbeln). Nessuna scrittura.
- **Chiamate**: has_invoice richiama get_successors e cerca doctype = 'M'.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 45 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL VBFA | SELECT (vbeln, posnn, vbtyp_n) WHERE vbelv = ordine | NOT_RELEASED | I_SDDocumentMultiLevelProcFlow (indicato da API_STATE); I_SDDocumentProcessFlow (C1=RELEASED, documenti direttamente collegati) | API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SDDOCUMENTMULTILEVELPROCFLOW; C3=NOT_RELEASED), 12/12/2026; DDLS letti. quick fix ATC disponibile |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella di oggi al successore rilasciato, riconfermata dall'architetto A-02 sui DDLS letti sul sistema (revisione del 12/12/2026).

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBFA-VBELV | I_SDDocumentProcessFlow.PrecedingDocument | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBFA-VBELN | …SubsequentDocument | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBFA-POSNN | …SubsequentDocumentItem | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBFA-VBTYP_N | …SubsequentDocumentCategory | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL VBFA · stato: NOT_RELEASED · successore: I_SDDocumentMultiLevelProcFlow (indicato da API_STATE); I_SDDocumentProcessFlow (C1=RELEASED, documenti direttamente collegati) · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SDDOCUMENTMULTILEVELPROCFLOW; C3=NOT_RELEASED), 12/12/2026; DDLS letti. quick fix ATC disponibile Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_DOC_FLOW: decide il livello di partenza e la sostituzione.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 28 | FROM vbfa | I_SDDocumentProcessFlow / I_SDDocumentMultiLevelProcFlow |

## Ragionamento

Fatti: unica lettura di VBFA, ATC C (priorità 2) con quick fix; nessuna scrittura. Livello di partenza C.

Dalle fonti: API_STATE indica I_SDDocumentMultiLevelProcFlow come successore e I_SDDocumentProcessFlow è RELEASED (C1); i DDLS letti espongono PrecedingDocument, SubsequentDocument, SubsequentDocumentItem, SubsequentDocumentCategory. I_SDDocumentMultiLevelProcFlow è definita direttamente su vbfa (DDLS letto).

Conclusione: A raggiungibile con una SELECT; resta da scegliere fra vista diretta e multilivello (differenza: livelli del flusso). Estimate: impegno e rischio bassi.

**Giudizio di A-02 (12/12/2026)**: confermata. VBFA passa a I_SDDocumentProcessFlow (rilasciata, C1) con mappa verificata; il risultato dell'API Release State di questa vista è ora archiviato tra le letture della revisione. Piano confermato; impegno invariato (1–2 giorni persona). Resta da scegliere fra vista diretta e multilivello, come già nei Dubbi.

- Stima (CR_ESTIMATE): l'impegno è 1–2 giorni persona con confidenza media; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: viste e API rilasciate

Una SELECT su I_SDDocumentProcessFlow con quick fix ATC.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SDDocumentProcessFlow C1=RELEASED; campi verificati nel DDLS (stato di rilascio letto sul sistema, mappe campi verificate sui DDLS) |
| Impegno | 5 | una sola lettura, quick fix ATC applicabile (hasQuickfix vero) |
| Rischio | 4 | estimate: rischio basso; differenza fra flusso diretto e multilivello da provare su un ordine reale (ipotesi) |
| Impatto sul business | 4 | nessun chiamante statico; chiamanti dinamici non visibili |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisione comune, aperta): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 5 | vista con contratto rilasciato (API_STATE C1) |
| Costo | 4 | ipotesi: impegno minimo |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma la lettura del flusso documenti di ZCL_NOVA_SD_DOC_FLOW resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_DOC_FLOW |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra la lettura dei documenti successivi di un ordine: il ricercatore non ha confermato nessuna app per il flusso documenti di ZCL_NOVA_SD_DOC_FLOW (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_DOC_FLOW va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_DOC_FLOW: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_DOC_FLOW è una sola logica sui dati locali (VBFA).
- **Wrapper**: Non serve: per VBFA esiste un successore rilasciato (I_SDDocumentProcessFlow), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B**: Non raggiungibile con la lettura diretta di VBFA: l'ATC la classifica C (priorità 2) e non esiste un'API classica che la sostituisca; B non è un ripiego per questa unità, e A è raggiungibile con I_SDDocumentProcessFlow.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_DOC_FLOW: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo la scelta del package ABAP Cloud di destinazione e della language version.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Scelta fra I_SDDocumentProcessFlow (documenti diretti) e I_SDDocumentMultiLevelProcFlow (tutti i livelli) per ottenere lo stesso risultato della SELECT su VBFA con VBELV = ordine — per verificare: Confrontare il risultato delle due viste con la SELECT attuale su un ordine reale prima della riscrittura.
- Tipo di SubsequentDocumentCategory rispetto a ty_successor-doctype (un carattere) — per verificare: Leggere il DDLS in ADT e adeguare il tipo.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository (dataset senza release dichiarata). — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Nessun Simplification Item letto per VBFA; stato della nota 3627152: non letto. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 1–2 giorni persona (somma dei passi del piano), confidenza media.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Dopo D-ABAP-CLOUD-TARGET; passi 1 e 2 nel package classico con i test, passo 3 trasporto.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: La SELECT su VBFA diventa una SELECT su I_SDDocumentProcessFlow con alias sui nomi di oggi (la vista multilivello resta l'alternativa se il confronto lo richiede); i tipi dell'interfaccia passano a elementi rilasciati; la classe si trasferisce nel package cloud.

Passi:
- Passo 1: get_successors: SELECT su I_SDDocumentProcessFlow al posto di VBFA — 0.5–1 giorni persona. una SELECT di 4 righe, mappa di 4 campi, un confronto tra due viste su ordini reali e test unitari con doppio della vista
- Passo 2: Tipi di ty_successor e dei parametri da elementi rilasciati — 0.25–0.5 giorni persona. tre tipi in 16 righe, nessuna logica; il tempo va nella verifica dello stato di rilascio degli elementi di dati
- Passo 3 (organizzativo): Spostare CLAS ZCL_NOVA_SD_DOC_FLOW nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Scelta tra I_SDDocumentProcessFlow e I_SDDocumentMultiLevelProcFlow: si decide con il confronto del passo 1
- Tipo di SubsequentDocumentCategory rispetto a ty_successor-doctype
- Nessun Simplification Item letto per VBFA
- Stato di rilascio degli elementi di dati VBELN, POSNR, VBELN_VA: non letto
