# Unità SD_ORDER_PRICE_RFC — dossier

- **Unità:** SD_ORDER_PRICE_RFC
- **Oggetti:** `FUGR ZNOVA_SD_RFC`, `TABL ZNOVA_S_COND`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** C → A (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ON_STACK_LEVEL_A`
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (`ON_STACK_LEVEL_A`)
- **Decisioni comuni:** D_ABAP_CLOUD_TARGET, D_RFC_CONSUMERS
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **TO_CONFIRM (da confermare)**, livello proposto A → livello dopo la revisione **A**. Motivo: La logica (VBAK/KONV → I_SalesDocument + elementi di prezzo C1 RELEASED) è coperta campo per campo; il punto aperto è l'interfaccia esposta: una RFC verso il middleware dell'e-shop non si crea in ABAP Cloud e il consumatore esterno deve accettare un servizio rilasciato (D_RFC_CONSUMERS).
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Integrazione con l'e-shop: il middleware chiede il prezzo di un ordine (valore netto, valuta e condizioni). (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Modulo funzione remote-enabled [**superato:** «remote-enabled» è solo dichiarato dal commento, non verificato] Z_NOVA_SD_GET_ORDER_PRICE chiamato dal middleware dell'e-shop: valore netto, valuta e condizioni (KONV) di un ordine; la struttura ZNOVA_S_COND tipizza le condizioni.
- **Chi la usa:** Il middleware dell'e-shop (dal commento nel codice; consumatore esterno, non verificabile dal sistema).
- **Quando:** Ogni volta che l'e-shop richiede il prezzo di un ordine (frequenza non nota).
- **Impatti:** Cambiare l'interfaccia (da RFC a servizio rilasciato) impone un adeguamento del middleware: impatto fuori dal perimetro, da concordare con il responsabile dell'e-shop.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 31 righe + struttura. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 51 in 4 file.
- `znova_sd_rfc.fugr.lznova_sd_rfctop.abap` — 3 righe
- `znova_sd_rfc.fugr.lznova_sd_rfcuxx.abap` — 6 righe
- `z_nova_sd_get_order_price.func.abap` — 31 righe; punti salienti (riga: testo): `1: FUNCTION z_nova_sd_get_order_price`; `17: SELECT SINGLE netwr waerk knumv`; `25: SELECT kposn kschl kwert`
- `znova_s_cond.tabl.xml` — 11 righe
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL KONV`: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED; `TABL VBAK`: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** nessuna di rilievo
- **Touchpoint (dalla stima):** VBAK, KONV: C; RFC verso e-shop middleware (integrazione); ZNOVA_S_COND: tipo custom.
- **Chiamanti e dipendenze:** Nessun chiamante nel sistema (07-usages); chiamante dichiarato dal commento: middleware e-shop, esterno e non verificabile.
- Where-used di TABL ZNOVA_S_COND (07-usages, 6 riferimenti, non un inventario completo): TABL/DS ZNOVA_S_COND [ZNOVA_SD]; FUGR/F ZNOVA_SD_RFC [ZNOVA_SD]; FUGR/FF Z_NOVA_SD_GET_ORDER_PRICE [ZNOVA_SD]; DEVC/K ZNOVA [ZNOVA]; DEVC/K ZNOVA_SD [ZNOVA_SD]; DEVC/K ZNOVA_STR [ZNOVA_STR]
- Where-used di Z_NOVA_SD_GET_ORDER_PRICE: nessun chiamante nel sistema (07-usages/FUNC-Z_NOVA_SD_GET_ORDER_PRICE.json); il chiamante dichiarato dal commento è il middleware dell'e-shop, esterno e non verificabile. La struttura ZNOVA_S_COND (TABL, 10 righe di XML) tipizza le condizioni.
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **Dopo la revisione:** «Remote-enabled» è dichiarato dal COMMENTO del modulo («Remote-enabled: called by the e-shop middleware»); l'attributo di richiamo remoto non è verificato (TFDIR non leggibile). **Findings per oggetto:** ZNOVA_S_COND non referenzia VBAK/KONV (usa elementi di dati KPOSN, KSCHA, KWERT, WAERK non verificati): C è il livello dell'unità, non dell'oggetto.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436**
   - Fonte e data: https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10
   - Estratto: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto)
   - Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
