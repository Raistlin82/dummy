# Stima Clean Core — package ZNOVA_TOOLS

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

- Unità logiche definite (main nel package ZNOVA_TOOLS): **2** (oggetti membri: 4, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 0, B 0, C 1, D 0, Unknown 1.
- Per strada: ANY_TO_RESEARCH 2.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZNOVA_USAGE_JOB | 3 | Unknown → B (to_confirm) | ANY_TO_RESEARCH | — (nessuno stato) | D-NOVA-TOOLS |
| ZNOVA_PILOT_PREFLIGHT | 1 | C → A (to_confirm) | ANY_TO_RESEARCH | — (nessuno stato) | D-NOVA-TOOLS |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| PROG | ZNOVA_USAGE_JOB | ZNOVA_USAGE_JOB | B | B | 3 finding Clean Core · conflitto B/C (vedi unità) |
| PROG | ZNOVA_USAGE_DRIVER | ZNOVA_USAGE_JOB | A | B |  |
| CLAS | ZCL_NOVA_USAGE_DRIVER | ZNOVA_USAGE_JOB | Unknown | B | ATC D da syntax error r.221 (evidenza incompleta, provisional D): Unknown, non D · conflitto B/C (vedi unità) |
| PROG | ZNOVA_PILOT_PREFLIGHT | ZNOVA_PILOT_PREFLIGHT | C | A | 4 finding Clean Core |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| DD02L | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| TADIR | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZNOVA_USAGE_JOB

**Oggetti**: PROG ZNOVA_USAGE_JOB; PROG ZNOVA_USAGE_DRIVER; CLAS ZCL_NOVA_USAGE_DRIVER

**Livello di partenza → raggiungibile**: Unknown (provisionalWorstKnownLevel B) → B (to_confirm) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Strumento del pilota Nova WOLF: ZNOVA_USAGE_JOB pianifica ZNOVA_USAGE_DRIVER come job periodici (JOB_OPEN/SUBMIT/JOB_CLOSE, uno per scenario SD/MM/FI/CLEAN) e il driver, tramite ZCL_NOVA_USAGE_DRIVER, esegue dinamicamente (SUBMIT, CALL FUNCTION, CREATE OBJECT con nome variabile) 47 passi (SD 18, MM 11, FI 10, CLEAN 8; piano in zcl_nova_usage_driver.clas.abap r.83–188) su oggetti ZNOVA* per generare uso in SCMON/SUSG. Non è un'applicazione di business.

> **conflitto: ATC = B («Usage of classic API (successor available)», prio 3) su JOB_OPEN (r.45) e JOB_CLOSE (r.65) / API_STATE sistema C1=NOT_TO_BE_RELEASED → CL_APJ_RT_API; il dataset (on_premise) dà C → CL_APJ_RT_API (A). Nessun livello scelto.**

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC JOB_OPEN | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->CL_APJ_RT_API | C → CL_APJ_RT_API (A) | conflitto: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API |
| FUNC JOB_CLOSE | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->CL_APJ_RT_API | C → CL_APJ_RT_API (A) | conflitto: ATC=B (classic API, successor available) / API_STATE sistema C1=NOT_TO_BE_RELEASED -> CL_APJ_RT_API |
| FUNC LIST_FREE_MEMORY | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| CLAS CL_ABAP_CLASSDESCR | C1=RELEASED; C4=NOT_RELEASED | A released | coerente / nessun conflitto rilevato |
| CLAS CL_ABAP_OBJECTDESCR | C1=RELEASED; C4=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_TOOLS.json; 5 finding Clean Core, 10 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 45 | `CALL FUNCTION 'JOB_OPEN'` |
| Critical Statements | Call Executable Program ZNOVA_USAGE_DRIVER | 3 | B | no | 57 | `SUBMIT znova_usage_driver` |
| Usage of APIs | Usage of classic API (successor available) | 3 | B | no | 65 | `CALL FUNCTION 'JOB_CLOSE'` |
| API Release: Usage of APIs Assigned to API Catalogs | The active version of the object has syntax errors | 1 | D | no | 0 |  |
| Check usage of deprecated and decommissioned objects and view elements | The active version of the object has syntax errors | 1 | D | no | 0 |  |

**Strada della DECISION_MATRIX e giustificazione**: La classe ha un syntax error (r.221, «"OBJECT" must be a character-like field»): i check API non analizzano l'oggetto, il D dell'ATC (due finding prio 1) è dovuto alla syntax error, non a una prova di no-API: evidenza Clean Core incompleta, livello Unknown (non D); provisionalWorstKnownLevel B (JOB_OPEN/JOB_CLOSE e SUBMIT). I richiami dinamici del driver (SUBMIT (var), CALL FUNCTION var, CREATE OBJECT con nome variabile) non sono ABAP Cloud: per questo il raggiungibile provvisorio è B, non A. JOB_OPEN/JOB_CLOSE hanno però un successore rilasciato (CL_APJ_RT_API, A, dataset) e la riscrittura con application job e passi statici **non è stata esaminata**: il B è un ripiego provvisorio, non una conclusione (to_confirm). Nessuna riga della matrice con evidenze complete → ANY_TO_RESEARCH; dopo la correzione della sintassi (non fatta: sola lettura) si rilegge con l'ATC. Il driver richiama oggetti che sul sistema non esistono (ZCL_NOVA_CC*: nessun oggetto): lo scenario CLEAN non può girare.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Non applicabile: strumento tecnico del sistema, nessun requisito di business. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Possibile solo con un'API classica documentata e isolata (A consumer + B wrapper) o con un'eccezione tempificata (A consumer + C wrapper, WRAPPER_INTERNAL): per questo touchpoint non verificata. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); destinazione provvisoria di questa unità (B, to_confirm): A non è raggiungibile finché restano SUBMIT e CALL FUNCTION dinamici.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Gap (nessun dato inventato)**:
- Syntax error r.221 di ZCL_NOVA_USAGE_DRIVER: ATC non conclusivo sull'oggetto.
- SAPRead SYNTAX non eseguito su ZNOVA_USAGE_JOB (B); finding SLIN prio 1 r.65 (P_DAYS incompatibile con PRDDAYS di JOB_CLOSE): non provato se sia bloccante.
- PROG ZNOVA_USAGE_DRIVER è A per l'ATC ma è un report classico (PARAMETERS/lista): language version non letta, A solo come misura ATC.
- Classificazione di ZCL_NOVA_USAGE_DRIVER: Unknown per scelta del Lead (evidenza incompleta per la syntax error r.221; con la regola stretta «peggior finding» sarebbe D e l'unità D): vedi assumptions.json.
- Conflitto ATC (B) vs repository (C) su JOB_OPEN/JOB_CLOSE: non risolto.

**Decisioni comuni** (docs/program/decisions.json): D-NOVA-TOOLS — strumenti del pilota Nova e controllo ATC. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: motivo tecnico: il programma non sa portarla avanti finché la classe ha il syntax error r.221 (evidenza incompleta, nessuna riga della matrice con evidenze complete). Separatamente, la scelta se lo strumento del pilota resta o si ritira a fine pilota è la decisione comune D-NOVA-TOOLS: da sola darebbe «in wave dopo la decisione», non un caso singolo.

### ZNOVA_PILOT_PREFLIGHT

**Oggetti**: PROG ZNOVA_PILOT_PREFLIGHT

**Livello di partenza → raggiungibile**: C → A (to_confirm) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Strumento del pilota (preflight): verifica che gli oggetti SAP referenziati dal codice Acme esistano sulla release (DD02L, TFDIR, TADIR) e mostra l'oggetto sostitutivo (VIEWREF). Non è un'applicazione di business. PRCD_ELEMENTS, MATDOC e ACDOCA compaiono solo come stringhe.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL DD02L | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL TFDIR | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL TADIR | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTABAPOBJDIRECTORYENTRY; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_TOOLS.json; 4 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 48 | `FROM dd02l` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 59 | `SELECT COUNT(*) FROM tfdir` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 68 | `SELECT COUNT(*) FROM tadir` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 86 | `FROM tadir` |

**Strada della DECISION_MATRIX e giustificazione**: DD02L e TFDIR NOT_RELEASED senza successore; TADIR→I_CUSTABAPOBJDIRECTORYENTRY (API_STATE) per la sola lettura delle voci TADIR. Per DD02L/TFDIR nessun successore verificato (non trovati nel dataset: non è prova di assenza). Senza una strada rilasciata verificata la matrice dà ANY_TO_RESEARCH; destinazione provvisoria A (API di introspezione rilasciate: non verificate).

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Key User on-stack (KEY_USER_LEVEL_A) | Non applicabile: non è un'estensione di campo, UI o form di un'app standard ma logica dati/report/interfaccia; nessun punto di estensione Key User letto. |
| Side-by-side su BTP (SIDE_BY_SIDE_BTP_ABAP / CF / KYMA) | Non applicabile: strumento tecnico del sistema, nessun requisito di business. |
| Ibrido (HYBRID) | Scartato: non c'è una divisione di responsabilità fra parte transazionale on-stack e parte side-by-side. |
| Wrapper (WRAPPER_CLASSIC / WRAPPER_INTERNAL) | Possibile solo con un'API classica documentata e isolata (A consumer + B wrapper) o con un'eccezione tempificata (A consumer + C wrapper, WRAPPER_INTERNAL): per questo touchpoint non verificata. |
| Livello B (B_KEEP_PRIVATE) | Ripiego ammesso on-premise (A preferito, B permesso; guida DSAG citata dal ricercatore: classic API = B; testo della nota 3578329 non letto); non primario perché A è raggiungibile.  |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto (l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver del pilota esegue 47 passi in modo dinamico: il where-used non lo vede); dati d'uso non disponibili. Nessun punteggio. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per DD02L, TADIR.

**Gap (nessun dato inventato)**:
- Successore rilasciato per DD02L e TFDIR (introspezione DDIC/funzioni): non verificato.
- Se il preflight serve ancora dopo il pilota: non verificato.

**Decisioni comuni** (docs/program/decisions.json): D-NOVA-TOOLS — strumenti del pilota Nova e controllo ATC. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: motivo tecnico: mancano successori rilasciati verificati per DD02L e TFDIR (DD02L e TFDIR non nel dataset: non è prova di assenza); è uno strumento del pilota, non un'app di business. L'attesa della decisione D-NOVA-TOOLS (resta o si ritira) è separata e da sola darebbe «in wave dopo la decisione».

## Mappa campo per campo (tabella → successore rilasciato)

Fonte: sorgenti DDLS lette con SAPRead sul sistema S4H (copie in docs/program/research/ddls/), stato in release-states.md; «verificato» = elemento trovato nel sorgente della vista, «ipotesi» = per conoscenza del modello VDM, da confermare; «gap» = nessun elemento trovato. Testo copiato da docs/program/research/fieldmaps.md.

Nessuna vista candidata per questo package (nessuna tabella SAP usata).

## Evidenze mancanti (package ZNOVA_TOOLS)

- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): verificate solo in parte dal ricercatore (sesta e settima tornata: app F2217, F0717A, F2141, F0703A, F0701A; le altre non trovate o da verificare, vedi le singole unità); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
