# Dossier — unità ZNOVA_SD_EXIT — Controllo del blocco ordini cliente al salvataggio dell'ordine

- **Unità**: ZNOVA_SD_EXIT
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): FUGR ZNOVA_SD_EXIT (C, —)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → ritiro (nessun livello obiettivo; livello A solo se il decommissioning trovasse un uso)
- **Strada dopo la revisione**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio)
- **Impegno e rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: ritiro; Ritiro: candidato al decommissioning. Fatti letti sul sistema: lo user exit USEREXIT_SAVE_DOCUMENT_PREPARE di MV45AFZZ è vuoto e l'include non contiene né Z_NOVA_ né ZNOVA; il where-used di Z_NOVA_SD_CHECK_ORDER non ha riferimenti; l'unico richiamo è dinamico, dal driver di test ZCL_NOVA_USAGE_DRIVER, che non è uso di business. Il commento «Called from the user exit» del sorgente non è confermato. Se il decommissioning trovasse un uso: livello A con controllo al salvataggio dell'ordine su un punto di estensione rilasciato (l'interfaccia della BAdI di vendita BADI_SD_SALES non è rilasciata, C1; una BAdI rilasciata non è verificata) e lettura di I_Customer.OrderIsBlockedForCustomer. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Funzione Z_NOVA_SD_CHECK_ORDER: quando si salva un ordine per un cliente con blocco ordini (KNA1-AUFSD) scrive un avviso nel registro delle esecuzioni (ZCL_NOVA_LOGGER) e, in modalità strict, solleva l'eccezione CUSTOMER_BLOCKED che impedisce il salvataggio.

Chi la usa: nessun uso verificato. Rettifica dopo la revisione di A-02: l'include MV45AFZZ è stato letto sul sistema e USEREXIT_SAVE_DOCUMENT_PREPARE è vuoto, senza alcun riferimento alla funzione; il commento «chiamata dallo user exit» non è confermato. L'unico richiamo è dinamico, dal driver di test ZCL_NOVA_USAGE_DRIVER. Impatti: se la funzione fosse davvero usata, in modalità strict bloccherebbe il salvataggio dell'ordine; oggi non risulta agganciata.

## Codice e where-used

