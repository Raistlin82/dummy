# Stima Clean Core — package ZNOVA_FI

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

- Unità logiche definite (main nel package ZNOVA_FI): **11** (oggetti membri: 15, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 1, B 1, C 8, D 1, Unknown 0.
- Per strada: ON_STACK_LEVEL_A 9, ANY_TO_RESEARCH 1 (ZNOVA_FI_DUNNING_NOTES), A_RETAIN 1.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZNOVA_FI_POSTING | 3 | B → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-WRITE-API, D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_FI_CREDIT_EXPOSURE | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-KNKK-CREDIT, D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_FI_CUSTOMER_ITEMS | 2 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_FI_GL_ACCOUNTS | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-ABAP-CLOUD-TARGET |
| ZCL_NOVA_FI_JOURNAL_READER | 1 | A → A | A_RETAIN | NO_CHANGE | — |
| ZNOVA_FI_DOC_REPORT | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_FI_DUNNING_NOTES | 2 | D → A (to_confirm, provvisorio) | ANY_TO_RESEARCH | — (nessuno stato) | D-WRITE-API, D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_FI_OPEN_ITEMS | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_FI_PAYMENT_LIST | 1 | C → A | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_FI_VENDOR_AGING | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |
| ZNOVA_FI_YEAR_END_CLOSE | 1 | C → A (to_confirm) | ON_STACK_LEVEL_A | TO_ADAPT | D-CLASSIC-REPORT-UI, D-ABAP-CLOUD-TARGET |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| FUGR | ZNOVA_FI_POSTING | ZNOVA_FI_POSTING | B | A | 2 finding Clean Core · conflitto B/C (vedi unità) |
| TTYP | ZNOVA_TT_ACCCR | ZNOVA_FI_POSTING | Unknown | A | ATC non eseguito sul tipo TTYP (nessun risultato); rowType BAPIACCR09 non rilasciata (C1=NOT_RELEASED): stato TO_ADAPT |
| TTYP | ZNOVA_TT_ACCGL | ZNOVA_FI_POSTING | Unknown | A | ATC non eseguito sul tipo TTYP (nessun risultato); rowType BAPIACGL09 non rilasciata (C1=NOT_RELEASED): stato TO_ADAPT |
| CLAS | ZCL_NOVA_FI_CREDIT_EXPOSURE | ZCL_NOVA_FI_CREDIT_EXPOSURE | C | A | 1 finding Clean Core |
| CLAS | ZCL_NOVA_FI_CUSTOMER_ITEMS | ZCL_NOVA_FI_CUSTOMER_ITEMS | C | A (to_confirm) | 2 finding Clean Core |
| INTF | ZIF_NOVA_FI_ITEMS | ZCL_NOVA_FI_CUSTOMER_ITEMS | A | A |  |
| CLAS | ZCL_NOVA_FI_GL_ACCOUNTS | ZCL_NOVA_FI_GL_ACCOUNTS | C | A | 2 finding Clean Core |
| CLAS | ZCL_NOVA_FI_JOURNAL_READER | ZCL_NOVA_FI_JOURNAL_READER | A | A |  |
| PROG | ZNOVA_FI_DOC_REPORT | ZNOVA_FI_DOC_REPORT | C | A | 2 finding Clean Core |
| PROG | ZNOVA_FI_DUNNING_NOTES | ZNOVA_FI_DUNNING_NOTES | D | A (provvisorio) | 2 finding Clean Core · ANY_TO_RESEARCH, nessuno stato |
| PROG | ZNOVA_FI_DUNNING_NOTES_TOP | ZNOVA_FI_DUNNING_NOTES | D | A (provvisorio) | include: livello del report padre (PROG ZNOVA_FI_DUNNING_NOTES), coperto dall'ATC del padre |
| PROG | ZNOVA_FI_OPEN_ITEMS | ZNOVA_FI_OPEN_ITEMS | C | A (to_confirm) | 1 finding Clean Core |
| PROG | ZNOVA_FI_PAYMENT_LIST | ZNOVA_FI_PAYMENT_LIST | C | A | 3 finding Clean Core |
| PROG | ZNOVA_FI_VENDOR_AGING | ZNOVA_FI_VENDOR_AGING | C | A (to_confirm) | 2 finding Clean Core |
| PROG | ZNOVA_FI_YEAR_END_CLOSE | ZNOVA_FI_YEAR_END_CLOSE | C | A | 1 finding Clean Core |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| KNKK | Credit Management → SAP Credit Management (FIN-FSCM-CR, UKM) | note 2270544, 2217124, 2227014, 2267306, 2518127 (indicate dal ricercatore, testi non letti) | — (nessun link letto) | ID 2025 non verificato; nella terza tornata nessuna evidenza specifica letta | 2026-12-12 |
| BSID/BSAD/BSIS/BSIK/BSAK | Open/cleared item tables BSID, BSAD, BSIK, BSAK, BSIS come viste di compatibilità su BKPF/BSEG (ACDOCA) | nota non letta | https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021 | ID 2025 non verificato; la pagina community su Cloud Public non è una fonte on-premise | 2026-12-12 |
| SKB1 | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| SKAT | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| BKPF/BSEG | Universal Journal: BKPF/BSEG con ACDOCA | nota non letta | (successori: I_JOURNALENTRY, I_OPERATIONALACCTGDOCITEM da API_STATE sul sistema) | Simplification Item non letto | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZNOVA_FI_POSTING

**Oggetti**: FUGR ZNOVA_FI_POSTING; TTYP ZNOVA_TT_ACCCR; TTYP ZNOVA_TT_ACCGL

**Livello di partenza → raggiungibile**: B → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: alto

**Che cosa fa** (dal sorgente letto): Funzione Z_NOVA_FI_POST_DOCUMENT: registra gli accantonamenti mensili che arrivano dal foglio di budget (BAPI_ACC_DOCUMENT_CHECK in test, BAPI_ACC_DOCUMENT_POST + BAPI_TRANSACTION_COMMIT in registrazione). I tipi tabella ZNOVA_TT_ACCGL/ACCCR sono righe BAPIACGL09/BAPIACCR09 (strutture non rilasciate: TABL C1=NOT_RELEASED per API_STATE sul sistema e non rilasciate nel dataset). Nessun chiamante statico (potrebbe essere chiamata da fuori: remote enablement non verificato).

> **conflitto: ATC Z_CLEAN_CORE = B («Usage of classic API», prio 3, r.22/r.32) / API_STATE del sistema S4H = C1 NOT_TO_BE_RELEASED, senza successore per BAPI_ACC_DOCUMENT_CHECK e senza successore in API_STATE per BAPI_ACC_DOCUMENT_POST / dataset SAP/abap-atc-cr-cv-s4hc (proxy private_cloud, release non dichiarata) = C notToBeReleased → I_JOURNALENTRYTP (A). Nessun livello scelto al posto dell'altro: il livello di partenza registrato (B) è la misura ATC sul sistema, il conflitto resta aperto.**

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC BAPI_ACC_DOCUMENT_CHECK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | C notToBeReleased, senza successore (ricercatore, seconda tornata) | conflitto: ATC=B (classic API) / API_STATE sistema C1=NOT_TO_BE_RELEASED (senza successore): livelli diversi |
| FUNC BAPI_ACC_DOCUMENT_POST | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED | C notToBeReleased -> I_JOURNALENTRYTP (A) | conflitto: ATC=B (classic API) / dataset(proxy private_cloud)=C notToBeReleased / API_STATE sistema C1=NOT_TO_BE_RELEASED |
| FUNC BAPI_TRANSACTION_COMMIT | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIACHE09 | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIACGL09 | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIACCR09 | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL BAPIRET2 | C0=NOT_RELEASED; C1=RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API | 3 | B | no | 22 | `CALL FUNCTION 'BAPI_ACC_DOCUMENT_CHECK'` |
| Usage of APIs | Usage of classic API | 3 | B | no | 32 | `CALL FUNCTION 'BAPI_ACC_DOCUMENT_POST'` |

**Strada della DECISION_MATRIX e giustificazione**: Scrive dati contabili SAP: la strada primaria è la scrittura rilasciata (EML su I_JournalEntryTP, A; dataset: released, componente AC-INT), con impegno e rischio alti. DECISION_MATRIX: STANDARD_FIRST e ANY_TO_REMOVED non hanno evidenza (parità e uso non verificati); KEY_USER non si applica; ON_STACK_LEVEL_A (60) ha il successore del dataset (I_JOURNALENTRYTP) ed è la prima riga con i fatti di discover; WRAPPER_CLASSIC (70) non regge perché la BAPI risulta NOT_TO_BE_RELEASED su S4H (non è una classic API documentata). Il BO I_JOURNALENTRYTP è released A (AC-INT) nel dataset del ricercatore (sesta tornata), ma i campi modificabili e le azioni non sono letti (BDEF non esposta dal tool). I due TTYP ZNOVA_TT_ACCCR/ACCGL poggiano su BAPIACCR09/BAPIACGL09, non rilasciate: ATC non eseguito sui tipi, livello Unknown, stato TO_ADAPT; con la riscrittura sul BO i tipi non servono più. Nel profilo la scrittura è a stesso LUW e dati locali: segnali AEM a favore dell'on-stack. Copertura dei campi BAPIACHE09/ACGL09/ACCR09 → entità del BO: ipotesi (BDEF non letta).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile. Ripiego B: la BAPI è B per l'ATC ma C/NOT_TO_BE_RELEASED per le altre fonti (conflitto): il B non è dimostrato. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Gap (nessun dato inventato)**:
- BDEF/API_STATE di I_JOURNALENTRYTP non letti sul sistema: copertura campo per campo del BO rispetto a BAPIACHE09/BAPIACGL09/BAPIACCR09 = ipotesi.
- Conflitto ATC (B) vs repository (C) non risolto: il Cloudification Repository on_premise è del dataset con release non dichiarata.
- TTYP ZNOVA_TT_ACCCR/ACCGL: ATC non eseguito sui tipi (Unknown per i due oggetti); le definizioni poggiano su BAPIACCR09/BAPIACGL09, non rilasciate (C1=NOT_RELEASED sul sistema): i due tipi non sono utilizzabili in ABAP Cloud così come sono.
- Chiamanti esterni (spreadsheet/middleware) e interfaccia (RFC?) non verificati.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_FI_CREDIT_EXPOSURE

**Oggetti**: CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Calcola il credito libero di un cliente in un'area di controllo crediti: KLIMK − SKFOR − SSOBL da KNKK. Nessun chiamante statico.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNKK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 1 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 17 | `FROM knkk` |

**Strada della DECISION_MATRIX e giustificazione**: KNKK è NOT_RELEASED su S4H (C0/C1/C3) senza successore in API_STATE; il Simplification Item sul credit management (note 2270544 e collegate, ID 2025 non verificato) porta a SAP Credit Management (UKM). Successore A candidato: I_CREDITMANAGEMENTACCOUNT (C1=RELEASED), che espone il limite (KLIMK) ma NON l'esposizione (SKFOR/SSOBL/SAUFT): gap. Sesta tornata: I_CREDITMANAGEMENTACCOUNT, I_CREDITMANAGEMENTBP, I_CREDITMANAGEMENTSEGMENT e I_CREDITMANAGEMENTSEGMENTTXT sono released A (FIN-FSCM-CR); I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non trovate; SKFOR, SSOBL, SAUFT non verificati come oggetti. Resta A, da confermare (to_confirm) con la lettura di altre viste UKM; dipende dalla scelta comune sulla fonte del dato di credito.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNKK.

**Gap (nessun dato inventato)**:
- Esposizione (SKFOR, SSOBL, SAUFT) senza vista rilasciata letta.
- Mappatura cliente→business partner e area di controllo→credit segment: da configurazione non letta.
- Quale credit management è in uso (KNKK classico o UKM): non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-KNKK-CREDIT — fonte del dato di credito (KNKK o SAP Credit Management); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_FI_CUSTOMER_ITEMS

**Oggetti**: CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS; INTF ZIF_NOVA_FI_ITEMS

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Partite del cliente: aperte da BSID e compensate dell'ultimo biennio da BSAD, esposte tramite l'interfaccia ZIF_NOVA_FI_ITEMS. Nessun chiamante statico oltre la classe.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BSID | nessun contratto restituito | - | coerente / nessun conflitto rilevato |
| TABL BSAD | nessun contratto restituito | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of internal API | 2 | C | no | 12 | `FROM bsid` |
| Usage of APIs | Usage of internal API | 2 | C | no | 20 | `FROM bsad` |

**Strada della DECISION_MATRIX e giustificazione**: BSID/BSAD: «Usage of internal API» (C) e nessun contratto API_STATE; sono viste di compatibilità su BKPF/BSEG (fonti del ricercatore, community). Successore A verificato sul sistema: I_OPERATIONALACCTGDOCITEM (C1=RELEASED), campi BUKRS, BELNR, GJAHR, BUZEI, DMBTR, KUNNR verificati nella DDLS letta; la distinzione aperta/compensata (ClearingAccountingDocument iniziale) è ipotesi.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). App candidata solo per i saldi: «Display Customer Balances» F0703 è deprecata dal 2022.002, successore F0703A (SAP Help 2022.002, snippet; release 2025 non verificata); «Manage Customer Line Items» non trovata: parità con la lista partite non verificata. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BSID, BSAD.

