# ZNOVA_SD_DELIVERY_DUE — Posizioni d'ordine non ancora consegnate

- **Unità**: ZNOVA_SD_DELIVERY_DUE
- **Oggetti**: PROG ZNOVA_SD_DELIVERY_DUE
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / basso
- **Revisione A-02**: confermato, 12/12/2026. Una SELECT su I_SalesDocumentItem con lo stato di consegna della posizione (DeliveryStatus al posto di VBUP-LFSTA): la mappa dei dieci campi è interamente verificata e il livello A non dipende da altro che dalle decisioni comuni.
- **Rettifica dopo la revisione di A-02**: nessun fatto del sistema smentisce il dossier; si aggiunge l'impegno per passo e la mappa campo per campo riletta.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Pianificazione magazzino / consegne (SD-SHP): elenca le posizioni d'ordine cliente del plant scelto, non rifiutate, con stato di consegna A (non consegnata) o B (consegnata in parte). Intestazione: «warehouse planning», 2010-07-07.
- **Chi la usa**: Pianificazione magazzino (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Lanciato a mano o da job (frequenza non letta); parametro p_werks con default 1000.
- **Impatti**: Sola lettura: nessun dato viene modificato. Il risultato guida la pianificazione delle consegne; il limite UP TO 1000 ROWS senza ORDER BY rende incompleta la lista se gli articoli del plant sono più di mille (vedi Dubbi).

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_DELIVERY_DUE, 37 righe, nessun include né FORM. PARAMETERS p_werks TYPE werks_d DEFAULT 1000.

**Tabelle**: (1) SELECT vbeln, posnr, matnr, kwmeng, vrkme FROM vbap WHERE werks = @p_werks AND abgru = @space INTO TABLE @DATA(lt_items) UP TO 1000 ROWS (r.13-18); (2) SELECT vbeln, posnr, lfsta FROM vbup FOR ALL ENTRIES IN @lt_items WHERE vbeln, posnr e lfsta IN ('A', 'B') (r.25-31). Solo lettura.

**Logica**: per ogni riga aperta di VBUP rilegge la posizione in lt_items con READ TABLE e stampa con WRITE numero, posizione, materiale, quantità con unità, stato (r.33-38).

**Interfaccia**: schermata di selezione e lista WRITE; nessun dynpro.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.99, passo SD di tipo PROG, parametri P_WERKS: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_DELIVERY_DUE, 37 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL VBAP (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_SALESDOCUMENTITEM
  - Dice: VBAP non è rilasciata; il successore indicato è la vista della posizione di documento di vendita.
  - Perché conta: Per ZNOVA_SD_DELIVERY_DUE la lettura delle posizioni ha un successore rilasciato (quick fix ATC segnalato).
- **CR** — Cloudification Repository / API_STATE, TABL VBUP (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C1, C3) · successore: nessuno in API_STATE
  - Dice: VBUP non è rilasciata e non ha un successore diretto; VBUP non è nel dataset del ricercatore.
  - Perché conta: Il C senza quick fix sulla lettura di VBUP si risolve spostando lo stato sulla vista della posizione.
- **API_HUB** — DDLS I_SALESDOCUMENTITEM (sorgente letto sul sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: Elementi trovati nel sorgente: SalesDocumentItem, Material, OrderQuantity, OrderQuantityUnit, Plant, SalesDocumentRjcnReason, DeliveryStatus, SDProcessStatus.
  - Perché conta: Copre tutti i campi che ZNOVA_SD_DELIVERY_DUE legge da VBAP e VBUP.
- **SIMPLIFICATION_ITEM** — S4TWL - SD Simplified Data Models (nota 2267306 secondo il ricercatore; testo non letto; community https://community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099) · release: ID 2025 non verificato · successore: stati in VBAK/VBAP, LIKP/LIPS, VBRK
  - Dice: Gli stati di documento passano nelle tabelle di testata e posizione; VBUK e VBUP esistono ma non sono riempite alla creazione dell'ordine (Learning SAP).
  - Perché conta: Conferma che lo stato di consegna di oggi (VBUP-LFSTA) non è più la fonte: si legge dalla posizione.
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
| PROG ZNOVA_SD_DELIVERY_DUE | 14 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | SELECT SalesDocument, SalesDocumentItem, Material, OrderQuantity, OrderQuantityUnit, DeliveryStatus FROM I_SalesDocumentItem WHERE Plant = p_werks AND SalesDocumentRjcnReason = space AND DeliveryStatus IN (A, B), con ORDER BY e senza il limite arbitrario su un sottoinsieme. |
| PROG ZNOVA_SD_DELIVERY_DUE | 26 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Eliminare la SELECT su VBUP con FOR ALL ENTRIES: lo stato di consegna LFSTA corrisponde a DeliveryStatus di I_SalesDocumentItem, già letto dalla SELECT precedente. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 1 «Analysis of WHERE Condition for SELECT» (r.13, quick fix no): S/4HANA - Large table VBAP: nessun campo di un indice HDB nella WHERE (werks e abgru): rilievo di prestazione.
- prio 2 «Search SELECT .. FOR ALL ENTRIES-clauses to be transformed» (r.25): la SELECT con FOR ALL ENTRIES si può unire alla precedente (join).
- prio 3 «SELECT .. UP TO .. ROWS without ORDER BY found» (r.13, quick fix sì): UP TO 1000 ROWS senza ORDER BY estrae un sottoinsieme arbitrario.
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.37, quick fix sì) e prio 3 SLIN configurazione fusi orari (r.1, nota 481835).

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore, riletta dall'architetto A-02 sulla scheda e sul sorgente della vista.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAP-VBELN | I_SalesDocumentItem.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-POSNR | I_SalesDocumentItem.SalesDocumentItem | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-MATNR | I_SalesDocumentItem.Material | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-KWMENG | I_SalesDocumentItem.OrderQuantity | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-VRKME | I_SalesDocumentItem.OrderQuantityUnit | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-WERKS | I_SalesDocumentItem.Plant | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAP-ABGRU | I_SalesDocumentItem.SalesDocumentRjcnReason | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-VBELN | I_SalesDocumentItem.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-POSNR | I_SalesDocumentItem.SalesDocumentItem | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-LFSTA | I_SalesDocumentItem.DeliveryStatus | verificato | sorgente della vista (scheda), letta il 12/12/2026 |

## Ragionamento

**Fatti.** Report di sola lettura che legge VBAP e VBUP: due finding Clean Core di priorità 2, livello C. La lettura di VBAP ha il quick fix ATC («successor available»), quella di VBUP no.

**Fonti.** VBAP → I_SalesDocumentItem (C0 e C1 RELEASED, letto sul sistema); VBUP non ha successore in API_STATE, ma la Simplification «SD Simplified Data Models» (nota 2267306 secondo il ricercatore, testo non letto) sposta gli stati nelle tabelle di testata e posizione, e il sorgente di I_SalesDocumentItem contiene DeliveryStatus (verificato).

**Livello e strada.** Tutti i campi hanno un elemento verificato: A raggiungibile on-stack, nessuna estensione su SAP BTP. Le due SELECT si fondono in una sola su I_SalesDocumentItem. Lo stato ‘confirmed’ del registro poggia sulla mappa campi verificata sui sorgenti DDLS; i valori A e B di DeliveryStatus non sono stati letti. Per il livello A la lista WRITE richiede una UI nuova (D-CLASSIC-REPORT-UI); il livello è misurato dall'ATC sul codice nuovo.

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack: VBAP e VBUP si leggono con una sola SELECT su I_SalesDocumentItem (DeliveryStatus al posto di VBUP-LFSTA), la mappa campo per campo è interamente verificata e non resta nulla da leggere. Il piano è corretto; si aggiunge solo l'impegno per passo (SELECT 0,5-1; app abap2UI5 1-2; parallelo 0,5-1 giorni persona, totale 2-4 invariato).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: una SELECT su I_SalesDocumentItem e nuova interfaccia (livello A)

Le due letture di VBAP e VBUP diventano una SELECT su I_SALESDOCUMENTITEM con DeliveryStatus; la lista WRITE si sostituisce con abap2UI5 (report interno piccolo) o con un'app RAP.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocumentItem è rilasciata (C0 e C1) e contiene tutti i campi letti da VBAP e VBUP (DeliveryStatus verificato nel sorgente): ZNOVA_SD_DELIVERY_DUE non avrebbe più finding Clean Core, da misurare con l'ATC sul codice nuovo. |
| Impegno | 3 | Impegno medio (estimate): una sola SELECT al posto di due, nuova interfaccia al posto di WRITE e schermata di selezione, test sui valori di DeliveryStatus; poche righe di logica. |
| Rischio | 4 | Rischio basso (estimate): sola lettura, mappa campi interamente verificata; resta da controllare la corrispondenza dei valori di DeliveryStatus con LFSTA (ipotesi). |
| Impatto sul business | 4 | Ipotesi: la pianificazione del magazzino ottiene la stessa lista; il limite di 1000 righe senza ordinamento oggi dà un sottoinsieme arbitrario e con la nuova SELECT si può correggere. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta). |
| Sostenibilità negli upgrade | 5 | Le viste I_SALESDOCUMENTITEM sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 78/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di VBAP e VBUP con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_DELIVERY_DUE (ripiego ammesso on-premise). Il livello B richiede solo di sostituire le due SELECT con I_SALESDOCUMENTITEM.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_DELIVERY_DUE (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_DELIVERY_DUE (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 4 | Ipotesi: il comportamento visibile di ZNOVA_SD_DELIVERY_DUE non cambia; il rischio è nei campi di stato e nella semantica dei valori letti dalle viste. |
| Impatto sul business | 5 | Ipotesi: nessun cambio per chi usa ZNOVA_SD_DELIVERY_DUE. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_DELIVERY_DUE. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 76/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_DELIVERY_DUE da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_DELIVERY_DUE. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_DELIVERY_DUE legge posizioni d'ordine locali di S/4 (VBAP e VBUP) per un reparto interno. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_DELIVERY_DUE aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_DELIVERY_DUE oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_DELIVERY_DUE. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_DELIVERY_DUE: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.99): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_DELIVERY_DUE non è stata confermata alcuna app standard che dia la lista delle posizioni non consegnate per plant (il ricercatore non ha trovato un'app con parità verificata): il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library prima di escluderlo del tutto.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_DELIVERY_DUE non è stata confermata alcuna app standard che dia la lista delle posizioni non consegnate per plant (il ricercatore non ha trovato un'app con parità verificata): il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library prima di escluderlo del tutto.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_DELIVERY_DUE: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report; nessun punto di estensione Key User letto per VBAP e VBUP.
- **Side-by-side su SAP BTP**: ZNOVA_SD_DELIVERY_DUE: ZNOVA_SD_DELIVERY_DUE legge posizioni d'ordine locali di S/4 (VBAP e VBUP) per un reparto interno. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_DELIVERY_DUE non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la lettura delle posizioni di ZNOVA_SD_DELIVERY_DUE e la lista del magazzino non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_DELIVERY_DUE: VBAP e VBUP hanno entrambe il successore rilasciato I_SALESDOCUMENTITEM (VBUP tramite DeliveryStatus), quindi non c'è API classica da isolare.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_DELIVERY_DUE; non è la prima scelta perché i successori rilasciati I_SALESDOCUMENTITEM permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_DELIVERY_DUE: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.99): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** (interfaccia di arrivo di WRITE e schermata di selezione) e **D-ABAP-CLOUD-TARGET** (package e language version). Nessuna API di scrittura e nessun successore mancante: l'unità entra nelle wave dopo queste due decisioni, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Il limite UP TO 1000 ROWS senza ORDER BY su VBAP (r.18) può escludere posizioni aperte: l'effetto reale dipende dai volumi del plant (non letti).
- Numero di utenti e criticità del report non verificati; stato di abap2UI5 «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- ID del Simplification Item 2025 per VBUK/VBUP non verificato.
- Osservazione di misura: Z_CLEAN_CORE non segnala WRITE né la schermata di selezione; dopo la sostituzione delle letture l'ATC potrebbe già leggere A senza cambiare la UI: la prova del livello A richiede il package ABAP Cloud e la language version (D-ABAP-CLOUD-TARGET); ipotesi, da verificare.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 2-4 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: alta.
- **Da cosa dipende**: Report di 37 righe con due SELECT che diventano una, tutti i campi con elemento letto nel sorgente della vista, una classe dati con test double e una app abap2UI5 con una tabella; il confronto è su una lista semplice.
- **Sintesi del piano**: Una classe dati ZCL_NOVA_SD_DELDUE_DATA legge I_SalesDocumentItem con una SELECT sola (stato di consegna incluso), una app abap2UI5 ZCL_NOVA_SD_DELDUE_APP sostituisce schermata di selezione e lista WRITE, poi parallelo e dismissione del report.
- Passo 1: SELECT unica su I_SalesDocumentItem al posto di VBAP e VBUP con FOR ALL ENTRIES (0.5-1 giorni persona)
- Passo 2: App abap2UI5 al posto della schermata di selezione e della lista WRITE (1-2 giorni persona)
- Passo 3: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_DELIVERY_DUE (0.5-1 giorni persona)
- **Punti aperti**:
  - Valori di DeliveryStatus rispetto a LFSTA non letti: da confermare con dati sul sistema di test.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine, non letti dal sistema; i nomi degli elementi sono letti nel sorgente della vista (SalesDocument incluso, che la prima analisi aveva come ipotesi).
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Utenti e frequenza d'uso non noti: decidono se abap2UI5 basta o serve RAP.
