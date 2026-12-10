# Unità OB_MIGRATION_1999 — Mappatura dei numeri cliente della migrazione 1999

| | |
|---|---|
| Unità | OB_MIGRATION_1999 |
| Oggetti | PROG ZNOVA_OB_MIGRATION_1999 |
| Package | ZNOVA_OBSOLETE |
| Livello oggi → raggiungibile | C → Removed |
| Dettaglio del livello | ritiro (candidato); se mantenuto: A con I_Customer (AddressSearchTerm1: semantica da confermare) |
| Strada | ANY_TO_REMOVED (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA |
| Prima opzione (firstOption) | ANY_TO_REMOVED |
| Stato nel registro | nessuno (lo decide il percorso) |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto Ritirato (candidato) → dopo la revisione **Ritirato (candidato al decommissioning; se mantenuto: A (semantica AddressSearchTerm1 da confermare))** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_OBSOLETE.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Mappatura numeri cliente dalla migrazione 1999 (R/3 4.5B, AS/400): cerca il cliente per vecchio numero nel campo SORTL con SQL nativo su KNA1.
- **Processo di business, uso e impatti:** Processo: migrazione dati da AS/400 a R/3 4.5B (1999). Il report cerca il cliente per vecchio numero nel campo SORTL con SQL nativo su KNA1. Chi lo usava: non noto. Impatto: lettura sola.
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG.
- **Segnali di non uso (non prova):** Segnali di non uso: intestazione «1999-10-04 data migration R/3 4.5B»; nessun chiamante; versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_MIGRATION_1999.json); nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.
- **Segnali di non uso — correzione dopo la revisione:** i segnali sono DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Resta un'ipotesi da verificare nel decommissioning, non un esito. Segnali specifici veri: scopo «data migration R/3 4.5B» (migrazione una tantum, 1999) nel commento.

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** 32 righe. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_obsolete/):**
  - PROG ZNOVA_OB_MIGRATION_1999: znova_ob_migration_1999.prog.abap (32 righe)
- **Tabelle e oggetti SAP toccati:** KNA1 (EXEC SQL, righe 24-28)
- **Touchpoint (stato di rilascio):** EXEC SQL su KNA1: C + istruzione critica.
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Nessuno. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | letto nel DDL (09-followup/fields-all.md) |
| KNA1-SORTL | I_Customer.AddressSearchTerm1 (semantica da confermare) | letto nel DDL (09-followup/fields-all.md) |
| KNA1-NAME1 | I_Customer.CustomerName (o OrganizationBPName1) | letto nel DDL (09-followup/fields-all.md) |

## Cosa dice SAP

- **[CR] KNA1, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_Customer. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.** — fonte: riferimento nella voce. Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili). Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] I_Customer — C0 e C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: Customer, CustomerName, AddressSearchTerm1. Perché conta per l'unità: successore di KNA1.
- **[GUIDE] SAP Custom Code Migration Guide for SAP S/4HANA 2025.000 (help.sap.com, PDF 2025-10-08) e learning.sap.com «Collecting Usage Data for Custom Code»** — fonte: letto il 2026-12-10 (solo snippet di ricerca: il PDF non è stato aperto). Estratto: Lo scope del custom code si basa su dati d'uso (SUSG, oppure Solution Manager 7.2 SP8+); SAP raccomanda di attivare SUSG in produzione; l'app Custom Code Migration può generare il trasporto di cancellazione. Perché conta per l'unità: senza dati d'uso non c'è prova di non uso: il ritiro si decide con lo scope, non dall'assenza di dati.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- Nessuna nuova fonte SAP per questa unità in questo passo: le fonti sopra restano valide e bastano alla risposta.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** nessun messaggio. Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** EXEC SQL su KNA1; candidato al ritiro.
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** EXEC SQL su KNA1 (istruzione critica) e SELECT su tabella non rilasciata: I_Customer.
- **EXEC SQL in sola lettura:** C provvisorio; in ABAP Cloud EXEC SQL è vietato (Critical Statements): se l'ATC lo classifica D l'unità passa a D (volumi da confermare con un ATC riuscito). Righe corrette: r. 20–25 (non 24–28).

## Ragionamento

