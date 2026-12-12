# ZNOVA_SD_BILLING_RUN — Assegnazione del numero sulle fatture del giorno

- **Unità**: ZNOVA_SD_BILLING_RUN
- **Oggetti**: PROG ZNOVA_SD_BILLING_RUN; PROG ZNOVA_SD_BILLING_RUN_F01
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: D → A (provvisorio: da confermare con la ricerca del punto di estensione)
- **Strada (dopo la revisione di A-02)**: ricerca, caso singolo (la scrittura rilasciata di ZUONR non esiste: serve un punto di estensione alla creazione o l'opzione standard, da verificare)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): alto / alto
- **Revisione A-02**: da confermare, 12/12/2026. Vuoto reale: VBRK-ZUONR (AssignmentReference) non si può modificare con le API rilasciate dopo la creazione. Il business object di fatturazione rilasciato I_BillingDocumentTP lo elenca tra i campi di sola lettura e nessuna azione lo espone; nessuna BAPI rilasciata cambia VBRK-ZUONR; la modifica di I_JournalEntryTP cambia il campo sulla riga contabile (BSEG), non su VBRK, quindi non è equivalente. La strada al livello A è assegnare ZUONR alla creazione della fattura con un punto di estensione rilasciato della fatturazione (non verificato) o con il customizing standard del tipo di fattura. Da verificare: Esistenza e rilascio on-premise 2025 di un punto di estensione della fatturazione che imposti AssignmentReference alla creazione (il ricercatore non ha trovato BADI_SD_BILLING) e se l'opzione standard del tipo di fattura basta al business; impegno della verifica da 0,5 a 1 giorni persona.
- **Rettifica dopo la revisione di A-02**: la scrittura con EML su I_BillingDocumentTP non è realizzabile: AssignmentReference è di sola lettura nel business object (prima era un'ipotesi da leggere); il passo 3 diventa «determinazione alla creazione della fattura»; il piano non ha più la casella di aggiornamento; le fatture già create non si riallineano con API rilasciate.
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
  - Dice: Business object di fatturazione rilasciato (C1 RELEASED letto sul sistema): la sua BDEF di base elenca AssignmentReference tra i campi di sola lettura; l'unico campo di testata modificabile è BillingDocumentDate; le azioni di creazione da documento commerciale e di storno non espongono ZUONR.
  - Perché conta: Esclude la scrittura rilasciata di ZUONR dopo la creazione tramite il business object: vuoto reale, non dubbio da leggere.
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
| PROG ZNOVA_SD_BILLING_RUN (include ZNOVA_SD_BILLING_RUN_F01) | 22 | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | no | Nessuna sostituzione realizzabile con il business object: AssignmentReference è di sola lettura in I_BillingDocumentTP. Strada: determinazione di ZUONR alla creazione della fattura con un punto di estensione rilasciato (non verificato) o con il customizing del tipo di fattura; alternative non equivalenti: modifica della riga contabile con I_JournalEntryTP, oppure formato standard. Le fatture già create non si riallineano con API rilasciate. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 2 «Search problematic SELECT * statements»: Select-Statement can be transformed, 2.5% of fields used (r.6, quick fix no): si usano pochi campi di VBRK, la SELECT con lista campi è quella che si progetta.
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.35, tre messaggi, quick fix sì): l'ordine della lista non è garantito; con la nuova UI si ordina esplicitamente.
- prio 3 «Prerequisites for the extended program check (SLIN)» (r.1): configurazione dei fusi orari del sistema (tabella TTZCU, nota 481835): non riguarda il codice.

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore letta dall'architetto A-02 sul sistema.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBRK-VBELN | I_BillingDocument.BillingDocument | verificato | sorgente della vista I_BillingDocument (DDLS) letto il 12/12/2026 |
| VBRK-FKDAT | …BillingDocumentDate | verificato | sorgente della vista I_BillingDocument (DDLS) letto il 12/12/2026 |
| VBRK-VKORG | …SalesOrganization | verificato | sorgente della vista I_BillingDocument (DDLS) letto il 12/12/2026 |
| VBRK-FKSTO | …BillingDocumentIsCancelled | verificato | sorgente della vista I_BillingDocument (DDLS) letto il 12/12/2026 |
| VBRK-ZUONR (lettura) | …AssignmentReference | verificato | sorgente della vista I_BillingDocument (DDLS) letto il 12/12/2026 |
| VBRK-ZUONR (UPDATE) | I_BillingDocumentTP.AssignmentReference | VUOTO REALE: campo di sola lettura | BDEF di base di I_BillingDocumentTP letta il 12/12/2026 (campo nell'elenco di sola lettura) |

## Ragionamento

**Fatti.** Il report scrive VBRK con un UPDATE diretto (F01 r.22): l'ATC Z_CLEAN_CORE lo segnala come «Updating DDIC database tables … is not allowed» di priorità 1, quindi livello D; la lettura SELECT * (r.6) è C. Il controllo di sintassi non dà errori, perciò il D è reale e non effetto di un errore di sintassi (a differenza di ZCL_NOVA_USAGE_DRIVER).

**Fonti.** VBRK non è rilasciata (API_STATE C0/C3 NOT_RELEASED); il successore di lettura I_BILLINGDOCUMENT è rilasciato (C0/C1) e contiene AssignmentReference. Per la scrittura il ricercatore ha trovato solo il BO I_BillingDocumentTP (released A); la revisione ne ha letto la BDEF di base: AssignmentReference è di sola lettura, e API_BILLING_DOCUMENT_SRV (lettura, storno, PDF, pro forma) non modifica ZUONR. L'assunzione precedente «successore rilasciato verificato» era falsa per questa unità (rettifica in assumptions.json).

**Livello raggiungibile.** A, provvisorio: A solo se esiste un punto di estensione rilasciato della fatturazione o l'opzione standard del tipo di fattura che assegni ZUONR alla creazione: la BDEF di I_BillingDocumentTP è letta e AssignmentReference è di sola lettura. Il livello B non è disponibile: l'UPDATE diretto non è ammesso a nessun livello e non è stata letta alcuna API classica di scrittura. Non si scrive C o D per un dubbio.

**Strada.** Nessuna riga della matrice decisionale ha le evidenze complete: ricerca, caso singolo. Dopo la ricerca del punto di estensione alla creazione o dell'opzione standard con SD (la BDEF è letta: ZUONR non è modificabile dopo la creazione) la strada diventa adeguamento on-stack a livello A con la determinazione alla creazione; altrimenti restano il formato standard, il riferimento sulla riga contabile o il ritiro (da verificare con chi la usa). La UI classica (WRITE, schermata di selezione) richiede in ogni caso una UI nuova (D-CLASSIC-REPORT-UI).

**Stima.** La stima non cambia la strada (ricerca, livello A provvisorio): dà un piano per la lettura e per l'interfaccia, mentre la scrittura resta condizionata a un punto di estensione alla creazione (la BDEF di I_BillingDocumentTP ha ZUONR di sola lettura); l'intervallo largo e la confidenza bassa vengono da lì.

**Giudizio di A-02 (12/12/2026).** da confermare, livello A provvisorio e strada di ricerca (caso singolo). Letto sul sistema: AssignmentReference è nell'elenco dei campi di sola lettura della BDEF di base di I_BillingDocumentTP; nessuna azione lo espone (la creazione da documento commerciale prende riferimenti e controllo, lo storno la data e il motivo); nessuna BAPI rilasciata cambia VBRK-ZUONR; I_JournalEntryTP cambia ZUONR sulla riga contabile (BSEG), non su VBRK, quindi non è equivalente. Resta una sola via: assegnare ZUONR alla creazione con un punto di estensione rilasciato (non verificato) o con il customizing standard del tipo di fattura. Resta caso singolo anche dopo D-WRITE-API. Il piano è corretto con le correzioni applicate; impegno invariato 5-10 giorni persona con i passi 0,5-1 / 0,5-1 / 2-4 / 1,5-3 / 0,5-1. Opzioni dichiarate: (a) determinazione alla creazione, livello A con rilascio del punto di estensione da verificare; (b) modifica di I_JournalEntryTP sulla riga contabile, livello A ma non equivalente; (c) ritorno allo standard con il formato di assegnazione del tipo di fattura, se il business lo accetta.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: lettura da I_BillingDocument, ZUONR alla creazione della fattura e nuova interfaccia (livello A)

La lettura passa a I_BILLINGDOCUMENT (rilasciata); la scrittura dopo la creazione non ha un'API rilasciata, quindi ZUONR si assegna alla creazione della fattura con un punto di estensione rilasciato o con il customizing del tipo di fattura (da verificare); la lista WRITE si sostituisce con abap2UI5 o con un'app RAP.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | I_BillingDocument (C0 e C1 RELEASED) copre la lettura; per la scrittura il business object I_BillingDocumentTP (C1 RELEASED) ha AssignmentReference tra i campi di sola lettura, quindi il livello A dipende da un punto di estensione della fatturazione che imposti ZUONR alla creazione, non verificato (il ricercatore non ha trovato BADI_SD_BILLING): livello A provvisorio. |
| Impegno | 1 | Impegno alto (estimate): ricerca del punto di estensione o dell'opzione standard, lettura da I_BillingDocument, determinazione di ZUONR alla creazione della fattura, nuova interfaccia al posto di WRITE, test su fatture reali. |
| Rischio | 2 | Rischio alto (estimate): ZNOVA_SD_BILLING_RUN oggi scrive ZUONR su fatture già contabilizzate; con la determinazione alla creazione cambia il processo di fatturazione e le fatture esistenti non si riallineano (ipotesi). |
| Impatto sul business | 3 | Ipotesi: l'assegnazione di ZUONR sulle fatture nuove continua se il punto di estensione esiste; il formato può cambiare se si usa l'opzione standard del tipo di fattura, e questo si decide con SD e contabilità clienti. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta), dalla decisione comune sulla interfaccia dei report classici (aperta) e dalla decisione comune sulle scritture dirette sui dati SAP (aperta); in più dipende dalla verifica con SD del punto di estensione alla creazione. |
| Sostenibilità negli upgrade | 5 | La vista I_BILLINGDOCUMENT è rilasciata (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi; il punto di estensione per la scrittura non è verificato. |
| Costo | 1 | Ipotesi: il costo segue l'impegno alto stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 54/100.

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

Nessuna funzione SAP standard verificata copre l'assegnazione di ZUONR sulle fatture di ZNOVA_SD_BILLING_RUN: API_BILLING_DOCUMENT_SRV (SAP Help 2025.002) offre lettura, storno, PDF e pro forma, non la modifica di ZUONR, e il ricercatore non ha confermato alcuna app. Resta da verificare con SD l'opzione standard di assegnazione del tipo di fattura, se il business accetta un altro formato di ZUONR: «non verificato».

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata copre l'assegnazione di ZUONR sulle fatture di ZNOVA_SD_BILLING_RUN: API_BILLING_DOCUMENT_SRV (SAP Help 2025.002) offre lettura, storno, PDF e pro forma, non la modifica di ZUONR, e il ricercatore non ha confermato alcuna app. Resta da verificare con SD l'opzione standard di assegnazione del tipo di fattura, se il business accetta un altro formato di ZUONR: «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_BILLING_RUN: non è un'estensione di campo, UI o form di un'app standard ma logica di dati e report; nessun punto di estensione Key User letto per VBRK.
- **Side-by-side su SAP BTP**: ZNOVA_SD_BILLING_RUN: la fattura (VBRK) vive in S/4 e ZNOVA_SD_BILLING_RUN la modifica con consistenza locale: segnali AEM «stessa transazione S/4, dati locali» e nessuna API rilasciata di scrittura su BTP. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_BILLING_RUN non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la sola scrittura di ZUONR sulla fattura contabilizzata non può uscire da S/4 senza una API rilasciata che non è stata letta.
- **Wrapper**: Non valutabile per ZNOVA_SD_BILLING_RUN: per VBRK-ZUONR non esiste un successore di scrittura verificato (VBRK → I_BILLINGDOCUMENT è di lettura), quindi non c'è un'API classica da isolare in un wrapper.
- **Livello B come destinazione**: Livello B come destinazione non disponibile per ZNOVA_SD_BILLING_RUN: l'UPDATE diretto su VBRK non è ammesso a nessun livello (ATC prio 1) e nessuna API classica di scrittura per ZUONR è stata letta; il livello B è dimostrato solo per la lettura.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_BILLING_RUN: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.95): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-WRITE-API** (strategia per le scritture dirette sui dati SAP: UPDATE su VBRK-ZUONR), **D-CLASSIC-REPORT-UI** (interfaccia di arrivo dei report classici), **D-ABAP-CLOUD-TARGET** (package e language version). **Caso singolo**: ZNOVA_SD_BILLING_RUN non aspetta soltanto una scelta comune: il programma non sa portarla avanti perché manca un'API di scrittura per ZUONR (la BDEF di I_BillingDocumentTP è letta: AssignmentReference è di sola lettura); serve la ricerca del punto di estensione alla creazione o una decisione sul processo con chi la usa. Dopo la risposta potrebbe entrare nelle wave dopo D-WRITE-API.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Copertura di ZUONR in I_BillingDocumentTP: BDEF di base letta nella revisione, campo di sola lettura (chiuso).
- Se l'assegnazione ZUONR è ancora richiesta dal processo (commento 2015 «fallback for invoices without reference»): nessun dato d'uso, owner di business non letto.
- Come ZUONR della fattura si propaga al documento contabile: non verificato.
- Stato di abap2UI5: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati» (frontend Z2UI5 presente sul sistema; abapGit non disponibile, issue abapGit 7479).
- Simplification Item 2025 per VBRK: nessuno letto (PDF SIMPL_OP2025 non leggibile dal ricercatore).
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- Punto di estensione rilasciato della fatturazione che imposti AssignmentReference alla creazione: non trovato (BADI_SD_BILLING non trovato dal ricercatore); impegno della verifica 0,5-1 giorni persona.
- Le fatture già create non si riallineano con API rilasciate: da accettare con SD e FI.

## Stima dell'impegno

- **Intervallo**: 5-10 giorni persona (somma dei passi del piano, scelta primaria: livello A, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 21 righe più un include di 36: la lettura passa a I_BillingDocument con elementi verificati; la scrittura di ZUONR dopo la creazione non ha API rilasciata (il campo è di sola lettura nel business object), quindi si progetta la determinazione alla creazione della fattura con un punto di estensione rilasciato o con il customizing del tipo di fattura, entrambi da verificare; l'intervallo resta largo e la confidenza bassa per questo.
- **Sintesi del piano**: Si cerca con SD e FI il punto di estensione rilasciato della fatturazione o l'opzione standard per assegnare ZUONR alla creazione; una classe dati ZCL_NOVA_SD_BILLRUN_DATA legge I_BillingDocument; una classe ZCL_NOVA_SD_BILLRUN_ZUONR determina il valore organizzazione più numero fattura e lo mette a disposizione del punto di estensione; una app abap2UI5 ZCL_NOVA_SD_BILLRUN_APP sostituisce selezione e log in sola consultazione; parallelo e dismissione.
- Passo 1: Ricerca del punto di estensione rilasciato della fatturazione o dell'opzione standard per assegnare ZUONR alla creazione (0.5-1 giorni persona)
- Passo 2: Lettura delle fatture da I_BillingDocument al posto di SELECT * da VBRK (0.5-1 giorni persona)
- Passo 3: Determinazione di ZUONR alla creazione della fattura al posto dell'UPDATE su VBRK (2-4 giorni persona)
- Passo 4: App abap2UI5 di consultazione al posto di schermata di selezione e log WRITE (1.5-3 giorni persona)
- Passo 5: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_BILLING_RUN (0.5-1 giorni persona)
- **Punti aperti**:
  - Punto di estensione rilasciato della fatturazione che imposti ZUONR alla creazione non trovato: la BDEF di I_BillingDocumentTP è letta e il campo è di sola lettura, quindi senza punto di estensione o opzione standard l'unità resta un caso singolo (D-WRITE-API).
  - Come lo standard assegna ZUONR alla creazione della fattura non verificato (configurazione del tipo di fattura, Simplification List 2025 non letta).
  - Effetto di ZUONR della fattura sul documento contabile non verificato.
  - Uso reale e proprietario di business del report non noti; il driver di test lo lancia, il che non indica un uso di business.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