2. **[CR] VBAK — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_SalesDocument
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[CR] KONV — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
4. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
5. **[CR] KONV — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1/3 §2 e 1b §1): notToBeReleased, C (componente SD-BF-PR); successore I_SlsPrcgConditionRecord (released, A, SD-MD-CM): il successore del CR è il record di condizione, da verificare rispetto agli elementi di prezzo del documento.
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
6. **[CR] VBAK — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1/3 §2): notToBeReleased, C; successore I_SalesDocument (released, A, componente SD-SLS).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[SIMPLIFICATION_ITEM] KONV → PRCD_ELEMENTS — https://help.sap.com/docs/SLTOOLSET/a882504353b1407da13a271cf9dfcaf5/92b9d8271fcc4ca2b690b8579b702021.html (ID del SI per la 2025 non ottenuto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: «KONV … in target release replaced by PRCD_ELEMENTS».
  - Perché conta per l'unità: Spiega perché la lettura di KONV va riscritta sugli elementi di prezzo rilasciati.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- nessun risultato per gli oggetti dell'unità (non controllato)

**Rilievi dal codice (non ATC, dalla stima):** VBAK/KONV non rilasciate; RFC esposta.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | I_SalesDocItemPricingElement / I_SalesDocumentPricingElement per le condizioni del documento (I_SlsPrcgConditionRecord è il record di condizione) | Leggere i pricing element rilasciati per numero documento di vendita (nessun campo PricingDocument) |
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | I_SalesDocument | SELECT su I_SalesDocument (campi nella mappa) |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** VBAK e KONV: C1 NOT_TO_BE_RELEASED (successori I_SalesDocument, I_SlsPrcgConditionRecord; condizioni di documento: I_SalesDocItemPricingElement). Cloudification Repository: C. Esposizione RFC: asse integrazione separato (nota 3690029), non classificato qui.
2. **Strada:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza) — eccetto il consumatore esterno dell'RFC (fuori perimetro); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.
3. **Aggiornamento dopo le letture di approfondimento (09-followup, 2026-12-10):** Letti i campi dei pricing element rilasciati (ConditionType, ConditionAmount presenti; chiave per SalesDocument, non per KNUMV). La lacuna sui campi è chiusa; restano aperti il consumatore esterno e il livello di integrazione dell'RFC.
4. **Livello raggiungibile (A):** A con I_SalesDocument + I_SalesDocumentPricingElement; ma un modulo RFC non è ABAP Cloud: serve un servizio rilasciato (OData/RAP, sola lettura) e il middleware dell'e-shop va adeguato — impatto fuori dal perimetro (testo della stima scritto prima delle letture di approfondimento: dove dice «to_confirm» o «non letto» vale l'aggiornamento al punto 3)
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: TO_CONFIRM (da confermare) — livello proposto A → livello dopo la revisione A.**

1. Fatti: mappa completa dei campi letti (09-followup): SalesDocument, TotalNetAmount, TransactionCurrency, elementi di prezzo per SalesDocument (+Item) con ConditionType, ConditionAmount.
2. Il livello di estensibilità A regge per la logica. L'interfaccia esposta è un asse diverso (integrationLevel): non si riscrive né si ritira sul solo livello di estensibilità (DECISION_MATRIX, «Two clean core axes»).
3. Dipendenza comune: D_RFC_CONSUMERS (con OB_UNUSED_RFC). L'unità entra in wave dopo quella decisione.

**Punti da verificare (il livello resta A):**
- Consumatore esterno (middleware e-shop): accetta un servizio rilasciato (RAP, OData) al posto della RFC? Attributo remote-enabled del modulo non verificato.
- Livello di integrazione dell'interfaccia esposta (nota 3690029), asse separato dal livello di estensibilità.

**Impegno nell'evidenza:** Evidenza: censimento dei consumatori (SM59, log RFC, owner e-shop) e accordo scritto sul cambio d'interfaccia. La conferma e il trade-off li fa il programma Clean Core in CRW_APPROVE.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KNUMV | I_SalesDocument.SalesDocumentCondition (= numero documento di pricing) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nel DDL (09-followup/fields-all.md) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) | 5 | 2 | 2 | 4 | 3 | 5 | 2 |
| 2 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe + struttura) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 2 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe + struttura) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe + struttura) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (31 righe + struttura) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** senza punteggio; nessun segnale di non uso.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) è prima di Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) (ordine della stima): vince su Livello, Impegno, Impatto business, Dipendenze, Sostenibilità upgrade, Costo. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. 

