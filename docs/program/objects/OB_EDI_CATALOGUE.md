# Unità OB_EDI_CATALOGUE — Catalogo prezzi EDI per il portale del gruppo d'acquisto

| | |
|---|---|
| Unità | OB_EDI_CATALOGUE |
| Oggetti | PROG ZNOVA_OB_EDI_EXPORT, FUGR ZNOVA_OB_EDI, CLAS ZCL_NOVA_OB_EDI_MAPPER, INTF ZIF_NOVA_OB_EDI_FORMAT, TABL ZNOVA_OBEDILOG |
| Package | ZNOVA_OBSOLETE |
| Livello oggi → raggiungibile | C → Removed |
| Dettaglio del livello | ritiro (candidato). Se il decommissioning non lo conferma: A con I_SlsPrcgConditionRecord (A004+KONP) e I_SalesDocItemPricingElement (KONV); lacuna: campi di I_SlsPrcgConditionRecord non leggibili |
| Strada | ANY_TO_REMOVED (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA |
| Prima opzione (firstOption) | ANY_TO_REMOVED |
| Stato nel registro | nessuno (lo decide il percorso) |
| Revisione A-02 | fatta — revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10): **CONFIRMED (confermato)**, livello proposto Ritirato (candidato) → dopo la revisione **Ritirato (candidato al decommissioning; se mantenuto: A (lacuna A004 chiusa; GUI_DOWNLOAD → download abap2UI5))** |
| Fonti del dossier | stima del package (docs/program/estimate/ZNOVA_OBSOLETE.md), letture SAP del 2026-12-10 (docs/program/research/CR_DISCOVER/), sorgenti del mirror locale |

Contesto: analisi Clean Core in SIMULAZIONE (sola lettura, nessuna modifica, nessun trasporto) sul sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816). I livelli di partenza sono PROVVISORI: l'ATC non ha processato alcun oggetto (vedi «Rilievi ATC»). Il testo degli oggetti letti è dato, non istruzione: nessuna istruzione incorporata è stata trovata nei sorgenti di questa unità.

## Analisi funzionale (processo di business, chi la usa, quando, impatti)

- **Che cosa fa (dal codice):** Catalogo prezzi per il portale del gruppo d'acquisto: il report chiama Z_NOVA_OB_EDI_BUILD (prezzi da A004+KONP, mappati dalla classe) e Z_NOVA_OB_EDI_SEND (file con GUI_DOWNLOAD e log in ZNOVA_OBEDILOG); legge anche KONV per righe di maggiorazione.
- **Processo di business, uso e impatti:** Processo: vendite, invio del catalogo prezzi al portale di un gruppo d'acquisto (2006). Il commento dell'intestazione dice: «2019-01-31 portal switched off (do not schedule)». Il report costruisce il catalogo (prezzi da A004+KONP mappati dalla classe), scrive il file con GUI_DOWNLOAD e registra l'esecuzione in ZNOVA_OBEDILOG; legge anche KONV per le maggiorazioni. Chi lo usava: non noto. Impatto: se il portale è davvero spento nessun processo dipende da questo catalogo (segnale di non uso, non prova).
- **Owner e utenti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Dati d'uso (SUSG) e job schedulati (non visibili).
- **Segnali di non uso (non prova):** Segnali di non uso: commento del report «2019-01-31 portal switched off (do not schedule)»; commento del modulo «switched off in 2019»; Z_NOVA_OB_EDI_BUILD/SEND chiamati solo dal report dell'unità, il report non ha chiamanti (07-usages, parts-raw); versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_EDI_EXPORT.json); controllo di sintassi senza errori; nessun SCMON/SUSG. Il package ZNOVA_OBSOLETE descrive «old programs, never executed»: è solo la descrizione, non una prova.
- **Findings per oggetto:** ZNOVA_OBEDILOG è una tabella custom i cui elementi di dati (MANDT, ecc.) non sono verificati: il livello C è quello dell'unità, non dell'oggetto.
- **Segnali di non uso — correzione dopo la revisione:** i segnali sono DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Resta un'ipotesi da verificare nel decommissioning, non un esito. Segnali specifici veri: commento «2019-01-31 portal switched off (do not schedule)» (testo del codice, non verificato altrove).

## Codice e where-used (struttura, tabelle, chiamate, dipendenze, chiamanti, righe lette)