- **Livello di partenza — evidenza:** EXEC SQL su KNA1 (r. 24–28) [**superato:** righe corrette r. 20–25 (non 24–28)] e SELECT su KNA1: KNA1 C1 NOT_TO_BE_RELEASED, successore I_Customer; SQL nativo istruzione critica (livello non verificato). Provvisorio C.
- **Strada — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Segnali di non uso:** Segnali di non uso: intestazione «1999-10-04 data migration R/3 4.5B»; nessun chiamante; versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_MIGRATION_1999.json); nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.
- **Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è Removed e la strada è ANY_TO_REMOVED. Il ritiro è un candidato alla verifica nel programma di decommissioning: i segnali di non uso non sono una prova e nessun dato d'uso (SCMON/SUSG) è disponibile.
- **Dopo la revisione:** livello C provvisorio per EXEC SQL in lettura (potrebbe risultare D con l'ATC); righe corrette r. 20–25 (non 24–28).
- **Dopo la revisione:** candidato al ritiro con segnali deboli esplicitati; l'elenco dei candidati è un'ipotesi da verificare nel decommissioning.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto Ritirato (candidato) → livello dopo la revisione Ritirato (candidato al decommissioning; se mantenuto: A (semantica AddressSearchTerm1 da confermare)).**

1. La risposta riguarda il ritiro: il candidato resta un segnale di non uso (nessun dato SCMON/SUSG), da verificare nel programma di decommissioning con quarantena e ripristino (D_USAGE_DATA); non è un ritiro provato.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | letto nel DDL (09-followup/fields-all.md) |
| KNA1-SORTL | I_Customer.AddressSearchTerm1 (semantica da confermare) | letto nel DDL (09-followup/fields-all.md) |
| KNA1-NAME1 | I_Customer.CustomerName (o OrganizationBPName1) | letto nel DDL (09-followup/fields-all.md) |

**Vuoti reali dopo la lettura:** nessuno.


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ANY_TO_REMOVED** — Ritiro (senza punteggio) | — | — | — | — | — | — | — |
| 2 | **ON_STACK_LEVEL_A_ABAP2UI5** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 3 | **ON_STACK_LEVEL_A_RAP_FIORI** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 4 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A_ABAP2UI5**
  - Livello Clean Core raggiunto = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 5 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 4 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 3 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 2 — fatto: installazione Basis per la produzione
  - Sostenibilità negli upgrade = 3 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Costo = 5 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
- **ON_STACK_LEVEL_A_RAP_FIORI**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 3 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Rischio = 3 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (32 righe) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
  - Costo = 3 — ipotesi dell'analisi su dimensione (32 righe) e dipendenze (ipotesi da confermare)
- **SIDE_BY_SIDE_BTP**
  - Livello Clean Core raggiunto = 4 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Impegno = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Rischio = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Impatto sul business = 2 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Dipendenze e prerequisiti = 1 — ipotesi da confermare: ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema
  - Sostenibilità negli upgrade = 4 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)
  - Costo = 1 — ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema (ipotesi da confermare)

Strade non punteggiate:
- **ANY_TO_REMOVED (ritiro):** senza punteggio, candidato alla verifica nel programma di decommissioning (verifica d'uso, quarantena, ripristino). Segnali di non uso: vedi «Analisi funzionale». Nessun dato d'uso lo prova.
- **STANDARD_FIRST (back to standard):** nessuna funzione standard identificata con app, transazione o processo, release e fonte SAP: non punteggiato.

### Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

- **Scelta primaria stimata:** ANY_TO_REMOVED — livello C → ritiro (Removed), percorso `ANY_TO_REMOVED`.
- **Impegno:** 0,5–2 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** media — successori letti e mappa dei campi senza lacune note; resta provvisorio il livello di oggi (ATC 0 oggetti processati) e manca l'uso reale.
- **Cluster:** K7 · Candidati al ritiro (decommissioning).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Retirement (0,5–5)»: report di 32 righe della migrazione 1999 (EXEC SQL su KNA1): conferma d'uso, approvazione, quarantena e cancellazione.
- **Se il ritiro non fosse confermato** (livello se mantenuta: A): impegno indicativo 3–5 giorni persona, non nel totale del programma.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_USAGE_DATA).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ANY_TO_REMOVED` — Ritiro (senza punteggio) | non punteggiato | | | | | | |
| 2 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 5 | 4 | 3 | 2 | 3 | 5 |
| 3 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 3 | 3 | 4 | 3 | 5 | 3 |
| 4 | `SIDE_BY_SIDE_BTP` — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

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
- **Riscrittura on-stack:** non scartata: resta il piano di riserva, subordinato all'esito della verifica d'uso.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Riscrittura (se mantenuto).


## Decisione comune

- **D_USAGE_DATA — Dati d'uso per confermare i candidati al ritiro** (stato OPEN; decide: Basis (raccolta) e responsabili di processo (conferma uso)). Domanda: Senza SCMON/SUSG nessun candidato al ritiro è provato. Si attivano la raccolta d'uso in produzione e il confronto prima del decommissioning? Raccomandazione: ACTIVATE_SUSG, poi decommissioning con quarantena; mai ritiro sulla sola assenza di dati.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_USAGE_DATA.
- Candidato al ritiro: va al programma di decommissioning (D_USAGE_DATA), non a una wave di riscrittura.


## Dubbi

- SUSG.
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Livello C provvisorio: l'ATC potrebbe classificare EXEC SQL come D.
- **Dopo la revisione:** Segnali di non uso deboli e non discriminanti (vedi la correzione dopo la revisione): il candidato al ritiro è un'ipotesi da verificare.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Semantica di KNA1-SORTL contro AddressSearchTerm1 (solo se mantenuto).

