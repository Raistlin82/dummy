# Dossier — unità ZCL_NOVA_SD_PRICING — Condizioni di prezzo e valore netto di un ordine

- **Unità**: ZCL_NOVA_SD_PRICING
- **Oggetti** (TYPE NAME, livello di partenza, stato nel registro): CLAS ZCL_NOVA_SD_PRICING (C, TO_ADAPT); INTF ZIF_NOVA_SD_PRICING (A, NO_CHANGE)
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile DOPO la revisione di A-02**: C → A (confermato)
- **Strada dopo la revisione**: adeguamento sullo stack a livello A
- **Impegno e rischio** (ipotesi qualitative dell'estimate): basso / basso
- **Revisione A-02**: confermata; JOIN VBAK–KONV → I_SalesDocItemPricingElement + I_SalesDocumentPricingElement (C1 RELEASED): tutti i campi (SalesDocument, SalesDocumentItem, ConditionType, ConditionAmount, ConditionInactiveReason) presenti; KINAK = ConditionInactiveReason (iniziale = attiva) è lo stesso campo del pricing element. (12/12/2026)
- **Fonti**: letture in sola lettura sul sistema S4H del 12/12/2026 (ATC Z_CLEAN_CORE, API Release State, DDLS, where-used, sorgenti locali) e ricerca del ricercatore; estimate docs/program/estimate/ZNOVA_SD.md.

## Analisi funzionale

Calcola le condizioni di prezzo di un ordine di vendita (tipo di condizione e importo per posizione, solo condizioni attive) e il valore netto come somma degli importi. È la classe «viva» del pricing del package: secondo l'estimate sostituisce dal 2017 ZCL_NOVA_OB_OLD_PRICING (package ZNOVA_OBSOLETE, nessun chiamante statico); la dichiarazione è nel sorgente di quella classe, che questo dossier non ha riletto.

Chi la usa: nessun chiamante statico (where-used); chi la chiama dinamicamente non è verificato. Quando: non letto (nessun dato d'uso: SCMON/SUSG non attivi). Impatti: l'interfaccia ZIF_NOVA_SD_PRICING (get_conditions, get_net_value) è l'unico punto di contatto; i tipi ty_condition usano gli elementi di dati KPOSN, KSCHA, KWERT, VBELN_VA, il cui stato di rilascio non è stato letto.

## Codice e where-used

- **Struttura**: CLAS ZCL_NOVA_SD_PRICING (26 righe lette): implementa ZIF_NOVA_SD_PRICING con due metodi.
- **Struttura**: INTF ZIF_NOVA_SD_PRICING (17 righe lette): tipi ty_condition (KPOSN, KSCHL, KWERT) e ty_conditions, metodi get_conditions e get_net_value.
- **Tabelle SAP**: Letta: VBAK (testata) e KONV (condizioni) con JOIN su KNUMV, filtro KINAK = spazio, campi KPOSN, KSCHL, KWERT. Nessuna scrittura.
- **Chiamate**: Nessuna chiamata a funzioni o classi SAP; get_net_value richiama get_conditions e somma KWERT su tutte le righe (senza distinguere tipo di condizione né valuta: comportamento da conservare).
- **Dipendenze**: ZIF_NOVA_SD_PRICING (stesso package). Nessuna dipendenza verso ZNOVA.
- **Chiamanti (where-used)**: Nessun chiamante statico (where-used statico). L'interfaccia è referenziata solo dalla classe.
- **Righe lette**: 43 (copia locale in .nova-work/abap/ZNOVA_SD, lettura del 12/12/2026)

Oggetti SAP usati e stato di rilascio:

| Oggetto | Uso | Stato di rilascio | Successore | Fonte |
|---|---|---|---|---|
| TABL VBAK | SELECT in JOIN (testata, KNUMV) | NOT_RELEASED | I_SalesDocument | API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. KNUMV non è esposto dalla vista: il pricing si legge dall'associazione _PricingElement |
| TABL KONV | SELECT in JOIN (KPOSN, KSCHL, KWERT, filtro KINAK) | NOT_RELEASED | I_SalesDocItemPricingElement / I_SalesDocumentPricingElement | API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD); dataset Cloudification Repository: C notToBeReleased; DDLS delle viste lette il 12/12/2026. I_SLSPRCGCONDITIONRECORD è il condition record (master data), non il valore del documento: il successore funzionale sono le viste PricingElement |

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella di oggi al successore rilasciato, riconfermata dall'architetto A-02 sui DDLS letti sul sistema (revisione del 12/12/2026).

| Campo di oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| VBAK-VBELN | I_SalesDocItemPricingElement.SalesDocument / I_SalesDocumentPricingElement.SalesDocument | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| VBAK-KNUMV | — non esposto (non serve più) | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KONV-KPOSN | I_SalesDocItemPricingElement.SalesDocumentItem (posizioni); testata = vista di testata (item 000000) | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KONV-KSCHL | …ConditionType | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KONV-KWERT | …ConditionAmount | verificato (scheda) | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |
| KONV-KINAK | …ConditionInactiveReason (iniziale = attiva) | nome verificato, semantica ipotesi | DDLS letto sul sistema il 12/12/2026 (mappa della scheda, riconfermata da A-02) |

## Cosa dice SAP

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP Community ba-p/14186130 del 26/08/2025 · letto il 12/12/2026. Estratto: Il check «Usage of APIs» legge il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica B, warning = C, error = D (nessuna API con successore). Testo della nota non letto (me.sap.com non accessibile). Perché conta: Fissa la regola che trasforma i finding ATC dell'unità in livello di partenza.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · letto il 12/12/2026. Estratto: Livello A = oggetti rilasciati / ABAP Cloud; livello B = API classiche (nota 3578329, testo non letto); livello C = interne o condizionate; livello D = nessuna API. Per i report e le UI classiche i successori sono app Fiori (RAP) e application job. Perché conta: Dà la scala dei livelli usata per le opzioni A e B dell'unità.
- **CR** — API Release State del sistema S4H, TABL VBAK · stato: NOT_RELEASED · successore: I_SalesDocument · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED), 12/12/2026. KNUMV non è esposto dalla vista: il pricing si legge dall'associazione _PricingElement Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_PRICING: decide il livello di partenza e la sostituzione.
- **CR** — API Release State del sistema S4H, TABL KONV · stato: NOT_RELEASED · successore: I_SalesDocItemPricingElement / I_SalesDocumentPricingElement · letto il 12/12/2026. Estratto: API_STATE sistema S4H (C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD); dataset Cloudification Repository: C notToBeReleased; DDLS delle viste lette il 12/12/2026. I_SLSPRCGCONDITIONRECORD è il condition record (master data), non il valore del documento: il successore funzionale sono le viste PricingElement Perché conta: Stato di rilascio di un oggetto usato da ZCL_NOVA_SD_PRICING: decide il livello di partenza e la sostituzione.
- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), pre-check CL_S4_CHECKS_PRICING, nota 2188735; community.sap.com …/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 · stato: KONV C notToBeReleased (dataset) · successore: PRCD_ELEMENTS (non rilasciata); viste PricingElement rilasciate · letto il 12/12/2026. Estratto: KONV è sostituita nel modello dati semplificato; il Learning SAP aggiunge che KONV resta come struttura di comunicazione. ID del Simplification Item 2025 non verificato (PDF SIMPL_OP2025 non letto). Perché conta: Spiega perché la lettura di KONV è C e perché il successore non è la stessa tabella.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output originale in docs/program/research/atc-ZNOVA_SD.json). Altri check non Clean Core: uno (SLIN «Prerequisites for the extended program check», priorità 3, configurazione fusi orari del sistema), non conteggiato.

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 12 | FROM vbak AS h | vista rilasciata al posto di VBAK: I_SalesDocument / viste PricingElement |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 13 | INNER JOIN konv AS c ON c~knumv = h~knumv | viste PricingElement (I_SalesDocItemPricingElement, I_SalesDocumentPricingElement) |

