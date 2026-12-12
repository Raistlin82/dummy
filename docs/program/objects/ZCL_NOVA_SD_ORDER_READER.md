# Dossier — unità ZCL_NOVA_SD_ORDER_READER — Posizioni d'ordine lette da vista rilasciata

- **Unità**: ZCL_NOVA_SD_ORDER_READER
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_ORDER_READER (A, NO_CHANGE)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: A → A (nessun intervento)
- **Strada dopo la revisione**: mantenimento a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): nessuno / basso
- **Revisione A-02**: confermata; Legge solo I_SalesDocumentItem, 0 finding ATC. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Restituisce le posizioni di un ordine di vendita (documento, posizione, materiale) leggendole dalla vista rilasciata I_SalesDocumentItem. Nel package è il modello di lettura corretto, a cui l'estimate rimanda per ZCL_NOVA_SD_ORDER_DAO.

Chi la usa: nessun chiamante statico (where-used); consumer non verificati. Quando: non letto. Impatti: nessun intervento previsto.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_ORDER_READER (28 righe lette): tipo ty_item (salesdocument, salesdocumentitem, material) e il metodo get_items.
- **Tabelle SAP**: Letta: I_SalesDocumentItem (salesdocument, salesdocumentitem, material ORDER BY salesdocumentitem). Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 28 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| DDLS I_SALESDOCUMENTITEM | SELECT di tre campi per documento | RELEASED (C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED) | — | API_STATE sistema S4H, 12/12/2026; DDLS letto (contratto PUBLIC_LOCAL_API). nessun finding ATC Clean Core |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, DDLS I_SALESDOCUMENTITEM · stato: RELEASED (C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED) · letto il 12/12/2026. Estratto: API_STATE sistema S4H, 12/12/2026; DDLS letto (contratto PUBLIC_LOCAL_API). nessun finding ATC Clean Core Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_READER: decide il livello di partenza e la sostituzione.
- **API_HUB** — I_SalesDocumentItem (vista CDS rilasciata, SD-SLS), API Release State del sistema S4H · stato: RELEASED (C1) · letto il 12/12/2026. Estratto: La vista è rilasciata con contratto pubblico (DDLS letto: PUBLIC_LOCAL_API). Perché conta: Motiva il livello A senza finding e l'uso della classe come modello per ZCL_NOVA_SD_ORDER_DAO.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Nessun finding Clean Core. Altro check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3), non conteggiato.

Nessun finding Clean Core: livello A.

## Ragionamento

Fatti: la classe legge solo I_SalesDocumentItem; l'ATC non dà nessun finding Clean Core.

Dalle fonti: I_SalesDocumentItem è RELEASED (C0 e C1). La regola del livello (nessun finding = A) vale perché la variante Z_CLEAN_CORE è una copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core (descrizione della variante ATC).

Conclusione: livello A già raggiunto, strada mantenimento a livello A, nessun intervento. Resta da dimostrare l'A in un package con language version ABAP for Cloud Development solo se la decisione D-ABAP-CLOUD-TARGET lo richiederà (invariante 6: l'ATC senza finding non basta come prova senza il package di destinazione).

**Giudizio di A-02 (12/12/2026)**: confermata. La classe legge solo I_SalesDocumentItem e non ha finding Clean Core: livello A già raggiunto, nessun intervento di codice e nessuna mappa campo per campo da fare. Piano confermato; impegno invariato (0.5–1 giorni persona, solo la prova nel package di destinazione).

- Stima (CR_ESTIMATE): l'impegno è 0.5–1 giorni persona con confidenza alta; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Mantenere il livello A

Nessun intervento: classe già A.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | ATC senza finding Clean Core; I_SalesDocumentItem RELEASED (API_STATE) |
| Impegno | 5 | nessun lavoro |
| Rischio | 5 | nessuna modifica = nessun rischio |
| Impatto sul business | 5 | nessun impatto |
| Dipendenze e prerequisiti | 4 | nessun prerequisito; la prova dell'A in un package cloud dipende da D-ABAP-CLOUD-TARGET |
| Sostenibilità negli upgrade | 5 | vista con contratto pubblico |
| Costo | 5 | costo nullo |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma la lettura delle posizioni di ZCL_NOVA_SD_ORDER_READER resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_ORDER_READER |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra la lettura delle posizioni d'ordine: il ricercatore non ha confermato nessuna app per ZCL_NOVA_SD_ORDER_READER (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_ORDER_READER va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_ORDER_READER: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_ORDER_READER è una sola logica sui dati locali (I_SalesDocumentItem).
- **Wrapper**: Non serve: ZCL_NOVA_SD_ORDER_READER usa già una vista rilasciata (I_SalesDocumentItem).
- **Livello B**: Non serve: ZCL_NOVA_SD_ORDER_READER è già al livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_ORDER_READER: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

Nessuna decisione comune: unità già al livello A (NO_CHANGE).

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Prova dell'A in un package con language version ABAP for Cloud Development — per verificare: Dopo D-ABAP-CLOUD-TARGET, controllare l'ATC sul package di destinazione se la classe vi sarà trasferita.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Stato della nota 3627152 sul sistema e release esatta del dataset: non letti. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 0.5–1 giorni persona (somma dei passi del piano), confidenza alta.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Nessun intervento sul codice. Solo se la classe sarà trasferita nel package cloud: dopo D-ABAP-CLOUD-TARGET, con ZCL_NOVA_SD_ORDER_DAO, di cui è il modello.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: La classe legge già solo I_SalesDocumentItem e non ha rilievi: nessun cambio di codice. Resta la prova del livello A nel package cloud con l'ATC e un test unitario del metodo get_items, utile come modello per ZCL_NOVA_SD_ORDER_DAO.

Passi:
- Passo 1: Prova del livello A: test unitario di get_items con doppio di I_SalesDocumentItem — 0.25–0.5 giorni persona. nessuna riga di produzione cambia; una classe di test di una trentina di righe con un caso, scritta una sola volta e riusata come modello
- Passo 2 (organizzativo): Spostare CLAS ZCL_NOVA_SD_ORDER_READER nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Se la classe non sarà trasferita nel package cloud, il piano si riduce a nessun intervento: l'impegno di questa unità è facoltativo
