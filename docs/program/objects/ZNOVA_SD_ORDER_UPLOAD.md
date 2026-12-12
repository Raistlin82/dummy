# ZNOVA_SD_ORDER_UPLOAD — Creazione ordini cliente dal file CSV dell'e-shop

- **Unità**: ZNOVA_SD_ORDER_UPLOAD
- **Oggetti**: PROG ZNOVA_SD_ORDER_UPLOAD
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: B → A (da confermare)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A con il business object I_SalesOrderTP (revisione A-02: da confermare con la prova della simulazione e la decisione sul canale del file)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): alto / medio
- **Revisione A-02**: da confermare, 12/12/2026. BAPI_SALESORDER_CREATEFROMDAT2 si sostituisce con I_SalesOrderTP (BDEF rilasciata, C0 e C1 RELEASED): tutti i campi del file sono creabili (tipo ordine obbligatorio in creazione, organizzazione commerciale, canale, settore, committente, prodotto, quantità richiesta o quantità di schedulazione). Da verificare: Vuoto reale: la BAPI ha TESTRUN e il business object no (la simulazione diventa MODIFY senza COMMIT più ROLLBACK ENTITIES, da provare a runtime); SalesOrderItem è di sola lettura (numerazione tardiva: la posizione 000010 fissa di oggi diventa un identificativo %cid); canale del file (GUI_UPLOAD non esiste in ABAP Cloud). La verifica è il primo passo del piano.
- **Rettifica dopo la revisione di A-02**: la BDEF di I_SalesOrderTP è stata letta: tutti i campi del file sono creabili e la mappa è completa (prima: «nome non letto»); SalesOrderItem è di sola lettura (numerazione tardiva), non esiste un parametro di prova (TESTRUN) e il materiale è a 40 caratteri (D-MATNR-40); il passo di lettura della BDEF è fatto; l'impegno scende da 5,5-11 a 5-10 giorni persona.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite (SD-SLS), integrazione e-shop: legge un file CSV (cliente;materiale;quantità) dal PC dell'utente e crea un ordine cliente per riga con BAPI_SALESORDER_CREATEFROMDAT2 (tipo ordine p_auart default TA, canale 10, settore 00). Versione 2012; 2018 «test mode»: il flag p_test è attivo di default (simulazione).
- **Chi la usa**: Chi gestisce gli ordini dell'e-shop (non letto; dal commento «sales orders from the e-shop CSV file»). Numero di utenti non letto.
- **Quando**: Quando arriva il file dell'e-shop, lanciato a mano; frequenza non letta. Il file arriva da un PC locale (GUI_UPLOAD): come lo consegna l'e-shop non è verificato.
- **Impatti**: Scrive ordini cliente nel sistema: un errore genera ordini sbagliati o mancanti. Nel sorgente le risposte della BAPI (tabella RETURN) non sono controllate: gli errori di creazione non vengono mostrati (vedi Dubbi).

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_ORDER_UPLOAD, 92 righe: PARAMETERS p_file (rlgrap-filename), p_auart, p_vkorg, p_vtweg, p_spart, p_test (default X); tipo ty_line (kunnr C10, matnr C18, menge C13); START-OF-SELECTION; FORM create_order (r.58-93).

**Flusso**: se p_file è vuoto WRITE «No file given» e RETURN; CALL FUNCTION 'GUI_UPLOAD' (filename, filetype ASC, data_tab gt_raw, r.35-42); ogni riga è divisa con SPLIT AT ';' in kunnr, matnr, menge (r.48-52); per ogni riga PERFORM create_order.

**create_order**: riempie BAPISDHD1 (doc_type, sales_org, distr_chan, division), BAPISDITM (itm_number 000010, material), BAPISCHDL (itm_number 000010, req_qty = menge), BAPIPARNR (partn_role AG, partn_numb = kunnr); CALL FUNCTION 'BAPI_SALESORDER_CREATEFROMDAT2' con testrun = p_test (r.75-85); con p_test vuoto e numero documento valorizzato CALL FUNCTION 'BAPI_TRANSACTION_COMMIT' wait = abap_true (r.87-91); WRITE cliente, materiale, numero ordine (r.92).

