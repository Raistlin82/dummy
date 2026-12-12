# Dossier — unità ZNOVA_OB_UNUSED_RFC

- **Unità**: ZNOVA_OB_UNUSED_RFC
- **Oggetti**: FUGR ZNOVA_OB_UNUSED_RFC
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Interfaccia verso ACME_WMS_OLD; i consumer RFC esterni non sono visibili (D-RFC-INTERFACES).
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

> Rettifica dopo la revisione di A-02: I_MaterialStock è deprecata (successore I_MaterialStock_2, C1 rilasciata, review/DDLS-I_MATERIALSTOCK.txt r.24-25): se l'uso fosse confermato la mappa e la sostituzione usano I_MaterialStock_2, con la stessa quantità MatlWrhsStkQtyInMatlBaseUnit; il valore del tipo stock per il libero utilizzo resta un'ipotesi.

## Analisi funzionale

- **Processo di business**: Il modulo funzione Z_NOVA_OB_GET_STOCK_OLD restituisce lo stock libero (SUM LABST da MARD per materiale e plant) per l'interfaccia del vecchio sistema di magazzino; il commento cita la destinazione RFC ACME_WMS_OLD. Parametri per valore: IV_MATNR (ZNOVA_MATNR18), IV_WERKS, EV_LABST.
- **Chi la usa**: Segnale di non uso **debole**: il nome («unused») e il package; il sorgente dice «Stock for the old WMS interface», non che sia dismessa. Se è chiamata da RFC, i chiamanti esterni sono invisibili al where-used statico (decisione comune sulle interfacce RFC). Chi chiama e con quale frequenza: non letto.
- **Quando**: Non letto.
- **Impatti**: Se un consumer esterno la chiama ancora, il ritiro rompe l'interfaccia del vecchio WMS; verificare i consumer prima di toglierla. L'attributo remote-enabled del modulo non è stato letto: risulta solo dal commento e dai parametri per valore.

## Codice e where-used

**Struttura** (FUGR ZNOVA_OB_UNUSED_RFC, 50 righe con gli include generati): un solo modulo Z_NOVA_OB_GET_STOCK_OLD (IV_MATNR VALUE ZNOVA_MATNR18, IV_WERKS VALUE WERKS_D, EV_LABST VALUE LABST): conversione dell'ingresso a MATNR (r.45) e SELECT SUM( labst ) FROM mard WHERE matnr = @lv_matnr AND werks = @iv_werks INTO @ev_labst (r.46-49 del file).

**Tabelle lette**: MARD (MATNR, WERKS, LABST). **Scritte**: nessuna. **Chiamate**: nessuna. **Dipendenze**: DTEL ZNOVA_MATNR18 (unità ZNOVA_MATNR18, 18 caratteri). **Where-used**: nessun chiamante statico (i consumer RFC non sono visibili). **Cloni**: nessun indizio.

