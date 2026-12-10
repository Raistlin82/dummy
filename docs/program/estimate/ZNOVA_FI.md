# Stima Clean Core — package ZNOVA_FI

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura · passo CR_DISCOVER · letture SAP del 2026-12-10. Livello obiettivo: A dove possibile (ABAP Cloud è disponibile su questa release), altrimenti B.

Descrizione: Contabilità: ratei, credito, partite clienti/fornitori, documenti, solleciti, chiusura d'anno.

Oggetti del package nel perimetro: 15; unità logiche con oggetto principale in questo package: 11. Contesto: docs/program/system-info.md, docs/program/research/CR_DISCOVER/sap-reads-summary.md.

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
| FI_POSTING | 3 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_CREDIT_EXPOSURE | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_CUSTOMER_ITEMS | 2 | Unknown | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_GL_ACCOUNTS | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_JOURNAL_READER | 1 | A | A | A_RETAIN | NO_CHANGE |
| FI_DOC_REPORT | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_DUNNING_NOTES | 2 | D | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_OPEN_ITEMS | 1 | Unknown | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_PAYMENT_LIST | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_VENDOR_AGING | 1 | Unknown | A | ON_STACK_LEVEL_A | TO_ADAPT |
| FI_YEAR_END_CLOSE | 1 | C | A | ON_STACK_LEVEL_A | TO_ADAPT |

**Casi singoli:** nessuno.

**Candidati al ritiro (segnale di non uso, per il decommissioning):** nessuno.

## Unità logiche

### Unità FI_POSTING

- **Oggetti:** `FUGR ZNOVA_FI_POSTING`, `TTYP ZNOVA_TT_ACCCR`, `TTYP ZNOVA_TT_ACCGL`
- **Livello oggi → raggiungibile:** C → A — A con EML su I_JOURNALENTRYTP (azione Post) — copertura dei campi da confermare
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Modulo funzione Z_NOVA_FI_POST_DOCUMENT: registra le scritture di competenza mensili (ratei) dal foglio di budget; in prova usa BAPI_ACC_DOCUMENT_CHECK, altrimenti BAPI_ACC_DOCUMENT_POST + BAPI_TRANSACTION_COMMIT. I due tipi tabella tipizzano i parametri.

**Dimensione:** 47 righe nel modulo. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BAPI_ACC_DOCUMENT_POST/CHECK: C (notToBeReleased); BAPI_TRANSACTION_COMMIT: A; BDEF I_JOURNALENTRYTP: C1 RELEASED (azioni Post, Reverse, Change; funzione Validate).

**Chiamanti / dipendenze:** Nessun chiamante statico del modulo (07-usages): attributo di richiamo remoto non verificato; chiamanti dinamici/job non visibili.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Operazioni e campi obbligatori di I_JOURNALENTRYTP Post: BDEF letto ma azioni/limiti non verificati (CR_DISCOVER-researcher-2-api.md §2); Fonte dei dati (foglio di budget): nessun chiamante trovato → chi la usa è ignoto.