- **Struttura**: FUGR ZNOVA_SD_EXIT: una funzione, Z_NOVA_SD_CHECK_ORDER (include LZNOVA_SD_EXITU01, 35 righe di funzione) più include di sistema TOP e UXX.
- **Struttura**: Interfaccia: IS_VBAK TYPE VBAK, IV_STRICT (ABAP_BOOL, default falso), tabella IT_VBAP STRUCTURE VBAP (opzionale), eccezione CUSTOMER_BLOCKED. I tipi VBAK e VBAP nell'interfaccia sono tipi di tabelle non rilasciate: l'ATC non li segnala, ma in un package ABAP Cloud sarebbero da sostituire (ipotesi, non verificata).
- **Tabelle SAP**: Letta: KNA1 (SELECT SINGLE aufsd WHERE kunnr = is_vbak-kunnr). Nessuna scrittura su tabelle SAP; scrive il registro Nova tramite ZCL_NOVA_LOGGER (tabella ZNOVA_RUNLOG, package ZNOVA).
- **Chiamate**: ZCL_NOVA_LOGGER (NEW), metodi log e save tramite ZIF_NOVA_LOGGER; costante zif_nova_logger=>c_status-warning.
- **Dipendenze**: ZCL_NOVA_LOGGER e ZIF_NOVA_LOGGER (package ZNOVA; la classe del registro è livello A nell'ATC).
- **Chiamanti (where-used)**: nessun riferimento statico (zero). Rettifica dopo la revisione di A-02: il commento dichiara come chiamante USEREXIT_SAVE_DOCUMENT_PREPARE in MV45AFZZ, ma l'include è stato letto sul sistema (13256 caratteri) e il form è vuoto; l'unico richiamo è dinamico, dal driver di test ZCL_NOVA_USAGE_DRIVER.
- **Righe lette**: 36 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL KNA1 | SELECT SINGLE aufsd | NOT_RELEASED | I_Customer | API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_CUSTOMER), 12/12/2026. OrderIsBlockedForCustomer verificato nel DDLS (kna1.aufsd) |
| TABL VBAK | tipo di IS_VBAK nell'interfaccia (nessuna SELECT) | NOT_RELEASED | I_SalesDocument | API_STATE sistema S4H, 12/12/2026. tipo non segnalato dall'ATC; sostituzione con campi tipizzati da verificare |
| TABL VBAP | tipo di IT_VBAP nell'interfaccia (nessuna SELECT) | NOT_RELEASED | I_SalesDocumentItem | API_STATE sistema S4H, 12/12/2026. solo lines( it_vbap[] ) è usato |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa tenuta solo per l'eventuale adeguamento (se il decommissioning trovasse un uso): dalla tabella clienti al successore rilasciato, letta sul sistema.

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | verificato (scheda) | DDLS I_Customer letto sul sistema il 12/12/2026 (mappa della scheda) |
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | verificato (scheda) | DDLS I_Customer letto sul sistema il 12/12/2026 (mappa della scheda) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL KNA1 · stato: NOT_RELEASED · successore: I_Customer · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_CUSTOMER), 12/12/2026. OrderIsBlockedForCustomer verificato nel DDLS (kna1.aufsd) Perché conta: Stato di rilascio di un oggetto usato da ZNOVA_SD_EXIT: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL VBAK · stato: NOT_RELEASED · successore: I_SalesDocument · letto il 12/12/2026. Estratto: API_STATE sistema S4H, 12/12/2026. tipo non segnalato dall'ATC; sostituzione con campi tipizzati da verificare Perché conta: Stato di rilascio di un oggetto usato da ZNOVA_SD_EXIT: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL VBAP · stato: NOT_RELEASED · successore: I_SalesDocumentItem · letto il 12/12/2026. Estratto: API_STATE sistema S4H, 12/12/2026. solo lines( it_vbap[] ) è usato Perché conta: Stato di rilascio di un oggetto usato da ZNOVA_SD_EXIT: decide il livello di partenza e la sostituzione.
- **CR** — Cloudification Repository on_premise, BAdI SD (BADI_SD_SALES, BADI_SD_SALES_DOC), sesta tornata del ricercatore · stato: non trovati · letto il 12/12/2026. Estratto: BADI_SD_SALES e BADI_SD_SALES_DOC non sono nel dataset; nessun BAdI SD pertinente ai controlli al salvataggio; I_SalesDocument e I_SalesDocumentItem sono rilasciate A (SD-SLS). Nessun oggetto di Key User extensibility trovato (non è prova di assenza). Perché conta: Senza un punto di estensione rilasciato il livello A del controllo al salvataggio non è dimostrabile.
- **CR** — Cloudification Repository, KNA1 → I_CUSTOMER; nota 2265093 (Business Partner) · stato: KNA1 NOT_RELEASED; I_CUSTOMER RELEASED · successore: I_Customer · letto il 12/12/2026. Estratto: Il modello cliente/fornitore passa all'approccio Business Partner; testo della nota 2265093 non letto. Perché conta: Giustifica la lettura da I_Customer per il blocco ordini.

