# Stima Clean Core — package ZNOVA_SD

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura · passo CR_DISCOVER · letture SAP del 2026-12-10. Livello obiettivo: A dove possibile (ABAP Cloud è disponibile su questa release), altrimenti B.

Descrizione: Vendite: ordini, prezzi, fatturazione, credito, consegne, output, integrazioni e-shop.

Oggetti del package nel perimetro: 22; unità logiche con oggetto principale in questo package: 19. Contesto: docs/program/system-info.md, docs/program/research/CR_DISCOVER/sap-reads-summary.md.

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
| SD_CHECK_ORDER_EXIT | 1 | C | Removed | ANY_TO_REMOVED | — |
| SD_ORDER_PRICE_RFC | 2 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_DAO | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_READER | 1 | A | A | A_RETAIN | NO_CHANGE |
| SD_ORDER_API | 1 | B | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_CUSTOMER | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_DOC_FLOW | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_PRICING | 2 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_TOP_CUSTOMERS | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_BILLING_RUN | 2 | D | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_CREDIT_CHECK | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_DELIVERY_DUE | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_ENTRY | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_MONITOR | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_STATUS | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_ORDER_UPLOAD | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_OUTPUT_MONITOR | 1 | C | A | ANY_TO_RESEARCH | — |
| SD_PRICE_LIST | 2 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| SD_PRICING_REPORT | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |

**Casi singoli:** SD_OUTPUT_MONITOR (resta caso singolo anche dopo D_OUTPUT_MGMT: con NAST non esiste una vista rilasciata né una classic API; con Output Control il percorso è STANDARD_FIRST in due tempi, lavoro di una persona).

**Candidati al ritiro (segnale di non uso, per il decommissioning):** SD_CHECK_ORDER_EXIT.

## Unità logiche

### Unità SD_CHECK_ORDER_EXIT

- **Oggetti:** `FUGR ZNOVA_SD_EXIT`
- **Livello oggi → raggiungibile:** C → Removed — ritiro (candidato). Se serve il controllo: A con la BAdI rilasciata SD_SLS_CHECK_BEFORE_SAVE (released A on-premise, ES_SD_SLS_EXTEND) e I_Customer.OrderIsBlockedForCustomer
- **Percorso:** `ANY_TO_REMOVED` (candidato al ritiro, per il decommissioning); decisioni comuni: D_USAGE_DATA
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Modulo funzione Z_NOVA_SD_CHECK_ORDER: avvisa (log) quando si salva un ordine per un cliente con blocco ordini (KNA1-AUFSD); con iv_strict solleva l'eccezione customer_blocked. Il commento dice «chiamato da USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ)».

**Dimensione:** 35 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK/VBAP (tipi), KNA1: C; Classe ZCL_NOVA_LOGGER: A; User exit MV45AFZZ: non chiama il modulo.

**Chiamanti / dipendenze:** Nessuno (la user exit non lo chiama).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Ricerca nel sorgente per chiamanti nelle modifiche del cliente (non supportata); Comportamento standard sul blocco ordini cliente (fonte non letta); SUSG.

**Livello di partenza (C) — evidenza:** Parametri TYPE vbak / LIKE vbap e SELECT su KNA1: VBAK/VBAP/KNA1 C1 NOT_TO_BE_RELEASED (successori I_SalesDocument, I_SalesDocumentItem, I_Customer). Usa l'unità LOGGER (A). Il punto di contatto MV45AFZZ NON è confermato: FORM USEREXIT_SAVE_DOCUMENT_PREPARE (r. 260–263) è vuota e non contiene Z_NOVA (08-mv45afzz-grep-incl.txt); anche MV45AFZB, MV45AFZA, RV60AFZZ, MV50AFZ1 senza occorrenze (08-other-exit-includes-grep.json). Nessuna modifica a oggetto SAP legata a ZNOVA trovata → nessun D da modifica.

