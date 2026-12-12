# Dossier — unità ZNOVA_OB_KONV_FIX_2014

- **Unità**: ZNOVA_OB_KONV_FIX_2014
- **Oggetti**: PROG ZNOVA_OB_KONV_FIX_2014
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: D → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Correttivo una tantum del 2014 (dichiarato dal sorgente). Se servisse: KBETR → ConditionRateAmount o ConditionRateRatio di I_SalesOrderItemPrcgElmntTP (update con features: instance) solo per ordini di vendita.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

> Rettifica dopo la revisione di A-02: (1) la mappa di KONV è corretta: KNUMV → SalesDocument (non esiste un elemento PricingDocument), KPOSN → SalesDocumentItem, posizione 000000 solo in I_SalesDocumentPricingElement; (2) la scrittura rilasciata per le condizioni d'ordine esiste: I_SalesOrderItemPrcgElmntTP (C1 rilasciata, entità figlia di I_SalesOrderTP) espone update e delete con features: instance, e ConditionRateAmount, ConditionRateRatio e ConditionCurrency sono modificabili (review/BDEF-R_SALESORDERTP.txt r.464-478); vale solo per le condizioni di ordini di vendita, per il KNUMV di fatture non c'è una scrittura rilasciata. Il «successore di scrittura non letto» del dossier è quindi chiuso.

## Analisi funzionale

