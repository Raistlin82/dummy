# Dossier — unità ZCL_NOVA_FI_CREDIT_EXPOSURE

- **Unità**: ZCL_NOVA_FI_CREDIT_EXPOSURE
- **Oggetti**: CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE
- **Package**: ZNOVA_FI
- **Livello oggi → raggiungibile**: C (ATC: 1 finding «Reading from DDIC database tables… not recommended», prio 2) → A (da confermare dopo la revisione di A-02: limite ed esposizione hanno viste rilasciate; restano la mappatura delle categorie SKFOR e SSOBL e del cliente)
- **Strada**: adeguamento sullo stack a livello A con le viste di SAP Credit Management (stato del livello raggiungibile nel registro: da confermare)
- **Revisione A-02**: da confermare, 12/12/2026, il limite ha un successore rilasciato (I_CreditManagementAccount) e l'esposizione una vista rilasciata (I_CreditExposureItem); SKFOR e SSOBL sono categorie di esposizione da mappare
- **Sistema e data**: S4H (S/4HANA 2025 on-premise di sviluppo, SAP_BASIS 816, S4CORE 109), letture del 12/12/2026, sola lettura; nessuna scrittura in SAP.

## Analisi funzionale

La classe calcola il credito libero di un cliente in un'area di controllo crediti: limite (KLIMK) meno crediti aperti (SKFOR) meno impegni speciali (SSOBL), letti dalla tabella del credit management classico KNKK. Se non c'è la riga restituisce zero.

