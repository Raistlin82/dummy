# Stima Clean Core — package ZNOVA

Analisi «WOLF - Analisi Dicembre RUN 1» (ID 89db08dd-9c82-43ba-8b25-158f57b71039) · sistema S4H (SAP S/4HANA 2025 FPS01 on-premise, SAP_BASIS 816, S4CORE 109) · simulazione in sola lettura · passo CR_DISCOVER · letture SAP del 2026-12-10. Livello obiettivo: A dove possibile (ABAP Cloud è disponibile su questa release), altrimenti B.

Descrizione: Servizi e tipi condivisi (log di esecuzione, tipi DDIC del vecchio WMS) e tabella cache dei prezzi.

Oggetti del package nel perimetro: 13; unità logiche con oggetto principale in questo package: 2. Contesto: docs/program/system-info.md, docs/program/research/CR_DISCOVER/sap-reads-summary.md.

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
| LOGGER | 6 | A | A | A_RETAIN | NO_CHANGE |
| LEGACY_MATNR_TYPES | 6 | A | A | A_RETAIN | NO_CHANGE |

Oggetti di questo package che fanno parte di unità di altri package: `TABL ZNOVA_PRCACHE` → unità SD_PRICE_LIST.

**Casi singoli:** nessuno.

**Candidati al ritiro (segnale di non uso, per il decommissioning):** nessuno.

## Unità logiche

### Unità LOGGER

- **Oggetti:** `CLAS ZCL_NOVA_LOGGER`, `INTF ZIF_NOVA_LOGGER`, `TABL ZNOVA_RUNLOG`, `DTEL ZNOVA_RUN_ID`, `DTEL ZNOVA_RUN_STATUS`, `DOMA ZNOVA_RUN_STATUS`
- **Livello oggi → raggiungibile:** A → A — già A
- **Percorso:** `A_RETAIN`; decisioni comuni: D_ABAP_CLOUD_TARGET
- **Stato nel registro:** NO_CHANGE

**Funzione (dal codice):** Registro di esecuzione (run log) del codice Acme: la classe scrive righe in ZNOVA_RUNLOG con identificativo di esecuzione (UUID), stato S/W/E e testo.

**Dimensione:** classe 49 righe, interfaccia 19, tabella 17. Cloni: nessuno (cloneOf = null).

**Touchpoint:** CL_SYSTEM_UUID, CX_UUID_ERROR: C1 RELEASED; Tabella custom ZNOVA_RUNLOG (MODIFY).

**Chiamanti / dipendenze:** Z_NOVA_SD_CHECK_ORDER (FUGR ZNOVA_SD_EXIT) usa classe e interfaccia (07-usages-summary.json). Nessun altro chiamante statico.

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: ATC con la variante sull'unità (0 oggetti processati); Prova della versione linguistica ABAP for Cloud Development (pacchetto di destinazione) per dichiarare A on-stack; Uso reale: nessun dato SCMON/SUSG.

**Livello di partenza (A) — evidenza:** Tocca solo oggetti propri (ZNOVA_RUNLOG) e CL_SYSTEM_UUID / CX_UUID_ERROR (C1 RELEASED sul sistema, 04-api-state-sap-objects.json). Nessun finding di sintassi (03-syntax-batch*). Provvisorio: ATC non processato (ATC_NO_OBJECTS_PROCESSED), versione linguistica ABAP for Cloud Development non provata (classe in ABAP Standard); sy-uname/sy-uzeit non verificati contro la versione Cloud.

**Percorso — giustificazione:** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale).

**Rilievi dal codice / ATC:** Nessun finding di sintassi; ATC sconosciuto. ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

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
- [API_HUB] CL_SYSTEM_UUID — stato di rilascio sul sistema S4H — docs/program/research/CR_DISCOVER/04-api-state-sap-objects.json — S4H, S/4HANA 2025 FPS01, letto 2026-12-10. Estratto/sintesi: C1 RELEASED (A) Perché conta: definisce il livello del tocco (C=non rilasciato con successore, B=classic API, A=rilasciato).
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** ATC con la variante sull'unità (0 oggetti processati); Prova della versione linguistica ABAP for Cloud Development (pacchetto di destinazione) per dichiarare A on-stack; Uso reale: nessun dato SCMON/SUSG.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- Elementi di dati classici non verificati: i tipi usati nelle definizioni (MANDT, abap.*, timestampl) non sono stati letti con API_STATE; il livello A è provvisorio. ZNOVA_RUNLOG: livello dell'unità.

