# Dossier — unità ZNOVA_MATNR18

- **Unità**: ZNOVA_MATNR18
- **Oggetti**: TTYP ZNOVA_TT_MATKEY; TABL ZNOVA_S_MATKEY; DOMA ZNOVA_MATNR18; DTEL ZNOVA_MATNR18; DOMA ZNOVA_DOC_KEY; DTEL ZNOVA_DOC_KEY
- **Package**: ZNOVA
- **Livello oggi → raggiungibile**: A → A (da confermare)
- **Strada**: mantenimento a livello A; allargamento dei tipi a 40 caratteri solo se lo decide D-MATNR-40
- **Revisione A-02**: DA CONFERMARE, 12/12/2026: Tipi DDIC propri già al livello A; il tipo tabella ZNOVA_TT_MATKEY non è misurabile dall'ATC (livello derivato). Il dominio MATNR sul sistema è di 40 caratteri: ZNOVA_MATNR18 (18) e ZNOVA_DOC_KEY (dominio di 30; la chiave WMS di oggi è 4+18 = 22, con il materiale di 40 caratteri diventerebbe 44) non lo seguono; l'allargamento non cambia il livello Clean Core ma è un rischio funzionale di troncamento, deciso in D-MATNR-40.
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA.md

> Rettifica dopo la revisione di A-02: l'«allargamento fuori dal piano» è sostituito da un passo condizionato a D-MATNR-40 (impegno da 0 a 2 giornate; totale del piano 0,5-3 invece di 0,5-1). Fatto nuovo letto sul sistema: il dominio MATNR è CHAR 40 attivo (conversion exit MATN1) e MARA-MATNR lo usa; ZNOVA_MATNR18 (CHAR 18) non lo segue.

## Analisi funzionale

- **Processo di business**: Tipi di dato della chiave materiale usata nell'interfaccia con il vecchio sistema di magazzino (WMS): il numero materiale a 18 caratteri (ZNOVA_MATNR18), la chiave documento «plant(4) + materiale(18)» in 30 caratteri (ZNOVA_DOC_KEY), la struttura ZNOVA_S_MATKEY (materiale, plant, magazzino) e la tabella di tali strutture ZNOVA_TT_MATKEY. Non sono un processo ma tipi condivisi da più oggetti.
- **Chi la usa**: Sono usati da ZNOVA_PRCACHE (chiave della cache prezzi per gli agenti, letta da ZNOVA_SD_PRICE_LIST), dal gruppo di funzioni ZNOVA_MM_UTIL (Z_NOVA_MM_MATNR_INPUT), da ZCL_NOVA_MM_MATERIAL (chiave WMS) e dal gruppo ZNOVA_OB_UNUSED_RFC (candidato al ritiro). Owner di business non letto.
- **Quando**: Ogni volta che i programmi che li usano costruiscono o scompongono una chiave WMS o leggono la cache prezzi; frequenza non letta.
- **Impatti**: Un cambio di lunghezza o tipo si propaga a 4 unità (ZNOVA_SD_PRICE_LIST, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL, ZNOVA_OB_UNUSED_RFC) e al formato scambiato con il vecchio WMS (contratto di interfaccia non letto). Rischio funzionale, non di livello Clean Core: in S/4HANA 2025 MATNR è a 40 caratteri e i campi a 18 troncano i material number lunghi.

## Codice e where-used

**Struttura (letta dalle definizioni)**
- DOMA ZNOVA_MATNR18: CHAR 18, lunghezza di output 18, nessuna conversion exit, nessun valore fisso. DTEL ZNOVA_MATNR18 sul dominio (etichette «Material», «Material 18», «Legacy material no.»).
- DOMA ZNOVA_DOC_KEY: CHAR 30; DTEL ZNOVA_DOC_KEY sul dominio («Legacy document key (plant + material)»).
- TABL (struttura) ZNOVA_S_MATKEY: MATNR18 (ZNOVA_MATNR18), WERKS (WERKS_D), LGORT (LGORT_D); enhancement NOT_EXTENSIBLE.
- TTYP ZNOVA_TT_MATKEY: tabella standard, chiave non univoca, riga ZNOVA_S_MATKEY.

