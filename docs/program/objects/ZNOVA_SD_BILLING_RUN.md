# ZNOVA_SD_BILLING_RUN — Assegnazione del numero sulle fatture del giorno

- **Unità**: ZNOVA_SD_BILLING_RUN
- **Oggetti**: PROG ZNOVA_SD_BILLING_RUN; PROG ZNOVA_SD_BILLING_RUN_F01
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile**: D → A (provvisorio, da confermare)
- **Strada**: ricerca (stato nel registro: nessuno stato (strada a ricerca))
- **Impegno / rischio** (ipotesi qualitative dell'estimate): alto / alto
- **Revisione A-02**: da fare in CC_POTENTIAL_REVIEW
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Fatturazione clienti (SD-BIL): il report assegna il numero di assegnazione ZUONR (organizzazione commerciale + numero fattura) alle fatture del giorno che non l'hanno; con il flag p_upd lo scrive direttamente sulle fatture già contabilizzate. Intestazione: versione 2008 del consulting team, 2015 «fallback for invoices without reference».
- **Chi la usa**: Non letto (owner di business non letto; autore di setup KEY2_ADMIN). Presumibilmente contabilità clienti/fatturazione: ipotesi dal commento «invoices of the day».
- **Quando**: Dopo la fatturazione del giorno (parametro p_fkdat con default sy-datum), lanciato a mano o da job: il where-used non vede i lanci; frequenza non letta.
- **Impatti**: Modifica un campo di documenti di fatturazione già contabilizzati senza passare dal business object SAP: nessun controllo di autorizzazione né blocco letto nel sorgente. Se non funziona, le fatture restano senza il riferimento che chi legge ZUONR si aspetta; l'effetto sul documento contabile collegato non è verificato.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_BILLING_RUN (report principale, 21 righe: PARAMETERS p_fkdat, p_vkorg, p_upd; START-OF-SELECTION con PERFORM read_invoices, set_assignment, write_log; INCLUDE ZNOVA_SD_BILLING_RUN_F01) e PROG ZNOVA_SD_BILLING_RUN_F01 (include, 36 righe: le tre FORM).

**Tabelle**: legge VBRK con SELECT * (F01 r.6-9, WHERE fkdat = p_fkdat AND vkorg = p_vkorg AND fksto = space) in gt_vbrk; **scrive** VBRK con UPDATE vbrk SET zuonr = lv_zuonr WHERE vbeln = … (F01 r.22-23, solo con p_upd = 'X') e COMMIT WORK (r.29). Il valore è CONCATENATE vkorg vbeln in lv_zuonr (tipo ORDNR_V); salta le fatture che hanno già ZUONR.

**Chiamate e UI**: nessuna CALL FUNCTION, SUBMIT o CALL TRANSACTION; nessun AUTHORITY-CHECK né ENQUEUE nel sorgente; interfaccia: schermata di selezione e lista WRITE (FORM write_log, r.33-37).

**Controllo di sintassi** (SAPRead SYNTAX, syntax-ZNOVA_SD_BILLING_RUN.txt): nessun errore: il livello D viene dal finding ATC di priorità 1, non da un errore di sintassi.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i sette report confrontati con l'originale SAP in clones.md; nessun oggetto del perimetro risulta clonato (cloneOf vuoto).

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* (l'include F01 è incluso solo dal report padre) · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.95, passo SD di tipo PROG, parametri P_VKORG: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_BILLING_RUN 21 righe + include F01 36 righe, lette per intero dalla copia locale (.nova-work/abap/ZNOVA_SD/)

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL VBRK (sistema S4H, 12/12/2026) · release: S/4HANA 2025 on-premise (S4CORE 109) · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_BILLINGDOCUMENTBASIC (API_STATE), I_BILLINGDOCUMENT (letto)
  - Dice: VBRK non è rilasciata; il successore indicato è una vista CDS di sola lettura (dataset proxy: livello C, notToBeReleased).
  - Perché conta: Per la lettura di ZNOVA_SD_BILLING_RUN esiste un successore rilasciato; per la scrittura no.
- **CR** — Cloudification Repository / API_STATE, DDLS I_BILLINGDOCUMENT (S4H, 12/12/2026) · release: S4CORE 109 · stato: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: Il sorgente della vista contiene l'elemento AssignmentReference (campo ZUONR) oltre a BillingDocument, BillingDocumentDate, SalesOrganization, BillingDocumentIsCancelled.
  - Perché conta: Mappa campo per campo della lettura verificata sul sistema.
- **API_HUB** — BDEF I_BILLINGDOCUMENTTP (Cloudification Repository, area SD-BIL, sesta tornata, 12/12/2026) · release: S4CORE · stato: released A
  - Dice: Business object di fatturazione rilasciato; il tool di ricerca non espone la BDEF: campi e azioni modificabili NON letti.
  - Perché conta: È il candidato per la scrittura rilasciata di ZUONR; senza la lettura della BDEF in ADT la copertura è ipotesi.
- **HELP** — SAP Help 2025.002, API_BILLING_DOCUMENT_SRV (URL non riportato dal ricercatore) · release: 2025.002
  - Dice: Il servizio espone lettura, storno, PDF e pro forma; la modifica di ZUONR non è stata trovata.
  - Perché conta: Esclude una scrittura di ZUONR tramite il servizio OData documentato (fra quelli letti).
- **SIMPLIFICATION_ITEM** — S4TWL - SD Simplified Data Models (nota 2267306, secondo il ricercatore; testo non letto) · release: ID 2025 non verificato
  - Dice: Gli stati di documento passano in VBAK/VBAP, LIKP/LIPS e VBRK. Per VBRK nessun Simplification Item specifico è stato letto.
  - Perché conta: Per VBRK non risulta un Simplification Item che cambi il campo ZUONR; la lettura del PDF della lista 2025 non è stata fatta.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · successore: Fiori app (RAP), application job
  - Dice: I report non fanno più parte di ABAP Cloud; successori: app Fiori su RAP e application job. Livello B = tecnologie classiche (IDoc, ALV Grid), nota 3578329.
  - Perché conta: Dice quale interfaccia sostituisce un report classico con WRITE, ALV o dynpro per arrivare al livello A.
- **GUIDE** — abap2UI5 (https://github.com/abap2UI5/abap2UI5)
  - Dice: Build UI5 Apps Purely in ABAP, senza JavaScript, OData o RAP; licenza MIT; CI su Standard ABAP e ABAP Cloud; per S/4HANA 2025 candidato il ramo main; progetto community senza supporto SAP.
  - Perché conta: Alternativa di interfaccia per un report interno piccolo; compatibilità con SAP_BASIS 816 e ramo del frontend Z2UI5 già presente sul sistema non verificati; il livello lo misura l'ATC sul codice dell'app, il framework non lo alza.
- **GUIDE** — abapGit issue 7479 (https://github.com/abapGit/abapGit/issues/7479, 16/12/2025)
  - Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit.
  - Perché conta: Vincolo sull'installazione di abap2UI5 (abapGit non è disponibile su S4H: servizio ICF non attivo).
- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core)
  - Dice: Testo non letto (me.sap.com non accessibile); blog SAP del 26/08/2025: il check «Usage of APIs» usa la classificazione degli oggetti SAP; nessun finding = A, info = classic API B, warning = C, error = D.
  - Perché conta: Regola con cui l'ATC misura il livello di partenza; stato della nota sul sistema non letto.
- **NOTE** — Nota SAP 3578329 (classic API, livello B)
  - Dice: Testo non letto; la guida DSAG la cita per il livello B (tecnologie classiche).
  - Perché conta: Giustifica il livello B come ripiego on-premise.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output: docs/program/research/atc-ZNOVA_SD.json). Livello dalla regola prio 1 = D, prio 2 = C, prio 3 = B, nessun finding Clean Core = A.

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_SD_BILLING_RUN (include ZNOVA_SD_BILLING_RUN_F01) | 6 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | Sostituire SELECT * FROM vbrk con una SELECT di BillingDocument, BillingDocumentDate, SalesOrganization, BillingDocumentIsCancelled, AssignmentReference FROM I_BillingDocument con gli stessi filtri (data, organizzazione commerciale, non stornate). Il finding è riportato sul report padre. |
| PROG ZNOVA_SD_BILLING_RUN (include ZNOVA_SD_BILLING_RUN_F01) | 22 | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | no | Nessuna sostituzione verificata. Candidato: MODIFY ENTITIES OF I_BillingDocumentTP con l'elemento AssignmentReference, da confermare leggendo la BDEF; in alternativa l'assegnazione nel processo standard di fatturazione (non verificata). Fino ad allora è un caso singolo. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 2 «Search problematic SELECT * statements»: Select-Statement can be transformed, 2.5% of fields used (r.6, quick fix no): si usano pochi campi di VBRK, la SELECT con lista campi è quella che si progetta.
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.35, tre messaggi, quick fix sì): l'ordine della lista non è garantito; con la nuova UI si ordina esplicitamente.
- prio 3 «Prerequisites for the extended program check (SLIN)» (r.1): configurazione dei fusi orari del sistema (tabella TTZCU, nota 481835): non riguarda il codice.

## Ragionamento

**Fatti.** Il report scrive VBRK con un UPDATE diretto (F01 r.22): l'ATC Z_CLEAN_CORE lo segnala come «Updating DDIC database tables … is not allowed» di priorità 1, quindi livello D; la lettura SELECT * (r.6) è C. Il controllo di sintassi non dà errori, perciò il D è reale e non effetto di un errore di sintassi (a differenza di ZCL_NOVA_USAGE_DRIVER).

**Fonti.** VBRK non è rilasciata (API_STATE C0/C3 NOT_RELEASED); il successore di lettura I_BILLINGDOCUMENT è rilasciato (C0/C1) e contiene AssignmentReference. Per la scrittura il ricercatore ha trovato solo il BO I_BillingDocumentTP (released A) senza la lista dei campi modificabili, e API_BILLING_DOCUMENT_SRV (lettura, storno, PDF, pro forma) non modifica ZUONR. L'assunzione precedente «successore rilasciato verificato» era falsa per questa unità (rettifica in assumptions.json).

**Livello raggiungibile.** A, provvisorio: A solo se la BDEF di I_BillingDocumentTP ammette la modifica di AssignmentReference. Il livello B non è disponibile: l'UPDATE diretto non è ammesso a nessun livello e non è stata letta alcuna API classica di scrittura. Non si scrive C o D per un dubbio.

**Strada.** Nessuna riga della matrice decisionale ha le evidenze complete: ricerca, caso singolo. Dopo la lettura della BDEF in ADT (campi e azioni) e la scelta sulle scritture dirette (D-WRITE-API) la strada diventa adeguamento on-stack a livello A con EML; se ZUONR non è modificabile, restano il processo standard o il ritiro (da verificare con chi la usa). La UI classica (WRITE, schermata di selezione) richiede in ogni caso una UI nuova (D-CLASSIC-REPORT-UI).

**Stima.** La stima non cambia la strada (ricerca, livello A provvisorio): dà un piano per la lettura e per l'interfaccia, mentre la scrittura resta condizionata alla BDEF di I_BillingDocumentTP; l'intervallo largo e la confidenza bassa vengono da lì.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: lettura da I_BillingDocument, scrittura con EML e nuova interfaccia (livello A)

La lettura passa a I_BILLINGDOCUMENT (rilasciata); la scrittura di ZUONR passa a MODIFY ENTITIES su I_BILLINGDOCUMENTTP, se la BDEF lo ammette; la lista WRITE si sostituisce con abap2UI5 o con un'app RAP.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_BillingDocument (C0 e C1 RELEASED) per la lettura e il business object I_BillingDocumentTP (released A, SD-BIL) per la scrittura portano ZNOVA_SD_BILLING_RUN senza finding Clean Core, ma solo se la BDEF ammette AssignmentReference (non letta). |
| Impegno | 1 | Impegno alto (estimate): lettura della BDEF di I_BillingDocumentTP, riscrittura dell'UPDATE su fatture contabilizzate con EML e gestione di failed e reported, nuova interfaccia al posto di WRITE, test su fatture reali. |
| Rischio | 2 | Rischio alto (estimate): ZNOVA_SD_BILLING_RUN modifica ZUONR di fatture già contabilizzate; con EML intervengono le validazioni del business object, che potrebbero rifiutare la modifica di documenti contabilizzati (ipotesi). |
| Impatto sul business | 3 | Ipotesi: l'assegnazione di ZUONR sulle fatture del giorno continua se il business object ammette il campo; se non lo ammette la funzione va ridisegnata e questo non è verificabile prima di leggere la BDEF. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla decisione comune sulle scritture dirette sui dati SAP (aperta) e dalla lettura della BDEF di I_BillingDocumentTP. |
| Sostenibilità negli upgrade | 5 | Le viste I_BILLINGDOCUMENT e I_BILLINGDOCUMENTTP sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 1 | Ipotesi: il costo segue l'impegno alto stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 59/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_BILLING_RUN da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_BILLING_RUN. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; la fattura (VBRK) vive in S/4 e ZNOVA_SD_BILLING_RUN la modifica con consistenza locale: segnali AEM «stessa transazione S/4, dati locali» e nessuna API rilasciata di scrittura su BTP. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_BILLING_RUN aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_BILLING_RUN oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_BILLING_RUN. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_BILLING_RUN: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.95): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Nessuna funzione SAP standard verificata copre l'assegnazione di ZUONR sulle fatture di ZNOVA_SD_BILLING_RUN: API_BILLING_DOCUMENT_SRV (SAP Help 2025.002) offre lettura, storno, PDF e pro forma, non la modifica di ZUONR, e il ricercatore non ha confermato alcuna app. Il ritorno allo standard non si scrive senza la funzione verificata: «non verificato».

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata copre l'assegnazione di ZUONR sulle fatture di ZNOVA_SD_BILLING_RUN: API_BILLING_DOCUMENT_SRV (SAP Help 2025.002) offre lettura, storno, PDF e pro forma, non la modifica di ZUONR, e il ricercatore non ha confermato alcuna app. Il ritorno allo standard non si scrive senza la funzione verificata: «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_BILLING_RUN: non è un'estensione di campo, UI o form di un'app standard ma logica di dati e report; nessun punto di estensione Key User letto per VBRK.
- **Side-by-side su SAP BTP**: ZNOVA_SD_BILLING_RUN: la fattura (VBRK) vive in S/4 e ZNOVA_SD_BILLING_RUN la modifica con consistenza locale: segnali AEM «stessa transazione S/4, dati locali» e nessuna API rilasciata di scrittura su BTP. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_BILLING_RUN non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la sola scrittura di ZUONR sulla fattura contabilizzata non può uscire da S/4 senza una API rilasciata che non è stata letta.
- **Wrapper**: Non valutabile per ZNOVA_SD_BILLING_RUN: per VBRK-ZUONR non esiste un successore di scrittura verificato (VBRK → I_BILLINGDOCUMENT è di lettura), quindi non c'è un'API classica da isolare in un wrapper.
- **Livello B come destinazione**: Livello B come destinazione non disponibile per ZNOVA_SD_BILLING_RUN: l'UPDATE diretto su VBRK non è ammesso a nessun livello (ATC prio 1) e nessuna API classica di scrittura per ZUONR è stata letta; il livello B è dimostrato solo per la lettura.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_BILLING_RUN: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.95): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-WRITE-API** (strategia per le scritture dirette sui dati SAP: UPDATE su VBRK-ZUONR), **D-CLASSIC-REPORT-UI** (interfaccia di arrivo dei report classici), **D-ABAP-CLOUD-TARGET** (package e language version). **Caso singolo**: ZNOVA_SD_BILLING_RUN non aspetta soltanto una scelta comune: il programma non sa portarla avanti perché manca un'API di scrittura verificata per ZUONR (la BDEF di I_BillingDocumentTP non è letta); serve la lettura in ADT o una decisione sul processo con chi la usa. Dopo la risposta potrebbe entrare nelle wave dopo D-WRITE-API.

## Dubbi

- Copertura di ZUONR in I_BillingDocumentTP: BDEF non letta (il tool non espone le BDEF).
- Se l'assegnazione ZUONR è ancora richiesta dal processo (commento 2015 «fallback for invoices without reference»): nessun dato d'uso, owner di business non letto.
- Come ZUONR della fattura si propaga al documento contabile: non verificato.
- Stato di abap2UI5: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» (frontend Z2UI5 presente sul sistema; abapGit non disponibile, issue abapGit 7479).
- Simplification Item 2025 per VBRK: nessuno letto (PDF SIMPL_OP2025 non leggibile dal ricercatore).
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 5-10 giorni persona (somma dei passi del piano, scelta primaria: livello A, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 21 righe più un include di 36: la lettura passa a I_BillingDocument con elementi verificati, ma la scrittura dell'UPDATE su VBRK-ZUONR non ha un'API verificata: I_BillingDocumentTP è rilasciata ma la sua BDEF non è letta e non si sa se ammette la modifica di AssignmentReference; l'intervallo è largo perché la scrittura può cadere in un caso singolo o nel processo standard.
- **Sintesi del piano**: Si legge la BDEF di I_BillingDocumentTP e si verifica se lo standard assegna ZUONR; una classe dati ZCL_NOVA_SD_BILLRUN_DATA legge I_BillingDocument; una classe ZCL_NOVA_SD_BILLRUN_ASSIGN scrive AssignmentReference con EML, se la BDEF lo ammette; una app abap2UI5 ZCL_NOVA_SD_BILLRUN_APP sostituisce selezione e log; parallelo e dismissione.
- Passo 1: Lettura della BDEF di I_BillingDocumentTP e verifica dell'assegnazione di ZUONR nel processo standard (0.5-1.5 giorni persona)
- Passo 2: Lettura delle fatture da I_BillingDocument al posto di SELECT * da VBRK (1-1.5 giorni persona)
- Passo 3: Scrittura di AssignmentReference con EML su I_BillingDocumentTP al posto dell'UPDATE su VBRK (2-4 giorni persona)
- Passo 4: App abap2UI5 al posto di schermata di selezione e log WRITE (1-2 giorni persona)
- Passo 5: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_BILLING_RUN (0.5-1 giorni persona)
- **Punti aperti**:
  - BDEF di I_BillingDocumentTP non letta: entità, campo modificabile e azioni sono ipotesi; senza API di scrittura verificata l'unità resta un caso singolo (D-WRITE-API).
  - Come lo standard assegna ZUONR alla creazione della fattura non verificato (configurazione del tipo di fattura, Simplification List 2025 non letta).
  - Effetto di ZUONR della fattura sul documento contabile non verificato.
  - Uso reale e proprietario di business del report non noti; il driver di test lo lancia, il che non indica un uso di business.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
