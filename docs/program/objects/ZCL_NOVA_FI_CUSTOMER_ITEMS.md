# Dossier — unità ZCL_NOVA_FI_CUSTOMER_ITEMS

- **Unità**: ZCL_NOVA_FI_CUSTOMER_ITEMS
- **Oggetti**: CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS; INTF ZIF_NOVA_FI_ITEMS
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (classe: 2 finding «Usage of internal API», prio 2; interfaccia: A, 0 finding) → A (confermato dopo la revisione di A-02: nessun campo manca nella vista rilasciata)
- **Strada**: adeguamento sullo stack a livello A (stato del livello raggiungibile nel registro: confermato)
- **Revisione A-02**: confermato, 12/12/2026, la vista espone tipo conto e documento di compensazione; la semantica aperta/compensata è un test, non un vuoto
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

La classe espone, tramite l'interfaccia ZIF_NOVA_FI_ITEMS, le partite di un cliente in una società: le partite aperte (da BSID, con open = X) e quelle compensate dall'anno precedente in poi (da BSAD, con open vuoto), con documento, esercizio, riga e importo.

**Chi la usa e quando**: Non letto: nessun chiamante statico oltre la classe. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: La classe è un servizio di lettura dietro un'interfaccia: il cambio di vista non cambia la firma, ma la distinzione aperta/compensata va confermata per non cambiare i risultati.

## Codice e where-used

**Struttura**: INTF ZIF_NOVA_FI_ITEMS (tipo ty_item: belnr, gjahr, buzei, dmbtr, open; metodo get_items(iv_bukrs, iv_account) → ty_items) e CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS che la implementa.

**Logica** (r.9-25): partite aperte: SELECT belnr, gjahr, buzei, dmbtr, abap_true AS open FROM bsid WHERE bukrs e kunnr (r.11-15); partite compensate: lv_from = anno corrente − 1 (r.18), SELECT ... FROM bsad WHERE bukrs, kunnr e gjahr >= lv_from APPENDING (r.19-24).

**Tabelle**: legge BSID e BSAD; nessuna scrittura.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL BSID | SELECT belnr, gjahr, buzei, dmbtr WHERE bukrs, kunnr (r.11-15) | nessun contratto restituito (vista, C3=NOT_RELEASED) | I_OPERATIONALACCTGDOCITEM (da fonti del ricercatore, non da API_STATE) | API_STATE sul sistema S4H e ricerca, 12/12/2026 |
| TABL BSAD | SELECT belnr, gjahr, buzei, dmbtr WHERE bukrs, kunnr, gjahr >= lv_from (r.19-24) | nessun contratto restituito (vista) | I_OPERATIONALACCTGDOCITEM | API_STATE sul sistema S4H e ricerca, 12/12/2026 |
| DDLS I_OPERATIONALACCTGDOCITEM | successore candidato | C1=RELEASED | — | API_STATE sul sistema S4H, 12/12/2026 |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: CLAS: nessun chiamante statico; INTF ZIF_NOVA_FI_ITEMS: referenziata solo dalla classe che la implementa. Chiamanti dinamici non visibili.