- **Righe lette**: 50
- **Chiamanti**: nessun chiamante statico; chiamanti RFC esterni non visibili

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL MARD | SELECT SUM( labst ) per MATNR e WERKS (r.46) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_PRODUCTSTORAGELOCATIONBASIC (solo chiave); per le quantità I_MaterialStock_2 | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: MARD → I_PRODUCTSTORAGELOCATIONBASIC — nessun conflitto; I_PRODUCTSTORAGELOCATIONBASIC non contiene quantità |
| DTEL ZNOVA_MATNR18 (unità ZNOVA_MATNR18) | tipo del parametro IV_MATNR | A (misurato dall'ATC) | — | ATC Z_CLEAN_CORE 12/12/2026 — tipo a 18 caratteri |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| MARD-MATNR | I_MaterialStock_2.Material | verificato (su I_PRODUCTSTORAGELOCATIONBASIC: Product) |
| MARD-WERKS | I_MaterialStock_2.Plant | verificato |
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = libero utilizzo | elemento verificato; valore del tipo stock ('01') ipotesi |

**Mappa campo per campo corretta dopo la revisione (letta sul sistema, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| MARD-MATNR | I_MaterialStock_2.Material | I_MaterialStock è deprecata, successore I_MaterialStock_2 |
| MARD-WERKS | I_MaterialStock_2.Plant | verificato |
| MARD-LABST | I_MaterialStock_2.MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = libero utilizzo | elemento verificato; valore del tipo stock ('01') ipotesi |

## Cosa dice SAP

- **CR** — Cloudification Repository / API Release State, MARD; sorgenti DDLS I_MaterialStock_2 e I_PRODUCTSTORAGELOCATIONBASIC · stato: C1 NOT_TO_BE_RELEASED -> I_PRODUCTSTORAGELOCATIONBASIC · successore: I_PRODUCTSTORAGELOCATIONBASIC (solo chiave); I_MaterialStock_2 per le quantità · letto il 2026-12-12. Dice: MARD notToBeReleased C; I_MaterialStock_2 released A (S4CORE); I_PRODUCTSTORAGELOCATIONBASIC letta senza elementi di quantità. Perché conta: Per sostituire SUM(LABST) serve I_MaterialStock_2, non il successore indicato da API_STATE.
- **SIMPLIFICATION_ITEM** — Field Length Extension (MATNR 18 → 40 caratteri), SAP Help S/4HANA on-premise 2025.002: help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html; Simplification List 2025 (snippet) · letto il 2026-12-12. Dice: «the field length of the MATNR field on the database has been extended from 18 to 40 characters». ID dell'item 2025 e nota: non verificati (il PDF SIMPL_OP2025 non è leggibile). Perché conta: I campi a 18 caratteri troncano i material number lunghi dove il dato lascia il sistema.
- **NOTE** — SAP Note 3690029 (interfacce RFC, citata dalla procedura del passo; testo non letto né verificato dal ricercatore) · letto il 2026-12-12. Dice: Non letta. Perché conta: Riferita dalla decisione comune sulle interfacce RFC: il consumer va individuato prima del ritiro.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 1 | no | SELECT SUM( labst ) FROM mard (r.15 dell'include) → I_MaterialStock_2; solo se l'uso fosse confermato. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| FUGR ZNOVA_OB_UNUSED_RFC | 15 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | MARD → I_MaterialStock_2 per la quantità libera (I_PRODUCTSTORAGELOCATIONBASIC non ha quantità). |

1 finding Clean Core, 2 di altri check (SLIN fusi orari, warning di sintassi «MARD has a replacement object»). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) un solo finding Clean Core (lettura di MARD, C) con successore I_PRODUCTSTORAGELOCATIONBASIC che però non ha quantità: per la quantità serve I_MaterialStock_2 (letto); (2) il segnale di non uso è debole: il nome («unused») e il package; il sorgente dice «Stock for the old WMS interface (RFC destination ACME_WMS_OLD)», non che sia dismessa; (3) è un modulo pensato per l'RFC: i consumer esterni non compaiono nel where-used statico (D-RFC-INTERFACES). Strada ANY_TO_REMOVED, candidata alla verifica nel decommissioning, che deve controllare uso e consumer (SM59, SMGW, log RFC: non letti); senza ulteriori prove la scelta è debole. Un eventuale adeguamento sarebbe una lettura da I_MaterialStock_2 dietro un'interfaccia concordata con il consumer, con il materiale a 18 caratteri da riguardare.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Interfaccia verso ACME_WMS_OLD; i consumer RFC esterni non sono visibili (D-RFC-INTERFACES). Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning, con segnale di non uso debole (nome e package) e possibili consumer RFC esterni: verifica d'uso e consumer sono condizione.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: lettura da I_MaterialStock_2 dietro un servizio rilasciato concordato con il consumer del vecchio WMS.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: I_MaterialStock_2 è released A con Material, Plant, StorageLocation e quantità; ipotesi sul valore del tipo stock e su come esporre il servizio. |
| Impegno | 3 | Fatto: una SELECT in 50 righe; ipotesi: servizio rilasciato e contratto con il consumer da progettare. |
| Rischio | 2 | Fatto: i consumer esterni non sono visibili; ipotesi: l'interfaccia con il vecchio WMS potrebbe rompersi (18 caratteri per il materiale). |
| Impatto sul business | 2 | Fatto: il nome indica che non è usata; ipotesi: valore da verificare con il proprietario del vecchio WMS. |
| Dipendenze e prerequisiti | 2 | Fatto: dipende da D-RFC-INTERFACES e D-OBSOLETE-DECOM e dall'unità ZNOVA_MATNR18 (tipo a 18 caratteri). |
| Sostenibilità negli upgrade | 4 | Cosa dice SAP: la vista di stock è rilasciata. |
| Costo | 3 | Ipotesi: costo medio per interfaccia e test con il consumer. |

Pro:
- lettura rilasciata disponibile

Contro:
- consumer esterni sconosciuti
- interfaccia del vecchio WMS da concordare

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_UNUSED_RFC: ZNOVA_OB_TEST_JSB: ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZNOVA_OB_UNUSED_RFC: ZNOVA_OB_TEST_JSB: ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_UNUSED_RFC: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_UNUSED_RFC: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_UNUSED_RFC: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.
- **Servizio rilasciato / ritiro dell'interfaccia RFC (D-RFC-INTERFACES)**: ZNOVA_OB_UNUSED_RFC: Z_NOVA_OB_GET_STOCK_OLD è chiamabile da fuori (destinazione ACME_WMS_OLD secondo il commento): finché i consumer non sono elencati non si può scegliere fra servizio rilasciato, interfaccia RFC mantenuta o ritiro; la strada è la verifica nel decommissioning.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca. D-RFC-INTERFACES (interfacce RFC verso terzi) elenca l'unità: elencare prima i consumer (Basis: SM59, SMGW, log RFC, non letti), poi l'accordo con loro; per questa unità il ritiro passa dal decommissioning.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum», «Interfacce RFC usate da sistemi esterni», «Lunghezza del numero materiale e della chiave documento»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Consumer RFC esterni (destinazione ACME_WMS_OLD): non elencati; attributo remote-enabled del modulo non letto (solo commento e parametri per valore). — Basis: SM59, SMGW e log RFC; lettura degli attributi del modulo in SE37/ADT.
- Valore del tipo stock libero utilizzo in I_MaterialStock_2 ('01'): ipotesi. — Lettura della BDEF/DDLS e dei dati.
- SAP Note 3690029 e ID del Simplification Item 2025 per MATNR: non letti/verificati. — me.sap.com e PDF SIMPL_OP2025.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (nome e contesto indicano un'interfaccia superata; i chiamanti RFC esterni non sono visibili). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

