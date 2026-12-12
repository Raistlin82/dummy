# Dossier — unità ZCL_NOVA_LOGGER

- **Unità**: ZCL_NOVA_LOGGER
- **Oggetti**: CLAS ZCL_NOVA_LOGGER; INTF ZIF_NOVA_LOGGER; TABL ZNOVA_RUNLOG; DTEL ZNOVA_RUN_ID; DTEL ZNOVA_RUN_STATUS; DOMA ZNOVA_RUN_STATUS
- **Package**: ZNOVA
- **Livello oggi → raggiungibile**: A → A (confermato dopo la revisione)
- **Strada**: mantenimento a livello A, con prova nel package cloud (D-ABAP-CLOUD-TARGET)
- **Revisione A-02**: CONFERMATA, 12/12/2026: Classe, interfaccia, tabella e tipi propri usano solo API rilasciate (nessun rilievo Clean Core); non c'è nessuna dipendenza SAP da sostituire; serve solo la prova nel package cloud (D-ABAP-CLOUD-TARGET).
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA.md

> Rettifica dopo la revisione di A-02: il piano resta di due passi senza riscrittura, ma ora l'impegno è ripartito per passo (spostamento nel package cloud 0,25-0,5, sintassi e ATC cloud 0,25-0,5; totale invariato 0,5-1); per utente e ora il codice proposto usa CL_ABAP_CONTEXT_INFO (rilasciata, C1) se la sintassi cloud contesta SY-UNAME o SY-UZEIT al posto di una classe «non verificata come rilasciata»; il ripiego del costruttore (SY-UZEIT in un run id di 32 caratteri) entra nei rischi di qualità.

## Analisi funzionale

