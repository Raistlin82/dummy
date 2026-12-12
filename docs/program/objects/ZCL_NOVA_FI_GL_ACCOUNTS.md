# Dossier — unità ZCL_NOVA_FI_GL_ACCOUNTS

- **Unità**: ZCL_NOVA_FI_GL_ACCOUNTS
- **Oggetti**: CLAS ZCL_NOVA_FI_GL_ACCOUNTS
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 2 finding «Reading from DDIC database tables… (successor available)», prio 2, con quick fix) → A (confermato: mappa campi interamente verificata)
- **Strada**: adeguamento on-stack a livello A (stato del livello raggiungibile nel registro: confirmed)
- **Revisione A-02**: confermato, 12/12/2026, SKB1 e SKAT hanno successori rilasciati con mappa interamente verificata (I_GLAccountInCompanyCode.IsOpenItemManaged, I_GLAccountText.GLAccountLongName) e quick fix ATC.
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

La classe risponde a due domande sull'anagrafica dei conti di mastro: se un conto è gestito a partite aperte nella società (SKB1-XOPVW) e qual è il suo testo in lingua di accesso (SKAT-TXT50, piano dei conti e conto).

**Chi la usa e quando**: Non letto: nessun chiamante statico. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Basso: due letture di anagrafica; attenzione al testo, che deve restare quello lungo (50 caratteri), altrimenti si tronca.

## Codice e where-used

**Struttura**: classe pubblica finale con is_open_item_managed(iv_bukrs, iv_saknr) → abap_bool e get_text(iv_ktopl, iv_saknr) → txt50_skat.

**Logica**: is_open_item_managed (r.18-24): SELECT SINGLE xopvw FROM skb1 WHERE bukrs, saknr (r.19-22), risultato xsdbool( lv_xopvw = abap_true ); get_text (r.26-32): SELECT SINGLE txt50 FROM skat WHERE spras = sy-langu AND ktopl AND saknr (r.27-31).

**Tabelle**: legge SKB1 e SKAT; nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL SKB1 | SELECT SINGLE xopvw WHERE bukrs, saknr (r.19-22) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_GLACCOUNTINCOMPANYCODE (C1=RELEASED) | API_STATE sul sistema S4H e dataset, 12/12/2026 |
| TABL SKAT | SELECT SINGLE txt50 WHERE spras, ktopl, saknr (r.27-31) | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED; C3=NOT_RELEASED | I_GLACCOUNTTEXT (C1=RELEASED) | API_STATE sul sistema S4H e dataset, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico (where-used 12/12/2026); chiamanti dinamici non visibili.

**Righe lette**: zcl_nova_fi_gl_accounts.clas.abap: 33 righe, per intero; include di classe vuoti.

## Cosa dice SAP

- **CR** — Cloudification Repository e API_STATE: TABL SKB1, TABL SKAT; DDLS I_GLACCOUNTINCOMPANYCODE, I_GLACCOUNTTEXT. Release: dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata); API_STATE sul sistema. Dice: SKB1: C1=NOT_TO_BE_RELEASED->I_GLACCOUNTINCOMPANYCODE; SKAT: C1=NOT_TO_BE_RELEASED->I_GLACCOUNTTEXT; le due viste hanno C0=NOT_RELEASED, C1=RELEASED, C2=NOT_RELEASED. I_GLACCOUNTTEXT: GLAccountName = testo corto TXT20 (r.53), GLAccountLongName = cast txt50 (r.58). Perché conta: Successori rilasciati con mappa campi verificata sul sorgente DDLS; l'ATC propone il quick fix. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 1 finding di altri check non conteggiato.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 19 | sì | SELECT SINGLE xopvw FROM skb1 → I_GLACCOUNTINCOMPANYCODE (IsOpenItemManaged). |
| CLAS ZCL_NOVA_FI_GL_ACCOUNTS | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | 27 | sì | SELECT SINGLE txt50 FROM skat → I_GLACCOUNTTEXT (GLAccountLongName). |

## Ragionamento

**Fatti**: SKB1 e SKAT hanno C1=NOT_TO_BE_RELEASED con successori I_GLACCOUNTINCOMPANYCODE e I_GLACCOUNTTEXT (C1=RELEASED, letti sul sistema); l'ATC dà C con quick fix su entrambi i finding. La mappa campi è interamente verificata sui sorgenti DDLS, compreso il testo lungo.

**Livello raggiungibile**: A, confermato. **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60), primo passo il quick fix ATC; è il caso meccanico del programma. Dipende solo da D-ABAP-CLOUD-TARGET.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| SKB1-BUKRS | I_GLACCOUNTINCOMPANYCODE.CompanyCode | verificato |
| SKB1-SAKNR | I_GLACCOUNTINCOMPANYCODE.GLAccount | verificato |
| SKB1-XOPVW | I_GLACCOUNTINCOMPANYCODE.IsOpenItemManaged | verificato |
| SKAT-SPRAS | I_GLACCOUNTTEXT.Language | verificato |
| SKAT-KTOPL | I_GLACCOUNTTEXT.ChartOfAccounts | verificato |
| SKAT-SAKNR | I_GLACCOUNTTEXT.GLAccount | verificato |
| SKAT-TXT50 | I_GLACCOUNTTEXT.GLAccountLongName | verificato (cast txt50 as fis_txt50_skat, I_GLACCOUNTTEXT r.58); NON GLAccountName (TXT20, r.53) |

