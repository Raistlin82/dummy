# Dossier — unità ZNOVA_USAGE_JOB

- **Unità**: ZNOVA_USAGE_JOB
- **Oggetti**: PROG ZNOVA_USAGE_JOB; PROG ZNOVA_USAGE_DRIVER; CLAS ZCL_NOVA_USAGE_DRIVER
- **Package**: ZNOVA_TOOLS
- **Livello oggi → raggiungibile**: Unknown (classe del driver), B (misura) → B (da confermare)
- **Strada**: correzione meccanica a livello B; dipende solo da D-NOVA-TOOLS (non più caso singolo)
- **Revisione A-02**: DA CONFERMARE, 12/12/2026: Lo strumento esegue per scopo codice classico con SUBMIT dinamico (47 passi del driver): in ABAP Cloud non è ammesso, quindi il livello A richiederebbe di cambiare lo scopo dello strumento; B (API classiche JOB_OPEN e JOB_CLOSE, misura ATC B) è il livello più alto per questo scopo. CL_APJ_RT_API (rilasciata, C1) richiede un job template e una classe di job: non schedula un SUBMIT di report. La sintassi di ZNOVA_USAGE_JOB è pulita; PRDDAYS è NUMC 3.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_TOOLS.md

> Rettifica dopo la revisione di A-02: (1) il tipo di PRDDAYS è letto: TBTCO-PRDDAYS → BTCPDAY → NUMC 3, quindi il passo 2 non è più un'ipotesi (P_DAYS passa da TYPE i a TYPE btcpday); (2) la sintassi di ZNOVA_USAGE_JOB è letta: nessun errore, il rilievo SLIN di priorità 1 alla riga 65 non è bloccante; (3) l'unità non è più un caso singolo: dipende solo da D-NOVA-TOOLS e da una correzione meccanica; (4) impegno per passo: 0,25-0,75 + 0,25-0,5 + 0,5-1,25 (totale invariato 1-2,5); (5) la riscrittura come application job non elimina il SUBMIT dei report classici: alternativa A scartata per questa unità.

## Analisi funzionale

- **Processo di business**: Strumento tecnico del pilota Nova WOLF, non un'applicazione di business. ZNOVA_USAGE_JOB pianifica ZNOVA_USAGE_DRIVER come job periodici (uno per scenario SD, MM, FI, CLEAN, nome NOVA_USAGE_<scenario>, ripetizione ogni P_DAYS giorni); il driver, tramite ZCL_NOVA_USAGE_DRIVER, esegue in modo dinamico 47 passi (SD 18, MM 11, FI 10, CLEAN 8; piano alle r.83-188 della classe) su oggetti ZNOVA* per far comparire uso in SCMON/SUSG.
- **Chi la usa**: Il team Nova (pilota). Nessun utente di business. Owner: non letto.
- **Quando**: Quando il team lancia ZNOVA_USAGE_JOB (a mano); i job girano poi in background, uno al giorno per scenario con i default.
- **Impatti**: Se il driver fallisce o non gira, il pilota non genera uso per i programmi di test; nessun impatto su dati di business (i passi chiamano report, funzioni e metodi ZNOVA*, alcuni con scritture: per esempio ZNOVA_SD_BILLING_RUN e ZNOVA_FI_DUNNING_NOTES sono nel piano: quali parametri producono scritture reali non è stato letto). Lo scenario CLEAN non può girare: richiama ZCL_NOVA_CC_* che sul sistema non esistono.

## Codice e where-used

