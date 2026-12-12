# Stima Clean Core — package ZNOVA_MM

_Analisi Clean Core in simulazione (sola lettura) sul sistema S4H, fase discover/estimate. Letture del 12/12/2026. Fatti e fonti: docs/program/research/._

## Contesto e capacità

- **Sistema**: S4H, S/4HANA 2025 on-premise di sviluppo (SAP_BASIS 816, S4CORE 109), lettura in sola lettura con Nova ARC-1 (utente tecnico KEY2_DEV) il 12/12/2026. SID indicato dalla configurazione, non confermato dal sistema; kernel, mandante e lingua non letti (docs/program/system-info.md).
- **Landscape e release**: on-premise (rilevato dalla verifica del sistema). Per i livelli vale la release dell'analisi; i dati di rilascio del ricercatore sono del dataset SAP/abap-atc-cr-cv-s4hc (system_type on_premise e private_cloud come proxy), **release del dataset non dichiarata**: la corrispondenza con S4CORE 109 / SAP_BASIS 816 non è verificata.
- **Capacità ARC-1**: RAP/CDS sì, AMDP sì, HANA dedotta dai componenti (verifica diretta non riuscita), UI5/Fiori BSP sì, trasporti (CTS) sì ma in questa analisi nessuna chiamata di trasporto; abapGit no (servizio ICF non attivo), gCTS disattivata, repository UI5 e FLP disattivati; ricerca testuale nel sorgente non supportata (SADT_REST 020).
- **Variante ATC**: Z_CLEAN_CORE (cliente, copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con Usage of APIs, Allowed enhancement technologies, modifiche con «Only Business Modifications» nota 3679781, Critical statements; nota 3627152); 73 esecuzioni (un oggetto per volta) con variantSource=requested, complete=true, nessun troncamento. Predefinita di sistema ZABAP_CLOUD_DEVELOPMENT; variante indicata da system-info.md per lo sviluppo ABAP_CLEAN_CORE_DEVELOPMENT (non eseguita: Z_CLEAN_CORE è la variante preparata dal Basis per il programma, docs/program/atc-variant.md; la coincidenza dei finding fra le due varianti non è verificata); readiness S4HANA_READINESS_2025 presente (registrazione remota: azione di una persona, non eseguita). Stato della nota 3627152 sul sistema: non letto.
- **Package e trasporto**: simulazione in sola lettura: nessun package di destinazione, nessuna richiesta di trasporto. Layer: sviluppi locali (vuoto), SAP→CL5, ZS4H; rotte oltre il layer SAP non lette. SPDD/SPAU, sistema di controllo ATC centrale e note SAP collegate: non letti.
- **Owner**: autore di tutte le versioni lette KEY2_ADMIN (2026-11-20, «NOVA - Setup package», una sola revisione per oggetto: non è un segnale di non uso); owner di business: non letto.
- **Regole di livello**: A/B/C/D dall'ATC Z_CLEAN_CORE (prio 1=D, 2=C, 3=B, nessun finding Clean Core=A); Unknown è un'evidenza che manca, mai un D; l'unità prende il peggior livello noto dei suoi membri (Unknown se un membro di codice ha evidenza incompleta). Livello raggiungibile: A o B, mai C/D; il ritiro è una strada (ANY_TO_REMOVED), senza livello e senza punteggio.

## Sintesi del package

