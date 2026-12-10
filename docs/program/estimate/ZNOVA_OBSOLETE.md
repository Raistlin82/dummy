# Stima Clean Core — package ZNOVA_OBSOLETE

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura · passo CR_DISCOVER · letture SAP del 2026-12-10. Livello obiettivo: A dove possibile (ABAP Cloud è disponibile su questa release), altrimenti B.

Descrizione: Descrizione del package: «old programs, never executed». È solo una descrizione: non prova che il codice sia inutilizzato.

Oggetti del package nel perimetro: 12; unità logiche con oggetto principale in questo package: 8. Contesto: docs/program/system-info.md, docs/program/research/CR_DISCOVER/sap-reads-summary.md.

**Limiti che valgono per tutte le unità.** (1) ATC lanciato con ABAP_CLEAN_CORE_DEVELOPMENT ma SAP non ha processato alcun oggetto (ATC_NO_OBJECTS_PROCESSED): i finding sono SCONOSCIUTI, non zero; i livelli di partenza sono stimati dallo stato di rilascio sul sistema (API_STATE) e dal controllo di sintassi, quindi provvisori. (2) Nessun dato d'uso (SCMON/SUSG non attivi). (3) Cloni dello standard: nessuno. (4) Ricerca nel sorgente non supportata dal backend: chiamanti dentro modifiche non esclusi. (5) Il livello di partenza dei singoli oggetti è quello della loro unità.

**Correzioni dopo la revisione indipendente (docs/program/challenges/CR_DISCOVER-explain-abap-code.md) — valgono per tutte le unità del package; dove un testo sotto è superato è marcato «SUPERATO» accanto alla correzione.**
- **Conflitto tra fonti (rilievo 1):** dove API_STATE sul sistema (NOT_RELEASED = nessun contratto C1) e il Cloudification Repository (classicAPI → B) differiscono (BAPI_PO_CHANGE, GUI_UPLOAD, GUI_DOWNLOAD, READ_TEXT, BAPI_SALESORDER_CHANGE, CONVERSION_EXIT_MATN1_INPUT) si scrive «conflitto» con le due fonti; per la regola della skill sap-clean-core-atc si tiene il livello del dataset della release (B), dichiarando il conflitto; stato della nota 3627152 sul sistema NON letto (punto non controllato). Candidato alternativo: C.
- **Tipi DDIC NOT_RELEASED (BAPI*, TLINE, RLGRAP, BDCDATA…):** criterio uniforme: l'ATC non li controlla, lo stato è registrato ma non determina il livello (né B né C).
- **Unknown vs C:** Unknown solo dove manca ogni stato di rilascio (BSID/BSAD/BSIK/BSAK/BSIS senza contratti e senza record nel CR; transazione MM02 non letta; OB_TEST_JSB senza misura ATC); sempre con il «peggiore noto provvisorio» (C). SELECT(533) non è uno stato di rilascio; l'avviso G2L accompagna oggetti con stato esplicito (NOT_TO_BE_RELEASED/NOT_RELEASED) → C.
- **EXEC SQL in sola lettura:** C provvisorio; in ABAP Cloud è vietato (Critical Statements): se l'ATC lo classifica D, FI_PAYMENT_LIST, MM_STOCK_QTY e OB_MIGRATION_1999 passano a D. Volumi provvisori fino a un ATC riuscito.
- **Simplification Item e nota 3627152 non letti:** ID e testo dei SI e lo stato della nota 3627152 sul sistema restano punti non controllati (assumptions.json); i livelli C/D che poggiano sul blog SAP ATC sono provvisori.
- **Candidati al ritiro:** i segnali sono deboli e non discriminanti (vedi la sezione di ogni candidato).
- **Strumenti NOVA:** ZNOVA_USAGE_DRIVER e i job NOVA_USAGE_* chiamano dinamicamente 38 unità «affinché risultino usate»: i dati SCMON/SUSG di quegli oggetti sarebbero falsati.
- **Elementi di dati classici** (BELNR_D, BLART, VBELN_VA, MANDT, KSCHA, KWERT…): non verificati con API_STATE (solo WERKS_D e LGORT_D letti); attributo «remote-enabled» dei moduli funzione non verificato (TFDIR non leggibile).

