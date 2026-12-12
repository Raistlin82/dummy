# Stima Clean Core — package ZNOVA_SD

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

- Unità logiche definite (main nel package ZNOVA_SD): **19** (oggetti membri: 23, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 1, B 2, C 15, D 1, Unknown 0.
- Per strada: ON_STACK_LEVEL_A 15, ANY_TO_RESEARCH 3 (ZNOVA_SD_BILLING_RUN, ZNOVA_SD_OUTPUT_MONITOR, ZNOVA_SD_EXIT), A_RETAIN 1.
- L'unità ZNOVA_SD_PRICE_LIST include TABL ZNOVA_PRCACHE del package ZNOVA.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZNOVA_SD_BILLING_RUN | 2 | D → A (to_confirm, provvisorio) | ANY_TO_RESEARCH | — (nessuno stato) | D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_CREDIT_CHECK | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-KNKK-CREDIT, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_DELIVERY_DUE | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_ORDER_ENTRY | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_ORDER_MONITOR | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_ORDER_STATUS | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_ORDER_UPLOAD | 1 | B → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_OUTPUT_MONITOR | 1 | C → B (to_confirm) | ANY_TO_RESEARCH | — (nessuno stato) | D-CLASSIC-REPORT-UI |
| ZNOVA_SD_PRICE_LIST | 2 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_PRICING_REPORT | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_SD_PRICING | 2 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_RFC | 2 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-RFC-INTERFACES, D-ABAP-CLOUD-TARGET |
| ZNOVA_SD_EXIT | 1 | C → A (to_confirm) | ANY_TO_RESEARCH | — (nessuno stato) | — |
| ZCL_NOVA_SD_CUSTOMER | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_SD_DOC_FLOW | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_SD_ORDER_API | 1 | B → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-WRITE-API, D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_SD_ORDER_DAO | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_SD_ORDER_READER | 1 | A → A | A_RETAIN | NO_CHANGE | — |
| ZCL_NOVA_SD_TOP_CUSTOMERS | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| PROG | ZNOVA_SD_BILLING_RUN | ZNOVA_SD_BILLING_RUN | D | A (provvisorio) | 2 finding Clean Core · ANY_TO_RESEARCH, nessuno stato |
| PROG | ZNOVA_SD_BILLING_RUN_F01 | ZNOVA_SD_BILLING_RUN | D | A (provvisorio) | include: livello del report padre (PROG ZNOVA_SD_BILLING_RUN), coperto dall'ATC del padre |
| PROG | ZNOVA_SD_CREDIT_CHECK | ZNOVA_SD_CREDIT_CHECK | C | A | 1 finding Clean Core |
| PROG | ZNOVA_SD_DELIVERY_DUE | ZNOVA_SD_DELIVERY_DUE | C | A | 2 finding Clean Core |
| PROG | ZNOVA_SD_ORDER_ENTRY | ZNOVA_SD_ORDER_ENTRY | C | A | 1 finding Clean Core |
| PROG | ZNOVA_SD_ORDER_MONITOR | ZNOVA_SD_ORDER_MONITOR | C | A | 4 finding Clean Core |
| PROG | ZNOVA_SD_ORDER_STATUS | ZNOVA_SD_ORDER_STATUS | C | A | 3 finding Clean Core |
| PROG | ZNOVA_SD_ORDER_UPLOAD | ZNOVA_SD_ORDER_UPLOAD | B | A | 2 finding Clean Core · conflitto B/C (vedi unità) |
| PROG | ZNOVA_SD_OUTPUT_MONITOR | ZNOVA_SD_OUTPUT_MONITOR | C | B | 1 finding Clean Core |
| PROG | ZNOVA_SD_PRICE_LIST | ZNOVA_SD_PRICE_LIST | C | A | 1 finding Clean Core |
| TABL | ZNOVA_PRCACHE | ZNOVA_SD_PRICE_LIST | A | A |  |
| PROG | ZNOVA_SD_PRICING_REPORT | ZNOVA_SD_PRICING_REPORT | C | A | 2 finding Clean Core |
| CLAS | ZCL_NOVA_SD_PRICING | ZCL_NOVA_SD_PRICING | C | A (to_confirm) | 2 finding Clean Core |
| INTF | ZIF_NOVA_SD_PRICING | ZCL_NOVA_SD_PRICING | A | A |  |
| FUGR | ZNOVA_SD_RFC | ZNOVA_SD_RFC | C | A | 2 finding Clean Core |
| TABL | ZNOVA_S_COND | ZNOVA_SD_RFC | A | A |  |
| FUGR | ZNOVA_SD_EXIT | ZNOVA_SD_EXIT | C | A | 1 finding Clean Core |
| CLAS | ZCL_NOVA_SD_CUSTOMER | ZCL_NOVA_SD_CUSTOMER | C | A | 2 finding Clean Core |
| CLAS | ZCL_NOVA_SD_DOC_FLOW | ZCL_NOVA_SD_DOC_FLOW | C | A | 1 finding Clean Core |
| CLAS | ZCL_NOVA_SD_ORDER_API | ZCL_NOVA_SD_ORDER_API | B | A (to_confirm) | 2 finding Clean Core |
| CLAS | ZCL_NOVA_SD_ORDER_DAO | ZCL_NOVA_SD_ORDER_DAO | C | A | 2 finding Clean Core |
| CLAS | ZCL_NOVA_SD_ORDER_READER | ZCL_NOVA_SD_ORDER_READER | A | A |  |
| CLAS | ZCL_NOVA_SD_TOP_CUSTOMERS | ZCL_NOVA_SD_TOP_CUSTOMERS | C | A | 2 finding Clean Core |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| VBRK | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| KNKK | Credit Management → SAP Credit Management (FIN-FSCM-CR, UKM) | note 2270544, 2217124, 2227014, 2267306, 2518127 (indicate dal ricercatore, testi non letti) | — (nessun link letto) | ID 2025 non verificato; nella terza tornata nessuna evidenza specifica letta | 2026-12-12 |
| VBAP | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| VBUP/VBUK | S4TWL - SD Simplified Data Models (stati in VBAK/VBAP, LIKP/LIPS, VBRK) | nota 2267306 (secondo il ricercatore; testo non letto) | https://community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099 | ID 2025 non verificato; VBUK/VBUP presenti ma non riempite alla creazione ordine (Learning SAP) | 2026-12-12 |
| VBAK | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| KNA1 | Business Partner approach (customer/vendor integration) | nota 2265093 (testo non letto) | — | ID 2025 non verificato | 2026-12-12 |
| NAST | S4TWL - OUTPUT MANAGEMENT | nota 2470711 (lista 1709, da verificare per 2025) | — (nessun link letto) | ID 2025 non verificato; successore on-prem 2025 non verificato | 2026-12-12 |
| MARA | Field length extension MATNR 18 → 40 caratteri | nota non letta | https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (Help 2025.002); Simplification List 2025 (snippet) | ID non verificato; lista 2025: https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf (PDF non leggibile dal ricercatore) | 2026-12-12 |
| KONV | Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS) | pre-check CL_S4_CHECKS_PRICING, nota 2188735 | https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 | ID 2025 non verificato; KONV e PRCD_ELEMENTS C notToBeReleased (dataset); Learning: KONV resta come struttura di comunicazione | 2026-12-12 |
| VBFA | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZNOVA_SD_BILLING_RUN