- **Processo di business**: Registro delle esecuzioni del codice custom Acme: ogni chiamata a log() accumula una riga (oggetto, stato S/W/E, testo, utente, timestamp) e save() la scrive nella tabella ZNOVA_RUNLOG con un identificativo di esecuzione (UUID a 32 caratteri). Non è un processo di business ma un servizio tecnico di tracciatura.
- **Chi la usa**: Il gruppo di funzioni ZNOVA_SD_EXIT (ZNOVA_SD), modulo Z_NOVA_SD_CHECK_ORDER: crea ZCL_NOVA_LOGGER (sorgente r.56) e registra un messaggio di tipo warning (r.58). Altri chiamanti non sono visibili al where-used statico; owner di business non letto.
- **Quando**: Ogni volta che Z_NOVA_SD_CHECK_ORDER viene eseguita; da chi e con quale frequenza non è letto (dati d'uso non disponibili).
- **Impatti**: Se la classe o la tabella cambiano, il controllo ordini perde la tracciatura; la tabella ha classe di consegna A e manutenzione dati ristretta. Nessun impatto su dati SAP standard (scrive solo nella tabella Z).

## Codice e where-used

**Struttura**
- CLAS ZCL_NOVA_LOGGER (49 righe): costruttore (run id da CL_SYSTEM_UUID=>CREATE_UUID_C32_STATIC, r.19; in caso di CX_UUID_ERROR ripiega su SY-UZEIT, r.21), ZIF_NOVA_LOGGER~LOG (accumula in MT_ENTRIES, r.28-39), ZIF_NOVA_LOGGER~SAVE (MODIFY ZNOVA_RUNLOG FROM TABLE, r.45).
- INTF ZIF_NOVA_LOGGER (19 righe): tipo TY_STATUS, costanti C_STATUS (S/W/E), metodi LOG e SAVE.
- TABL ZNOVA_RUNLOG: chiave MANDT, RUN_ID (CHAR 32), SEQNR (INT4); campi OBJ_NAME CHAR 40, STATUS (ZNOVA_RUN_STATUS, CHAR 1), MSG_TEXT CHAR 120, CREATED_BY CHAR 12, CREATED_AT TIMESTAMPL; classe di consegna A, categoria trasparente, enhancement NOT_EXTENSIBLE.
- DTEL ZNOVA_RUN_ID (tipo predefinito CHAR 32); DOMA/DTEL ZNOVA_RUN_STATUS (CHAR 1, valori fissi S Success, W Warning, E Error).

**Tabelle lette/scritte**: scrive ZNOVA_RUNLOG (MODIFY); nessuna tabella SAP. **Chiamate**: CL_SYSTEM_UUID, CX_UUID_ERROR; nessuna chiamata dinamica, nessun Native SQL, nessun batch input.

**Cloni**: nessun indizio di copia da un oggetto SAP (cloneOf vuoto, cloneSimilarity 0; docs/program/research/clones.md: per classi e DDIC Z non si sono trovati indizi, la riscrittura totale di una copia resta non verificata).

**Where-used** (statico, 12/12/2026): CLAS e INTF usati da FUGR ZNOVA_SD_EXIT e dal modulo Z_NOVA_SD_CHECK_ORDER [ZNOVA_SD]; ZNOVA_RUNLOG solo dalla classe; DTEL/DOMA tra loro e dalla tabella. Nessun chiamante fuori dai package ZNOVA*.

- **Righe lette**: 85
- **Chiamanti**: FUGR ZNOVA_SD_EXIT / FUNC Z_NOVA_SD_CHECK_ORDER [ZNOVA_SD]

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| CLAS CL_SYSTEM_UUID | CREATE_UUID_C32_STATIC nel costruttore (r.19) | C1=RELEASED; C4=NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026 — nessun conflitto rilevato |
| CLAS CX_UUID_ERROR | CATCH nel costruttore (r.20) | C1=RELEASED; C4=NOT_RELEASED | — | Stato di rilascio letto sul sistema S4H, 12/12/2026 — nessun conflitto rilevato |

## Cosa dice SAP

- **CR** — Cloudification Repository / API Release State, CL_SYSTEM_UUID e CX_UUID_ERROR · stato: C1 RELEASED (API_STATE sistema); A released (dataset) · letto il 2026-12-12. Dice: Classe rilasciata per il livello A; stato letto sul sistema S4H e confermato dal dataset SAP/abap-atc-cr-cv-s4hc (system_type on_premise/private_cloud come proxy, release del dataset non dichiarata). Perché conta: È l'unico oggetto SAP usato dal codice, ed è rilasciato: spiega il livello A.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach: marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/ (nota 3578329 citata, testo non letto) · letto il 2026-12-12. Dice: Livello A = rilasciato / ABAP Cloud; livello B = API classiche (per esempio IDoc o ALV Grid); livello C = oggetti interni SAP; livello D = nessuna API. Perché conta: Definisce i quattro livelli e dice che il livello B è ammesso on-premise come ripiego.

- **API_HUB** — CL_ABAP_CONTEXT_INFO, stato di rilascio letto sul sistema · stato: C1 RELEASED · letto il 2026-12-12. Dice: Classe rilasciata con GET_USER_TECHNICAL_NAME, GET_SYSTEM_DATE e GET_SYSTEM_TIME (file grezzo review/API_STATE-CLAS-CL_ABAP_CONTEXT_INFO.json). Perché conta: È la sostituzione rilasciata di SY-UNAME e SY-UZEIT se la sintassi cloud li segnala.
- **API_HUB** — CL_SYSTEM_UUID, stato di rilascio riletto sul sistema · stato: C1 RELEASED · letto il 2026-12-12. Dice: Classe rilasciata per generare UUID (review/API_STATE-CLAS-CL_SYSTEM_UUID.json). Perché conta: Serve anche per correggere il ripiego del costruttore, che oggi riempie il run id con l'ora.

## Rilievi ATC

Nessun finding Clean Core.

Nessun finding Clean Core. Dei 2 finding totali (CLAS e INTF, priorità 3, check «Prerequisites for the extended program check (SLIN)») nessuno è Clean Core: segnalano la configurazione dei fusi orari del sistema S4H (tabella TTZCU, nota SAP 481835), non il codice. Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) i 6 membri hanno 0 finding Clean Core con la variante Z_CLEAN_CORE (atc-ZNOVA.json), quindi livello A per la regola del programma (nessun finding = A); (2) il codice usa solo ABAP SQL su una tabella Z (MODIFY) e due oggetti SAP, CL_SYSTEM_UUID e CX_UUID_ERROR, entrambi C1=RELEASED sul sistema; (3) nessun Native SQL, nessuna chiamata dinamica, nessuna UI. Ne segue che l'unità è già al livello obiettivo e la matrice (DECISION_MATRIX) dà mantenimento a livello A: non c'è nulla da portare a un livello più alto e nessuna estensione su SAP BTP è necessaria. Il solo limite dell'evidenza è che A deriva dall'assenza di finding: la language version del package non è stata letta (invariante 6), quindi la conferma resta al gate del piano. Il ritiro non è un'alternativa: c'è un chiamante statico (Z_NOVA_SD_CHECK_ORDER) e non c'è alcun segnale di non uso; il back to standard non ha una funzione SAP verificata che copra la tracciatura applicativa.
- Stima (CR_ESTIMATE): il piano dà da 0,5 a 1,0 giorni persona con confidenza media; non cambia il livello né la strada.