## Riepilogo

| Unità | Oggetti | Oggi | Raggiungibile | Percorso | Stato registro |
|---|---|---|---|---|---|
| OB_EDI_CATALOGUE | 5 | C | Removed | ANY_TO_REMOVED | — |
| OB_OLD_PRICING | 1 | C | Removed | ANY_TO_REMOVED | — |
| OB_UNUSED_RFC | 1 | C | Removed | ANY_TO_REMOVED | — |
| OB_KONV_FIX_2014 | 1 | D | Removed | ANY_TO_REMOVED | — |
| OB_MATNR_CONVERT | 1 | C | Removed | ANY_TO_REMOVED | — |
| OB_MIGRATION_1999 | 1 | C | Removed | ANY_TO_REMOVED | — |
| OB_STATUS_REPAIR | 1 | C | Removed | ANY_TO_REMOVED | — |
| OB_TEST_JSB | 1 | Unknown | Removed | ANY_TO_REMOVED | — |

**Casi singoli:** nessuno.

**Candidati al ritiro (segnale di non uso, per il decommissioning):** OB_EDI_CATALOGUE, OB_OLD_PRICING, OB_UNUSED_RFC, OB_KONV_FIX_2014, OB_MATNR_CONVERT, OB_MIGRATION_1999, OB_STATUS_REPAIR, OB_TEST_JSB.

## Unità logiche

### Unità OB_EDI_CATALOGUE

- **Oggetti:** `PROG ZNOVA_OB_EDI_EXPORT`, `FUGR ZNOVA_OB_EDI`, `CLAS ZCL_NOVA_OB_EDI_MAPPER`, `INTF ZIF_NOVA_OB_EDI_FORMAT`, `TABL ZNOVA_OBEDILOG`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato). Se il decommissioning non lo conferma: A con I_SlsPrcgConditionRecord (A004+KONP) e I_SalesDocItemPricingElement (KONV); lacuna: campi di I_SlsPrcgConditionRecord non leggibili
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Catalogo prezzi per il portale del gruppo d'acquisto: il report chiama Z_NOVA_OB_EDI_BUILD (prezzi da A004+KONP, mappati dalla classe) e Z_NOVA_OB_EDI_SEND (file con GUI_DOWNLOAD e log in ZNOVA_OBEDILOG); legge anche KONV per righe di maggiorazione.

**Dimensione:** report 38, funzioni 26+28, classe 20, interfaccia 10. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KONV, A004, KONP: C; GUI_DOWNLOAD: B; Tabella custom ZNOVA_OBEDILOG (INSERT).

**Chiamanti / dipendenze:** Chiamate interne: report → Z_NOVA_OB_EDI_BUILD, Z_NOVA_OB_EDI_SEND; EDI_BUILD → ZCL_NOVA_OB_EDI_MAPPER; interfaccia ← mapper e FUGR.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Dati d'uso (SUSG) e job schedulati (non visibili).