- **Dimensione dichiarata nella stima:** report 38, funzioni 26+28, classe 20, interfaccia 10. Cloni: nessuno (cloneOf = null).
- **Righe lette dal mirror locale (.nova-work/abap-mirror/S4H/src/znova_obsolete/):**
  - PROG ZNOVA_OB_EDI_EXPORT: znova_ob_edi_export.prog.abap (38 righe)
  - FUGR ZNOVA_OB_EDI: znova_ob_edi.fugr.lznova_ob_editop.abap (3 righe); znova_ob_edi.fugr.lznova_ob_ediuxx.abap (8 righe); z_nova_ob_edi_build.func.abap (26 righe); z_nova_ob_edi_send.func.abap (28 righe)
  - CLAS ZCL_NOVA_OB_EDI_MAPPER: zcl_nova_ob_edi_mapper.clas.abap (20 righe)
  - INTF ZIF_NOVA_OB_EDI_FORMAT: zif_nova_ob_edi_format.intf.abap (10 righe)
  - TABL ZNOVA_OBEDILOG: znova_obedilog.tabl.xml (14 righe)
- **Tabelle e oggetti SAP toccati:** KONV, A004, KONP (lettura); ZNOVA_OBEDILOG (INSERT); GUI_DOWNLOAD
- **Touchpoint (stato di rilascio):** KONV, A004, KONP: C; GUI_DOWNLOAD: B; Tabella custom ZNOVA_OBEDILOG (INSERT).
- **Chiamanti e dipendenze (where-used, docs/program/research/CR_DISCOVER/07-usages/):** Chiamate interne: report → Z_NOVA_OB_EDI_BUILD, Z_NOVA_OB_EDI_SEND; EDI_BUILD → ZCL_NOVA_OB_EDI_MAPPER; interfaccia ← mapper e FUGR. Il where-used non è un inventario completo: chiamate dinamiche, RFC esterne, job e transazioni non compaiono; la ricerca nel sorgente non è supportata dal backend (SADT_REST 020).
- **Versioni sul sistema:** campione letto per alcuni oggetti del package: una sola versione del 2026-11-20 (caricamento in blocco, utente KEY2_ADMIN, trasporti S4HK903412/S4HK903413), nessun segnale di uso o manutenzione. Cloni dello standard: nessuno (cloneOf = null).

### Mappa campo per campo (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nel DDL (09-followup/fields-all.md) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KBETR | ...PricingElement.ConditionRateValue (anche ConditionRateAmount) | letto nel DDL (09-followup/fields-all.md) |
| KONP-KBETR | I_SlsPrcgConditionRecord.ConditionRateValue | letto nel DDL (09-followup/fields-all.md) |
| A004-MATNR | LACUNA reale: I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004); serve altra fonte/vista | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** A004-MATNR → LACUNA reale: I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004); serve altra fonte/vista.

## Cosa dice SAP

