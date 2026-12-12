# Dossier — unità ZCL_NOVA_SD_ORDER_API — Numero ordine cliente e nota di testata di un ordine

- **Unità**: ZCL_NOVA_SD_ORDER_API
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_ORDER_API (B, TO_ADAPT)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: B → A (da confermare con due prove a runtime)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A (EML sulla scrittura, READ ENTITIES sui testi, senza wrapper)
- **Impegno e rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: da confermare; BAPI_SALESORDER_CHANGE (PURCH_NO_C) → I_SalesOrderTP.PurchaseOrderByCustomer, che non è in sola lettura (BDEF di base letta sul sistema); la lettura dei testi (READ_TEXT, testo di testata 0001) → I_SalesOrderTextTP (C1 rilasciata: LongTextID, LongText, Language) con READ ENTITIES sull'associazione dei testi. Entrambe le API rilasciate esistono. Da verificare: Vuoto reale: la modalità di simulazione (TESTRUN) non ha un parametro equivalente: MODIFY senza COMMIT ENTITIES e con ROLLBACK ENTITIES da provare a runtime; l'update a livello di istanza (features: instance, per esempio ordini bloccati o chiusi) da provare a runtime. Impegno 0.25–0.5 (passo 1 del piano). (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Classe con due servizi sugli ordini di vendita: set_customer_reference imposta il numero d'ordine del cliente (BSTKD) con BAPI_SALESORDER_CHANGE, in simulazione per impostazione predefinita (iv_test vero) e con commit solo se non è simulazione e non ci sono errori; get_header_note legge la nota di testata (ID testo 0001, oggetto VBBK) con READ_TEXT e la restituisce come una stringa.

Chi la usa: nessun chiamante statico (where-used); consumer non verificati. Quando: non letto (SCMON/SUSG non attivi). Impatti: scrive dati d'ordine (BSTKD) e fa commit: qualunque cambio di tecnologia tocca una scrittura transazionale, da qui rischio medio.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_ORDER_API (66 righe lette): metodi set_customer_reference (BAPI_SALESORDER_CHANGE con BAPISDH1 e BAPISDH1X, updateflag U, poi BAPI_TRANSACTION_COMMIT con wait) e get_header_note (READ_TEXT, righe TLINE concatenate con uno spazio).
- **Tabelle SAP**: Nessuna SELECT diretta. Scrive l'ordine (campo PURCH_NO_C della testata) tramite la BAPI; legge i testi tramite READ_TEXT.
- **Chiamate**: BAPI_SALESORDER_CHANGE, BAPI_TRANSACTION_COMMIT, READ_TEXT; strutture BAPISDH1, BAPISDH1X, BAPIRET2 (tabella bapiret2_t), TLINE.
- **Dipendenze**: Nessuna dipendenza da altri oggetti Z.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico).
- **Righe lette**: 66 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| FUNC BAPI_SALESORDER_CHANGE | CALL FUNCTION con order_header_in/inx (PURCH_NO_C), simulation = iv_test | CLASSIC_API (livello B; C0=RELEASED, C1=NOT_RELEASED) | BDEF I_SalesOrderTP (RELEASED, C0 e C1) con EML; PurchaseOrderByCustomer non è in sola lettura | API_STATE sistema S4H (C0=RELEASED; C1=NOT_RELEASED); dataset on_premise: B classicAPI; ATC: «Usage of classic API» priorità 3; 12/12/2026; BDEF di base letta nella revisione |
| FUNC READ_TEXT | CALL FUNCTION id 0001, object VBBK, name = ordine | CLASSIC_API (livello B; C0=NOT_RELEASED, C1=NOT_RELEASED) | I_SalesOrderTextTP (RELEASED, C1) con READ ENTITIES | API_STATE sistema S4H; dataset on_premise: B; ATC: «Usage of transactional-consistent classic API» priorità 3; 12/12/2026. Rettifica dopo la revisione di A-02: successore rilasciato letto sul sistema (LongTextID, LongText, Language) |
| FUNC BAPI_TRANSACTION_COMMIT | commit con wait dopo la BAPI (se non simulazione e senza errori) | RELEASED (C1) | — | API_STATE sistema S4H (C0=NOT_RELEASED; C1=RELEASED); dataset on_premise: A released; 12/12/2026. nessun finding ATC |
| TABL BAPISDH1 / BAPISDH1X | strutture di testata della BAPI | NOT_RELEASED (C1) | — | API_STATE sistema S4H; non nel dataset; 12/12/2026. tipi non segnalati dall'ATC |
| TABL TLINE | righe di testo di READ_TEXT | NOT_RELEASED (C1) | — | API_STATE sistema S4H; non nel dataset; 12/12/2026. tipo non segnalato dall'ATC |
| TABL BAPIRET2 | messaggi di ritorno (bapiret2_t) | RELEASED (C1) | — | API_STATE sistema S4H (C1=RELEASED); dataset: A released; 12/12/2026 |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla BAPI e da READ_TEXT al business object rilasciato, letta sulla BDEF e sui DDLS di I_SalesOrderTP e I_SalesOrderTextTP il 12/12/2026. Rettifica dopo la revisione di A-02: il campo PurchaseOrderByCustomer è verificato (prima era un'ipotesi) e il testo di testata si legge con una vista rilasciata, quindi il wrapper su READ_TEXT non serve più.

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| BAPISDH1-PURCH_NO_C + BAPISDH1X | I_SalesOrderTP.PurchaseOrderByCustomer (+ %control) | verificato (non readonly) | DDLS di I_SalesOrderTP e BDEF di base letti sul sistema il 12/12/2026 (campo non in sola lettura) |
| SALESDOCUMENT | SalesOrder (chiave) | verificato | DDLS di I_SalesOrderTP e BDEF di base letti sul sistema il 12/12/2026 (campo non in sola lettura) |
| TESTRUN | — nessun parametro | vuoto reale: nessun parametro di simulazione | BDEF di base letta sul sistema il 12/12/2026: nessun parametro di test |
| READ_TEXT ID 0001 / OBJECT VBBK / NAME VBELN | I_SalesOrderTextTP.LongTextID = '0001' / SalesOrder | verificato | DDLS di I_SalesOrderTextTP letto sul sistema il 12/12/2026 |
| READ_TEXT LANGUAGE | …Language | verificato | DDLS di I_SalesOrderTextTP letto sul sistema il 12/12/2026 |
| TLINE-TDLINE | …LongText (stringa unica) | verificato | DDLS di I_SalesOrderTextTP letto sul sistema il 12/12/2026 |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, FUNC BAPI_SALESORDER_CHANGE · stato: CLASSIC_API (livello B; C0=RELEASED, C1=NOT_RELEASED) · successore: BDEF I_SalesOrderTP (RELEASED A, SD-SLS-API) con EML · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=RELEASED; C1=NOT_RELEASED); dataset on_premise: B classicAPI; ATC: «Usage of classic API» priorità 3; 12/12/2026. nessun conflitto fra ATC e repository Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, FUNC READ_TEXT · stato: CLASSIC_API (livello B; C0=NOT_RELEASED, C1=NOT_RELEASED) · successore: I_SalesOrderTextTP (RELEASED, C1) · letto il 12/12/2026. Estratto: API_STATE sistema S4H; dataset on_premise: B; ATC: «Usage of transactional-consistent classic API» priorità 3; 12/12/2026. successore rilasciato letto sul sistema nella revisione: I_SalesOrderTextTP Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, FUNC BAPI_TRANSACTION_COMMIT · stato: RELEASED (C1) · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=RELEASED); dataset on_premise: A released; 12/12/2026. nessun finding ATC Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL BAPISDH1 / BAPISDH1X · stato: NOT_RELEASED (C1) · letto il 12/12/2026. Estratto: API_STATE sistema S4H; non nel dataset; 12/12/2026. tipi non segnalati dall'ATC Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL TLINE · stato: NOT_RELEASED (C1) · letto il 12/12/2026. Estratto: API_STATE sistema S4H; non nel dataset; 12/12/2026. tipo non segnalato dall'ATC Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL BAPIRET2 · stato: RELEASED (C1) · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=RELEASED); dataset: A released; 12/12/2026 Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_ORDER_API: decide il livello di partenza e la sostituzione.
- **CR** — Cloudification Repository on_premise, I_SALESORDERTP (BDEF) e FUNC BAPI_SALESORDER_CHANGE / BAPI_SALESORDER_CREATEFROMDAT2 · stato: I_SALESORDERTP RELEASED A; BAPI_SALESORDER_CHANGE B classicAPI; BAPI_SALESORDER_CREATEFROMDAT2 C → I_SALESORDERTP · successore: I_SalesOrderTP · letto il 12/12/2026. Estratto: La BDEF I_SalesOrderTP (SD-SLS-API) è rilasciata A; campi e azioni modificabili non letti (il tool non espone le BDEF). Perché conta: È l'unico successore di scrittura rilasciato per la BAPI; la copertura del campo è l'ipotesi su cui poggia il livello A.
- **CR** — Cloudification Repository on_premise, FUNC READ_TEXT · stato: B classicAPI · successore: I_SalesOrderTextTP · letto il 12/12/2026. Estratto: READ_TEXT è API classica; successore rilasciato letto sul sistema: I_SalesOrderTextTP (C1 rilasciata) con READ ENTITIES sull'associazione dei testi. Perché conta: Per i testi d'ordine il livello A si ottiene con la lettura rilasciata dei testi, senza wrapper.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API | 3 | B | no | 27 | CALL FUNCTION 'BAPI_SALESORDER_CHANGE' | EML su I_SalesOrderTP (A) o B invariato |
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 48 | CALL FUNCTION 'READ_TEXT' | lettura rilasciata dei testi (da individuare) o wrapper isolato (consumer A + wrapper B) |