**Struttura**
- PROG ZNOVA_USAGE_JOB (77 righe): schermata di selezione (P_SD, P_MM, P_FI, P_CLEAN, P_DAYS, P_VKORG, P_WERKS, P_BUKRS); per ogni scenario la FORM SCHEDULE fa JOB_OPEN (r.45), SUBMIT znova_usage_driver VIA JOB … AND RETURN (r.57-63), JOB_CLOSE con STRTIMMED e PRDDAYS = P_DAYS (r.65-72); esito con WRITE.
- PROG ZNOVA_USAGE_DRIVER (28 righe): PARAMETERS P_SCEN, P_ROUNDS, P_VKORG, P_WERKS, P_BUKRS, P_DRYRUN; istanzia ZCL_NOVA_USAGE_DRIVER, chiama RUN e stampa il risultato (WRITE).
- CLAS ZCL_NOVA_USAGE_DRIVER (285 righe): PLAN costruisce i 47 passi (r.83-188); RUN li cicla (r.191-213) per scenario e giri; RUN_PROGRAM: SUBMIT (is_step-object) WITH SELECTION-TABLE … EXPORTING LIST TO MEMORY AND RETURN (r.221-222) e LIST_FREE_MEMORY (r.223); RUN_FUNCTION: CALL FUNCTION is_step-object PARAMETER-TABLE (r.241); RUN_METHOD: CREATE OBJECT TYPE (is_step-object) (r.257/259) e CALL METHOD lo_object->(is_step-member) PARAMETER-TABLE (r.261); BIND e VALUE_OF con CREATE DATA TYPE (is_param-type) (r.278).

**Tabelle lette/scritte**: nessuna tabella SAP o Z. **Chiamate**: JOB_OPEN, JOB_CLOSE, LIST_FREE_MEMORY, CL_ABAP_CLASSDESCR=>GET_CLASS_NAME (r.264), CL_ABAP_OBJECTDESCR=>EXPORTING (r.270), più le chiamate dinamiche sopra (47 oggetti ZNOVA*, invisibili al where-used statico). **Dynpro/Native SQL/batch input**: nessuno; interfaccia: schermate di selezione e liste WRITE.

**Where-used** (statico, 12/12/2026): ZNOVA_USAGE_JOB → ZNOVA_USAGE_DRIVER (SUBMIT statico) → ZCL_NOVA_USAGE_DRIVER; nessun chiamante fuori dai package ZNOVA*.

**Syntax check** (research/syntax-ZCL_NOVA_USAGE_DRIVER.txt): hasErrors=true, riga 221 colonna 24, «"OBJECT" must be a character-like field (data type C, N, D, or T)». La riga 221 è SUBMIT (is_step-object), e IS_STEP-OBJECT è TYPE string (r.13): ipotesi dell'analista, da verificare, che sia la causa (il programma dinamico di SUBMIT vuole un campo C/N/D/T). SAPRead SYNTAX non eseguito su ZNOVA_USAGE_JOB (B).

**Cloni**: nessun indizio di copia da un oggetto SAP (clones.md).

- **Righe lette**: 390
- **Chiamanti**: ZNOVA_USAGE_JOB → ZNOVA_USAGE_DRIVER → ZCL_NOVA_USAGE_DRIVER (catena interna); Lanciato a mano o da job: non visibile

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| FUNC JOB_OPEN | apre il job di background (ZNOVA_USAGE_JOB r.45) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; dataset: C notToBeReleased | CL_APJ_RT_API | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset SAP/abap-atc-cr-cv-s4hc on_premise — conflitto: ATC = B (Usage of classic API, successor available, prio 3) / repository = C (successore A); nessun livello scelto |
| FUNC JOB_CLOSE | chiude e pianifica il job (r.65) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; dataset: C notToBeReleased | CL_APJ_RT_API | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset SAP/abap-atc-cr-cv-s4hc on_premise — conflitto come JOB_OPEN; in più SLIN prio 1 r.65: P_DAYS incompatibile con PRDDAYS |
| FUNC LIST_FREE_MEMORY | libera la lista in memoria dopo SUBMIT (classe r.223) | C0=NOT_RELEASED; C1=NOT_RELEASED; dataset: non trovato | — | Stato di rilascio letto sul sistema S4H, 12/12/2026 — nessun conflitto rilevato; successore non letto |
| CLAS CL_ABAP_CLASSDESCR | GET_CLASS_NAME (classe r.264) | C1=RELEASED; C4=NOT_RELEASED; dataset A released | — | Stato di rilascio letto sul sistema S4H, 12/12/2026 — nessun conflitto |
| CLAS CL_ABAP_OBJECTDESCR | costante EXPORTING (classe r.270) | C1=RELEASED; C4=NOT_RELEASED; dataset A released | — | Stato di rilascio letto sul sistema S4H, 12/12/2026 — nessun conflitto |
| STRU RSPARAMS | tabella di selezione per SUBMIT (classe r.216) | non letto sul sistema; dataset: non trovata | — | Dataset SAP/abap-atc-cr-cv-s4hc, quinta tornata del ricercatore (non è prova di assenza) — gap |
| Statement SUBMIT / CALL FUNCTION / CREATE OBJECT dinamici | 47 passi su oggetti ZNOVA* con nome in variabile | non analizzati dall'ATC (syntax error) | — | Sorgente letto — non ABAP Cloud (ipotesi: SUBMIT e CALL FUNCTION su oggetti classici non sono ammessi in ABAP Cloud; da confermare) |