**Livello di partenza (C) — evidenza:** KONV (NOT_TO_BE_RELEASED), A004 e KONP (A004 NOT_RELEASED senza successore; KONP NOT_TO_BE_RELEASED → I_SLSPRCGCONDITIONRECORD): C. GUI_DOWNLOAD: B. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** KONV/A004/KONP non rilasciate; candidato al ritiro (portale spento 2019). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (report 38, funzioni 26+28, classe 20, interfaccia 10) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KBETR | ...PricingElement.ConditionRateValue (anche ConditionRateAmount) | letto nel DDL (09-followup/fields-all.md) |
| KONP-KBETR | I_SlsPrcgConditionRecord.ConditionRateValue | letto nel DDL (09-followup/fields-all.md) |
| A004-MATNR | LACUNA reale: I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004); serve altra fonte/vista | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** A004-MATNR → LACUNA reale: I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004); serve altra fonte/vista.

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KONP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] A004 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] GUI_DOWNLOAD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: commento del report «2019-01-31 portal switched off (do not schedule)»; commento del modulo «switched off in 2019»; Z_NOVA_OB_EDI_BUILD/SEND chiamati solo dal report dell'unità, il report non ha chiamanti (07-usages, parts-raw); versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_EDI_EXPORT.json); controllo di sintassi senza errori; nessun SCMON/SUSG. Il package ZNOVA_OBSOLETE descrive «old programs, never executed»: è solo la descrizione, non una prova.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** Dati d'uso (SUSG) e job schedulati (non visibili).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** I_SlsPrcgConditionRecord non espone i campi della chiave di accesso (cliente, materiale, org. commerciale come in A004): lacuna reale per il piano di riserva (se mantenuto); ConditionType e ConditionRateValue ci sono.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CONFLITTO tra due fonti: GUI_DOWNLOAD. Sistema (API_STATE, 04-api-state-sap-objects.json): C1 NOT_RELEASED. Cloudification Repository on_premise (CR_DISCOVER-researcher-2-api.md): classicAPI, B. Regola della skill sap-clean-core-atc (§4): per i dati di rilascio si legge il dataset per l'edizione/release del sistema (on_premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con entrambe le fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1 (un oggetto classicAPI non è rilasciato per C1 per definizione): si tiene il livello B del dataset della release, dichiarando il conflitto; livello candidato alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C per KONV/A004/KONP.
- Findings per oggetto: ZNOVA_OBEDILOG è una tabella custom i cui elementi di dati (MANDT, ecc.) non sono stati verificati; il livello C è quello dell'unità, non dell'oggetto.
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: commento «2019-01-31 portal switched off (do not schedule)» (testo del codice, non verificato altrove). L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_OLD_PRICING

- **Oggetti:** `CLAS ZCL_NOVA_OB_OLD_PRICING`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato); se mantenuta: A con I_SalesDocItemPricingElement
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Maggiorazione di trasporto di un ordine (somma KWERT delle condizioni ZFRA/ZFRB da KONV): commento «replaced in 2017 by ZCL_NOVA_SD_PRICING».

**Dimensione:** 19 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KONV: C.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Chiamate dinamiche non visibili dal where-used; SUSG.

**Livello di partenza (C) — evidenza:** KONV: C1 NOT_TO_BE_RELEASED, successore I_SlsPrcgConditionRecord; per le condizioni del documento i rilasciati sono I_SalesDocItemPricingElement ecc. (I_PRICINGELEMENT NOT_RELEASED). Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** KONV non rilasciata; sostituita nel 2017 (commento). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (19 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: commento «replaced in 2017 by ZCL_NOVA_SD_PRICING»; nessun chiamante statico (07-usages: CLAS-ZCL_NOVA_OB_OLD_PRICING.json); nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso. Il sostituto ZCL_NOVA_SD_PRICING esiste (unità SD_PRICING).

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** Chiamate dinamiche non visibili dal where-used; SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: commento «replaced in 2017 by ZCL_NOVA_SD_PRICING»; il sostituto, a sua volta, non ha chiamanti statici (non si può dire che sia in uso). L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_UNUSED_RFC

- **Oggetti:** `FUGR ZNOVA_OB_UNUSED_RFC`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato) con cautela: modulo RFC, chiamante esterno non visibile; se mantenuto: A con I_MaterialStock_2 (lacuna campo quantità)
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA, D_RFC_CONSUMERS
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Modulo funzione Z_NOVA_OB_GET_STOCK_OLD: giacenza libera (SUM LABST da MARD) per il vecchio WMS, via destinazione RFC ACME_WMS_OLD (citata nel commento come chiamante esterno).

**Dimensione:** 19 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARD: C; Interfaccia RFC verso ACME_WMS_OLD (livello di integrazione da classificare con sap-migration-dossier: non letto).

**Chiamanti / dipendenze:** Nessun chiamante statico; chiamante esterno possibile.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Esistenza e uso della destinazione RFC ACME_WMS_OLD (SM59, non letta); Dati d'uso SUSG.