## Ragionamento

Fatti: la classe legge VBAK e KONV con una JOIN; API_STATE dà entrambe NOT_RELEASED, con successori CDS; l'ATC classifica i due accessi C (priorità 2) e non offre quick fix. Il livello di partenza dell'unità è C (l'interfaccia ZIF_NOVA_SD_PRICING non ha finding, A).

Dalle fonti: le viste I_SalesDocItemPricingElement e I_SalesDocumentPricingElement (DDLS letti, stato di rilascio sul sistema) espongono ConditionType, ConditionAmount, ConditionInactiveReason e la chiave SalesDocument. Il successore che API_STATE indica per KONV (I_SLSPRCGCONDITIONRECORD) è un condition record, quindi non va usato.

Conclusione: A raggiungibile sullo stack con sole letture da viste rilasciate; nessuna estensione su BTP. «to_confirm» perché la semantica di ConditionInactiveReason rispetto a KINAK e la copertura delle condizioni di testata sono ipotesi non verificate sul sistema. Strada adeguamento on-stack a livello A come da DECISION_MATRIX (estimate): la classe va adeguata, non ritirata.

**Giudizio di A-02 (12/12/2026)**: confermata. Il JOIN VBAK–KONV passa alle viste I_SalesDocItemPricingElement e I_SalesDocumentPricingElement (rilasciate, C1): SalesDocument, SalesDocumentItem, ConditionType, ConditionAmount e ConditionInactiveReason sono presenti, e KINAK corrisponde a ConditionInactiveReason (iniziale = condizione attiva). Lo stato di rilascio delle viste è stato riletto sul sistema; stato di destinazione confermato. Piano corretto in un punto di testo; impegno invariato (1–2 giorni persona). Rettifica dopo la revisione di A-02: KNUMV non è un elemento delle viste PricingElement e non esiste un elemento «PricingDocument»: la chiave del documento è SalesDocument (la vista unisce da sola per il documento di condizione), e la posizione 000000 compare solo nella vista di testata.

- Stima (CR_ESTIMATE): l'impegno è 1–2 giorni persona con confidenza media; il piano passo per passo è nella scheda (campo implementation) e nella sezione «Stima dell'impegno».

## Opzioni

Punteggi da 1 a 5 (5 il migliore), nessun peso; ogni punteggio ha la fonte o il fatto che lo giustifica, altrimenti «ipotesi».

### Sullo stack, livello A: viste e API rilasciate

Viste rilasciate al posto di VBAK/KONV, interfaccia invariata.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | le viste PricingElement e I_SalesDocument hanno C1=RELEASED (stato di rilascio letto sul sistema; DDLS con contratto PUBLIC_LOCAL_API) |
| Impegno | 4 | classe di 26 righe, due metodi, nessun quick fix ATC: sostituzione manuale (estimate: impegno basso) |
| Rischio | 4 | estimate: rischio basso; semantica KINAK e condizioni di testata sono ipotesi da provare con un test |
| Impatto sul business | 4 | nessun chiamante statico (where-used); chiamanti dinamici non visibili |
| Dipendenze e prerequisiti | 3 | D-ABAP-CLOUD-TARGET (decisione comune, aperta): package di destinazione e language version non ancora scelti |
| Sostenibilità negli upgrade | 5 | successori rilasciati con contratto pubblico (DDLS letti) |
| Costo | 4 | ipotesi: impegno basso, un solo passo di codice |

### Side-by-side su SAP BTP (ABAP environment o CAP su Cloud Foundry/Kyma)

Non conviene: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → sullo stack).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | ipotesi: il codice nuovo nascerebbe su BTP con API rilasciate, ma il calcolo delle condizioni di ZCL_NOVA_SD_PRICING resterebbe appoggiato a dati locali S/4 |
| Impegno | 1 | ipotesi: richiede un progetto BTP, una destinazione verso S4H e servizi rilasciati che in questa simulazione non esistono (estimate, riga side-by-side) |
| Rischio | 2 | ipotesi: latenza e consistenza fra due sistemi per un accesso che oggi è locale |
| Impatto sul business | 2 | ipotesi: nessun requisito indipendente (utenti non SAP, ciclo di rilascio autonomo) letto per ZCL_NOVA_SD_PRICING |
| Dipendenze e prerequisiti | 1 | ipotesi: destinazione verso S4H, sottoscrizione BTP e API rilasciate da verificare (non lette) |
| Sostenibilità negli upgrade | 3 | ipotesi: dipende dal ciclo di rilascio delle API usate |
| Costo | 1 | ipotesi: costo di piattaforma e di sviluppo maggiore dell'adeguamento sul posto |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risultasse nullo; oggi nessun segnale di non uso letto. Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata (app, transazione o processo verificati nelle fonti): non punteggiato.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard SAP verificata che copra il calcolo delle condizioni d'ordine: il ricercatore non ha confermato nessuna app per il calcolo del prezzo d'ordine (ZCL_NOVA_SD_PRICING) (ricerca fino alla settima tornata); senza una funzione verificata il ritorno allo standard non si punteggia. In due tempi: prima si adotta lo standard, poi ZCL_NOVA_SD_PRICING va al decommissioning.
- **Key User extensibility**: Non applicabile a ZCL_NOVA_SD_PRICING: non è un'estensione di campo, UI o form di un'app standard ma logica dati; nessun punto di estensione Key User letto.
- **Ibrido (HYBRID)**: Nessuna divisione di responsabilità fra una parte transazionale sullo stack e una side-by-side: ZCL_NOVA_SD_PRICING è una sola logica sui dati locali (VBAK e KONV).
- **Wrapper**: Non serve: per VBAK e KONV esiste un successore rilasciato (I_SalesDocItemPricingElement e I_SalesDocumentPricingElement), quindi nessun wrapper intorno a un'API non rilasciata.
- **Livello B**: Non raggiungibile con la lettura diretta di VBAK e KONV: l'ATC la classifica C (priorità 2) e non esiste un'API classica che la sostituisca; B non è un ripiego per questa unità, e A è raggiungibile con I_SalesDocItemPricingElement e I_SalesDocumentPricingElement.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_SD_PRICING: l'assenza di chiamanti statici è normale per questo perimetro (il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico che il where-used non vede), le versioni (una sola per oggetto) non sono un segnale e SCMON/SUSG non sono attivi (rilievo d'uso del 3/12/2026). Candidato alla verifica nel programma di decommissioning solo se emergessero prove d'uso nullo; nessun punteggio.

