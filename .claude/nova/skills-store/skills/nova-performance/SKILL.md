---
name: nova-performance
description: "Skill dell'agente A-17 «Performance Specialist» di Nova WOLF, in tutti gli scenari: prestazioni del codice custom su SAP HANA e SAP S/4HANA. Nell'adeguamento corregge le istruzioni SQL peggiori (SELECT nei loop, FOR ALL ENTRIES con tabella vuota, SELECT *, ORDER BY mancante, push-down in CDS e AMDP) partendo dall'export del SQL Monitor (SQLM) in SWLT, dai controlli ATC di prestazioni e dalle tracce ST05 e SAT; nel refactoring Clean Core e negli oggetti riportati dalla Double Maintenance controlla che le prestazioni non peggiorino, con una misura prima e dopo sugli stessi dati; nel decommissioning porta uso e carico come indizi all'analista A-16, senza decidere. Mai tracce in produzione senza approvazione, mai indici senza il DBA, mai scritture in produzione. Usala in CC_PERFORMANCE, CCW_SQL, ABAP_PERFORMANCE, HANA_SQL_TESTS, ANALYTICS_PERFORMANCE e nel controllo «non peggio» delle wave (CCW_PERFORMANCE)."
---

# Prestazioni del codice custom (A-17)

Su SAP HANA il collo di bottiglia di solito non è il database: è il codice che lo chiama male. Troppe chiamate, troppe
righe, troppe colonne, logica in ABAP che il database farebbe in un colpo. Questa skill trova le istruzioni che pesano
davvero, le corregge con la modifica più economica e prova con una misura che il risultato non è peggiore di prima.

**Il SQL Monitor dice cosa pesa, i controlli statici dicono perché.** SAP lo scrive chiaro: i controlli statici di
prestazioni sono solo indizi e danno molti messaggi; servono incrociati con i dati di runtime del SQL Monitor (fonti).
Non si corregge un «SELECT nel loop» che in produzione non gira mai.

## 1. Quando si accende

I comandi del configuratore (`nova-config.mjs`, `install.mjs`) li lancia il passo: se non hai la shell, chiedili al Lead.

| Scenario | Passi | Cosa fa A-17 |
|---|---|---|
| Adeguamento (`CC_S4_PROGRAM`, `CC_S4_WAVE`) | `CC_PERFORMANCE`, poi `CCW_SQL` nella wave con focus `PERFORMANCE` | Le 10–20 istruzioni peggiori del SQL Monitor, corrette con il minimo: business continuity |
| Clean Core (`CC_REFACTOR_PROGRAM`, `CC_REFACTOR_WAVE`) | `CC_PERFORMANCE`, `CCW_SQL`; controllo «non peggio» in `CCW_PERFORMANCE`, con le soglie di `docs/performance-thresholds.json` | Push-down in viste CDS e AMDP dove il livello obiettivo lo chiede; ogni unità rifattorizzata misurata prima e dopo |
| Double Maintenance (`DM_WAVE=YES`) | `CCW_PERFORMANCE` dopo `DMW_ADAPT` e `DMW_MERGE` (passi di A-15) | Gli oggetti riportati su S/4HANA non sono più lenti della versione ECC sugli stessi dati |
| Decommissioning | `CC_USAGE`, `CC_RETIRE_CANDIDATES`, `CC_RETIRE_USAGE` | Esecuzioni e carico dal SQL Monitor come indizi per A-16; decide sempre A-02 |
| Sviluppo singolo | `ABAP_PERFORMANCE`, `HANA_SQL_TESTS`, `ANALYTICS_PERFORMANCE` | Tempi del percorso principale contro l'obiettivo della specifica |

Oggi A-17 non ha ancora una riga in `AgentBlueprints.csv` (G12 da costruire): la skill si usa dentro i passi esistenti,
con le loro skill (`debug-slow-sql`, `abap-sql-amdp`, `sap-sqlscript`, `mcp-hana-cli`, `mcp-nova-arc-1`).

## 2. I dati: sempre da export, mai collegati alla produzione