### Unità LEGACY_MATNR_TYPES

- **Oggetti:** `TTYP ZNOVA_TT_MATKEY`, `TABL ZNOVA_S_MATKEY`, `DOMA ZNOVA_MATNR18`, `DTEL ZNOVA_MATNR18`, `DOMA ZNOVA_DOC_KEY`, `DTEL ZNOVA_DOC_KEY`
- **Livello oggi → raggiungibile:** A → A — già A sul piano Clean Core; rischio funzionale: il dominio a 18 caratteri non segue il numero materiale esteso (vedi D_MATNR_LENGTH)
- **Percorso:** `A_RETAIN`; decisioni comuni: D_MATNR_LENGTH, D_ABAP_CLOUD_TARGET
- **Stato nel registro:** NO_CHANGE

**Funzione (dal codice):** Tipi DDIC del vecchio WMS: numero materiale a 18 caratteri (ZNOVA_MATNR18), chiave documento «stabilimento+materiale» di 30 caratteri (ZNOVA_DOC_KEY), struttura chiave materiale (ZNOVA_S_MATKEY: materiale18, stabilimento, magazzino) e tipo tabella.

**Dimensione:** 5 definizioni DDIC. Cloni: nessuno (cloneOf = null).

**Touchpoint:** WERKS_D, LGORT_D: stato di rilascio non letto (ipotesi rilasciati).

**Chiamanti / dipendenze:** DTEL ZNOVA_MATNR18 ← ZCL_NOVA_MM_MATERIAL, Z_NOVA_MM_MATNR_INPUT, Z_NOVA_OB_GET_STOCK_OLD, ZNOVA_S_MATKEY, ZNOVA_PRCACHE; DTEL ZNOVA_DOC_KEY ← ZCL_NOVA_MM_MATERIAL; ZNOVA_S_MATKEY ← ZNOVA_TT_MATKEY; ZNOVA_TT_MATKEY senza chiamanti (07-usages).