**Gap (nessun dato inventato)**:
- Semantica «partita aperta/compensata» su ClearingAccountingDocument: ipotesi (è la ragione d'essere della classe: livello A da confermare).
- Successore specifico per BSID/BSAD non in API_STATE (nessun contratto restituito).

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_FI_GL_ACCOUNTS

**Oggetti**: CLAS ZCL_NOVA_FI_GL_ACCOUNTS

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Due metodi di lettura anagrafica conti GL: gestione partite aperte (SKB1-XOPVW) e testo conto (SKAT-TXT50).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL SKB1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_GLACCOUNTINCOMPANYCODE; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL SKAT | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_GLACCOUNTTEXT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 27 | `SELECT SINGLE txt50 FROM skat` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE xopvw FROM skb1` |

**Strada della DECISION_MATRIX e giustificazione**: SKB1 e SKAT: C1=NOT_TO_BE_RELEASED con successori I_GLACCOUNTINCOMPANYCODE e I_GLACCOUNTTEXT (C1=RELEASED, letti sul sistema); l'ATC propone il quick fix su entrambi i finding. Mappa campi: BUKRS→CompanyCode, SAKNR→GLAccount, XOPVW→IsOpenItemManaged verificati; SKAT-TXT50 → GLAccountLongName (I_GLACCOUNTTEXT r.58, cast txt50) verificato; GLAccountName è il testo corto TXT20 (r.53), non equivalente. Primo passo: quick fix ATC (migrate-custom-code), poi ATC.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per SKB1, SKAT.

**Gap (nessun dato inventato)**:
- Nessun gap sulla mappa campi: SKAT-TXT50 → GLAccountLongName verificato; usare GLAccountName (TXT20) troncherebbe il testo.

**Decisioni comuni** (docs/program/decisions.json): D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_FI_JOURNAL_READER

**Oggetti**: CLAS ZCL_NOVA_FI_JOURNAL_READER

**Livello di partenza → raggiungibile**: A → A · **Strada**: A_RETAIN · **Impegno** (ipotesi, qualitativo): nessuno · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Legge le registrazioni (documento, tipo, data) di una società e anno da I_JournalEntry, vista rilasciata.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| DDLS I_JOURNALENTRY | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 0 finding Clean Core, 1 di altri check non conteggiati):

nessun finding Clean Core.

**Strada della DECISION_MATRIX e giustificazione**: Nessun finding Clean Core; I_JOURNALENTRY ha C1=RELEASED su S4H. È il modello da replicare per le classi di lettura FI. A_RETAIN.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Mantenere (già A) (A_RETAIN) | Scelta: nessun intervento. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto; dati d'uso non disponibili. Nessun punteggio. |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Non applicabili: oggetto già al livello obiettivo o di configurazione. |

**Gap (nessun dato inventato)**:
- Language version dell'oggetto non letta (vedi ZCL_NOVA_LOGGER).

### ZNOVA_FI_DOC_REPORT

**Oggetti**: PROG ZNOVA_FI_DOC_REPORT

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report con lista WRITE (2007): testata (BKPF) e righe (BSEG) di un documento contabile dato società/numero/anno.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED | -> I_JOURNALENTRY | coerente / nessun conflitto rilevato |
| TABL BSEG | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_OPERATIONALACCTGDOCITEM; C3=NOT_RELEASED | -> I_OPERATIONALACCTGDOCITEM (C) | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 10 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 19 | `SELECT SINGLE * FROM bkpf INTO gs_bkpf` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 28 | `SELECT * FROM bseg INTO TABLE gt_bseg` |

**Strada della DECISION_MATRIX e giustificazione**: BKPF→I_JOURNALENTRY e BSEG→I_OPERATIONALACCTGDOCITEM (C1=RELEASED), campi verificati (mappa nel file); i due SELECT * hanno il quick fix ATC. Il livello A richiede anche la UI: la lista WRITE non è ABAP Cloud; per un report piccolo e interno l'alternativa abap2UI5 è in D-CLASSIC-REPORT-UI.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). Candidate: «Display Line Items in General Ledger» F2217 e «Manage Journal Entries - New Version» F0717A (SAP Help 2025.002, pagina letta intera); l'app standalone «Display Journal Entry»/FB03 non trovata. Parità con il report (testata BKPF e righe BSEG di un documento) non verificata. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BKPF, BSEG.

**Gap (nessun dato inventato)**:
- Funzione SAP standard che copra la visualizzazione di un documento contabile: F2217/F0717A (2025.002) candidate, parità non verificata.
- Numero di utenti: non verificato (nessun dato d'uso).

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_FI_DUNNING_NOTES

**Oggetti**: PROG ZNOVA_FI_DUNNING_NOTES; PROG ZNOVA_FI_DUNNING_NOTES_TOP

**Livello di partenza → raggiungibile**: D → A (to_confirm, provvisorio) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): alto · **Rischio**: alto

**Che cosa fa** (dal sorgente letto): Report (2011, collections): legge da BSID le partite solleticate in una data (MADAT) e, con la spunta p_upd, scrive il riferimento «DUN<data>» nel campo XBLNR del documento con UPDATE diretto su BKPF.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED | -> I_JOURNALENTRY | coerente / nessun conflitto rilevato |
| TABL BSID | nessun contratto restituito | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of internal API | 2 | C | no | 20 | `SELECT bukrs belnr gjahr madat FROM bsid` |
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 30 | `UPDATE bkpf SET xblnr = gv_xblnr` |

**Strada della DECISION_MATRIX e giustificazione**: D per l'ATC (prio 1: «Updating DDIC database tables… is not allowed», r.30); il controllo di sintassi non dà errori (warning SELECT 533 su BSID_VIEW). Dato scritto SAP con UPDATE diretto su una tabella standard: non esiste un successore di scrittura verificato (le viste CDS trovate sono di sola lettura). Il BO I_JournalEntryTP è released A (AC-INT, sesta tornata) ma i campi modificabili e le azioni non sono letti: che consenta di cambiare XBLNR di un documento già contabilizzato è un'ipotesi non verificata. Nessuna riga della matrice ha evidenze complete: ANY_TO_RESEARCH, destinazione provvisoria A da confermare (stessa trattazione di ZNOVA_SD_EXIT e ZNOVA_SD_OUTPUT_MONITOR). Lettura: BSID→I_OPERATIONALACCTGDOCITEM, MADAT senza elemento (gap). Dipende dalla scelta comune sulle scritture.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Manage Dunning»/«Dunning Proposal» non trovate dal ricercatore: nessun back to standard. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non valutabile: nessun successore di scrittura verificato per BKPF-XBLNR (i successori CDS sono di lettura). |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); B non disponibile: l'UPDATE diretto non è ammesso a nessun livello e nessuna API classica di scrittura è stata letta.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BKPF, BSID.

**Gap (nessun dato inventato)**:
- Successore di scrittura per BKPF-XBLNR: non letto (le viste CDS sono di sola lettura).
- MADAT (data sollecito di BSID): nessun elemento trovato in I_OPERATIONALACCTGDOCITEM.
- Dove registrare il sollecito nel modello standard (dunning di SAP): non verificato.
- Rettifica: l'assunzione precedente «successore rilasciato verificato sul sistema» era falsa per questa unità: il dataset dà solo successori di lettura; I_JournalEntryTP è released A ma la copertura di XBLNR non è letta.

**Decisioni comuni** (docs/program/decisions.json): D-WRITE-API — strategia per le scritture sui dati SAP; D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: il programma non sa portarla avanti nemmeno dopo le decisioni comuni: manca un'API di scrittura verificata per XBLNR su documenti contabilizzati e il sorgente scrive con UPDATE diretto (ATC D); serve la lettura della BDEF di I_JournalEntryTP (campi e azioni modificabili) o un'altra API di scrittura.

### ZNOVA_FI_OPEN_ITEMS

**Oggetti**: PROG ZNOVA_FI_OPEN_ITEMS

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2009, checklist di chiusura): partite aperte di un conto GL di transito da BSIS con saldo calcolato.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BSIS | nessun contratto restituito | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 1 finding Clean Core, 11 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of internal API | 2 | C | no | 15 | `FROM bsis` |

**Strada della DECISION_MATRIX e giustificazione**: BSIS «Usage of internal API» (C), vista di compatibilità su BKPF/BSEG; successore I_OPERATIONALACCTGDOCITEM (o I_JOURNALENTRYITEM) con campi BELNR, GJAHR, BUZEI, BUDAT→PostingDate, SHKZG→DebitCreditCode, DMBTR verificati. Selezione partite aperte (ClearingAccountingDocument) ipotesi.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). Candidata F2217 «Display Line Items in General Ledger» (SAP Help 2025.002) per le partite di un conto GL; la selezione delle sole partite aperte e il saldo calcolato non sono verificati. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BSIS.

**Gap (nessun dato inventato)**:
- Semantica partite aperte su ClearingAccountingDocument: ipotesi (è la ragione d'essere del report: livello A da confermare).
- Funzione SAP standard per l'elenco partite aperte di un conto: F2217 candidata, parità non verificata.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_FI_PAYMENT_LIST

**Oggetti**: PROG ZNOVA_FI_PAYMENT_LIST

**Livello di partenza → raggiungibile**: C → A · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2013, richiesta DBA): numero di documenti di pagamento per giorno, con Native SQL (EXEC SQL, cursore su BKPF).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED | -> I_JOURNALENTRY | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 3 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Critical Statements | Use of Native SQL | 2 | C | no | 18 | `EXEC SQL.` |
| Critical Statements | Use of Native SQL | 2 | C | no | 28 | `EXEC SQL.` |
| Critical Statements | Use of Native SQL | 2 | C | no | 43 | `EXEC SQL.` |

**Strada della DECISION_MATRIX e giustificazione**: Native SQL (Critical Statements, C) su BKPF; il conteggio per BUDAT si riscrive in ABAP SQL con GROUP BY su I_JOURNALENTRY (PostingDate, AccountingDocumentType, CompanyCode verificati). Il motivo storico (velocità sul vecchio DB) non regge su HANA (HANA dedotta dai componenti, verifica diretta non riuscita).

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BKPF.

**Gap (nessun dato inventato)**:
- Piattaforma DB reale: dedotta, non confermata (servizio ICF non attivo).

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_FI_VENDOR_AGING

**Oggetti**: PROG ZNOVA_FI_VENDOR_AGING

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): medio · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Report (2012, tesoreria): partite aperte fornitore per fasce di scadenza (BSIK: ZFBDT, ZBD1T, DMBTR, SHKZG) e conteggio compensate negli ultimi 30 giorni (BSAK).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BSIK | nessun contratto restituito | - | coerente / nessun conflitto rilevato |
| TABL BSAK | nessun contratto restituito | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 2 finding Clean Core, 7 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of internal API | 2 | C | no | 23 | `FROM bsik` |
| Usage of APIs | Usage of internal API | 2 | C | no | 44 | `SELECT COUNT(*) FROM bsak` |

**Strada della DECISION_MATRIX e giustificazione**: BSIK/BSAK «Usage of internal API» (C). I_OPERATIONALACCTGDOCITEM ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate (verificati); I_JOURNALENTRYITEM non ha DueCalculationBaseDate/CashDiscount1Days, quindi la vista giusta è quella operativa.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). «Supplier Payment Aging» e «Manage Supplier Line Items» non trovate; «Display Supplier Balances» F0701 è deprecata, successore F0701A (SAP Help 2022.002, snippet): mostra saldi, non le fasce di scadenza del report. In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Scartata: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Side-by-side su BTP ABAP Environment o CAP su Cloud Foundry/Kyma richiederebbe servizi rilasciati e una connessione di destinazione che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Non serve: esiste un successore rilasciato (vedi mappa campi) per tutti i touchpoint, salvo i gap dichiarati. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |
| UI per il livello A (D-CLASSIC-REPORT-UI) (abap2UI5 / RAP + Fiori elements) | abap2UI5 (interfaccia scritta in ABAP, senza OData né progetto frontend; per un report classico piccolo e interno con pochi utenti). Stato: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» — abapGit non è disponibile su S4H (servizio ICF non attivo), il frontend Z2UI5 è già presente sul sistema ma il ramo (main/cloud) non è determinato; da SAP_BASIS 816 un controllo sui package fa fallire pull e creazione package di abapGit (issue abapGit #7479); progetto community MIT senza supporto SAP; compatibilità esplicita con 816 non verificata. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo. Per le app di business la strada resta RAP con Fiori elements (utenti e criticità non verificati). |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BSIK, BSAK.

**Gap (nessun dato inventato)**:
- Semantica aperta/compensata: ipotesi (livello A da confermare).
- Funzione standard di analisi scadenze fornitori: non verificata.

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_FI_YEAR_END_CLOSE

**Oggetti**: PROG ZNOVA_FI_YEAR_END_CLOSE

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ON_STACK_LEVEL_A · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: medio

**Che cosa fa** (dal sorgente letto): Report (2004, lanciato una volta all'anno dalla contabilità il 31 dicembre): elenco dei documenti parcheggiati (BSTAT = 'V') di società e anno.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL BKPF | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY; C3=NOT_RELEASED | -> I_JOURNALENTRY | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_FI.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 18 | `FROM bkpf` |

**Strada della DECISION_MATRIX e giustificazione**: BKPF→I_JOURNALENTRY; AccountingDocumentCategory (BSTAT) verificato come elemento. Da confermare: I_JOURNALENTRY potrebbe non esporre i documenti parcheggiati (non verificato): copertura = ipotesi.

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

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per BKPF.

**Gap (nessun dato inventato)**:
- Se I_JOURNALENTRY include i documenti parcheggiati (BSTAT = 'V'): non verificato; in caso contrario serve un'altra vista (non letta).

**Decisioni comuni** (docs/program/decisions.json): D-CLASSIC-REPORT-UI — strada dei report classici (WRITE/ALV/dynpro/upload); D-ABAP-CLOUD-TARGET — package ABAP Cloud di destinazione e language version. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

## Mappa campo per campo (tabella → successore rilasciato)

Fonte: sorgenti DDLS lette con SAPRead sul sistema S4H (copie in docs/program/research/ddls/), stato in release-states.md; «verificato» = elemento trovato nel sorgente della vista, «ipotesi» = per conoscenza del modello VDM, da confermare; «gap» = nessun elemento trovato. Testo copiato da docs/program/research/fieldmaps.md.

### BKPF → I_JOURNALENTRY (successore indicato da API_STATE: C1=NOT_TO_BE_RELEASED->I_JOURNALENTRY)
| Campo BKPF (uso) | Elemento | Stato |
|---|---|---|
| BUKRS | CompanyCode | verificato (bkpf.bukrs as) |
| BELNR | AccountingDocument | verificato |
| GJAHR | FiscalYear | verificato |
| BLART | AccountingDocumentType | verificato |
| BUDAT | PostingDate | verificato |
| BLDAT | DocumentDate | verificato |
| WAERS | TransactionCurrency | verificato |
| BSTAT | AccountingDocumentCategory | verificato |
| USNAM | AccountingDocCreatedByUser | verificato |
| XBLNR | DocumentReferenceID | verificato |
Nota: ZNOVA_FI_DUNNING_NOTES fa UPDATE BKPF SET XBLNR (riga 30, ATC D «Updating DDIC database tables not allowed»): le viste sono di sola lettura, nessun successore di scrittura letto; serve un'API di modifica (non letta: gap).

### BSEG, BSID/BSAD/BSIK/BSAK/BSIS → I_OPERATIONALACCTGDOCITEM (C1=RELEASED) o I_JOURNALENTRYITEM (C1=RELEASED)
| Campo (tabella) | Elemento I_OPERATIONALACCTGDOCITEM | Stato |
|---|---|---|
| BUKRS, BELNR, GJAHR | CompanyCode, AccountingDocument, FiscalYear | verificato |
| BUZEI | AccountingDocumentItem | verificato |
| KOART | FinancialAccountType | verificato |
| HKONT | GLAccount | verificato |
| SHKZG | DebitCreditCode | verificato |
| DMBTR | AbsoluteAmountInCoCodeCrcy (importo assoluto; con segno: AmountInCompanyCodeCurrency, presente) | verificato |
| KUNNR / LIFNR | Customer / Supplier | verificato |
| AUGDT (BSAK) | ClearingDate | verificato |
| ZFBDT, ZBD1T (BSIK) | DueCalculationBaseDate, CashDiscount1Days | verificato |
| «partita aperta» (BSID/BSIK/BSIS) vs «compensata» (BSAD/BSAK) | ClearingAccountingDocument iniziale = aperta; valorizzato = compensata | ipotesi (campo ClearingAccountingDocument presente, semantica da confermare) |
| BUDAT (BSIS) | PostingDate | verificato |
| MADAT (BSID: data sollecito) | — nessun elemento trovato | gap |
In I_JOURNALENTRYITEM mancano DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). BSID/BSAD/BSIK/BSAK/BSIS non hanno API_STATE né successore diretto (VIEW C3=NOT_RELEASED).

### SKB1 → I_GLACCOUNTINCOMPANYCODE; SKAT → I_GLACCOUNTTEXT
| Campo | Elemento | Stato |
|---|---|---|
| SKB1-BUKRS / SAKNR / XOPVW | CompanyCode / GLAccount / IsOpenItemManaged | verificato |
| SKAT-SPRAS / KTOPL / SAKNR | Language / ChartOfAccounts / GLAccount | verificato |
| SKAT-TXT50 | GLAccountLongName (cast txt50 as fis_txt50_skat, I_GLACCOUNTTEXT r.58); NON GLAccountName, che è il testo corto TXT20 (r.53) | verificato (ddls/I_GLACCOUNTTEXT.asddls r.53 e r.58) |

### KNKK → I_CREDITMANAGEMENTACCOUNT (C1=RELEASED; SAP Credit Management UKM)
| Campo KNKK | Elemento | Stato |
|---|---|---|
| KUNNR | BusinessPartner (via mappatura cliente→business partner, non letta) | verificato l'elemento, mappatura ipotesi |
| KKBER (area controllo crediti) | CreditSegment (mappatura area→segmento da configurazione, non letta) | ipotesi |
| KLIMK | CustomerCreditLimitAmount | verificato (credit_limit as) |
| SKFOR, SSOBL, SAUFT (esposizione: crediti, impegni speciali, valore ordini) | nessun elemento di esposizione nella vista | gap (esposizione in altre viste UKM, non lette) |
I_BUSINESSPARTNERCREDITPROFILE: C0/C1/C2=NOT_RELEASED (stato letto; l'output originale non è in release-states-raw.json: il sorgente DDLS in ddls/ riporta #SAP_INTERNAL_API). Sesta tornata del ricercatore: I_CREDITMANAGEMENTACCOUNT, I_CREDITMANAGEMENTBP, I_CREDITMANAGEMENTSEGMENT, I_CREDITMANAGEMENTSEGMENTTXT released A (FIN-FSCM-CR); I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non trovate.

## Evidenze mancanti (package ZNOVA_FI)

- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): verificate solo in parte dal ricercatore (sesta e settima tornata: app F2217, F0717A, F2141, F0703A, F0701A; le altre non trovate o da verificare, vedi le singole unità); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