- **Processo di business**: Correzione una tantum della condizione di trasporto (default ZFRA) dopo il caricamento prezzi errato di marzo 2014 (ticket 2014-0311, dal commento del sorgente): UPDATE diretto di KONV-KBETR per documento di pricing (KNUMV) e tipo condizione, con casella P_UPD che per default non aggiorna.
- **Chi la usa**: Segnale di non uso dichiarato dal sorgente: «One-off». Utenti e owner di business non letti.
- **Quando**: Una sola volta nel 2014, secondo il commento; nessuna evidenza di esecuzioni successive (dati d'uso non letti).
- **Impatti**: Scrive direttamente su una tabella SAP (D): se rieseguito su un sistema S/4HANA l'effetto sui dati di pricing non è letto. Ipotesi dell'analista, da verificare (non è un'affermazione del ricercatore): in S/4HANA KONV è una struttura di comunicazione e i dati di pricing sono in PRCD_ELEMENTS, quindi l'UPDATE potrebbe non avere più l'effetto atteso.

## Codice e where-used

**Struttura** (PROG ZNOVA_OB_KONV_FIX_2014, 21 righe): PARAMETERS P_KNUMV (obbligatorio), P_KSCHL (ZFRA), P_KBETR, P_UPD (casella, default spazio); se P_UPD è attivo: UPDATE konv SET kbetr = p_kbetr WHERE knumv = p_knumv AND kschl = p_kschl (r.16-18), WRITE di SY-DBCNT, COMMIT WORK (r.19-20).

**Tabelle scritte**: KONV (campo KBETR). **Lette**: nessuna. **Chiamate**: nessuna. **Interfaccia**: schermata di selezione e WRITE. **Controllo di sintassi** (syntax-ZNOVA_OB_KONV_FIX_2014.txt): nessun errore. **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

- **Righe lette**: 21
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL KONV | UPDATE konv SET kbetr (r.16) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED; dataset: C notToBeReleased | I_SLSPRCGCONDITIONRECORD (condition record, non il valore del documento) | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset — nessun conflitto; nessun successore di scrittura letto |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SALESDOCITEMPRICINGELEMENT.SalesDocument | verificato (lettura) |
| KONV-KSCHL | I_SALESDOCITEMPRICINGELEMENT.ConditionType | verificato (lettura) |
| KONV-KBETR | I_SALESDOCITEMPRICINGELEMENT.ConditionRateValue | verificato in lettura; UPDATE KONV SET KBETR: nessun successore di scrittura letto (gap) |

**Mappa campo per campo corretta dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SalesDocItemPricingElement.SalesDocument | la vista unisce per SalesDocumentCondition: la chiave è SalesDocument, non esiste un elemento PricingDocument (review/DDLS-I_SALESDOCITEMPRICINGELEMENT.txt r.26-36) |
| KONV-KPOSN | SalesDocumentItem (r.38) | la posizione 000000 (testata) è solo in I_SalesDocumentPricingElement (r.28 della vista di testata) |
| KONV-KSCHL | ConditionType | verificato |
| KONV-KBETR | ConditionRateValue (r.52) / ConditionRateAmount (r.109) | verificato |
| KONV-KWERT | ConditionAmount (r.79) | verificato |
| KONV-KINAK | ConditionInactiveReason (r.86; iniziale = attiva) | verificato |
| UPDATE KONV SET KBETR (scrittura) | I_SalesOrderItemPrcgElmntTP.ConditionRateAmount / ConditionRateRatio (EML update, features: instance) | solo ordini di vendita; l'UPDATE originale è per KNUMV senza numero ordine: serve prima il documento (SalesDocument) da I_SalesDocumentPricingElement |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), pre-check CL_S4_CHECKS_PRICING, nota 2188735: community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 · letto il 2026-12-12. Dice: I dati di pricing sono in PRCD_ELEMENTS; KONV e PRCD_ELEMENTS sono C notToBeReleased (dataset); SAP Learning: KONV resta come struttura di comunicazione. ID 2025 non verificato. Perché conta: Le letture e gli UPDATE su KONV non sono il modo rilasciato di accedere alle condizioni del documento.
- **CR** — Cloudification Repository / API Release State, KONV; ricerca sui successori di scrittura · stato: C1 NOT_TO_BE_RELEASED -> I_SLSPRCGCONDITIONRECORD · successore: I_SLSPRCGCONDITIONRECORD (sola lettura) · letto il 2026-12-12. Dice: I successori letti per KONV sono di sola lettura; il ricercatore non ha trovato un successore di scrittura per i dati di pricing del documento. Perché conta: Il livello D (UPDATE su tabella SAP) non ha una strada di adeguamento verificata.
- **API_HUB** — I_SALESORDERTP (BDEF, SD-SLS-API), dataset on_premise, sesta tornata · stato: A released · letto il 2026-12-12. Dice: Business object rilasciato; campi e azioni modificabili non letti (la BDEF non è esposta dallo strumento). Perché conta: Sarebbe il candidato per una scrittura rilasciata, ma non è provato che permetta di cambiare il valore di una condizione.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | 1 | no | UPDATE konv (r.16) vietato in ABAP Cloud; nessun successore di scrittura verificato: strada ritiro. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_OB_KONV_FIX_2014 | 16 | Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | no | Ritiro del correttivo; se servisse ancora, EML sul business object rilasciato dopo lettura della BDEF. |

1 finding Clean Core (priorità 1 = D), 2 di altri check (SLIN fusi orari, testo non traducibile). Controllo di sintassi: nessun errore. Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) il commento dichiara «One-off» per la correzione dopo il caricamento prezzi errato di marzo 2014 (ticket 2014-0311): segnale di non uso dichiarato, non prova; (2) l'ATC dà D (prio 1) per UPDATE su KONV (r.16), la sintassi non ha errori; (3) nessun successore di scrittura per KONV-KBETR è stato letto; (4) nessun chiamante statico (normale nel perimetro, non è un segnale). Con un livello D senza strada di adeguamento verificata, e un correttivo dichiarato una tantum, la matrice dà il ritiro come strada primaria: ANY_TO_REMOVED, candidata alla verifica nel programma di decommissioning (decisioni D-OBSOLETE-DECOM e D-WRITE-API: la seconda raccomanda il ritiro per i correttivi una tantum). Il livello A con scrittura rilasciata resta un'alternativa solo se l'uso fosse confermato.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Correttivo una tantum del 2014 (dichiarato dal sorgente). Se servisse: KBETR → ConditionRateAmount o ConditionRateRatio di I_SalesOrderItemPrcgElmntTP (update con features: instance) solo per ordini di vendita. Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning: correttivo una tantum del 2014 dichiarato dal sorgente. Non è una prova: i dati d'uso non sono stati letti.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Solo se l'uso fosse confermato: scrittura rilasciata (EML) su un business object rilasciato; campi e azioni modificabili non letti.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 2 | Ipotesi: nessun successore di scrittura per KONV-KBETR letto; I_SALESORDERTP è released A ma i campi modificabili non sono noti (sesta tornata): A non dimostrato. |
| Impegno | 1 | Ipotesi: serve leggere la BDEF e riprogettare l'UPDATE come azione sul documento ordine; impegno alto. |
| Rischio | 1 | Fatto: scrittura su dati di pricing di documenti; ipotesi: rischio alto di effetti collaterali sui documenti. |
| Impatto sul business | 1 | Fatto: correttivo dichiarato una tantum nel 2014; nessun beneficio di business letto. |
| Dipendenze e prerequisiti | 2 | Fatto: dipende dalla decisione D-WRITE-API (scritture dirette) e da D-OBSOLETE-DECOM. |
| Sostenibilità negli upgrade | 3 | Ipotesi: un business object rilasciato è stabile negli upgrade; non verificato per questo campo. |
| Costo | 1 | Ipotesi: costo alto per un correttivo dichiarato una tantum. |

Pro:
- livello A solo se esistesse la scrittura rilasciata

Contro:
- successore di scrittura non verificato
- sproporzionato rispetto a un one-off

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZNOVA_OB_EDI_EXPORT su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZNOVA_OB_EDI_EXPORT senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZNOVA_OB_EDI_EXPORT. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZNOVA_OB_EDI_EXPORT. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZNOVA_OB_EDI_EXPORT. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZNOVA_OB_EDI_EXPORT. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZNOVA_OB_EDI_EXPORT. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_KONV_FIX_2014: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_KONV_FIX_2014: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_KONV_FIX_2014: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca. D-WRITE-API (strategia per le scritture dirette sui dati SAP) elenca l'unità: la sua raccomandazione è il ritiro dei correttivi una tantum.

Collegamento alle decisioni comuni: questa unità attende «Come si sostituiscono le scritture dirette sui dati SAP», «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Successore di scrittura per KONV-KBETR: non letto (I_SALESORDERTP released A ma BDEF non esposta dallo strumento). — Lettura della BDEF in ADT, solo se la verifica d'uso mostra uso.
- Comportamento a runtime dell'UPDATE su KONV in S/4HANA 2025: non letto; l'effetto «nessun effetto sui dati» è un'ipotesi dell'analista. — Prova in un sistema di test o lettura della nota 2188735 e della Simplification List 2025.
- ID del Simplification Item 2025 per KONV: non verificato. — Lettura del PDF SIMPL_OP2025.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (correttivo una tantum del 2014 dichiarato dal sorgente). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