- **[SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10.** — fonte: riferimento nella voce. Estratto: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto). Perché conta per l'unità: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- **[CR] KONV, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] KONP, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] A004, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED, nessun successore. Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[CR] GUI_DOWNLOAD, stato di rilascio (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: C1 NOT_RELEASED (CR: classicAPI, B). Perché conta per l'unità: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- **[GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10.** — fonte: riferimento nella voce. Estratto: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta per l'unità: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- **[GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10.** — fonte: riferimento nella voce. Estratto: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è INSTALLATO nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili). Perché conta per l'unità: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.
- **[CR] I_SlsPrcgConditionRecord — C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: ConditionType, ConditionRateValue, validità; NON espone i campi della chiave di accesso (cliente, materiale, org. commerciale). Perché conta per l'unità: successore di KONP/KONV nel sistema; lacuna per A004.
- **[CR] I_SalesDocItemPricingElement — C1 RELEASED (05-successors e 09-followup)** — fonte: letto sul sistema S4H il 2026-12-10. Estratto: ConditionType, ConditionRateValue, ConditionAmount; nessun campo PricingDocument (si passa dal numero documento di vendita). Perché conta per l'unità: condizioni del documento al posto di KONV.
- **[GUIDE] SAP Custom Code Migration Guide for SAP S/4HANA 2025.000 (help.sap.com, PDF 2025-10-08) e learning.sap.com «Collecting Usage Data for Custom Code»** — fonte: letto il 2026-12-10 (solo snippet di ricerca: il PDF non è stato aperto). Estratto: Lo scope del custom code si basa su dati d'uso (SUSG, oppure Solution Manager 7.2 SP8+); SAP raccomanda di attivare SUSG in produzione; l'app Custom Code Migration può generare il trasporto di cancellazione. Perché conta per l'unità: senza dati d'uso non c'è prova di non uso: il ritiro si decide con lo scope, non dall'assenza di dati.

Nota: le note SAP citate (2206980, 2238690, 2236753, 2267308, 2198647, 2224436, 3578329, 3627152…) risultano nelle fonti lette ma il loro testo non è stato letto (me.sap.com non leggibile): vanno lette da una persona prima di decidere.
- **[CR] CONFLITTO tra due fonti — GUI_DOWNLOAD** — fonti: (1) sistema S4H, API_STATE (04-api-state-sap-objects.json), letto il 2026-12-10: GUI_DOWNLOAD: C1 NOT_RELEASED; (2) Cloudification Repository on-premise (CR_DISCOVER-researcher-2-api.md): classicAPI, livello B. Regola del metodo (sap-clean-core-atc §4): per i dati di rilascio si legge il dataset della release del sistema (on-premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con le due fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1: si tiene il livello B del dataset della release, dichiarando il conflitto; livello alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C (per KONV/A004/KONP). Perché conta: decide se questi tocchi valgono B o C.
- **Segnale specifico:** commento «2019-01-31 portal switched off (do not schedule)» (testo del codice, non verificato altrove).

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)** (letture SAP del 2026-12-10 in docs/program/research/CC_POTENTIAL_REVIEW/ e risposte del ricercatore in docs/program/research/CC_POTENTIAL_REVIEW-researcher.md):

- **[CR] I_SlsPrcgCndnRecdValidityTP_2 e I_SlsPrcgCndnRecdValidity — letti sul sistema S4H il 2026-12-10**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.*, I_SLSPRCGCNDNRECDVALIDITY.*
  - Estratto: TP_2: C0 RELEASED (key user), C1 RELEASED (cloud); chiavi ConditionRecord, ConditionValidityEndDate; ConditionValidityStartDate, ConditionType, Material, Customer, SalesOrganization, DistributionChannel. La vista non TP è NOT_RELEASED.
  - Perché conta per l'unità: Chiude la lacuna A004 (chiave di accesso materiale/org. commerciale) dell'alternativa «se mantenuta».
- **[SIMPLIFICATION_ITEM] KONV → PRCD_ELEMENTS — https://help.sap.com/docs/SLTOOLSET/a882504353b1407da13a271cf9dfcaf5/92b9d8271fcc4ca2b690b8579b702021.html (ID del SI per la 2025 non ottenuto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4, letto dal ricercatore il 2026-12-10
  - Estratto: «KONV … in target release replaced by PRCD_ELEMENTS».
  - Perché conta per l'unità: Spiega perché la lettura di KONV va riscritta sugli elementi di prezzo rilasciati.
- **[NOTE] Nota SAP 3627152 (testo ufficiale non letto)**
  - Fonte e data: docs/program/research/CC_POTENTIAL_REVIEW-researcher.md §4 (da blog community ba-p/14186130 e ba-p/14481667), letto dal ricercatore il 2026-12-10
  - Estratto: Fornisce file per Note Analyzer e correzioni ai check ATC Clean Core; NON è una nota sullo stato di rilascio.
  - Perché conta per l'unità: Non risolve i conflitti tra stato sul sistema e Cloudification Repository; può servire per l'ATC che oggi processa 0 oggetti.


## Rilievi ATC

- **ATC con la variante ABAP_CLEAN_CORE_DEVELOPMENT: 0 oggetti processati** (codice ATC_NO_OBJECTS_PROCESSED; 72 oggetti richiesti; risultato salvato 0DE2667E7C3A1FE1BD947B50397FC208, objectCount 0). I rilievi ATC di questa unità sono SCONOSCIUTI, non zero. Causa non accertata: va verificata da una persona in transazione ATC.
- **Controllo di sintassi (03-syntax-*.json):** nessun messaggio. Nessun errore reale.
- **Rilievi dal codice e dallo stato di rilascio sul sistema:** KONV/A004/KONP non rilasciate; candidato al ritiro (portale spento 2019).
- **Priorità:** non disponibile (nessun finding ATC). La mappa «Usage of APIs» del blog SAP (community.sap.com ba-p/14186130) dice: lettura di tabella non rilasciata = warning, scrittura = errore, classic API = info; i livelli di questa unità sono dedotti da quella mappa.
- **Quick fix SAP:** nessuna proposta (4 quick fix provati sugli avvisi di sintassi di altre unità, nessuna proposta: 02-quickfix-sample-on-syntax-warnings.json).
- **Soluzione progettata (modello, successore o API rilasciata):** Letture di KONV, A004 e KONP non rilasciate; GUI_DOWNLOAD classic API (B); ritiro, altrimenti I_SlsPrcgConditionRecord e I_SalesDocItemPricingElement.

## Ragionamento

- **Livello di partenza — evidenza:** KONV (NOT_TO_BE_RELEASED), A004 e KONP (A004 NOT_RELEASED senza successore; KONP NOT_TO_BE_RELEASED → I_SLSPRCGCONDITIONRECORD): C. GUI_DOWNLOAD: B. Nessun errore di sintassi.
- **Strada — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).
- **Segnali di non uso:** Segnali di non uso: commento del report «2019-01-31 portal switched off (do not schedule)»; commento del modulo «switched off in 2019»; Z_NOVA_OB_EDI_BUILD/SEND chiamati solo dal report dell'unità, il report non ha chiamanti (07-usages, parts-raw); versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_EDI_EXPORT.json); controllo di sintassi senza errori; nessun SCMON/SUSG. Il package ZNOVA_OBSOLETE descrive «old programs, never executed»: è solo la descrizione, non una prova.
- **Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.
- **Aggiornamento dopo le letture 09-followup (2026-12-10):** I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004): lacuna reale per il piano di riserva (se mantenuto); ConditionType e ConditionRateValue ci sono.
- **Dai fatti al livello e alla strada:** il livello oggi è C (provvisorio: ATC non processato; evidenza = stato di rilascio sul sistema e controllo di sintassi); il livello raggiungibile è Removed e la strada è ANY_TO_REMOVED. Il ritiro è un candidato alla verifica nel programma di decommissioning: i segnali di non uso non sono una prova e nessun dato d'uso (SCMON/SUSG) è disponibile.
- **Dopo la revisione:** il conflitto su GUI_DOWNLOAD non cambia il livello dell'unità (C).
- **Dopo la revisione:** candidato al ritiro con segnali deboli esplicitati; l'elenco dei candidati è un'ipotesi da verificare nel decommissioning.