La produzione non si collega mai (docs/wolf/27, sezione 8). Il SQL Monitor (SQLM) raccoglie in produzione, con un costo
dichiarato da SAP sotto il 3%, per ogni istruzione: esecuzioni, tempo (min, max, medio), righe lette o cambiate,
punto di ingresso (transazione, report, RFC, URL, job, update task) e posizione nel sorgente.

| Passo | Chi | Come |
|---|---|---|
| Accendere SQLM in produzione ed esportarlo | Basis | File ZIP dell'export, o snapshot via RFC nel sistema di sviluppo |
| Caricare lo snapshot | Basis o lo sviluppatore con l'autorizzazione | SWLT (SQL Performance Tuning Worklist) del sistema di sviluppo, oppure l'export in `docs/program/exports/` |
| Leggere e incrociare | A-17 | SWLT unisce i dati del SQL Monitor con i controlli statici; scrivi data dell'export e periodo coperto |

Senza export il passo resta una deviazione esplicita (`CC_PERFORMANCE`). Non si «ricostruisce» il carico a mano.

## 3. Le regole per il codice custom su SAP HANA

| Codice | Problema | Correzione più economica | Come si trova |
|---|---|---|---|
| PERF-01 | `SELECT` dentro `LOOP` o `SELECT ... ENDSELECT` annidati | Una lettura di massa: join, vista CDS, subquery, o `FOR ALL ENTRIES` | Controlli `PERFORMANCE_DB`; tante esecuzioni in SQLM |
| PERF-02 | `FOR ALL ENTRIES` con la tabella interna vuota: la `WHERE` intera è ignorata e si legge tutta la tabella | `IF itab IS NOT INITIAL` prima del `SELECT` | Controllo di `FUNCTIONAL_DB_ADDITION`; tante righe in SQLM |
| PERF-03 | `SELECT *` o colonne mai usate | Solo le colonne che servono, o una vista che le ha | Controlli di prestazioni; righe e volume in SQLM |
| PERF-04 | Nessun `ORDER BY` dove il codice conta su un ordine (`READ ... BINARY SEARCH`, `DELETE ADJACENT DUPLICATES`, primo record): su SAP HANA l'ordine implicito non c'è | `ORDER BY` o `SORT` esplicito | «Search problematic statement…w/o ORDER BY» in `FUNCTIONAL_DB`: errore vero, non indizio |
| PERF-05 | Logica in ABAP su grandi volumi (somme, raggruppamenti, filtri dopo la lettura) | Prima ABAP SQL moderno o vista CDS; AMDP solo se serve una funzione che ABAP SQL non ha, o per non portare avanti e indietro grandi volumi | SQLM (righe molto sopra il risultato) |
| PERF-06 | Stessi dati letti più volte | Buffer di tabella (se letta spesso e cambiata di rado) o lettura una volta sola | SQLM (stessa istruzione, molte esecuzioni per sessione) |
| PERF-07 | `WHERE` che non usa la chiave o restrizioni troppo larghe | Condizioni più strette; un indice secondario solo con il DBA (§6) | ST05 e piano di esecuzione |

Nel Clean Core un AMDP non è ABAP Cloud di default: prima di proporlo controlla con `released-abap-classes` e con
Nova ARC-1 che il livello obiettivo lo ammetta. Una vista CDS nuova segue `@ObjectModel.usageType` (cds_performance).

## 4. Gli strumenti di Nova

| Cosa | Strumento | Limiti |
|---|---|---|
| Sorgente, where-used, viste CDS | Nova ARC-1 `SAPRead`, `SAPSearch`, `SAPNavigate` | Sola lettura |
| SQL generato da una vista CDS | `SAPDiagnose cds_sql` | — |
| Tempi di un servizio OData e del `$batch` | `SAPDiagnose odata_perf` | Test di business: solo se la route lo permette |
| Traccia SQL (ST05) | `SAPDiagnose sql_trace_state`, `set_sql_trace_state`, `sql_trace_directory` | Accendere è una scrittura; fuori dallo sviluppo sono monitoraggio e la route li può negare |
| ATC e Code Inspector di prestazioni | `SAPDiagnose atc_variants`, poi `atc` con `PERFORMANCE_DB` se c'è nel sistema | Lotti di 20 oggetti o un package `DEVC` |
| ABAP Unit, dump nuovi | `SAPDiagnose unittest`, `dumps` | — |
| Conteggi e volumi di prova | `SAPQuery` (SQL libero) o `SAPRead TABLE_CONTENTS` | Solo per gli agenti che testano e sulla route dei dati della corsa (`routing().tableData`) |
| SAP HANA Cloud | `mcp-hana-cli` (`queryPlan`, `expensiveStatements`); SQLScript Code Analyzer con `sap-sqlscript` | — |