## Decisione comune

D-ABAP-CLOUD-TARGET: l'unità entra in wave dopo la scelta del package ABAP Cloud di destinazione e della language version; nessun'altra decisione comune.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Semantica di ConditionInactiveReason rispetto a KINAK e copertura delle condizioni di testata (KPOSN 000000) con la vista di testata — per verificare: Verificare in ADT sul sistema e coprire con un test unitario su un ordine reale prima di chiudere il livello A.
- Stato di rilascio degli elementi di dati KPOSN, KSCHA, KWERT, VBELN_VA usati nei tipi pubblici — per verificare: Leggere l'API Release State di ciascun elemento di dati prima della riscrittura; sostituire con i tipi delle viste se non rilasciati.
- Chiamanti dinamici/esterni della classe: servono SCMON/SUSG o il log di esecuzione (non attivi). — per verificare: SCMON/SUSG attivi per un periodo, oppure log di esecuzione dei job e delle chiamate.
- Release esatta del Cloudification Repository: il dataset non dichiara la release (proxy on_premise/private_cloud); serve il confronto con S4CORE 109 / SAP_BASIS 816. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Stato della nota 3627152 sul sistema e testo delle note 3627152, 3578329: non letti. — per verificare: Confronto con il Cloudification Repository della release S4CORE 109 / SAP_BASIS 816 e stato della nota 3627152 con SNOTE.
- Confronto con un oggetto SAP clonato: nessun indizio di clonazione per questa unità (clones.md: cloneOf vuoto, cloneSimilarity 0; confronto solo su 7 originali candidati).

