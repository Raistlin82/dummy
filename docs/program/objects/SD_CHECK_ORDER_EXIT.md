# Unità SD_CHECK_ORDER_EXIT — dossier

- **Unità:** SD_CHECK_ORDER_EXIT
- **Oggetti:** `FUGR ZNOVA_SD_EXIT`
- **Package:** ZNOVA_SD
- **Livello oggi → raggiungibile:** C → Removed (provvisorio: l'ATC con ABAP_CLEAN_CORE_DEVELOPMENT non ha processato oggetti)
- **Strada:** `ANY_TO_REMOVED` — candidata al ritiro, da verificare nel programma di decommissioning
- **Prima opzione (firstOption):** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (`ON_STACK_LEVEL_A`); strada raccomandata: ritiro (`ANY_TO_REMOVED`), candidata alla verifica nel programma di decommissioning
- **Decisioni comuni:** D_USAGE_DATA
- **Revisione A-02:** fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto Ritirato (candidato) → livello dopo la revisione **Ritirato (candidato al decommissioning; se mantenuto: A (da confermare: stato di rilascio della BAdI SD_SLS_CHECK_BEFORE_SAVE non letto))**. Motivo: Candidato al ritiro confermato: la user exit MV45AFZZ non chiama il modulo (where-used); va al decommissioning (D_USAGE_DATA). Se mantenuto: A con I_Customer.OrderIsBlockedForCustomer; il punto d'aggancio (BAdI SD_SLS_CHECK_BEFORE_SAVE) non è controllato (lettura HTTP 400).
- **Fonti dei dati:** stima del package (docs/program/estimate/ZNOVA_SD.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), risposte del ricercatore, sorgenti in .nova-work/abap-mirror/S4H/src/znova_sd/

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Processo di business:** Controllo di un ordine di vendita al salvataggio: avviso (o eccezione con iv_strict) quando il cliente ha il blocco ordini. (descrizione del package: «Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop»)
- **Cosa fa il codice:** Modulo funzione Z_NOVA_SD_CHECK_ORDER: avvisa (log) quando si salva un ordine per un cliente con blocco ordini (KNA1-AUFSD); con iv_strict solleva l'eccezione customer_blocked. Il commento dice «chiamato da USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ)».
- **Chi la usa:** Non noto. Il commento del modulo dice che lo chiama la user exit USEREXIT_SAVE_DOCUMENT_PREPARE di MV45AFZZ, ma la FORM letta sul sistema è vuota.
- **Quando:** Al salvataggio di un ordine di vendita, se la user exit lo chiamasse (non confermato).
- **Impatti:** Nessun chiamante trovato: oggi il modulo non sembra influire su nessun processo. Se l'avviso sul blocco ordini serve davvero, va ricostruito con un punto di estensione rilasciato; se non serve, si ritira.
- **Owner di business:** non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20). Utenti e frequenza d'uso: non noti (nessun SCMON/SUSG, vedi docs/program/usage.md).
- **Segnali di non uso — correzione dopo la revisione:** i segnali sono DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Resta un'ipotesi da verificare nel decommissioning, non un esito. Segnali specifici veri: la user exit MV45AFZZ non lo chiama (letta sul sistema); ricerca nel sorgente non supportata, altri chiamanti non esclusi.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione:** 35 righe. Cloni: nessuno (cloneOf = null). Righe lette dalla copia locale del sorgente: 44 in 3 file.
- `znova_sd_exit.fugr.lznova_sd_exittop.abap` — 3 righe
- `znova_sd_exit.fugr.lznova_sd_exituxx.abap` — 6 righe
- `z_nova_sd_check_order.func.abap` — 35 righe; punti salienti (riga: testo): `1: FUNCTION z_nova_sd_check_order`; `18: SELECT SINGLE aufsd FROM kna1 INTO lv_aufsd`
- **Tabelle e oggetti SAP toccati (stato sul sistema S4H, contratti C0/C1/C3):** `TABL KNA1`: C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED.
- **Istruzioni rilevate dall'inventario:** nessuna di rilievo
- **Touchpoint (dalla stima):** VBAK/VBAP (tipi), KNA1: C; Classe ZCL_NOVA_LOGGER: A; User exit MV45AFZZ: non chiama il modulo.
- **Chiamanti e dipendenze:** Nessuno (la user exit non lo chiama).
- Where-used di Z_NOVA_SD_CHECK_ORDER (modulo funzione del gruppo): 0 riferimenti (07-usages/FUNC-Z_NOVA_SD_CHECK_ORDER.json). Il modulo usa ZCL_NOVA_LOGGER (unità LOGGER, livello A; fuori dai package di questo dossier). La FORM USEREXIT_SAVE_DOCUMENT_PREPARE di MV45AFZZ (r. 260–263) è vuota e non contiene Z_NOVA (08-mv45afzz-grep-incl.txt); anche MV45AFZB, MV45AFZA, RV60AFZZ, MV50AFZ1 senza occorrenze (08-other-exit-includes-grep.json).
- **Versioni:** Per gli altri oggetti non è stato letto un file di versioni; l'autore di tutte le versioni noti è KEY2_ADMIN (stima del package).
- **Limiti della ricerca:** la ricerca nel sorgente non è supportata dal backend (SADT_REST 020): chiamanti dentro modifiche o programmi del cliente non sono esclusi; cloni dello standard: nessuno (cloneOf = null).
- **CHIAMANTE DINAMICO NON VISIBILE:** ZNOVA_USAGE_DRIVER (ZNOVA_TOOLS, strumento dell'analisi escluso dal perimetro) chiama Z_NOVA_SD_CHECK_ORDER con CALL FUNCTION dinamico (passo kind = 'FUNC', scenario SD) per farlo «risultare usato» in SCMON/SUSG; il where-used statico non lo mostra. Non è un uso reale: una traccia SCMON/SUSG dell'oggetto sarebbe falsata dai job NOVA_USAGE_* (znova_usage_job, JOB_OPEN/JOB_CLOSE). Il candidato al ritiro resta; i dati d'uso futuri vanno letti escludendo quei job e l'utente di prova.
- **Strumento dell'analisi (uso non reale):** oggetto nel piano di uno strumento dell'analisi che lo esegue dinamicamente (ZNOVA_USAGE_DRIVER, package ZNOVA_TOOLS, escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale. I dati d'uso vanno letti escludendo i job NOVA_USAGE_* e l'utente di prova (D_USAGE_DATA).

## Cosa dice SAP (una voce per fonte)

1. **[CR] VBAK — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_SalesDocument
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
2. **[CR] VBAP — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_SalesDocumentItem
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
3. **[CR] KNA1 — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C1 NOT_TO_BE_RELEASED → I_Customer
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
4. **[CR] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H**
   - Fonte e data: letto sul sistema S4H il 2026-12-10 (stato di rilascio sul sistema S4H; docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10)
   - Estratto: C0 e C1 RELEASED (A)
   - Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
5. **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399**
   - Fonte e data: blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10
   - Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore.
   - Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
6. **[CR] KNA1 — Cloudification Repository (SAP/abap-atc-cr-cv-s4hc)**
   - Fonte e data: letto dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-1-tabelle.md, -1b-simplification.md, -2-api.md)
   - Estratto: Cloudification Repository (ricercatore, 1/3 §2): notToBeReleased, C; successore I_Customer (released, A, LO-MD-BP).
   - Perché conta per l'unità: Conferma da una seconda fonte (repository SAP) dello stato e del successore letti sul sistema.
7. **[HELP] Business Add-Ins (BAdIs) for Sales Documents — SAP Help, versione 2025 FPS02 (sap-help-66a2f4107e754be68a458408eb332d91)**
   - Fonte e data: letta dal ricercatore il 2026-12-10 (docs/program/research/CR_DISCOVER-researcher-2-api.md §3)
   - Estratto: SD_SLS_CHECK_HEAD (controllo testata), SD_SLS_CHECK_ITEM (controllo posizione) e SD_SLS_CHECK_BEFORE_SAVE («Check of Sales Documents Before Saving»: controlla testata o posizioni prima del salvataggio, o annulla il salvataggio»).
   - Perché conta per l'unità: È il punto di estensione rilasciato che sostituirebbe la user exit se il controllo servisse.
8. **[CR] ES_SD_SLS_EXTEND (SD-SLS-EXT) — SD_SLS_CHECK_HEAD / SD_SLS_CHECK_ITEM / SD_SLS_CHECK_BEFORE_SAVE**
   - Fonte e data: Cloudification Repository, letto dal ricercatore il 2026-12-10 (researcher-2 §3)
   - Estratto: SD_SLS_CHECK_HEAD released A (private_cloud e on_premise); SD_SLS_CHECK_ITEM e SD_SLS_CHECK_BEFORE_SAVE released A (on_premise); non verificato su private_cloud; copertura del flusso BAPI non verificata.
   - Perché conta per l'unità: Stato di rilascio della BAdI sostitutiva (on-stack A).
9. **[HELP] SAP S/4HANA Implicit Enhancements — SAP Help (sap-help-1bd718a0d75d4f99a8041c60fce8b814, versione 2023)**
   - Fonte e data: letta dal ricercatore il 2026-12-10 (researcher-2 §3)
   - Estratto: Riporta USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ) come punto dell'implicit enhancement /SLCE/EHI_ORDER_CONFIG; non è un punto di estensione rilasciato.
   - Perché conta per l'unità: Una user exit classica non è un'API rilasciata: la sua modifica non è A né B (livello C o D non verificato).