- Unità logiche definite (main nel package ZNOVA_MM): **11** (oggetti membri: 13, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 0, B 2, C 8, D 1, Unknown 0.
- Per strada: ON_STACK_LEVEL_A 10, ANY_TO_REMOVED 1.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZNOVA_MM_UTIL | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_MM_MATERIAL | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_MM_PURCHASING | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_MM_STOCK | 2 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_MM_VALUATION | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZNOVA_MM_GOODS_MVT_LIST | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_MM_INVENTORY_LIST | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_MM_MASS_CHANGE | 2 | B → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_MM_MATERIAL_LABELS | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_MM_MVT_TEXT_FIX | 1 | D → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM, D-WRITE-API |
| ZNOVA_MM_PO_UPLOAD | 1 | B → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| FUGR | ZNOVA_MM_UTIL | ZNOVA_MM_UTIL | C | A | 3 finding Clean Core |
| CLAS | ZCL_NOVA_MM_MATERIAL | ZCL_NOVA_MM_MATERIAL | C | A | 1 finding Clean Core |
| CLAS | ZCL_NOVA_MM_PURCHASING | ZCL_NOVA_MM_PURCHASING | C | A | 1 finding Clean Core |
| CLAS | ZCL_NOVA_MM_STOCK | ZCL_NOVA_MM_STOCK | C | A | 1 finding Clean Core |
| INTF | ZIF_NOVA_MM_STOCK | ZCL_NOVA_MM_STOCK | A | A |  |
| CLAS | ZCL_NOVA_MM_VALUATION | ZCL_NOVA_MM_VALUATION | C | A | 1 finding Clean Core |
| PROG | ZNOVA_MM_GOODS_MVT_LIST | ZNOVA_MM_GOODS_MVT_LIST | C | A | 2 finding Clean Core |
| PROG | ZNOVA_MM_INVENTORY_LIST | ZNOVA_MM_INVENTORY_LIST | C | A | 1 finding Clean Core |
| PROG | ZNOVA_MM_MASS_CHANGE | ZNOVA_MM_MASS_CHANGE | B | A | 1 finding Clean Core |
| PROG | ZNOVA_MM_MASS_CHANGE_TOP | ZNOVA_MM_MASS_CHANGE | B | A | include: livello del report padre (PROG ZNOVA_MM_MASS_CHANGE), coperto dall'ATC del padre |
| PROG | ZNOVA_MM_MATERIAL_LABELS | ZNOVA_MM_MATERIAL_LABELS | C | A | 2 finding Clean Core |
| PROG | ZNOVA_MM_MVT_TEXT_FIX | ZNOVA_MM_MVT_TEXT_FIX | D | — (ritiro) | 2 finding Clean Core |
| PROG | ZNOVA_MM_PO_UPLOAD | ZNOVA_MM_PO_UPLOAD | B | A (to_confirm) | 2 finding Clean Core |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| MARA | Field length extension MATNR 18 → 40 caratteri | nota non letta | https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (Help 2025.002); Simplification List 2025 (snippet) | ID non verificato; lista 2025: https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf (PDF non leggibile dal ricercatore) | 2026-12-12 |
| MARD | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| EKKO | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| MBEW | Material Valuation Data Model Simplification | nota non letta | SIMPL_OP2022 voce 25.10 (lista 2022) | per la release 2025 non verificato | 2026-12-12 |
| MKPF/MSEG | Material documents: MKPF/MSEG → MATDOC | nota non letta | https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-members/new-mm-tables-in-sap-s4hana/ba-p/13974217 | ID Simplification Item 2025 non verificato (blog di membri, non SAP) | 2026-12-12 |
| MAKT | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZNOVA_MM_UTIL

**Oggetti**: FUGR ZNOVA_MM_UTIL

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Due funzioni: Z_NOVA_MM_MATNR_INPUT (material number dal formato dei lettori scanner: CONVERSION_EXIT_MATN1_INPUT + controllo su MARA) e Z_NOVA_MM_PLANT_STOCK (SUM LABST/INSME da MARD).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC CONVERSION_EXIT_MATN1_INPUT | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL MARD | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC; C3=NOT_RELEASED | -> I_PRODUCTSTORAGELOCATIONBASIC | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 3 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 15 | `CALL FUNCTION 'CONVERSION_EXIT_MATN1_INPUT'` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 27 | `SELECT SINGLE matnr FROM mara INTO lv_matnr` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 14 | `FROM mard` |

**Strada della DECISION_MATRIX e giustificazione**: MARA→I_PRODUCT (Product verificato), MARD→I_MATERIALSTOCK per le quantità (I_PRODUCTSTORAGELOCATIONBASIC non ha quantità: verificato). CONVERSION_EXIT_MATN1_INPUT è classic API B (nessun successore letto): in ABAP Cloud l'equivalente non è verificato → to_confirm. I moduli funzione non sono ABAP Cloud: l'A passa da classi.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA, MARD.

**Gap (nessun dato inventato)**:
- Sostituto rilasciato della conversion exit MATN1: non letto.
- Valori di InventoryStockType per LABST/INSME: ipotesi.
- Interfaccia (remote enabled?) e chiamanti esterni dei moduli: non verificati.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_MM_MATERIAL

**Oggetti**: CLAS ZCL_NOVA_MM_MATERIAL

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Costruisce e scompone la chiave WMS plant(4)+materiale(18) (ZNOVA_DOC_KEY) e legge il tipo materiale (MARA-MTART).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 36 | `SELECT SINGLE mtart FROM mara` |

**Strada della DECISION_MATRIX e giustificazione**: MARA→I_PRODUCT (ProductType verificato); quick fix ATC disponibile. Nota funzionale: la chiave a 18 caratteri tronca i MATNR a 40 caratteri di S/4HANA 2025 (non è un finding Clean Core).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA.

**Gap (nessun dato inventato)**:
- Comportamento con material number oltre 18 caratteri: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_MM_PURCHASING

**Oggetti**: CLAS ZCL_NOVA_MM_PURCHASING

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Ordini d'acquisto aperti di una lista di fornitori (EKKO, FOR ALL ENTRIES, BSTYP='F', LOEKZ vuoto).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL EKKO | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PURCHASEORDERAPI01; C3=NOT_RELEASED | -> I_PURCHASEORDERAPI01 | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 23 | `FROM ekko` |

**Strada della DECISION_MATRIX e giustificazione**: EKKO→I_PURCHASEORDERAPI01 (C1=RELEASED): PurchaseOrder, Supplier, PurchaseOrderDate, cancellazione verificati; il filtro BSTYP='F' non ha un elemento (la vista è già limitata agli ordini d'acquisto: ipotesi) e «aperto» va definito. FOR ALL ENTRIES: sostituibile con JOIN/IN.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per EKKO.

**Gap (nessun dato inventato)**:
- Filtro per categoria documento (BSTYP) nella vista: ipotesi.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_MM_STOCK

**Oggetti**: CLAS ZCL_NOVA_MM_STOCK; INTF ZIF_NOVA_MM_STOCK

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Stock libero di un plant: Native SQL (EXEC SQL, 2016, «troppo lento sul vecchio Oracle») con SUM(LABST) su MARD.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARD | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC; C3=NOT_RELEASED | -> I_PRODUCTSTORAGELOCATIONBASIC | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Critical Statements | Use of Native SQL | 2 | C | no | 14 | `EXEC SQL.` |

**Strada della DECISION_MATRIX e giustificazione**: Native SQL su MARD (C): sostituibile con ABAP SQL su I_MATERIALSTOCK (MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType libero utilizzo: elemento verificato, valore '01' ipotesi).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Stock - Multiple Materials» è documentata per la 2021 (SAP Help 2021.000, snippet); ID e pagina 2025 da verificare: parità con la lettura giacenze non verificata. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARD.

**Gap (nessun dato inventato)**:
- Valore di InventoryStockType per il libero utilizzo: ipotesi.
- Piattaforma DB: dedotta HANA.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_MM_VALUATION

**Oggetti**: CLAS ZCL_NOVA_MM_VALUATION

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Quantità e valore a magazzino dei materiali di un'area di valutazione (MBEW: LBKUM, SALK3).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MBEW | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 23 | `FROM mbew` |

**Strada della DECISION_MATRIX e giustificazione**: MBEW: C, senza successore in API_STATE (C0/C1/C3 NOT_RELEASED). Vista candidata I_PRODUCTVALUATION (C1=RELEASED): TotalValStockQuantity e TotalValStockValue verificati, ma con la semplificazione della valutazione (Simplification «Material Valuation Data Model», SIMPL_OP2022 voce 25.10; 2025 non verificata) il valore attuale viene da ACDOCA/MATDOC e I_PRODUCTVALUATION è dato anagrafico: significato dei campi da confermare.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Material Valuation» non trovata dal ricercatore. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MBEW.

**Gap (nessun dato inventato)**:
- Semantica di LBKUM/SALK3 in S/4HANA 2025 vs TotalValStockQuantity/Value: non verificata.
- Simplification Item della valutazione per la release 2025: ID non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_GOODS_MVT_LIST

**Oggetti**: PROG ZNOVA_MM_GOODS_MVT_LIST

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2009, audit di magazzino): movimenti merci di un plant per tipo movimento e ultimi N giorni (join MKPF/MSEG).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTHEADER_2; C3=NOT_RELEASED | C notToBeReleased -> I_MATERIALDOCUMENTHEADER_2 | coerente / nessun conflitto rilevato |
| TABL MSEG | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTITEM_2; C3=NOT_RELEASED | C notToBeReleased -> I_MATERIALDOCUMENTITEM_2 | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 2 finding Clean Core, 10 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 19 | `FROM mkpf AS h` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 20 | `INNER JOIN mseg AS i ON i~mblnr = h~mblnr AND i~mjahr = h~mjahr` |

**Strada della DECISION_MATRIX e giustificazione**: MKPF/MSEG → MATDOC (Simplification, fonte del ricercatore): successori I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 (C1=RELEASED), tutti i campi usati verificati (MaterialDocument, MaterialDocumentYear, PostingDate, MaterialDocumentItem, Material, QuantityInBaseUnit, MaterialBaseUnit, Plant, GoodsMovementType).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Material Documents Overview» non trovata dal ricercatore. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MKPF, MSEG.

**Gap (nessun dato inventato)**:
- Funzione SAP standard per la lista documenti materiale: non verificata.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_INVENTORY_LIST

**Oggetti**: PROG ZNOVA_MM_INVENTORY_LIST

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2010): gruppi merce con materiali per tipo materiale (MARA: MATKL, MATNR; LVORM vuoto), una riga per gruppo.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 20 | `SELECT matkl matnr FROM mara` |