## Cosa dice SAP

- **CR** — Cloudification Repository / API Release State (sistema S4H) e dataset SAP/abap-atc-cr-cv-s4hc, JOB_OPEN e JOB_CLOSE · stato: C1 NOT_TO_BE_RELEASED -> CL_APJ_RT_API (sistema); C notToBeReleased -> CL_APJ_RT_API (dataset) · successore: CL_APJ_RT_API (A released nel dataset) · letto il 2026-12-12. Dice: Sul sistema l'ATC dà «Usage of classic API (successor available)» prio 3 (B); il dataset on_premise (release non dichiarata) li dà C con successore A: due fonti, due livelli. Perché conta: Conflitto da dichiarare: nessun livello scelto in silenzio.
- **CR** — Cloudification Repository, CL_ABAP_CLASSDESCR e CL_ABAP_OBJECTDESCR · stato: C1 RELEASED · letto il 2026-12-12. Dice: Classi RTTI rilasciate (dataset: A). Perché conta: Il loro uso nel driver non altera il livello.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach: marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ (nota 3578329 citata, testo non letto) · letto il 2026-12-12. Dice: Livello A = rilasciato / ABAP Cloud; livello B = API classiche (per esempio IDoc o ALV Grid); livello C = oggetti interni SAP; livello D = nessuna API. Perché conta: Definisce i quattro livelli e dice che il livello B è ammesso on-premise come ripiego.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (stessa pagina) · letto il 2026-12-12. Dice: «reports are no longer part of ABAP Cloud»; successori: app Fiori (RAP) e application job. Perché conta: Un report con WRITE o dynpro non è ABAP Cloud: il livello A chiede un'interfaccia nuova.
- **GUIDE** — SAP Note 3449860 (supporto delle API classiche) e variante ABAP_CLEAN_CORE_DEVELOPMENT, blog SAP 14186130 · letto il 2026-12-12. Dice: Per 2025 FPS01+ le API classiche sono supportate dalla variante ATC Clean Core (testo della nota non letto). Perché conta: Sostiene il ripiego al livello B on-premise (A preferito, B ammesso).

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Usage of classic API (successor available) | 3 | 2 | no | JOB_OPEN (r.45) e JOB_CLOSE (r.65): B come API classica; successore CL_APJ_RT_API (A per il dataset). Conflitto ATC/repository non risolto: si mantengono come B finché non si decide (D-NOVA-TOOLS). |
| Critical Statements | Call Executable Program ZNOVA_USAGE_DRIVER | 3 | 1 | no | SUBMIT statico del driver (r.57): ammesso al livello B; per A servirebbe un application job con passi statici (non esaminato). |
| API Release: Usage of APIs Assigned to API Catalogs | The active version of the object has syntax errors | 1 | 1 | no | Prio 1 (D per la regola) dovuta al syntax error r.221 di ZCL_NOVA_USAGE_DRIVER: evidenza incompleta, livello Unknown (non D). Correggere la sintassi e rileggere. |
| Check usage of deprecated and decommissioned objects and view elements | The active version of the object has syntax errors | 1 | 1 | no | Il check dei due elenchi di oggetti obsoleti non analizza ZCL_NOVA_USAGE_DRIVER finché c'è l'errore di sintassi alla r.221: rilanciare l'ATC dopo la correzione. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_USAGE_JOB | 45 | Usage of APIs | Usage of classic API (successor available) | 3 | no | CALL FUNCTION 'JOB_OPEN': tenere (B) o CL_APJ_RT_API (A, non esaminato). |
| PROG ZNOVA_USAGE_JOB | 57 | Critical Statements | Call Executable Program ZNOVA_USAGE_DRIVER | 3 | no | SUBMIT znova_usage_driver VIA JOB: tenere (B). |
| PROG ZNOVA_USAGE_JOB | 65 | Usage of APIs | Usage of classic API (successor available) | 3 | no | CALL FUNCTION 'JOB_CLOSE': tenere (B) o CL_APJ_RT_API (A, non esaminato). |
| CLAS ZCL_NOVA_USAGE_DRIVER | 0 | API Release: Usage of APIs Assigned to API Catalogs | The active version of the object has syntax errors | 1 | no | Correggere r.221 (SUBMIT dinamico con campo C) e rilanciare l'ATC. |
| CLAS ZCL_NOVA_USAGE_DRIVER | 0 | Check usage of deprecated and decommissioned objects and view elements | The active version of the object has syntax errors | 1 | no | Dopo la correzione della r.221 rilanciare l'ATC per leggere i vincoli reali sugli oggetti deprecati. |

