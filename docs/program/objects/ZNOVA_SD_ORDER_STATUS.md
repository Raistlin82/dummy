# ZNOVA_SD_ORDER_STATUS — Ordini aperti per stato complessivo

- **Unità**: ZNOVA_SD_ORDER_STATUS
- **Oggetti**: PROG ZNOVA_SD_ORDER_STATUS
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / basso
- **Revisione A-02**: confermato, 12/12/2026. Gli stati di VBAK, VBUK e VBUP si leggono dalla testata I_SalesDocument e dalla posizione I_SalesDocumentItem (gli stati stanno nelle tabelle di testata e di posizione): la mappa dei dieci campi è verificata.
- **Rettifica dopo la revisione di A-02**: nessun fatto del sistema smentisce il dossier; cambia solo la distribuzione dell'impegno fra i passi 1 e 2, a totale invariato.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite / assistenza clienti (SD-SLS): ordini degli ultimi p_days giorni (default 30) di un'organizzazione commerciale non ancora completati, con stato complessivo di elaborazione (GBSTK) e di consegna (LFSTK) e numero di posizioni aperte (GBSTA diverso da C). Intestazione: «customer service dashboard», 2011-05-20.
- **Chi la usa**: Customer service (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Lanciato a mano o da job (frequenza non letta).
- **Impatti**: Sola lettura. Se manca, il customer service perde la lista degli ordini in corso per stato; le tabelle VBUK e VBUP non sono più la fonte degli stati in S/4HANA, quindi la lista di oggi potrebbe già dare risultati incompleti (stati non riempiti: vedi Dubbi).

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_ORDER_STATUS, 51 righe, nessun include né FORM. PARAMETERS p_vkorg (obbligatorio, default 1000) e p_days (default 30); gv_from = sy-datum - p_days.

**Tabelle**: (1) SELECT vbeln, erdat, kunnr FROM vbak WHERE vkorg = @p_vkorg AND erdat >= @gv_from (r.18-22); (2) SELECT vbeln, gbstk, lfstk FROM vbuk FOR ALL ENTRIES IN @lt_orders (r.30-34); (3) SELECT vbeln, posnr, gbsta FROM vbup FOR ALL ENTRIES IN @lt_orders WHERE gbsta <> 'C' (r.37-42). Solo lettura.

**Logica**: se non ci sono ordini WRITE «No orders found» e RETURN; altrimenti per ogni ordine con stato complessivo diverso da C conta con REDUCE le posizioni aperte di lt_items e stampa con WRITE ordine, data, cliente, GBSTK, LFSTK, posizioni aperte (r.44-52).

**Interfaccia**: schermata di selezione e lista WRITE; nessun dynpro.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.87, passo SD di tipo PROG, parametri P_VKORG: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_ORDER_STATUS, 51 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL VBAK (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_SALESDOCUMENT
  - Dice: VBAK non è rilasciata; il successore indicato è I_SALESDOCUMENT.
  - Perché conta: Il C della lettura di VBAK; quick fix ATC segnalato.
- **CR** — Cloudification Repository / API_STATE, TABL VBUK e VBUP (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C1, C3) · successore: nessuno in API_STATE
  - Dice: VBUK e VBUP non sono rilasciate e non hanno un successore diretto; non sono nel dataset del ricercatore.
  - Perché conta: I due C senza quick fix si risolvono spostando gli stati sulle viste rilasciate di testata e posizione.
- **API_HUB** — DDLS I_SALESDOCUMENT e I_SALESDOCUMENTITEM (sorgente letto sul sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: I_SalesDocument contiene OverallSDProcessStatus e OverallDeliveryStatus (stati di testata); I_SalesDocumentItem contiene SDProcessStatus e DeliveryStatus (stati di posizione).
  - Perché conta: Coprono tutti i campi di VBAK, VBUK e VBUP letti dal report (verificati nei sorgenti delle viste).
- **SIMPLIFICATION_ITEM** — S4TWL - SD Simplified Data Models (nota 2267306 secondo il ricercatore; testo non letto; community https://community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099) · release: ID 2025 non verificato · successore: stati in VBAK/VBAP, LIKP/LIPS, VBRK
  - Dice: Gli stati di documento passano nelle tabelle di testata e posizione; VBUK e VBUP esistono ma non sono riempite alla creazione dell'ordine (Learning SAP).
  - Perché conta: Spiega perché VBUK e VBUP non sono più la fonte degli stati e perché gli stati si leggono dalle viste rilasciate di testata e posizione.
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
| PROG ZNOVA_SD_ORDER_STATUS | 19 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | SELECT SalesDocument, CreationDate, SoldToParty, OverallSDProcessStatus, OverallDeliveryStatus FROM I_SalesDocument WHERE SalesOrganization = p_vkorg AND CreationDate >= gv_from: unisce testata e stati in una sola lettura. |
| PROG ZNOVA_SD_ORDER_STATUS | 31 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Eliminare la SELECT su VBUK con FOR ALL ENTRIES: GBSTK e LFSTK diventano OverallSDProcessStatus e OverallDeliveryStatus della SELECT su I_SalesDocument. |
| PROG ZNOVA_SD_ORDER_STATUS | 38 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Sostituire la SELECT su VBUP con un conteggio su I_SalesDocumentItem (SDProcessStatus diverso da C) raggruppato per SalesDocument, oppure con una association dalla testata. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 2 «Search SELECT .. FOR ALL ENTRIES-clauses to be transformed» (r.30 e r.37, due messaggi): le SELECT con FOR ALL ENTRIES si possono unire con join.
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.50, tre messaggi, quick fix sì), SLIN «Strings without text elements are not translated: 'No orders found'» (r.25) e SLIN fusi orari (r.1, nota 481835).

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore, riletta dall'architetto A-02 sulla scheda e sul sorgente della vista.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-ERDAT | I_SalesDocument.CreationDate | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-KUNNR | I_SalesDocument.SoldToParty | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-VKORG | I_SalesDocument.SalesOrganization | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUK-VBELN | I_SalesDocument.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUK-GBSTK | I_SalesDocument.OverallSDProcessStatus | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUK-LFSTK | I_SalesDocument.OverallDeliveryStatus | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-VBELN | I_SalesDocumentItem.SalesDocument | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-POSNR | I_SalesDocumentItem.SalesDocumentItem | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBUP-GBSTA | I_SalesDocumentItem.SDProcessStatus | verificato | sorgente della vista (scheda), letta il 12/12/2026 |

## Ragionamento

**Fatti.** Report di sola lettura su tre tabelle SD: tre finding Clean Core di priorità 2 (VBAK con quick fix; VBUK e VBUP senza): livello C.

**Fonti.** VBAK → I_SalesDocument (C0/C1 RELEASED). VBUK e VBUP non hanno un successore in API_STATE ma la Simplification «SD Simplified Data Models» (nota 2267306 secondo il ricercatore, testo non letto) sposta gli stati nelle tabelle di testata e posizione; in I_SalesDocument e I_SalesDocumentItem gli elementi OverallSDProcessStatus, OverallDeliveryStatus, SDProcessStatus sono verificati nei sorgenti.

**Livello e strada.** A raggiungibile on-stack, mappa interamente verificata: tre SELECT diventano una o due su viste rilasciate. La lista WRITE richiede una interfaccia nuova per il livello A (D-CLASSIC-REPORT-UI). Nota funzionale: in S/4HANA VBUK e VBUP esistono ma non sono riempite alla creazione dell'ordine (Learning SAP), quindi la lista di oggi potrebbe leggere stati non aggiornati.

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack: gli stati complessivi e di posizione sono elementi di I_SalesDocument e I_SalesDocumentItem, la mappa è verificata. Il piano è corretto; l'impegno per passo diventa 0,5-1 / 1,5-2,5 / 0,5-1 giorni persona (totale 2,5-4,5 invariato; prima il passo 1 era 1-1,5 e il passo 2 era 1-2).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: viste rilasciate di testata e posizione e nuova interfaccia (livello A)

Le tre SELECT su VBAK, VBUK e VBUP diventano una SELECT su I_SALESDOCUMENT con gli stati complessivi e un conteggio su I_SALESDOCUMENTITEM; la lista WRITE si sostituisce con abap2UI5 o con un'app RAP.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocument e I_SalesDocumentItem sono rilasciate (C0 e C1) e contengono OverallSDProcessStatus, OverallDeliveryStatus e SDProcessStatus (verificati): ZNOVA_SD_ORDER_STATUS non avrebbe finding Clean Core, da misurare con l'ATC sul codice nuovo. |
| Impegno | 3 | Impegno medio (estimate): tre SELECT da riunire in viste rilasciate con conteggio delle posizioni aperte, interfaccia nuova al posto di WRITE, test sui valori di stato. |
| Rischio | 4 | Rischio basso (estimate): sola lettura e mappa verificata; il rischio è nei valori di stato (semantica uguale a GBSTK, LFSTK, GBSTA: ipotesi) e nel riempimento di VBUK e VBUP di oggi. |
| Impatto sul business | 4 | Ipotesi: il customer service ottiene la stessa lista degli ordini in corso e, se VBUK e VBUP oggi non sono riempite, anche stati più corretti. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta). |
| Sostenibilità negli upgrade | 5 | Le viste I_SALESDOCUMENT e I_SALESDOCUMENTITEM sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 78/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di VBAK, VBUK e VBUP con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_ORDER_STATUS (ripiego ammesso on-premise). Il livello B richiede solo di sostituire le tre SELECT con le viste rilasciate e di tenere la lista WRITE.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_ORDER_STATUS (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_ORDER_STATUS (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 4 | Ipotesi: il comportamento visibile di ZNOVA_SD_ORDER_STATUS non cambia; il rischio è nei campi di stato e nella semantica dei valori letti dalle viste. |
| Impatto sul business | 5 | Ipotesi: nessun cambio per chi usa ZNOVA_SD_ORDER_STATUS. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_ORDER_STATUS. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 76/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_ORDER_STATUS da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_ORDER_STATUS. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_ORDER_STATUS legge testata, stati e posizioni locali di S/4 (VBAK, VBUK, VBUP) per il customer service interno. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_ORDER_STATUS aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_ORDER_STATUS oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_ORDER_STATUS. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_ORDER_STATUS: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.87): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_ORDER_STATUS il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né ha confermato «Sales Order Fulfillment» (non trovata): nessuna app standard con parità verificata sulla lista degli ordini aperti per stato; il ritorno allo standard non si scrive, «non verificato».

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_ORDER_STATUS il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né ha confermato «Sales Order Fulfillment» (non trovata): nessuna app standard con parità verificata sulla lista degli ordini aperti per stato; il ritorno allo standard non si scrive, «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_ORDER_STATUS: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report; nessun punto di estensione Key User letto per VBAK, VBUK e VBUP.
- **Side-by-side su SAP BTP**: ZNOVA_SD_ORDER_STATUS: ZNOVA_SD_ORDER_STATUS legge testata, stati e posizioni locali di S/4 (VBAK, VBUK, VBUP) per il customer service interno. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_ORDER_STATUS non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la lettura degli stati d'ordine di ZNOVA_SD_ORDER_STATUS e la sua lista non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_ORDER_STATUS: VBAK, VBUK e VBUP hanno il successore rilasciato I_SALESDOCUMENT / I_SALESDOCUMENTITEM (gli stati sono elementi delle viste), quindi non c'è API classica da isolare.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_ORDER_STATUS; non è la prima scelta perché i successori rilasciati I_SALESDOCUMENT e I_SALESDOCUMENTITEM permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_ORDER_STATUS: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.87): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** e **D-ABAP-CLOUD-TARGET**. L'unità aspetta solo queste scelte comuni: entra nelle wave dopo di esse, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Se VBUK e VBUP sono riempite sul sistema: se non lo sono, la lista di oggi è già incompleta (Learning SAP: non riempite alla creazione ordine). Non verificato.
- Valori di stato delle viste rispetto a GBSTK, LFSTK, GBSTA: non letti.
- Numero di utenti e criticità del report non verificati; stato di abap2UI5 «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- ID del Simplification Item 2025 per VBUK/VBUP non verificato.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 2.5-4.5 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: media.
- **Da cosa dipende**: Report di 51 righe con tre SELECT (due FOR ALL ENTRIES) e un ciclo che conta le posizioni aperte: diventano una SELECT con LEFT OUTER JOIN e COUNT; una classe dati e una app abap2UI5, test double con tre casi sugli stati.
- **Sintesi del piano**: Una classe dati ZCL_NOVA_SD_ORDSTA_DATA legge testata, stati complessivi e posizioni aperte con una SELECT sola su I_SalesDocument e I_SalesDocumentItem; una app abap2UI5 ZCL_NOVA_SD_ORDSTA_APP sostituisce schermata di selezione e lista WRITE; parallelo e dismissione.
- Passo 1: Una SELECT su I_SalesDocument con conteggio delle posizioni aperte da I_SalesDocumentItem al posto di VBAK, VBUK e VBUP (0.5-1 giorni persona)
- Passo 2: App abap2UI5 con due parametri al posto di schermata di selezione e lista WRITE (1.5-2.5 giorni persona)
- Passo 3: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_ORDER_STATUS (0.5-1 giorni persona)
- **Punti aperti**:
  - Valori degli stati nelle viste rispetto a VBUK e VBUP non letti: da confermare con dati del sistema di test.
  - Non verificato se VBUK e VBUP sono riempite sul sistema: da controllare per capire se la lettura di oggi è affidabile.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Utenti e uso reale non noti.