**Strada della DECISION_MATRIX e giustificazione**: MARA→I_PRODUCT: ProductGroup, Product, ProductType, IsMarkedForDeletion verificati; quick fix ATC. Il finding «SELECT senza ORDER BY» (prio 1, non Clean Core) è un difetto a parte: DELETE ADJACENT DUPLICATES dipende dall'ordine.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA.

**Gap (nessun dato inventato)**:
- —

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_MASS_CHANGE

**Oggetti**: PROG ZNOVA_MM_MASS_CHANGE; PROG ZNOVA_MM_MASS_CHANGE_TOP

**Livello di partenza → raggiungibile**: B → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2008, master data): cambia il gruppo merce di un materiale con batch input su MM02 (CALL TRANSACTION). Modalità test di default.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BDCDATA | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BDCMSGCOLL | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Critical Statements | Call Transaction 'MM02' | 3 | B | no | 31 | `CALL TRANSACTION 'MM02' USING gt_bdcdata MODE 'N' UPDATE 'S'` |

**Strada della DECISION_MATRIX e giustificazione**: Batch input = Critical Statements, prio 3, B. Dato scritto SAP con batch input (CALL TRANSACTION 'MM02', r.31): il codice non usa BAPI_MATERIAL_SAVEDATA e il batch input non ha un successore diretto. Per analogia funzionale (cambio del gruppo merce) il business object I_PRODUCTTP_2 è released A (LO-MD-MM, dataset, sesta tornata); BDEF non letta: modificabilità di ProductGroup (MATKL) = ipotesi → to_confirm. Ripiego B ammesso on-premise: batch input.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile. Ripiego B: batch input MM02 resta B per l'ATC e on-premise è ammesso. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA.