Note: le note SAP 3578329 e 3627152 non sono leggibili (me.sap.com): la sintesi viene dai blog SAP citati. I SAP Simplification Item sono indicati con le note della lista di preparazione; il testo dei SI non è stato letto (ID non letti).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] BAdI SD_SLS_CHECK_BEFORE_SAVE — lettura API_STATE del 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/README.md §3; .nova-work/CC_POTENTIAL_REVIEW/ERR-BADI_DEF-SD_SLS_CHECK_BEFORE_SAVE.api-state.json.txt
  - Estratto: Lettura rifiutata (HTTP 400): stato di rilascio non controllato.
  - Perché conta per l'unità: Punto di estensione dell'alternativa «se mantenuta»: resta da verificare.


## Rilievi ATC (check, messaggio, priorità, quick fix, soluzione progettata)

**L'ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT ha processato 0 oggetti** (ATC_NO_OBJECTS_PROCESSED): i rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Priorità dei messaggi: non misurata. Quick fix: nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, 02-quickfix-sample-on-syntax-warnings.json, senza proposta; per questa unità nessun finding su cui provarlo).

**Controllo di sintassi (03-syntax-*.json):**
- nessun risultato per gli oggetti dell'unità (non controllato)

**Rilievi dal codice (non ATC, dalla stima):** Chiamata dalla user exit non confermata; VBAK/VBAP/KNA1 non rilasciate.

