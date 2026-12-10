# Unità MM_MASS_CHANGE — Modifica in massa del gruppo merce dei materiali

| | |
|---|---|
| Unità | MM_MASS_CHANGE |
| Oggetti | PROG ZNOVA_MM_MASS_CHANGE, PROG ZNOVA_MM_MASS_CHANGE_TOP |
| Package | ZNOVA_MM |
| Livello oggi → raggiungibile | Unknown → A — **Dopo la revisione:** Unknown con peggiore noto provvisorio C (regola unica per i 4 Unknown). |
| Dettaglio del livello | A solo se esiste un business object rilasciato di scrittura sul prodotto: NON letto [**superato:** il business object I_PRODUCTTP_2 è stato letto (C1 RELEASED); resta da confermare che ProductGroup sia aggiornabile] → to_confirm; il batch input non è ammesso in ABAP Cloud |
| Strada | ON_STACK_LEVEL_A (era ANY_TO_RESEARCH prima delle letture 09-followup); decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS |
| Prima opzione (firstOption) | ON_STACK_LEVEL_A_ABAP2UI5 |
| Stato nel registro | TO_ADAPT |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto A → dopo la revisione **A** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_MM.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Report di aggiornamento del gruppo merce di un materiale tramite batch input sulla transazione MM02 (dynpro SAPLMGMM 0060/0070/4004); modalità prova di default.
- **Processo di business, uso e impatti:** Processo: gestione anagrafica materiali (team dati base, 2008). Il report aggiorna il gruppo merce di un materiale con batch input sulla transazione MM02 (dynpro SAPLMGMM 0060/0070/4004); modalità prova di default. Chi lo usa e quando: non noto. Impatto: scrive sui dati base materiale: il batch input non è ammesso in ABAP Cloud e dipende dalle schermate SAP.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: API_STATE della transazione MM02; BDEF rilasciato del prodotto per la scrittura del gruppo merce (nessuna lettura) [**superato:** I_PRODUCTTP_2 è stata letta (C1 RELEASED; update su tutti i nodi); resta da confermare solo che ProductGroup sia aggiornabile]; Modifica in massa standard che copra il bisogno.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 51 + 6 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_mm/):**
  - PROG ZNOVA_MM_MASS_CHANGE: znova_mm_mass_change.prog.abap (51 righe)
  - PROG ZNOVA_MM_MASS_CHANGE_TOP: znova_mm_mass_change_top.prog.abap (6 righe)
- **Tabelle e oggetti SAP toccati:** MM02 (batch input), BDCDATA, BDCMSGCOLL
- **Touchpoint (stato di rilascio):** MM02 (batch input): stato non letto; BDCDATA, BDCMSGCOLL: NOT_RELEASED.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessuna transazione/SUBMIT. Versione unica 2026-11-20 (06-versions/PROG-ZNOVA_MM_MASS_CHANGE.json). Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATKL | I_Product.ProductGroup | letto nel DDL (09-followup/fields-all.md) |
| MARA-MATNR | I_Product.Product | letto nel DDL (09-followup/fields-all.md) |
- **Superato:** «BDEF prodotto non letta»: I_PRODUCTTP_2 è stata letta (C1 RELEASED).
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP

- **[CR] MARA, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.** — fonte: riferimento nella voce. Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili). Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] I_Product — C0 e C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Product, ProductType, ProductGroup, IsMarkedForDeletion, ProductOldID. Perché conta per l'unità: successore di MARA.
- **[CR] BDEF I_PRODUCTTP_2 — C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Product create/update; update su tutti i nodi figli (Plant, ProductPlantStorageLocation, Valuation, MRP…); nessuna azione. Perché conta per l'unità: scrittura rilasciata al posto del batch input su MM02 per il gruppo merce.
- **[CR] TRAN MM02 — API_STATE non letto (09-followup/02-api-state-TRAN-MM02.txt)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Lettura rifiutata da SAP (HTTP 400, dettaglio nascosto): stato di rilascio NON controllato. Perché conta per l'unità: il livello di partenza resta Unknown.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.
- **[CR] I_PRODUCTTP_2 — letta (aggiornamento dopo la revisione)** — fonte: letto sul sistema S4H il 2026-12-10. Update su tutti i nodi; nessuna azione. Perché conta: la scrittura rilasciata esiste; superato «BDEF non letta».