**Oggetti**: PROG ZNOVA_SD_BILLING_RUN; PROG ZNOVA_SD_BILLING_RUN_F01

**Livello di partenza → raggiungibile**: D → A (to_confirm, provvisorio) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: alto

**Che cosa fa** (dal sorgente letto): Report (2008, fallback 2015): assegna il numero di assegnazione (ZUONR = organizzazione commerciale + numero fattura) alle fatture del giorno senza riferimento; con p_upd scrive con UPDATE diretto su VBRK (fatture già contabilizzate). Include F01 con le FORM.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBRK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_BILLINGDOCUMENTBASIC; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 6 | `SELECT * FROM vbrk INTO TABLE gt_vbrk` |
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 22 | `UPDATE vbrk SET zuonr = lv_zuonr` |

**Strada della DECISION_MATRIX e giustificazione**: D per l'ATC (prio 1, UPDATE VBRK nell'include F01 r.22; il finding è riportato sul report); sintassi senza errori. Dato scritto SAP con UPDATE diretto su una tabella standard (fatture già contabilizzate): non esiste un successore di scrittura verificato. Il BO I_BillingDocumentTP è released A (SD-BIL, sesta tornata) ma i campi modificabili non sono letti; la modifica di ZUONR non è nei servizi letti (API_BILLING_DOCUMENT_SRV: lettura, storno, PDF, pro forma): copertura = ipotesi non verificata. Nessuna riga della matrice ha evidenze complete: ANY_TO_RESEARCH, destinazione provvisoria A da confermare (stessa trattazione di ZNOVA_SD_EXIT e ZNOVA_SD_OUTPUT_MONITOR). Lettura: VBRK→I_BILLINGDOCUMENT (AssignmentReference verificato).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). Nessuna app standard confermata dal ricercatore per l'assegnazione del numero sulle fatture. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non valutabile: nessun successore di scrittura verificato per VBRK-ZUONR (VBRK→I_BILLINGDOCUMENT è di lettura). |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); B non disponibile: l'UPDATE diretto non è ammesso a nessun livello e nessuna API classica di scrittura è stata letta.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBRK.

**Gap (nessun dato inventato)**:
- Successore di scrittura per VBRK-ZUONR: non trovato.
- Rettifica: l'assunzione precedente «successore rilasciato verificato sul sistema» era falsa per questa unità: il dataset dà solo successori di lettura; I_BillingDocumentTP è released A ma la copertura di ZUONR non è letta.
- Come si imposta l'assegnazione nel processo standard di fatturazione (es. a monte della contabilizzazione): non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: il programma non sa portarla avanti nemmeno dopo le decisioni comuni: manca un'API di scrittura verificata per ZUONR su fatture contabilizzate e il sorgente scrive con UPDATE diretto (ATC D); serve la lettura della BDEF di I_BillingDocumentTP o un'altra API di scrittura.

### ZNOVA_SD_CREDIT_CHECK

**Oggetti**: PROG ZNOVA_SD_CREDIT_CHECK

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Job notturno (2010, ufficio crediti): clienti che hanno usato almeno p_pct % del fido (KNKK: KLIMK, SKFOR, SSOBL, SAUFT).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNKK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 8 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `FROM knkk` |