## Ragionamento

Fatti: la classe usa due API classiche (BAPI_SALESORDER_CHANGE e READ_TEXT, ATC priorità 3 = B) più BAPI_TRANSACTION_COMMIT rilasciata; nessuna lettura diretta di tabelle. Livello di partenza B; ATC e repository coincidono (nessun conflitto).

Dalle fonti (rilette nella revisione): la BAPI ha un successore rilasciato, il BO I_SalesOrderTP, e la BDEF di base è stata letta sul sistema: PurchaseOrderByCustomer non è in sola lettura e non è soggetto a features: instance (l'update resta a livello di istanza); il BO non ha un parametro di simulazione. I testi hanno un successore rilasciato: I_SalesOrderTextTP (LongTextID, LongText, Language) con READ ENTITIES sull'associazione dei testi.

Conclusione: il livello raggiungibile è A, «to_confirm» solo per due prove a runtime (simulazione con MODIFY senza COMMIT ENTITIES e ROLLBACK ENTITIES; update a livello di istanza su ordini bloccati o chiusi). Il ripiego «la classe resta B» e il wrapper su READ_TEXT cadono: entrambe le API rilasciate esistono. Dipende dalla decisione comune D-WRITE-API sulle scritture.

**Giudizio di A-02 (12/12/2026)**: da confermare, livello A. Il campo PurchaseOrderByCustomer non è in sola lettura (BDEF di base letta sul sistema; resta l'update a livello di istanza con features: instance) e il testo di testata 0001 si legge da I_SalesOrderTextTP (C1 rilasciata: LongTextID, LongText, Language) con READ ENTITIES: entrambe le API rilasciate esistono. Rettifica dopo la revisione di A-02: il ripiego «la classe resta B» e il wrapper su READ_TEXT cadono. Vuoto reale: il business object non ha un parametro di simulazione (TESTRUN): MODIFY senza COMMIT ENTITIES e con ROLLBACK ENTITIES da provare a runtime, e l'update su ordini bloccati o chiusi. Piano corretto: passo 1 «leggere la BDEF» fatto, diventa prova a runtime (0.25–0.5 giorni persona); passo 3 senza wrapper (0.5–1, prima 1–2). Impegno: 0.25–0.5 + 2–4 + 0.5–1 + 0.25–0.5 = 3–6 giorni persona (prima 3.75–7.5).

- Stima (CR_ESTIMATE): dopo la revisione di A-02 l'impegno è 3–6 giorni persona con confidenza bassa (prima 3.75–7.5); il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: EML su I_SalesOrderTP e READ ENTITIES sui testi

EML su I_SalesOrderTP per la scrittura (PurchaseOrderByCustomer non è in sola lettura) e READ ENTITIES su I_SalesOrderTextTP per il testo di testata 0001: entrambe rilasciate, nessun wrapper.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesOrderTP e I_SalesOrderTextTP rilasciate (C1); PurchaseOrderByCustomer non è in sola lettura e il testo si legge con READ ENTITIES (BDEF e DDLS letti sul sistema il 12/12/2026) |
| Impegno | 2 | ipotesi: riscrittura di una scrittura transazionale con gestione di failed e reported; la lettura dei testi è una READ ENTITIES senza wrapper |
| Rischio | 2 | scrittura d'ordine con commit: rischio sui dati; BDEF letta, ma simulazione (nessun parametro di test) e update a livello di istanza vanno provati a runtime (estimate: rischio medio) |
| Impatto sul business | 3 | nessun chiamante statico; scrive dati d'ordine, quindi un errore ha effetto sul business |
| Dipendenze e prerequisiti | 2 | dipende da D-WRITE-API e D-ABAP-CLOUD-TARGET (OPEN); la BDEF è già stata letta |
| Sostenibilità negli upgrade | 5 | BO rilasciato con contratto (C1 rilasciata letta sul sistema): stabile negli upgrade |
| Costo | 2 | ipotesi: impegno medio-alto per scrittura e test |

### Sullo stack, livello A con wrapper isolato per READ_TEXT (non più applicabile)

Non più necessaria dopo la revisione: il wrapper su READ_TEXT serviva solo se non esisteva una lettura rilasciata dei testi, ma I_SalesOrderTextTP (C1 rilasciata) espone LongTextID, LongText e Language; ZCL_NOVA_SD_ORDER_API non ha bisogno di un wrapper su READ_TEXT. I punteggi della versione precedente non sono più validi.

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma la modifica dell'ordine di ZCL_NOVA_SD_ORDER_API (un servizio BTP dovrebbe comunque chiamare la scrittura sull'ordine S/4) resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_ORDER_API |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra l'impostazione del numero ordine cliente e la lettura della nota di testata: il ricercatore non ha confermato nessuna app per ZCL_NOVA_SD_ORDER_API (modifica numero ordine cliente, nota di testata) (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_ORDER_API va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_ORDER_API: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_ORDER_API è una sola logica sui dati locali (l'ordine (BAPI_SALESORDER_CHANGE) e i testi (READ_TEXT)).
- **Wrapper**: Non serve più (rettifica dopo la revisione di A-02): il wrapper isolato su READ_TEXT (consumer A + wrapper B) era l'unica via se la lettura rilasciata dei testi non esisteva, ma I_SalesOrderTextTP è rilasciata; per BAPI_SALESORDER_CHANGE esiste I_SalesOrderTP e il wrapper non serve.
- **Livello B**: Già raggiunto (le due API classiche sono livello B secondo l'ATC) e ammesso on-premise, ma non è più il ripiego (rettifica dopo la revisione di A-02): PurchaseOrderByCustomer non è in sola lettura e I_SalesOrderTextTP esiste, quindi A è raggiungibile; il ripiego «la classe resta B» cade.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_ORDER_API: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-WRITE-API (strategia per le scritture sui dati SAP) e D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo queste decisioni.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP»; va in una wave dopo di esse.

## Dubbi

- Simulazione (TESTRUN): il business object non ha un parametro di test — per verificare: Provare a runtime MODIFY ENTITIES senza COMMIT ENTITIES e con ROLLBACK ENTITIES su un ordine di test.
- Update a livello di istanza (features: instance): ordini bloccati o chiusi — per verificare: Provare a runtime su ordini in stati diversi.
- Stato di rilascio dei tipi BAPISDH1, BAPISDH1X, TLINE — per verificare: Non rilasciati (API_STATE): spariscono con l'EML e con la lettura dei testi.
- Chiamanti dinamici/esterni: non verificati. — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository (dataset senza release dichiarata); stato della nota 3627152 sul sistema: non letto. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- DCL di I_SalesOrderTextTP non letto: effetto sui diritti di chi chiama get_header_note — per verificare: leggere il DCL e provare con un utente di vendita.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 3–6 giorni persona (somma dei passi del piano), confidenza bassa.
- Da cosa dipende: D-WRITE-API, D-ABAP-CLOUD-TARGET. Dopo D-WRITE-API e D-ABAP-CLOUD-TARGET. Passo 1 (prova a runtime di simulazione e update a livello di istanza) prima del 2; passi 2 e 3 indipendenti tra loro; passo 4 per ultimo, con un solo trasporto per la classe.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: set_customer_reference passa dalla BAPI_SALESORDER_CHANGE all'EML MODIFY ENTITIES su I_SalesOrderTP (campo PurchaseOrderByCustomer, con ROLLBACK ENTITIES in simulazione e COMMIT ENTITIES altrimenti); get_header_note passa a READ ENTITIES sui testi dell'ordine (I_SalesOrderTextTP, ID testo 0001), senza wrapper; la BDEF è già stata letta, restano da provare a runtime simulazione e update a livello di istanza.

Passi:
- Passo 1 (organizzativo): Provare a runtime la simulazione e l'update a livello di istanza di I_SalesOrderTP — 0.25–0.5 giorni persona. una prova di MODIFY ENTITIES con ROLLBACK ENTITIES in un report di prova su un ordine di test e su uno bloccato; la lettura della BDEF è già fatta
- Passo 2: set_customer_reference: MODIFY ENTITIES su I_SalesOrderTP al posto di BAPI_SALESORDER_CHANGE — 2–4 giorni persona. un metodo di 23 righe riscritto con EML, la mappa dei messaggi in BAPIRET2, test con test double dell'EML e prove su ordini reali (simulazione, modifica, blocco); entità e campo sono verificati sulla BDEF, restano da provare messaggi e simulazione
- Passo 3: get_header_note: READ ENTITIES su I_SalesOrderTextTP al posto di READ_TEXT — 0.5–1 giorni persona. una READ ENTITIES di una decina di righe al posto di READ_TEXT, nessun wrapper, tre prove (due su ordini reali, una con test double dell'EML) e il confronto del formato del testo
- Passo 4 (organizzativo): Spostare CLAS ZCL_NOVA_SD_ORDER_API nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Simulazione (MODIFY senza COMMIT ENTITIES e ROLLBACK ENTITIES) e update a livello di istanza: da provare a runtime sul sistema
- Componenti dei messaggi di EML (m_severity, if_message~get_text) e sintassi del codice proposto non verificate: non c'è sistema in questa analisi
- DCL di I_SalesOrderTextTP non letto: effetto sui diritti di chi chiama get_header_note
- Nome del framework di test per l'EML: da verificare in ADT
- Messaggi BAPIRET2: id, numero e variabili non riempiti dal codice proposto, decidere con i chiamanti se servono