- **SOURCE** — Include MV45AFZZ letto sul sistema S4H il 12/12/2026 e where-used di Z_NOVA_SD_CHECK_ORDER. Estratto: USEREXIT_SAVE_DOCUMENT_PREPARE è un FORM senza istruzioni; né Z_NOVA_ né ZNOVA compaiono nell'include; zero riferimenti alla funzione. Perché conta: smentisce il commento «Called from the user exit» e porta l'unità al ritiro.
- **CR** — API Release State del sistema S4H, interfaccia della BAdI di vendita (IF_EX_BADI_SD_SALES) · stato: C1 NOT_RELEASED · letto il 12/12/2026. Estratto: lo stato delle definizioni BAdI (BADI_SD_SALES e simili) non è leggibile (errore 400 di API_STATE). Perché conta: un punto di estensione rilasciato per il controllo al salvataggio resta non verificato (rilevante solo se l'uso fosse confermato).

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: quattro (SLIN: stringhe senza text element, priorità 3; «Slow parameter passing», priorità 2, parametro lungo passato per VALUE; prerequisiti SLIN), non conteggiati. Le righe dell'ATC sono relative all'include LZNOVA_SD_EXITU01.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | SELECT SINGLE aufsd FROM kna1 INTO lv_aufsd | I_Customer.OrderIsBlockedForCustomer |

## Ragionamento

Fatti: la funzione legge KNA1 (ATC C, quick fix sì), usa tipi VBAK/VBAP nell'interfaccia e scrive il registro Nova; è chiamata da un user exit in MV45AFZZ, include SAP che questa analisi non ha letto. Livello di partenza C.

Dalle fonti: la lettura ha un successore rilasciato verificato (I_Customer.OrderIsBlockedForCustomer). Il controllo al salvataggio, invece, non ha un punto di estensione rilasciato verificato: i BAdI SD cercati non sono nel dataset e le viste I_SalesDocument/I_SalesDocumentItem sono solo di lettura.

Conclusione: la DECISION_MATRIX non ha una riga con evidenze complete → ricerca, destinazione provvisoria A da confermare; B (BAdI classico) resta alternativa non verificata. È un caso singolo: il programma non sa portarla avanti senza la lettura dell'aggancio e del punto di estensione rilasciato.

**Giudizio di A-02 (12/12/2026)**: ritiro, candidata al decommissioning (nessun punteggio). Rettifica dopo la revisione di A-02: USEREXIT_SAVE_DOCUMENT_PREPARE di MV45AFZZ è vuoto e l'include non contiene né Z_NOVA_ né ZNOVA; il where-used di Z_NOVA_SD_CHECK_ORDER ha zero riferimenti; l'unico richiamo è dinamico, dal driver di test ZCL_NOVA_USAGE_DRIVER, che non è uso di business. Il commento «Called from the user exit» non è confermato, quindi la strada non è più «ricerca» ma ritiro. L'impegno di refactoring passa da 3.25–6.5 a 0; la verifica d'uso e il ritiro appartengono al programma di decommissioning. Se la verifica trovasse un uso: livello A con lettura da I_Customer.OrderIsBlockedForCustomer e controllo al salvataggio su un punto di estensione rilasciato (la BAdI di vendita non è rilasciata a livello di interfaccia, C1; una BAdI rilasciata non è verificata).

- Stima (CR_ESTIMATE): dopo la revisione di A-02 l'impegno di refactoring è 0 (prima 3.25–6.5 giorni persona): candidato al decommissioning; vedi la sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: punto di estensione rilasciato (provvisorio)

Solo se il decommissioning trovasse un uso: controllo al salvataggio dell'ordine su un punto di estensione rilasciato (l'interfaccia della BAdI di vendita BADI_SD_SALES non è rilasciata, C1; una BAdI rilasciata non è verificata) e lettura da I_Customer.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | ipotesi: se esiste un punto di estensione rilasciato il codice sarebbe tutto su oggetti rilasciati (I_Customer RELEASED, DDLS letto); il punto di estensione non è verificato |
| Impegno | 2 | ipotesi: servono ricerca del punto di estensione, riscrittura del controllo e del log, test sul salvataggio d'ordine |
| Rischio | 2 | ipotesi: il controllo può bloccare il salvataggio (modalità strict); errore = ordini bloccati o non controllati |
| Impatto sul business | 2 | ipotesi: ricade sugli utenti che salvano ordini; frequenza non letta |
| Dipendenze e prerequisiti | 1 | dipende dalla ricerca del punto di estensione (non verificato) e da D-ABAP-CLOUD-TARGET |
| Sostenibilità negli upgrade | 4 | ipotesi: punto di estensione rilasciato stabile negli upgrade |
| Costo | 2 | ipotesi: costo di ricerca e di test dell'aggancio |

### Sullo stack, livello B: BAdI classico sul salvataggio ordine

Ripiego on-premise solo se l'uso fosse confermato: aggancio con una BAdI classica al posto dello user exit in MV45AFZZ, che è vuoto; nessuna BAdI rilasciata verificata.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | livello B ammesso on-premise (guida DSAG, nota 3578329 non letta); BAdI non verificato |
| Impegno | 2 | ipotesi: stesso lavoro di ricerca e riscrittura dell'opzione A |
| Rischio | 2 | ipotesi: dipende dalla disponibilità del BAdI |
| Impatto sul business | 2 | ipotesi: stessa funzione, aggancio diverso |
| Dipendenze e prerequisiti | 1 | BAdI non trovato nel dataset (sesta tornata) |
| Sostenibilità negli upgrade | 3 | ipotesi: i BAdI classici restano stabili ma sono API classiche |
| Costo | 2 | ipotesi: stesso costo di ricerca e di test dell'opzione A |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma il controllo al salvataggio dell'ordine (che deve restare dentro la transazione S/4) resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZNOVA_SD_EXIT |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro (strada raccomandata dopo la revisione)