**Tecnica**: On-stack livello A: quick fix ATC (migrate-custom-code), poi ATC e test unitari · Per il testo usare GLAccountLongName (TXT50), non GLAccountName (TXT20) · Dove sy-langu non fosse ammesso nel package cloud: ipotesi, lo dirà l'ATC

**Stima dell'impegno**: 0.95-1.9 giorni persona, confidenza alta. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano confermato. SKB1 e SKAT hanno successori rilasciati con mappa interamente verificata (I_GLAccountInCompanyCode.IsOpenItemManaged, I_GLAccountText.GLAccountLongName) e quick fix ATC.

Rettifica dopo la revisione di A-02: nessuna, il piano è confermato.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: viste I_GLACCOUNTINCOMPANYCODE e I_GLACCOUNTTEXT (livello A)

Quick fix ATC su entrambe le SELECT; verifica del tipo del testo.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: successori C1=RELEASED letti sul sistema; ATC con quick fix. |
| impegno | 5 | Stima qualitativa dell'analisi (ipotesi): impegno basso; due SELECT con quick fix. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso; attenzione a GLAccountLongName e al cast txt50. |
| impatto sul business | 5 | Fatto: stessi dati di anagrafica, firma dei metodi invariata. |
| dipendenze e prerequisiti | 4 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta). |
| sostenibilità negli upgrade | 5 | Cosa dice SAP: viste rilasciate C1 stabili. |
| costo | 5 | Ipotesi: segue l'impegno basso. |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire la lettura dell'anagrafica conti fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 4 | Ipotesi: A raggiungibile anche side-by-side; nessun servizio rilasciato né destinazione letti in questa analisi. |
| impegno | 1 | Ipotesi: riscrittura completa, servizio rilasciato di lettura/scrittura e connessione di destinazione da costruire. |
| rischio | 2 | Ipotesi: replica o chiamata remota dei dati contabili locali, consistenza da garantire. |
| impatto sul business | 2 | Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). |
| dipendenze e prerequisiti | 1 | Ipotesi: richiede SAP BTP, destinazione e servizi rilasciati; nessuno di questi è stato letto. |
| sostenibilità negli upgrade | 4 | Ipotesi: gli oggetti BTP seguono il ciclo cloud di SAP. |
| costo | 1 | Ipotesi: costo di piattaforma e di sviluppo oltre a quello della riscrittura. |

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata: nessuna app verificata che sostituisca una classe di lettura anagrafica usata da codice. Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra la lettura di anagrafica da codice ZCL_NOVA_FI_GL_ACCOUNTS: «non verificato».
- **Key User on-stack**: Non applicabile a ZCL_NOVA_FI_GL_ACCOUNTS: è una classe di lettura dati (SKB1, SKAT), non un'estensione di campo, UI o form.
- **Side-by-side su SAP BTP**: Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Per due SELECT di anagrafica sarebbe sproporzionato.
- **Ibrido**: Nessuna divisione fra parti: ZCL_NOVA_FI_GL_ACCOUNTS fa due SELECT di anagrafica (SKB1, SKAT).
- **Wrapper**: Non serve: i successori rilasciati esistono per SKB1 e SKAT.
- **Livello B**: Non primario perché A è raggiungibile con un quick fix su SKB1 e SKAT; B non dimostrato per tabelle non rilasciate.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_FI_GL_ACCOUNTS; dati d'uso non disponibili.

## Decisione comune

Dipende solo da **D-ABAP-CLOUD-TARGET** (aperta): entra in wave dopo di essa (primo passo meccanico: quick fix ATC). Non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- sy-langu nel package ABAP Cloud: se non ammesso, serve un'API rilasciata per la lingua (non letta: ipotesi); lo dirà l'ATC sul package di destinazione.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 0.95-1.9 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: alta.
- **Da cosa dipende**: due SELECT di una classe di 33 righe con quick fix ATC disponibile e mappa dei campi verificata sulle DDLS lette. Dipendenze: D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Le due SELECT su SKB1 e SKAT diventano SELECT su I_GLAccountInCompanyCode e I_GLAccountText (testo lungo GLAccountLongName); poi package cloud e ATC.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: NONE (nessuna schermata: i due metodi mantengono firma e tipi).

- Passo 1: is_open_item_managed: SELECT su I_GLAccountInCompanyCode al posto di SKB1 — 0.3-0.6 giorni persona. una SELECT di 4 righe con quick fix ATC disponibile, la mappa di 3 campi e due test.
- Passo 2: get_text: SELECT su I_GLAccountText con il testo lungo al posto di SKAT — 0.4-0.8 giorni persona. una SELECT di 6 righe, scelta dell'elemento giusto tra testo corto e lungo, la mappa di 4 campi e due test.
- Passo 3 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.25-0.5 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- sy-langu nel package cloud: non verificato, lo dirà l'ATC
- DCL delle due viste: non letta

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
