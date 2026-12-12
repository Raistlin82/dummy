# Dossier — unità ZNOVA_SD_RFC — Prezzo d'ordine esposto con funzione per l'e-shop

- **Unità**: ZNOVA_SD_RFC
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): FUGR ZNOVA_SD_RFC (C, TO_ADAPT); TABL ZNOVA_S_COND (A, NO_CHANGE)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile**: C → A (to_confirm)
- **Strada**: ON_STACK_LEVEL_A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): alto / alto
- **Revisione A-02**: da fare in CC_POTENTIAL_REVIEW
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Funzione Z_NOVA_SD_GET_ORDER_PRICE: dato un numero d'ordine restituisce valore netto, valuta e l'elenco delle condizioni di prezzo (tipo e importo per posizione). Il commento del sorgente la dichiara remote-enabled e «called by the e-shop middleware»; l'attributo RFC non è stato verificato sul sistema.

Chi la usa: il middleware dell'e-shop secondo il commento (consumer esterno non verificato: SM59, SMGW e log RFC non letti). Quando: a ogni richiesta di prezzo del negozio online (frequenza non letta). Impatti: un cambio di firma o di tecnologia tocca un sistema terzo; per questo la sostituzione richiede l'accordo con il consumer (D-RFC-INTERFACES). Differenza da notare: l'RFC restituisce tutte le condizioni del documento, mentre ZCL_NOVA_SD_PRICING filtra KINAK = spazio.

## Codice e where-used

- **Struttura**: FUGR ZNOVA_SD_RFC: gruppo con la sola funzione Z_NOVA_SD_GET_ORDER_PRICE (include LZNOVA_SD_RFCU01, 31 righe di funzione) e gli include di sistema TOP e UXX.
- **Struttura**: Interfaccia: IV_VBELN (VBELN_VA); EV_NETWR (NETWR_AK), EV_WAERK (WAERK); tabella ET_CONDITIONS con struttura ZNOVA_S_COND (opzionale).
- **Struttura**: TABL ZNOVA_S_COND (struttura, 11 righe): KPOSN, KSCHL (elemento KSCHA), KWERT (con riferimento valuta WAERK), WAERK; categoria di estensione NOT_EXTENSIBLE.
- **Tabelle SAP**: Letta: VBAK (SELECT SINGLE netwr, waerk, knumv) e KONV (SELECT … ENDSELECT su KNUMV: kposn, kschl, kwert, senza filtro KINAK e senza ORDER BY). Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP.
- **Dipendenze**: ZNOVA_S_COND (stesso package). Nessun'altra dipendenza.
- **Chiamanti (where-used)**: Nessun chiamante statico (whereused.md); il consumer dichiarato (middleware e-shop) è fuori dal sistema e non visibile al where-used. ZNOVA_S_COND è usata solo da questa funzione.
- **Righe lette**: 42 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL VBAK | SELECT SINGLE (valore netto, valuta, KNUMV) | NOT_RELEASED | I_SalesDocument | API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT), 12/12/2026. TotalNetAmount, TransactionCurrency verificati nel DDLS |
| TABL KONV | SELECT … ENDSELECT su KNUMV (kposn, kschl, kwert) | NOT_RELEASED | I_SalesDocItemPricingElement / I_SalesDocumentPricingElement | API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD); dataset: C notToBeReleased, 12/12/2026. il successore indicato da API_STATE è un condition record, non il pricing del documento |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge objectClassifications_SAP.json: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL VBAK · stato: NOT_RELEASED · successore: I_SalesDocument · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT), 12/12/2026. TotalNetAmount, TransactionCurrency verificati nel DDLS Perché conta: Stato di rilascio di un oggetto usato da ZNOVA_SD_RFC: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL KONV · stato: NOT_RELEASED · successore: I_SalesDocItemPricingElement / I_SalesDocumentPricingElement · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD); dataset: C notToBeReleased, 12/12/2026. il successore indicato da API_STATE è un condition record, non il pricing del documento Perché conta: Stato di rilascio di un oggetto usato da ZNOVA_SD_RFC: decide il livello di partenza e la sostituzione.
- **NOTE** — Nota SAP 3690029 (asse integrazione, citata dalla skill del passo) · letto il 12/12/2026. Estratto: Testo non letto né verificato dal ricercatore. Perché conta: L'interfaccia RFC verso un sistema terzo è un asse separato dal livello di estensibilità: non è stata classificata.
- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), nota 2188735, community.sap.com …/ba-p/13204475 · stato: KONV C notToBeReleased (dataset) · successore: viste PricingElement rilasciate · letto il 12/12/2026. Estratto: KONV sostituita nel modello dati semplificato; ID 2025 non verificato (PDF SIMPL_OP2025 non letto). Perché conta: Spiega la lettura di KONV classificata C.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: due (SLIN, priorità 3: «SELECT … for (former) cluster table KONV without ORDER BY» con quick fix, e prerequisiti SLIN). Le righe dell'ATC sono relative all'include LZNOVA_SD_RFCU01.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | FROM vbak | I_SalesDocument (quick fix ATC applicabile) |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 26 | FROM konv | viste PricingElement rilasciate |

## Ragionamento

Fatti: la funzione RFC legge VBAK e KONV (ATC C, priorità 2, quick fix solo sulla prima); la struttura ZNOVA_S_COND è A. Livello di partenza dell'unità C.