**Gap (nessun dato inventato)**:
- BDEF di I_PRODUCTTP_2 e modificabilità di ProductGroup: non letti.
- API_STATE di I_PRODUCTTP_2 non letto sul sistema.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_MATERIAL_LABELS

**Oggetti**: PROG ZNOVA_MM_MATERIAL_LABELS

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2005): etichette scaffale a colonne fisse per stampante ad aghi (MARD per plant e magazzino, MAKT per descrizione).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARD | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC; C3=NOT_RELEASED | -> I_PRODUCTSTORAGELOCATIONBASIC | coerente / nessun conflitto rilevato |
| TABL MAKT | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 2 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 15 | `FROM mard AS d` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `INNER JOIN makt AS t ON t~matnr = d~matnr AND t~spras = @sy-langu` |

**Strada della DECISION_MATRIX e giustificazione**: MARD→I_PRODUCTSTORAGELOCATIONBASIC (solo chiave), MAKT→I_PRODUCTTEXT (ProductDescription verificato); MAKT senza API_STATE. La stampa a colonne fisse su stampante ad aghi non è ABAP Cloud: l'A richiede una soluzione di output (form) — da confermare.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARD, MAKT.

**Gap (nessun dato inventato)**:
- Strada di stampa etichette (form/Adobe, stampante): non verificata.
- Uso reale: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_MVT_TEXT_FIX