**Strada della DECISION_MATRIX e giustificazione**: KNKK NOT_RELEASED (Simplification credit management, note 2270544 e collegate, ID 2025 non verificato). I_CREDITMANAGEMENTACCOUNT (C1=RELEASED) espone il limite ma non l'esposizione: gap. Sesta tornata: I_CREDITMANAGEMENTACCOUNT, _BP, _SEGMENT e _SEGMENTTXT released A (FIN-FSCM-CR); I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non trovate. A da confermare; dipende dalla fonte dati del credito (D-KNKK-CREDIT).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). Le app «Display Credit Exposure», «Display Credit Master Data» e «Manage Documented Credit Decisions» sono eliminate dal launchpad da S/4HANA 2021 (SAP Help 2021.000, snippet); il successore 2025 è da verificare. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) | Non applicabile: è un job notturno senza schermata da sostituire; per i job il successore indicato dal ricercatore (DSAG) è l'application job. abap2UI5 non serve. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNKK.

**Gap (nessun dato inventato)**:
- Esposizione SKFOR/SSOBL/SAUFT: nessuna vista rilasciata letta.
- Credit management in uso (classico o UKM): non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-KNKK-CREDIT — fonte del dato di credito (KNKK o SAP Credit Management); D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_DELIVERY_DUE

**Oggetti**: PROG ZNOVA_SD_DELIVERY_DUE

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2010, pianificazione magazzino): posizioni d'ordine non ancora consegnate (VBAP + stato consegna VBUP-LFSTA A/B).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAP | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL VBUP | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 14 | `FROM vbap` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 26 | `FROM vbup` |

**Strada della DECISION_MATRIX e giustificazione**: VBUP: C senza successore in API_STATE; gli stati sono in VBAK/VBAP (Simplification «SD Simplified Data Models», nota 2267306 secondo il ricercatore). I_SALESDOCUMENTITEM espone DeliveryStatus (verificato) e Material, OrderQuantity, Plant, SalesDocumentRjcnReason.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAP, VBUP.

**Gap (nessun dato inventato)**:
- ID del Simplification Item 2025 e nota: non verificati.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_ORDER_ENTRY

**Oggetti**: PROG ZNOVA_SD_ORDER_ENTRY

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Programma con dynpro 100 (2007, call center): visualizzazione rapida di un ordine (cliente, valore netto, valuta da VBAK).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 24 | `FROM vbak` |

**Strada della DECISION_MATRIX e giustificazione**: VBAK→I_SALESDOCUMENT/I_SALESORDER (SoldToParty, TotalNetAmount, TransactionCurrency verificati). Il dynpro 100 non è stato letto (solo il report): touchpoint non controllato. Il compito è la sola visualizzazione di un ordine.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Manage Sales Orders» (ID) non trovata dal ricercatore. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK.

**Gap (nessun dato inventato)**:
- Screen 100 (layout/flow logic): non letto.
- Funzione SAP standard per visualizzare un ordine cliente: non verificata.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_ORDER_MONITOR

**Oggetti**: PROG ZNOVA_SD_ORDER_MONITOR

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report ALV (2014): intake ordini per cliente (conteggio e valore netto) in un periodo e organizzazione commerciale, con nome cliente da KNA1.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | -> I_CUSTOMER | coerente / nessun conflitto rilevato |
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| CLAS CL_SALV_TABLE | C1=NOT_RELEASED; C4=NOT_RELEASED | B classicAPI | coerente / nessun conflitto rilevato |
| CLAS CX_SALV_MSG | C1=NOT_RELEASED; C4=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 4 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 26 | `SELECT * FROM kna1 INTO TABLE gt_cust` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 30 | `FROM vbak` |
| Usage of APIs | Usage of classic API | 3 | B | no | 52 | `cl_salv_table=>factory( IMPORTING r_salv_table = DATA(lo_alv)` |
| Usage of APIs | Usage of classic API | 3 | B | no | 56 | `CATCH cx_salv_msg.` |

**Strada della DECISION_MATRIX e giustificazione**: KNA1→I_CUSTOMER, VBAK→I_SALESDOCUMENT (campi verificati). CL_SALV_TABLE/CX_SALV_MSG sono B (classic API, nessun successore): l'ALV è classico. Per A serve una UI nuova: Fiori elements su analytical/list report CDS (app di business) o abap2UI5 per un monitor interno piccolo (D-CLASSIC-REPORT-UI).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Manage Sales Orders» (ID) e «Sales Order Fulfillment» non trovate dal ricercatore. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNA1, VBAK.

**Gap (nessun dato inventato)**:
- Numero di utenti e criticità: non verificati.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_ORDER_STATUS

**Oggetti**: PROG ZNOVA_SD_ORDER_STATUS

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2011, customer service): ordini aperti per stato complessivo (VBUK GBSTK/LFSTK) e posizioni aperte (VBUP GBSTA <> 'C').

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL VBUK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL VBUP | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 3 finding Clean Core, 7 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `FROM vbak` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 31 | `FROM vbuk` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 38 | `FROM vbup` |