**Rilievi attesi dalla mappa «Usage of APIs» (dedotti, non misurati) e soluzione progettata:**

| Oggetto SAP | Stato sul sistema | Rilievo atteso (deduzione) | Successore / API rilasciata | Soluzione progettata (pattern) |
|---|---|---|---|---|
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | Usage of APIs: lettura di tabella non rilasciata (warning) | I_Customer | SELECT sulla vista rilasciata I_Customer (campi nella mappa); il quick fix ATC SAP esiste solo per SELECT diretti con successore CDS e tutti i campi mappabili (nota 3752345, che richiede la 3762392) |

La mappa dei messaggi sul livello (info→B, warning→C o D, error→D) è una deduzione dal blog SAP sull'ATC (ba-p/14186130, letto il 2026-12-10): il capitolo 5.1.2 della ABAP Extensibility Guide non è stato letto.

## Ragionamento (dai fatti e dalle fonti al livello e alla strada)

1. **Livello di partenza (C):** Parametri TYPE vbak / LIKE vbap e SELECT su KNA1: VBAK/VBAP/KNA1 C1 NOT_TO_BE_RELEASED (successori I_SalesDocument, I_SalesDocumentItem, I_Customer). Usa l'unità LOGGER (A). Il punto di contatto MV45AFZZ NON è confermato: FORM USEREXIT_SAVE_DOCUMENT_PREPARE (r. 260–263) è vuota e non contiene Z_NOVA (08-mv45afzz-grep-incl.txt); anche MV45AFZB, MV45AFZA, RV60AFZZ, MV50AFZ1 senza occorrenze (08-other-exit-includes-grep.json). Nessuna modifica a oggetto SAP legata a ZNOVA trovata → nessun D da modifica.
2. **Strada:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
3. **Livello raggiungibile (Removed):** ritiro (candidato). Se serve il controllo: A con la BAdI rilasciata SD_SLS_CHECK_BEFORE_SAVE (released A on-premise, ES_SD_SLS_EXTEND) e I_Customer.OrderIsBlockedForCustomer
4. **Candidato al ritiro:** Segnali di non uso: nessun chiamante statico (07-usages: FUNC-Z_NOVA_SD_CHECK_ORDER.json); la user exit MV45AFZZ che il commento indica non lo chiama (letta sul sistema il 2026-12-10); versione unica 2026-11-20; nessun dato SCMON/SUSG. Limite: la ricerca nel sorgente non è supportata dal backend (SADT_REST 020), quindi chiamate da altre modifiche non sono escluse. Ipotesi (da verificare): lo standard SD blocca già la creazione dell'ordine per un cliente con blocco ordini; l'avviso del modulo avrebbe senso solo se la regola serve in modalità «solo avviso».
5. **Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.
- **Dopo la revisione:** candidato al ritiro invariato, con segnali deboli. Segnali specifici veri: la user exit MV45AFZZ non lo chiama (letta sul sistema); la ricerca nel sorgente non è supportata, altri chiamanti non esclusi.
- **Dopo la revisione:** candidato al ritiro con segnali deboli esplicitati; l'elenco dei candidati è un'ipotesi da verificare nel decommissioning.
- **Dopo la revisione:** oggetto nel piano dello strumento dell'analisi: nessuna conseguenza su livello e strada; riguarda solo i dati d'uso.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto Ritirato (candidato) → livello dopo la revisione Ritirato (candidato al decommissioning; se mantenuto: A (da confermare: stato di rilascio della BAdI SD_SLS_CHECK_BEFORE_SAVE non letto)).**