Totale 5 finding Clean Core (3 su ZNOVA_USAGE_JOB, 2 su ZCL_NOVA_USAGE_DRIVER), 10 di altri check non conteggiati (tra cui SLIN prio 1 r.65 «P_DAYS incompatibile con PRDDAYS» su ZNOVA_USAGE_JOB, non provato se bloccante, e altri 4 prio 1 della classe per il syntax error). ZNOVA_USAGE_DRIVER: 0 finding Clean Core (A come misura ATC; è un report classico con PARAMETERS e WRITE, language version non letta). Il D della classe deriva dal syntax error, non da una prova di no-API: per scelta del Lead è Unknown (assumptions.json). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) la classe ha un syntax error (r.221) e l'ATC non può analizzarla: i due finding prio 1 sono dovuti all'errore, non a una prova di assenza di API, quindi evidenza incompleta e livello Unknown, non D (regola del programma e assumptions.json); (2) il peggior livello noto dell'unità è B (JOB_OPEN, JOB_CLOSE e SUBMIT statico: prio 3 = B); (3) JOB_OPEN/JOB_CLOSE hanno API_STATE C1 NOT_TO_BE_RELEASED con successore CL_APJ_RT_API e il dataset li dà C con successore A: conflitto con l'ATC (B), dichiarato e non risolto; (4) il driver esegue dinamicamente SUBMIT, CALL FUNCTION e CREATE OBJECT su 47 oggetti classici ZNOVA*: sono il suo scopo, e non sono ABAP Cloud (ipotesi, non letta alla fonte). Ne segue: la matrice non ha una riga con evidenze complete → ricerca; dopo la correzione della sintassi si rilegge con l'ATC. Il livello raggiungibile provvisorio è B (ripiego ammesso on-premise), da confermare; A non è escluso (CL_APJ_RT_API esiste) ma la riscrittura con passi statici non è stata esaminata ed è in contrasto con lo scopo dello strumento. Non è un candidato al ritiro dal codice letto: nessun segnale di non uso (l'assenza di chiamanti statici è normale per report lanciati a mano o da job, e il driver chiama 47 passi dinamicamente); se lo strumento si ritira a fine pilota è la decisione D-NOVA-TOOLS, non un'evidenza di questa analisi.
- Stima (CR_ESTIMATE): il piano dà da 1,0 a 2,5 giorni persona con confidenza media; non cambia il livello né la strada.