**Tabelle**: nessuna SELECT né UPDATE diretti. Il campo matnr del file è C(18): un materiale con più di 18 caratteri (MATNR è a 40 in S/4HANA 2025) non entra.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.92, passo SD di tipo PROG, senza parametri: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_ORDER_UPLOAD, 92 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, FUNC BAPI_SALESORDER_CREATEFROMDAT2 (S4H e dataset, 12/12/2026) · release: S4CORE 109 (dataset: release non dichiarata) · stato: API_STATE: C0 RELEASED, C1 NOT_TO_BE_RELEASED; dataset: C notToBeReleased; ATC: B (conflitto) · successore: I_SALESORDERTP (BDEF, A)
  - Dice: Il successore indicato dalle due fonti è il business object I_SALESORDERTP; i livelli della BAPI divergono (B per l'ATC, C per il dataset, C0 rilasciata per API_STATE).
  - Perché conta: Conflitto non risolto senza il repository della release esatta: nessun livello scelto in silenzio; sul successore le fonti concordano.
- **API_HUB** — BDEF I_SALESORDERTP (Cloudification Repository, area SD-SLS-API, sesta tornata, 12/12/2026) · release: S4CORE · stato: released A
  - Dice: Business object ordine cliente rilasciato; il tool non espone le BDEF: campi e azioni NON letti.
  - Perché conta: È il bersaglio della scrittura rilasciata; la copertura di BAPISDHD1, BAPISDITM, BAPIPARNR, BAPISCHDL è verificata nella BDEF di base letta nella revisione.
- **CR** — Cloudification Repository / API_STATE, FUNC GUI_UPLOAD (S4H e dataset, 12/12/2026) · release: S4CORE 109 · stato: C0 e C1 NOT_RELEASED; dataset: B classicAPI
  - Dice: GUI_UPLOAD è una API classica di livello B, senza successore rilasciato.
  - Perché conta: Il caricamento del file dal PC non è disponibile in ABAP Cloud: la schermata di upload va riprogettata.
- **CR** — Cloudification Repository / API_STATE, FUNC BAPI_TRANSACTION_COMMIT (12/12/2026) · release: S4CORE 109 · stato: C0 NOT_RELEASED; C1 RELEASED; dataset: A released
  - Dice: La BAPI di commit è released A; BAPIRET2 è C1 RELEASED.
  - Perché conta: Mostra che il commit della BAPI non è di per sé un ostacolo; il problema resta la BAPI di creazione.
- **SIMPLIFICATION_ITEM** — Field length extension MATNR 18 → 40 caratteri (Simplification List 2025, snippet; SAP Help 2025.002 https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html) · release: 2025.002
  - Dice: Il campo MATNR sul database è esteso dai diciotto caratteri originari fino a quaranta.
  - Perché conta: Il file dell'e-shop e il tipo ty_line usano un materiale di 18 caratteri: va verificato che l'e-shop non usi codici più lunghi.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · successore: Fiori app (RAP), application job
  - Dice: I report non fanno più parte di ABAP Cloud; successori: app Fiori su RAP e application job. Livello B = tecnologie classiche (IDoc, ALV Grid), nota 3578329.
  - Perché conta: Dice quale interfaccia sostituisce un report classico con WRITE, ALV o dynpro per arrivare al livello A.
- **GUIDE** — abap2UI5 (https://github.com/abap2UI5/abap2UI5)
  - Dice: Build UI5 Apps Purely in ABAP, senza JavaScript, OData o RAP; licenza MIT; CI su Standard ABAP e ABAP Cloud; per S/4HANA 2025 candidato il ramo main; progetto community senza supporto SAP.
  - Perché conta: Alternativa di interfaccia per un report interno piccolo; compatibilità con SAP_BASIS 816 e ramo del frontend Z2UI5 già presente sul sistema non verificati; il livello lo misura l'ATC sul codice dell'app, il framework non lo alza.
- **GUIDE** — abapGit issue 7479 (https://github.com/abapGit/abapGit/issues/7479, 16/12/2025)
  - Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit.
  - Perché conta: Vincolo sull'installazione di abap2UI5 (abapGit non è disponibile su S4H: servizio ICF non attivo).
- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core)
  - Dice: Testo non letto (me.sap.com non accessibile); blog SAP del 26/08/2025: il check «Usage of APIs» usa la classificazione degli oggetti SAP; nessun finding = A, info = classic API B, warning = C, error = D.
  - Perché conta: Regola con cui l'ATC misura il livello di partenza; stato della nota sul sistema non letto.
- **NOTE** — Nota SAP 3578329 (classic API, livello B)
  - Dice: Testo non letto; la guida DSAG la cita per il livello B (tecnologie classiche).
  - Perché conta: Giustifica il livello B come ripiego on-premise.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output: docs/program/research/atc-ZNOVA_SD.json). Livello dalla regola prio 1 = D, prio 2 = C, prio 3 = B, nessun finding Clean Core = A.

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_SD_ORDER_UPLOAD | 35 | Usage of APIs | Usage of classic API | 3 | no | CALL FUNCTION GUI_UPLOAD sostituita dalla schermata di upload della nuova interfaccia (abap2UI5), che consegna il contenuto del file come testo al codice; per il livello B resta ammessa. |
| PROG ZNOVA_SD_ORDER_UPLOAD | 75 | Usage of APIs | Usage of classic API (successor available) | 3 | no | Sostituire CALL FUNCTION BAPI_SALESORDER_CREATEFROMDAT2 con MODIFY ENTITIES OF I_SalesOrderTP ENTITY SalesOrder CREATE FIELDS (SalesOrderType, SalesOrganization, DistributionChannel, OrganizationDivision, SoldToParty) WITH ... CREATE BY _Item FIELDS (Product, RequestedQuantity) WITH ..., con %cid per testata e posizione, FAILED e REPORTED controllati, poi COMMIT ENTITIES solo fuori dalla simulazione; la modalità test diventa una esecuzione senza COMMIT con ROLLBACK ENTITIES. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 SLIN «Strings without text elements are not translated» (r.30 'No file given' e r.44 'Upload failed') e SLIN fusi orari (r.1, nota 481835). Nessun rilievo sul mancato controllo della tabella RETURN della BAPI (non è un check dell'ATC di questa variante): è un'osservazione sul sorgente.

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla BAPI al successore letta dall'architetto A-02 sul sistema.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| BAPISDHD1-DOC_TYPE | I_SalesOrderTP.SalesOrderType (mandatory:create, readonly:update) | verificato | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |
| BAPISDHD1-SALES_ORG/DISTR_CHAN/DIVISION | SalesOrganization/DistributionChannel/OrganizationDivision | verificato (features:instance) | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |
| BAPIPARNR AG (PARTN_NUMB) | SoldToParty (testata) o _Partner (PartnerFunction, Customer) | verificato | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |
| BAPISDITM-ITM_NUMBER | SalesOrderItem (readonly, late numbering → %cid) | verificato | sintesi di lettura della revisione (BDEF di base di I_SalesOrderTP letta il 12/12/2026) |
| BAPISDITM-MATERIAL | I_SalesOrderItemTP.Product (matnr 40) | verificato | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |
| BAPISCHDL-REQ_QTY | RequestedQuantity (+RequestedQuantityUnit) o _ScheduleLine.ScheduleLineOrderQuantity | verificato | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |
| TESTRUN | — nessun parametro | GAP | sintesi di lettura della revisione (BDEF di base di I_SalesOrderTP letta il 12/12/2026) |
| BAPI_TRANSACTION_COMMIT | COMMIT ENTITIES | pratica RAP | BDEF di base di I_SalesOrderTP letta il 12/12/2026 |

## Ragionamento

**Fatti.** Il report non legge né scrive tabelle SAP in modo diretto; chiama due API classiche: GUI_UPLOAD (B) e BAPI_SALESORDER_CREATEFROMDAT2 (B con «successor available» per l'ATC). Due finding Clean Core di priorità 3: livello B misurato dall'ATC.

**Conflitto.** Per la BAPI le fonti danno livelli diversi: ATC = B; API_STATE sul sistema = C0 RELEASED e C1 NOT_TO_BE_RELEASED con successore I_SALESORDERTP; dataset del ricercatore (proxy, release non dichiarata) = C notToBeReleased con successore I_SALESORDERTP (A). Nessun livello è scelto in silenzio: il registro riporta B (la misura ATC sul sistema) con la nota di conflitto; sul successore le fonti concordano. Il B come destinazione non è quindi dimostrato.

**Livello e strada.** Il successore rilasciato esiste: A raggiungibile on-stack con EML su I_SalesOrderTP (release A, SD-SLS-API). La copertura dei campi (testata, posizioni, partner, schedulazioni) è verificata nella BDEF di base letta nella revisione; A resta «da confermare» per la simulazione e il canale del file. GUI_UPLOAD non è disponibile in ABAP Cloud: serve una schermata di upload nuova (abap2UI5 solo per la schermata, decisione sui report) e il modo in cui l'e-shop consegna il file è da verificare. La scrittura segue la decisione comune sulle scritture (D-WRITE-API).

**Stima.** La stima conferma l'A come scelta primaria ma con confidenza bassa: la BDEF di I_SalesOrderTP è letta e copre i campi, ma simulazione e restrizioni dinamiche si provano solo a runtime e l'intervallo largo copre un secondo giro di correzioni.

**Giudizio di A-02 (12/12/2026).** da confermare, livello A sullo stack. Letto sul sistema (BDEF di base di I_SalesOrderTP): SalesOrderType obbligatorio in creazione e di sola lettura in modifica; SalesOrganization, DistributionChannel e OrganizationDivision creabili (features: instance); SoldToParty (o _Partner con PartnerFunction e Customer) e Product creabili; RequestedQuantity con RequestedQuantityUnit, o ScheduleLineOrderQuantity nella schedulazione; SalesOrderItem di sola lettura (numerazione tardiva: %cid al posto del 000010 fisso); nessun parametro di prova (TESTRUN): la simulazione diventa MODIFY senza COMMIT più ROLLBACK ENTITIES, da provare a runtime. Il dominio MATNR è CHAR 40: il materiale del file a 18 caratteri contro Product a 40 va concordato (D-MATNR-40). Il conflitto sul livello della BAPI (ATC B contro repository C) resta non risolto. Piano corretto: passi 0,5-1 / 2,5-5 / 1,5-3 / 0,5-1 giorni persona, totale 5-10 (era 5,5-11).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: EML su I_SalesOrderTP e nuovo caricamento del file (livello A)

La BAPI di creazione ordine diventa MODIFY ENTITIES su I_SALESORDERTP con COMMIT ENTITIES; la schermata di upload e GUI_UPLOAD si sostituiscono con una interfaccia nuova (abap2UI5) per il caricamento del file.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesOrderTP è un business object rilasciato (BDEF C0 e C1 RELEASED, area SD-SLS-API) e successore indicato da API_STATE e dataset: la BDEF di base letta nella revisione copre tutti i campi del file, quindi ZNOVA_SD_ORDER_UPLOAD non userebbe più API classiche. |
| Impegno | 1 | Impegno alto (estimate): riscrittura della creazione ordine con EML e gestione di failed e reported, simulazione con ROLLBACK ENTITIES al posto di TESTRUN, nuovo modo di caricare il file, test di creazione ordini e conversione del materiale di quaranta caratteri. |
| Rischio | 3 | Rischio medio (estimate): campi coperti e verificati nella BDEF, ma la simulazione non ha un parametro di test e le restrizioni dinamiche si provano a runtime; ZNOVA_SD_ORDER_UPLOAD scrive ordini veri, ma ha già la modalità test di default e la nuova versione può ripeterla. |
| Impatto sul business | 4 | Ipotesi: gli ordini dell'e-shop si creano come oggi; cambia solo il caricamento del file, da concordare con chi lo prepara. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla decisione comune sulle scritture dirette sui dati SAP (aperta), dalla lettura della BDEF e dal modo in cui l'e-shop consegna il file. |
| Sostenibilità negli upgrade | 5 | Le viste I_SALESORDERTP sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 1 | Ipotesi: il costo segue l'impegno alto stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 65/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_ORDER_UPLOAD da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_ORDER_UPLOAD. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_ORDER_UPLOAD crea ordini cliente nei dati locali di S/4 con consistenza locale (stesso commit dell'ordine); l'unica ragione esterna è l'e-shop, che oggi consegna un file e non un servizio. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_ORDER_UPLOAD aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_ORDER_UPLOAD oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_ORDER_UPLOAD. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_ORDER_UPLOAD: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.92): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_ORDER_UPLOAD il ricercatore non ha confermato alcuna app o funzione standard che crei ordini da un file CSV dell'e-shop con parità verificata (il ritorno allo standard non si scrive: «non verificato»); la creazione ordini resta una funzione dell'e-shop e del business object I_SalesOrderTP.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_ORDER_UPLOAD il ricercatore non ha confermato alcuna app o funzione standard che crei ordini da un file CSV dell'e-shop con parità verificata (il ritorno allo standard non si scrive: «non verificato»); la creazione ordini resta una funzione dell'e-shop e del business object I_SalesOrderTP.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_ORDER_UPLOAD: non è un'estensione di campo, UI o form di un'app standard ma logica di scrittura di ordini e caricamento file; nessun punto di estensione Key User letto per BAPI_SALESORDER_CREATEFROMDAT2.
- **Side-by-side su SAP BTP**: ZNOVA_SD_ORDER_UPLOAD: ZNOVA_SD_ORDER_UPLOAD crea ordini cliente nei dati locali di S/4 con consistenza locale (stesso commit dell'ordine); l'unica ragione esterna è l'e-shop, che oggi consegna un file e non un servizio. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_ORDER_UPLOAD non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la creazione ordine di ZNOVA_SD_ORDER_UPLOAD deve restare in S/4; solo l'acquisizione del file dell'e-shop potrebbe uscire, ma non è stata letta una API di ricezione.
- **Wrapper**: Wrapper della BAPI classica: per ZNOVA_SD_ORDER_UPLOAD sarebbe un livello B solo se la BAPI è B senza conflitto; oggi ATC dice B, API_STATE e dataset dicono C: B non dimostrato, quindi il wrapper resta un ripiego da riconfermare.
- **Livello B come destinazione**: Livello B come destinazione non dimostrato per ZNOVA_SD_ORDER_UPLOAD: richiederebbe di tenere BAPI_SALESORDER_CREATEFROMDAT2 e GUI_UPLOAD in un wrapper isolato, ma la BAPI ha livelli in conflitto (ATC B, API_STATE e dataset C); il ripiego va riconfermato con il repository della release esatta.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_ORDER_UPLOAD: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.92): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.
- **Interfaccia RAP con Fiori elements per l'upload**: Per ZNOVA_SD_ORDER_UPLOAD solo la schermata di upload è da riprogettare: per una schermata interna piccola abap2UI5 (stato «installato, ramo e compatibilità con SAP_BASIS 816 non verificati»); RAP con Fiori elements è la strada per un'app di business a uso diffuso, non verificato qui.

## Decisione comune

**D-WRITE-API** (scrittura con EML su business object rilasciato o API classica), **D-CLASSIC-REPORT-UI** (qui solo per la schermata di upload; GUI_UPLOAD da riprogettare) e **D-ABAP-CLOUD-TARGET**. L'unità aspetta queste scelte comuni: entra nelle wave dopo di esse, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Conflitto sul livello della BAPI: ATC = B, API_STATE = C0 RELEASED / C1 NOT_TO_BE_RELEASED, dataset = C. Non risolto senza il repository della release esatta.
- BDEF di I_SalesOrderTP letta nella revisione: campi creabili verificati (chiuso).
- La tabella RETURN della BAPI non è controllata nel sorgente: gli errori di creazione non vengono mostrati né registrati (difetto di oggi, non rilievo ATC).
- Il materiale del file è C(18) e il dominio MATNR è CHAR 40 sul sistema (letto nella revisione): da concordare con l'e-shop (D-MATNR-40).
- Come arriva il file dell'e-shop (oggi PC locale): non verificato; senza GUI_UPLOAD serve una consegna diversa.
- Il driver di test lo richiama senza parametri: la logica di creazione non è provata dal test.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- Simulazione senza TESTRUN: MODIFY senza COMMIT più ROLLBACK ENTITIES da provare a runtime e da confrontare con il testrun della BAPI.
- Materiale a 18 caratteri nel file contro Product a 40 (dominio MATNR CHAR 40 sul sistema): D-MATNR-40.

## Stima dell'impegno

- **Intervallo**: 5-10 giorni persona (somma dei passi del piano, scelta primaria: livello A, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 92 righe con BAPI_SALESORDER_CREATEFROMDAT2, caricamento del file con GUI_UPLOAD e lista WRITE: la creazione passa a EML su I_SalesOrderTP, la cui BDEF è letta e copre tutti i campi del file; restano la modalità di prova da rifare con ROLLBACK ENTITIES (la BAPI aveva TESTRUN, il business object no), la numerazione tardiva della posizione e il materiale di quaranta caratteri, il caricamento diventa una app; l'intervallo resta largo perché le restrizioni dinamiche si provano solo a runtime.
- **Sintesi del piano**: Si decide il canale del file dell'e-shop e si prova la simulazione (la BDEF di I_SalesOrderTP è letta); una classe ZCL_NOVA_SD_ORDUPL_PROC legge le righe e crea gli ordini con EML; una app abap2UI5 ZCL_NOVA_SD_ORDUPL_APP carica il file; parallelo in modalità di prova e dismissione.
- Passo 1: Decisione sul canale del file dell'e-shop e prova della simulazione con ROLLBACK ENTITIES (0.5-1 giorni persona)
- Passo 2: Creazione ordini con EML su I_SalesOrderTP al posto di BAPI_SALESORDER_CREATEFROMDAT2 (2.5-5 giorni persona)
- Passo 3: App abap2UI5 di caricamento file al posto di GUI_UPLOAD, schermata di selezione e lista WRITE (1.5-3 giorni persona)
- Passo 4: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_ORDER_UPLOAD (0.5-1 giorni persona)
- **Punti aperti**:
  - BDEF di I_SalesOrderTP letta nella revisione (campi creabili verificati); restano le restrizioni dinamiche (features: instance) da provare a runtime.
  - Conflitto sul livello di BAPI_SALESORDER_CREATEFROMDAT2 non risolto: il livello B non è dimostrato.
  - Come l'e-shop consegna il file non verificato.
  - Simulazione con ROLLBACK ENTITIES non confrontata con il testrun della BAPI.
  - Firme di cl_web_http_utility, cl_abap_conv_codepage e del caricamento di file in abap2UI5 da verificare sul sistema.
  - Un file con materiali di 18 caratteri deve essere accettato come oggi: il dominio MATNR è CHAR 40 sul sistema e Product è di quaranta caratteri (D-MATNR-40); ALPHA = IN sul materiale è un'ipotesi da provare.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