**Chi la usa e quando**: Non letto: nessun chiamante statico; ZNOVA_SD_CREDIT_CHECK legge KNKK in modo indipendente. Utenti, frequenza e owner di business non letti (nessun dato d'uso).

**Impatti**: Il credito libero può alimentare blocchi o controlli di ordini (ipotesi, nessun chiamante letto): un cambio di fonte (KNKK → SAP Credit Management) cambia i numeri se i due non sono allineati; dipende dalla scelta di business D-KNKK-CREDIT.

## Codice e where-used

**Struttura**: classe pubblica finale con tipo ty_amount (P 15,2) e il metodo get_free_credit(iv_kunnr, iv_kkber).

**Logica** (r.15-24): SELECT SINGLE klimk, skfor, ssobl FROM knkk WHERE kunnr = iv_kunnr AND kkber = iv_kkber (r.16-20); se sy-subrc = 0, rv_amount = klimk − skfor − ssobl (r.22).

**Tabelle**: legge KNKK; nessuna scrittura. **Chiamate**: nessuna.

**Oggetti SAP usati**:

| Oggetto | Uso | Stato di rilascio letto | Successore | Fonte |
|---|---|---|---|---|
| TABL KNKK | SELECT SINGLE klimk, skfor, ssobl WHERE kunnr, kkber (r.16-20) | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | nessuno in API_STATE; candidato I_CREDITMANAGEMENTACCOUNT (solo limite) | API_STATE sul sistema S4H, 12/12/2026; DDLS I_CREDITMANAGEMENTACCOUNT letto — KNKK non nel dataset del Cloudification Repository |
| DDLS I_CREDITMANAGEMENTACCOUNT | successore candidato (non usato oggi) | C1=RELEASED | — | API_STATE sul sistema S4H e sorgente DDLS, 12/12/2026 — espone il limite, non l'esposizione |

**Chiamanti (where-used statico, SAPNavigate, 12/12/2026)**: nessun chiamante statico (where-used 12/12/2026); chiamanti dinamici non visibili.

**Righe lette**: zcl_nova_fi_credit_exposure.clas.abap: 25 righe, per intero; include di classe (definitions, implementations, macros) di 3-4 righe, vuoti.

## Cosa dice SAP

- **SIMPLIFICATION_ITEM** — Credit Management → SAP Credit Management (FIN-FSCM-CR, UKM): note 2270544, 2217124, 2227014, 2267306, 2518127. Release: ID 2025 non verificato; testi delle note non letti. Dice: Il ricercatore indica queste note per KNKK (successore SAP Credit Management, UKM). Nessun testo letto; nella terza tornata nessuna evidenza specifica su KNKK. Perché conta: Il credit management classico (KNKK) è sostituito da SAP Credit Management: la fonte del dato di credito è una scelta comune (D-KNKK-CREDIT). (letto il 12/12/2026)
- **CR** — API_STATE TABL KNKK; DDLS I_CREDITMANAGEMENTACCOUNT, _BP, _SEGMENT, _SEGMENTTXT (sesta tornata). Release: S4CORE 109 (API_STATE); dataset on_premise (release non dichiarata). Dice: KNKK: C0/C1/C3=NOT_RELEASED, nessun successore. I_CREDITMANAGEMENTACCOUNT: C1=RELEASED, espone il limite (credit_limit as CustomerCreditLimitAmount), non SKFOR/SSOBL/SAUFT. I_CREDITMANAGEMENTACCOUNT, _BP, _SEGMENT, _SEGMENTTXT released A (FIN-FSCM-CR); I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non trovate; I_BUSINESSPARTNERCREDITPROFILE C0/C1/C2=NOT_RELEASED. Perché conta: Il successore rilasciato copre il limite ma non l'esposizione: gap sul calcolo del credito libero. (letto il 12/12/2026)
- **HELP** — SAP Help 2021.000: app «Display Credit Exposure», «Display Credit Master Data», «Manage Documented Credit Decisions» (https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e296651f454c4284ade361292c633d69/3490dc3c142648479bbafd378ac5438f.html?version=2021.000). Release: S/4HANA 2021.000 (snippet); successore 2025 da verificare. Dice: Le tre app sono eliminate dal launchpad da S/4HANA 2021. Perché conta: Esclude un back to standard sulle app di credito di allora; l'app che copre oggi l'esposizione non è verificata. (letto il 12/12/2026)
- **GUIDE** — Blog SAP «ATC recommendations for governance of clean core ABAP» (community.sap.com, ba-p/14186130, 26/08/2025) e nota 3627152 (https://community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130). Release: S/4HANA 2023+ on-premise (release esatta del sistema non mappata). Dice: Il check «Usage of APIs» usa il catalogo delle classificazioni degli oggetti SAP; esito ATC: nessun finding = A, info = API classica (B), warning = C, error = D. Perché conta: È la regola con cui il livello di partenza dell'unità è stato misurato (prio 1 = D, 2 = C, 3 = B). Il testo della nota 3627152 non è stato letto (me.sap.com non accessibile) e il suo stato sul sistema non è letto. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core), esecuzione del 12/12/2026 con variantSource=requested, complete=true, nessun troncamento. Output originale: docs/program/research/atc-ZNOVA_FI.json. 1 finding di altri check non conteggiato.

| Oggetto | Check | Messaggio | Prio | Riga | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| CLAS ZCL_NOVA_FI_CREDIT_EXPOSURE | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | 17 | no | FROM knkk → I_CREDITMANAGEMENTACCOUNT per il limite; esposizione (skfor, ssobl) da I_CREDITEXPOSUREITEM per categoria. |

## Ragionamento

**Fatti**: la classe legge KNKK, NOT_RELEASED su S4H (C0/C1/C3) e senza successore in API_STATE; l'ATC dà C (prio 2). Il Simplification Item sul credit management (note 2270544 e collegate, ID 2025 non verificato) porta a SAP Credit Management (UKM). Le viste rilasciate lette (I_CREDITMANAGEMENTACCOUNT, _BP, _SEGMENT, _SEGMENTTXT, released A) danno il limite ma non l'esposizione; I_CREDITMANAGEMENTEXPOSURE e I_CREDITEXPOSURE non sono state trovate.

**Livello raggiungibile**: A, con le viste UKM, **to_confirm** dopo la revisione di A-02: l'esposizione ha una vista rilasciata (I_CreditExposureItem), ma SKFOR/SSOBL sono categorie di esposizione da mappare, la mappatura cliente→business partner e area→credit segment non è letta, e non è verificato quale credit management sia in uso (KNKK classico o UKM). **Strada**: adeguamento on-stack a livello A (DECISION_MATRIX riga 60, successore rilasciato letto sul sistema); wrapper non serve per il limite. Dipende da D-KNKK-CREDIT.

**Mappa campo per campo** (successore rilasciato letto sul sistema; «verificato» = elemento trovato nel sorgente DDLS, «ipotesi» = da confermare, «gap» = nessun elemento):

| Campo di oggi | Successore | Nota |
|---|---|---|
| KNKK-KUNNR | I_CreditManagementAccount.BusinessPartner / I_CreditExposureItem.BusinessPartner | elemento verificato; mappatura cliente → BP da confermare; fonte: DDLS I_CREDITMANAGEMENTACCOUNT, DDLS-I_CREDITEXPOSUREITEM.txt r.29 |
| KNKK-KKBER | …CreditSegment | elemento verificato; mappatura area → segmento (customizing) da confermare; fonte: idem r.31 |
| KNKK-KLIMK | I_CreditManagementAccount.CustomerCreditLimitAmount | verificato (credit_limit); fonte: DDLS I_CREDITMANAGEMENTACCOUNT |
| KNKK-SKFOR | SUM(I_CreditExposureItem.ExposureAmount) per CreditExposureCategory dei crediti | elementi verificati (r.38, r.41); codice categoria GAP (customizing); fonte: DDLS I_CREDITEXPOSUREITEM |
| KNKK-SSOBL | SUM(ExposureAmount) per categoria impegni speciali | idem |
| valuta | I_CreditManagementAccount.CreditSegmentCurrency / I_CreditExposureItem.Currency | verificato; fonte: idem r.44 |

**Tecnica**: On-stack livello A: lettura del limite da I_CREDITMANAGEMENTACCOUNT; l'esposizione da I_CREDITEXPOSUREITEM · Passaggio cliente → business partner e area di controllo → credit segment da configurazione (non letta) · Se la scelta comune D-KNKK-CREDIT è «KNKK come eccezione tempificata»: wrapper con scadenza (non punteggiato)

**Stima dell'impegno**: 1.5-3.25 giorni persona, confidenza bassa. La stima non cambia il livello né la strada: ricalcola l'impegno del primo ragionamento dal piano di implementazione.

**Revisione di A-02** (12/12/2026): da confermare; piano corretto. Il limite ha un successore rilasciato (I_CreditManagementAccount.CustomerCreditLimitAmount, C1 RELEASED) e la vista legge UKMBP_CMS_SGM, cioè SAP Credit Management, sul sistema; l'esposizione ha una vista rilasciata: I_CreditExposureItem (C1 RELEASED, ExposureAmount per CreditExposureCategory, DDLS I_CREDITEXPOSUREITEM r.29-44). Dipende solo da D-KNKK-CREDIT.

Rettifica dopo la revisione di A-02: (1) il passo di lettura delle viste di esposizione è fatto: la vista è I_CreditExposureItem (rilasciata, importo per categoria di esposizione); I_CreditExposureTotal, I_CreditManagementItem, I_BusinessPartnerCreditProfile e le classi CL_UKM_CREDITEXPOSURE_* non sono rilasciate; resta la mappatura dei codici di categoria per crediti (SKFOR) e impegni speciali (SSOBL), 0,25-0,75 giorni persona; (2) codice: credito libero = I_CreditManagementAccount.CustomerCreditLimitAmount meno la somma di I_CreditExposureItem.ExposureAmount per BusinessPartner, CreditSegment e categorie di esposizione di SKFOR e SSOBL; la valuta del segmento va confrontata con quella della riga di esposizione (conversione se diverse); (3) rischio nuovo: KNKK in S/4HANA potrebbe non essere alimentata dalla gestione del credito (ipotesi, nota non letta), quindi la classe di oggi può restituire valori vecchi e il confronto del passo 2 va fatto contro SAP Credit Management (transazione UKM_BP) e non contro KNKK; (4) impegno 0,25-0,75 + 1-2 + 0,25-0,5 = 1,5-3,25 giorni persona (era 1,75-4).

**Da verificare**: Vuoto reale: nessun elemento per SKFOR e SSOBL come importi singoli: sono categorie di esposizione (CreditExposureCategory, customizing UKMCOMM_TYPES non letto; I_CreditExposureCategory NOT_RELEASED); mappatura KUNNR → BusinessPartner e KKBER → CreditSegment (customizing non letto). Impegno 0,25-0,75 pd (passo 1).

## Opzioni

Punteggi da 1 a 5 (5 = il migliore) sui sette criteri del metodo, senza pesi; ogni punteggio ha la fonte o il fatto, altrimenti «ipotesi». Il totale lo calcola WOLF.

### On-stack livello A: viste SAP Credit Management (UKM) (livello A)

Limite da I_CREDITMANAGEMENTACCOUNT, esposizione da I_CREDITEXPOSUREITEM; mappature cliente→BP e area→segment da configurazione.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 4 | Cosa dice SAP: I_CREDITMANAGEMENTACCOUNT released A (FIN-FSCM-CR) ma senza esposizione: A raggiungibile da confermare. |
| impegno | 3 | Stima qualitativa dell'analisi (ipotesi): impegno medio; vista di esposizione da cercare e mappature da costruire. |
| rischio | 3 | Stima qualitativa dell'analisi (ipotesi): rischio medio; i numeri possono divergere fra KNKK e UKM. |
| impatto sul business | 3 | Ipotesi: il credito libero deve restare uguale per chi lo usa; chiamanti non letti. |
| dipendenze e prerequisiti | 2 | Fatto: dipende da D-KNKK-CREDIT (aperta), da D-ABAP-CLOUD-TARGET e dalla configurazione UKM non letta. |
| sostenibilità negli upgrade | 4 | Cosa dice SAP: SAP Credit Management è il successore del credit management classico (note 2270544 e collegate; testi non letti). |
| costo | 3 | Ipotesi: segue l'impegno medio. |

### Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma) (livello A)

Ricostruire il calcolo del credito fuori da S/4 su SAP BTP: ipotesi di lavoro, non valutata nei dettagli perché mancano i requisiti che la giustificherebbero (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo non letti). Il dato di credito resta in S/4 (UKM o KNKK).

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| livello Clean Core raggiunto | 4 | Ipotesi: A raggiungibile anche side-by-side; nessun servizio rilasciato né destinazione letti in questa analisi. |
| impegno | 1 | Ipotesi: riscrittura completa, servizio rilasciato di lettura/scrittura e connessione di destinazione da costruire. |
| rischio | 2 | Ipotesi: replica o chiamata remota dei dati contabili locali, consistenza da garantire. |
| impatto sul business | 2 | Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). |
| dipendenze e prerequisiti | 1 | Ipotesi: richiede SAP BTP, destinazione e servizi rilasciati; nessuno di questi è stato letto. |
| sostenibilità negli upgrade | 4 | Ipotesi: gli oggetti BTP seguono il ciclo cloud di SAP. |
| costo | 1 | Ipotesi: costo di piattaforma e di sviluppo oltre a quello della riscrittura. |

### Eccezione tempificata KNKK (wrapper, opzione di D-KNKK-CREDIT)

Tenere KNKK con un wrapper a scadenza finché non c'è la vista di esposizione: non punteggiata come livello raggiunto perché KNKK è NOT_RELEASED senza classic API documentata (il livello B non è dimostrato). Resta un'opzione della decisione comune.

### Ritiro

Candidato alla verifica nel programma di decommissioning solo se l'uso risulta nullo; oggi nessun segnale di non uso letto (una sola revisione per oggetto non è un segnale; SCMON/SUSG non letti; l'assenza di chiamanti statici è normale per report lanciati a mano o da job e il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico). Nessun punteggio.