**Giudizio di A-02 (12/12/2026): CONFERMATA, livello A.** La classe, l'interfaccia, la tabella e i tipi usano solo API rilasciate e non c'è nulla da sostituire; il livello A resta e la prova è il controllo di sintassi e ATC nel package cloud. Piano corretto: impegno ripartito per passo (0,25-0,5 + 0,25-0,5; totale 0,5-1) e per utente e ora CL_ABAP_CONTEXT_INFO (C1 rilasciata) se la sintassi cloud contesta SY-UNAME e SY-UZEIT. Rischio di qualità non Clean Core: il ripiego del costruttore riempie il run id di 32 caratteri con SY-UZEIT; si propone CL_SYSTEM_UUID.

## Opzioni

### Mantenere così com'è sullo stack  (ON_STACK, livello A)

Nessun intervento sul codice; si conferma solo la language version del package.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP/ATC: 0 finding Clean Core sui 6 membri; CL_SYSTEM_UUID e CX_UUID_ERROR C1=RELEASED sul sistema. |
| Impegno | 5 | Fatto: nessuna modifica al codice; resta un controllo della language version (ipotesi: lavoro minimo). |
| Rischio | 5 | Fatto: senza modifiche non c'è regressione; il punto aperto sulla language version non cambia il codice (ipotesi). |
| Impatto sul business | 5 | Fatto: Z_NOVA_SD_CHECK_ORDER continua a usare la stessa classe senza cambiamenti. |
| Dipendenze e prerequisiti | 4 | Fatto: nessun prerequisito tecnico; ipotesi: serve il package ABAP Cloud solo per provare la language version. |
| Sostenibilità negli upgrade | 4 | Fatto: usa solo API C1 RELEASED e ABAP SQL su tabella Z; ipotesi sul comportamento negli upgrade futuri (nessun dato letto). |
| Costo | 5 | Ipotesi: costo nullo salvo la verifica. |

Pro:
- già A con 0 finding Clean Core
- nessuna regressione possibile

Contro:
- la prova della language version non è letta

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ Non applicabile: ZCL_NOVA_LOGGER è già a livello A e scrive in ZNOVA_RUNLOG nello stesso sistema; spostare la tracciatura su SAP BTP aggiungerebbe una chiamata remota dal controllo ordini (Z_NOVA_SD_CHECK_ORDER) senza alzare nessun livello.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZCL_NOVA_LOGGER su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZCL_NOVA_LOGGER senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZCL_NOVA_LOGGER. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZCL_NOVA_LOGGER. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZCL_NOVA_LOGGER. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZCL_NOVA_LOGGER. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZCL_NOVA_LOGGER. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZCL_NOVA_LOGGER: Nessuna funzione standard identificata che sostituisca ZNOVA_RUNLOG con parità verificata (nessuna app o servizio SAP letto per questo bisogno).

