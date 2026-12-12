# Stima Clean Core del programma — riepilogo (CR_ESTIMATE)

_Ricalcolato dopo la revisione di A-02 (CC_POTENTIAL_REVIEW); i file estimate/<package>.md restano quelli del discover._

_Calcolato dalle 54 schede docs/program/objects/<UNITÀ>.json (campi effortLowPd, effortHighPd, confidence) e dal registro docs/program/objects-registry.json (strada e livelli per oggetto); i file docs/program/estimate/<package>.md servono per il livello dell'unità e per il confronto. Letture del sistema S4H del 12/12/2026. Giorni persona = pd; costo persone = pd × 450 EUR (cleancore.personDayRate, parametro del programma, usato come è). Impegno e costo sono quelli della scelta primaria di ogni unità, anche da confermare._

## 0. Totale generale

- **54 unità logiche (cluster), 80 oggetti**; **96,65–196,55 pd**; costo persone **43492,5–88447,5 EUR** (esclusa l'attività preliminare di §4).
- Unità con piano di refactoring (UNITS_PLANNED): **44**; al ritiro (nessuna stima di refactoring): **10**.
- Confidenza (alta/media/bassa, per unità): 10/30/14.

## 1. Per package

L'unità è contata nel package del suo oggetto principale (quello con il nome dell'unità).

| Package | Unità | Oggetti | pd basso | pd alto | EUR basso | EUR alto | Conf. alta/media/bassa |
|---|---|---|---|---|---|---|---|
| ZNOVA | 3 | 13 | 1,25 | 4,5 | 562,5 | 2025 | 0/2/1 |
| ZNOVA_CLEAN | 0 | 0 | 0 | 0 | 0 | 0 | 0/0/0 |
| ZNOVA_FI | 11 | 15 | 24,05 | 50,35 | 10822,5 | 22657,5 | 2/6/3 |
| ZNOVA_MM | 11 | 13 | 19,75 | 38,75 | 8887,5 | 17437,5 | 0/8/3 |
| ZNOVA_OBSOLETE | 8 | 12 | 0 | 0 | 0 | 0 | 5/3/0 |
| ZNOVA_SD | 19 | 23 | 47,85 | 94,45 | 21532,5 | 42502,5 | 3/10/6 |
| ZNOVA_TOOLS | 2 | 4 | 3,75 | 8,5 | 1687,5 | 3825 | 0/1/1 |
| **Totale** | 54 | 80 | 96,65 | 196,55 | 43492,5 | 88447,5 | 10/30/14 |

ZNOVA_CLEAN: nessuna unità (package senza contenuto letto, vedi assumptions.json).

## 2. Per cluster, livello, percorso

### 2.1 Per livello di partenza (unità e oggetti)

Livello dell'unità = peggiore livello noto dei suoi oggetti, come deciso in CR_DISCOVER (volumi chiusi: A 5, B 5, C 38, D 4, Unknown 2). Nota: un oggetto Unknown (evidenza mancante, mai D) non cambia il livello di un'unità che ha già un livello noto: ZNOVA_FI_POSTING: oggetti B, Unknown, livello unità B (discover); ZNOVA_USAGE_JOB: oggetti B, A, Unknown, livello unità Unknown (discover). Oggetti per livello dal registro, per oggetto (livello proprio).

| Livello | Unità | Oggetti (nelle unità del livello) | Oggetti (per livello proprio) | pd basso | pd alto | EUR basso | EUR alto |
|---|---|---|---|---|---|---|---|
| A | 5 | 15 | 24 | 1,8 | 5,7 | 810 | 2565 |
| B | 5 | 8 | 7 | 18,75 | 37,5 | 8437,5 | 16875 |
| C | 38 | 47 | 39 | 65,55 | 130,75 | 29497,5 | 58837,5 |
| D | 4 | 6 | 6 | 9,3 | 19,6 | 4185 | 8820 |
| Unknown | 2 | 4 | 4 | 1,25 | 3 | 562,5 | 1350 |
| **Totale** | 54 | 80 | 80 | 96,65 | 196,55 | 43492,5 | 88447,5 |

### 2.2 Per percorso