### Ritorno allo standard

Nessuna funzione standard identificata: le app «Display Credit Exposure», «Display Credit Master Data», «Manage Documented Credit Decisions» sono eliminate dal launchpad da S/4HANA 2021; il successore 2025 non è verificato. Nessun punteggio.

## Alternative scartate

- **Ritorno allo standard**: Per ZCL_NOVA_FI_CREDIT_EXPOSURE (credito letto da KNKK): le app di credito (Display Credit Exposure, Display Credit Master Data, Manage Documented Credit Decisions) sono eliminate dal launchpad da S/4HANA 2021; l'app attuale non è verificata: nessun back to standard.
- **Key User on-stack**: Non applicabile a ZCL_NOVA_FI_CREDIT_EXPOSURE: la classe legge il credito da KNKK (logica dati), non è un'estensione di campo, UI o form.
- **Side-by-side su SAP BTP**: Fatto: dati transazionali locali S/4 con consistenza e volume locali (segnali del selettore AEM: stessa transazione S/4, accesso a dati locali → on-stack). Il dato KNKK/UKM è locale al S/4; nessun servizio né destinazione letti.
- **Ibrido**: Nessuna divisione fra parte transazionale e parte side-by-side: ZCL_NOVA_FI_CREDIT_EXPOSURE è una sola lettura di KNKK e delle viste UKM.
- **Wrapper**: Per il limite esiste un successore rilasciato; per l'esposizione il wrapper di KNKK è solo l'opzione KNKK_EXCEPTION di D-KNKK-CREDIT, non punteggiata.
- **Livello B**: Non dimostrato: la lettura diretta di KNKK (C1 NOT_RELEASED) non è un'API classica documentata; il ripiego B ammesso on-premise non vale per una tabella non rilasciata.
- **Ritiro**: Nessun segnale di non uso letto per ZCL_NOVA_FI_CREDIT_EXPOSURE; dati d'uso non disponibili.