Candidata alla verifica nel programma di decommissioning: lo user exit che avrebbe chiamato la funzione è vuoto e Z_NOVA_SD_CHECK_ORDER non ha riferimenti statici (l'unico richiamo è dinamico, dal driver di test ZCL_NOVA_USAGE_DRIVER). Non è una prova: i dati d'uso non sono stati letti. Nessun punteggio: il ritiro lo verifica il programma di decommissioning (uso, quarantena, ripristino).

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra il controllo del blocco ordini al salvataggio: il ricercatore non ha confermato nessuna app per il blocco ordini del cliente (KNA1-AUFSD) in ZNOVA_SD_EXIT (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZNOVA_SD_EXIT va al decommissioning.
- **Key User extensibility**: Per ZNOVA_SD_EXIT: non verificato: una logica personalizzata Key User sul salvataggio dell'ordine non è stata letta; il ricercatore non ha trovato oggetti di Key User extensibility (non è prova di assenza).
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZNOVA_SD_EXIT è una sola logica sui dati locali (KNA1).
- **Wrapper**: Possibile solo con un'API classica documentata e isolata (consumer A + wrapper B) o con un'eccezione tempificata (consumer A + wrapper C, wrapper con eccezione tempificata); per questo aggancio (MV45AFZZ) non verificata.
- **Livello B**: Per ZNOVA_SD_EXIT: ripiego ammesso on-premise e descritto come opzione B sopra (BAdI classico, non verificato).
- **Ritiro**: (rettifica dopo la revisione di A-02: ora è la strada raccomandata, vedi Opzioni.) Prima della revisione: nessun segnale di non uso letto per ZNOVA_SD_EXIT; oggi il segnale c'è: lo user exit MV45AFZZ che avrebbe chiamato la funzione è vuoto e la funzione non ha riferimenti statici. Resta una candidata alla verifica nel decommissioning, non una prova; nessun punteggio.

## Decisione comune

D-OBSOLETE-DECOM — Trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum: la funzione passa al programma di decommissioning come candidata. Non c'è più un caso singolo di refactoring (il punto di aggancio non esiste: lo user exit è vuoto).

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Uso reale di Z_NOVA_SD_CHECK_ORDER: dati d'uso non letti; chiamate dinamiche (job, RFC, BAdI) non visibili al where-used — per verificare: Snapshot SCMON/SUSG da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Punto di estensione rilasciato per il controllo al salvataggio dell'ordine (BAdI rilasciata o validazione del business object), solo se l'uso fosse confermato — per verificare: Lo stato di rilascio delle BAdI di vendita non è leggibile con gli strumenti usati; cercare in ADT e nell'API Business Hub.
- Key User extensibility (logica personalizzata) sul salvataggio — per verificare: Verificare sul sistema; il ricercatore non ha trovato oggetti, ma non è prova di assenza.
- Il commento del sorgente («Called from the user exit») non è confermato dalla lettura di MV45AFZZ: eventuali chiamate da BAdI, job o RFC non sono visibili — per verificare: dati d'uso e log dal programma di decommissioning.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno di refactoring: 0 giorni persona (nessuna stima: candidato al decommissioning), confidenza media. La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.
- Perché non c'è più un piano: lo user exit USEREXIT_SAVE_DOCUMENT_PREPARE di MV45AFZZ è vuoto e la funzione non ha riferimenti statici; l'impegno precedente era 3.25–6.5 giorni persona (passi 1-3 sotto), prima della lettura di MV45AFZZ.

Piano di adeguamento conservato come opzione, valido solo se il decommissioning trovasse un uso (stima precedente, non più nel totale; i passi 2 e 3 erano una stima per analogia da ricalcolare):

- Passo 1: Z_NOVA_SD_CHECK_ORDER: SELECT SINGLE su I_Customer al posto di KNA1 — 0.25–0.5 giorni persona. una SELECT e una dichiarazione in cinque righe, mappa di 2 campi e tre chiamate di prova con SE37
- Passo 2 (organizzativo): Leggere MV45AFZZ e cercare un punto di estensione rilasciato per il controllo al salvataggio dell'ordine — 1–2 giorni persona. lettura di un include SAP e ricerca in ADT e nell'API Business Hub, senza codice da scrivere; l'esito decide il passo 3
- Passo 3 (organizzativo): Spostare il controllo sul punto di estensione scelto e sostituire i tipi VBAK e VBAP dell'interfaccia — 2–4 giorni persona. ipotesi senza evidenza: per analogia con un controllo di 36 righe spostato su un punto di aggancio rilasciato, con test e confronto; da ricalcolare dopo il passo 2

Punti aperti dell'opzione:
- Include MV45AFZZ non letto (codice SAP fuori perimetro)
- Esistenza di un punto di estensione rilasciato (BAdI, validazione di I_SalesOrderTP, key user): non verificata
- I passi 2 e 3 sono una stima per analogia, non un piano dal codice: ricalcolare dopo il passo 2
- Frequenza d'uso: SCMON/SUSG non attivi