Dalle fonti: I_SalesDocument e le viste PricingElement sono rilasciate e coprono tutti i campi letti (fieldmaps.md, DDLS). Il livello del codice interno è quindi A con sole letture rilasciate. Resta aperto il confine: la funzione è esposta via RFC a un middleware terzo e il ricercatore non ha trovato un servizio rilasciato equivalente (API_SALES_ORDER_SRV non nel dataset).

Conclusione: A raggiungibile, ma «to_confirm» e con impegno e rischio alti per l'impatto sull'e-shop e per la dipendenza da D-RFC-INTERFACES. Se l'accordo con il consumer non arriva, la funzione resta con letture rilasciate e l'interfaccia RFC classificata sull'asse integrazione.

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: letture rilasciate e firma RFC invariata

Solo i due SELECT diventano letture di viste; il consumer non cambia.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | viste C1=RELEASED per i campi letti; la presenza di una funzione RFC in un package ABAP Cloud non è stata verificata (ipotesi) |
| Impegno | 4 | due SELECT da sostituire in 31 righe di funzione; un quick fix ATC disponibile |
| Rischio | 4 | firma e risultato invariati: il consumer non vede differenze (ipotesi da provare con un test sull'ordine reale) |
| Impatto sul business | 4 | nessuna modifica lato e-shop |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisions.json, OPEN): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 4 | viste con contratto pubblico (DDLS) |
| Costo | 4 | ipotesi: impegno contenuto |

### Sullo stack, livello A: servizio rilasciato al posto della RFC, con accordo del consumer

Letture da viste rilasciate nella funzione, poi servizio rilasciato concordato.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | viste rilasciate (C1) per tutte le letture; resta da classificare l'interfaccia RFC (nota 3690029 non letta) |
| Impegno | 2 | estimate: impegno alto; due passi (viste, poi servizio) e un accordo con il consumer |
| Rischio | 2 | estimate: rischio alto: consumer esterno non verificato (SM59/SMGW non letti) |
| Impatto sul business | 2 | impatto sull'e-shop se la firma cambia; frequenza d'uso non letta |
| Dipendenze e prerequisiti | 2 | D-RFC-INTERFACES e D-ABAP-CLOUD-TARGET entrambe OPEN; consumer da elencare |
| Sostenibilità negli upgrade | 4 | viste con contratto pubblico (DDLS letti); la RFC resta un punto da governare |
| Costo | 2 | ipotesi: costo alto per coordinamento con il proprietario dell'e-shop |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma la funzione Z_NOVA_SD_GET_ORDER_PRICE (facciata CAP su CF appoggiata comunque a servizi S/4 rilasciati, API_SALES_ORDER_SRV non verificata) resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZNOVA_SD_RFC |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro (ANY_TO_REMOVED)

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard (STANDARD_FIRST)

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard (STANDARD_FIRST)**: Nessuna funzione standard SAP verificata che copra l'esposizione del prezzo d'ordine all'e-shop: il ricercatore non ha confermato nessuna app per Z_NOVA_SD_GET_ORDER_PRICE (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZNOVA_SD_RFC va al decommissioning.
- **Key User extensibility (KEY_USER_LEVEL_A)**: Non applicabile a ZNOVA_SD_RFC: non è un'estensione di campo, UI o form ma un'interfaccia di integrazione verso un sistema terzo.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZNOVA_SD_RFC è una sola logica sui dati locali (VBAK e KONV).
- **Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL)**: Non serve: per VBAK e KONV esiste un successore rilasciato (I_SalesDocument e le viste PricingElement), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B (B_KEEP_PRIVATE)**: Ripiego ammesso on-premise: la funzione RFC con letture rilasciate può restare dove si trova e classificarsi sull'asse integrazione (opzione KEEP_RFC di D-RFC-INTERFACES); non è la prima strada perché A è raggiungibile con le viste, ma è la strada che resta se manca l'accordo con il consumer.
- **Ritiro (ANY_TO_REMOVED)**: Nessun segnale di non uso letto per ZNOVA_SD_RFC: l'assenza di chiamanti statici è normale per questo perimetro (il driver del pilota esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (usage.md). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-RFC-INTERFACES (interfacce RFC verso terzi: elencare i consumer, poi accordo) e D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo l'accordo con i consumer.

## Dubbi

- Chi chiama davvero Z_NOVA_SD_GET_ORDER_PRICE (middleware e-shop) e con che frequenza — per verificare: Basis: SM59, SMGW e log RFC (non letti); fino ad allora nessun cambio di firma.
- Attributo remote-enabled della funzione e classificazione dell'interfaccia (nota 3690029) — per verificare: Leggere gli attributi della funzione in ADT e la nota; decidere in D-RFC-INTERFACES.
- Se una funzione RFC può stare in un package con language version ABAP for Cloud Development — per verificare: Verifica in ADT sul package di destinazione; altrimenti la funzione resta fuori dal package cloud e il servizio rilasciato la sostituisce.
- API_SALES_ORDER_SRV (o altro servizio rilasciato) per il prezzo d'ordine — per verificare: Non trovata nel dataset: cercare nell'API Business Hub (api.sap.com) e verificare sul sistema.
- Consumer reale della funzione e dell'interfaccia ZNOVA_S_COND: non verificato. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository (dataset senza release dichiarata). — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Nota 3690029 e note 3627152/3578329: testo non letto. — per verificare: Lettura della nota su me.sap.com (non accessibile al ricercatore).
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).