**Giudizio di A-02 (12/12/2026): DA CONFERMARE, livello B, correzione meccanica.** Lo strumento esegue per scopo codice classico con SUBMIT dinamico (47 passi): in ABAP Cloud non è ammesso, quindi A richiederebbe di cambiare lo scopo; B (misura ATC) è il massimo per questo scopo. CL_APJ_RT_API (C1 rilasciata) richiede un job template e una classe di job (review/CLAS-CL_APJ_RT_API-lines440-500.txt) e non schedula un SUBMIT. Letto: sintassi di ZNOVA_USAGE_JOB pulita (review/SYNTAX-ZNOVA_USAGE_JOB.txt), PRDDAYS = NUMC 3 (review/DTEL-BTCPDAY.txt). Punto da verificare: livello vero di ZCL_NOVA_USAGE_DRIVER dopo la riga 221 e conflitto ATC B / repository C su JOB_OPEN e JOB_CLOSE (rilettura ATC, 0,5-1,25). Non più caso singolo: dipende da D-NOVA-TOOLS e da una correzione meccanica.

## Opzioni

### Livello B: correggere la sintassi e tenere le API classiche  (ON_STACK, livello B)

Correggere r.221 e la dichiarazione di P_DAYS, tenere JOB_OPEN/JOB_CLOSE e i richiami dinamici; rileggere con l'ATC.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Cosa dice SAP: classic API = B (guida DSAG, nota 3578329 non letta); l'ATC dà B (prio 3) su JOB_OPEN/JOB_CLOSE/SUBMIT; livello della classe da rileggere dopo la correzione. |
| Impegno | 4 | Fatto: un solo statement in errore (r.221) e un parametro (r.65); ipotesi: impegno basso. |
| Rischio | 4 | Ipotesi: modifica limitata a uno strumento di pilota; il conflitto ATC/repository su JOB_OPEN/JOB_CLOSE non cambia il comportamento a runtime. |
| Impatto sul business | 5 | Fatto: nessun processo di business dipende dallo strumento. |
| Dipendenze e prerequisiti | 3 | Fatto: dipende dalla decisione D-NOVA-TOOLS (resta o si ritira a fine pilota); lo scenario CLEAN richiede oggetti ZNOVA_CC_* che non esistono. |
| Sostenibilità negli upgrade | 2 | Cosa dice SAP: JOB_OPEN/JOB_CLOSE sono C1 NOT_TO_BE_RELEASED con successore (API_STATE); ipotesi: restano a rischio negli upgrade. |
| Costo | 4 | Ipotesi: costo basso. |

Pro:
- intervento piccolo
- lo strumento continua a fare il suo lavoro

Contro:
- resta su API classiche con successore
- il livello della classe resta da misurare

### Livello A: application job (CL_APJ_RT_API) con passi statici  (ON_STACK, livello A)

Sostituire JOB_OPEN/JOB_CLOSE con CL_APJ_RT_API e i 47 richiami dinamici con chiamate statiche rilasciate. Non esaminato; in contrasto con lo scopo (eseguire oggetti classici ZNOVA*).

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: CL_APJ_RT_API è A released nel dataset; ipotesi: i passi dinamici verso oggetti classici impediscono il livello A pieno. |
| Impegno | 1 | Ipotesi: riscrittura di 285 righe di classe + due report; i 47 passi dipendono da oggetti non ABAP Cloud. |
| Rischio | 3 | Ipotesi: lo strumento è usato solo per il pilota; rischio di perdere parità funzionale. |
| Impatto sul business | 4 | Fatto: nessun impatto di business; ipotesi: il pilota si ferma durante la riscrittura. |
| Dipendenze e prerequisiti | 2 | Fatto: richiede la decisione D-NOVA-TOOLS e (ipotesi) un package ABAP Cloud (D-ABAP-CLOUD-TARGET non elenca questa unità). |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: CL_APJ_RT_API è il successore rilasciato (dataset: A). |
| Costo | 1 | Ipotesi: costo alto per uno strumento temporaneo. |