**Aggiunte di CR_ESTIMATE (risposte del ricercatore: docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10):**
- **[GUIDE] abap2UI5 — installazione per la produzione: https://github.com/abap2UI5/docs/blob/main/docs/get_started/quickstart.md (release: https://github.com/abap2ui5/abap2ui5/releases/)** — Fonte e data: ricercatore del passo CR_ESTIMATE (docs/program/research/CR_ESTIMATE-researcher.md), letto il 2026-12-10. Estratto: abapGit nel sistema; pull di una release (non main) in un pacchetto trasportabile «con Productive Usage»; classe handler che implementa if_http_service_extension e chiama z2ui5_cl_ui5_http_handler=>run (unico punto dove conta Standard/ABAP Cloud); nodo SICF nella Handler List, attivato e provato con «Test Service». Ruoli e SAP_BASIS minimo non documentati. Perché conta per l'unità: la UI primaria dell'unità dipende dall'installazione per la produzione da parte di Basis: attività preliminare una volta per sistema (framework 1,5–3,5 gg), fuori dall'impegno dell'unità.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_ProductTP_2 (DDLS e BDEF) e R_ProductTP (BDEF base) — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_PRODUCTTP_2.api-state.json, .ddls.txt, R_PRODUCTTP.bdef.fieldcontrol-root.txt (r. 61–101)
  - Estratto: I_ProductTP_2 C0 e C1 RELEASED; ProductGroup nel DDL (r. 41); nella BDEF base readonly solo Product (readonly:update) e i campi di creazione/modifica; update ( precheck ); validation validateAll on save.
  - Perché conta per l'unità: Il gruppo merce si aggiorna con EML update su un BO rilasciato al posto del batch input su MM02.
- **[GUIDE] Community SAP (fonte NON ufficiale): https://community.sap.com/t5/technology-blog-posts-by-members/creating-material-master-data-in-sap-s-4hana-using-rap-and-eml/ba-p/14300852**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §6, letto dal ricercatore il 2026-12-10
  - Estratto: Esempio con MODIFY ENTITIES OF I_ProductTP_2 PRIVILEGED.
  - Perché conta per l'unità: Indizio d'uso, non prova.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** G46 «The REPORT/PROGRAM statement is missing, or the program type is INCLUDE» solo sull'include ZNOVA_MM_MASS_CHANGE_TOP controllato da solo (atteso per un include; il programma principale passa). Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** Batch input MM02; stato transazione non letto.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Batch input MM02 (stato di rilascio della transazione non letto): EML su I_ProductTP_2; BDCDATA e BDCMSGCOLL non rilasciati.
- **Livello di partenza:** Unknown con peggiore noto provvisorio C; BDCDATA/BDCMSGCOLL non determinano il livello (criterio uniforme: l'ATC non controlla i tipi DDIC).

## Ragionamento

- **Livello di partenza — evidenza:** CALL TRANSACTION 'MM02' USING bdcdata: dipendenza da dynpro SAP; stato di rilascio della transazione MM02 NON letto (API_STATE per TRAN non tentato) → evidenza mancante. Tipi BDCDATA/BDCMSGCOLL: C1 NOT_RELEASED. Provvisorio: C. ATC non processato [**superato:** BDCDATA/BDCMSGCOLL non determinano il livello; il livello è Unknown con peggiore noto provvisorio C perché la transazione MM02 non è stata letta (rifiutata da SAP, HTTP 400)].
- **Strada — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); dati S/4 in locale; estensione di un'applicazione S/4; nessun utente non SAP; nessun hub multi-sistema; nessuna cadenza di rilascio indipendente → on-stack. Prima di 60: STANDARD_FIRST (parità non provata), ANY_TO_REMOVED (nessuna prova di non uso), KEY_USER_LEVEL_A (nessun punto di estensione), A_RETAIN (non è A), CUSTOM_API_RELEASE (no). La scrittura rilasciata ora è evidenziata (09-followup); restano ipotesi il pacchetto ABAP Cloud (D_ABAP_CLOUD_TARGET) e il resolver non eseguito.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** AGGIORNAMENTO DI PERCORSO. Letta I_PRODUCTTP_2 (C1 RELEASED): create/update su Product e update su tutti i nodi figli (Plant, ProductPlantStorageLocation, Valuation, MRP…). Il gruppo merce (MARA-MATKL → ProductGroup) si scrive con EML update su I_ProductTP_2: il batch input su MM02 si sostituisce. Percorso da ANY_TO_RESEARCH a ON_STACK_LEVEL_A (TO_ADAPT); non è più un caso singolo. Livello di partenza resta Unknown: API_STATE della transazione MM02 rifiutata da SAP (HTTP 400), non riprovata. Resta to_confirm: che ProductGroup sia aggiornabile (controllo campo non letto) e la parità dei dati di vista. Decisioni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- **Dai fatti al livello e alla strada:** il livello oggi è Unknown (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è A e la strada è ON_STACK_LEVEL_A. La strada on-stack a livello A presuppone un pacchetto ABAP Cloud approvato e la prova della versione linguistica (ipotesi, decisione comune ancora aperta).
- **Dopo la revisione (regola unica per i 4 Unknown: FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, MM_MASS_CHANGE):** «Unknown (peggiore noto provvisorio C)». L'Unknown poggia sul fatto che l'API_STATE della transazione MM02 è stato rifiutato (HTTP 400); i tipi BDCDATA/BDCMSGCOLL non contribuiscono (criterio uniforme sui tipi DDIC).
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto A → livello dopo la revisione A.**