**Strada della DECISION_MATRIX e giustificazione**: VBUK/VBUP: C, Simplification SD (stati in VBAK/VBAP). I_SALESDOCUMENT (OverallSDProcessStatus, OverallDeliveryStatus) e I_SALESDOCUMENTITEM (SDProcessStatus, DeliveryStatus) coprono tutti i campi: verificati.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Manage Sales Orders» (ID) e «Sales Order Fulfillment» non trovate dal ricercatore. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, VBUK, VBUP.

**Gap (nessun dato inventato)**:
- ID Simplification Item 2025: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_ORDER_UPLOAD

**Oggetti**: PROG ZNOVA_SD_ORDER_UPLOAD

**Livello di partenza → raggiungibile**: B → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2012, 2018 test mode): crea ordini cliente dal CSV dell'e-shop (cliente;materiale;quantità) con BAPI_SALESORDER_CREATEFROMDAT2; test attivo di default.

> **conflitto: ATC Z_CLEAN_CORE = B («Usage of classic API (successor available)», prio 3, r.75, BAPI_SALESORDER_CREATEFROMDAT2) / API_STATE sistema C0=RELEASED→I_SALESORDERTP, C1=NOT_TO_BE_RELEASED→I_SALESORDERTP / dataset (proxy, release non dichiarata) = C notToBeReleased → I_SALESORDERTP (A). Nessun livello scelto; registrato B (misura ATC).**

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC GUI_UPLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | B classicAPI | coerente / nessun conflitto rilevato |
| FUNC BAPI_SALESORDER_CREATEFROMDAT2 | C0=RELEASED->I_SALESORDERTP; C1=NOT_TO_BE_RELEASED->I_SALESORDERTP | C notToBeReleased -> I_SALESORDERTP (A) | conflitto: ATC=B (classic API, successor available) / dataset(proxy)=C notToBeReleased / API_STATE sistema C0=RELEASED, C1=NOT_TO_BE_RELEASED -> I_SALESORDERTP |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPISDHD1 | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPISDITM | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIPARNR | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPISCHDL | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 3 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API | 3 | B | no | 35 | `CALL FUNCTION 'GUI_UPLOAD'` |
| Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 75 | `CALL FUNCTION 'BAPI_SALESORDER_CREATEFROMDAT2'` |

**Strada della DECISION_MATRIX e giustificazione**: Crea ordini: la scrittura rilasciata è EML su I_SalesOrderTP, successore indicato sia da API_STATE sia dal dataset (A). ON_STACK_LEVEL_A (60) ha il successore; GUI_UPLOAD (B) va sostituito con un'altra gestione file. Copertura dei campi (testata, posizioni, partner, schedulazioni) = ipotesi (BDEF non letta). Conflitto di livello sulla BAPI (vedi conflitto).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile. Ripiego B: la BAPI è B per l'ATC ma C/notToBeReleased per le altre fonti (conflitto): il B non è dimostrato. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 solo per la schermata di selezione/upload (stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati»); la lettura del file da PC locale (GUI_UPLOAD) va riprogettata: non verificato. Il livello lo misura l'ATC sul codice dell'app. RAP + Fiori elements per le app di business. |

**Gap (nessun dato inventato)**:
- BDEF di I_SALESORDERTP non letta: copertura dei campi BAPISDHD1/BAPISDITM/BAPIPARNR/BAPISCHDL = ipotesi.
- Conflitto ATC (B) vs repository (C): non risolto senza il repository della release esatta.
- Come arriva il file dell'e-shop (oggi PC locale): non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_OUTPUT_MONITOR

**Oggetti**: PROG ZNOVA_SD_OUTPUT_MONITOR

**Livello di partenza → raggiungibile**: C → B (to_confirm) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2013, helpdesk 4711): documenti di output in errore (NAST con VSTAT=2) per applicazione e ultimi N giorni.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL NAST | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 6 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 19 | `FROM nast` |

**Strada della DECISION_MATRIX e giustificazione**: NAST: NOT_RELEASED senza successore (C0/C1/C3); I_OUTPUTREQUEST/I_OUTPUTREQUESTITEM (Output Management) sono NOT_RELEASED (C0/C1/C2) (stato letto; output originale non in release-states-raw.json). Sesta tornata del ricercatore: I_OutputRequest e API_OUTPUT_REQUEST_SRV non trovati; la classe CL_APOC_OUTPUT_REQUEST_API (CA-GTF-OC, SAP_ABA) è released A ma non è verificato che sostituisca NAST per la lettura dello stato dell'output. Simplification «S4TWL - OUTPUT MANAGEMENT» nota 2470711 (lista 1709, 2025 da verificare). Senza un successore rilasciato né una classic API documentata per leggere lo stato dell'output l'A non è dimostrabile; il B (con wrapper) è la destinazione provvisoria, da confermare. Nessuna riga della matrice ha evidenze complete: ANY_TO_RESEARCH.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Manage Output Items» non trovata dal ricercatore: nessun back to standard. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Possibile solo con un'API classica documentata e isolata (A consumer + B wrapper) o con un'eccezione tempificata (A consumer + C wrapper, WRAPPER_INTERNAL): per questo touchpoint non verificata. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); destinazione provvisoria di questa unità (B, to_confirm): per A manca un successore rilasciato di NAST.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per NAST.