| Percorso | Strada | Unità | Oggetti | pd basso | pd alto | EUR basso | EUR alto | Conf. a/m/b |
|---|---|---|---|---|---|---|---|---|
| **wave automatiche** | A_RETAIN, ON_STACK_LEVEL_A, MECHANICAL_REMEDIATION | 42 | 63 | 91,4 | 186,05 | 41130 | 83722,5 | 5/25/12 |
|   ↳ | A_RETAIN | 4 | 14 | 1,8 | 5,7 | 810 | 2565 | 2/2/0 |
|   ↳ | ON_STACK_LEVEL_A | 37 | 46 | 88,6 | 177,85 | 39870 | 80032,5 | 3/22/12 |
|   ↳ | MECHANICAL_REMEDIATION | 1 | 3 | 1 | 2,5 | 450 | 1125 | 0/1/0 |
| **casi singoli** | ANY_TO_RESEARCH | 2 | 3 | 5,25 | 10,5 | 2362,5 | 4725 | 0/0/2 |
|   ↳ | ANY_TO_RESEARCH | 2 | 3 | 5,25 | 10,5 | 2362,5 | 4725 | 0/0/2 |
| **ritiro** | ANY_TO_REMOVED | 10 | 14 | 0 | 0 | 0 | 0 | 5/5/0 |
|   ↳ | ANY_TO_REMOVED | 10 | 14 | 0 | 0 | 0 | 0 | 5/5/0 |
| **Totale** |  | 54 | 80 | 96,65 | 196,55 | 43492,5 | 88447,5 | 10/30/14 |