**Livello di partenza (C) — evidenza:** BAPI_ACC_DOCUMENT_POST e _CHECK: C1 NOT_TO_BE_RELEASED, successore non indicato dal sistema (04-api-state); Cloudification Repository: notToBeReleased, C (CR_DISCOVER-researcher-2-api.md §1). Strutture BAPIACHE09: C1 NOT_RELEASED. BAPI_TRANSACTION_COMMIT: C1 RELEASED. Nessun errore di sintassi. ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BAPI C (notToBeReleased) senza successore indicato; scrittura contabile. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 2 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (47 righe nel modulo) e dipendenze |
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
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BAPI_ACC_DOCUMENT_POST — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED, successore non indicato (CR: notToBeReleased, C) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BAPI_TRANSACTION_COMMIT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Operazioni e campi obbligatori di I_JOURNALENTRYTP Post: BDEF letto ma azioni/limiti non verificati (CR_DISCOVER-researcher-2-api.md §2); Fonte dei dati (foglio di budget): nessun chiamante trovato → chi la usa è ignoto.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Remote-enabled: attributo non verificato (SUPERATA l'affermazione «non è remote-enabled nel sorgente letto»). Findings per oggetto: i TTYP ZNOVA_TT_ACCCR/ACCGL non sono nel mirror (tipo di riga non letto): livello dell'unità, non dell'oggetto.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_CREDIT_EXPOSURE

- **Oggetti:** `CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE`
- **Livello oggi → raggiungibile:** C → A — A con I_CreditManagementAccount (C1 RELEASED); LACUNA: campi di esposizione (SKFOR, SSOBL) non presenti nella vista → to_confirm
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_CREDIT_MGMT, D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Credito residuo di un cliente in un'area di controllo crediti: KLIMK − SKFOR − SSOBL letto da KNKK.

**Dimensione:** 26 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** KNKK: C (NOT_RELEASED); I_CreditManagementAccount: C1 RELEASED; I_CreditManagementBP: RELEASED; I_CreditManagementPartner: NOT_RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico (07-usages).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Vista rilasciata per l'esposizione (SKFOR/SSOBL/SAUFT): nessuna letta (SAPSearch I_CREDITMANAGEMENT*, I_CRDTMGMT*); Se il cliente usa SAP Credit Management FSCM.

**Livello di partenza (C) — evidenza:** KNKK: C1 NOT_RELEASED, nessun successore dal sistema; assente nel Cloudification Repository (CR_DISCOVER-researcher-1-tabelle.md). Il Simplification Item sul credit management (nota 2270544) segnala il passaggio a SAP Credit Management FSCM. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** KNKK non rilasciata; successore con lacuna di campi. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 4 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (26 righe) e dipendenze |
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
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount (livello conto crediti per segmento, non per area di controllo KKBER) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-KKBER | I_CreditManagementAccount.CreditSegment (mappatura area→segmento da definire) | letto nel DDL (09-followup/fields-all.md) |
| KNKK-SKFOR | LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata | LACUNA reale (DDL letto) |
| KNKK-SSOBL | LACUNA reale: come sopra | LACUNA reale (DDL letto) |

**Lacune di campo reali (dopo le letture 09-followup):** KNKK-SKFOR → LACUNA reale: nessun campo di esposizione in I_CreditManagementAccount; altra fonte rilasciata non ancora cercata; KNKK-SSOBL → LACUNA reale: come sopra.

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] SAP Credit Management (FIN-FSCM-CR) — nota 2270544 (testo non letto) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/1a8702ed544f46be9b339b44d4580b6b/0652d1579b2bc37de10000000a4450e5.html — letta 2026-12-10. Estratto/sintesi: Il credit management classico (KNKK) è sostituito da SAP Credit Management FSCM (UKMBP_CMS_SGM, conto crediti per business partner e segmento); collegamento KNKK→FIN-FSCM come SI non trovato esplicitamente Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] KNKK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_RELEASED, nessun successore (I_CreditManagementAccount C1 RELEASED è il candidato) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** Vista rilasciata per l'esposizione (SKFOR/SSOBL/SAUFT): nessuna letta (SAPSearch I_CREDITMANAGEMENT*, I_CRDTMGMT*); Se il cliente usa SAP Credit Management FSCM.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Confermata la lacuna reale: I_CreditManagementAccount ha il limite (CustomerCreditLimitAmount) ma NON l'esposizione; un'altra fonte rilasciata non è stata cercata. Raggiungibile A resta to_confirm per questo solo motivo; resta in attesa di D_CREDIT_MGMT.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_CUSTOMER_ITEMS

- **Oggetti:** `CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS`, `INTF ZIF_NOVA_FI_ITEMS`
- **Livello oggi → raggiungibile:** Unknown → A — A con I_OperationalAcctgDocItem (ClearingDate, Customer, AmountInCompanyCodeCurrency)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Partite cliente di una società: aperte (BSID) e compensate dell'ultimo biennio (BSAD) con flag «aperta».

**Dimensione:** classe 27 righe, interfaccia 16. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BSID, BSAD: nessun contratto (Unknown); I_OperationalAcctgDocItem: C1 RELEASED.

**Chiamanti / dipendenze:** L'interfaccia ZIF_NOVA_FI_ITEMS ha come unica implementazione la classe; nessun chiamante della classe (07-usages).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: API_STATE di BSID_VIEW/BSAD_VIEW come DDLS (HTTP 400) e come TABL (nessun contratto): livello di BSID/BSAD non determinabile; Comportamento di una SELECT su BSID/BSAD in 2025 (viste di compatibilità su ACDOCA): non verificato.

**Livello di partenza (Unknown) — evidenza:** BSID e BSAD: nessun contratto API sul sistema (lista vuota) e assenti nel Cloudification Repository → stato di rilascio mancante, non è un D. Il controllo di sintassi indica «Use the associated entity BSID_VIEW / BSAD_VIEW» (SELECT 533, r. 12 e 20). Livello peggiore noto provvisorio: C. ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BSID/BSAD senza stato di rilascio (Unknown); avvisi SELECT(533). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (classe 27 righe, interfaccia 16) e dipendenze |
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
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-KUNNR | I_OperationalAcctgDocItem.Customer | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSID-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
| BSID-* | I_OperationalAcctgDocItem con ClearingDate vuota (partite aperte); compensazione: ClearingJournalEntry (ClearingAccountingDocument è DEPRECATO) | letto nel DDL (09-followup/fields-all.md) |
| BSAD-* | I_OperationalAcctgDocItem con ClearingDate valorizzata; usare ClearingJournalEntry e ClearingJournalEntryFiscalYear (i campi ClearingAccountingDocument/ClearingDocFiscalYear sono deprecati) | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BSID — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSAD — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** API_STATE di BSID_VIEW/BSAD_VIEW come DDLS (HTTP 400) e come TABL (nessun contratto): livello di BSID/BSAD non determinabile; Comportamento di una SELECT su BSID/BSAD in 2025 (viste di compatibilità su ACDOCA): non verificato.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Partite compensate: usare ClearingJournalEntry/ClearingJournalEntryFiscalYear; ClearingAccountingDocument e ClearingDocFiscalYear sono DEPRECATI nella vista. Il livello di partenza resta Unknown (BSID/BSAD senza contratti API).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Regola unica per i 4 Unknown (FI_CUSTOMER_ITEMS, FI_OPEN_ITEMS, FI_VENDOR_AGING, MM_MASS_CHANGE): «Unknown (peggiore noto provvisorio C)». BSxx: nessun contratto API sul sistema e nessun record nel Cloudification Repository = nessuna evidenza di stato di rilascio; l'avviso di sintassi SELECT(533) «Use the associated entity X_VIEW» non è uno stato di rilascio. Diverso da MKPF/MSEG/MARD/MBEW (avviso G2L): lì il sistema dà uno stato esplicito (C1 NOT_TO_BE_RELEASED o NOT_RELEASED) → C.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_GL_ACCOUNTS