**Tabelle lette/scritte**: nessuna; **chiamate**: nessuna (solo tipi DDIC).

**Where-used** (statico, 12/12/2026): DTEL ZNOVA_MATNR18 → TABL ZNOVA_S_MATKEY, TABL ZNOVA_PRCACHE (campo chiave MATNR18, r.9 della definizione), FUGR ZNOVA_MM_UTIL / Z_NOVA_MM_MATNR_INPUT (parametro EV_MATNR), FUGR ZNOVA_OB_UNUSED_RFC / Z_NOVA_OB_GET_STOCK_OLD (parametro IV_MATNR), CLAS ZCL_NOVA_MM_MATERIAL (SPLIT_WMS_KEY, parametro EV_MATNR). DTEL ZNOVA_DOC_KEY → CLAS ZCL_NOVA_MM_MATERIAL (BUILD_WMS_KEY restituisce la chiave; SPLIT_WMS_KEY la riceve). TABL ZNOVA_S_MATKEY → TTYP ZNOVA_TT_MATKEY. TTYP ZNOVA_TT_MATKEY e i due domini: nessun riferimento statico. ZNOVA_PRCACHE è membro dell'unità ZNOVA_SD_PRICE_LIST (letta da ZNOVA_SD_PRICE_LIST r.21 e r.29, record a 18 caratteri).

**Fatto del sorgente rilevante** (ZCL_NOVA_MM_MATERIAL, altra unità): BUILD_WMS_KEY copia MATNR in una variabile CHAR 18 (silenziosamente troncata) e la mette a offset 4 di una chiave da 30 caratteri; con MATNR a 40 caratteri la chiave «plant + materiale» sarebbe di 44 caratteri, oltre i 30 del dominio ZNOVA_DOC_KEY.

**Cloni**: nessun indizio di copia da oggetti SAP (cloneOf vuoto, cloneSimilarity 0; clones.md).

- **Righe lette**: 38
- **Chiamanti**: TABL ZNOVA_PRCACHE → PROG ZNOVA_SD_PRICE_LIST [ZNOVA_SD]; FUGR ZNOVA_MM_UTIL / Z_NOVA_MM_MATNR_INPUT [ZNOVA_MM]; CLAS ZCL_NOVA_MM_MATERIAL [ZNOVA_MM]; FUGR ZNOVA_OB_UNUSED_RFC / Z_NOVA_OB_GET_STOCK_OLD [ZNOVA_OBSOLETE]

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

| Oggetto | Uso | Stato | Successore | Fonte |
|---|---|---|---|---|
| DTEL WERKS_D | tipo del campo WERKS di ZNOVA_S_MATKEY | non letto | — | Sorgente della struttura letto; stato di rilascio non letto — gap |
| DTEL LGORT_D | tipo del campo LGORT di ZNOVA_S_MATKEY | non letto | — | Sorgente della struttura letto; stato di rilascio non letto — gap |

**Mappa campo per campo (letta sul sistema, revisione di A-02, 12/12/2026)**:

| Da | A | Nota |
|---|---|---|
| ZNOVA_MATNR18 (CHAR 18) | elemento Product di I_Product (dominio MATNR, CHAR 40, conversion exit MATN1) | letto (review/DOMA-MATNR.txt, DTEL-MATNR.txt; MARA-MATNR TYPE matnr in review/TABL-MARA-grepMATNR.txt r.15): il tipo proprio non segue il dominio |
| ZNOVA_DOC_KEY (dominio di 30) | chiave WMS 4 + materiale | oggi 22, con 40 caratteri diventa 44 e non sta nel dominio |
| ZNOVA_PRCACHE, chiave materiale (CHAR 18) | tipo allargato | conversione della tabella (passaggio al database) |

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Field Length Extension (MATNR 18 → 40 caratteri), SAP Help S/4HANA on-premise 2025.002: help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html; Simplification List 2025 (snippet) · letto il 2026-12-12. Dice: «the field length of the MATNR field on the database has been extended from 18 to 40 characters». ID dell'item 2025 e nota: non verificati (il PDF SIMPL_OP2025 non è leggibile). Perché conta: I campi a 18 caratteri troncano i material number lunghi dove il dato lascia il sistema.
- **CR** — Cloudification Repository / API Release State, MARA; sorgente DDLS I_PRODUCT · stato: C1 NOT_TO_BE_RELEASED -> I_PRODUCT · successore: I_PRODUCT (campo Product) · letto il 2026-12-12. Dice: API_STATE sul sistema S4H: MARA non rilasciata, successore I_PRODUCT (elemento Product verificato nel sorgente della vista, 12/12/2026). La lunghezza dell'elemento Product non è stata letta. Perché conta: Il successore di MARA-MATNR non ha la stessa lunghezza dei tipi a 18 caratteri dell'unità.
- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.