## Stima dell'impegno

- Impegno: 1–2 giorni persona (somma dei passi del piano), confidenza media.
- Da cosa dipende: D-ABAP-CLOUD-TARGET. Dopo D-ABAP-CLOUD-TARGET. Prima si cambia la classe (passo 1) e l'interfaccia (passo 2) nel package classico, con i test; poi un solo trasporto verso il package cloud (passo 3). Può viaggiare nella stessa wave di ZNOVA_SD_RFC, che legge le stesse viste.
- Livello obiettivo: A (scelta primaria della scheda).
- Sintesi del piano: Il JOIN VBAK–KONV diventa due SELECT sulle viste PricingElement rilasciate (posizioni e testata); i tipi pubblici di ZIF_NOVA_SD_PRICING passano a elementi di viste rilasciate; la classe si trasferisce nel package cloud. Le firme dei metodi restano come sono.

Passi:
- Passo 1: get_conditions: due SELECT sulle viste PricingElement al posto del JOIN VBAK–KONV — 0.5–1 giorni persona. un metodo di 6 righe con due SELECT, la mappa di 6 campi, tre test (due unitari con doppi e un confronto su un ordine reale) e la lettura delle viste in ADT
- Passo 2: ZIF_NOVA_SD_PRICING: tipi di ty_condition e dei parametri da elementi di viste rilasciate — 0.25–0.5 giorni persona. interfaccia di 14 righe con quattro tipi da cambiare, nessuna logica; il tempo va nella verifica di sintassi e nell'eventuale lettura dello stato di rilascio degli elementi di dati
- Passo 3 (organizzativo): Spostare CLAS ZCL_NOVA_SD_PRICING nel package ABAP Cloud e provare il livello A con l'ATC — 0.25–0.5 giorni persona. trasferimento e ATC di un solo oggetto, senza modifiche al codice; il tempo dipende dalla coda dei trasporti

Punti aperti:
- Stato di rilascio degli elementi di dati KPOSN, KSCHA, KWERT, VBELN_VA: non letto; se rilasciati il passo 2 cade
- Sintassi del codice proposto (literal 000000 nella lista della SELECT, APPENDING CORRESPONDING): da verificare in ADT, non c'è sistema in questa analisi
- DCL delle viste PricingElement: non letto, effetto sui diritti di chi chiama
- Tipi e lunghezze delle colonne delle viste dichiarati dai nomi dei DDLS; non letti dal dizionario del sistema