**Righe lette**: zcl_nova_fi_customer_items.clas.abap (26 righe) e zif_nova_fi_items.intf.abap (15 righe), per intero; include di classe di 3-4 righe, vuoti.

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — BSID/BSAD/BSIK/BSAK/BSIS come viste di compatibilità su BKPF/BSEG (ACDOCA); ID del Simplification Item 2025 non verificato (https://help.sap.com/docs/SUPPORT_CONTENT/abaphowto/3353523831.html ; https://community.sap.com/t5/technology-q-a/how-to-update-bsik-table-in-s-4-hana/qaq-p/12738026 ; https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/new-data-architecture-in-sap-fi-on-s-4hana-cloud-what-every-functional/ba-p/14129021). Release: S/4HANA (2025 non verificata; la pagina community su Cloud Public non è una fonte on-premise). Dice: Le tabelle BSID, BSAD, BSIK, BSAK, BSIS sono indici secondari / viste di compatibilità di BKPF/BSEG; il dato è in ACDOCA. Su S4H sono viste (C3=NOT_RELEASED, nessun contratto, nessun successore da API_STATE); non sono nel Cloudification Repository letto. Perché conta: Spiega perché l'ATC dà «Usage of internal API» (C) e perché il successore va cercato fra le viste CDS operative. Il PDF SIMPL_OP2025 non è stato letto: ID e nota 2025 «non verificato». (letto il 12/12/2026)
- **API_HUB** — I_OPERATIONALACCTGDOCITEM e I_JOURNALENTRYITEM (DDLS), stato di rilascio sul sistema S4H. Release: S4CORE 109 (sistema S4H). Dice: I_OPERATIONALACCTGDOCITEM: C0=NOT_RELEASED; C1=RELEASED; C2=NOT_RELEASED. I_JOURNALENTRYITEM: C0=RELEASED; C1=RELEASED; C2=NOT_RELEASED. La prima ha DueCalculationBaseDate, CashDiscount1Days, ClearingDate, ClearingAccountingDocument; la seconda non ha DueCalculationBaseDate e CashDiscount1Days (NetDueDate presente). Perché conta: Successore rilasciato per BSEG e per le viste logiche BSID, BSAD, BSIK, BSAK, BSIS. La semantica aperta/compensata su ClearingAccountingDocument è un'ipotesi (campo presente, semantica da confermare). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Universal Journal: BKPF/BSEG con ACDOCA (Simplification Item non letto). Release: non verificato. Dice: Nessun testo letto; i successori I_JOURNALENTRY e I_OPERATIONALACCTGDOCITEM vengono da API_STATE sul sistema. Perché conta: Contesto del modello dati FI su S/4HANA; da leggere nel PDF SIMPL_OP2025 (non accessibile al ricercatore). (letto il 12/12/2026)
- **HELP** — SAP Help 2022.002: «Display Customer Balances» F0703 (deprecata, successore F0703A) e «Display Supplier Balances» F0701 (deprecata, successore F0701A) (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f5d3e1005efd4e86acf9a65abf428082/cf8363bb7c3248199713f56b3c9dd5f1.html?version=2022.002 ; https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/f5d3e1005efd4e86acf9a65abf428082/1d66668944e6462b9a3325cd0a861864.html?version=2022.002). Release: S/4HANA 2022.002 (snippet); release 2025 non verificata. Dice: Le app di saldo clienti e fornitori sono deprecate dal 2022.002; successori F0703A e F0701A. Perché conta: Coprono i saldi, non le partite singole né le fasce di scadenza: nessuna parità con la lista partite o con l'aging. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 4 finding di altri check non Clean Core non conteggiati (SLIN e ORDER BY). INTF ZIF_NOVA_FI_ITEMS: 0 finding, livello A.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | Usage of APIs | Usage of internal API | 2 | 12 | no | FROM bsid → I_OPERATIONALACCTGDOCITEM con tipo conto cliente e ClearingJournalEntry iniziale. |
| CLAS ZCL_NOVA_FI_CUSTOMER_ITEMS | Usage of APIs | Usage of internal API | 2 | 20 | no | FROM bsad → I_OPERATIONALACCTGDOCITEM con ClearingJournalEntry valorizzato e FiscalYear >= lv_from. |

## Ragionamento

**Fatti**: BSID e BSAD sono viste di compatibilità su BKPF/BSEG (fonti del ricercatore), senza contratto in API_STATE (VIEW C3=NOT_RELEASED); l'ATC dà «Usage of internal API» (C). Il successore rilasciato letto sul sistema è I_OPERATIONALACCTGDOCITEM (C1=RELEASED), con BUKRS, BELNR, GJAHR, BUZEI, DMBTR e KUNNR verificati nel DDLS letto. L'interfaccia è già A.

**Livello raggiungibile**: A, **confirmed** dopo la revisione di A-02: la distinzione aperta/compensata (ClearingJournalEntry iniziale o valorizzato) è la ragione d'essere della classe; il campo è letto nella vista e la prova con dati reali resta un test. **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60: successore rilasciato letto). Nessuna UI: è una classe. Dipende solo da D-ABAP-CLOUD-TARGET.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| BSID/BSAD-BUKRS | I_OperationalAcctgDocItem.CompanyCode | verificato; fonte: DDLS I_OPERATIONALACCTGDOCITEM |
| BSID/BSAD-KUNNR | …Customer (r.436) + FinancialAccountType = 'D' (r.315) | verificato |
| BSID/BSAD-BELNR/GJAHR/BUZEI | …AccountingDocument/FiscalYear/AccountingDocumentItem | verificato |
| BSID/BSAD-DMBTR | …AbsoluteAmountInCoCodeCrcy | verificato |
| BSID-AUGBL = space / BSAD-AUGBL <> space | …ClearingJournalEntry (r.304; ClearingAccountingDocument deprecato r.305-310) | verificato |

**Tecnica**: On-stack livello A: due SELECT (o una con CASE su ClearingJournalEntry) sulla vista rilasciata I_OPERATIONALACCTGDOCITEM al posto di BSID e BSAD · L'interfaccia ZIF_NOVA_FI_ITEMS resta invariata (A, 0 finding): nessun impatto sui chiamanti · Test unitari con CL_CDS_TEST_ENVIRONMENT sulla distinzione aperta/compensata

**Stima dell'impegno**: 1.3-2.6 giorni persona, confidenza media. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): confermato; piano corretto. I_OperationalAcctgDocItem (C1 RELEASED) legge P_BSEG_COM ed espone tutti i campi di BSID/BSAD usati, incluso il tipo conto (koart → FinancialAccountType, r.315) e il documento di compensazione (augbl → ClearingJournalEntry, r.304): nessun campo manca; la semantica aperta/compensata (augbl iniziale/valorizzato) è quella di BSID/BSAD e si prova con un test, non è un vuoto.

Rettifica dopo la revisione di A-02: ClearingAccountingDocument è deprecato nella definizione della vista: le due SELECT usano ClearingJournalEntry (stesso campo di AUGBL, successore indicato dalla vista) con tipo conto cliente (FinancialAccountType = D) in entrambe; la semantica aperta/compensata non è più un'ipotesi sul campo ma un test con confronto del numero di righe e della somma degli importi con BSID e BSAD; lo stato dell'obiettivo passa da da confermare a confermato.

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: I_OPERATIONALACCTGDOCITEM (livello A)

Le due SELECT passano alla vista rilasciata; l'interfaccia resta invariata.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 5 | Cosa dice SAP: I_OPERATIONALACCTGDOCITEM C1=RELEASED letta sul sistema; campi verificati nel DDLS. |
| impegno | 4 | Stima qualitativa dell'analisi (ipotesi): impegno basso; due SELECT e un test sulla semantica aperta/compensata. |
| rischio | 4 | Stima qualitativa dell'analisi (ipotesi): rischio basso; il punto aperto è la semantica di ClearingJournalEntry. |
| impatto sul business | 4 | Fatto: la firma di ZIF_NOVA_FI_ITEMS non cambia; risultati da confrontare con le tabelle di oggi (ipotesi). |
| dipendenze e prerequisiti | 4 | Fatto: richiede il package ABAP Cloud (D-ABAP-CLOUD-TARGET, aperta); nessun'altra dipendenza. |
| sostenibilità negli upgrade | 5 | Cosa dice SAP: vista rilasciata C1 stabile; le tabelle BSID/BSAD sono viste di compatibilità. |
| costo | 4 | Ipotesi: segue l'impegno basso. |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire la lettura delle partite cliente fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). 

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

Nessuna funzione standard identificata con parità verificata: «Display Customer Balances» F0703 è deprecata dal 2022.002 (successore F0703A, release 2025 non verificata) e copre i saldi, non la lista partite; «Manage Customer Line Items» non trovata. Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: F0703/F0703A coprono i saldi clienti, non una lista di partite aperte e compensate fornita come interfaccia a un chiamante; «Manage Customer Line Items» non trovata: parità non verificata. In due tempi comunque: prima si adotta lo standard, poi il codice custom va al decommissioning.
- **Key User on-stack**: Non applicabile: ZCL_NOVA_FI_CUSTOMER_ITEMS è un servizio di lettura dati, non un'estensione di campo, UI o form.
- **Side-by-side su SAP BTP**: Fatto: BSID e BSAD sono dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Nessun servizio né destinazione letti.
- **Ibrido**: ZCL_NOVA_FI_CUSTOMER_ITEMS è una classe di sola lettura su BSID e BSAD: nessuna divisione fra parte transazionale e parte side-by-side.
- **Wrapper**: Non serve: esiste un successore rilasciato (I_OPERATIONALACCTGDOCITEM) per BSID e BSAD, con la sola prova su dati reali della semantica aperta/compensata.
- **Livello B**: Non primario perché A è raggiungibile; B non dimostrato: BSID/BSAD non sono un'API classica documentata.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_FI_CUSTOMER_ITEMS; dati d'uso non disponibili.

## Decisione comune

Dipende solo da **D-ABAP-CLOUD-TARGET** (package ABAP Cloud e language version), aperta: entra in wave dopo di essa. Non è un caso singolo e non dipende dalla decisione sulle UI dei report (è una classe).

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A»; va in una wave dopo di esse.

## Dubbi

- Semantica aperta/compensata: letta nella vista (stesso campo di AUGBL), da provare su dati reali.
- sy-datum e simili nel package ABAP Cloud: se non ammessi, servirà un'API rilasciata per la data (non letta: ipotesi); lo dirà l'ATC sul package di destinazione.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.

## Stima dell'impegno

- **Impegno**: 1.3-2.6 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: media.
- **Da cosa dipende**: due SELECT di una classe di 26 righe con mappa campi verificata sulla DDLS letta; resta da provare su dati reali la distinzione aperta o compensata. Dipendenze: D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Le due SELECT su BSID e BSAD diventano SELECT su I_OperationalAcctgDocItem distinte dal documento di compensazione; l'interfaccia ZIF_NOVA_FI_ITEMS non cambia; si confronta con i dati reali e si porta la classe nel package cloud.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: NONE (la classe non ha schermata e l'interfaccia resta identica, quindi i chiamanti non cambiano).

- Passo 1: Partite aperte: SELECT su I_OperationalAcctgDocItem al posto di BSID — 0.4-0.8 giorni persona. una SELECT di 6 righe, la mappa di 8 voci e un test con test double; nessun cambio di interfaccia.
- Passo 2: Partite compensate: SELECT su I_OperationalAcctgDocItem al posto di BSAD — 0.4-0.8 giorni persona. una SELECT di 8 righe con il filtro dell'esercizio, la mappa di 8 voci e un test.
- Passo 3 (organizzativo): Confrontare con i dati reali, spostare nel package cloud e trasportare — 0.5-1 giorni persona. confronto su dati reali per tre clienti e un solo trasporto; nessuna riscrittura.

**Punti aperti del piano**:
- Semantica di ClearingJournalEntry iniziale = partita aperta: letta nella vista, da provare su dati reali (numero di righe e somma degli importi contro BSID e BSAD, prima e dopo una compensazione)
- DCL delle viste non letta
- Classe per la data di sistema: rilasciata non verificata nelle fonti di questa analisi

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