**Livello di partenza (C) — evidenza:** MARD: C1 NOT_TO_BE_RELEASED, successore I_ProductStorageLocationBasic; G2L r. 15. Usa il tipo custom ZNOVA_MATNR18.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** MARD non rilasciata; RFC con chiamante esterno ignoto. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 3 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (19 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit da SOMMARE sulle chiavi d'interesse (la vista è granulare per data di registrazione) filtrando InventoryStockType (libero utilizzo) | letto nel DDL (09-followup/fields-all.md) |
| MARD-MATNR | I_ProductStorageLocationBasic.Product (associazione _Product) | letto nel DDL (09-followup/fields-all.md) |
| MARD-WERKS | I_ProductStorageLocationBasic.Plant (associazione _Plant) | letto nel DDL (09-followup/fields-all.md) |


**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Model in Inventory Management (MM-IM) — nota 2206980, 2238690, 2236753 (testi non letti) — https://help.sap.com/docs/SUPPORT_CONTENT/erpscm/3362167285.html — NSDM 1.0, letta 2026-12-10. Estratto/sintesi: MATDOC contiene testata e posizioni dei documenti materiale; la compatibilità con le tabelle MKPF/MSEG/MARD è data da viste di compatibilità CDS (SAP Help «Archiving Material Documents», 2025.002); MBEW con storico MBEWH Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_ProductStorageLocationBasic Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: nessun chiamante statico (07-usages: FUNC-Z_NOVA_OB_GET_STOCK_OLD.json); il nome del gruppo («UNUSED_RFC») e il commento «old WMS» sono solo testo, non prova; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso. Cautela: un modulo RFC può essere chiamato da sistemi esterni che il where-used non vede (destinazione ACME_WMS_OLD).

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** Esistenza e uso della destinazione RFC ACME_WMS_OLD (SM59, non letta); Dati d'uso SUSG.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letto I_MaterialStock_2: quantità MatlWrhsStkQtyInMatlBaseUnit (da sommare). Se mantenuto, la lacuna di campo è chiusa.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Il modulo è RFC secondo il commento («old WMS interface (RFC destination ACME_WMS_OLD)»): attributo di richiamo remoto non verificato (TFDIR non leggibile).
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: solo il nome del gruppo e il commento «old WMS»: segnale debole; un modulo RFC può avere chiamanti esterni. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_KONV_FIX_2014

- **Oggetti:** `PROG ZNOVA_OB_KONV_FIX_2014`
- **Livello oggi → raggiungibile:** D → Removed — ritiro (candidato); se mantenuto: A solo con EML su I_SalesOrderTP (_PricingElement, update) — non è una riparazione ripetibile
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Riparazione una tantum della condizione di trasporto dopo il caricamento prezzi errato di marzo 2014 (ticket 2014-0311): UPDATE KONV SET KBETR.

**Dimensione:** 21 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** UPDATE KONV: D.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG.

**Livello di partenza (D) — evidenza:** UPDATE konv SET kbetr (r. 16): scrittura diretta su KONV (C1 NOT_TO_BE_RELEASED); regola ATC scrittura→errore (blog SAP ATC; deduzione D). Inoltre, per il SI «SD Pricing: Data Model Changes» (nota 2267308) la tabella dei prezzi del documento è PRCD_ELEMENTS: l'UPDATE su KONV potrebbe non avere più effetto (da verificare). ATC non processato.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** UPDATE diretto su KONV (D); candidato al ritiro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (21 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KBETR | ...PricingElement.ConditionRateValue (anche ConditionRateAmount) | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «One-off»; ticket 2014-0311; nessun chiamante; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: intestazione «One-off» e ticket 2014-0311. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_MATNR_CONVERT

- **Oggetti:** `PROG ZNOVA_OB_MATNR_CONVERT`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato); se mantenuto: A con I_Product.ProductOldID
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Confronto dei vecchi numeri materiale (BISMT) con il prefisso ACM per il catalogo 2002 (marketing).

**Dimensione:** 27 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARA: C.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG.

**Livello di partenza (C) — evidenza:** MARA: C1 NOT_TO_BE_RELEASED, successore I_Product (ProductOldID). Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** MARA non rilasciata; candidato al ritiro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| MARA-MATNR | I_Product.Product | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |
| MARA-BISMT | I_Product.ProductOldID | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10. Estratto/sintesi: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «2002-03-01 marketing, catalogo 2002»; nessun chiamante; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: solo la data (2002) e lo scopo «catalogo 2002» nel commento: segnale debole. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_MIGRATION_1999

