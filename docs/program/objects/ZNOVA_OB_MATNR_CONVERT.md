# Dossier — unità ZNOVA_OB_MATNR_CONVERT

- **Unità**: ZNOVA_OB_MATNR_CONVERT
- **Oggetti**: PROG ZNOVA_OB_MATNR_CONVERT
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Segnale debole (solo la data 2002); il decommissioning verifica l'uso. Con il numero materiale di 40 caratteri sul sistema il confronto del prefisso va rivisto se l'uso è confermato.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

> Rettifica dopo la revisione di A-02: il dominio MATNR è di 40 caratteri sul sistema (conversion exit MATN1) e MARA-MATNR lo usa; GV_SHORT (CHAR 18) troncherebbe i numeri più lunghi: se l'uso fosse confermato il confronto del prefisso va rivisto. Nessun impegno di stima.

## Analisi funzionale

- **Processo di business**: Controllo dei vecchi numeri materiale (MARA-BISMT) del catalogo 2002, ricostruiti come prefisso (default ACM) più materiale a 18 caratteri: legge fino a 200 materiali con BISMT valorizzato e stampa quelli per cui il vecchio numero non coincide.
- **Chi la usa**: Segnale di non uso **debole**: solo la data nell'intestazione (2002-03-01, «marketing», catalogo 2002), il nome e il package; il sorgente non dichiara alcuna dismissione. Utenti e owner non letti.
- **Quando**: Non letto; l'intestazione indica il 2002.
- **Impatti**: Nessun impatto noto. Fatto tecnico, non segnale di non uso: usa MATNR a 18 caratteri (variabile CHAR 18) mentre in S/4HANA 2025 sono 40.

## Codice e where-used

**Struttura** (PROG ZNOVA_OB_MATNR_CONVERT, 27 righe): PARAMETERS P_PREFIX (ACM); SELECT matnr, bismt FROM mara WHERE bismt <> @space INTO TABLE UP TO 200 ROWS (r.16-19); LOOP: GV_SHORT (CHAR 18) = MATNR, CONCATENATE prefisso e GV_SHORT in GV_OLD (CHAR 21), confronto GV_OLD+3(18) <> BISMT e WRITE (r.21-27).

**Tabelle lette**: MARA (MATNR, BISMT). **Scritte**: nessuna. **Chiamate**: nessuna. **Interfaccia**: schermata di selezione, WRITE. **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

- **Righe lette**: 27
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL MARA | SELECT matnr, bismt (r.16) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_PRODUCT (e I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2) | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: MARA → I_PRODUCT — nessun conflitto |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| MARA-MATNR | I_PRODUCT.Product | verificato; lunghezza dell'elemento non letta (MATNR è 40 in S/4HANA 2025) |
| MARA-BISMT | I_PRODUCT.ProductOldID | verificato |

**Mappa campo per campo dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| MARA-MATNR | I_Product.Product | verificato; il dominio MATNR è di 40 caratteri (review/DOMA-MATNR.txt) |
| MARA-BISMT | I_Product.ProductOldID | verificato |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Field Length Extension (MATNR 18 → 40 caratteri), SAP Help S/4HANA on-premise 2025.002: help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html; Simplification List 2025 (snippet) · letto il 2026-12-12. Dice: «the field length of the MATNR field on the database has been extended from 18 to 40 characters». ID dell'item 2025 e nota: non verificati (il PDF SIMPL_OP2025 non è leggibile). Perché conta: I campi a 18 caratteri troncano i material number lunghi dove il dato lascia il sistema.
- **CR** — Cloudification Repository / API Release State, MARA; sorgente DDLS I_PRODUCT · stato: C1 NOT_TO_BE_RELEASED -> I_PRODUCT, I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2 · successore: I_PRODUCT · letto il 2026-12-12. Dice: MARA notToBeReleased C con successori CDS; Product e ProductOldID verificati nel sorgente di I_PRODUCT. Perché conta: Spiega il finding e dà la sostituzione se servisse.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 1 | sì | SELECT … FROM mara (r.16) → I_PRODUCT con il quick fix ATC; solo se l'uso fosse confermato. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_OB_MATNR_CONVERT | 16 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì | Quick fix: SELECT matnr, bismt FROM mara → SELECT Product, ProductOldID FROM I_PRODUCT, WHERE ProductOldID <> space. |

1 finding Clean Core, 5 di altri check non conteggiati: tra questi un SLIN/analisi prio 1 «S/4HANA - Large table MARA: No field of a HDB table index in WHERE condition» (r.16, prestazioni, non Clean Core), ORDER BY e WRITE in LOOP con quick fix. Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) un solo finding Clean Core (lettura di MARA, C) con successore I_PRODUCT e quick fix; (2) il segnale di non uso è debole: solo l'intestazione del 2002, il nome e il package; il sorgente non dichiara dismissione; (3) il controllo (catalogo 2002 con prefisso ACM) ha senso solo per un catalogo che oggi non sembra esistere, ma non è letto; (4) usa numeri materiale a 18 caratteri. La sostituzione con I_PRODUCT è banale ma non ha senso se il report non serve. Strada ANY_TO_REMOVED, candidata alla verifica d'uso nel decommissioning; senza ulteriori prove la scelta è debole e la decisione D-OBSOLETE-DECOM ammette di trattarla come caso da decidere con una persona.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Segnale debole (solo la data 2002); il decommissioning verifica l'uso. Con il numero materiale di 40 caratteri sul sistema il confronto del prefisso va rivisto se l'uso è confermato. Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning, con segnale di non uso debole (solo data 2002, nome e package): la verifica d'uso è condizione.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: SELECT su I_PRODUCT (Product, ProductOldID) con il quick fix ATC; numeri materiale di 40 caratteri; UI nuova al posto di WRITE.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: MARA → I_PRODUCT (successore), elementi Product e ProductOldID verificati nel sorgente della vista. |
| Impegno | 4 | Fatto: un SELECT e un LOOP di 27 righe; quick fix ATC disponibile; ipotesi: l'UI WRITE va riscritta. |
| Rischio | 4 | Ipotesi: report di sola lettura, nessuna scrittura; rischio basso. |
| Impatto sul business | 2 | Fatto: catalogo 2002; ipotesi: nessun beneficio attuale (uso non letto). |
| Dipendenze e prerequisiti | 3 | Fatto: richiede la decisione D-OBSOLETE-DECOM e (ipotesi) un package ABAP Cloud e una UI. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: I_PRODUCT è la vista rilasciata per il materiale. |
| Costo | 4 | Ipotesi: costo basso. |

Pro:
- modifica piccola
- quick fix disponibile

Contro:
- mantiene un controllo del 2002 forse inutile
- UI WRITE da sostituire

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_MATNR_CONVERT: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_MATNR_CONVERT: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_MATNR_CONVERT: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum», «Lunghezza del numero materiale e della chiave documento»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Il sorgente non dichiara alcuna dismissione: il segnale di non uso è debole. — La verifica d'uso del decommissioning è condizione; in assenza di prove la strada diventa un caso da decidere con una persona.
- Lunghezza dell'elemento Product di I_PRODUCT e impatto di MATNR a 40 caratteri sul confronto del prefisso: non letti. — Leggere la DDLS I_PRODUCT e il Simplification Item 2025.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (segnale di non uso debole: solo la data del 2002). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