**Oggetti**: PROG ZNOVA_MM_MVT_TEXT_FIX

**Livello di partenza → raggiungibile**: D → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2011-02-09, «one-off correction after the inventory 2010»): conta le righe di un documento materiale e, con p_upd, aggiorna SGTXT con UPDATE diretto su MSEG.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MSEG | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_MATERIALDOCUMENTITEM_2; C3=NOT_RELEASED | C notToBeReleased -> I_MATERIALDOCUMENTITEM_2 | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 2 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 16 | `SELECT COUNT(*) FROM mseg` |
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 22 | `UPDATE mseg SET sgtxt = @p_sgtxt` |

**Strada della DECISION_MATRIX e giustificazione**: D per l'ATC (prio 1, UPDATE MSEG r.22); sintassi senza errori. Segnale di non uso (non prova) dichiarato dal commento del sorgente: correzione una tantum del 2011 («one-off correction after the inventory 2010»). L'assenza di chiamanti statici è normale per questo perimetro e non conta come segnale. Nessun successore di scrittura rilasciato letto per MSEG-SGTXT (I_MaterialDocumentTP: creazione e storno, nessuna modifica del testo riga trovata). Candidato al decommissioning, che verifica l'uso; senza dati d'uso (SCMON/SUSG non letti in questa analisi) la strada è un segnale, non una prova.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MSEG.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.
- Successore di scrittura per MSEG-SGTXT: non letto.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning); D-WRITE-API — strategia per le scritture sui dati SAP. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_MM_PO_UPLOAD

**Oggetti**: PROG ZNOVA_MM_PO_UPLOAD

**Livello di partenza → raggiungibile**: B → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2015, acquisti): carica da file CSV del portale fornitori (GUI_UPLOAD) le nuove date di consegna e le applica agli ordini con BAPI_PO_CHANGE.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC GUI_UPLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | B classicAPI | coerente / nessun conflitto rilevato |
| FUNC BAPI_PO_CHANGE | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIMEPOSCHEDULE | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIMEPOSCHEDULX | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_MM.json; 2 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API | 3 | B | no | 30 | `CALL FUNCTION 'GUI_UPLOAD'` |
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 58 | `CALL FUNCTION 'BAPI_PO_CHANGE'` |

**Strada della DECISION_MATRIX e giustificazione**: GUI_UPLOAD (B, classicAPI) e BAPI_PO_CHANGE (B, transactional-consistent classic API) sono classic API: già a livello B per l'ATC e per API_STATE (NOT_RELEASED senza successore). Il livello raggiungibile è A anche con riscrittura: il business object I_PURCHASEORDERTP_2 è released A (MM-PUR-PO, dataset del ricercatore, sesta tornata) e può sostituire BAPI_PO_CHANGE con EML; la copertura dei campi (schedulazioni BAPIMEPOSCHEDULE/X, date di consegna) non è verificata (BDEF non letta dal tool) → to_confirm. GUI_UPLOAD (B) va sostituito con un'altra gestione del file. B (classic API, ammesso on-premise) resta il ripiego.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: il codice è già al livello B con classic API documentate. |
| Livello B (B_KEEP_PRIVATE) | Ripiego: on-premise permette B (classic API); non primario perché esiste un business object rilasciato (I_PURCHASEORDERTP_2) per l'A, con copertura dei campi da verificare. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 solo per la schermata di selezione/upload (stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati»); la lettura del file da PC locale (GUI_UPLOAD) va riprogettata: non verificato. Il livello lo misura l'ATC sul codice dell'app. RAP + Fiori elements per le app di business. |

**Gap (nessun dato inventato)**:
- BDEF di I_PURCHASEORDERTP_2 non letta: copertura delle schedulazioni (BAPIMEPOSCHEDULE/X) e modificabilità delle date di consegna = ipotesi.
- Upload da PC locale (GUI_UPLOAD) in A richiede un'altra UI/file handling: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

## Mappa campo per campo (tabella → successore rilasciato)

