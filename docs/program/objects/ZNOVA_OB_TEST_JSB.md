# Dossier — unità ZNOVA_OB_TEST_JSB

- **Unità**: ZNOVA_OB_TEST_JSB
- **Oggetti**: PROG ZNOVA_OB_TEST_JSB
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: A → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Programma di prova «do not transport».
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

## Analisi funzionale

- **Processo di business**: Programma di prova: scrive «Hello from <sysid>/<mandt>, <utente>». Commento del sorgente: «test program - do not transport».
- **Chi la usa**: Segnale di non uso dichiarato dal sorgente: «test program - do not transport». Utenti e owner non letti.
- **Quando**: Non letto.
- **Impatti**: Nessuno: non legge né scrive dati, non usa oggetti SAP.

## Codice e where-used

**Struttura** (PROG ZNOVA_OB_TEST_JSB, 11 righe): costruisce una stringa con SY-SYSID, SY-MANDT, SY-UNAME e la scrive con WRITE (r.8-12).

**Tabelle lette/scritte**: nessuna. **Chiamate**: nessuna. **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

- **Righe lette**: 11
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

Nessun oggetto SAP usato.

## Cosa dice SAP

- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach: marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ (nota 3578329 citata, testo non letto) · letto il 2026-12-12. Dice: Livello A = rilasciato / ABAP Cloud; livello B = API classiche (per esempio IDoc o ALV Grid); livello C = oggetti interni SAP; livello D = nessuna API. Perché conta: Definisce i quattro livelli e dice che il livello B è ammesso on-premise come ripiego.

## Rilievi ATC

Nessun finding Clean Core.

Nessun finding Clean Core (A). 2 di altri check non conteggiati (SLIN fusi orari, testo non traducibile). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) il sorgente dichiara «test program - do not transport»: segnale di non uso dichiarato, non prova; (2) nessun finding Clean Core (A): il programma non usa oggetti SAP e non ha rilievi; (3) è un programma di prova presente sul sistema in un package ZNOVA_OBSOLETE: il commento indica che non doveva essere trasportato. Non c'è un livello da migliorare: l'unico lavoro sensato è togliere il programma, tramite il decommissioning (verifica d'uso, quarantena, ripristino).
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Programma di prova «do not transport». Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning: programma di prova dichiarato «do not transport» dal sorgente.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Mantenerlo così com'è (già A): non serve a nulla, ma non ha rilievi; solo la lista WRITE andrebbe sostituita per un package ABAP Cloud.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP/ATC: 0 finding Clean Core; nessun oggetto SAP usato. |
| Impegno | 5 | Fatto: nessuna modifica; ipotesi: la UI WRITE non cambia il livello misurato dall'ATC. |
| Rischio | 5 | Fatto: il programma non legge né scrive dati. |
| Impatto sul business | 1 | Fatto: programma di prova; nessun beneficio di business. |
| Dipendenze e prerequisiti | 5 | Fatto: nessuna dipendenza. |
| Sostenibilità negli upgrade | 4 | Ipotesi: nessun oggetto SAP usato, nessun impatto degli upgrade; un programma di prova non si mantiene. |
| Costo | 3 | Ipotesi: costo nullo di modifica ma costo di tenere in vita un oggetto inutile. |

Pro:
- già A senza lavoro

Contro:
- mantiene un oggetto che non serve

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_TEST_JSB: ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZNOVA_OB_TEST_JSB: ZNOVA_OB_STATUS_REPAIR: ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_TEST_JSB: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_TEST_JSB: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_TEST_JSB: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Perché un programma «do not transport» sia nel package ZNOVA_OBSOLETE: non letto (il package ZNOVA_OBSOLETE è un nome dato da chi ha preparato il perimetro, non una prova). — Il decommissioning verifica la storia di trasporto dell'oggetto; nessuna chiamata di trasporto in questa analisi.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (programma di prova dichiarato da non trasportare). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