- **Oggetti:** `CLAS ZCL_NOVA_FI_GL_ACCOUNTS`
- **Livello oggi → raggiungibile:** C → A — A con I_GLAccountInCompanyCode.IsOpenItemManaged e I_GLAccountText.GLAccountName
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Conto di mastro gestito a partite aperte nella società (SKB1-XOPVW) e testo del conto (SKAT).

**Dimensione:** 34 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** SKB1: C; SKAT: C; I_GLAccountInCompanyCode, I_GLAccountText: C1 RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: nessuna evidenza tecnica ulteriore.

**Livello di partenza (C) — evidenza:** SKB1 e SKAT: C1 NOT_TO_BE_RELEASED con successori I_GLACCOUNTINCOMPANYCODE e I_GLACCOUNTTEXT (04-api-state); Cloudification Repository: C. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** SKB1/SKAT non rilasciate; successori rilasciati con tutti i campi. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 4 | 4 | 4 | 3 | 5 | 4 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (34 righe) e dipendenze |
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
| SKB1-XOPVW | I_GLAccountInCompanyCode.IsOpenItemManaged | letto nell'elenco campi (05-successors/I_GLACCOUNTINCOMPANYCODE.elements.txt) |
| SKAT-TXT50 | I_GLAccountText.GLAccountName | letto nell'elenco campi (05-successors/I_GLACCOUNTTEXT.elements.txt) |
| SKAT-SPRAS | I_GLAccountText.Language | letto nell'elenco campi (05-successors/I_GLACCOUNTTEXT.elements.txt) |
| SKAT-KTOPL | I_GLAccountText.ChartOfAccounts | letto nell'elenco campi (05-successors/I_GLACCOUNTTEXT.elements.txt) |
| SKAT-SAKNR | I_GLAccountText.GLAccount | letto nell'elenco campi (05-successors/I_GLACCOUNTTEXT.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] SKB1 — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_GLAccountInCompanyCode Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] SKAT — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_GLAccountText Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** nessuno oltre ai limiti generali (ATC non processato, nessun dato d'uso).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_JOURNAL_READER

- **Oggetti:** `CLAS ZCL_NOVA_FI_JOURNAL_READER`
- **Livello oggi → raggiungibile:** A → A — già A
- **Percorso:** `A_RETAIN`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** NO_CHANGE

**Funzione (dal codice):** Registrazioni contabili di una società e anno, lette dalla vista rilasciata I_JournalEntry (prime 100).

**Dimensione:** 31 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** I_JournalEntry: C1 RELEASED.

**Chiamanti / dipendenze:** Nessun chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: ATC sull'unità; Prova della versione linguistica ABAP for Cloud Development.

**Livello di partenza (A) — evidenza:** Tocca solo I_JournalEntry (C1 RELEASED sul sistema). Nessun errore di sintassi. Provvisorio: ATC non processato; versione linguistica ABAP Cloud non provata.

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
- [API_HUB] I_JOURNALENTRY — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** ATC sull'unità; Prova della versione linguistica ABAP for Cloud Development.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Elementi di dati classici NON verificati: il sorgente usa BELNR_D, BLART, BUDAT, BUKRS, GJAHR come tipi (r. 4–7) mentre «tocca solo I_JournalEntry»; solo WERKS_D e LGORT_D sono stati letti con API_STATE. Punto non verificato: il livello A resta provvisorio.
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_DOC_REPORT

- **Oggetti:** `PROG ZNOVA_FI_DOC_REPORT`
- **Livello oggi → raggiungibile:** C → A — A: logica su I_JournalEntry + I_OperationalAcctgDocItem; l'interfaccia classica va sostituita (abap2UI5 o Fiori)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: documento contabile (BKPF) con le sue posizioni (BSEG), stampato come lista.

**Dimensione:** 38 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BKPF, BSEG: C; I_JournalEntry, I_OperationalAcctgDocItem: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione né SUBMIT trovati (parts-raw).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Parità con FB03 (ipotesi, non verificata).

