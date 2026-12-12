# Dossier — unità ZCL_NOVA_OB_OLD_PRICING

- **Unità**: ZCL_NOVA_OB_OLD_PRICING
- **Oggetti**: CLAS ZCL_NOVA_OB_OLD_PRICING
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Sostituita nel 2017 (dichiarato dal sorgente).
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

> Rettifica dopo la revisione di A-02: la mappa di KONV è corretta: KNUMV non è un elemento «PricingDocument» delle viste PricingElement; la chiave è SalesDocument (la vista unisce per SalesDocumentCondition), KPOSN → SalesDocumentItem, la posizione 000000 è solo in I_SalesDocumentPricingElement.

## Analisi funzionale

- **Processo di business**: Calcola il sovrapprezzo di trasporto di un ordine: GET_FREIGHT somma KWERT delle condizioni di tipo ZFRA e ZFRB del documento di pricing (KNUMV) letto da KONV. Il commento dice «replaced in 2017 by ZCL_NOVA_SD_PRICING».
- **Chi la usa**: Nessun chiamante statico; utenti e owner di business non letti.
- **Quando**: Non letto; il commento indica che dal 2017 è sostituita.
- **Impatti**: Se ritirata nessun impatto noto; non è verificato che la sostituta copra le condizioni ZFRA/ZFRB.

## Codice e where-used

**Struttura**: CLAS ZCL_NOVA_OB_OLD_PRICING (19 righe), un solo metodo GET_FREIGHT (IV_KNUMV TYPE KNUMV → KWERT): SELECT SUM( kwert ) FROM konv WHERE knumv = @iv_knumv AND kschl IN ('ZFRA', 'ZFRB') INTO @rv_value (r.13-16).

**Tabelle lette**: KONV. **Scritte**: nessuna. **Chiamate**: nessuna. **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

**Confronto con la sostituta dichiarata** (ZCL_NOVA_SD_PRICING, ZNOVA_SD, letto): GET_CONDITIONS legge da VBAK+KONV tutte le condizioni dell'ordine con KINAK = spazio (campi KPOSN, KSCHL, KWERT) e GET_NET_VALUE somma tutti i KWERT; non c'è un metodo del solo sovrapprezzo ZFRA/ZFRB. Il sovrapprezzo si potrebbe ottenere filtrando KSCHL sul risultato di GET_CONDITIONS, ma non è dimostrato che sia equivalente (KINAK, NETWR): la copertura funzionale non è verificata.

- **Righe lette**: 19
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL KONV | SELECT SUM( kwert ) per KNUMV e KSCHL ZFRA/ZFRB (r.13) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED; dataset: C notToBeReleased | I_SLSPRCGCONDITIONRECORD (condition record); per i valori di documento le viste PricingElement | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset — nessun conflitto |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SALESDOCITEMPRICINGELEMENT.SalesDocument | verificato |
| KONV-KSCHL | I_SALESDOCITEMPRICINGELEMENT.ConditionType | verificato |
| KONV-KWERT | I_SALESDOCITEMPRICINGELEMENT.ConditionAmount | verificato |