**Percorso — giustificazione:** Riga ANY_TO_REMOVED (20): segnali di non uso (non prova): vedi «Candidato al ritiro». Passa dal programma di decommissioning (verifica d'uso, quarantena, ripristino). Se la verifica li smentisce: riga ON_STACK_LEVEL_A (60) con gli stessi segnali AEM on-stack (stessa transazione S/4, dati locali, estensione di applicazione S/4, nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza di rilascio indipendente).

**Rilievi dal codice / ATC:** Chiamata dalla user exit non confermata; VBAK/VBAP/KNA1 non rilasciate. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (35 righe) e dipendenze |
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
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBAP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocumentItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KNA1 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Customer Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 e C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Candidato al ritiro — segnale di non uso (non prova):** Segnali di non uso: nessun chiamante statico (07-usages: FUNC-Z_NOVA_SD_CHECK_ORDER.json); la user exit MV45AFZZ che il commento indica non lo chiama (letta sul sistema il 2026-12-10); versione unica 2026-11-20; nessun dato SCMON/SUSG. Limite: la ricerca nel sorgente non è supportata dal backend (SADT_REST 020), quindi chiamate da altre modifiche non sono escluse. Ipotesi (da verificare): lo standard SD blocca già la creazione dell'ordine per un cliente con blocco ordini; l'avviso del modulo avrebbe senso solo se la regola serve in modalità «solo avviso».

**Se mantenuto:** livello raggiungibile A (vedi sopra); i tocchi e la mappa campi valgono come piano di riserva.

**Dubbi:** Ricerca nel sorgente per chiamanti nelle modifiche del cliente (non supportata); Comportamento standard sul blocco ordini cliente (fonte non letta); SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CHIAMANTE DINAMICO NON VISIBILE: ZNOVA_USAGE_DRIVER (ZNOVA_TOOLS, strumento dell'analisi escluso dal perimetro) chiama Z_NOVA_SD_CHECK_ORDER con CALL FUNCTION dinamico (passo kind = 'FUNC', scenario SD) per farlo «risultare usato» in SCMON/SUSG; il where-used statico non lo mostra. È uno strumento NOVA, non un uso reale: un'eventuale traccia SCMON/SUSG dell'oggetto sarebbe falsata dai job NOVA_USAGE_* (znova_usage_job, JOB_OPEN/JOB_CLOSE). Il candidato al ritiro resta, ma i dati d'uso futuri vanno letti escludendo quei job e l'utente di prova.
- Segnali di non uso DEBOLI e non discriminanti: «nessun chiamante statico» vale per quasi tutto il perimetro (tutti i 28 report e le 15 classi applicative: sap-reads-summary §7) e non contribuisce; le date nei commenti non corrispondono alla storia delle versioni (unica versione del 2026-11-20, caricamento in blocco) e non sono prova; il controllo di sintassi passa per tutti. Segnali specifici veri: la user exit MV45AFZZ non lo chiama (letta sul sistema); ricerca nel sorgente non supportata, altri chiamanti non esclusi. L'elenco dei candidati è un'ipotesi da verificare nel decommissioning, non un esito.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_PRICE_RFC

- **Oggetti:** `FUGR ZNOVA_SD_RFC`, `TABL ZNOVA_S_COND`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument + I_SalesDocumentPricingElement; ma un modulo RFC non è ABAP Cloud: serve un servizio rilasciato (OData/RAP, sola lettura) e il middleware dell'e-shop va adeguato — impatto fuori dal perimetro
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_RFC_CONSUMERS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Modulo funzione remote-enabled Z_NOVA_SD_GET_ORDER_PRICE chiamato dal middleware dell'e-shop: valore netto, valuta e condizioni (KONV) di un ordine; la struttura ZNOVA_S_COND tipizza le condizioni.

**Dimensione:** 31 righe + struttura. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, KONV: C; RFC verso e-shop middleware (integrazione); ZNOVA_S_COND: tipo custom.

**Chiamanti / dipendenze:** Nessun chiamante nel sistema (07-usages); chiamante dichiarato dal commento: middleware e-shop, esterno e non verificabile.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Chi è il consumatore dell'RFC e se accetta un servizio OData (fuori perimetro); Livello di integrazione dell'RFC (nota 3690029) con sap-migration-dossier; Campi ConditionType/ConditionAmount dei rilasciati (non visibili nel file).

**Livello di partenza (C) — evidenza:** VBAK e KONV: C1 NOT_TO_BE_RELEASED (successori I_SalesDocument, I_SlsPrcgConditionRecord; condizioni di documento: I_SalesDocItemPricingElement). Cloudification Repository: C. Esposizione RFC: asse integrazione separato (nota 3690029), non classificato qui.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza) — eccetto il consumatore esterno dell'RFC (fuori perimetro); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK/KONV non rilasciate; RFC esposta. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 2 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (31 righe + struttura) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KNUMV | I_SalesDocument.SalesDocumentCondition (= numero documento di pricing) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Chi è il consumatore dell'RFC e se accetta un servizio OData (fuori perimetro); Livello di integrazione dell'RFC (nota 3690029) con sap-migration-dossier; Campi ConditionType/ConditionAmount dei rilasciati (non visibili nel file).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti i campi dei pricing element rilasciati (ConditionType, ConditionAmount presenti; chiave per SalesDocument, non per KNUMV). La lacuna sui campi è chiusa; restano aperti il consumatore esterno e il livello di integrazione dell'RFC.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- «Remote-enabled» è dichiarato dal COMMENTO del modulo («Remote-enabled: called by the e-shop middleware»); l'attributo di richiamo remoto non è verificato (TFDIR non leggibile). Findings per oggetto: ZNOVA_S_COND non referenzia VBAK/KONV (usa elementi di dati KPOSN, KSCHA, KWERT, WAERK non verificati): C è il livello dell'unità, non dell'oggetto.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_DAO

- **Oggetti:** `CLAS ZCL_NOVA_SD_ORDER_DAO`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument e I_SalesDocumentItem; la firma pubblica cambia (niente tipo VBAK/VBAP)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Accesso ai dati d'ordine: testata (SELECT SINGLE * da VBAK) e posizioni (SELECT * da VBAP) restituite con i tipi VBAK/VBAP.

**Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, VBAP: C.

**Chiamanti / dipendenze:** Nessun chiamante statico: la firma può cambiare senza impatti noti.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** VBAK/VBAP: C1 NOT_TO_BE_RELEASED, successori I_SalesDocument/I_SalesDocumentItem; il tipo di ritorno è la struttura SAP completa. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK/VBAP non rilasciate; SELECT *. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (31 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAP-VBELN | I_SalesDocumentItem.SalesDocument | letto nel DDL (09-followup/fields-all.md) |
| VBAP-POSNR | I_SalesDocumentItem.SalesDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| VBAP-MATNR | I_SalesDocumentItem.Material | letto nel DDL (09-followup/fields-all.md) |
| VBAP-KWMENG | I_SalesDocumentItem.OrderQuantity | letto nel DDL (09-followup/fields-all.md) |
| VBAP-VRKME | I_SalesDocumentItem.OrderQuantityUnit | letto nel DDL (09-followup/fields-all.md) |
| VBAP-WERKS | I_SalesDocumentItem.Plant | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBAP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocumentItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 e C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti i campi di testata di I_SalesDocument (SalesDocument, SoldToParty, TotalNetAmount, TransactionCurrency, SalesOrganization, CreationDate).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_READER

- **Oggetti:** `CLAS ZCL_NOVA_SD_ORDER_READER`
- **Livello oggi → raggiungibile:** A → A — già A
- **Percorso:** `A_RETAIN`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** NO_CHANGE

**Funzione (dal codice):** Posizioni d'ordine lette dalla vista rilasciata I_SalesDocumentItem (documento, posizione, materiale).

**Dimensione:** 28 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** I_SalesDocumentItem: RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: ATC sull'unità; Prova della versione linguistica ABAP for Cloud Development.

**Livello di partenza (A) — evidenza:** Tocca solo I_SalesDocumentItem (C0 e C1 RELEASED). Nessun errore di sintassi. Provvisorio: ATC non processato; versione linguistica ABAP Cloud non provata.

**Percorso — giustificazione:** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale).

**Rilievi dal codice / ATC:** Nessun finding noto. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| A_RETAIN (nessuna azione) | 5 | 5 | 5 | 5 | 3 | 4 | 5 | livello: già A (provvisorio, ATC pendente); dipendenze: D_ABAP_CLOUD_TARGET per provarlo; altri: ipotesi |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo:** non applicabile (nessuna tabella SAP da sostituire).

**Simplification Item e fonti SAP:**
- [API_HUB] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 e C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** ATC sull'unità; Prova della versione linguistica ABAP for Cloud Development.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Elementi di dati classici NON verificati: il sorgente usa VBELN_VA, POSNR_VA, MATNR come tipi (r. 4–7) mentre «tocca solo I_SalesDocumentItem»; non letti con API_STATE. Il livello A resta provvisorio.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_API

- **Oggetti:** `CLAS ZCL_NOVA_SD_ORDER_API`
- **Livello oggi → raggiungibile:** B → A — A con EML modify su I_SalesOrderTP (campo PurchaseOrderByCustomer, update) + COMMIT ENTITIES; lettura nota via testi del documento (_Text; vista non letta)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Imposta il riferimento ordine cliente (BSTKD) su un ordine di vendita con BAPI_SALESORDER_CHANGE (simulazione di default) + commit; legge la nota di testata (testo 0001, oggetto VBBK) con READ_TEXT.

**Dimensione:** 66 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BAPI_SALESORDER_CHANGE: B; READ_TEXT: B; BDEF I_SALESORDERTP: C0/C1 RELEASED (create, update; _Text, _Item, _Partner).

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Lettura del testo 0001 con un'API rilasciata (vista testi non letta); Comportamento di simulazione (iv_test) con EML: modalità prova → validate/PREPARE.

**Livello di partenza (B) — evidenza:** BAPI_SALESORDER_CHANGE: classicAPI B (Cloudification Repository; sul sistema C0 RELEASED, C1 NOT_RELEASED: NON «coerente»: CONFLITTO dichiarato (vedi correzione)); READ_TEXT: classicAPI B; BAPI_TRANSACTION_COMMIT: A; BAPISDH1/BAPISDH1X/TLINE: NOT_RELEASED (tipi DDIC, non controllati dall'ATC). Livello peggiore B.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BAPI e READ_TEXT classic API (B). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (66 righe) e dipendenze |
| B_KEEP_PRIVATE (resta classica, B) | 3 | 5 | 5 | 5 | 5 | 3 | 5 | livello: BAPI/FM classic API (CR); altri criteri: ipotesi dell'analisi su dimensione (66 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **B_KEEP_PRIVATE (livello B):** Valida on-premise e senza lavoro; non è la prima perché l'obiettivo è A e un BDEF rilasciato copre l'operazione (copertura da confermare: se non confermata questa diventa la scelta).
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| TLINE-TDLINE | testi del documento di vendita: associazione _Text di I_SalesOrderTP (scrittura) / lettura via vista testi non letta | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** TLINE-TDLINE → testi del documento di vendita: associazione _Text di I_SalesOrderTP (scrittura) / lettura via vista testi non letta.

**Simplification Item e fonti SAP:**
- [API_HUB] BAPI_SALESORDER_CHANGE — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 RELEASED, C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] READ_TEXT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Lettura del testo 0001 con un'API rilasciata (vista testi non letta); Comportamento di simulazione (iv_test) con EML: modalità prova → validate/PREPARE.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CONFLITTO tra due fonti: BAPI_SALESORDER_CHANGE e READ_TEXT. Sistema (API_STATE, 04-api-state-sap-objects.json): BAPI_SALESORDER_CHANGE: C0 RELEASED / C1 NOT_RELEASED; READ_TEXT: C1 NOT_RELEASED. Cloudification Repository on_premise (CR_DISCOVER-researcher-2-api.md): classicAPI, B. Regola della skill sap-clean-core-atc (§4): per i dati di rilascio si legge il dataset per l'edizione/release del sistema (on_premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con entrambe le fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1 (un oggetto classicAPI non è rilasciato per C1 per definizione): si tiene il livello B del dataset della release, dichiarando il conflitto; livello candidato alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio.
- Nota: BAPI_SALESORDER_CREATEFROMDAT2 (stesso gruppo funzioni di CHANGE) ha sistema C0 RELEASED / C1 NOT_TO_BE_RELEASED e CR notToBeReleased (C): qui le fonti concordano su C (incoerenza di classificazione nello stesso gruppo già segnalata dal ricercatore, non un conflitto tra fonti).
- Tipi DDIC (BAPI*/TLINE/RLGRAP/BDCDATA/BDCMSGCOLL…) NOT_RELEASED: criterio uniforme in tutte le unità — l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130), il loro stato è registrato ma NON determina il livello dell'unità (né B né C); il livello viene dagli oggetti eseguibili. (BAPISDH1/X, TLINE).
- Livello di partenza: B con conflitto dichiarato (volumi: B).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_CUSTOMER

- **Oggetti:** `CLAS ZCL_NOVA_SD_CUSTOMER`
- **Livello oggi → raggiungibile:** C → A — A con I_Customer (CustomerName, CityName, Country, OrderIsBlockedForCustomer, PostingIsBlocked)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Dati cliente (nome, città, paese) da KNA1 e verifica blocco (AUFSD blocco ordini, SPERR blocco centrale).

**Dimensione:** 38 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KNA1: C.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Semantica di SPERR vs PostingIsBlocked (blocco centrale di registrazione).

**Livello di partenza (C) — evidenza:** KNA1: C1 NOT_TO_BE_RELEASED, successore I_Customer. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** KNA1 non rilasciata. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (38 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| KNA1-NAME1 | I_Customer.CustomerName (o OrganizationBPName1) | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-ORT01 | I_Customer.CityName | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-LAND1 | I_Customer.Country | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-AUFSD | I_Customer.OrderIsBlockedForCustomer | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-SPERR | I_Customer.PostingIsBlocked | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] KNA1 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Customer Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Semantica di SPERR vs PostingIsBlocked (blocco centrale di registrazione).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_DOC_FLOW

- **Oggetti:** `CLAS ZCL_NOVA_SD_DOC_FLOW`
- **Livello oggi → raggiungibile:** C → A — A con I_SDDocumentMultiLevelProcFlow (attenzione: vista multilivello, filtrare ProcessFlowLevel)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Documenti successivi di un ordine (consegne «J», fatture «M») da VBFA; metodo has_invoice.

**Dimensione:** 45 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBFA: C.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.


**Livello di partenza (C) — evidenza:** VBFA: C1 NOT_TO_BE_RELEASED, successore I_SDDocumentMultiLevelProcFlow. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.



**Rilievi dal codice / ATC:** VBFA non rilasciata. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (45 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBFA-VBELV | I_SDDocumentMultiLevelProcFlow.PrecedingDocument | letto nell'elenco campi (05-successors/I_SDDOCUMENTMULTILEVELPROCFLOW.elements.txt) |
| VBFA-VBELN | I_SDDocumentMultiLevelProcFlow.SubsequentDocument | letto nell'elenco campi (05-successors/I_SDDOCUMENTMULTILEVELPROCFLOW.elements.txt) |
| VBFA-POSNN | I_SDDocumentMultiLevelProcFlow.SubsequentDocumentItem | letto nell'elenco campi (05-successors/I_SDDOCUMENTMULTILEVELPROCFLOW.elements.txt) |
| VBFA-VBTYP_N | I_SDDocumentMultiLevelProcFlow.SubsequentDocumentCategory (la vista è multilivello: filtrare ProcessFlowLevel) | letto nell'elenco campi (05-successors/I_SDDOCUMENTMULTILEVELPROCFLOW.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBFA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SDDocumentMultiLevelProcFlow Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_PRICING

- **Oggetti:** `CLAS ZCL_NOVA_SD_PRICING`, `INTF ZIF_NOVA_SD_PRICING`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocItemPricingElement (ConditionRateValue, ConditionInactiveReason visti); ConditionType e ConditionAmount non visibili nel file dei rilasciati (presenti in I_PRICINGELEMENT) → to_confirm
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Condizioni di prezzo di un ordine (join VBAK/KONV tramite KNUMV, escluse le inattive) e valore netto come somma KWERT.

**Dimensione:** classe 26 righe, interfaccia 17. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KONV, VBAK: C; I_SalesDocItemPricingElement: C1 RELEASED.

**Chiamanti / dipendenze:** ZIF_NOVA_SD_PRICING ← ZCL_NOVA_SD_PRICING; nessun chiamante della classe. Successore dichiarato di ZCL_NOVA_OB_OLD_PRICING.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Nome del campo importo condizione nei rilasciati (SAPRead DDLS dei sorgenti).

**Livello di partenza (C) — evidenza:** KONV e VBAK: C1 NOT_TO_BE_RELEASED; successori rilasciati per le condizioni del documento: I_SalesDocItemPricingElement / I_SalesDocumentPricingElement / I_SalesOrderItemPricingElement (C1 RELEASED); I_PRICINGELEMENT è NOT_RELEASED e non va usata (05-successors). Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** KONV non rilasciata (SI pricing). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (classe 26 righe, interfaccia 17) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-KNUMV | I_SalesDocument.SalesDocumentCondition (= numero documento di pricing) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |
| KONV-KINAK | ...PricingElement.ConditionInactiveReason | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Nome del campo importo condizione nei rilasciati (SAPRead DDLS dei sorgenti).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti i pricing element rilasciati: ConditionType, ConditionAmount, ConditionRateValue, ConditionInactiveReason presenti. Attenzione: NON hanno PricingDocument; chiave = SalesDocument (+SalesDocumentItem nella vista di posizione) + PricingProcedureStep + PricingProcedureCounter: il join vbak–konv per KNUMV si riscrive per numero documento di vendita. Lacuna ConditionType/ConditionAmount chiusa.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_TOP_CUSTOMERS

- **Oggetti:** `CLAS ZCL_NOVA_SD_TOP_CUSTOMERS`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument (SoldToParty, TotalNetAmount, SalesOrganization, CreationDate) o vista analitica; nomi dei campi di testata da confermare
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Primi 10 clienti per valore d'ordine di un'organizzazione commerciale: SELECT aggregata su VBAK con hint Oracle (%_HINTS ORACLE, «tuned in 2015»).

**Dimensione:** 36 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK: C.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** VBAK: C1 NOT_TO_BE_RELEASED, successore I_SalesDocument. L'hint Oracle è inutile su SAP HANA (S/4HANA 2025): non cambia il livello, va tolto.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK non rilasciata; hint Oracle. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (36 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-KUNNR | I_SalesDocument.SoldToParty | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-VKORG | I_SalesDocument.SalesOrganization | letto nel DDL (09-followup/fields-all.md) |
| VBAK-ERDAT | I_SalesDocument.CreationDate | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti I_SalesDocument.SoldToParty, TotalNetAmount, SalesOrganization, CreationDate: lacuna sui nomi chiusa.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_BILLING_RUN

- **Oggetti:** `PROG ZNOVA_SD_BILLING_RUN`, `PROG ZNOVA_SD_BILLING_RUN_F01`
- **Livello oggi → raggiungibile:** D → A — A solo se esiste un oggetto rilasciato che permetta di scrivere l'assegnazione sulla fattura: SUPERATO: ora letta I_BillingDocumentTP (update)
- **Percorso:** `ON_STACK_LEVEL_A` (era ANY_TO_RESEARCH prima delle letture 09-followup); decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Assegna il numero di assegnazione (ZUONR = org. commerciale + numero fattura) alle fatture del giorno senza riferimento: UPDATE diretto su VBRK con checkbox di aggiornamento; le fatture sono già contabilizzate.

**Dimensione:** 22 + 37 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** UPDATE VBRK: D; VBRK SELECT *: C; I_BillingDocumentBasic: sola lettura.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: BDEF/API rilasciata di scrittura sulla fattura (nessuna lettura); Parità del processo standard (ipotesi).

**Livello di partenza (D) — evidenza:** UPDATE vbrk SET zuonr (include F01 r. 22) su fatture già contabilizzate: scrittura diretta su tabella SAP (VBRK C1 NOT_TO_BE_RELEASED, successore I_BillingDocumentBasic). Regola ATC scrittura→errore (deduzione D). Rischio funzionale: il campo non viene propagato alla registrazione contabile (ipotesi). ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); dati S/4 in locale; estensione di un'applicazione S/4; nessun utente non SAP; nessun hub multi-sistema; nessuna cadenza di rilascio indipendente → on-stack. Prima di 60: STANDARD_FIRST (parità non provata), ANY_TO_REMOVED (nessuna prova di non uso), KEY_USER_LEVEL_A (nessun punto di estensione), A_RETAIN (non è A), CUSTOM_API_RELEASE (no). La scrittura rilasciata ora è evidenziata (09-followup); restano ipotesi il pacchetto ABAP Cloud (D_ABAP_CLOUD_TARGET) e il resolver non eseguito.

**Rilievi dal codice / ATC:** UPDATE diretto su VBRK (D). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 3 | 2 | 3 | 2 | 3 | 3 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 1 | 2 | 4 | 3 | 5 | 1 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (22 + 37 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** l'assegnazione si può valorizzare nel processo di creazione della fattura (configurazione di copia/assegnazione) invece di correggerla dopo — ipotesi, nessuna fonte letta. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBRK-VBELN | I_BillingDocumentBasic.BillingDocument | letto nell'elenco campi (05-successors/I_BILLINGDOCUMENTBASIC.elements.txt) |
| VBRK-FKDAT | I_BillingDocumentBasic.BillingDocumentDate | letto nell'elenco campi (05-successors/I_BILLINGDOCUMENTBASIC.elements.txt) |
| VBRK-VKORG | I_BillingDocumentBasic.SalesOrganization | letto nell'elenco campi (05-successors/I_BILLINGDOCUMENTBASIC.elements.txt) |
| VBRK-FKSTO | I_BillingDocumentBasic.BillingDocumentIsCancelled | letto nell'elenco campi (05-successors/I_BILLINGDOCUMENTBASIC.elements.txt) |
| VBRK-ZUONR | I_BillingDocumentBasic.AssignmentReference (semantica da confermare) | letto nell'elenco campi (05-successors/I_BILLINGDOCUMENTBASIC.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBRK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_BillingDocumentBasic Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** BDEF/API rilasciata di scrittura sulla fattura (nessuna lettura); Parità del processo standard (ipotesi).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** AGGIORNAMENTO DI PERCORSO. Letta I_BILLINGDOCUMENTTP (C1 RELEASED): update (BillingDocument readonly), azioni CreateFromSDDocument, CreateCancellationDocument, PostToAccounting; I_BILLINGDOCUMENTREQUESTTP: CreateFromExternalData, Reject. Esiste quindi una scrittura rilasciata sulla fattura: percorso da ANY_TO_RESEARCH a ON_STACK_LEVEL_A (TO_ADAPT); non è più un caso singolo. Resta to_confirm che il campo di assegnazione (VBRK-ZUONR → AssignmentReference, letto in I_BillingDocumentBasic) sia aggiornabile con update di I_BillingDocumentTP: il controllo campo non è stato letto. Il livello D di partenza non cambia. Alternativa STANDARD_FIRST (valorizzare l'assegnazione alla creazione della fattura) resta ipotesi. Decisioni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- SUPERATO: «NESSUNA scrittura rilasciata letta … to_confirm» — I_BILLINGDOCUMENTTP è stata letta (update, PostToAccounting): vale l'aggiornamento 09-followup.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_CREDIT_CHECK

- **Oggetti:** `PROG ZNOVA_SD_CREDIT_CHECK`
- **Livello oggi → raggiungibile:** C → A — A con I_CreditManagementAccount (limite) — LACUNA: esposizione (SKFOR, SSOBL, SAUFT) assente nella vista → to_confirm; job → job applicativo (classe IF_APJ)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Job notturno del credito: clienti oltre la soglia % del fido (KLIMK) rispetto a SKFOR+SSOBL+SAUFT da KNKK, per area di controllo.

**Dimensione:** 27 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KNKK: C (NOT_RELEASED); I_CreditManagementAccount: C1 RELEASED.

**Chiamanti / dipendenze:** Dichiarato «nightly job» (commento): job non visibile (SM37 non letta).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Vista di esposizione rilasciata; Se il cliente usa SAP Credit Management FSCM; Job schedulato: non letto.

**Livello di partenza (C) — evidenza:** KNKK: C1 NOT_RELEASED, nessun successore dal sistema; assente nel Cloudification Repository. SI credit management (nota 2270544). Avvisi G5C/G5I (P(8,0) implicito, r. 22–23).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** KNKK non rilasciata; lacuna campi esposizione. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (27 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| KNKK-KKBER | I_CreditManagementAccount.CreditSegment (mappatura area→segmento da definire) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount (livello conto crediti per segmento, non per area di controllo KKBER) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-SKFOR | LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata | LACUNA reale (DDL letto) |
| KNKK-SSOBL | LACUNA reale: come sopra | LACUNA reale (DDL letto) |
| KNKK-SAUFT | LACUNA reale: come sopra | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** KNKK-SKFOR → LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata; KNKK-SSOBL → LACUNA reale: come sopra; KNKK-SAUFT → LACUNA reale: come sopra.

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SAP Credit Management (FIN-FSCM-CR) — nota 2270544 (testo non letto) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10. Estratto/sintesi: Il credit management classico (KNKK) è sostituito da SAP Credit Management FSCM (UKMBP_CMS_SGM, conto crediti per business partner e segmento); collegamento KNKK→FIN-FSCM come SI non trovato esplicitamente Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] KNKK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore (I_CreditManagementAccount C1 RELEASED è il candidato) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Vista di esposizione rilasciata; Se il cliente usa SAP Credit Management FSCM; Job schedulato: non letto.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Confermata la lacuna reale: I_CreditManagementAccount non espone SKFOR/SSOBL/SAUFT (esposizione); fonte rilasciata alternativa non ancora cercata. A resta to_confirm per questo; in attesa di D_CREDIT_MGMT.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_DELIVERY_DUE

- **Oggetti:** `PROG ZNOVA_SD_DELIVERY_DUE`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocumentItem (DeliveryStatus, TotalDeliveryStatus, Plant, Material, OrderQuantity, SalesDocumentRjcnReason: tutti nel file)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: righe d'ordine non ancora consegnate (VBAP per stabilimento, non rifiutate) con stato di consegna A/B da VBUP.

**Dimensione:** 38 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAP, VBUP: C.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** VBAP: C1 NOT_TO_BE_RELEASED (I_SalesDocumentItem); VBUP: C1 NOT_RELEASED, nessun successore dal sistema. SI VBUK/VBUP non confermato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAP/VBUP non rilasciate. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (38 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (38 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAP-VBELN | I_SalesDocumentItem.SalesDocument | letto nel DDL (09-followup/fields-all.md) |
| VBAP-POSNR | I_SalesDocumentItem.SalesDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| VBAP-MATNR | I_SalesDocumentItem.Material | letto nel DDL (09-followup/fields-all.md) |
| VBAP-KWMENG | I_SalesDocumentItem.OrderQuantity | letto nel DDL (09-followup/fields-all.md) |
| VBAP-VRKME | I_SalesDocumentItem.OrderQuantityUnit | letto nel DDL (09-followup/fields-all.md) |
| VBAP-WERKS | I_SalesDocumentItem.Plant | letto nel DDL (09-followup/fields-all.md) |
| VBAP-ABGRU | I_SalesDocumentItem.SalesDocumentRjcnReason | letto nel DDL (09-followup/fields-all.md) |
| VBUP-LFSTA | I_SalesDocumentItem.DeliveryStatus (o TotalDeliveryStatus) | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Models in Sales and Distribution (SD) — nota 2198647 (testo non letto) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10. Estratto/sintesi: VBUK/VBUP non nel Cloudification Repository; spostamento degli stati verso VBAK/VBAP NON confermato da fonti lette (pagine BW-BCT elencano ancora VBUK/VBUP come sorgenti): da verificare Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] VBAP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocumentItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBUK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore dal sistema Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBUP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore dal sistema Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 e C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_ENTRY

- **Oggetti:** `PROG ZNOVA_SD_ORDER_ENTRY`
- **Livello oggi → raggiungibile:** C → A — A: logica su I_SalesDocument; la dynpro va sostituita (abap2UI5 o Fiori) — o ritorno allo standard
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Visualizzazione rapida di un ordine (schermata dynpro 0100, call center): cliente, valore netto, valuta da VBAK.

**Dimensione:** 39 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK: C; Dynpro 0100 custom.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Se il call center usa il report e quanti utenti (nessun dato).

**Livello di partenza (C) — evidenza:** VBAK: C1 NOT_TO_BE_RELEASED, successore I_SalesDocument. Dynpro custom (CALL SCREEN 100, MODULE OUTPUT/INPUT): tecnologia classica.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK non rilasciata; dynpro custom. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (39 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (39 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** VA03 (o app Fiori di visualizzazione ordine) mostra molto più dei 3 campi: ipotesi, fonte non letta; da verificare con il call center. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KUNNR | I_SalesDocument.SoldToParty | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**

- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Se il call center usa il report e quanti utenti (nessun dato).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- La dynpro 0100 e lo status GUI NON sono nel mirror locale né registrati come parti: «dynpro custom 0100» è dedotto da CALL SCREEN 100 (r. 16) — parte dell'unità non letta/non verificata.

### Unità SD_ORDER_MONITOR

- **Oggetti:** `PROG ZNOVA_SD_ORDER_MONITOR`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument + I_Customer (aggregazione in CDS); l'ALV non è ammessa in ABAP Cloud: lista via abap2UI5 o app Fiori
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT


**Funzione (dal codice):** Lista ALV (CL_SALV_TABLE): intake ordini per cliente (numero e valore) in un periodo e organizzazione commerciale; sostituisce la vecchia lista ZSDL001 (non nel perimetro). Rilievo: READ TABLE … BINARY SEARCH su tabella clienti non ordinata.


**Dimensione:** 58 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, KNA1: C; CL_SALV_TABLE: NOT_RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** VBAK e KNA1: C1 NOT_TO_BE_RELEASED; CL_SALV_TABLE/CX_SALV_MSG: C1 NOT_RELEASED; TABLES vbak (istruzione obsoleta). Livello C.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK/KNA1 non rilasciate; ALV classica. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (58 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (58 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-KUNNR | I_SalesDocument.SoldToParty | letto nel DDL (09-followup/fields-all.md) |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |
| VBAK-ERDAT | I_SalesDocument.CreationDate | letto nel DDL (09-followup/fields-all.md) |
| VBAK-VKORG | I_SalesDocument.SalesOrganization | letto nel DDL (09-followup/fields-all.md) |
| KNA1-KUNNR | I_Customer.Customer | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-NAME1 | I_Customer.CustomerName (o OrganizationBPName1) | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |
| KNA1-LOEVM | I_Customer.DeletionIndicator | letto nell'elenco campi (05-successors/I_CUSTOMER.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KNA1 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Customer Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] CL_SALV_TABLE — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_STATUS

- **Oggetti:** `PROG ZNOVA_SD_ORDER_STATUS`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument (stati di testata esposti come associazioni _OverallSDProcessStatus/_OverallDeliveryStatus: valore non visibile nel file) e I_SalesDocumentItem (SDProcessStatus, DeliveryStatus) → to_confirm per il valore di testata
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report per il customer service: ordini degli ultimi N giorni non completati, con stato complessivo di testata (GBSTK, LFSTK da VBUK) e numero di posizioni aperte (GBSTA da VBUP).

**Dimensione:** 52 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, VBUK, VBUP: C.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Valore dello stato di testata (vista associata non letta).

**Livello di partenza (C) — evidenza:** VBAK: C; VBUK e VBUP: C1 NOT_RELEASED, nessun successore dal sistema; assenti nel Cloudification Repository. Spostamento degli stati verso VBAK/VBAP non confermato (SI 2198647 non letto).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBUK/VBUP non rilasciate. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (52 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (52 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-ERDAT | I_SalesDocument.CreationDate | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KUNNR | I_SalesDocument.SoldToParty | letto nel DDL (09-followup/fields-all.md) |
| VBAK-VKORG | I_SalesDocument.SalesOrganization | letto nel DDL (09-followup/fields-all.md) |
| VBUK-GBSTK | I_SalesDocument.OverallSDProcessStatus (campo diretto) | letto nel DDL (09-followup/fields-all.md) |
| VBUK-LFSTK | I_SalesDocument.OverallDeliveryStatus (campo diretto; anche OverallTotalDeliveryStatus) | letto nel DDL (09-followup/fields-all.md) |
| VBUP-GBSTA | I_SalesDocumentItem.SDProcessStatus | letto nel DDL (09-followup/fields-all.md) |


**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified Data Models in Sales and Distribution (SD) — nota 2198647 (testo non letto) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10. Estratto/sintesi: VBUK/VBUP non nel Cloudification Repository; spostamento degli stati verso VBAK/VBAP NON confermato da fonti lette (pagine BW-BCT elencano ancora VBUK/VBUP come sorgenti): da verificare Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBAP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocumentItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBUK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore dal sistema Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] VBUP — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore dal sistema Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_SALESDOCUMENTITEM — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 e C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Valore dello stato di testata (vista associata non letta).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letto I_SALESDOCUMENT: gli stati di testata sono campi diretti (OverallSDProcessStatus ← GBSTK, OverallDeliveryStatus ← LFSTK, OverallTotalDeliveryStatus). Lacuna chiusa. Stato di posizione: I_SalesDocumentItem.SDProcessStatus. Raggiungibile A senza to_confirm sui campi.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_ORDER_UPLOAD

- **Oggetti:** `PROG ZNOVA_SD_ORDER_UPLOAD`
- **Livello oggi → raggiungibile:** C → A — A con EML create su I_SalesOrderTP (_Item, _Partner, _ScheduleLine nel BDEF); upload da file locale non ammesso in ABAP Cloud (abap2UI5 con caricamento file o app)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Crea ordini di vendita dal file CSV dell'e-shop (cliente;materiale;quantità) con BAPI_SALESORDER_CREATEFROMDAT2 (prova di default) + commit; carica il file con GUI_UPLOAD.

**Dimensione:** 93 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BAPI_SALESORDER_CREATEFROMDAT2: C; GUI_UPLOAD: B; BDEF I_SALESORDERTP: RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20 (06-versions/PROG-ZNOVA_SD_ORDER_UPLOAD.json).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Copertura campi della BAPI nel BDEF (tipo ordine, org. commerciale, partner AG, posizioni, schedulazioni): da confermare in plan.

**Livello di partenza (C) — evidenza:** BAPI_SALESORDER_CREATEFROMDAT2: C1 NOT_TO_BE_RELEASED, successore BDEF I_SALESORDERTP (04-api-state; Cloudification Repository: C); GUI_UPLOAD: B; BAPI_TRANSACTION_COMMIT: A. Livello peggiore C. Nota: BAPI_SALESORDER_CHANGE (stesso gruppo) è B: classificazione diversa nello stesso gruppo funzioni, già segnalata dal ricercatore.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BAPI C (notToBeReleased); GUI_UPLOAD B. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 3 | 2 | 3 | 2 | 3 | 3 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (93 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 1 | 2 | 4 | 3 | 5 | 1 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (93 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** Nessuna funzione standard SAP che copra il bisogno è stata individuata con una fonte; non è la prima perché senza parità approvata la riga 10 non si applica.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo:** non applicabile (nessuna tabella SAP da sostituire).

**Simplification Item e fonti SAP:**
- [API_HUB] BAPI_SALESORDER_CREATEFROMDAT2 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 RELEASED, C1 NOT_TO_BE_RELEASED → I_SALESORDERTP (CR: notToBeReleased, C) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_SALESORDER_CHANGE — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C0 RELEASED, C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] GUI_UPLOAD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED (CR: classicAPI, B) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Copertura campi della BAPI nel BDEF (tipo ordine, org. commerciale, partner AG, posizioni, schedulazioni): da confermare in plan.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- CONFLITTO tra due fonti: GUI_UPLOAD. Sistema (API_STATE, 04-api-state-sap-objects.json): C1 NOT_RELEASED. Cloudification Repository on_premise (CR_DISCOVER-researcher-2-api.md): classicAPI, B. Regola della skill sap-clean-core-atc (§4): per i dati di rilascio si legge il dataset per l'edizione/release del sistema (on_premise) e lo stato della nota 3627152; se ancora discordano si registra «conflitto» con entrambe le fonti e i due livelli, mai il peggiore in silenzio. classicAPI (B) è una classificazione diversa dal contratto C1 (un oggetto classicAPI non è rilasciato per C1 per definizione): si tiene il livello B del dataset della release, dichiarando il conflitto; livello candidato alternativo C (nota 3627152 non letta, ATC non processato) → provvisorio. Il livello dell'unità resta C per BAPI_SALESORDER_CREATEFROMDAT2 (sistema C1 NOT_TO_BE_RELEASED e CR notToBeReleased: fonti concordi).
- Tipi DDIC (BAPI*/TLINE/RLGRAP/BDCDATA/BDCMSGCOLL…) NOT_RELEASED: criterio uniforme in tutte le unità — l'ATC «Usage of APIs» non controlla i tipi DDIC (blog SAP ATC ba-p/14186130), il loro stato è registrato ma NON determina il livello dell'unità (né B né C); il livello viene dagli oggetti eseguibili.
- MATNR a 18 caratteri (ty_line-matnr c LENGTH 18, r. 22) passato alla BAPI: aggiunta a D_MATNR_LENGTH.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_OUTPUT_MONITOR

- **Oggetti:** `PROG ZNOVA_SD_OUTPUT_MONITOR`
- **Livello oggi → raggiungibile:** C → A — A solo se si adotta l'output management S/4HANA (monitor standard dei messaggi di output) o una vista rilasciata: nessuna vista letta → to_confirm
- **Percorso:** `ANY_TO_RESEARCH` (caso singolo: Nessun successore rilasciato per NAST e la scelta dipende dall'adozione di Output Control: lavoro di una persona prima della wave); decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_OUTPUT_MGMT
- **Stato nel registro:** nessuno (lo decide il percorso)

**Funzione (dal codice):** Report: record di output (NAST) in errore (VSTAT = 2) per applicazione (V1) negli ultimi N giorni — conferme d'ordine e fatture non emesse.

**Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** NAST: C (NOT_RELEASED).

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Se il cliente usa Output Control o NAST; Vista rilasciata di lettura dei messaggi di output (nessuna trovata).

**Livello di partenza (C) — evidenza:** NAST: C1 NOT_RELEASED, nessun successore dal sistema; I_NastOutputMessage e I_OutputRequest non trovate nel Cloudification Repository (CR_DISCOVER-researcher-1b-simplification.md §6). SI Output Control (nota 2228611).

**Percorso — giustificazione:** Riga ANY_TO_RESEARCH (999): evidenza mancante per le righe precedenti: Nessun successore rilasciato per NAST e la scelta dipende dall'adozione di Output Control: lavoro di una persona prima della wave. Segnali AEM per quando l'evidenza ci sarà: on-stack (stessa transazione S/4, dati locali, nessun utente non SAP). Nel livello raggiungibile resta A (to_confirm), mai C o D per il dubbio.

**Rilievi dal codice / ATC:** NAST non rilasciata, nessun successore. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: ipotesi (nessun successore rilasciato per NAST) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (31 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: ipotesi (nessun successore rilasciato per NAST); altri criteri: ipotesi dell'analisi su dimensione (31 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** monitor dei messaggi di output nel processo standard — da verificare se il cliente ha adottato Output Control o usa ancora la condition technique (NAST). Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| NAST-* | nessuna vista rilasciata trovata (I_NastOutputMessage, I_OutputRequest non presenti nel Cloudification Repository; ricerca I_CREDIT… non pertinente) | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** NAST-* → nessuna vista rilasciata trovata (I_NastOutputMessage, I_OutputRequest non presenti nel Cloudification Repository; ricerca I_CREDIT… non pertinente).

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] S/4HANA Output Control (output management) — nota 2228611 (citata; 2470711 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/8308e6d301d54584a33cd04a9861bc52/d736578415a340cba84b944798a699b5.html — 2023.latest, letta 2026-12-10. Estratto/sintesi: Output management sostituisce NAST; testo del SI su NAST non letto; NAST ancora presente sul sistema (API_STATE NOT_RELEASED) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] NAST — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Se il cliente usa Output Control o NAST; Vista rilasciata di lettura dei messaggi di output (nessuna trovata).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- DECISIONE COMUNE AGGIUNTA: D_OUTPUT_MGMT (Output Control o NAST), in decisions.json. Perché resta un caso singolo (ANY_TO_RESEARCH) anche dopo la decisione: (1) se si adotta Output Control il percorso è STANDARD_FIRST in due tempi (adozione dell'app/monitor standard, poi il codice custom al decommissioning): lo fa una persona, non una wave; (2) se si resta su NAST non esiste una vista rilasciata di lettura (I_NastOutputMessage e I_OutputRequest non trovate nel CR: lacuna reale) né una classic API B, quindi il programma non ha un successore su cui riscrivere automaticamente. Sono quindi le persone a dover cercare/costruire la fonte dopo la decisione. Nessuno status nel registro (percorso di persona).
- I PUNTEGGI di livello 5/4 della tabella opzioni per RAP+Fiori e abap2UI5 NON hanno come fonte lo stato di rilascio dei successori: per NAST nessun successore rilasciato esiste. Vanno letti come «ipotesi» e valgono solo se si adotta Output Management o si trova una vista rilasciata; SUPERATA la fonte «05-successors, api-state» in quelle righe.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_PRICE_LIST

- **Oggetti:** `PROG ZNOVA_SD_PRICE_LIST`, `TABL ZNOVA_PRCACHE` (package ZNOVA)
- **Livello oggi → raggiungibile:** C → A — A con I_Product (CreationDate); file a formato fisso su stampa/output da riprogettare
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_MATNR_LENGTH
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Listino per gli agenti in file a formato fisso (materiale 18 + org. commerciale 4 + prezzo 15) dalla tabella cache ZNOVA_PRCACHE; aggiunge in coda i materiali creati oggi (MARA-ERSDA).

**Dimensione:** 49 righe; tabella 15. Cloni: nessuno (cloneOf = null).

**Touchpoint:** MARA: C; ZNOVA_PRCACHE: custom.

**Chiamanti / dipendenze:** ZNOVA_PRCACHE ← ZNOVA_SD_PRICE_LIST. Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Chi popola ZNOVA_PRCACHE (nessuno nel perimetro scrive la tabella: è alimentata fuori?).

**Livello di partenza (C) — evidenza:** MARA: C1 NOT_TO_BE_RELEASED (successore I_Product.CreationDate); tabella custom ZNOVA_PRCACHE con ZNOVA_MATNR18 (A). Livello C.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** MARA non rilasciata; MATNR a 18 caratteri; cache senza scrittore nel perimetro. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (49 righe; tabella 15) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| MARA-ERSDA | I_Product.CreationDate | letto nell'elenco campi (05-successors/I_PRODUCT.elements.txt) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10. Estratto/sintesi: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] MARA — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_Product, I_ProductProcurement, I_ProductQM, I_ProductSales, I_ProductStorage_2 Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Chi popola ZNOVA_PRCACHE (nessuno nel perimetro scrive la tabella: è alimentata fuori?).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Findings per oggetto: ZNOVA_PRCACHE non referenzia MARA (il «MARA non rilasciata» appartiene al report): usa MANDT, VKORG, KSCHA, CUKY e il tipo custom ZNOVA_MATNR18, il cui stato di rilascio non è verificato; livello C = livello dell'unità. MATNR a 18 caratteri già in D_MATNR_LENGTH.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità SD_PRICING_REPORT

- **Oggetti:** `PROG ZNOVA_SD_PRICING_REPORT`
- **Livello oggi → raggiungibile:** C → A — A con I_SalesDocument + I_SalesDocumentPricingElement (ConditionRateValue visto; ConditionType/ConditionAmount da confermare)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report del controlling vendite: valori di condizione (KONV) per ordine e tipo condizione, con filtro su ordini/date.

**Dimensione:** 64 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** VBAK, KONV: C; I_SalesDocumentPricingElement: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Campi ConditionType/ConditionAmount dei rilasciati.

**Livello di partenza (C) — evidenza:** VBAK e KONV: C1 NOT_TO_BE_RELEASED; SELECT su KONV dentro LOOP (r. 38–43). Avviso del sistema per KONV non presente nel controllo di sintassi (nessuna riga).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** VBAK/KONV non rilasciate; SELECT in LOOP. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (64 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (64 righe) e dipendenze |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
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
| VBAK-VBELN | I_SalesDocument.SalesDocument (chiave) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-ERDAT | I_SalesDocument.CreationDate | letto nel DDL (09-followup/fields-all.md) |
| VBAK-KNUMV | I_SalesDocument.SalesDocumentCondition (= numero documento di pricing) | letto nel DDL (09-followup/fields-all.md) |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | letto nel DDL (09-followup/fields-all.md) |
| KONV-KNUMV | nessun campo PricingDocument: chiave dei rilasciati = SalesDocument (+SalesDocumentItem) + PricingProcedureStep + PricingProcedureCounter; il legame è interno (PricingDocument = SalesDocumentCondition): si passa dal numero documento di vendita | letto nell'elenco campi (05-successors/.elements.txt) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (vista di posizione; la vista di testata ha solo le condizioni di testata) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KSCHL | ...PricingElement.ConditionType | letto nel DDL (09-followup/fields-all.md) |
| KONV-KBETR | ...PricingElement.ConditionRateValue (anche ConditionRateAmount) | letto nel DDL (09-followup/fields-all.md) |
| KONV-KWERT | ...PricingElement.ConditionAmount | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SD Pricing: Data Model Changes — nota 2267308 (ID del SI non letto); 2198647, 2224436 — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — lista di preparazione 1709.latest; letta 2026-12-10. Estratto/sintesi: KONV sostituita da PRCD_ELEMENTS come tabella dei dati di pricing del documento (dedotto: la tabella esiste in 2025.002 nella pagina «API CDS Views for Purchase Order»; testo del SI non letto) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] VBAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SalesDocument Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] KONV — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_SlsPrcgConditionRecord (per le condizioni del documento: I_SalesDocItemPricingElement ecc.) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Campi ConditionType/ConditionAmount dei rilasciati.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti ConditionType, ConditionAmount, ConditionRateValue nei pricing element rilasciati; il join per KNUMV diventa per SalesDocument (nessun PricingDocument). Lacuna chiusa; il SELECT in LOOP si trasforma in un solo SELECT.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

## Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

Aggiunta dal passo CR_ESTIMATE (A-13, skill sap-erp-clean-core-refactor in modalità estimate, bande di PATTERNS.md §13), senza nuove letture SAP: riusa il discover sopra. Stima sulla scelta primaria di ogni unità; un impegno alto non abbassa il livello. Tariffa (cleancore.personDayRate) non impostata: solo giorni persona. Somme del programma, metodo, ipotesi e attività preliminare abap2UI5 (fuori dalle unità) in docs/program/estimate/summary.md; la base di ogni intervallo è nel dossier dell'unità.

| Unità | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza |
|---|---|---|---|---|---|---|---|
| SD_ORDER_READER | K1 · Già A: prova del livello, nessuna riscrittura | 1 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media |
| SD_ORDER_DAO | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| SD_CUSTOMER | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| SD_DOC_FLOW | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| SD_TOP_CUSTOMERS | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| SD_PRICING | K2 · Classi e moduli di lettura → viste CDS rilasciate | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | media |
| SD_ORDER_API | K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio) | 1 | B → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 | media |
| SD_ORDER_PRICE_RFC | K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio) | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 5–12 | bassa |
| SD_DELIVERY_DUE | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media |
| SD_ORDER_ENTRY | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media |
| SD_ORDER_MONITOR | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media |
| SD_ORDER_STATUS | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media |
| SD_PRICE_LIST | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 2 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–7 (era 4–8, dopo le risposte del ricercatore) | bassa |
| SD_PRICING_REPORT | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media |
| SD_CREDIT_CHECK | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–8 (era 4–10, dopo le risposte del ricercatore) | bassa |
| SD_BILLING_RUN | K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 2 | D → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa |
| SD_ORDER_UPLOAD | K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 | bassa |
| SD_OUTPUT_MONITOR | K6 · Caso singolo (output NAST) | 1 | C → A | ANY_TO_RESEARCH | ON_STACK_LEVEL_A_ABAP2UI5 | 4–12 | bassa |
| SD_CHECK_ORDER_EXIT | K7 · Candidati al ritiro (decommissioning) | 1 | C → Removed | ANY_TO_REMOVED | ANY_TO_REMOVED | 1–3 | bassa |
| **Totale package** | | **23** | | | | **55,1–124,5** | |

Aggiornamento dopo le risposte del ricercatore (docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10): intervalli rivisti per SD_PRICE_LIST, SD_CREDIT_CHECK; motivi nel dossier di ogni unità e in docs/program/estimate/summary.md.

## Aggiornamento CC_POTENTIAL_REPORT (2026-12-10, A-07)

Allineamento al potenziale (docs/program/potential.json) dopo la revisione dell'architetto; le righe sopra restano come erano, dove differiscono valgono queste.

| Unità | Percorso | Impegno (gg persona) | Prima |
|---|---|---|---|
| SD_BILLING_RUN | ON_STACK_LEVEL_A (decisioni D_ABAP_CLOUD_TARGET, D_UI_REPORTS, D_JE_ACTION_PARAMS) | **6–14** | 5–12 |
| SD_OUTPUT_MONITOR | **ON_STACK_LEVEL_A** in wave dopo D_OUTPUT_MGMT (era ANY_TO_RESEARCH) | **4–10** | 4–12 |
| **Totale package** | | **56,1–124,5** | 55,1–124,5 |

- **Nessun caso singolo nel package:** con Output Control la lettura rilasciata è CL_APOC_OUTPUT_REQUEST_API (stato 5 = Errore); SD_OUTPUT_MONITOR è una riscrittura on-stack A (cluster K4) da confermare (TO_CONFIRM) con la prova su un documento in errore; con KEEP_NAST tornerebbe caso singolo. Superata la riga «Casi singoli» sopra.
- SD_BILLING_RUN: la scrittura passa dalla fattura SD (AssignmentReference readonly) alla posizione cliente del documento contabile (EML Change su I_JournalEntryTP), con conferma dello scopo e collaudo vendite/contabilità.
- SD_CHECK_ORDER_EXIT (ritiro): nel registro e nel potenziale porta il livello di oggi C (nessun livello obiettivo), non «Removed»; in units.json resta «Removed».
- Programma: 127,9–293 giorni persona (docs/program/estimate/summary.md, sezione «Aggiornamento CC_POTENTIAL_REPORT»).