Se la route nega un'azione, non la si aggira: il dato lo fornisce una persona.

## 5. Misurare prima e dopo: cosa vuol dire «non peggio»

1. **Stessi dati**: stesso sistema, stesso mandante, stessa variante o stessi parametri, stesso volume. Scrivi quali.
2. **Prima** la misura sulla versione di partenza (per la Double Maintenance quella ECC, letta in sola lettura, o il
   valore dell'export SQLM); **dopo** sulla versione nuova. Tre esecuzioni, la prima scartata (buffer freddi).
3. **Tre numeri** per istruzione o per percorso: tempo totale, tempo di database, numero di chiamate al database (e
   righe lette). Da ST05 o SAT (in ADT l'ABAP Profiler), o dal tempo del servizio con `odata_perf`.
4. **Esito** (soglie di lavoro di questa skill, da confermare: «Da verificare»):

| Esito | Regola |
|---|---|
| `BETTER` | Tempo di database o chiamate giù di almeno il 20%, il resto non peggio |
| `SAME` | Tempo totale e di database entro +10%, chiamate non aumentate |
| `WORSE` | Oltre +10% su un tempo, o più chiamate al database, o un controllo `PERFORMANCE_DB` nuovo sull'oggetto |
| `NOT_MEASURED` | Nessun dato confrontabile: deviazione esplicita, con il motivo |

Il risultato funzionale è lo stesso (stesse righe, stesso ordine dove conta): lo rilegge `explain-abap-code`. Un
`WORSE` non chiude il passo: torna a chi ha cambiato l'oggetto o va a una persona (§7).

Dove scrivere: `docs/program/performance.md` (`CC_PERFORMANCE`), `docs/performance.md` della wave (`CCW_SQL` e il
controllo «non peggio»), `docs/technical.md` sezione Prestazioni (sviluppo singolo).

## 6. Mai

- Mai una traccia (ST05, SAT, SQL trace) in produzione senza l'approvazione scritta di Basis e del responsabile.
- Mai creare, cambiare o togliere un indice, né cambiare il buffering di una tabella SAP: lo propone A-17, lo decide e
  lo fa il DBA (o Basis), dopo il piano di esecuzione.
- Mai scrivere in produzione né su un sistema sorgente della Double Maintenance (R40, regola 2).
- Mai lasciare accesa una traccia: chi la accende la spegne nello stesso passo.
- Mai «migliorare» togliendo righe o controlli: un risultato diverso è un errore, non un'ottimizzazione.
- Mai proporre un ritiro per carico basso: è un indizio per A-16, decide A-02.

## 7. Cosa va a una persona

| Caso | Chi |
|---|---|
| Accendere SQLM in produzione, esportarlo, caricare lo snapshot | Basis |
| Una traccia fuori dallo sviluppo | Basis e il responsabile del programma |
| Un indice secondario, il buffering, un parametro di SAP HANA | DBA |
| Un `WORSE` che resta dopo la correzione, o una correzione che cambia il comportamento | Architetto tecnico (A-02) |
| Un obiettivo di tempo che manca nella specifica | Referente funzionale |

Si chiede con `node .claude/nova/install.mjs ask <PASSO> --for "<chi>" --what "<cosa e dove sono i dati>"`.

## 8. Output

- l'elenco delle istruzioni con codice di regola (PERF-01…07), causa, correzione e misure prima e dopo;
- l'esito per oggetto (`BETTER`, `SAME`, `WORSE`, `NOT_MEASURED`) e i dati usati;
- per il decommissioning: esecuzioni, righe e punto di ingresso dal SQL Monitor per gli oggetti candidati, con il periodo.

Fonti in [`references/sources.md`](references/sources.md).