**Gap (nessun dato inventato)**:
- Successore rilasciato per leggere lo stato delle uscite (Output Management on-premise 2025): non verificato.
- Se l'output è ancora gestito con NAST o con il nuovo Output Management: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: Il programma non sa portarla avanti: manca un successore rilasciato per NAST (e il tipo di output in uso); serve la ricerca sul successore di NAST su S/4HANA 2025 on-premise.

### ZNOVA_SD_PRICE_LIST

**Oggetti**: PROG ZNOVA_SD_PRICE_LIST; TABL ZNOVA_PRCACHE

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2006, cache 2012): listino per gli agenti in file a formato fisso (materiale 18 + org. commerciale 4 + prezzo 15) dalla tabella Z ZNOVA_PRCACHE più i materiali creati oggi (MARA-ERSDA). La tabella ZNOVA_PRCACHE (package ZNOVA) è membro dell'unità.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 37 | `SELECT matnr FROM mara` |

**Strada della DECISION_MATRIX e giustificazione**: MARA→I_PRODUCT (CreationDate verificato); ZNOVA_PRCACHE è tabella Z (ATC A). Il file a record fissi da 18 caratteri di materiale non regge MATNR a 40 caratteri: rischio funzionale con chi legge il file (non verificato). Scrittura su file/lista: UI/uscita da ridisegnare per A.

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
- Destinatari del file agenti e formato con material number lunghi: non verificati.
- Chi popola ZNOVA_PRCACHE: nessun chiamante statico trovato.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_PRICING_REPORT

**Oggetti**: PROG ZNOVA_SD_PRICING_REPORT

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2009, sales controlling): valori condizione per ordine (KONV: KPOSN, KSCHL, KBETR, KWERT) con filtro tipo condizione, via KNUMV di VBAK; SELECT in LOOP.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 32 | `FROM vbak` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 41 | `FROM konv` |

**Strada della DECISION_MATRIX e giustificazione**: KONV è struttura di comunicazione (Simplification «Simplified Data Model in Pricing and Condition Technique»); il successore funzionale sono le viste PricingElement (I_SALESDOCUMENTPRICINGELEMENT, I_SALESDOCITEMPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT, C1=RELEASED): KSCHL, KBETR→ConditionRateValue, KWERT→ConditionAmount verificati; KNUMV non è esposto in I_SALESDOCUMENT, si legge via associazione _PricingElement (verificato). API_STATE indica I_SLSPRCGCONDITIONRECORD come successore di KONV, ma è un condition record non il pricing del documento (nota in fieldmaps.md).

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, KONV.

**Gap (nessun dato inventato)**:
- ID Simplification Item 2025: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_SD_PRICING

**Oggetti**: CLAS ZCL_NOVA_SD_PRICING; INTF ZIF_NOVA_SD_PRICING

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Condizioni di un ordine (join VBAK/KONV via KNUMV, KINAK vuoto) e valore netto come somma dei KWERT; interfaccia ZIF_NOVA_SD_PRICING. Sostituisce (2017) ZCL_NOVA_OB_OLD_PRICING.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 12 | `FROM vbak AS h` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 13 | `INNER JOIN konv AS c ON c~knumv = h~knumv` |

**Strada della DECISION_MATRIX e giustificazione**: Come ZNOVA_SD_PRICING_REPORT: viste PricingElement (KINAK→ConditionInactiveReason, nome verificato, semantica ipotesi). È la classe viva del pricing: va adeguata, non ritirata.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, KONV.

**Gap (nessun dato inventato)**:
- Semantica di ConditionInactiveReason vs KINAK: ipotesi (livello A da confermare).

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_RFC

**Oggetti**: FUGR ZNOVA_SD_RFC; TABL ZNOVA_S_COND

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: alto