**Mappa campo per campo corretta dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| KONV-KNUMV | I_SalesDocItemPricingElement.SalesDocument | la vista unisce per SalesDocumentCondition: la chiave è SalesDocument, non esiste un elemento PricingDocument (review/DDLS-I_SALESDOCITEMPRICINGELEMENT.txt r.26-36) |
| KONV-KPOSN | SalesDocumentItem (r.38) | la posizione 000000 (testata) è solo in I_SalesDocumentPricingElement (r.28 della vista di testata) |
| KONV-KSCHL | ConditionType | verificato |
| KONV-KBETR | ConditionRateValue (r.52) / ConditionRateAmount (r.109) | verificato |
| KONV-KWERT | ConditionAmount (r.79) | verificato |
| KONV-KINAK | ConditionInactiveReason (r.86; iniziale = attiva) | verificato |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS), pre-check CL_S4_CHECKS_PRICING, nota 2188735: community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 · letto il 2026-12-12. Dice: I dati di pricing sono in PRCD_ELEMENTS; KONV e PRCD_ELEMENTS sono C notToBeReleased (dataset); SAP Learning: KONV resta come struttura di comunicazione. ID 2025 non verificato. Perché conta: Le letture e gli UPDATE su KONV non sono il modo rilasciato di accedere alle condizioni del documento.
- **CR** — Cloudification Repository / API Release State, KONV · stato: C1 NOT_TO_BE_RELEASED -> I_SLSPRCGCONDITIONRECORD · successore: I_SLSPRCGCONDITIONRECORD; viste PricingElement per il documento · letto il 2026-12-12. Dice: KONV notToBeReleased C; il successore del valore per documento sono le viste PricingElement (basate su I_PricingElement, C1 RELEASED). Perché conta: È l'unico oggetto SAP usato dalla classe.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 1 | no | SELECT … FROM konv (r.13) → viste PricingElement; solo se l'uso fosse confermato. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| CLAS ZCL_NOVA_OB_OLD_PRICING | 13 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | SUM( kwert ) FROM konv → SUM(ConditionAmount) su I_SALESDOCITEMPRICINGELEMENT per ConditionType ZFRA/ZFRB. |

1 finding Clean Core, 1 di altro check (SLIN fusi orari). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) il commento del sorgente dichiara «replaced in 2017 by ZCL_NOVA_SD_PRICING»: segnale di non uso dichiarato, non prova; (2) un solo finding Clean Core (KONV, C); (3) nessun chiamante statico (normale nel perimetro, non è un segnale); (4) la sostituta dichiarata legge le condizioni in modo più ampio (nessun filtro ZFRA/ZFRB) e non è dimostrato che copra il sovrapprezzo di trasporto. Per questo il ritiro va confermato dal programma di decommissioning e la copertura funzionale di ZCL_NOVA_SD_PRICING va verificata prima di ritirare. Strada ANY_TO_REMOVED; l'adeguamento a livello A sarebbe una singola SELECT sulla vista PricingElement se l'uso fosse confermato.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Sostituita nel 2017 (dichiarato dal sorgente). Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning: segnale di non uso dichiarato dal sorgente (sostituita nel 2017). Prima del ritiro va confermato che ZCL_NOVA_SD_PRICING copra ZFRA/ZFRB.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: SELECT SUM(ConditionAmount) sulla vista PricingElement rilasciata per ConditionType ZFRA/ZFRB.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: le viste PricingElement sono C1 RELEASED con i campi SalesDocument, ConditionType, ConditionAmount verificati nel sorgente. |
| Impegno | 5 | Fatto: un solo SELECT (r.13) in una classe di 19 righe; ipotesi: poche ore. |
| Rischio | 4 | Ipotesi: la semantica di KWERT per documento deve coincidere con ConditionAmount (non verificata sul dato). |
| Impatto sul business | 2 | Fatto: il commento dice che è sostituita dal 2017; ipotesi: nessun beneficio per il business. |
| Dipendenze e prerequisiti | 3 | Fatto: richiede decisione D-OBSOLETE-DECOM e un package ABAP Cloud (ipotesi). |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: la vista successore è rilasciata. |
| Costo | 4 | Ipotesi: costo basso ma inutile se la classe è davvero sostituita. |

Pro:
- un solo SELECT da cambiare

Contro:
- mantiene codice dichiarato sostituito

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZCL_NOVA_OB_OLD_PRICING: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZCL_NOVA_OB_OLD_PRICING: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZCL_NOVA_OB_OLD_PRICING: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Copertura funzionale di ZCL_NOVA_SD_PRICING sulle condizioni ZFRA/ZFRB: non verificata (la sostituta non ha un metodo del solo sovrapprezzo). — Confronto funzionale con il proprietario delle condizioni di trasporto prima del ritiro.
- ID del Simplification Item 2025 per KONV e testo della nota 2188735: non verificati. — Lettura del PDF SIMPL_OP2025 o della nota.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (sostituita nel 2017, dichiarato dal sorgente; la copertura della classe sostitutiva è da confermare). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