- **Oggetti:** `PROG ZNOVA_OB_MIGRATION_1999`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato); se mantenuto: A con I_Customer (AddressSearchTerm1: semantica da confermare)
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Mappatura numeri cliente dalla migrazione 1999 (R/3 4.5B, AS/400): cerca il cliente per vecchio numero nel campo SORTL con SQL nativo su KNA1.

**Dimensione:** 32 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** EXEC SQL su KNA1: C + istruzione critica.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG.

**Livello di partenza (C) — evidenza:** EXEC SQL su KNA1 (r. 20–25; SUPERATO «24–28») e SELECT su KNA1: KNA1 C1 NOT_TO_BE_RELEASED, successore I_Customer; SQL nativo istruzione critica (livello non verificato). Provvisorio C.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** EXEC SQL su KNA1; candidato al ritiro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (32 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (32 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-SORTL | I_Customer.AddressSearchTerm1 (semantica da confermare) | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-NAME1 | I_Customer.CustomerName (o OrganizationBPName1) | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] KNA1 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Customer Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «1999-10-04 data migration R/3 4.5B»; nessun chiamante; versione unica 2026-11-20 (06-versions/PROG-ZNOVA_OB_MIGRATION_1999.json); nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Righe corrette: EXEC SQL alle r. 20–25 (non 24–28). EXEC SQL in lettura: C provvisorio (potrebbe risultare D con l'ATC).
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: scopo «data migration R/3 4.5B» (migrazione una tantum, 1999) nel commento. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_STATUS_REPAIR

- **Oggetti:** `PROG ZNOVA_OB_STATUS_REPAIR`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato); se mantenuto: A con I_SalesDocument.OverallSDProcessStatus
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Strumento di supporto (2003): elenca gli ordini con stato complessivo vuoto (join VBAK/VBUK, GBSTK = spazio).

**Dimensione:** 22 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, VBUK: C.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG; testo della nota 2198647.

**Livello di partenza (C) — evidenza:** VBAK: C1 NOT_TO_BE_RELEASED (I_SalesDocument); VBUK: C1 NOT_RELEASED, nessun successore dal sistema. Livello C.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack.

**Rilievi dal codice / ATC:** VBUK non rilasciata; candidato al ritiro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori; dipendenze: installazione Basis per la produzione; altri criteri: ipotesi (22 righe) |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori; altri criteri: ipotesi (22 righe) |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze molto più alti; per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro.
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-ERDAT | I_SalesDocument.CreationDate | letto nel DDL (09-followup/fields-all.md) |
| VBUK-GBSTK | I_SalesDocument.OverallSDProcessStatus (campo diretto) | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Models in Sales and Distribution (SD) — nota 2198647 (testo non letto) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10. Estratto/sintesi: VBUK/VBUP non nel Cloudification Repository; spostamento degli stati verso VBAK/VBAP NON confermato da fonti lette: da verificare. Perché conta: spiega perché il dato usato cambia in S/4HANA.
- [API_HUB] VBAK — C1 NOT_TO_BE_RELEASED → I_SalesDocument; VBUK — C1 NOT_RELEASED, nessun successore dal sistema (docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json, letto 2026-12-10). Perché conta: definisce il livello del tocco.
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «2003-07-15 support tool»; nessun chiamante; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso. In S/4HANA lo stato ordine può non essere più in VBUK (SI non letto): il controllo potrebbe non avere più senso.

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** SUSG; testo della nota 2198647.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Lo stato complessivo è un campo diretto di I_SalesDocument (OverallSDProcessStatus): il piano di riserva non ha più lacune di campo.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: solo la data (2003) e «support tool» nel commento: segnale debole; potrebbe essere ancora usato dal supporto. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

### Unità OB_TEST_JSB

- **Oggetti:** `PROG ZNOVA_OB_TEST_JSB`
- **Livello oggi → raggiungibile:** Unknown (era B: SUPERATO) → Removed — ritiro (candidato)
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Programma di prova: scrive «Hello from <sid>/<client>, <utente>».

**Dimensione:** 12 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** Nessun oggetto SAP.

**Chiamanti / dipendenze:** Nessuno.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: SUSG.

**Livello di partenza (Unknown; era B, SUPERATO) — evidenza:** Nessun oggetto SAP toccato (solo campi sy-); tecnologia: report classico con WRITE, non ammesso in ABAP Cloud → B (tecnologia classica ammessa on-premise), non A. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack.

**Rilievi dal codice / ATC:** Programma di prova. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | ipotesi (12 righe, nessun tocco SAP) |
| B_KEEP_PRIVATE (resta classica, B) | 3 | 5 | 5 | 5 | 5 | 3 | 5 | livello: tecnologia classica ammessa on-premise; altri criteri: ipotesi |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |
| ANY_TO_REMOVED (ritiro) | — | — | — | — | — | — | — | senza punteggio: candidato alla verifica nel programma di decommissioning |

**Alternative scartate (versione lunga):**
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze molto più alti; per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro.
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **B_KEEP_PRIVATE (livello B):** Valida on-premise e senza lavoro; per un programma di prova il ritiro è la strada indicata.
- **CUSTOM_API_RELEASE:** Nessuna API custom da rilasciare.

**Mappa campo per campo:** non applicabile (nessuna tabella SAP da sostituire).

**Simplification Item e fonti SAP:**
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: intestazione «test program - do not transport»; nessun chiamante; nessun dato SCMON/SUSG (docs/program/usage.md); versione unica 2026-11-20 da caricamento in blocco: non è un segnale di manutenzione né di uso.

**Se mantenuto:** livello raggiungibile A (vedi sopra).

**Dubbi:** SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- LIVELLO DI PARTENZA CORRETTO: Unknown (era B, SUPERATO). Il programma non tocca oggetti SAP (solo sy-sysid/sy-mandt/sy-uname e WRITE). La regola «report classico con WRITE = B» non ha una fonte letta (il blog SAP definisce B come uso di classic API); la skill dà A solo con tecnologia ammessa e tocchi rilasciati, e l'ATC (0 oggetti processati) non ha misurato nulla → evidenza mancante = Unknown. Livello peggiore noto provvisorio: nessun tocco SAP noto (A se la tecnologia WRITE risulta ammessa, B se «classica»: da stabilire con l'ATC). Nessun impatto sul percorso (candidato al ritiro).
- Volumi: CC_LEVEL_B scende a 2, CC_LEVEL_UNKNOWN sale a 5.
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: commento «test program - do not transport». L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.

## Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

Aggiunta dal passo CR_ESTIMATE (A-13, skill sap-erp-clean-core-refactor in modalità estimate, bande di PATTERNS.md §13), senza nuove letture SAP: riusa il discover sopra. Stima sulla scelta primaria di ogni unità; un impegno alto non abbassa il livello. Tariffa (cleancore.personDayRate) non impostata: solo giorni persona. Somme del programma, metodo, ipotesi e attività preliminare abap2UI5 (fuori dalle unità) in docs/program/estimate/summary.md; la base di ogni intervallo è nel dossier dell'unità.

| Unità | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza |
|---|---|---|---|---|---|---|---|
| OB_EDI_CATALOGUE | K7 · Candidati al ritiro (decommissioning) | 5 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–4 | bassa |
| OB_OLD_PRICING | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| OB_UNUSED_RFC | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–3 | bassa |
| OB_KONV_FIX_2014 | K7 · Candidati al ritiro (decommissioning) | 1 | D → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| OB_MATNR_CONVERT | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| OB_MIGRATION_1999 | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| OB_STATUS_REPAIR | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–2 | media |
| OB_TEST_JSB | K7 · Candidati al ritiro (decommissioning) | 1 | Unknown → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 0,5–1 | media |
| **Totale package** | | **12** | | | | **5–18** | |

## Aggiornamento CC_POTENTIAL_REPORT (2026-12-10, A-07)

- Livello raggiungibile dei candidati al ritiro: nel registro degli oggetti (docs/program/objects.json) e nel potenziale (docs/program/potential.json) porta il livello di oggi (C; ZNOVA_OB_KONV_FIX_2014 D; ZNOVA_OB_TEST_JSB Unknown) al posto di «Removed», perché il codice da ritirare non ha livello obiettivo e il configuratore registra così il ritiro. Il ritiro resta nel percorso ANY_TO_REMOVED (decommissioning, D_USAGE_DATA); il livello «se mantenuto» è nell'evidenza. In units.json resta «Removed».
- Impegno del package invariato: 5–18 giorni persona.
