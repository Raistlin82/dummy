# Dossier — unità ZCL_NOVA_FI_JOURNAL_READER

- **Unità**: ZCL_NOVA_FI_JOURNAL_READER
- **Oggetti**: CLAS ZCL_NOVA_FI_JOURNAL_READER
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: A (ATC: 0 finding Clean Core) → A
- **Strada**: mantenimento a livello A (stato del livello raggiungibile nel registro: confirmed)
- **Revisione A-02**: confermato, 12/12/2026, Legge solo I_JournalEntry (rilasciata), 0 finding ATC; resta la prova della language version nel package cloud.
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

La classe restituisce le registrazioni (numero documento, tipo, data di registrazione) di una società e di un esercizio, leggendo la vista rilasciata I_JournalEntry, ordinate per documento e limitate a 100 righe. È il modello da replicare per le altre classi di lettura FI.

**Chi la usa e quando**: Non letto: nessun chiamante statico. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Nessun intervento: non cambia nulla per chi la usa.

## Codice e where-used

**Struttura**: classe pubblica finale con il tipo ty_entry (accountingdocument, accountingdocumenttype, postingdate) e il metodo get_entries(iv_companycode, iv_fiscalyear).

**Logica** (r.21-29): SELECT accountingdocument, accountingdocumenttype, postingdate FROM i_journalentry WHERE companycode e fiscalyear ORDER BY accountingdocument INTO TABLE UP TO 100 ROWS.

**Tabelle**: nessuna; legge la vista rilasciata I_JOURNALENTRY. Nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| DDLS I_JOURNALENTRY | SELECT accountingdocument, accountingdocumenttype, postingdate (r.22-28) | C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED | — | API_STATE sul sistema S4H, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico (where-used 12/12/2026); chiamanti dinamici non visibili.

**Righe lette**: zcl_nova_fi_journal_reader.clas.abap: 30 righe, per intero; include di classe vuoti.

## Cosa dice SAP

- **API_HUB** — I_JOURNALENTRY (DDLS), stato di rilascio sul sistema S4H e sorgente DDLS letto. Release: S4CORE 109 (sistema S4H). Dice: API_STATE: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. Il sorgente DDLS espone CompanyCode, AccountingDocument, FiscalYear, AccountingDocumentType, PostingDate, DocumentDate, TransactionCurrency, AccountingDocumentCategory, AccountingDocCreatedByUser, DocumentReferenceID. Perché conta: Vista rilasciata (C1) su cui si rifanno le letture di BKPF; la mappa campi è verificata sul sorgente. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 1 finding di altri check non Clean Core non conteggiato.

Nessun finding Clean Core.

## Ragionamento

**Fatti**: nessun finding Clean Core; I_JOURNALENTRY ha C1=RELEASED sul sistema. **Livello**: A oggi e raggiungibile. **Strada**: mantenimento a livello A, nessun intervento. Resta da provare la language version «ABAP for Cloud Development» dell'oggetto (non letta): l'ATC senza finding vale come A solo con la variante nota (Z_CLEAN_CORE, copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT).

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

Nessuna mappa: l'unità non legge tabelle non rilasciate.

**Tecnica**: Nessun intervento: il codice è già sul modello rilasciato

**Stima dell'impegno**: 0.3-0.7 giorni persona, confidenza alta. Nessuna riscrittura: la stima copre solo il test unitario che manca, la lettura della language version e il trasporto.

**Revisione di A-02** (12/12/2026): confermato; piano confermato. Legge solo I_JournalEntry (rilasciata), 0 finding ATC; resta la prova della language version nel package cloud.

Rettifica dopo la revisione di A-02: nessuna, il piano è confermato.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### Mantenere (già A) (livello A)

Nessun intervento.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Fatto: ATC senza finding Clean Core; I_JOURNALENTRY C1=RELEASED letto sul sistema. |
| impegno | 5 | Fatto: nessun lavoro. |
| rischio | 5 | Fatto: nessuna modifica, nessun rischio di regressione. |
| impatto sul business | 5 | Fatto: nessun cambiamento per chi la usa. |
| dipendenze e prerequisiti | 4 | Ipotesi: language version e package ABAP Cloud non letti (D-ABAP-CLOUD-TARGET aperta). |
| sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata C1. |
| costo | 5 | Fatto: costo nullo. |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione standard verificata; e non serve: ZCL_NOVA_FI_JOURNAL_READER legge già I_JOURNALENTRY, quindi l'oggetto è al livello obiettivo.
- **Key User, side-by-side, ibrido, wrapper, livello B**: Non applicabili a ZCL_NOVA_FI_JOURNAL_READER: oggetto già al livello obiettivo.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_FI_JOURNAL_READER; dati d'uso non disponibili.

## Decisione comune

Nessuna decisione comune: oggetto già al livello A, mantenimento a livello A. Il registro lo tiene NO_CHANGE.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Language version dell'oggetto non letta.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 0.3-0.7 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: alta.
- **Da cosa dipende**: classe di 30 righe già sul modello rilasciato: nessuna riscrittura, solo un test unitario, la language version e il trasporto. Dipendenze: D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Nessun cambio al codice, che legge già I_JournalEntry: si aggiunge il test unitario che oggi manca, si legge la language version e si porta la classe nel package cloud.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: NONE (nessuna schermata).

- Passo 1: Aggiungere il test unitario del metodo get_entries su I_JournalEntry — 0.2-0.4 giorni persona. nessuna riga di produzione cambia: una classe di test di circa 25 righe.
- Passo 2 (organizzativo): Leggere la language version, spostare nel package cloud e trasportare — 0.1-0.3 giorni persona. una sola classe già al livello A: lettura delle proprietà, spostamento e trasporto.

**Punti aperti del piano**:
- Language version della classe: non letta
- Nomi delle classi del framework di test CDS: confermare nella versione del sistema

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