Nessuna unità ha strada WRAPPER_*. Le wave automatiche sono ON_STACK_LEVEL_A (riscrittura verso A), A_RETAIN (oggetti già al livello A, solo conferma) e MECHANICAL_REMEDIATION (ZNOVA_USAGE_JOB: correzioni meccaniche al livello B, senza passare ad A). Casi singoli = ANY_TO_RESEARCH (ZNOVA_SD_BILLING_RUN e Z_CLEAN_CORE: una persona, decisione o ricerca prima di un piano). Ritiro = ANY_TO_REMOVED: candidati al decommissioning, impegno di refactoring 0 (la verifica d'uso e il ritiro appartengono al programma di decommissioning, non sono stimati qui).

### 2.3 Per cluster (unità logica)

Ogni unità logica è un cluster: l'impegno per cluster è nella tabella di §7 (54 righe, somma = totale generale; verifica in §8).

### 2.4 Per decisione comune (decisions.json)

Una unità può dipendere da più decisioni: **le righe non si sommano fra loro** (le unità si ripetono). Tutte le decisioni sono aperte (stato OPEN in decisions.json).

| Decisione | Titolo | Stato | Unità | Oggetti | pd basso–alto | di cui in wave automatiche (pd) |
|---|---|---|---|---|---|---|
| D-ABAP-CLOUD-TARGET | Package ABAP Cloud di destinazione e language version | OPEN | 42 | 62 | 95,4–193,55 | 90,4–183,55 |
| D-WRITE-API | Strategia per le scritture dirette sui dati SAP | OPEN | 9 | 14 | 28,05–57,1 | 23,05–47,1 |
| D-CLASSIC-REPORT-UI | Strada dei report classici (WRITE, ALV, dynpro, upload) | OPEN | 22 | 26 | 65,1–128,6 | 60,1–118,6 |
| D-KNKK-CREDIT | Fonte del dato di credito | OPEN | 2 | 2 | 5–10,25 | 5–10,25 |
| D-OBSOLETE-DECOM | Trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum | OPEN | 10 | 14 | 0–0 | 0–0 |
| D-RFC-INTERFACES | Interfacce RFC verso terzi | OPEN | 2 | 3 | 6,75–14,5 | 6,75–14,5 |
| D-NOVA-TOOLS | Strumenti del pilota Nova e controllo ATC | OPEN | 3 | 5 | 4–9 | 3,75–8,5 |
| D-MATNR-40 | Lunghezza del numero materiale (MATNR 40) e chiave ZNOVA_DOC_KEY a 30 caratteri | OPEN | 9 | 15 | 17,5–37,5 | 17,5–37,5 |

## 3. Candidati al ritiro (10 unità)

Strada ANY_TO_REMOVED: nessun punteggio e nessuna stima di refactoring (0 pd); candidati alla verifica nel programma di decommissioning (D-OBSOLETE-DECOM). Il segnale di non uso è quello scritto nella scheda (effortWhy); dati d'uso reali (SCMON/SUSG) non letti, e l'unica revisione dei sorgenti (KEY2_ADMIN, 20/11/2026) non è un segnale. La confidenza è quella della scheda.

| Unità | Package | Oggetti | Livello oggi | Segnale di non uso (dalla scheda) | Confidenza |
|---|---|---|---|---|---|
| ZNOVA_MM_MVT_TEXT_FIX | ZNOVA_MM | 1 | D | candidato al decommissioning (correttivo una tantum del 2011); l'uso va verificato nel programma di decommissioning | media |
| ZNOVA_SD_EXIT | ZNOVA_SD | 1 | C | candidato al decommissioning: lo user exit che avrebbe chiamato Z_NOVA_SD_CHECK_ORDER è vuoto (MV45AFZZ letto) e la funzione non ha riferimenti statici; il piano a livello A (3,25–6,5 pd) resta nel dossier solo se l'uso fosse confermato | media |
| ZNOVA_OB_UNUSED_RFC | ZNOVA_OBSOLETE | 1 | C | candidato al decommissioning (nome e contesto indicano un'interfaccia superata; i chiamanti RFC esterni non sono visibili) | media |
| ZNOVA_OB_TEST_JSB | ZNOVA_OBSOLETE | 1 | A | candidato al decommissioning (programma di prova dichiarato da non trasportare) | alta |
| ZNOVA_OB_MIGRATION_1999 | ZNOVA_OBSOLETE | 1 | C | candidato al decommissioning (migrazione del 1999 dichiarata dal sorgente) | alta |
| ZNOVA_OB_STATUS_REPAIR | ZNOVA_OBSOLETE | 1 | C | candidato al decommissioning (segnale di non uso debole: solo la data del 2003) | media |
| ZNOVA_OB_MATNR_CONVERT | ZNOVA_OBSOLETE | 1 | C | candidato al decommissioning (segnale di non uso debole: solo la data del 2002) | media |
| ZNOVA_OB_EDI_EXPORT | ZNOVA_OBSOLETE | 5 | C | candidato al decommissioning (portale spento dal 31/01/2019, dichiarato dal sorgente) | alta |
| ZCL_NOVA_OB_OLD_PRICING | ZNOVA_OBSOLETE | 1 | C | candidato al decommissioning (sostituita nel 2017, dichiarato dal sorgente; la copertura della classe sostitutiva è da confermare) | alta |
| ZNOVA_OB_KONV_FIX_2014 | ZNOVA_OBSOLETE | 1 | D | candidato al decommissioning (correttivo una tantum del 2014 dichiarato dal sorgente) | alta |

## 4. Attività preliminare una tantum per sistema: abap2UI5 (fuori dai totali)

Molte unità hanno abap2UI5 come scelta primaria per l'interfaccia (ALV, dynpro e WRITE non sono rilasciati per ABAP Cloud). Il framework risulta installato su S4H, ma il ramo e la compatibilità con SAP_BASIS 816 non sono verificati (campo «unverified» delle schede). Basis deve quindi verificarne la versione e configurarlo per la produzione, una volta per sistema: versione/ramo e compatibilità con 816, import da CTS (abapGit non disponibile su S4H), servizio ICF/HTTP, autorizzazioni, trasporto verso Q e P, prova con un'app di esempio.

- **Impegno: 2–5 pd per sistema — IPOTESI.** Motivo: le schede non danno alcun dato per stimarla (nessuna versione installata letta, nessun prerequisito di rete o ICF letto); è un ordine di grandezza per una persona Basis, da sostituire con la verifica sul sistema.
- Costo persone: 900–2250 EUR per sistema (2–5 pd × 450 EUR), ipotesi.
- **Non è inclusa** nei 96,65–196,55 pd del totale generale; con l'attività il totale sarebbe 98,65–201,55 pd (44392,5–90697,5 EUR) per un solo sistema.
- Se D-CLASSIC-REPORT-UI scegliesse RAP con Fiori elements al posto di abap2UI5, l'attività non servirebbe ma crescerebbe l'impegno delle unità.

## 5. Costo delle persone, tempo e wave

- Costo persone = pd × 450 EUR (cleancore.personDayRate): basso 43492,5 EUR, alto 88447,5 EUR (totale generale); per percorso, livello e package nelle tabelle di §1 e §2.
- **Giorni di una wave (cleancore.waveDays): NON impostati.** Il tempo di calendario per wave manca: il tempo resta in giorni persona e in round di wave. Costo e tempo per wave li calcola il configuratore dal potenziale registrato, con le impostazioni (150 oggetti per wave, 500 USD al massimo per wave, 2 wave in parallelo); qui non si inventa nulla.
- **Round di wave (ipotesi di calcolo):** le unità delle wave automatiche contano 63 oggetti (42 unità: 37 ON_STACK_LEVEL_A con 46 oggetti, 4 A_RETAIN con 14 oggetti, 1 MECHANICAL_REMEDIATION con 3 oggetti) contro 150 oggetti per wave: stanno in 1 wave, quindi in 1 round (la seconda wave in parallelo non serve). Ipotesi: la dimensione di una wave è il numero di oggetti; le dipendenze (decisioni comuni aperte, ordine fra unità) possono dividere le unità in più round anche sotto 150 oggetti e non sono calcolate qui. Altre strade: casi singoli 3 oggetti, ritiro 14 oggetti (fuori dalle wave di refactoring). Tutto il perimetro: 80 oggetti, anch'essi sotto 150.

## 6. Confidenza complessiva e da cosa dipende

Confidenza per unità: alta 10, media 30, bassa 14 (impegno delle unità a confidenza bassa: 48,3–99,35 pd, il 51% dell'impegno alto). **Complessiva: media-bassa**; l'intervallo è largo (alto ≈ 2 × basso). Dipende da:

- **Package ABAP Cloud di destinazione non deciso** (D-ABAP-CLOUD-TARGET, aperta, 42 unità): senza package approvato l'ATC pulito non prova il livello A; creazione e trasporto sono assunti.
- **Altre decisioni comuni aperte**: D-WRITE-API (9 unità, scritture e BAPI), D-CLASSIC-REPORT-UI (22 unità, abap2UI5 o RAP), D-KNKK-CREDIT, D-RFC-INTERFACES, D-OBSOLETE-DECOM (10 unità), D-NOVA-TOOLS, D-MATNR-40.
- **Scritture e successori RAP**: dopo la revisione le BDEF di I_JournalEntryTP, I_SalesOrderTP e simili risultano lette nelle schede, ma l'equivalenza di scrittura (simulazione, ETag, numerazione) si prova solo a runtime.
- **MATNR a 40 caratteri non stimato** come lavoro a sé (D-MATNR-40): compare nei fieldMap delle unità e come passo condizionato di ZNOVA_MATNR18; l'impatto su interfacce, RFC e tabelle di log resta fuori.
- **abap2UI5**: ramo e compatibilità con SAP_BASIS 816 non verificati (attività di §4 fuori dal totale).
- **Dati d'uso non letti** (SCMON/SUSG): il ritiro è un candidato, non una conclusione; dataset di rilascio SAP senza release dichiarata.
- Le stime sono la somma dei passi del piano di ogni unità, su sorgenti letti in sola lettura, senza prove di esecuzione.

## 7. Elenco delle unità

| Unità | Package | Oggetti | Livello oggi → raggiungibile | Strada | pd (basso–alto) | Confidenza |
|---|---|---|---|---|---|---|
| ZNOVA_SD_OUTPUT_MONITOR | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 2,5–5 | bassa |
| ZNOVA_SD_BILLING_RUN | ZNOVA_SD | 2 | D → A | ANY_TO_RESEARCH | 5–10 | bassa |
| ZNOVA_SD_PRICING_REPORT | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 3,5–6 | media |
| ZNOVA_SD_CREDIT_CHECK | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 3,5–7 | bassa |
| ZNOVA_SD_ORDER_UPLOAD | ZNOVA_SD | 1 | B → A | ON_STACK_LEVEL_A | 5–10 | bassa |
| ZNOVA_FI_YEAR_END_CLOSE | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 2–4,6 | media |
| ZNOVA_FI_VENDOR_AGING | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 2,8–5,6 | media |
| ZNOVA_FI_PAYMENT_LIST | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 2–4,1 | media |
| ZNOVA_FI_OPEN_ITEMS | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 2,3–4,3 | media |
| ZNOVA_FI_DUNNING_NOTES | ZNOVA_FI | 2 | D → A | ON_STACK_LEVEL_A | 4,3–9,6 | bassa |
| ZNOVA_FI_DOC_REPORT | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 2,6–5,2 | media |
| ZCL_NOVA_FI_JOURNAL_READER | ZNOVA_FI | 1 | A → A | A_RETAIN | 0,3–0,7 | alta |
| ZCL_NOVA_FI_GL_ACCOUNTS | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 0,95–1,9 | alta |
| ZCL_NOVA_FI_CUSTOMER_ITEMS | ZNOVA_FI | 2 | C → A | ON_STACK_LEVEL_A | 1,3–2,6 | media |
| ZCL_NOVA_FI_CREDIT_EXPOSURE | ZNOVA_FI | 1 | C → A | ON_STACK_LEVEL_A | 1,5–3,25 | bassa |
| ZNOVA_FI_POSTING | ZNOVA_FI | 3 | B → A | ON_STACK_LEVEL_A | 4–8,5 | bassa |
| ZNOVA_MM_PO_UPLOAD | ZNOVA_MM | 1 | B → A | ON_STACK_LEVEL_A | 3,75–7,5 | bassa |
| ZNOVA_MM_MVT_TEXT_FIX | ZNOVA_MM | 1 | D → ritiro | ANY_TO_REMOVED | 0–0 | media |
| ZNOVA_MM_MATERIAL_LABELS | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 3–6 | bassa |
| ZNOVA_MM_INVENTORY_LIST | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 2,5–4,5 | media |
| ZNOVA_MM_MASS_CHANGE | ZNOVA_MM | 2 | B → A | ON_STACK_LEVEL_A | 3–5,5 | bassa |
| ZNOVA_MM_GOODS_MVT_LIST | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 2,5–4,5 | media |
| ZCL_NOVA_MM_VALUATION | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 1,25–3 | media |
| ZCL_NOVA_MM_STOCK | ZNOVA_MM | 2 | C → A | ON_STACK_LEVEL_A | 0,75–1,75 | media |
| ZCL_NOVA_MM_PURCHASING | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 0,75–1,5 | media |
| ZNOVA_MM_UTIL | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 1,5–3 | media |
| ZCL_NOVA_MM_MATERIAL | ZNOVA_MM | 1 | C → A | ON_STACK_LEVEL_A | 0,75–1,5 | media |
| ZCL_NOVA_SD_ORDER_READER | ZNOVA_SD | 1 | A → A | A_RETAIN | 0,5–1 | alta |
| ZCL_NOVA_SD_TOP_CUSTOMERS | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 1–2 | media |
| ZCL_NOVA_SD_PRICING | ZNOVA_SD | 2 | C → A | ON_STACK_LEVEL_A | 1–2 | media |
| ZCL_NOVA_SD_DOC_FLOW | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 1–2 | media |
| ZCL_NOVA_SD_ORDER_DAO | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 1,75–3,5 | media |
| ZCL_NOVA_SD_CUSTOMER | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 1,25–2,25 | alta |
| ZNOVA_SD_RFC | ZNOVA_SD | 2 | C → A | ON_STACK_LEVEL_A | 6,75–14,5 | bassa |
| ZNOVA_SD_EXIT | ZNOVA_SD | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | media |
| ZCL_NOVA_SD_ORDER_API | ZNOVA_SD | 1 | B → A | ON_STACK_LEVEL_A | 3–6 | bassa |
| ZNOVA_PILOT_PREFLIGHT | ZNOVA_TOOLS | 1 | C → A | ON_STACK_LEVEL_A | 2,75–6 | bassa |
| ZNOVA_OB_UNUSED_RFC | ZNOVA_OBSOLETE | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | media |
| ZNOVA_OB_TEST_JSB | ZNOVA_OBSOLETE | 1 | A → ritiro | ANY_TO_REMOVED | 0–0 | alta |
| ZNOVA_OB_MIGRATION_1999 | ZNOVA_OBSOLETE | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | alta |
| ZNOVA_OB_STATUS_REPAIR | ZNOVA_OBSOLETE | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | media |
| ZNOVA_OB_MATNR_CONVERT | ZNOVA_OBSOLETE | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | media |
| ZNOVA_OB_EDI_EXPORT | ZNOVA_OBSOLETE | 5 | C → ritiro | ANY_TO_REMOVED | 0–0 | alta |
| ZCL_NOVA_OB_OLD_PRICING | ZNOVA_OBSOLETE | 1 | C → ritiro | ANY_TO_REMOVED | 0–0 | alta |
| ZNOVA_OB_KONV_FIX_2014 | ZNOVA_OBSOLETE | 1 | D → ritiro | ANY_TO_REMOVED | 0–0 | alta |
| ZNOVA_USAGE_JOB | ZNOVA_TOOLS | 3 | Unknown → B | MECHANICAL_REMEDIATION | 1–2,5 | media |
| ZNOVA_MATNR18 | ZNOVA | 6 | A → A | A_RETAIN | 0,5–3 | media |
| ZCL_NOVA_LOGGER | ZNOVA | 6 | A → A | A_RETAIN | 0,5–1 | media |
| Z_CLEAN_CORE | ZNOVA | 1 | Unknown → A | ANY_TO_RESEARCH | 0,25–0,5 | bassa |
| ZNOVA_SD_PRICE_LIST | ZNOVA_SD | 2 | C → A | ON_STACK_LEVEL_A | 3–6,5 | media |
| ZNOVA_SD_ORDER_ENTRY | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 1,9–3,5 | media |
| ZNOVA_SD_ORDER_STATUS | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 2,5–4,5 | media |
| ZNOVA_SD_ORDER_MONITOR | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 2,7–4,7 | media |
| ZNOVA_SD_DELIVERY_DUE | ZNOVA_SD | 1 | C → A | ON_STACK_LEVEL_A | 2–4 | alta |
| **Totale** | | 80 | | | 96,65–196,55 | |

## 8. Controlli e incoerenze

Totali (devono tornare al totale generale: 54 unità, 80 oggetti, 96,65–196,55 pd = somma delle 54 schede):

- package: 54 unità, 80 oggetti, 96,65–196,55 pd → torna
- livello di partenza: 54 unità, 80 oggetti, 96,65–196,55 pd → torna
- unità per livello di partenza: A 5, B 5, C 38, D 4, Unknown 2 → tornano con i volumi chiusi di CR_DISCOVER
- strada (A_RETAIN 4, ON_STACK_LEVEL_A 37, MECHANICAL_REMEDIATION 1, ANY_TO_RESEARCH 2, ANY_TO_REMOVED 10): 54 unità, 80 oggetti, 96,65–196,55 pd → torna
- percorso (wave automatiche 42 / casi singoli 2 / ritiro 10): 54 unità, 80 oggetti, 96,65–196,55 pd → torna
- cluster (unità logiche, §7): 54 unità, 80 oggetti, 96,65–196,55 pd → torna
- oggetti per livello di partenza: A 24, B 7, C 39, D 6, Unknown 4 = 80 (registro: 80) → torna
- confidenza: 10 + 30 + 14 = 54 → torna

Piani: per le 44 unità con piano l'effortLowPd/effortHighPd del piano (implementation) coincide con quello della scheda; dove i passi hanno effortPd esplicito (15 unità) la loro somma coincide con la scheda; nelle altre il dettaglio per passo non è in forma numerica e non è stato ricontrollato qui. Le 10 unità al ritiro non hanno piano e hanno 0 pd.

Incoerenze fra schede, registro, discover e decisioni: **1**

1. ZNOVA_SD_PRICE_LIST: oggetti in più package (ZNOVA_SD, ZNOVA); l'unità è contata nel package ZNOVA_SD

Note (non sono incoerenze): ZNOVA_FI_POSTING ha oggetti B e Unknown e il livello dell'unità è B (peggiore livello noto, decisione di CR_DISCOVER). Le unità al ritiro e D-OBSOLETE-DECOM: le schede al ritiro non hanno piano, quindi non elencano decisioni; decisions.json le assegna a D-OBSOLETE-DECOM (10 unità) e in parte a D-WRITE-API, D-RFC-INTERFACES. D-MATNR-40 (9 unità in decisions.json) compare nelle dipendenze del piano solo per ZNOVA_MATNR18; per le altre unità è una nota nei fieldMap. Rispetto al riepilogo precedente (101,95–206,9 pd): −5,3 pd basso e −10,35 pd alto per la revisione di A-02 (ZNOVA_SD_EXIT e altre al ritiro o riviste).