**Cosa cambierebbe la classifica:** Cambierebbe se D_ABAP_CLOUD_TARGET non fissa un pacchetto ABAP Cloud (il livello A non sarebbe dimostrabile), se si trova una funzione standard SAP che copre il bisogno (ritorno allo standard) o se compaiono dati d'uso che indicano il non uso (ritiro).

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ON_STACK_LEVEL_A — livello C → A, percorso `ON_STACK_LEVEL_A`.
- **Impegno:** 5–12 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Rewrite on-stack (2–20) + Release custom API (1–8)»: RFC chiamata dal middleware e-shop: logica su viste rilasciate (VBAK, KONV → pricing element) più esposizione come API/servizio rilasciato al posto della RFC; consumatore esterno e livello di integrazione (nota 3690029) non verificati. Il cambio del consumatore è fuori perimetro e non è stimato (D_RFC_CONSUMERS).
- **Livello:** un impegno alto non abbassa la scelta primaria A; i punti da confermare restano quelli di «Dubbi».
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_ABAP_CLOUD_TARGET, D_RFC_CONSUMERS); il cambio dei consumatori esterni dell'RFC (fuori perimetro); il collaudo dei responsabili di processo.
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — Logica in ABAP Cloud + servizio rilasciato per l'e-shop | 5 | 2 | 3 | 3 | 2 | 5 | 2 |
| 2 | `SIDE_BY_SIDE_BTP` — Side-by-side su SAP BTP | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- `ON_STACK_LEVEL_A`: Livello (5): Cosa dice SAP: I_SalesDocument e elementi di prezzo C1 RELEASED; Impegno (2): ipotesi: riscrittura + nuovo servizio (5–12 gg); Rischio (3): ipotesi: cambio d'interfaccia del consumatore; Impatto business (3): ipotesi: middleware e-shop esterno; Dipendenze (2): Fatto: D_RFC_CONSUMERS e D_ABAP_CLOUD_TARGET aperte; Sostenibilità upgrade (5): Cosa dice SAP: C1 RELEASED; Costo (2): ipotesi
- `SIDE_BY_SIDE_BTP`: Livello (4): ipotesi; Impegno (1): ipotesi; Rischio (2): ipotesi; Impatto business (2): ipotesi; Dipendenze (1): ipotesi; Sostenibilità upgrade (4): ipotesi; Costo (1): ipotesi
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato.


## Alternative scartate (e perché)

- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

Alternative scartate nel registro (objects.json): WRAPPER non applicabile; B_KEEP_PRIVATE non raggiungibile (KONV è C); mantenere l'RFC che legge le viste rilasciate è una soluzione classica non ammessa come A; STANDARD_FIRST: API standard SAP per i dati d'ordine (non verificata) coprirebbe il middleware; SIDE_BY_SIDE scartato (nessuna nuova app, solo lettura).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Mantenere la RFC che legge le viste rilasciate: soluzione classica, non è A per l'interfaccia; solo se il consumatore non può cambiare (eccezione governata sull'asse di integrazione).


## Decisione comune

- **D_ABAP_CLOUD_TARGET — Pacchetto ABAP Cloud di destinazione e versione linguistica** (stato OPEN; decide: Architetto (A-02) con Basis e responsabile sviluppo del cliente)
  - Domanda: Quale pacchetto (e componente software) con versione linguistica «ABAP for Cloud Development» riceve il codice riscritto delle unità on-stack, e chi lo approva? Il codice di oggi è in ABAP Standard.
  - Raccomandazione: NEW_CLOUD_PACKAGE: isola il codice riscritto, non tocca quello esistente e rende A dimostrabile con l'ATC.
- **D_RFC_CONSUMERS — Consumatori esterni delle RFC** (stato OPEN; decide: Owner dei sistemi consumatori con l'architetto)
  - Domanda: Chi chiama Z_NOVA_SD_GET_ORDER_PRICE (middleware e-shop) e Z_NOVA_OB_GET_STOCK_OLD (destinazione ACME_WMS_OLD)? Un servizio rilasciato richiede che il consumatore cambi: è fuori dal perimetro.
  - Raccomandazione: INVENTORY_CONSUMERS prima di qualsiasi riscrittura; la RFC del WMS vecchio va al decommissioning se nessuno la usa.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_RFC_CONSUMERS, D_ABAP_CLOUD_TARGET.
- Non è un caso singolo: il punto da verificare si chiude con l'evidenza indicata e con le decisioni comuni; poi l'unità entra in wave.


## Dubbi

- Chi è il consumatore dell'RFC e se accetta un servizio OData (fuori perimetro). Servirebbe: l'elenco dei consumatori (SM59, log RFC, responsabile dell'e-shop) e la loro disponibilità a usare un servizio rilasciato (D_RFC_CONSUMERS).
- Livello di integrazione dell'RFC (nota 3690029) con sap-migration-dossier. Servirebbe: lettura della nota 3690029 con il dossier di migrazione.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.
- Pacchetto ABAP Cloud e versione linguistica non decisi (D_ABAP_CLOUD_TARGET). Servirebbe: la decisione D_ABAP_CLOUD_TARGET.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Attributo «remote-enabled»: dichiarato solo dal commento, non verificato (TFDIR non leggibile).
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Consumatori dell'RFC e attributo remote-enabled.


## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KNUMV | I_SalesDocument.SalesDocumentCondition (= numero documento di pricing) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nel DDL (09-followup/fields-all.md) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |
