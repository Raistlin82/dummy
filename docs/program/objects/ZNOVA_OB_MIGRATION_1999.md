# Dossier — unità ZNOVA_OB_MIGRATION_1999

- **Unità**: ZNOVA_OB_MIGRATION_1999
- **Oggetti**: PROG ZNOVA_OB_MIGRATION_1999
- **Package**: ZNOVA_OBSOLETE
- **Livello oggi → raggiungibile**: C → ritiro (nessun livello obiettivo)
- **Strada**: ritiro, candidata alla verifica nel programma di decommissioning (nessun punteggio, nessun livello obiettivo)
- **Revisione A-02**: RITIRO, 12/12/2026: Ritiro: candidato al decommissioning. Migrazione del 1999 dichiarata dal sorgente.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA_OBSOLETE.md

## Analisi funzionale

- **Processo di business**: Mappatura dei numeri cliente dal vecchio sistema AS/400: dato il vecchio numero (P_OLDNR, 8 caratteri) cerca con Native SQL il cliente in KNA1 con SORTL uguale (il vecchio numero è nel campo termine di ricerca) e ne mostra numero e nome (migrazione dati R/3 4.5B del 1999-10-04, dal commento).
- **Chi la usa**: Segnale di non uso dichiarato dal sorgente: «data migration R/3 4.5B» del 1999. Il sorgente non dice che sia stato dismesso: la mappatura potrebbe servire ancora. Utenti e owner non letti.
- **Quando**: Non letto; nata per la migrazione del 1999.
- **Impatti**: Nessuno noto; se qualcuno usa ancora i vecchi numeri cliente per la ricerca, il ritiro lo toglie (da verificare).

## Codice e where-used

**Struttura** (PROG ZNOVA_OB_MIGRATION_1999, 32 righe): PARAMETERS P_OLDNR (CHAR 8); PERFORM FIND_CUSTOMER: EXEC SQL … SELECT kunnr INTO :cv_kunnr FROM kna1 WHERE mandt = :sy-mandt AND sortl = :iv_oldnr … ENDEXEC (r.20-25); PERFORM SHOW_CUSTOMER: SELECT SINGLE name1 FROM kna1 INTO gv_name1 WHERE kunnr (r.29-30) e WRITE.

**Tabelle lette**: KNA1 (KUNNR, SORTL, NAME1). **Scritte**: nessuna. **Native SQL**: sì (EXEC SQL, r.20). **Where-used**: nessun chiamante statico. **Cloni**: nessun indizio.

- **Righe lette**: 32
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| TABL KNA1 | Native SQL SELECT KUNNR WHERE SORTL (r.20-25) e SELECT SINGLE name1 (r.29) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_CUSTOMER | Stato di rilascio letto sul sistema S4H, 12/12/2026; dataset: KNA1 → I_CUSTOMER — nessun conflitto |

**Mappa campo per campo**:

| Da | A | Nota |
|---|---|---|
| KNA1-KUNNR | I_CUSTOMER.Customer | verificato |
| KNA1-SORTL | I_CUSTOMER.SortField | verificato |
| KNA1-NAME1 | I_CUSTOMER.OrganizationBPName1 | verificato |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Business Partner approach (integrazione cliente/fornitore), nota 2265093 (testo non letto) · letto il 2026-12-12. Dice: In S/4HANA clienti e fornitori passano dal Business Partner; ID 2025 non verificato. Perché conta: Contesto della lettura di KNA1; il successore CDS per la lettura è I_CUSTOMER.
- **CR** — Cloudification Repository / API Release State, KNA1; sorgente DDLS I_CUSTOMER · stato: C1 NOT_TO_BE_RELEASED -> I_CUSTOMER · successore: I_CUSTOMER · letto il 2026-12-12. Dice: KNA1 notToBeReleased C con successore I_CUSTOMER; Customer, SortField e OrganizationBPName1 verificati nel sorgente della vista. Perché conta: Spiega i finding e dà la sostituzione se servisse.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

| Check | Messaggio | Prio | N. | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|
| Critical Statements | Use of Native SQL | 2 | 1 | no | EXEC SQL (r.20) → ABAP SQL su I_CUSTOMER; solo se l'uso fosse confermato. |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 1 | sì | SELECT SINGLE name1 FROM kna1 (r.29) → I_CUSTOMER con il quick fix ATC. |

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione |
|---|---|---|---|---|---|---|
| PROG ZNOVA_OB_MIGRATION_1999 | 20 | Critical Statements | Use of Native SQL | 2 | no | Sostituire EXEC SQL con SELECT su I_CUSTOMER WHERE SortField = p_oldnr. |
| PROG ZNOVA_OB_MIGRATION_1999 | 29 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì | SELECT SINGLE name1 FROM kna1 → SELECT SINGLE OrganizationBPName1 FROM I_CUSTOMER (quick fix). |