1. La risposta riguarda il ritiro: segnale di non uso, non prova.
2. Se mantenuto: la lettura (KNA1-AUFSD) ha il successore rilasciato; il punto di estensione rilasciato per il controllo prima del salvataggio non è stato verificato (lettura rifiutata).

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | letto nel DDL (09-followup/fields-all.md) |
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core raggiunto più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze e prerequisiti, più sostenibile negli upgrade, costo minore). Nessun peso: la classifica è ordinale, la prima è la firstOption. Ogni punteggio ha la sua fonte, altrimenti è «ipotesi».

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |
| — | STANDARD (back to standard) | non punteggiato: nessuna funzione standard identificata | | | | | | |
| — | RETIRE (ritiro) | senza punteggio: candidata alla verifica nel programma di decommissioning | | | | | | |

**Fonti dei punteggi** (le sezioni citate sono di questo dossier):

- **Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A)**
  - Livello = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (sezione Cosa dice SAP)
  - Impegno = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (35 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 4 — ipotesi da confermare
  - Impatto business = 4 — ipotesi da confermare
  - Dipendenze = 3 — ipotesi da confermare (dipendenze del codice: sezione Codice e where-used)
  - Sostenibilità upgrade = 5 — ipotesi da confermare (il valore segue il rilascio dei successori letto sul sistema: sezione Cosa dice SAP)
  - Costo = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (35 righe) e dipendenze (sezione Codice e where-used)

- **Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP)**
  - Livello = 4 — ipotesi da confermare (A su BTP richiederebbe prova di proprietà dati, consistenza, identità, ciclo di vita: non provata)
  - Impegno = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (35 righe) e dipendenze (sezione Codice e where-used)
  - Rischio = 2 — ipotesi da confermare
  - Impatto business = 2 — ipotesi da confermare
  - Dipendenze = 1 — ipotesi da confermare (nuova app, connessione e identità)
  - Sostenibilità upgrade = 4 — ipotesi da confermare
  - Costo = 1 — ipotesi da confermare: ipotesi dell'analisi su dimensione (35 righe) e dipendenze (sezione Codice e where-used)

**Strade:**
- **On-stack ai livelli possibili:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A).
- **Side-by-side su SAP BTP:** Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP): punteggiata solo come ipotesi; nessun segnale la richiede (nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Back to standard:** nessuna funzione SAP (app, transazione o processo, con release e fonte) identificata che copra il bisogno: non punteggiato.
- **Ritiro:** candidato alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino); senza punteggio.

**Perché la prima batte la seconda:** Riscrittura in ABAP Cloud su viste e BDEF rilasciati (ON_STACK_LEVEL_A) è prima di Estensione separata su SAP BTP (ABAP environment o CAP) (SIDE_BY_SIDE_BTP) (ordine della stima): vince su Livello, Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo. I punteggi sono ipotesi dell'analisi, tranne il livello, che viene dallo stato di rilascio letto sul sistema. 