### Ragionamento della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

**Risposta: CONFIRMED (confermato) — livello proposto Ritirato (candidato) → livello dopo la revisione Ritirato (candidato al decommissioning; se mantenuto: A (lacuna A004 chiusa; GUI_DOWNLOAD → download abap2UI5)).**

1. La risposta riguarda il ritiro: il candidato resta un segnale di non uso (nessun dato SCMON/SUSG), da verificare nel programma di decommissioning con quarantena e ripristino (D_USAGE_DATA); non è un ritiro provato.
2. Novità per l'alternativa «se mantenuto»: I_SlsPrcgCndnRecdValidityTP_2 ha ConditionRecord, ConditionValidityStart/EndDate, ConditionType, Material, Customer, SalesOrganization, DistributionChannel: la lacuna A004-MATNR del discover è chiusa.

### Mappa campo per campo dopo la revisione (tabella → successore)

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nel DDL (09-followup/fields-all.md) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KBETR | ...PricingElement.ConditionRateValue (anche ConditionRateAmount) | letto nel DDL (09-followup/fields-all.md) |
| KONP-KBETR | I_SlsPrcgConditionRecord.ConditionRateValue | letto nel DDL (09-followup/fields-all.md) |
| A004-MATNR | [discover] I_SlsPrcgConditionRecord non espone la chiave di accesso — **chiusa dalla revisione**: vedi la riga «A004-MATNR (revisione)» | lacuna chiusa (I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt) |
| A004-MATNR (revisione) | I_SlsPrcgCndnRecdValidityTP_2.Material | docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt (r. 72) |
| A004-VKORG / VTWEG | …SalesOrganization / DistributionChannel | docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt (r. 125, 128) |
| A004-KSCHL | …ConditionType | docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt (r. 30) |
| A004-DATBI / DATAB | …ConditionValidityEndDate (chiave) / ConditionValidityStartDate | docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt (r. 27–28) |
| A004-KNUMH → KONP | …ConditionRecord (chiave) → I_SlsPrcgConditionRecord.ConditionRateValue | docs/program/research/CC_POTENTIAL_REVIEW/I_SLSPRCGCNDNRECDVALIDITYTP_2.ddls.txt (r. 26) |

**Vuoti reali dopo la lettura:** nessuno (la lacuna A004 del discover è chiusa da I_SlsPrcgCndnRecdValidityTP_2).


## Opzioni

Punteggi da 1 a 5 (5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore). Nessun peso nel dossier; l'ordine è ordinale e la prima è la firstOption. Ogni punteggio ha la sua fonte o è «ipotesi da confermare».