## Rilievi ATC

Nessun finding Clean Core.

Nessun finding Clean Core sui 5 oggetti su cui l'ATC è stato eseguito (dominio, elementi dati, struttura). **Sul TTYP ZNOVA_TT_MATKEY l'ATC non è stato eseguito** (tipo non accettato): nessun risultato, non «0 finding»; il livello A del tipo è derivato dalla definizione letta (rowType ZNOVA_S_MATKEY, misurata A), non misurato. Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) i 5 oggetti su cui l'ATC è stato eseguito (due domini, due elementi dati, la struttura) hanno 0 finding Clean Core: sono tipi DDIC senza accesso a oggetti SAP, quindi A; (2) il TTYP non è accettato dall'ATC: nessuna misura, ma la sua definizione dipende solo dalla struttura ZNOVA_S_MATKEY (A) e da nessun altro oggetto, per cui l'unità resta A «da confermare» e l'oggetto ha stato TO_ADAPT (evidenza che manca, mai D); (3) nessuna chiamata, nessuna UI, nessuna tabella SAP letta o scritta. Ne segue mantenimento a livello A. Il rischio che le fonti segnalano (MATNR 40 caratteri, Simplification List 2025, Help 2025.002) non cambia il livello: è un rischio funzionale che si manifesta dove il dato lascia il sistema (chiave WMS a 30 caratteri, record della cache prezzi a 18 caratteri, parametro dell'RFC del vecchio WMS). Il ritiro non è possibile finché 4 unità usano i tipi; il back to standard non ha una funzione SAP verificata (il tipo SAP MATNR esiste ma la sostituzione cambia il contratto con il vecchio WMS, non letto).
- Stima (CR_ESTIMATE): il piano dà da 0,5 a 1,0 giorni persona con confidenza media; non cambia il livello né la strada.

**Giudizio di A-02 (12/12/2026): DA CONFERMARE, livello A.** I tipi sono già al livello A; il tipo tabella ZNOVA_TT_MATKEY non è misurabile dall'ATC e si conferma con la sintassi cloud (mezza giornata). Fatto nuovo: MATNR è CHAR 40 sul sistema; ZNOVA_MATNR18 e ZNOVA_DOC_KEY non lo seguono. L'allargamento non cambia il livello Clean Core ma è un rischio funzionale di troncamento: diventa un passo condizionato a D-MATNR-40 (0-2 giornate; piano 0,5-3). Punto da verificare: livello del tipo tabella e lunghezza dei numeri materiale in uso (OMSL, non letta). Impegno: 0,25-0,5 per la prova; 1-2 in più se si allarga.

## Opzioni

### Mantenere i tipi a 18 caratteri, TTYP da confermare  (ON_STACK, livello A)

Nessuna modifica; si conferma il TTYP con ATC o language version e si lascia a una decisione separata la lunghezza dei material number.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Cosa dice SAP/ATC: 0 finding Clean Core su 5 oggetti; il TTYP è A solo derivato dalla definizione (ipotesi). |
| Impegno | 5 | Fatto: nessuna modifica; resta la conferma del TTYP (ipotesi: lavoro minimo). |
| Rischio | 3 | Cosa dice SAP: MATNR a 40 caratteri (Simplification List 2025, snippet); i tipi a 18 troncano i numeri lunghi (BUILD_WMS_KEY copia in CHAR 18) — rischio di troncamento dati, non letto sul sistema reale (ipotesi sull'impatto). |
| Impatto sul business | 4 | Fatto: nessun cambiamento per ZNOVA_SD_PRICE_LIST, ZNOVA_MM_UTIL e ZCL_NOVA_MM_MATERIAL; ipotesi: i material number reali sono tutti ≤ 18 caratteri (non letto). |
| Dipendenze e prerequisiti | 5 | Fatto: nessun prerequisito (nessuna modifica ai 4 utilizzatori). |
| Sostenibilità negli upgrade | 3 | Cosa dice SAP: la lunghezza standard è 40; ipotesi: un futuro materiale lungo romperebbe l'interfaccia con il vecchio WMS. |
| Costo | 5 | Ipotesi: costo nullo salvo la conferma del TTYP. |

Pro:
- nessun intervento su 4 unità che usano i tipi
- livello A misurato su 5 oggetti su 6

Contro:
- i material number oltre 18 caratteri sono troncati dove si usano questi tipi
- il TTYP non è misurato

### Allineare i tipi a 40 caratteri (variante, livello A)  (ON_STACK, livello A)

Sostituire ZNOVA_MATNR18 con il tipo SAP del material number a 40 caratteri e allargare ZNOVA_DOC_KEY a ≥ 44 caratteri nei 4 utilizzatori. Possibile solo se il vecchio WMS accetta il nuovo formato: contratto non letto.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: resta A (nessun accesso a oggetti SAP non rilasciati); stato di rilascio del data element MATNR non letto. |
| Impegno | 2 | Fatto: i tipi sono usati in 5 punti di 4 unità (where-used); ipotesi: tocca anche formato e dati della cache prezzi. |
| Rischio | 2 | Fatto: BUILD_WMS_KEY mette il materiale a offset 4 di una chiave da 30 caratteri; con 40 caratteri la chiave è di 44: la modifica cambia il formato dell'interfaccia (contratto non letto). |
| Impatto sul business | 3 | Ipotesi: dipende dall'accordo con chi usa l'interfaccia del vecchio WMS (non letto). |
| Dipendenze e prerequisiti | 2 | Fatto: richiede decisione comune con le unità ZNOVA_SD_PRICE_LIST, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL e ZNOVA_OB_UNUSED_RFC e con il vecchio WMS. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: 40 caratteri è la lunghezza standard in S/4HANA 2025 (Simplification List, snippet). |
| Costo | 2 | Ipotesi: costo medio-alto per le conversioni e i test sui 4 utilizzatori. |

Pro:
- elimina il rischio di troncamento

Contro:
- tocca 4 unità e la chiave scambiata con il vecchio WMS
- dati già memorizzati in ZNOVA_PRCACHE (chiave) da convertire

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ ZNOVA_MATNR18: Non applicabile: sono tipi DDIC condivisi da oggetti nello stesso sistema (ZNOVA_PRCACHE, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL); non c'è logica da spostare.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare ZNOVA_MATNR18 su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per ZNOVA_MATNR18 senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per ZNOVA_MATNR18. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per ZNOVA_MATNR18. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di ZNOVA_MATNR18. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per ZNOVA_MATNR18. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per ZNOVA_MATNR18. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ ZNOVA_MATNR18: Nessuna funzione standard identificata: il tipo SAP MATNR esiste, ma non è una funzione che copra il bisogno e non è stato verificato come sostituto contrattuale per il vecchio WMS.

_Nessuna funzione standard identificata: non punteggiata._

### Ritiro  (RETIRE)

Non possibile ora: i tipi sono usati da ZNOVA_PRCACHE (ZNOVA_SD_PRICE_LIST), ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL e ZNOVA_OB_UNUSED_RFC; se queste unità uscissero dal perimetro andrebbero ritirati insieme (decommissioning).

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

## Alternative scartate

- **Back to standard**: ZNOVA_MATNR18: I tipi descrivono il formato della chiave del vecchio WMS (plant 4 + materiale 18); non esiste una funzione SAP verificata che li sostituisca con parità: «non verificato».
- **Ritiro**: ZNOVA_MATNR18: Usati da 4 unità (ZNOVA_PRCACHE, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL, ZNOVA_OB_UNUSED_RFC); nessun segnale di non uso. Non punteggiato.
- **Side-by-side BTP / ibrido / wrapper / Key User**: ZNOVA_MATNR18: Non applicabili: tipi DDIC già A, senza logica, senza API classica da isolare.
- **Allineamento a 40 caratteri come prima scelta**: ZNOVA_MATNR18: Non scelto ora: cambia l'interfaccia con il vecchio WMS (contratto non letto) e non alza il livello Clean Core (già A); va deciso separatamente con i proprietari delle 4 unità.

## Decisione comune

Nessuna decisione comune di refactoring: l'unità è mantenimento a livello A. Il tema MATNR 40 caratteri tocca altre unità (ZNOVA_SD_PRICE_LIST, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL, ZNOVA_OB_UNUSED_RFC) ma non è in decisions.json: è un punto da portare all'architetto A-02 (CC_POTENTIAL_REVIEW).

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- TTYP ZNOVA_TT_MATKEY: ATC non eseguito sul tipo; il livello A è derivato dalla definizione letta, non misurato. — Leggere la language version dell'oggetto o spostarlo nel package ABAP Cloud e rilanciare l'ATC; fino ad allora stato TO_ADAPT.
- Stato di rilascio dei data element standard WERKS_D e LGORT_D usati dalla struttura: non letto. — Leggere lo stato di rilascio sul sistema (API_STATE) prima di dichiarare A definitivo.
- Uso reale dei campi a 18 caratteri con material number a 40 caratteri; contratto di interfaccia con il vecchio WMS: non letti. — Servono dati di prodotto (lunghezza reale dei numeri materiale) e il proprietario dell'interfaccia WMS.
- ID del Simplification Item 2025 sul campo MATNR e testo della nota: non verificati (PDF SIMPL_OP2025 non leggibile, me.sap.com non accessibile). — Leggere il PDF della Simplification List 2025 o la nota con le credenziali SAP.
- Language version del package: non letta (invariante 6). — Come per il TTYP.

- Punto da verificare dopo la revisione (da confermare nel programma Clean Core, in CRW_APPROVE): livello del tipo tabella con la sintassi cloud, lunghezza del numero materiale in uso (OMSL, non letta), accordo con il WMS sulla chiave documento. — Prova di sintassi nel package cloud; dati di prodotto; proprietario dell'interfaccia WMS.

## Stima dell'impegno

- Impegno: da 0,5 a 3,0 giorni persona; confidenza media.
- Perché: spostamento dei tipi e misura del tipo tabella (mezza giornata per passo); l'allargamento al tipo di 40 caratteri è un passo condizionato a D-MATNR-40 con conversione di ZNOVA_PRCACHE (campo chiave) e relativo passaggio al database; confidenza media perché la lunghezza in uso e l'accordo con il WMS non sono letti
- Livello obiettivo del piano: A.

Sintesi del piano:
Si spostano i tipi nel package cloud, si misura il tipo tabella e, solo se D-MATNR-40 sceglie l'allargamento, ZNOVA_MATNR18 passa a 40 caratteri con la chiave documento e la chiave di ZNOVA_PRCACHE.

- Passo 1 (organizzativo): Portare i tipi DDIC della chiave materiale nel package con ABAP for Cloud Development (0,25-0,5 giorni persona).
- Passo 2 (organizzativo): Confermare il livello del tipo tabella ZNOVA_TT_MATKEY con l'ATC e la sintassi cloud (0,25-0,5 giorni persona).
- Passo 3 (organizzativo): Solo se D-MATNR-40 sceglie l'allargamento: portare ZNOVA_MATNR18 al tipo dell'elemento Product (40 caratteri), allargare ZNOVA_DOC_KEY e la chiave di ZNOVA_PRCACHE (0-2 giorni persona).

Dipende da: D-ABAP-CLOUD-TARGET, D-MATNR-40.

Punti aperti:
- D-MATNR-40: allargare o no; la lunghezza del numero materiale in uso (non letta) e il contratto con il consumer WMS dicono quanto pesa il troncamento.
- Se WERKS_D e LGORT_D sono ammessi in ABAP for Cloud Development: non letto.
- Livello del tipo tabella ZNOVA_TT_MATKEY: lo dice il controllo di sintassi del passo 2.