_Nessuna funzione standard identificata: non punteggiata._

### Ritiro  (RETIRE)

_Non applicabile._ ZCL_NOVA_LOGGER: Non indicato: c'è un chiamante statico (Z_NOVA_SD_CHECK_ORDER) e nessun segnale di non uso; dati d'uso (SCMON/SUSG) non letti.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

## Alternative scartate

- **Back to standard**: ZCL_NOVA_LOGGER/ZNOVA_RUNLOG tracciano le esecuzioni del codice Z (Z_NOVA_SD_CHECK_ORDER); nessuna funzione SAP standard verificata copre il bisogno con parità approvata: «non verificato» (ricerca del ricercatore fino alla settima tornata).
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZCL_NOVA_LOGGER: Non applicabili: oggetti già A, senza UI, senza API classica da isolare e senza estensione di un'app standard; Key User non applicabile a una classe e a una tabella Z.
- **Ritiro**: Nessun segnale di non uso; ZCL_NOVA_LOGGER ha un chiamante statico. Non punteggiato.

## Decisione comune

Nessuna decisione comune: l'unità è già al livello A. Resta un caso fuori dalle wave; l'unico punto condiviso è la prova della language version, che dipende dal package ABAP Cloud (D-ABAP-CLOUD-TARGET) anche se questa unità non è nell'elenco di quella decisione.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Language version «ABAP for Cloud Development» dei membri non letta: il livello A deriva da «nessun finding ATC» con la variante Z_CLEAN_CORE (invariante 6). — Si prova al gate del piano leggendo la language version dell'oggetto o col package ABAP Cloud di destinazione.
- Dati d'uso reali (SCMON/SUSG non attivi al 3/12/2026) e owner di business: non letti. — Servirebbero gli snapshot SUSG consegnati da Basis; non cambiano la strada.
- Osservazione non ATC: il ripiego del costruttore assegna SY-UZEIT (ora, 6 caratteri) a un run id di 32 caratteri; è un tema di qualità, non di Clean Core. — Decide il team se correggere il ripiego del costruttore; non incide sul livello.
- Chiamanti esterni e dinamici non visibili al where-used statico. — Servirebbero i log di esecuzione o SCMON.

- Dopo la revisione di A-02 resta solo la prova nel package cloud (D-ABAP-CLOUD-TARGET) e se SY-UNAME e SY-UZEIT sono contestati dalla sintassi cloud. — Controllo di sintassi e ATC nel package di destinazione.
- Mappa campo per campo: non applicabile, nessuna tabella SAP è letta o scritta (la tabella è del cliente).

## Stima dell'impegno

- Impegno: da 0,5 a 1,0 giorni persona; confidenza media.
- Perché: solo spostamento e controllo di una classe di 49 righe senza finding ATC; nessuna riscrittura; confidenza media perché la language version del package non è provata
- Livello obiettivo del piano: A.

Sintesi del piano:
Nessuna riscrittura: il codice usa già solo API rilasciate. Si sposta in un package con ABAP for Cloud Development e si prova il livello A con sintassi e ATC.

- Passo 1 (organizzativo): Portare classe, interfaccia, tabella e tipi nel package con ABAP for Cloud Development (0,25-0,5 giorni persona).
- Passo 2: Controllo di sintassi e ATC nella language version cloud, senza modifica attesa (0,25-0,5 giorni persona).

Dipende da: D-ABAP-CLOUD-TARGET.

Punti aperti:
- Package di destinazione e language version: D-ABAP-CLOUD-TARGET è aperta.
- Se SY-UNAME e GET TIME STAMP sono ammessi in ABAP for Cloud Development lo dice il controllo di sintassi del passo 2; la sostituzione con la classe di contesto rilasciata è già indicata.
- Run id di 32 caratteri riempito dall'ora nel ripiego del costruttore: difetto di qualità che il team decide se correggere.