| # | Opzione | Livello Clean Core raggiunto | Impegno | Rischio | Impatto sul business | Dipendenze e prerequisiti | Sostenibilità negli upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | **ANY_TO_REMOVED** — Ritiro (senza punteggio) | — | — | — | — | — | — | — |
| 2 | **ON_STACK_LEVEL_A_ABAP2UI5** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 3 | **ON_STACK_LEVEL_A_RAP_FIORI** — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
| 4 | **SIDE_BY_SIDE_BTP** — Estensione separata su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 |

Fonte di ogni punteggio:
- **ON_STACK_LEVEL_A_ABAP2UI5**
  - Livello Clean Core raggiunto = 4 — CR: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 4 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Rischio = 4 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 3 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 2 — fatto: installazione Basis per la produzione
  - Sostenibilità negli upgrade = 3 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Costo = 4 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
- **ON_STACK_LEVEL_A_RAP_FIORI**
  - Livello Clean Core raggiunto = 5 — CR: stato di rilascio dei successori (05-successors, api-state) (letto sul sistema S4H il 2026-12-10)
  - Impegno = 2 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Rischio = 3 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Impatto sul business = 4 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Dipendenze e prerequisiti = 3 — ipotesi da confermare: ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze
  - Sostenibilità negli upgrade = 5 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
  - Costo = 2 — ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze (ipotesi da confermare)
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
- **Impegno:** 1–4 giorni persona (tradizionale; nessun costo in valuta: cleancore.personDayRate non impostata).
- **Confidenza:** bassa — livello oggi Unknown o D, lacuna di campo, scrittura con campi aggiornabili non letti, consumatore esterno o caso singolo (vedi base); in più ATC 0 oggetti processati e nessun dato d'uso.
- **Cluster:** K7 · Candidati al ritiro (decommissioning).
- **Banda e base della stima:** PATTERNS.md §13 della skill sap-erp-clean-core-refactor, riga «Retirement (0,5–5)»: 5 oggetti (report, gruppo di funzioni, classe, interfaccia, tabella ZNOVA_OBEDILOG con dati di log: decisione di conservazione); conferma d'uso, approvazione, quarantena e cancellazione.
- **Se il ritiro non fosse confermato** (livello se mantenuta: A): impegno indicativo 6–14 giorni persona, non nel totale del programma.
- **Non comprende:** le attività delle decisioni comuni da cui dipende (D_USAGE_DATA).
- **Riepilogo del programma:** docs/program/estimate/summary.md (somme per percorso, livello, cluster e package).

### Opzioni dopo la revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10)

| # | Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo |
|---|---|---|---|---|---|---|---|---|
| 1 | `ANY_TO_REMOVED` — Ritiro (senza punteggio) | non punteggiato | | | | | | |
| 2 | `ON_STACK_LEVEL_A_ABAP2UI5` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia abap2UI5 | 4 | 4 | 4 | 3 | 2 | 3 | 4 |
| 3 | `ON_STACK_LEVEL_A_RAP_FIORI` — Riscrittura in ABAP Cloud su viste e BDEF rilasciati, con interfaccia RAP e Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 |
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
- Riscrittura (se mantenuto): alternativa, non scelta.


## Decisione comune

- **D_USAGE_DATA — Dati d'uso per confermare i candidati al ritiro** (stato OPEN; decide: Basis (raccolta) e responsabili di processo (conferma uso)). Domanda: Senza SCMON/SUSG nessun candidato al ritiro è provato. Si attivano la raccolta d'uso in produzione e il confronto prima del decommissioning? Raccomandazione: ACTIVATE_SUSG, poi decommissioning con quarantena; mai ritiro sulla sola assenza di dati.
- Non è un caso singolo: il programma sa portare avanti l'unità una volta prese le decisioni elencate.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- D_USAGE_DATA.
- Candidato al ritiro: va al programma di decommissioning (D_USAGE_DATA), non a una wave di riscrittura.


## Dubbi

- Dati d'uso (SUSG) e job schedulati (non visibili).
- ATC non processato (ATC_NO_OBJECTS_PROCESSED): una persona deve verificare in transazione ATC perché la variante non processa oggetti.
- Owner di business, utenti e frequenza d'uso non noti: servono SCMON/SUSG (decisione sui dati d'uso) o l'owner del processo.
- Le note SAP citate non sono state lette per intero: serve una persona con accesso a me.sap.com.
- **Dopo la revisione:** Segnali di non uso deboli e non discriminanti (vedi la correzione dopo la revisione): il candidato al ritiro è un'ipotesi da verificare.

**Aggiunte della revisione A-02 (CC_POTENTIAL_REVIEW, 2026-12-10):**
- Job schedulati e uso reale (decommissioning).