Fonte: sorgenti DDLS lette con SAPRead sul sistema S4H (copie in docs/program/research/ddls/), stato in release-states.md; «verificato» = elemento trovato nel sorgente della vista, «ipotesi» = per conoscenza del modello VDM, da confermare; «gap» = nessun elemento trovato. Testo copiato da docs/program/research/fieldmaps.md.

### MARA → I_PRODUCT; MAKT → I_PRODUCTTEXT
| Campo | Elemento | Stato |
|---|---|---|
| MARA-MATNR | Product | verificato |
| MTART | ProductType | verificato (cast mara.mtart) |
| MATKL | ProductGroup | verificato |
| BISMT | ProductOldID | verificato |
| ERSDA | CreationDate | verificato |
| LVORM | IsMarkedForDeletion | verificato |
| MAKT-MAKTX | ProductDescription (sul campo `maktx`) | verificato |
Nota: ZNOVA_MM_MATERIAL costruisce chiavi WMS plant(4)+material(18) con MATNR: in S/4HANA 2025 MATNR è 40 caratteri; la mappa non cambia ma il dato ZNOVA_MATNR18 (CHAR 18) va rivisto (non è un tema di vista).

### MARD → I_MATERIALSTOCK (quantità) / I_PRODUCTSTORAGELOCATIONBASIC (solo chiave)
| Campo MARD | Elemento | Stato |
|---|---|---|
| MATNR | Material (I_MATERIALSTOCK) / Product (I_PRODUCTSTORAGELOCATIONBASIC) | verificato |
| WERKS | Plant | verificato |
| LGORT | StorageLocation | verificato |
| LABST (libero utilizzo) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = libero utilizzo | elemento verificato, valore del tipo stock ('01') ipotesi |
| INSME (controllo qualità) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = QI ('02') | elemento verificato, valore ipotesi |
I_PRODUCTSTORAGELOCATIONBASIC non contiene quantità di stock (verificato: nessun elemento di quantità).

### MBEW → I_PRODUCTVALUATION
| Campo | Elemento | Stato |
|---|---|---|
| MATNR / BWKEY | Product / ValuationArea | verificato |
| LBKUM | totalvalstockquantity (nome in minuscolo nel sorgente: TotalValStockQuantity) | verificato |
| SALK3 | totalvalstockvalue (TotalValStockValue) | verificato |
Nota: con MATDOC/valutazione semplificata in S/4HANA, il dato di valore attuale proviene da ACDOCA/MATDOC; I_PRODUCTVALUATION è la vista di master data.

### MKPF → I_MATERIALDOCUMENTHEADER_2; MSEG → I_MATERIALDOCUMENTITEM_2
| Campo | Elemento | Stato |
|---|---|---|
| MKPF-MBLNR / MJAHR / BUDAT | MaterialDocument / MaterialDocumentYear / PostingDate | verificato |
| MSEG-ZEILE | MaterialDocumentItem | verificato |
| MATNR | Material | verificato |
| MENGE / MEINS | QuantityInBaseUnit / MaterialBaseUnit (alternativa QuantityInEntryUnit / EntryUnit) | verificato |
| WERKS | Plant | verificato |
| BWART | GoodsMovementType | verificato |
| SGTXT | MaterialDocumentItemText | verificato |
ZNOVA_MM_MVT_TEXT_FIX fa UPDATE MSEG SET SGTXT (riga 22, ATC D): le viste CDS non scrivono; per le scritture il successore letto è I_MATERIALDOCUMENTTP (C1=RELEASED, RAP BO): scrittura su documenti contabilizzati non modificabile con quell'API — gap da verificare.

### EKKO → I_PURCHASEORDERAPI01
| Campo | Elemento | Stato |
|---|---|---|
| EBELN | PurchaseOrder | verificato |
| LIFNR | Supplier | verificato |
| BEDAT | PurchaseOrderDate | verificato |
| LOEKZ | PurchasingDocumentDeletionCode (alias di PurchaseOrderDeletionCode) | verificato |
| BSTYP = 'F' (ordine d'acquisto) | non esiste un elemento PurchasingDocumentCategory: la vista è già limitata a ordini d'acquisto | ipotesi (non trovato il filtro) |

## Evidenze mancanti (package ZNOVA_MM)

- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): verificate solo in parte dal ricercatore (sesta e settima tornata: app F2217, F0717A, F2141, F0703A, F0701A; le altre non trovate o da verificare, vedi le singole unità); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