**Owner ed evidenze mancanti:** owner di business non noto (nessun dato nel repository; l'autore di tutte le versioni è KEY2_ADMIN, utente del caricamento del 2026-11-20); utenti e frequenza d'uso non noti (nessun SCMON/SUSG). Mancano: API_STATE di WERKS_D e LGORT_D; Se il numero materiale esteso (40) sarà attivato: decisione D_MATNR_LENGTH.

**Livello di partenza (A) — evidenza:** Solo tipi DDIC custom e elementi di dati SAP generici (WERKS_D, LGORT_D) che l'ATC «Usage of APIs» non controlla (blog SAP ATC ba-p/14186130, letto 2026-12-10). Nessuna lettura di API_STATE sugli elementi di dati WERKS_D/LGORT_D (non letti): ipotesi che siano rilasciati. Provvisorio: ATC non processato; TTYP non accettato dall'ATC di ARC-1 (02-atc-single-ZNOVA_TT_MATKEY).

**Percorso — giustificazione:** Riga A_RETAIN (40): tecnologia ammessa e tocchi rilasciati (provvisorio: ATC pendente). Righe 10 (STANDARD_FIRST), 20 (ANY_TO_REMOVED) e 30 (KEY_USER_LEVEL_A) non applicabili: nessuna prova di parità standard, nessuna prova di non uso, nessun punto di estensione key user pertinente. Segnali AEM: tutti on-stack (stessa transazione S/4, accesso dati locale).

**Rilievi dal codice / ATC:** Nessun finding; rischio lunghezza MATNR (18 vs 40). ATC con variante ABAP_CLEAN_CORE_DEVELOPMENT: oggetti processati 0 → finding SCONOSCIUTI (ATC_NO_OBJECTS_PROCESSED), non zero. Controllo di sintassi: nessun errore reale (03-syntax-*.json). Quick fix: nessuna proposta.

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
- [SIMPLIFICATION_ITEM] Long material number (MATNR a 40 caratteri) — nota 2267461, 2270396 (2267140 non confermata) — https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html — 2025 FPS02, letta 2026-12-10. Estratto/sintesi: Il numero materiale standard è di 18 caratteri; il formato esteso fino a 40 si attiva con MATNR_EXTERNAL (business function DIMP_SDUD/MGV_LAMA/IS_AD_MPN e report ENLM). Un dominio custom a 18 resta a 18: da verificare il comportamento di CONVERSION_EXIT_MATN1_INPUT Perché conta: spiega perché la tabella/il dato usato dall'unità cambia in S/4HANA.
- [GUIDE] Livelli Clean Core A/B/C/D e variante ABAP_CLEAN_CORE_DEVELOPMENT — https://community.sap.com/t5/technology-blog-posts-by-sap/abap-extensibility-guide-clean-core-for-sap-s-4hana-cloud-august-2025-update/ba-p/14175399 — blog 12/08/2025; ATC blog ba-p/14186130 26/08/2025; letti 2026-12-10. Estratto/sintesi: A = sviluppo cloud con API rilasciate; B = classic API; C = oggetti interni; D = modifiche e oggetti non raccomandati. Mappa «Usage of APIs»: lettura di tabella DDIC = warning, scrittura = errore. Perché conta: base del livello di partenza (le note 3578329 e 3627152 non sono leggibili: sintesi da blog).

**Dubbi:** API_STATE di WERKS_D e LGORT_D; Se il numero materiale esteso (40) sarà attivato: decisione D_MATNR_LENGTH.

**Aggiornamento dopo le letture 09-followup (2026-12-10) (docs/program/research/CR_DISCOVER/09-followup/summary.md, fields-all.md):** WERKS_D e LGORT_D sono C1 RELEASED (02-api-state-DTEL-WERKS_D.txt, 02-api-state-DTEL-LGORT_D.txt): il punto mancante «API_STATE di WERKS_D/LGORT_D» è chiuso. Livello e percorso invariati.

**Correzione dopo la revisione indipendente (CR_DISCOVER-explain-abap-code.md):**
- LEGACY_MATNR_TYPES aggiunta a D_ABAP_CLOUD_TARGET (come le altre A_RETAIN): il livello A è provvisorio finché non si prova la versione linguistica. I 3 TTYP non sono nel mirror (tipo di riga non letto): livello dell'unità, non dell'oggetto; elementi di dati MANDT/WERKS_D/LGORT_D: WERKS_D e LGORT_D letti (C1 RELEASED), gli altri no.

## Stima CR_ESTIMATE (impegno a intervalli, giorni persona)

Aggiunta dal passo CR_ESTIMATE (A-13, skill sap-erp-clean-core-refactor in modalità estimate, bande di PATTERNS.md §13), senza nuove letture SAP: riusa il discover sopra. Stima sulla scelta primaria di ogni unità; un impegno alto non abbassa il livello. Tariffa (cleancore.personDayRate) non impostata: solo giorni persona. Somme del programma, metodo, ipotesi e attività preliminare abap2UI5 (fuori dalle unità) in docs/program/estimate/summary.md; la base di ogni intervallo è nel dossier dell'unità.

| Unità | Cluster | Oggetti | Oggi → raggiungibile | Percorso | Scelta primaria | Impegno (gg persona) | Confidenza |
|---|---|---|---|---|---|---|---|
| LOGGER | K1 · Già A: prova del livello, nessuna riscrittura | 6 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media |
| LEGACY_MATNR_TYPES | K1 · Già A: prova del livello, nessuna riscrittura | 6 | A → A | A_RETAIN | A_RETAIN | 0,1–0,5 | media |
| **Totale package** | | **12** | | | | **0,2–1** | |