**Cosa cambierebbe la classifica:** Se la verifica d'uso smentisce i segnali di non uso, la strada diventa la riscrittura on-stack; se il pacchetto ABAP Cloud non viene approvato (D_ABAP_CLOUD_TARGET), il livello A non è raggiungibile e restano B o C.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ANY_TO_REMOVED — livello C → ritiro (Removed), percorso `ANY_TO_REMOVED`.
- **Impegno:** 1–3 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K7 · Candidati al ritiro (decommissioning).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Retirement (0,5–5)»: modulo di 35 righe che dichiara di essere chiamato da USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ), che non lo chiama: va verificato il punto di contatto con la modifica (ricerca nel sorgente non supportata) prima della cancellazione.
- **Se il ritiro non fosse confermato** (livello se mantenuta: A): impegno indicativo 3–8 giorni persona, non nel totale del programma.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_USAGE_DATA).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ON_STACK_LEVEL_A` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati | 5 | 3 | 4 | 4 | 3 | 5 | 3 |
| 2 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

**Fonti dei punteggi:**
- Punteggi invariati rispetto alla stima (tabella sopra). Fonti: Livello — Cosa dice SAP: stato di rilascio dei successori letto sul sistema (05-successors, 09-followup e, dove citato, CC_POTENTIAL_REVIEW), confermato da questa revisione; Impegno, Rischio, Impatto business, Dipendenze, Sostenibilità upgrade, Costo — ipotesi (invariati dalla stima CR_ESTIMATE).
- **Back to standard:** non punteggiato — nessuna funzione SAP (app o transazione, release e fonte letta) che copra il bisogno è stata identificata.
- **Ritiro:** mai punteggiato. Resta la prima strada (candidato al decommissioning); la riscrittura è l'alternativa se il ritiro non è confermato.


## Alternative scartate (e perché)

- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

Alternative scartate nel registro (objects.json): Se il decommissioning non conferma il non uso: ON_STACK_LEVEL_A. Scartate: STANDARD_FIRST (parità non provata), KEY_USER (nessun punto di estensione), SIDE_BY_SIDE_BTP (nessun requisito), WRAPPER/B (nessuna classic API per i tocchi C).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Riscrittura (se mantenuto) su un punto di estensione rilasciato: alternativa.


## Decisione comune

- **D_USAGE_DATA — Dati d'uso per confermare i candidati al ritiro** (stato OPEN; decide: Basis (raccolta) e responsabili di processo (conferma uso))
  - Domanda: Senza SCMON/SUSG nessun candidato al ritiro è provato. Si attivano la raccolta d'uso in produzione e il confronto prima del decommissioning?
  - Raccomandazione: ACTIVATE_SUSG, poi decommissioning con quarantena; mai ritiro sulla sola assenza di dati.
- Non è un caso singolo: dopo le decisioni sopra l'unità entra in una wave del programma.
- **Nota dopo la revisione:** l'unità è nel piano di uno strumento dell'analisi che la esegue dinamicamente; per i dati d'uso vale D_USAGE_DATA (stato OPEN, decide: Basis e responsabili di processo): escludere dall'analisi d'uso i job NOVA_USAGE_* e l'utente di prova. L'unità non è tra quelle elencate nella decisione (non è un candidato al ritiro).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_USAGE_DATA.
- Candidato al ritiro: va al programma di decommissioning (D_USAGE_DATA), non a una wave di riscrittura.


## Dubbi

- Ricerca nel sorgente per chiamanti nelle modifiche del cliente (non supportata). Servirebbe: servirebbe un backend con ricerca nel sorgente (SADT_REST 020 non la supporta) o la lettura dei programmi del cliente che potrebbero chiamarlo.
- Comportamento standard sul blocco ordini cliente (fonte non letta). Servirebbe: servirebbe la documentazione SAP sul blocco ordini cliente e la conferma del responsabile vendite.
- SUSG. Servirebbe: attivare SCMON/SUSG in produzione (D_USAGE_DATA) e rifare l'analisi d'uso.
- ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati (ATC_NO_OBJECTS_PROCESSED): rilievi sconosciuti, livello di partenza provvisorio; serve un ATC riuscito. Servirebbe: un ATC riuscito (SAP non ha processato oggetti con la variante).
- Dati d'uso (SCMON/SUSG non attivi): utenti e frequenza non noti. Servirebbe: attivare SCMON/SUSG in produzione.
- Owner di business non noto. Servirebbe: la risposta del responsabile di processo.

Per le persone: confermare con il responsabile di processo che il report o la funzione sono ancora usati e da chi; confermare con Basis l'attivazione di SCMON/SUSG in produzione.
- **Dopo la revisione:** Segnali di non uso deboli e non discriminanti (vedi la correzione dopo la revisione): il candidato al ritiro è un'ipotesi da verificare.
- **Dopo la revisione:** Uso reale non valutabile: oggetto nel piano di uno strumento dell'analisi (vedi «Codice e where-used»).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Stato della BAdI SD_SLS_CHECK_BEFORE_SAVE (solo se mantenuto).


## Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | letto nel DDL (09-followup/fields-all.md) |
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | letto nel DDL (09-followup/fields-all.md) |