**Che cosa fa** (dal sorgente letto): Funzione Z_NOVA_SD_GET_ORDER_PRICE, dichiarata remote-enabled dal commento del sorgente («called by the e-shop middleware»; l'attributo RFC non è stato verificato): valore netto, valuta e condizioni di un ordine (VBAK + KONV), struttura ZNOVA_S_COND.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `FROM vbak` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 26 | `FROM konv` |

**Strada della DECISION_MATRIX e giustificazione**: Lettura: VBAK/KONV → I_SALESDOCUMENT + viste PricingElement (campi verificati). Il confine esposto è un RFC verso un sistema terzo: l'asse integrazione (SAP Note 3690029: citata dalla skill del passo, testo non letto né verificato dal ricercatore) è separato dal livello di estensibilità e non è stato classificato; sostituire l'RFC con un servizio rilasciato richiede l'accordo con il consumer (D-RFC-INTERFACES). A resta da confermare per l'impatto sull'e-shop.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata come prima strada: il consumer (middleware e-shop) è esterno ma l'accordo non è verificato; una facciata side-by-side su BTP (CAP su CF) resterebbe comunque appoggiata a servizi S/4 rilasciati (API_SALES_ORDER_SRV non verificata). Da riconsiderare nella decisione D-RFC-INTERFACES. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, KONV.

**Gap (nessun dato inventato)**:
- Chi chiama davvero la funzione (e-shop middleware): non verificato (SMGW/log RFC non letti).
- Classificazione dell'interfaccia RFC (Note 3690029, non letta): non fatta.
- API_SALES_ORDER_SRV: non trovata nel dataset, non verificata sul sistema.

**Decisioni comuni** (docs/program/decisions.json): D-RFC-INTERFACES — interfacce RFC verso terzi; D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_SD_EXIT

**Oggetti**: FUGR ZNOVA_SD_EXIT

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Funzione Z_NOVA_SD_CHECK_ORDER, chiamata dallo user exit USEREXIT_SAVE_DOCUMENT_PREPARE (MV45AFZZ): avvisa (o solleva customer_blocked in modo strict) quando si salva un ordine per un cliente con blocco ordini (KNA1-AUFSD); scrive il log con ZCL_NOVA_LOGGER.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | -> I_CUSTOMER | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `SELECT SINGLE aufsd FROM kna1 INTO lv_aufsd` |

**Strada della DECISION_MATRIX e giustificazione**: Lettura KNA1→I_CUSTOMER (OrderIsBlockedForCustomer verificato). Il punto di aggancio, lo user exit in MV45AFZZ (namespace SAP, fuori perimetro, non letto), non è un'estensione ABAP Cloud: per A serve un punto di estensione rilasciato (BAdI/validazione del BO ordine) che non è stato verificato; senza esso la matrice non ha una riga con evidenze complete → ANY_TO_RESEARCH, destinazione provvisoria A da confermare (alternativa B: BAdI classico, non verificato).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non verificato: logica personalizzata Key User sul salvataggio dell'ordine non letta. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Possibile solo con un'API classica documentata e isolata (A consumer + B wrapper) o con un'eccezione tempificata (A consumer + C wrapper, WRAPPER_INTERNAL): per questo touchpoint non verificata. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNA1.

**Gap (nessun dato inventato)**:
- Include MV45AFZZ e come chiama la funzione: non letto (fuori perimetro).
- BAdI/estensione rilasciata per il controllo al salvataggio dell'ordine: BADI_SD_SALES e BADI_SD_SALES_DOC non trovati nel dataset e nessun BAdI SD pertinente (sesta tornata); I_SALESDOCUMENT e I_SALESDOCUMENTITEM sono released A (SD-SLS); un punto di estensione rilasciato non è verificato.
- Key User (logica personalizzata): non verificato (il ricercatore non ha trovato oggetti di Key User extensibility; non è prova di assenza).

**Caso singolo**: Il programma non sa portarla avanti: il touchpoint (user exit MV45AFZZ) è fuori perimetro e un punto di estensione rilasciato per il controllo al salvataggio non è verificato.

### ZCL_NOVA_SD_CUSTOMER

**Oggetti**: CLAS ZCL_NOVA_SD_CUSTOMER

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Lettura anagrafica cliente (KUNNR, NAME1, ORT01, LAND1) e verifica blocchi (AUFSD, SPERR).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | -> I_CUSTOMER | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | `FROM kna1` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 32 | `FROM kna1` |

**Strada della DECISION_MATRIX e giustificazione**: KNA1→I_CUSTOMER (C1=RELEASED; Customer, OrganizationBPName1, CityName, Country, OrderIsBlockedForCustomer, PostingIsBlocked verificati); quick fix ATC su entrambi. Nota 2265093 (Business Partner) per il modello cliente/BP (testo non letto).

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNA1.

**Gap (nessun dato inventato)**:
- Nota 2265093: testo non letto.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_SD_DOC_FLOW

**Oggetti**: CLAS ZCL_NOVA_SD_DOC_FLOW

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Documenti successivi di un ordine (consegne 'J', fatture 'M') da VBFA; verifica fattura.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBFA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SDDOCUMENTMULTILEVELPROCFLOW; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 1 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 28 | `FROM vbfa` |

**Strada della DECISION_MATRIX e giustificazione**: VBFA→I_SDDOCUMENTMULTILEVELPROCFLOW (indicato da API_STATE) o I_SDDOCUMENTPROCESSFLOW (C1=RELEASED): PrecedingDocument, SubsequentDocument, SubsequentDocumentItem, SubsequentDocumentCategory verificati; quick fix ATC.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBFA.

**Gap (nessun dato inventato)**:
- —

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_SD_ORDER_API

**Oggetti**: CLAS ZCL_NOVA_SD_ORDER_API

**Livello di partenza → raggiungibile**: B → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Imposta il numero ordine del cliente (BSTKD) su un ordine con BAPI_SALESORDER_CHANGE (simulazione di default) e legge la nota di testata (READ_TEXT, VBBK/0001).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC BAPI_SALESORDER_CHANGE | C0=RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |
| FUNC READ_TEXT | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPISDH1 | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPISDH1X | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL TLINE | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of transactional-consistent classic API | 3 | B | no | 48 | `CALL FUNCTION 'READ_TEXT'` |
| Usage of APIs | Usage of classic API | 3 | B | no | 27 | `CALL FUNCTION 'BAPI_SALESORDER_CHANGE'` |

**Strada della DECISION_MATRIX e giustificazione**: BAPI_SALESORDER_CHANGE (B, classicAPI) e READ_TEXT (B, transactional-consistent): classic API. Il livello raggiungibile è A anche con riscrittura: il BO I_SALESORDERTP è released A (SD-SLS-API, dataset del ricercatore, sesta tornata) e può sostituire BAPI_SALESORDER_CHANGE (modifica di BSTKD) con EML; per READ_TEXT nessun successore è stato letto e la lettura dei testi con una vista rilasciata non è verificata; copertura dei campi non verificata (BDEF non letta) → to_confirm. B (classic API, ammesso on-premise) resta il ripiego.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: il codice è già al livello B con classic API documentate. |
| Livello B (B_KEEP_PRIVATE) | Ripiego: on-premise permette B (classic API); non primario perché esiste un business object rilasciato (I_SALESORDERTP) per l'A, con copertura dei campi e dei testi da verificare. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Gap (nessun dato inventato)**:
- Update di PurchaseOrderByCustomer via I_SALESORDERTP e lettura testi con vista rilasciata: BDEF/DDLS non lette (copertura = ipotesi).

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_SD_ORDER_DAO

**Oggetti**: CLAS ZCL_NOVA_SD_ORDER_DAO

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): DAO ordine: testata (SELECT SINGLE * FROM vbak) e posizioni (SELECT * FROM vbap). I metodi restituiscono strutture VBAK/VBAP.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL VBAP | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENTITEM; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE * FROM vbak` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 25 | `SELECT * FROM vbap` |

**Strada della DECISION_MATRIX e giustificazione**: VBAK/VBAP→I_SALESDOCUMENT/I_SALESDOCUMENTITEM (campi verificati, quick fix ATC su entrambi). I tipi di ritorno (VBAK, VBAP) sono tipi di tabelle non rilasciate: vanno sostituiti con tipi propri (interfaccia pubblica): nessun chiamante statico.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, VBAP.

**Gap (nessun dato inventato)**:
- Chiamanti dinamici/esterni: non verificati.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_SD_ORDER_READER

**Oggetti**: CLAS ZCL_NOVA_SD_ORDER_READER

**Livello di partenza → raggiungibile**: A → A · **Strada**: A_RETAIN · **Impegno** (ipotesi, qualitativo): nessuno · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Posizioni di un ordine lette da I_SalesDocumentItem (vista rilasciata).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| DDLS I_SALESDOCUMENTITEM | C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 0 finding Clean Core, 1 di altri check non conteggiati):

nessun finding Clean Core.

**Strada della DECISION_MATRIX e giustificazione**: Nessun finding Clean Core; I_SALESDOCUMENTITEM C0/C1=RELEASED. Modello per ZCL_NOVA_SD_ORDER_DAO. A_RETAIN.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Mantenere (già A) (A_RETAIN) | Scelta: nessun intervento. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto; dati d'uso non disponibili. Nessun punteggio. |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Non applicabili: oggetto già al livello obiettivo o di configurazione. |

**Gap (nessun dato inventato)**:
- Language version dell'oggetto non letta.

### ZCL_NOVA_SD_TOP_CUSTOMERS

**Oggetti**: CLAS ZCL_NOVA_SD_TOP_CUSTOMERS

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Primi 10 clienti per valore ordini di un'org. commerciale dal periodo, con hint Oracle %_HINTS ORACLE su indice VBAK~VKO (2015).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_SD.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 23 | `FROM vbak` |
| Critical Statements | Use of Database Hint: %_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")' | 2 | C | no | 28 | `%_HINTS ORACLE 'INDEX("VBAK" "VBAK~VKO")'.` |

**Strada della DECISION_MATRIX e giustificazione**: VBAK→I_SALESDOCUMENT/I_SALESORDER (SalesOrganization, SoldToParty, TotalNetAmount verificati); l'hint Oracle (Critical Statements) si elimina (il DB è dedotto HANA; non confermato).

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK.

**Gap (nessun dato inventato)**:
- Piattaforma DB: dedotta.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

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

### VBAK → I_SALESDOCUMENT / I_SALESORDER; VBAP → I_SALESDOCUMENTITEM / I_SALESORDERITEM
| Campo | Elemento | Stato |
|---|---|---|
| VBAK-VBELN | SalesDocument | verificato (vbeln as) |
| ERDAT | CreationDate | verificato |
| VKORG | SalesOrganization | verificato |
| KUNNR | SoldToParty | verificato |
| NETWR | TotalNetAmount (I_SALESDOCUMENT) / NetAmount (item) | verificato |
| WAERK | TransactionCurrency | verificato |
| KNUMV (numero documento condizioni) | non esposto: PricingDocument assente in I_SALESDOCUMENT/I_SALESORDER; il pricing si legge dall'associazione _PricingElement (chiave SalesDocument) | verificato (assenza) |
| VBAP-POSNR | SalesDocumentItem | verificato |
| MATNR | Material | verificato |
| KWMENG / VRKME | OrderQuantity (anche RequestedQuantity) / OrderQuantityUnit | verificato |
| WERKS | Plant | verificato |
| ABGRU | SalesDocumentRjcnReason | verificato |
| VBUK-GBSTK (stato globale) | OverallSDProcessStatus (I_SALESDOCUMENT) | verificato |
| VBUK-LFSTK (stato consegna) | OverallDeliveryStatus (I_SALESDOCUMENT) | verificato |
| VBUP-GBSTA (stato posizione) | SDProcessStatus (I_SALESDOCUMENTITEM / I_SALESORDERITEM) | verificato |
| VBUP-LFSTA | DeliveryStatus (item) | verificato |
VBUK/VBUP: API_STATE C1=NOT_RELEASED senza successore; gli stati sono in VBAK/VBAP (Simplification «S4TWL - SD Simplified Data Models», nota 2267306 secondo il ricercatore).

### VBFA → I_SDDOCUMENTMULTILEVELPROCFLOW (indicato da API_STATE) / I_SDDOCUMENTPROCESSFLOW (C1=RELEASED)
| Campo | Elemento | Stato |
|---|---|---|
| VBELV | PrecedingDocument | verificato |
| VBELN | SubsequentDocument | verificato |
| POSNN | SubsequentDocumentItem | verificato |
| VBTYP_N | SubsequentDocumentCategory | verificato |

### VBRK → I_BILLINGDOCUMENT (indicato: I_BILLINGDOCUMENTBASIC)
| Campo | Elemento | Stato |
|---|---|---|
| VBELN | BillingDocument | verificato |
| FKDAT | BillingDocumentDate | verificato |
| VKORG | SalesOrganization | verificato |
| FKSTO (storno) | BillingDocumentIsCancelled | verificato |
| ZUONR | AssignmentReference | verificato (campo letto: sola lettura; ZNOVA_SD_BILLING_RUN lo AGGIORNA con UPDATE, riga 22, ATC D: nessuna API di scrittura letta per questo campo: gap) |

### KNA1 → I_CUSTOMER
| Campo | Elemento | Stato |
|---|---|---|
| KUNNR | Customer | verificato |
| NAME1 | OrganizationBPName1 | verificato |
| ORT01 | CityName | verificato |
| LAND1 | Country | verificato |
| AUFSD (blocco ordini) | OrderIsBlockedForCustomer | verificato |
| SPERR (blocco registrazione) | PostingIsBlocked | verificato |
| LOEVM | DeletionIndicator | verificato |
| SORTL (campo ricerca) | SortField | verificato |

### KONV → I_SALESDOCUMENTPRICINGELEMENT / I_SALESDOCITEMPRICINGELEMENT / I_SALESORDERITEMPRICINGELEMENT (C1=RELEASED, basate su I_PricingElement)
API_STATE indica come successore di KONV I_SLSPRCGCONDITIONRECORD, che è il condition record (come KONP/KONH), NON il valore di pricing di un documento: il successore funzionale per KONV (condizioni del documento) sono le viste PricingElement qui sotto.
| Campo KONV | Elemento | Stato |
|---|---|---|
| KNUMV | PricingDocument (I_SALESDOCITEMPRICINGELEMENT); su I_SALESDOCUMENTPRICINGELEMENT chiave SalesDocument | verificato |
| KPOSN | SalesDocumentItem / PricingDocumentItem | verificato |
| KSCHL | ConditionType | verificato |
| KBETR | ConditionRateValue (o ConditionRateAmount per i tassi in importo) | verificato |
| KWERT | ConditionAmount | verificato |
| KINAK (flag condizione inattiva) | ConditionInactiveReason (iniziale = attiva) | verificato il nome; semantica ipotesi |
| UPDATE KONV SET KBETR (ZNOVA_OB_KONV_FIX_2014) | nessun successore di scrittura letto | gap |

### KNKK → I_CREDITMANAGEMENTACCOUNT (C1=RELEASED; SAP Credit Management UKM)
| Campo KNKK | Elemento | Stato |
|---|---|---|
| KUNNR | BusinessPartner (via mappatura cliente→business partner, non letta) | verificato l'elemento, mappatura ipotesi |
| KKBER (area controllo crediti) | CreditSegment (mappatura area→segmento da configurazione, non letta) | ipotesi |
| KLIMK | CustomerCreditLimitAmount | verificato (credit_limit as) |
| SKFOR, SSOBL, SAUFT (esposizione: crediti, impegni speciali, valore ordini) | nessun elemento di esposizione nella vista | gap (esposizione in altre viste UKM, non lette) |
I_BUSINESSPARTNERCREDITPROFILE: C0/C1/C2=NOT_RELEASED (stato letto; output originale non in release-states-raw.json). Sesta tornata del ricercatore: I_CREDITMANAGEMENTACCOUNT, I_CREDITMANAGEMENTBP, I_CREDITMANAGEMENTSEGMENT, I_CREDITMANAGEMENTSEGMENTTXT released A (FIN-FSCM-CR); I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non trovate.

### NAST → nessun successore rilasciato letto
API_STATE NAST: C1=NOT_RELEASED, nessun successore. I_OUTPUTREQUEST / I_OUTPUTREQUESTITEM (Output Management, APOC) esistono ma C0/C1/C2=NOT_RELEASED (stato letto; output originale non in release-states-raw.json: il sorgente DDLS in ddls/ non riporta un contratto per I_OUTPUTREQUEST e riporta #SAP_INTERNAL_API per I_BUSINESSPARTNERCREDITPROFILE). Sesta tornata del ricercatore: I_OutputRequest e API_OUTPUT_REQUEST_SRV non trovati; CL_APOC_OUTPUT_REQUEST_API (CA-GTF-OC, SAP_ABA) released A ma sostituto di NAST non verificato. Mappa non possibile: gap.

## Evidenze mancanti (package ZNOVA_SD)

- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): verificate solo in parte dal ricercatore (sesta e settima tornata: app F2217, F0717A, F2141, F0703A, F0701A; le altre non trovate o da verificare, vedi le singole unità); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