## Decisione comune

Dipende da **D-KNKK-CREDIT** (fonte del dato di credito: KNKK o SAP Credit Management; unità: questa e ZNOVA_SD_CREDIT_CHECK) e da **D-ABAP-CLOUD-TARGET**, entrambe aperte. Entra in wave dopo di esse; non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Da dove si legge il dato di credito dei clienti»; va in una wave dopo di esse.

## Dubbi

- Categorie di esposizione per crediti (SKFOR) e impegni speciali (SSOBL): customizing non letto; mappatura cliente → business partner e area → segmento non letta.
- La vista del limite legge SAP Credit Management; se KNKK sia ancora alimentata non è verificato (ipotesi: no, nota non letta).
- Successore 2025 delle app di credito eliminate dal 2021: non verificato.
- Dati d'uso reali: SCMON/SUSG non letti in questa analisi (il rilievo d'uso del 3/12/2026 li dice non attivi, senza fonte); numero di utenti e criticità non verificati. Per leggerli servono gli snapshot di SUSG consegnati dal Basis.
- Owner di business: non letto (autore di tutte le versioni lette KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; una sola revisione per oggetto, non è un segnale di non uso).
- Corrispondenza fra il dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata, proxy on_premise/private_cloud) e S4CORE 109 / SAP_BASIS 816: non verificata; stato e testo della nota 3627152 sul sistema: non letti.
- Language version «ABAP for Cloud Development» e package ABAP Cloud di destinazione: non disponibili in simulazione (decisione D-ABAP-CLOUD-TARGET, aperta).
- Chiamanti esterni o dinamici (job, SUBMIT/CALL con nome variabile, RFC): invisibili al where-used statico; il driver di test ZCL_NOVA_USAGE_DRIVER esegue 47 passi in modo dinamico, FI 10.
- Funzioni SAP standard che coprano il bisogno: verificate solo in parte (settima tornata del ricercatore); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Revisione A-02: Vuoto reale: nessun elemento per SKFOR e SSOBL come importi singoli: sono categorie di esposizione (CreditExposureCategory, customizing UKMCOMM_TYPES non letto; I_CreditExposureCategory NOT_RELEASED); mappatura KUNNR → BusinessPartner e KKBER → CreditSegment (customizing non letto). Impegno 0,25-0,75 pd (passo 1).

