# ZNOVA_SD_ORDER_ENTRY — Visualizzazione rapida di un ordine cliente (dynpro 100)

- **Unità**: ZNOVA_SD_ORDER_ENTRY
- **Oggetti**: PROG ZNOVA_SD_ORDER_ENTRY
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / basso
- **Revisione A-02**: confermato, 12/12/2026. VBAK si legge con I_SalesDocument per i tre campi usati (cliente, valore netto, valuta); il dynpro 100 diventa abap2UI5. Il programma è stato riletto con gli include: CALL SCREEN 100, STATUS_0100 con SELECT SINGLE kunnr netwr waerk FROM vbak, campi della schermata gv_vbeln, gv_kunnr, gv_netwr, gv_waerk.
- **Rettifica dopo la revisione di A-02**: il programma è stato letto con gli include (prima: «solo il report»); non è leggibile il solo layout del dynpro, perché SAPRead non ha il tipo dynpro.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite (SD-SLS): consultazione rapida di un ordine cliente: dato il numero d'ordine mostra cliente, valore netto e valuta (da VBAK) in una schermata. Nonostante il nome «ORDER_ENTRY» non crea né modifica ordini. Intestazione: «quick display of a sales order (screen 0100)», 2007-06-14, call center.
- **Chi la usa**: Call center (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Su richiesta dell'operatore durante le chiamate (transazione/lancio manuale); frequenza non letta.
- **Impatti**: Sola lettura. Se non funziona il call center non vede cliente e valore dell'ordine da questo programma; l'unico altro accesso è l'app standard di visualizzazione, di cui non è stata verificata la parità.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_ORDER_ENTRY, 38 righe: variabili globali gv_vbeln, gv_kunnr, gv_netwr, gv_waerk, gv_okcode; START-OF-SELECTION → CALL SCREEN 100; MODULE status_0100 OUTPUT (r.21-28); MODULE user_command_0100 INPUT (r.33-39).

**Tabelle**: MODULE status_0100: se gv_vbeln non è vuoto, SELECT SINGLE kunnr netwr waerk FROM vbak INTO (gv_kunnr, gv_netwr, gv_waerk) WHERE vbeln = gv_vbeln (r.23-26). Solo lettura; nessuna scrittura né chiamata di funzione.

**Interfaccia**: dynpro 100 (CALL SCREEN) con campi su gv_vbeln e gv_kunnr/gv_netwr/gv_waerk. **Il report è letto con gli include espansi (CALL SCREEN 100, STATUS_0100, USER_COMMAND_0100); layout e flow logic del dynpro 100 non sono leggibili con gli strumenti (lo strumento di lettura non ha il tipo dynpro)** (touchpoint non controllato). OK-code BACK, EXIT, CANC chiudono la schermata.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · nessun passo del driver ZCL_NOVA_USAGE_DRIVER lo richiama (letto plan(), r.83-188)

**Righe lette**: PROG ZNOVA_SD_ORDER_ENTRY, 38 righe lette per intero dalla copia locale; layout del dynpro 100 non leggibile con gli strumenti

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL VBAK (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_SALESDOCUMENT
  - Dice: VBAK non è rilasciata; il successore indicato è la vista di testata del documento di vendita (dataset: livello C, notToBeReleased → I_SALESDOCUMENT).
  - Perché conta: Il C di ZNOVA_SD_ORDER_ENTRY viene da qui; il quick fix ATC esiste.
- **API_HUB** — DDLS I_SALESDOCUMENT (sorgente letto sul sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: Elementi trovati nel sorgente: SalesDocument, CreationDate, SalesOrganization, SoldToParty, TotalNetAmount, TransactionCurrency, OverallSDProcessStatus, OverallDeliveryStatus.
  - Perché conta: Copre tutti i campi di VBAK letti dal report (mappa verificata).
- **HELP** — App standard «Manage Sales Orders» (ID non trovato dal ricercatore, settima tornata, 12/12/2026) · release: 2025 non verificata
  - Dice: Nessuna app di visualizzazione ordine è stata confermata nelle fonti lette.
  - Perché conta: Il ritorno allo standard di ZNOVA_SD_ORDER_ENTRY non si può scrivere senza la funzione verificata nella Fiori Apps Reference Library.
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
| PROG ZNOVA_SD_ORDER_ENTRY | 24 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | Sostituire SELECT SINGLE kunnr netwr waerk FROM vbak con SELECT SINGLE SoldToParty, TotalNetAmount, TransactionCurrency FROM I_SalesDocument WHERE SalesDocument = gv_vbeln; i campi di uscita restano gli stessi tre. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 «Prerequisites for the extended program check (SLIN)» (r.1): configurazione fusi orari (nota 481835), non riguarda il codice. Nessun altro rilievo; il dynpro non è stato analizzato (layout non leggibile con gli strumenti; campi gv_vbeln, gv_kunnr, gv_netwr, gv_waerk letti nel report).

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore, riletta dall'architetto A-02 sulla scheda e sul sorgente della vista.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-KUNNR | I_SalesDocument.SoldToParty | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | verificato | sorgente della vista (scheda), letta il 12/12/2026 |

## Ragionamento

**Fatti.** Programma di sola lettura di 38 righe con un dynpro: un solo finding Clean Core (r.24, prio 2, successore disponibile, quick fix): livello C.

**Fonti.** VBAK → I_SalesDocument / I_SalesOrder (C0 e C1 RELEASED); i tre campi letti hanno un elemento verificato nel sorgente della vista. Il compito è la sola visualizzazione di un ordine.

**Livello e strada.** A raggiungibile on-stack, mappa interamente verificata (targetStatus confirmed). Il dynpro 100 non è ABAP Cloud (DSAG): per il livello A serve una interfaccia nuova (D-CLASSIC-REPORT-UI); il layout del dynpro non è leggibile con gli strumenti, quindi i campi della schermata restano da confrontare con la nuova interfaccia. Una app standard di visualizzazione ordine non è stata confermata («Manage Sales Orders»: ID non trovato).

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack. Il programma è ora letto con gli include espansi (CALL SCREEN 100; il modulo di output legge kunnr, netwr, waerk da VBAK; campi della schermata gv_vbeln, gv_kunnr, gv_netwr, gv_waerk). Resta non leggibile solo il layout del dynpro (lo strumento di lettura non legge i dynpro): il passo 1 si riduce al layout e alla verifica di un'app standard. Impegno per passo 0,4-0,75 / 0,25-0,5 / 1-1,75 / 0,25-0,5 giorni persona (totale 1,9-3,5 invariato).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: SELECT su I_SalesDocument e nuova interfaccia al posto del dynpro (livello A)

La lettura di VBAK passa a I_SALESDOCUMENT; la schermata si ricostruisce con abap2UI5 (visualizzazione di un ordine per il call center) o con un'app RAP con Fiori elements.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocument è rilasciata (C0 e C1) e contiene SoldToParty, TotalNetAmount e TransactionCurrency (verificati): ZNOVA_SD_ORDER_ENTRY non avrebbe finding Clean Core, da misurare con l'ATC sul codice nuovo. |
| Impegno | 3 | Impegno medio (estimate): una sola SELECT da cambiare ma la schermata va ricostruita (layout del dynpro 100 non leggibile con gli strumenti); poche righe di logica. |
| Rischio | 4 | Rischio basso (estimate): sola lettura, tre campi con mappa verificata; il layout del dynpro da confrontare è non leggibile con gli strumenti. |
| Impatto sul business | 4 | Ipotesi: il call center vede gli stessi tre dati dell'ordine; cambia solo l'aspetto e il modo di lancio. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta). |
| Sostenibilità negli upgrade | 5 | Le viste I_SALESDOCUMENT e I_SALESORDER sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 78/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di VBAK con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_ORDER_ENTRY (ripiego ammesso on-premise). Il livello B richiede solo di cambiare la SELECT e lasciare il dynpro 100.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_ORDER_ENTRY (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_ORDER_ENTRY (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 4 | Ipotesi: il comportamento visibile di ZNOVA_SD_ORDER_ENTRY non cambia; il rischio è nei campi di stato e nella semantica dei valori letti dalle viste. |
| Impatto sul business | 5 | Ipotesi: nessun cambio per chi usa ZNOVA_SD_ORDER_ENTRY. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_ORDER_ENTRY. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 76/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_ORDER_ENTRY da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_ORDER_ENTRY. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_ORDER_ENTRY mostra un ordine locale di S/4 al call center interno: dati locali e nessun requisito di utenti esterni. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_ORDER_ENTRY aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_ORDER_ENTRY oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_ORDER_ENTRY. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_ORDER_ENTRY: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER non lo richiama (plan(), r.83-188): nessun uso dinamico letto. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_ORDER_ENTRY il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né ha confermato un'altra app di visualizzazione ordine con parità verificata sui tre campi (cliente, valore netto, valuta): il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library con chi usa il programma al call center.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_ORDER_ENTRY il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né ha confermato un'altra app di visualizzazione ordine con parità verificata sui tre campi (cliente, valore netto, valuta): il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library con chi usa il programma al call center.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_ORDER_ENTRY: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report con dynpro; nessun punto di estensione Key User letto per VBAK.
- **Side-by-side su SAP BTP**: ZNOVA_SD_ORDER_ENTRY: ZNOVA_SD_ORDER_ENTRY mostra un ordine locale di S/4 al call center interno: dati locali e nessun requisito di utenti esterni. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_ORDER_ENTRY non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la visualizzazione di un singolo ordine da parte di ZNOVA_SD_ORDER_ENTRY non si divide in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_ORDER_ENTRY: VBAK ha il successore rilasciato I_SALESDOCUMENT, quindi non c'è un'API classica da isolare in un wrapper.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_ORDER_ENTRY; non è la prima scelta perché i successori rilasciati I_SALESDOCUMENT e I_SALESORDER permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_ORDER_ENTRY: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER non lo richiama (plan(), r.83-188): nessun uso dinamico letto. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** (interfaccia di arrivo di dynpro, WRITE e ALV) e **D-ABAP-CLOUD-TARGET** (package e language version). L'unità aspetta solo queste scelte comuni: entra nelle wave dopo di esse, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Il layout del dynpro 100 non è leggibile con gli strumenti: campi della schermata, eventuali validazioni e testi non sono noti.
- Il programma non è nel plan() del driver di test: nessun uso dinamico letto; uso reale e utenti del call center non verificati (SCMON/SUSG non attivi).
- Osservazione ipotetica, non verificata nelle fonti: un'app standard di visualizzazione ordine (la transazione di visualizzazione ordine di S/4HANA) potrebbe coprire il bisogno e portare al ritorno allo standard; da confrontare con la Fiori Apps Reference Library.
- Osservazione di misura: Z_CLEAN_CORE non segnala CALL SCREEN; dopo la sostituzione della SELECT l'ATC potrebbe già leggere A senza cambiare il dynpro: la prova del livello A richiede il package ABAP Cloud e la language version (D-ABAP-CLOUD-TARGET); ipotesi, da verificare.
- Stato di abap2UI5: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- Layout del dynpro 100: non leggibile con gli strumenti (lo strumento di lettura non legge i dynpro); da leggere in ADT nel passo 1.

## Stima dell'impegno

- **Intervallo**: 1.9-3.5 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: media.
- **Da cosa dipende**: Report di 38 righe con una SELECT SINGLE su tre campi, mappa interamente letta nel sorgente della vista; il layout del dynpro 100 non è leggibile con gli strumenti (lo strumento di lettura non legge i dynpro) e la schermata va rifatta come app: il margine alto copre il layout del dynpro e la verifica di una app standard.
- **Sintesi del piano**: Si legge il dynpro 100 e si decide fra app standard e abap2UI5; la SELECT SINGLE passa a I_SalesDocument in una classe dati ZCL_NOVA_SD_ORDHDR_DATA; la schermata diventa l'app ZCL_NOVA_SD_ORDENT_APP; parallelo e dismissione.
- Passo 1: Lettura del layout del dynpro 100 e verifica di una app standard di visualizzazione ordine (0.4-0.75 giorni persona)
- Passo 2: SELECT SINGLE su I_SalesDocument in una classe dati (0.25-0.5 giorni persona)
- Passo 3: App abap2UI5 al posto del dynpro 100 (1-1.75 giorni persona)
- Passo 4: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_ORDER_ENTRY (0.25-0.5 giorni persona)
- **Punti aperti**:
  - Layout e flow logic del dynpro 100 (non leggibili con gli strumenti) non leggibili con gli strumenti (lo strumento di lettura non legge i dynpro): da leggere in ADT.
  - Parità di un'app standard di visualizzazione ordine con la schermata del call center non verificata.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Utenti e frequenza d'uso non noti.
