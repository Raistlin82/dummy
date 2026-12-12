# ZNOVA_SD_PRICING_REPORT — Valori di condizione per ordine (KONV)

- **Unità**: ZNOVA_SD_PRICING_REPORT
- **Oggetti**: PROG ZNOVA_SD_PRICING_REPORT
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / basso
- **Revisione A-02**: confermato, 12/12/2026. VBAK e KONV si leggono con I_SalesDocument e le viste PricingElement (C1 RELEASED, output di API_STATE ora archiviato): tutti i campi sono presenti. La mappa di KONV è corretta rispetto alla prima analisi: KNUMV non è un elemento PricingDocument delle viste, la chiave è SalesDocument.
- **Rettifica dopo la revisione di A-02**: la mappa di KONV è corretta: KNUMV non è un elemento «PricingDocument» delle viste PricingElement, la chiave è SalesDocument (join su SalesDocumentCondition); KPOSN diventa SalesDocumentItem e la posizione 000000 sta solo in I_SalesDocumentPricingElement; lo stato di rilascio delle tre viste PricingElement è riletto (C1 RELEASED) e il punto aperto è chiuso; KBETR diventa ConditionRateValue per percentuali e valori generici e ConditionRateAmount per i tassi in importo.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Controllo di gestione vendite (SD, pricing): per un insieme di ordini mostra i valori delle condizioni di un tipo (default PR00): posizione, tipo condizione, importo unitario (KBETR) e valore (KWERT), nella valuta dell'ordine. Intestazione: «condition values per sales order», 2009-03-12 per il sales controlling; 2016-11-02 aggiunto il filtro sul tipo di condizione.
- **Chi la usa**: Sales controlling (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Su richiesta del controlling, a mano o da job (frequenza non letta); p_max (default 200) limita gli ordini.
- **Impatti**: Sola lettura. Un errore di lettura delle condizioni darebbe valori sbagliati al controlling sui prezzi degli ordini; la lettura di KONV in un ciclo (una SELECT per ordine) è onerosa su molti ordini.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_PRICING_REPORT, 63 righe, nessun include né FORM. TABLES vbak; SELECT-OPTIONS s_vbeln, s_erdat; PARAMETERS p_kschl TYPE kscha (default PR00), p_max (default 200); tipo ty_cond (vbeln, kposn, kschl, kbetr, kwert, waerk).

**Tabelle**: (1) SELECT vbeln, knumv, waerk FROM vbak WHERE vbeln IN @s_vbeln AND erdat IN @s_erdat INTO TABLE @DATA(lt_orders) UP TO @p_max ROWS (r.31-36); (2) **in un LOOP**, per ogni ordine: SELECT kposn, kschl, kbetr, kwert FROM konv WHERE knumv = @ls_order-knumv AND kschl = @p_kschl INTO TABLE @DATA(lt_konv) (r.40-44: una SELECT per ordine). Solo lettura.

**Logica**: i risultati passano in gt_cond (r.46-54); a END-OF-SELECTION WRITE di ordine, posizione, tipo condizione, KBETR, KWERT con CURRENCY e valuta (r.59-64).

**Interfaccia**: schermata di selezione e lista WRITE.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.85, passo SD di tipo PROG, parametri P_MAX = 10: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_PRICING_REPORT, 63 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL VBAK (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_SALESDOCUMENT
  - Dice: VBAK non è rilasciata; il successore indicato è I_SALESDOCUMENT.
  - Perché conta: Il C della lettura di VBAK; quick fix ATC segnalato. KNUMV non è esposto dalla vista.
- **CR** — Cloudification Repository / API_STATE, TABL KONV (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED; dataset: C notToBeReleased · successore: I_SLSPRCGCONDITIONRECORD secondo API_STATE (condition record); funzionale: viste PricingElement
  - Dice: KONV non è rilasciata; il successore indicato da API_STATE è il condition record, mentre per i valori di condizione dei documenti il successore funzionale sono le viste PricingElement.
  - Perché conta: Spiega il C della lettura di KONV (r.41) e dice quale vista usare davvero: non quella indicata da API_STATE.
- **API_HUB** — DDLS I_SALESDOCUMENTPRICINGELEMENT, I_SALESDOCITEMPRICINGELEMENT, I_SALESORDERITEMPRICINGELEMENT (sorgenti letti sul sistema, 12/12/2026) · release: S4CORE 109 · stato: C1 RELEASED (letto); contratto #PUBLIC_LOCAL_API nel sorgente
  - Dice: Viste basate su I_PricingElement con ConditionType, ConditionRateValue, ConditionAmount, PricingDocument e posizione. L'output originale dello stato di rilascio non è tra i dati archiviati.
  - Perché conta: Sono il successore funzionale di KONV per i valori di condizione del documento; lo stato va riletto prima di fondarvi la decisione.
- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), blog SAP https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475; pre-check CL_S4_CHECKS_PRICING, nota 2188735 · release: ID 2025 non verificato · stato: KONV e PRCD_ELEMENTS: livello C notToBeReleased (dataset) · successore: PRCD_ELEMENTS (non rilasciata); viste PricingElement
  - Dice: I dati di pricing passano da KONV a PRCD_ELEMENTS; secondo Learning SAP KONV resta come struttura di comunicazione.
  - Perché conta: Spiega perché la lettura diretta di KONV non è la strada e che PRCD_ELEMENTS non è un successore rilasciato (livello C).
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
| PROG ZNOVA_SD_PRICING_REPORT | 32 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | Sostituire la SELECT su VBAK con I_SalesDocument (SalesDocument, TransactionCurrency, CreationDate); KNUMV non si legge più: le condizioni arrivano dall'associazione _PricingElement o dal join con la vista PricingElement. |
| PROG ZNOVA_SD_PRICING_REPORT | 41 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | Sostituire la SELECT su KONV nel ciclo con una SELECT sulla vista PricingElement rilasciata (ConditionType = p_kschl, ConditionRateValue, ConditionAmount) con join a I_SalesDocument, senza SELECT in un ciclo; non usare I_SlsPrcgConditionRecord (condition record, non pricing del documento). |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 «SELECT .. UP TO .. ROWS without ORDER BY found» (r.31, quick fix sì) e prio 3 «SELECT ... for (former) cluster table KONV without ORDER BY found» (r.40, quick fix sì): l'ordine non è garantito; si risolve con ORDER BY esplicito.
- prio 3 SLIN «Use the CURRENCY addition when specifying GS_COND-KBETR after WRITE [TO]» (r.63): KBETR scritto senza valuta; SLIN «Strings without text elements are not translated: 'Condition values'» (r.59) e SLIN fusi orari (r.1, nota 481835).

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore letta dall'architetto A-02 sul sistema.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-VBELN | I_SalesDocument.SalesDocument | verificato | sorgente della vista I_SalesDocument (DDLS) letto il 12/12/2026 |
| VBAK-WAERK/ERDAT | …TransactionCurrency/CreationDate | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| VBAK-KNUMV / KONV-KNUMV | SalesDocument (chiave delle viste PricingElement; nessun elemento PricingDocument) | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem; 000000 → I_SalesDocumentPricingElement | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-STUNR/ZAEHK | PricingProcedureStep/PricingProcedureCounter | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-KSCHL | ConditionType | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-KBETR | ConditionRateValue / ConditionRateAmount | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-KWERT | ConditionAmount | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-KINAK | ConditionInactiveReason | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |
| KONV-WAERS | ConditionCurrency / TransactionCurrency | verificato | sorgente di I_SalesDocItemPricingElement letto il 12/12/2026 |

## Ragionamento

**Fatti.** Report di sola lettura: due finding Clean Core di priorità 2 (VBAK con quick fix, KONV senza): livello C. La lettura di KONV avviene in un ciclo (una SELECT per ordine).

**Fonti.** KONV è NOT_RELEASED; API_STATE indica I_SlsPrcgConditionRecord, che però è il condition record (KONP/KONH) e non i valori di documento; il successore funzionale sono le viste PricingElement (C1 RELEASED, KSCHL, KBETR, KWERT verificati). KNUMV non è esposto da I_SalesDocument: si legge via _PricingElement (assenza verificata). La Simplification del pricing sposta KONV in PRCD_ELEMENTS (livello C, non rilasciata): ID 2025 non verificato.

**Livello e strada.** A raggiungibile on-stack, mappa interamente verificata (confirmed): due SELECT diventano una su viste rilasciate. La lista WRITE richiede una interfaccia nuova per il livello A (D-CLASSIC-REPORT-UI). Lo stato di rilascio delle tre viste PricingElement è riletto nella revisione (C1 RELEASED) e l'output è archiviato.

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack: VBAK + KONV si leggono con I_SalesDocument e le viste PricingElement (C1 RELEASED, output di API_STATE ora archiviato) e tutti i campi sono presenti. Correzioni: la mappa di KONV (chiave SalesDocument al posto di un PricingDocument inesistente, KPOSN → SalesDocumentItem, 000000 solo nella vista di testata, vedi sorgente di I_SalesDocItemPricingElement), lo stato di rilascio riletto e la scelta fra ConditionRateValue e ConditionRateAmount per KBETR. Impegno per passo 1-1,5 / 1,5-3 / 1-1,5 giorni persona, totale 3,5-6 invariato.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: una SELECT sulle viste PricingElement e nuova interfaccia (livello A)

La SELECT su VBAK e la SELECT in un ciclo su KONV diventano una SELECT sulle viste PricingElement rilasciate con join a I_SALESDOCUMENT; la lista WRITE si sostituisce con abap2UI5 o con un'app RAP per il controlling.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Le viste PricingElement (C1 RELEASED) coprono KSCHL, KBETR, KWERT e il documento; I_SalesDocument copre VBELN, WAERK, ERDAT: ZNOVA_SD_PRICING_REPORT non avrebbe finding Clean Core, da misurare con l'ATC sul codice nuovo. |
| Impegno | 3 | Impegno medio (estimate): una SELECT al posto di due, di cui una in un ciclo; scelta della vista PricingElement giusta, interfaccia nuova al posto di WRITE, test sui valori di condizione. |
| Rischio | 4 | Rischio basso (estimate): sola lettura e mappa verificata; il rischio è nella semantica di KBETR contro ConditionRateValue per i tassi in importo e nella vista scelta. |
| Impatto sul business | 4 | Ipotesi: il controlling ottiene gli stessi valori di condizione per ordine; l'ordinamento e il tempo di risposta migliorano senza la SELECT in un ciclo. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla scelta della vista PricingElement di testata o di posizione (lo stato di rilascio è riletto: C1 RELEASED). |
| Sostenibilità negli upgrade | 5 | Le viste le viste PricingElement e I_SALESDOCUMENT sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 78/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di VBAK e KONV con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_PRICING_REPORT (ripiego ammesso on-premise). Il livello B richiede solo di sostituire le SELECT con le viste rilasciate e di tenere la lista WRITE.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_PRICING_REPORT (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_PRICING_REPORT (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 4 | Ipotesi: il comportamento visibile di ZNOVA_SD_PRICING_REPORT non cambia; il rischio è nei campi di stato e nella semantica dei valori letti dalle viste. |
| Impatto sul business | 5 | Ipotesi: nessun cambio per chi usa ZNOVA_SD_PRICING_REPORT. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_PRICING_REPORT. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 76/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_PRICING_REPORT da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_PRICING_REPORT. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_PRICING_REPORT legge ordini e condizioni di pricing locali di S/4 (VBAK, KONV) per il controlling interno; il pricing vive nel sistema ERP. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_PRICING_REPORT aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_PRICING_REPORT oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_PRICING_REPORT. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_PRICING_REPORT: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.85): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_PRICING_REPORT non è stata confermata alcuna app standard che mostri i valori di condizione per ordine con parità verificata (il ricercatore non ha trovato «Manage Sales Orders» né una app di analisi pricing): il ritorno allo standard non si scrive, «non verificato».

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_PRICING_REPORT non è stata confermata alcuna app standard che mostri i valori di condizione per ordine con parità verificata (il ricercatore non ha trovato «Manage Sales Orders» né una app di analisi pricing): il ritorno allo standard non si scrive, «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_PRICING_REPORT: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report; nessun punto di estensione Key User letto per VBAK e KONV.
- **Side-by-side su SAP BTP**: ZNOVA_SD_PRICING_REPORT: ZNOVA_SD_PRICING_REPORT legge ordini e condizioni di pricing locali di S/4 (VBAK, KONV) per il controlling interno; il pricing vive nel sistema ERP. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_PRICING_REPORT non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la lettura dei valori di condizione di ZNOVA_SD_PRICING_REPORT e la lista per il controlling non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_PRICING_REPORT: VBAK e KONV hanno successori rilasciati (I_SALESDOCUMENT e le viste PricingElement), quindi non c'è API classica da isolare in un wrapper.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_PRICING_REPORT; non è la prima scelta perché i successori rilasciati le viste PricingElement e I_SALESDOCUMENT permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_PRICING_REPORT: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.85): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** e **D-ABAP-CLOUD-TARGET**. L'unità aspetta solo queste scelte comuni: entra nelle wave dopo di esse, non è un caso singolo. Va coordinata con ZNOVA_OB_KONV_FIX_2014 (UPDATE KONV, unità di altri gruppi): quella scrive KONV e non ha un successore di scrittura; questa è di sola lettura.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Stato di rilascio delle viste PricingElement: «letto» ma output originale non archiviato (solo sorgenti DDLS): rileggere con API_STATE.
- Semantica di KBETR contro ConditionRateValue/ConditionRateAmount: verificato il nome, non il comportamento per i tassi in importo.
- Il report limita a p_max ordini con UP TO ROWS senza ORDER BY: l'insieme è arbitrario se gli ordini sono di più.
- Numero di utenti e criticità non verificati; stato di abap2UI5 «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- ID del Simplification Item 2025 sul pricing non verificato.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- KBETR: la scelta fra ConditionRateValue e ConditionRateAmount per i tassi in importo si conferma confrontando con KONV su dati reali.

## Stima dell'impegno

- **Intervallo**: 3.5-6 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: media.
- **Da cosa dipende**: Report di 63 righe con una SELECT di testata e una SELECT su KONV dentro un ciclo; diventano due letture sulle viste di pricing e testata con la chiave SalesDocument al posto di KNUMV, una app abap2UI5 con due intervalli e un filtro; lo stato di rilascio delle viste di pricing è riletto (C1 RELEASED) e la scelta fra tasso di valore e tasso in importo si confronta con KONV.
- **Sintesi del piano**: Una classe dati ZCL_NOVA_SD_PRCREP_DATA legge gli ordini (con il limite) e poi le condizioni dalle viste PricingElement rilasciate, sia di posizione sia di testata; una app abap2UI5 ZCL_NOVA_SD_PRCREP_APP sostituisce selezione e lista WRITE; parallelo e dismissione.
- Passo 1: Letture su I_SalesDocument e sulle viste PricingElement al posto della SELECT di testata e della SELECT su KONV nel ciclo (1-1.5 giorni persona)
- Passo 2: App abap2UI5 con due intervalli e il tipo di condizione al posto di selezione e lista WRITE (1.5-3 giorni persona)
- Passo 3: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_PRICING_REPORT (1-1.5 giorni persona)
- **Punti aperti**:
  - Stato di rilascio delle viste PricingElement riletto con API_STATE nella revisione (C1 RELEASED; il sorgente DDLS ha contratto di API locale pubblica): chiuso.
  - Tipi di ConditionRateValue e ConditionAmount non letti: il confronto con KBETR e KWERT dice se le decimali coincidono.
  - Semantica di ConditionRateValue per i tassi in importo, dove esiste ConditionRateAmount: non verificata.
  - Non letto l'ID del Simplification Item 2025 sul pricing (KONV verso PRCD_ELEMENTS); la nota 2188735 non è stata letta.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Utenti e uso reale non noti.