## Stima dell'impegno

- **Impegno**: 1.5-3.25 giorni persona (somma dei passi del piano di implementazione, livello obiettivo A); **confidenza**: bassa.
- **Da cosa dipende**: metodo di circa 20 righe e una tabella; limite ed esposizione hanno viste rilasciate lette, restano la mappatura delle categorie di esposizione e del cliente e la scelta del credit management in uso: confidenza bassa. Dipendenze: D-KNKK-CREDIT, D-ABAP-CLOUD-TARGET.
- **Piano in breve**: Si chiude D-KNKK-CREDIT e si mappano categorie, business partner e segmento (le viste sono già lette); poi il limite si legge da I_CreditManagementAccount e l'esposizione da I_CreditExposureItem; la classe passa al package cloud.
- **Package di destinazione** (nome proposto, da decidere in D-ABAP-CLOUD-TARGET): ZNOVA_FI_CLOUD, ABAP for Cloud Development. **Interfaccia**: NONE (la classe non ha schermata: cambia solo la sorgente dati e la firma del metodo).

- Passo 1 (organizzativo): Chiudere D-KNKK-CREDIT e mappare categorie di esposizione, cliente e area di controllo (viste già lette) — 0.25-0.75 giorni persona. nessun codice: una domanda al Finance sulle categorie di esposizione per crediti e impegni speciali e la raccolta della configurazione di conversione di cliente e area di controllo; le viste sono già lette.
- Passo 2: Leggere il limite da I_CreditManagementAccount e l'esposizione da I_CreditExposureItem — 1-2 giorni persona. un metodo di circa 20 righe, due viste lette (limite ed esposizione), la mappa dei campi e due test con test double; conversione di valuta se diverse.
- Passo 3 (organizzativo): Spostare nel package cloud, eseguire l'ATC con la variante Clean Core e trasportare — 0.25-0.5 giorni persona. un solo trasporto per la wave, nessuna riscrittura: lavoro di Basis e di sviluppo per package, language version e controllo ATC.

**Punti aperti del piano**:
- Quale credit management è in uso: non verificato
- Vista di esposizione: I_CreditExposureItem (rilasciata) letta; I_CreditExposureTotal, I_CreditManagementItem, I_BusinessPartnerCreditProfile e le classi CL_UKM_CREDITEXPOSURE_* non sono rilasciate
- Conversione cliente → business partner e area di controllo → credit segment: configurazione non letta
- Autorizzazioni della DCL della vista: non lette

Il piano passo per passo (codice di oggi e proposto, mappa dei campi, casi di test) è nella scheda dell'unità, campo implementation. Parametri di costo e di wave: non in questa stima, che resta in giorni persona.