2 finding Clean Core, 1 di altro check (SLIN fusi orari). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) il commento dichiara «data migration R/3 4.5B» del 1999-10-04: segnale di non uso dichiarato (una migrazione una tantum), non prova; il sorgente non dice che la mappatura sia stata dismessa; (2) 2 finding Clean Core (Native SQL e lettura KNA1, entrambi C); (3) la sostituzione con I_CUSTOMER è diretta (SortField verificato), ma ha senso solo se qualcuno cerca ancora i clienti per vecchio numero. Strada ANY_TO_REMOVED, candidata alla verifica nel decommissioning.
- Stima (CR_ESTIMATE): nessuna stima di refactoring, candidato al decommissioning.

**Giudizio di A-02 (12/12/2026): RITIRO, candidata al decommissioning, nessun punteggio.** Ritiro: candidato al decommissioning. Migrazione del 1999 dichiarata dal sorgente. Nessun piano di refactoring e nessun impegno di stima: ritirare costa meno che adeguare, e la verifica d'uso (SCMON e SUSG non attivi) spetta al programma di decommissioning.

## Opzioni

### Ritiro tramite il programma di decommissioning  (RETIRE)

Candidata alla verifica nel decommissioning: segnale di non uso dichiarato dal sorgente (migrazione del 1999). Non è una prova.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

### Adeguare on-stack a livello A solo se l'uso fosse confermato (adeguamento on-stack a livello A)  (ON_STACK, livello A)

Se l'uso fosse confermato: ABAP SQL su I_CUSTOMER (SortField) al posto di EXEC SQL e SELECT SINGLE; nuova UI.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP: KNA1 → I_CUSTOMER; Customer, SortField, OrganizationBPName1 verificati nella vista; il Native SQL sparisce. |
| Impegno | 4 | Fatto: due letture da riscrivere in 32 righe; quick fix per la seconda; ipotesi: UI da rifare. |
| Rischio | 4 | Ipotesi: report di sola lettura; il campo SORTL come vecchio numero va controllato sui dati reali. |
| Impatto sul business | 2 | Fatto: migrazione del 1999; ipotesi: nessun beneficio attuale (uso non letto). |
| Dipendenze e prerequisiti | 3 | Fatto: richiede D-OBSOLETE-DECOM e (ipotesi) un package ABAP Cloud e una UI. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: I_CUSTOMER è la vista rilasciata per il cliente. |
| Costo | 4 | Ipotesi: costo basso. |

Pro:
- Native SQL eliminato
- poche righe

Contro:
- mantiene una mappatura del 1999 forse inutile

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Non applicabile: non si investe su un oggetto candidato al ritiro e non è stato letto un requisito di business attivo.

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

_Non applicabile._ ZNOVA_OB_MIGRATION_1999: ZNOVA_OB_MATNR_CONVERT: ZNOVA_OB_KONV_FIX_2014: ZCL_NOVA_OB_OLD_PRICING: ZNOVA_OB_EDI_EXPORT: Nessuna funzione standard identificata che copra il bisogno con parità verificata.

_Nessuna funzione standard identificata: non punteggiata._

## Alternative scartate

- **Back to standard**: ZNOVA_OB_MIGRATION_1999: Nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (nessuna app standard confermata dal ricercatore per questo package): «non verificato». In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Livello B**: ZNOVA_OB_MIGRATION_1999: Non applicabile come stato finale: il codice è C/D (o A di prova) e non si investe su un oggetto candidato al ritiro.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_OB_MIGRATION_1999: Scartati: non si investe su un oggetto candidato al ritiro; nessuna estensione di app standard e nessuna logica di business attiva letta.

## Decisione comune

D-OBSOLETE-DECOM (trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum): le unità vanno al programma di decommissioning, non nelle wave automatiche, che verifica l'uso, mette in quarantena e sa ripristinare; nessuna modifica prima. Raccomandazione della decisione: avviare il decommissioning; per le tre unità con segnale debole la verifica d'uso è condizione e, in assenza di prove, si possono trattare come ricerca.

Collegamento alle decisioni comuni: questa unità attende «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso reali: SCMON/SUSG non attivi (il rilievo d'uso del 3/12/2026, senza fonte), nessun candidato al ritiro è provato; vale «segnale di non uso». Le versioni lette (una sola revisione KEY2_ADMIN del 20/11/2026, «NOVA - Setup package») non sono un segnale di non uso. — Snapshot SCMON/SUSG consegnati da Basis; il decommissioning verifica uso, quarantena e ripristino.
- Owner di business, chiamanti esterni e dinamici (job, SM36, RFC): non letti; il where-used statico non li vede. — Chiedere ai proprietari funzionali; log di esecuzione e job (SM37) dal Basis.
- Se qualcuno cerca ancora i clienti per vecchio numero AS/400 (campo SORTL): non letto. — Chiedere ai proprietari di vendite; verifica d'uso del decommissioning.
- ID del Simplification Item 2025 sul Business Partner e testo della nota 2265093: non verificati. — Lettura del PDF SIMPL_OP2025 o della nota.

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning. Nessuna stima di refactoring: candidato al decommissioning (migrazione del 1999 dichiarata dal sorgente). La verifica d'uso e il ritiro appartengono al programma di decommissioning e non sono stimati qui.