**Livello di partenza (C) — evidenza:** BKPF e BSEG: C1 NOT_TO_BE_RELEASED con successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM (04-api-state); CR: C. Interfaccia classica (PARAMETERS, WRITE, ULINE).

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BKPF/BSEG non rilasciate; UI classica. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (38 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (38 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** FB03 (visualizza documento) o l'app Fiori di visualizzazione registrazioni copre testata e posizioni — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BELNR | I_JournalEntry.AccountingDocument | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-GJAHR | I_JournalEntry.FiscalYear | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BUDAT | I_JournalEntry.PostingDate | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-WAERS | I_JournalEntry.TransactionCurrency | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BSEG-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSEG-KOART | I_OperationalAcctgDocItem.FinancialAccountType | letto nel DDL (09-followup/fields-all.md) |
| BSEG-HKONT | I_OperationalAcctgDocItem.GLAccount | letto nel DDL (09-followup/fields-all.md) |
| BSEG-SHKZG | I_OperationalAcctgDocItem.DebitCreditCode | letto nel DDL (09-followup/fields-all.md) |
| BSEG-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BKPF — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_JournalEntry Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSEG — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_OperationalAcctgDocItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_JOURNALENTRY — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Parità con FB03 (ipotesi, non verificata).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Campi di I_OperationalAcctgDocItem e I_JournalEntry letti; nessuna lacuna.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_DUNNING_NOTES

- **Oggetti:** `PROG ZNOVA_FI_DUNNING_NOTES`, `PROG ZNOVA_FI_DUNNING_NOTES_TOP`
- **Livello oggi → raggiungibile:** D → A — A con EML su I_JournalEntryTP (azione Change) — da confermare che DocumentReferenceID sia modificabile; lettura su I_OperationalAcctgDocItem (LastDunningDate)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report con checkbox di aggiornamento: legge le partite cliente sollecitate in una data (BSID-MADAT) e scrive nel campo riferimento (XBLNR) del documento BKPF il testo «DUN<data>».

**Dimensione:** 37 + 13 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** UPDATE BKPF: D (scrittura su tabella SAP); BSID: Unknown; I_JOURNALENTRYTP: C1 RELEASED (azione Change).

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Campi modificabili dell'azione Change di I_JOURNALENTRYTP (BDEF letto, limiti non verificati); Ragione di business della marcatura XBLNR (team incassi).

**Livello di partenza (D) — evidenza:** UPDATE bkpf SET xblnr (r. 30): scrittura diretta su tabella SAP non rilasciata (C1 NOT_TO_BE_RELEASED). La regola «Usage of APIs» dell'ATC classifica la scrittura come errore (blog SAP ATC ba-p/14186130, letto 2026-12-10; mappa errore→D è una deduzione, CR_DISCOVER-researcher-3-concetti.md §3). BSID: nessun contratto (Unknown), ma D già determinato dalla scrittura. ATC non processato: conferma pendente.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (scrittura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.


**Rilievi dal codice / ATC:** UPDATE diretto su BKPF (D); BSID senza stato. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|

| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 3 | 2 | 3 | 2 | 3 | 3 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (37 + 13 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 1 | 2 | 4 | 3 | 5 | 1 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (37 + 13 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** la cronologia solleciti è già tenuta dal processo standard (F150, storico sollecito per partita): marcare XBLNR potrebbe non servire — ipotesi da verificare col team incassi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-MADAT | I_OperationalAcctgDocItem.LastDunningDate | letto nel DDL (09-followup/fields-all.md) |
| BKPF-XBLNR | I_JournalEntry.DocumentReferenceID | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BKPF — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_JournalEntry Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSID — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BDEF rilasciati I_SALESORDERTP, I_PURCHASEORDERTP_2, I_JOURNALENTRYTP — docs/program/research/CR_DISCOVER/05-successors/*.bdef.txt — S4H, letto 2026-12-10. Estratto/sintesi: I_SALESORDERTP: create/update con _Item, _Partner, _Text, _PricingElement, _ScheduleLine; I_PURCHASEORDERTP_2: create/update/delete con _PurchaseOrderItem; I_JOURNALENTRYTP: Post, Reverse, Change, Validate Perché conta: indica la scrittura rilasciata disponibile (operazioni e limiti da verificare in plan).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Campi modificabili dell'azione Change di I_JOURNALENTRYTP (BDEF letto, limiti non verificati); Ragione di business della marcatura XBLNR (team incassi).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letto D_JournalEntryChangeParameter (R_JournalEntryTP, azione Change): DocumentReferenceID (xblnr1) e DocumentHeaderText sono modificabili → la scrittura di XBLNR è coperta da I_JournalEntryTP Change (confermato, non più to_confirm). BSID-MADAT → I_OperationalAcctgDocItem.LastDunningDate (letto). Livello D e percorso invariati. Resta da vedere solo se serve scrivere sulle posizioni (qui no).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_OPEN_ITEMS

- **Oggetti:** `PROG ZNOVA_FI_OPEN_ITEMS`
- **Livello oggi → raggiungibile:** Unknown → A — A con I_OperationalAcctgDocItem (o I_GLAccountLineItem, C1 RELEASED secondo il Cloudification Repository)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: partite aperte dei conti di mastro di compensazione (BSIS) con saldo; checklist di chiusura, passo 14.

**Dimensione:** 29 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BSIS: Unknown; I_OperationalAcctgDocItem: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Stato di BSIS_VIEW come DDLS (HTTP 400).

**Livello di partenza (Unknown) — evidenza:** BSIS: nessun contratto API sul sistema e assente nel Cloudification Repository → stato di rilascio mancante. Avviso di sintassi SELECT(533) «Use the associated entity BSIS_VIEW» (r. 15). Provvisorio: C. ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BSIS senza stato di rilascio (Unknown). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (29 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (29 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** FBL3N (partite del conto di mastro) o app Fiori equivalente — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BSIS-HKONT | I_OperationalAcctgDocItem.GLAccount (o I_GLAccountLineItem) | letto nel DDL (09-followup/fields-all.md) |
| BSIS-BUDAT | I_OperationalAcctgDocItem.PostingDate | letto nel DDL (09-followup/fields-all.md) |
| BSID-BELNR | I_OperationalAcctgDocItem.AccountingDocument | letto nel DDL (09-followup/fields-all.md) |
| BSID-GJAHR | I_OperationalAcctgDocItem.FiscalYear | letto nel DDL (09-followup/fields-all.md) |
| BSID-BUZEI | I_OperationalAcctgDocItem.AccountingDocumentItem | letto nel DDL (09-followup/fields-all.md) |
| BSEG-SHKZG | I_OperationalAcctgDocItem.DebitCreditCode | letto nel DDL (09-followup/fields-all.md) |
| BSID-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BSEG — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_OperationalAcctgDocItem Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSID — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSIS — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Stato di BSIS_VIEW come DDLS (HTTP 400).

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** I_OperationalAcctgDocItem ha GLAccount, PostingDate, DebitCreditCode, ClearingDate (letti). Livello di partenza invariato (BSIS senza contratti: Unknown).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Regola unica per i 4 Unknown: «Unknown (peggiore noto provvisorio C)»; BSIS senza contratto API e senza record nel CR; SELECT(533) non è uno stato di rilascio (vedi FI_CUSTOMER_ITEMS).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_PAYMENT_LIST

- **Oggetti:** `PROG ZNOVA_FI_PAYMENT_LIST`
- **Livello oggi → raggiungibile:** C → A — A: SELECT con aggregazione su I_JournalEntry (PostingDate, AccountingDocumentType) — il SQL nativo sparisce
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: numero di documenti di pagamento (tipo ZP) per giorno, letto con SQL nativo (cursore) su BKPF.

**Dimensione:** 51 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** EXEC SQL su BKPF: C + istruzione critica; I_JournalEntry: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica del 2026-11-20 (06-versions/PROG-ZNOVA_FI_PAYMENT_LIST.json).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Livello dell'istruzione EXEC SQL secondo l'ATC (non eseguito).

**Livello di partenza (C) — evidenza:** EXEC SQL su BKPF (r. 18–45; SUPERATO «24–40»): BKPF C1 NOT_TO_BE_RELEASED, successore I_JOURNALENTRY. Lettura di tabella non rilasciata: warning → C (blog SAP ATC). SQL nativo = istruzione critica dell'ATC (Critical Statements): livello non verificato (ATC non processato). Provvisorio C.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** EXEC SQL su BKPF; BKPF non rilasciata. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (51 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (51 righe) e dipendenze |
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
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BUDAT | I_JournalEntry.PostingDate | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] BKPF — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_JournalEntry Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_JOURNALENTRY — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Livello dell'istruzione EXEC SQL secondo l'ATC (non eseguito).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Righe corrette: EXEC SQL alle r. 18–45 (non 24–40). EXEC SQL in lettura: C provvisorio; in ABAP Cloud EXEC SQL è vietato (Critical Statements): se l'ATC lo classifica D l'unità passa a D (volumi da confermare con un ATC riuscito).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_VENDOR_AGING

- **Oggetti:** `PROG ZNOVA_FI_VENDOR_AGING`
- **Livello oggi → raggiungibile:** Unknown → A — A con I_OperationalAcctgDocItem (Supplier, DueCalculationBaseDate, CashDiscount1Days, DebitCreditCode, ClearingDate)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report: partite fornitore aperte (BSIK) per fascia di scadenza (30/60/oltre) e conteggio compensate ultimi 30 giorni (BSAK).

**Dimensione:** 51 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BSIK, BSAK: Unknown; I_OperationalAcctgDocItem: C1 RELEASED.

**Chiamanti / dipendenze:** Nessuna transazione/SUBMIT. Versione unica 2026-11-20.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Stato di BSIK_VIEW/BSAK_VIEW come DDLS.

**Livello di partenza (Unknown) — evidenza:** BSIK e BSAK: nessun contratto API sul sistema, assenti nel Cloudification Repository → stato mancante. Avvisi SELECT(533) BSIK_VIEW e BSAK_VIEW (r. 23, 44) e G5C/G5I su P(8,0) implicito (r. 28). Provvisorio C. ATC non processato.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BSIK/BSAK senza stato (Unknown); avvisi sintassi. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 5 | 4 | 3 | 2 | 3 | 5 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (51 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 3 | 3 | 4 | 3 | 5 | 3 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (51 righe) e dipendenze |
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
| BSIK-LIFNR | I_OperationalAcctgDocItem.Supplier | letto nel DDL (09-followup/fields-all.md) |
| BSIK-ZFBDT | I_OperationalAcctgDocItem.DueCalculationBaseDate (anche NetDueDate) | letto nel DDL (09-followup/fields-all.md) |
| BSIK-ZBD1T | I_OperationalAcctgDocItem.CashDiscount1Days | letto nel DDL (09-followup/fields-all.md) |
| BSID-DMBTR | I_OperationalAcctgDocItem.AmountInCompanyCodeCurrency | letto nel DDL (09-followup/fields-all.md) |
| BSIK-SHKZG | I_OperationalAcctgDocItem.DebitCreditCode | letto nel DDL (09-followup/fields-all.md) |
| BSAK-AUGDT | I_OperationalAcctgDocItem.ClearingDate | letto nel DDL (09-followup/fields-all.md) |
| BSID-BUKRS | I_OperationalAcctgDocItem.CompanyCode | letto nel DDL (09-followup/fields-all.md) |

**Simplification Item e fonti SAP:**
- [SIMPLIFICATION_ITEM] Simplified data model in Financials (partite aperte/compensate BSID, BSAD, BSIK, BSAK, BSIS) — nota 2332030 citata (contenuto non letto); 2270333 e 2221298 NON confermate — https://help.sap.com/docs/SUPPORT_CONTENT/fiaccounting/3361879265.html — letta 2026-12-10. Estratto/sintesi: ID e testo del SI non letti; il controllo di sintassi del sistema suggerisce le entità BSID_VIEW … BSIS_VIEW; successore rilasciato I_OperationalAcctgDocItem (C1 RELEASED sul sistema) Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [API_HUB] BSID — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSIK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] BSAK — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: nessun contratto API (lista vuota) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Stato di BSIK_VIEW/BSAK_VIEW come DDLS.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Letti: Supplier, DueCalculationBaseDate, NetDueDate, ClearingDate, DebitCreditCode. Livello di partenza invariato (BSIK/BSAK senza contratti: Unknown).

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Regola unica per i 4 Unknown: «Unknown (peggiore noto provvisorio C)»; BSIK/BSAK senza contratto API e senza record nel CR; SELECT(533) non è uno stato di rilascio (vedi FI_CUSTOMER_ITEMS).
- L'oggetto è nel piano di ZNOVA_USAGE_DRIVER (package ZNOVA_TOOLS, strumento NOVA escluso dal perimetro; chiamate dinamiche «affinché risultino usati» in SCMON/SUSG): «nessun chiamante statico» non è evidenza di uso reale né di non uso, e un uso rilevato da SCMON/SUSG su quest'oggetto non sarebbe uso reale (vedi D_USAGE_DATA).

### Unità FI_YEAR_END_CLOSE

- **Oggetti:** `PROG ZNOVA_FI_YEAR_END_CLOSE`
- **Livello oggi → raggiungibile:** C → A — A con I_JournalEntry (ParkedByUser, JournalEntryReprocessingStatus) — BSTAT → AccountingDocumentCategory (lacuna chiusa; semantica di 'V' da verificare)
- **Percorso:** `ON_STACK_LEVEL_A`; decisioni comuni: D_ABAP_CLOUD_TARGET, D_UI_REPORTS
- **Stato nel registro:** TO_ADAPT

**Funzione (dal codice):** Report annuale (31 dicembre) del team contabile: elenca i documenti contabili parcheggiati (BKPF-BSTAT = V) dell'anno prima della chiusura.

**Dimensione:** 32 righe. Cloni: nessuno (cloneOf = null).

**Touchpoint:** BKPF: C; I_JournalEntry: C1 RELEASED.

**Chiamanti / dipendenze:** Uso annuale dichiarato nel commento (2004-12-20, «run once a year»): non verificato, nessun dato d'uso.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: Dove vivono i documenti parcheggiati in S/4HANA 2025 e quale vista li espone.

**Livello di partenza (C) — evidenza:** BKPF: C1 NOT_TO_BE_RELEASED, successore I_JOURNALENTRY. Lettura → C. Nessun errore di sintassi.

**Percorso — giustificazione:** Riga ON_STACK_LEVEL_A (60). Segnali AEM: stessa transazione S/4 e consistenza forte: sì (lettura locale); accesso a dati S/4 in locale: sì; estensione di un'applicazione S/4 esistente: sì; utenti non SAP/UX consumer/mobile: no (nessuna evidenza); SaaS/hub multi-sistema: no; ciclo di rilascio indipendente: no → prevale on-stack. Righe prima di 60: STANDARD_FIRST (10) parità non provata; ANY_TO_REMOVED (20) prova di non uso assente; KEY_USER_LEVEL_A (30) nessun punto di estensione/campo key user pertinente; A_RETAIN (40) non è A; CUSTOM_API_RELEASE (50) nessuna API custom da rilasciare. Condizioni della riga 60 non dimostrate: pacchetto ABAP Cloud approvato e prova della versione linguistica (D_ABAP_CLOUD_TARGET) → ipotesi. Il resolver runtime/resolve-plan.mjs non è stato eseguito (nessuna shell per A-04): percorso letto a mano da DECISION_MATRIX e aem-model.json.

**Rilievi dal codice / ATC:** BKPF non rilasciata; BSTAT senza campo diretto. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

**Opzioni** (punteggi 1–5, 5 = migliore: livello Clean Core più alto, impegno minore, rischio minore, impatto sul business minore, meno dipendenze, più sostenibile negli upgrade, costo minore; nessun peso):

| Opzione | Livello | Impegno | Rischio | Impatto business | Dipendenze | Sostenibilità upgrade | Costo | Fonte |
|---|---|---|---|---|---|---|---|---|
| ON_STACK_LEVEL_A + UI abap2UI5 (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 4 | 4 | 4 | 3 | 2 | 3 | 4 | livello: stato di rilascio dei successori (05-successors, api-state) (il framework Z2UI5 in $ABAP2UI5_* non è rilasciato: A dell'app da provare con ATC); dipendenze: installazione Basis per la produzione; altri criteri: ipotesi dell'analisi su dimensione (32 righe) e dipendenze |
| ON_STACK_LEVEL_A + UI RAP/Fiori elements (riscrittura in ABAP Cloud su viste/BDEF rilasciati) | 5 | 2 | 3 | 4 | 3 | 5 | 2 | livello: stato di rilascio dei successori (05-successors, api-state); altri criteri: ipotesi dell'analisi su dimensione (32 righe) e dipendenze |
| STANDARD_FIRST (ritorno allo standard) | 5 | 3 | 2 | 2 | 3 | 5 | 4 | ipotesi: parità non provata, nessuna fonte letta sull'app standard |
| SIDE_BY_SIDE_BTP (ABAP environment o CAP su CF/Kyma) | 4 | 1 | 2 | 2 | 1 | 4 | 1 | ipotesi: nuova app, connessione e identità; nessun requisito non SAP/multi-sistema |

**Alternative scartate (versione lunga):**
- **ANY_TO_REMOVED (ritiro):** Nessuna prova di non uso: nessun SCMON/SUSG (docs/program/usage.md). Resta una scelta per il decommissioning solo con segnali di non uso.
- **STANDARD_FIRST (back to standard):** FBV0 (gestione documenti parcheggiati) — fonte non letta: ipotesi. Non è la prima perché la parità non è provata e nessuna fonte SAP sull'app è stata letta.
- **KEY_USER_LEVEL_A (Key User extensibility):** Nessun punto di estensione/campo/UI adaptation key user pertinente letto; il key user non scrive logica di questo tipo (nessuna capacità di scrittura ARC-1 per il key user: passaggio manuale).
- **SIDE_BY_SIDE_BTP_ABAP / SIDE_BY_SIDE_CF / SIDE_BY_SIDE_KYMA:** Nessun segnale che lo richieda: nessun utente non SAP, nessun hub multi-sistema, nessuna cadenza indipendente; i dati sono in S/4 e serve consistenza locale. Costo e dipendenze (connessione ARC-1 dedicata, identità, confine rilasciato) molto più alti. Per il livello A su BTP servirebbe la prova di proprietà dati, consistenza, transazione, identità, ciclo di vita, runtime e ritiro (invarianti 7–8 dello skill).
- **HYBRID:** Nessuna responsabilità da separare tra on-stack e side-by-side.
- **WRAPPER_CLASSIC / WRAPPER_INTERNAL:** Un wrapper classico (A consumer + B wrapper) richiede una classic API B per il tocco; per le tabelle non rilasciate non esiste (leggere una tabella C non è B). WRAPPER_INTERNAL (A+C) solo come eccezione governata a tempo: non è obiettivo A/B.
- **B_KEEP_PRIVATE / MECHANICAL_REMEDIATION (livello B):** Non raggiungibile con la sola correzione meccanica: nessun quick fix ATC disponibile (nessun finding ATC, 4 quick fix provati sugli avvisi di sintassi senza proposta: 02-quickfix-sample-on-syntax-warnings.json) e nessuna classic API B per i tocchi non rilasciati.
- **CUSTOM_API_RELEASE:** Nessuna API custom stabile da rilasciare: la dipendenza non rilasciata è un oggetto SAP, non un'API del cliente.

**Mappa campo per campo (tabella → successore):**

| Tabella-campo | Successore (campo) | Evidenza |
|---|---|---|
| BKPF-BUKRS | I_JournalEntry.CompanyCode | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-GJAHR | I_JournalEntry.FiscalYear | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BSTAT | I_JournalEntry.AccountingDocumentCategory (anche ParkedByUser); semantica del valore 'V' da verificare | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BLART | I_JournalEntry.AccountingDocumentType | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-BLDAT | I_JournalEntry.DocumentDate | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |
| BKPF-USNAM | I_JournalEntry.AccountingDocCreatedByUser | letto nell'elenco campi (05-successors/I_JOURNALENTRY.elements.txt) |

**Simplification Item e fonti SAP:**
- [API_HUB] BKPF — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 NOT_TO_BE_RELEASED → I_JournalEntry Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [API_HUB] I_JOURNALENTRY — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).
- [GUIDE] abap2UI5 — app UI5 interamente in ABAP, una classe per app — https://github.com/abap2UI5/abap2UI5 — README letto 2026-12-10. Estratto/sintesi: Licenza MIT secondo il README; installazione non verificata. Sul sistema S4H è PRESENTE (presenza certa, completezza non provata: la ricerca è a tetto di 50) nei package locali $ABAP2UI5_* (50 oggetti, 10-abap2ui5-search-Z2UI5.json): pronto in sviluppo; per la produzione serve l'installazione da parte di Basis (i package locali non sono trasportabili) Perché conta: alternativa di UI per i report piccoli e interni; il livello lo misura l'ATC sul codice dell'app.

**Dubbi:** Dove vivono i documenti parcheggiati in S/4HANA 2025 e quale vista li espone.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** Lacuna invariata: nessun campo diretto per BSTAT = V; I_JournalEntry espone ParkedByUser (letto). Semantica del documento parcheggiato da verificare.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- BKPF-BSTAT → I_JournalEntry.AccountingDocumentCategory (elenco campi in 05-successors/I_JOURNALENTRY.elements.txt; in I_OperationalAcctgDocItem l'alias AccountingDocumentCategory ← P_BSEG_COM.h_bstat, fields-all.md r. 1111). La «lacuna BSTAT» è CHIUSA come mappatura (SUPERATO il testo «nessun campo diretto»); resta da verificare la semantica del valore 'V' (documento parcheggiato) e se i documenti parcheggiati sono esposti da I_JournalEntry.

## Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

Aggiunta dal passo CR_ESTIMATE (A-13, skill sap-erp-clean-core-refactor in modalità estimate, bande di PATTERNS.md §13), senza nuove letture SAP: riusa il discover sopra. Stima sulla scelta primaria di ogni unità; un impegno alto non abbassa il livello. Tariffa (cleancore.personDayRate) non impostata: solo giorni persona. Somme del programma, metodo, ipotesi e attività preliminare abap2UI5 (fuori dalle unità) in docs/program/estimate/summary.md; la base di ogni intervallo è nel dossier dell'unità.

| Unità | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza |
|---|---|---|---|---|---|---|---|
| FI_JOURNAL_READER | K1 · Già A: prova del livello, nessuna riscrittura | 1 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media |
| FI_GL_ACCOUNTS | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 2–4 | media |
| FI_CUSTOMER_ITEMS | K2 · Classi e moduli di lettura → viste CDS rilasciate | 2 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–6 | bassa |
| FI_CREDIT_EXPOSURE | K2 · Classi e moduli di lettura → viste CDS rilasciate | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 3–8 (era 4–10, dopo le risposte del ricercatore) | bassa |
| FI_POSTING | K3 · Scrittura o interfaccia tramite API rilasciata (EML su BO rilasciato, servizio) | 3 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A | 5–15 (era 5–12, dopo le risposte del ricercatore) | bassa |
| FI_DOC_REPORT | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–5 | media |
| FI_OPEN_ITEMS | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | bassa |
| FI_PAYMENT_LIST | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–6 | media |
| FI_VENDOR_AGING | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | Unknown → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 4–8 | bassa |
| FI_YEAR_END_CLOSE | K4 · Report di lettura → classe ABAP Cloud + UI abap2UI5 | 1 | C → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 3–8 | bassa |
| FI_DUNNING_NOTES | K5 · Report che scrivono dati SAP → EML su BO rilasciato + UI abap2UI5 | 2 | D → A | ON_STACK_LEVEL_A | ON_STACK_LEVEL_A_ABAP2UI5 | 5–12 (era 5–10, dopo le risposte del ricercatore) | bassa |
| **Totale package** | | **15** | | | | **34,1–78,5** | |

Aggiornamento dopo le risposte del ricercatore (docs/program/research/CR_ESTIMATE-researcher.md, lette il 2026-12-10): intervalli rivisti per FI_CREDIT_EXPOSURE, FI_POSTING, FI_DUNNING_NOTES; motivi nel dossier di ogni unità e in docs/program/estimate/summary.md.