1. Fatti nuovi: I_ProductTP_2 rilasciata; ProductGroup nel DDL; nella BDEF base R_ProductTP sono readonly solo Product (in update) e i campi di creazione/modifica; update ( precheck ) e validazione al salvataggio.
2. Copertura di campo completa (MATNR, MATKL). Il precheck e la validazione sono controlli di merito come quelli di MM02, non un limite dell'API.
3. Il livello di oggi Unknown (stato di MM02 non leggibile) non pesa: CALL TRANSACTION sparisce.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| RMMG1-MATNR / MARA-MATNR | I_ProductTP_2.Product (chiave, readonly in update) | docs/program/research/CC_POTENTIAL_REVIEW/I_PRODUCTTP_2.ddls.txt; R_PRODUCTTP.bdef.fieldcontrol-root.txt (r. 69) |
| MARA-MATKL | I_ProductTP_2.ProductGroup (aggiornabile: non readonly; update ( precheck )) | docs/program/research/CC_POTENTIAL_REVIEW/I_PRODUCTTP_2.ddls.txt (r. 41); R_PRODUCTTP.bdef.fieldcontrol-root.txt (r. 68–80) |
| MODE 'N' / messaggi BDCMSGCOLL | risposta EML: failed / reported (messaggi), COMMIT ENTITIES | regola RAP |
| p_test (prova) | nessun COMMIT ENTITIES (ROLLBACK ENTITIES) | ipotesi di disegno |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ON_STACK_LEVEL_A_ABAP2UI5** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | **ON_STACK_LEVEL_A_RAP_FIORI** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A_ABAP2UI5**
  - Livello Clean Core raggiunto = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 2 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 3 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 2 — fatto: installazione Basis per la produzione
  - Sostenibilità negli upgrade = 3 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
- **ON_STACK_LEVEL_A_RAP_FIORI**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 1 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 2 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
  - Costo = 1 — ipotesi dell'analisi su dimensione (51 + 6 righe) e dipendenze (ipotesi da confermare)
- **SIDE_BY_SIDE_BTP**
  - Livello Clean Core raggiunto = 4 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Impegno = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Rischio = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Impatto sul business = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Dipendenze e prerequisiti = 1 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Sostenibilità negli upgrade = 4 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Costo = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)

Strade non punteggiate:
- **ANY_TO_REMOVED (ritiro):** non candidato: nessun segnale di non uso significativo e nessun dato d'uso (SCMON/SUSG non attivi).
- **STANDARD_FIRST (back to standard):** nessuna funzione standard identificata con app, transazione o processo, release e fonte SAP: non punteggiato. La stima aveva ipotizzato un'alternativa standard senza fonte letta (vedi «Alternative scartate»); l'ho lasciata senza punteggio.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A_ABAP2UI5 — livello Unknown → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 4–10 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5.
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) con moltiplicatori scrittura e UI»: livello oggi Unknown (MM02 non letta): batch input su MM02 (51 + 6 righe) → EML update su I_ProductTP_2 (C1 RELEASED; ProductGroup aggiornabile da confermare); app abap2UI5 con modalità prova.
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_UI_REPORTS); l'installazione di abap2UI5 per la produzione da parte di Basis (attività preliminare a parte nel riepilogo, 2–5 gg una volta per sistema); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 3 | 2 | 3 | 2 | 3 | 3 |
| 2 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 1 | 2 | 4 | 3 | 5 | 1 |
| 3 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** app standard di modifica in massa dei materiali (nome non verificato): ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- STANDARD_FIRST (modifica in massa standard): non punteggiato, nessuna fonte.


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente). Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard. Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_UI_REPORTS — Interfaccia dei report interni: abap2UI5 o RAP + Fiori elements** (stato OPEN; decide: Architetto (A-02), Basis e responsabili di processo). Domanda: Come si sostituiscono schermata di selezione, WRITE/ALV e dynpro dei report (ABAP Cloud non ammette report, WRITE, ALV classica né dynpro)? abap2UI5 è installato in sviluppo nei package locali $ABAP2UI5_* (non trasportabili); per la produzione serve l'installazione da parte di Basis. Raccomandazione: ABAP2UI5 per i report di utilità interna; RAP + Fiori elements per le app di business; STANDARD dove la parità è provata. Prima: Basis conferma la strada di installazione di abap2UI5 per la produzione.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_ABAP_CLOUD_TARGET, D_UI_REPORTS.
- Non è un caso singolo: entra in wave dopo le decisioni comuni indicate.


## Dubbi

- API_STATE della transazione MM02.
- BDEF rilasciato del prodotto per la scrittura del gruppo merce (nessuna lettura) [**superato:** I_PRODUCTTP_2 è stata letta (C1 RELEASED; update su tutti i nodi); resta da confermare solo che ProductGroup sia aggiornabile].
- Modifica in massa standard che copra il bisogno.
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Controllo a runtime (precheck) su gruppi merce non ammessi: da provare nei test, come oggi con MM02.