Pro:
- livello A possibile per la parte di pianificazione

Contro:
- i 47 passi chiamano report e funzioni classici
- la UI classica (selezione, WRITE) non è ABAP Cloud

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_USAGE_JOB: Non applicabile: lo strumento genera uso in SCMON/SUSG del sistema S4H e chiama oggetti ZNOVA* locali; un job su SAP BTP non potrebbe eseguirli.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZNOVA_USAGE_JOB su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZNOVA_USAGE_JOB senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZNOVA_USAGE_JOB. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZNOVA_USAGE_JOB. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZNOVA_USAGE_JOB. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZNOVA_USAGE_JOB. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZNOVA_USAGE_JOB. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZNOVA_USAGE_JOB: Nessuna funzione standard identificata (nessuna app o transazione SAP che esegua in sequenza 47 passi custom a scopo di generare uso).

_Nessuna funzione standard identificata: non punteggiata._

### Ritiro a fine pilota  (RETIRE)

Opzione RETIRE_AT_END di D-NOVA-TOOLS: non punteggiata; da verificare nel programma di decommissioning se il team Nova decide così.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

## Alternative scartate

- **Back to standard**: ZNOVA_USAGE_JOB: Nessuna funzione SAP verificata esegue 47 passi su oggetti ZNOVA* per generare uso in SCMON/SUSG: «non verificato».
- **Key User on-stack**: ZNOVA_USAGE_JOB: Non è un'estensione di campo, UI o form di un'app standard, ma logica di pianificazione e chiamata dinamica.
- **Side-by-side BTP (ABAP environment, CAP, Kyma) / ibrido**: ZNOVA_USAGE_JOB: ZNOVA_USAGE_DRIVER esegue oggetti locali del sistema S4H e produce uso nel monitor locale; nessuna divisione di responsabilità fra parte transazionale e parte side-by-side.
- **Wrapper**: ZNOVA_USAGE_JOB: Possibile solo isolando JOB_OPEN/JOB_CLOSE in una classe A consumer + wrapper B; per questo touchpoint non verificato e superfluo se si resta a B.
- **abap2UI5 per la schermata di selezione**: ZNOVA_USAGE_JOB è lanciato da una persona del team ma il lavoro vero è in background (job); una nuova UI non cambia il livello (lo misura l'ATC sul codice), e il framework è «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- **Ritiro**: ZNOVA_USAGE_JOB: Nessun segnale di non uso letto: l'assenza di chiamanti statici è normale per report lanciati a mano o da job; dati d'uso non disponibili. Non punteggiato.

- **Riscrittura come application job (livello A)**: la riscrittura con CL_APJ_RT_API e IF_APJ_RT_RUN (SAP Help, BTP) non elimina il SUBMIT dei report classici richiamati dai passi, che è lo scopo dello strumento: il livello A cambierebbe lo scopo; resta il livello B.

## Decisione comune

D-NOVA-TOOLS (strumenti del pilota Nova e controllo ATC): resta o si ritira? Raccomandazione della decisione: fuori dalle wave di refactoring finché dura il pilota; la correzione del syntax error r.221 è una modifica a parte. Caso singolo per motivo tecnico: il programma non sa portarla avanti finché la classe ha il syntax error (evidenza incompleta, nessuna riga della matrice con evidenze complete); la scelta se resti o si ritiri è separata e da sola darebbe «in wave dopo la decisione».

Dopo la revisione di A-02: non più caso singolo. L'unità dipende solo da D-NOVA-TOOLS e da una correzione meccanica; la strada è la correzione a livello B, in wave dopo D-NOVA-TOOLS.

Collegamento alle decisioni comuni: questa unità attende «Strumenti di misura Nova e controllo di qualità»; va in una wave dopo di esse.

## Dubbi

- Syntax error r.221 di ZCL_NOVA_USAGE_DRIVER: l'ATC non è conclusivo sull'oggetto; la causa (IS_STEP-OBJECT TYPE string) è un'ipotesi. — Correggere e rilanciare l'ATC (modifica a parte).
- Conflitto B (ATC) / C (repository) su JOB_OPEN e JOB_CLOSE: non risolto. — Leggere il Cloudification Repository della release esatta e lo stato della nota 3627152 sul sistema.
- SAPRead SYNTAX non eseguito su ZNOVA_USAGE_JOB; SLIN prio 1 r.65 (P_DAYS vs PRDDAYS): non provato se bloccante; tipo di PRDDAYS non letto. — Controllo di sintassi dell'oggetto e lettura di TBTCJOB-PRDDAYS.
- ZNOVA_USAGE_DRIVER è A come misura ATC ma è un report classico (PARAMETERS e WRITE): language version non letta. — Leggere la language version in ADT.
- Metodi di CL_APJ_RT_API e modalità per job periodici: non letti; nessun job template o catalogo letto. — Lettura della classe e di api.sap.com.
- Quali parametri dei 47 passi producono scritture reali (per esempio ZNOVA_SD_BILLING_RUN senza dry run): non letto. — Lettura dei sorgenti dei programmi chiamati; fuori dal perimetro di questa unità.
- Uso reale (SCMON/SUSG non attivi), owner, e se il package ZNOVA_TOOLS sia escluso dal potenziale (cleancore.excludedPackages): non letti. — Chiedere al Lead/architetto A-02.
- Stato della nota 3627152 e testo delle note 3627152, 3578329, 3449860: non letti. — me.sap.com / SNOTE.

- Punto da verificare dopo la revisione (conferma nel programma Clean Core, CRW_APPROVE): livello vero di ZCL_NOVA_USAGE_DRIVER dopo la correzione della riga 221 e conflitto ATC B / repository C su JOB_OPEN e JOB_CLOSE. — Rilettura ATC del passo 3 (0,5-1,25 giornate).
- Chiusi dalla revisione: tipo di PRDDAYS (NUMC 3) e sintassi di ZNOVA_USAGE_JOB (nessun errore).

## Stima dell'impegno

- Impegno: da 1,0 a 2,5 giorni persona; confidenza media.
- Perché: tre passi: due correzioni di poche righe (r.221 della classe, r.14 del report) e la rilettura ATC di una classe di 285 righe mai analizzata; l'alto copre rilievi nuovi sui richiami dinamici
- Livello obiettivo del piano: B.

Sintesi del piano:
Due correzioni piccole (riga 221 della classe, tipo di P_DAYS del report) e la rilettura dell'ATC; JOB_OPEN, JOB_CLOSE e i richiami dinamici restano, al livello B.

- Passo 1: Correggere l'errore di sintassi della SUBMIT dinamica nella classe del driver (0,25-0,75 giorni persona).
- Passo 2: Allineare il parametro dei giorni di ripetizione al tipo di JOB_CLOSE (0,25-0,5 giorni persona).
- Passo 3 (organizzativo): Rilanciare l'ATC sui tre oggetti e misurare il vero livello della classe (0,5-1,25 giorni persona).

Dipende da: D-NOVA-TOOLS.

Punti aperti:
- Tipo giusto per il nome del programma della SUBMIT (progname): da confermare con il controllo di sintassi.
- Livello vero di ZCL_NOVA_USAGE_DRIVER dopo la correzione e conflitto B/C su JOB_OPEN e JOB_CLOSE: lo dice la rilettura ATC del passo 3.
- Passaggio ad A: escluso per questa unità (CL_APJ_RT_API non schedula un SUBMIT).
