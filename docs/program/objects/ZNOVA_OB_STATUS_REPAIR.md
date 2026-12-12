# Dossier — unità ZNOVA_OB_STATUS_REPAIR

- **Unità**: ZNOVA_OB_STATUS_REPAIR
- **Oggetti**: PROG ZNOVA_OB_STATUS_REPAIR
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Segnale debole (solo la data 2003); il decommissioning verifica l'uso.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

## Analisi funzionale

- **Processo di business**: Strumento di supporto (2003-07-15): elenca gli ordini di vendita creati in una data (P_ERDAT, default oggi) per i quali lo stato globale in VBUK (GBSTK) è vuoto, e li stampa con «status missing». Nonostante il nome, non ripara: elenca soltanto.
- **Chi la usa**: Segnale di non uso **debole**: solo la data (2003), il nome e il package; il sorgente non dichiara dismissione. Utenti e owner non letti.
- **Quando**: Non letto.
- **Impatti**: Fatto tecnico, non segnale di non uso: in S/4HANA VBUK è presente ma non riempita alla creazione dell'ordine (SAP Learning, community SAP); ipotesi dell'analista, da verificare: il report potrebbe quindi elencare tutti gli ordini o nessuno e non misurare più ciò che dichiara (comportamento reale non letto).

## Codice e where-used

**Struttura** (PROG ZNOVA_OB_STATUS_REPAIR, 22 righe): PARAMETERS P_ERDAT (default SY-DATUM); SELECT k~vbeln, k~erdat, s~gbstk FROM vbak AS k INNER JOIN vbuk AS s ON s~vbeln = k~vbeln WHERE k~erdat = @p_erdat AND s~gbstk = @space INTO TABLE (r.13-18); LOOP con WRITE (r.20-22).

**Tabelle lette**: VBAK (VBELN, ERDAT), VBUK (VBELN, GBSTK). **Scritte**: nessuna. **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

- **Righe lette**: 22
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL VBAK | SELECT … FROM vbak (r.14) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_SALESDOCUMENT | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: VBAK → I_SALESDOCUMENT — nessun conflitto |
| TABL VBUK | INNER JOIN vbuk (r.15) | C0, C1, C3 = NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: non trovata — nessun successore in API_STATE; gli stati sono in VBAK/VBAP (Simplification Item SD) |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| VBAK-VBELN | I_SALESDOCUMENT.SalesDocument | verificato |
| VBAK-ERDAT | I_SALESDOCUMENT.CreationDate | verificato |
| VBUK-VBELN | I_SALESDOCUMENT.SalesDocument | chiave del join, non serve più |
| VBUK-GBSTK | I_SALESDOCUMENT.OverallSDProcessStatus | verificato; VBUK senza successore (C1 NOT_RELEASED) |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — S4TWL - SD Simplified Data Models, nota 2267306 (secondo il ricercatore; testo non letto); SAP Learning «Identifying Data Model Simplifications in SAP S/4HANA Sales»; community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099 · letto il 2026-12-12. Dice: Gli stati di documento sono in VBAK/VBAP, LIKP/LIPS, VBRK; VBUK e VBUP sono presenti ma non riempite alla creazione di un ordine. ID 2025 non verificato. Perché conta: Un report che legge VBUK-GBSTK potrebbe non misurare più quello che dichiara.
- **CR** — Cloudification Repository / API Release State, VBAK e VBUK; sorgente DDLS I_SALESDOCUMENT · stato: VBAK: C1 NOT_TO_BE_RELEASED -> I_SALESDOCUMENT; VBUK: C1 NOT_RELEASED, nessun successore · successore: I_SALESDOCUMENT (OverallSDProcessStatus) · letto il 2026-12-12. Dice: VBAK notToBeReleased C con successore CDS; VBUK non nel dataset e senza successore: gli stati sono in VBAK/VBAP. Perché conta: Spiega i finding e dove si legge oggi lo stato.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 1 | no | FROM vbak (r.14) → I_SALESDOCUMENT; solo se l'uso fosse confermato. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | 1 | no | INNER JOIN vbuk (r.15): nessun successore; lo stato si legge da I_SALESDOCUMENT (OverallSDProcessStatus). |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_OB_STATUS_REPAIR | 14 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | no | vbak → I_SALESDOCUMENT. |
| PROG ZNOVA_OB_STATUS_REPAIR | 15 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | JOIN vbuk eliminato: GBSTK → OverallSDProcessStatus di I_SALESDOCUMENT. |

2 finding Clean Core, 4 di altri check (SLIN, WRITE in LOOP con quick fix, testo non traducibile). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) 2 finding Clean Core (VBAK e VBUK, entrambi C); (2) il segnale di non uso è debole: la data 2003, il nome e il package; il sorgente non dichiara dismissione; (3) la semantica potrebbe essere cambiata: VBUK in S/4HANA non è riempita alla creazione dell'ordine (fonte: SAP Learning e community, citate dal ricercatore), quindi il report potrebbe non misurare più ciò che dichiara — ipotesi, comportamento reale non letto. La sostituzione con I_SALESDOCUMENT è diretta (OverallSDProcessStatus verificato) ma serve solo se il report è usato. Strada ANY_TO_REMOVED, candidata alla verifica d'uso; senza ulteriori prove la scelta è debole.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Segnale debole (solo la data 2003); il decommissioning verifica l'uso. Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning, con segnale di non uso debole (solo data 2003, nome e package).

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: SELECT su I_SALESDOCUMENT con OverallSDProcessStatus al posto del JOIN VBAK/VBUK; nuova UI.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: VBAK → I_SALESDOCUMENT; VBUK-GBSTK → OverallSDProcessStatus, elementi verificati nel sorgente della vista. |
| Impegno | 4 | Fatto: una SELECT con JOIN in 22 righe; ipotesi: l'UI WRITE va riscritta. |
| Rischio | 3 | Fatto: VBUK non riempita in S/4HANA (Simplification Item SD): la logica dell'elenco va rivalutata, non solo riscritta. |
| Impatto sul business | 2 | Fatto: strumento del 2003; ipotesi: valore attuale da verificare con il supporto vendite. |
| Dipendenze e prerequisiti | 3 | Fatto: richiede D-OBSOLETE-DECOM e (ipotesi) un package ABAP Cloud e una UI. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: I_SALESDOCUMENT è la vista rilasciata per il documento di vendita. |
| Costo | 4 | Ipotesi: costo basso. |

Pro:
- una sola SELECT da cambiare

Contro:
- la logica potrebbe non avere più senso in S/4HANA

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_STATUS_REPAIR: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_STATUS_REPAIR: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_STATUS_REPAIR: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Comportamento reale di VBUK su S4H (riempita o no per gli ordini creati): non letto dai dati. — Lettura dei dati di VBUK sul sistema di test o della nota 2267306.
- Il sorgente non dichiara dismissione: il segnale di non uso è debole. — La verifica d'uso del decommissioning è condizione.
- ID del Simplification Item 2025 «S4TWL - SD Simplified Data Models» e testo della nota 2267306: non verificati. — Lettura del PDF SIMPL_OP2025.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (segnale di non uso debole: solo la data del 2003). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

