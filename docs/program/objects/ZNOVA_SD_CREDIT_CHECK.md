# ZNOVA_SD_CREDIT_CHECK — Clienti vicini al fido (job notturno)

- **Unità**: ZNOVA_SD_CREDIT_CHECK
- **Oggetti**: PROG ZNOVA_SD_CREDIT_CHECK
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile**: C → A (to_confirm)
- **Strada**: adeguamento on-stack a livello A (stato nel registro: TO_ADAPT)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: da fare in CC_POTENTIAL_REVIEW
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Controllo del credito clienti: elenca i clienti che hanno usato almeno p_pct % (default 90) del fido dell'area di controllo crediti p_kkber (default 1000); utilizzo = SKFOR + SSOBL + SAUFT contro KLIMK. Intestazione: «credit department, nightly job», 2010-01-18.
- **Chi la usa**: Ufficio crediti (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Job notturno (dal commento); schedulazione reale non letta.
- **Impatti**: Alimenta le decisioni dell'ufficio crediti sui clienti vicini al limite. Se la fonte del credito non è più KNKK (credit management classico) ma SAP Credit Management (UKM), il report leggerebbe dati non aggiornati: dipende da quale credit management è in uso, non verificato.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_CREDIT_CHECK, 26 righe, nessun include né FORM. PARAMETERS p_kkber (obbligatorio, default 1000) e p_pct (P decimals 2, default 90.00); un solo START-OF-SELECTION.

**Tabelle**: SELECT kunnr, klimk, skfor, ssobl, sauft FROM knkk WHERE kkber = @p_kkber AND klimk > 0 INTO TABLE @DATA(lt_credit) (r.15-19). Solo lettura: nessun UPDATE, INSERT o chiamata di funzione.

**Logica**: per ogni riga lv_used = skfor + ssobl + sauft; lv_pct = lv_used * 100 / klimk; se lv_pct >= p_pct stampa con WRITE cliente, limite, utilizzo, percentuale (r.21-27). Le variabili inline lv_used e lv_pct sono dedotte dal compilatore come P(8,0): l'ATC SLIN lo segnala alle r.22-23.

**Interfaccia**: schermata di selezione e lista WRITE (nessun dynpro); pensato come job: la lista finisce nello spool.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Confrontato con PROG RVKRED77 (42 righe) in clones.md: 15 righe significative, nessuna presente nell'originale: cloneOf vuoto, cloneSimilarity 0.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.90, passo SD di tipo PROG, parametri P_KKBER = valore dell'organizzazione commerciale del driver: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_CREDIT_CHECK, 26 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL KNKK (sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C1, C3) · successore: nessuno in API_STATE; KNKK non è nel dataset
  - Dice: KNKK non è rilasciata e non ha un successore indicato dal repository.
  - Perché conta: Il livello C della lettura di ZNOVA_SD_CREDIT_CHECK viene da qui; il successore va cercato nel modello SAP Credit Management.
- **API_HUB** — DDLS I_CREDITMANAGEMENTACCOUNT (Cloudification Repository, area FIN-FSCM-CR, sesta tornata) · release: S4CORE · stato: C1 RELEASED (letto), released A (dataset)
  - Dice: Insieme a I_CREDITMANAGEMENTBP, _SEGMENT, _SEGMENTTXT è rilasciata; espone BusinessPartner, CreditSegment e il limite (CustomerCreditLimitAmount) ma non l'esposizione.
  - Perché conta: Copre KLIMK ma non SKFOR, SSOBL, SAUFT: gap per il calcolo della percentuale. L'output originale dello stato di rilascio non è tra i dati archiviati dall'analisi (da rileggere)." 
- **CR** — Cloudification Repository, DDLS I_BUSINESSPARTNERCREDITPROFILE (S4H, 12/12/2026) · release: S4CORE · stato: NOT_RELEASED (C0, C1, C2); contratto #SAP_INTERNAL_API
  - Dice: La vista del profilo di credito del business partner non è rilasciata.
  - Perché conta: Esclude un altro candidato per la lettura del credito.
- **SIMPLIFICATION_ITEM** — Credit Management → SAP Credit Management, note 2270544, 2217124, 2227014, 2267306, 2518127 (indicate dal ricercatore; testi non letti) · release: ID 2025 non verificato · successore: SAP Credit Management (UKM, FIN-FSCM-CR)
  - Dice: Il credit management classico (KNKK) è sostituito da SAP Credit Management; nella terza tornata nessuna evidenza specifica è stata letta.
  - Perché conta: Motivo per cui la fonte dati del credito è una decisione comune (D-KNKK-CREDIT).
- **HELP** — SAP Help 2021.000, app «Display Credit Exposure», «Display Credit Master Data», «Manage Documented Credit Decisions» (snippet; https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e296651f454c4284ade361292c633d69/3490dc3c142648479bbafd378ac5438f.html?version=2021.000) · release: 2021.000 · successore: da verificare per la 2025
  - Dice: Le tre app sono eliminate dal launchpad da S/4HANA 2021.
  - Perché conta: Chiude il ritorno allo standard con le app del credito di cui il ricercatore ha trovato traccia; il successore 2025 è da verificare.
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (https://marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/) · successore: Fiori app (RAP), application job
  - Dice: I report non fanno più parte di ABAP Cloud; successori: app Fiori su RAP e application job. Livello B = tecnologie classiche (IDoc, ALV Grid), nota 3578329.
  - Perché conta: Dice quale interfaccia sostituisce un report classico con WRITE, ALV o dynpro per arrivare al livello A.
- **GUIDE** — abap2UI5 (https://github.com/abap2UI5/abap2UI5)
  - Dice: Build UI5 Apps Purely in ABAP, senza JavaScript, OData o RAP; licenza MIT; CI su Standard ABAP e ABAP Cloud; per S/4HANA 2025 candidato il ramo main; progetto community senza supporto SAP.
  - Perché conta: Alternativa di interfaccia per un report interno piccolo; compatibilità con SAP_BASIS 816 e ramo del frontend Z2UI5 già presente sul sistema non verificati; il livello lo misura l'ATC sul codice dell'app, il framework non lo alza.
- **GUIDE** — abapGit issue 7479 (https://github.com/abapGit/abapGit/issues/7479, 16/12/2025)
  - Dice: Da SAP_BASIS 816 un controllo sui package (KORRFLAG) fa fallire pull e creazione package di abapGit.
  - Perché conta: Vincolo sull'installazione di abap2UI5 (abapGit non è disponibile su S4H: servizio ICF non attivo).
- **NOTE** — Nota SAP 3627152 (aggiornamenti dei check ATC Clean Core)
  - Dice: Testo non letto (me.sap.com non accessibile); blog SAP del 26/08/2025: il check «Usage of APIs» usa la classificazione degli oggetti SAP; nessun finding = A, info = classic API B, warning = C, error = D.
  - Perché conta: Regola con cui l'ATC misura il livello di partenza; stato della nota sul sistema non letto.
- **NOTE** — Nota SAP 3578329 (classic API, livello B)
  - Dice: Testo non letto; la guida DSAG la cita per il livello B (tecnologie classiche).
  - Perché conta: Giustifica il livello B come ripiego on-premise.

## Rilievi ATC

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output: docs/program/research/atc-ZNOVA_SD.json). Livello dalla regola prio 1 = D, prio 2 = C, prio 3 = B, nessun finding Clean Core = A.

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_SD_CREDIT_CHECK | 16 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Sostituire FROM knkk con una lettura di I_CreditManagementAccount (BusinessPartner, CreditSegment, CustomerCreditLimitAmount) e delle viste di esposizione UKM, dopo aver letto i loro elementi; il filtro kkber diventa un filtro sul segmento di credito. Senza viste di esposizione rilasciate la lettura di SKFOR, SSOBL, SAUFT resta un gap. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 «Extended Program Check (SLIN)» (r.22 e r.23, due messaggi): per il risultato di un calcolo di tipo P il compilatore usa P(8,0): lv_used e lv_pct dedotti con DATA( ) perdono i decimali e vanno in overflow oltre 99.999.999 (a differenza di p_pct con due decimali); con le nuove API si dichiarano i tipi esplicitamente.
- prio 3 SLIN (r.25): manca l'addizione CURRENCY dopo WRITE di KLIMK (importi senza valuta corretta).
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.25, quattro messaggi, quick fix sì): l'ordine di uscita non è garantito.
- prio 3 «Prerequisites for the extended program check (SLIN)» (r.1): configurazione fusi orari (nota 481835), non riguarda il codice.

## Ragionamento

**Fatti.** Job notturno di 26 righe che legge solo KNKK; l'ATC segnala un solo finding Clean Core (r.16, prio 2, senza «successor available», senza quick fix): livello C. Nessuna scrittura, nessuna API classica usata, quindi nessun B intermedio.

**Fonti.** KNKK è NOT_RELEASED senza successore in API_STATE; il credit management classico è sostituito da SAP Credit Management (note 2270544 e collegate, testi non letti, ID 2025 non verificato). I_CreditManagementAccount (C1 RELEASED) espone BusinessPartner, CreditSegment e il limite, ma non l'esposizione (SKFOR, SSOBL, SAUFT): per questo l'A è «to_confirm». Le app standard di esposizione del credito sono eliminate dal 2021 (SAP Help, snippet); il successore 2025 è da verificare.

**Livello e strada.** Raggiungibile A on-stack, con riserva sull'esposizione; dipende dalla decisione comune sulla fonte del credito (D-KNKK-CREDIT): se il cliente usa UKM si passa alle viste UKM, altrimenti serve un'eccezione tempificata con wrapper. Il livello B non è dimostrabile per la lettura di KNKK (nessuna API classica letta per leggerla). È un job, quindi non serve una UI nuova: il successore indicato dalla guida DSAG è l'application job.

**Stima.** La stima conferma la scelta primaria (livello A, da confermare): con una fonte UKM senza viste di esposizione rilasciate il livello A regge solo con il wrapper tempificato; l'intervallo largo e la confidenza bassa dipendono dalla decisione sul credit management.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: viste di SAP Credit Management e application job (livello A)

La lettura del limite passa a I_CREDITMANAGEMENTACCOUNT, l'esposizione alle viste UKM da identificare, l'esecuzione notturna diventa un application job con l'output in un log al posto della lista WRITE.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | A raggiungibile on-stack, ma l'esposizione (SKFOR, SSOBL, SAUFT) non ha una vista rilasciata letta: I_CreditManagementAccount (C1 RELEASED) espone solo il limite; il livello pieno dipende dalle viste UKM di esposizione, ancora da leggere (ipotesi). |
| Impegno | 3 | Impegno medio (estimate): riscrivere la SELECT con le viste di Credit Management, tradurre area di controllo e cliente in segmento e business partner, tipi espliciti per il calcolo della percentuale, nuovo application job al posto del job con lista. |
| Rischio | 3 | Rischio medio (estimate): la fonte del credito (KNKK classico o UKM) non è verificata; con la fonte sbagliata ZNOVA_SD_CREDIT_CHECK elenca clienti non aggiornati. |
| Impatto sul business | 3 | Ipotesi: l'ufficio crediti continua a ricevere la lista dei clienti sopra soglia; la parità dei numeri con KNKK dipende dalla mappatura segmento/area, non letta. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla decisione comune sulla fonte del dato di credito (aperta) e dalla lettura delle viste di esposizione UKM. |
| Sostenibilità negli upgrade | 5 | Le viste I_CREDITMANAGEMENTACCOUNT sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 67/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_CREDIT_CHECK da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_CREDIT_CHECK. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_CREDIT_CHECK legge KNKK/UKM locali di S/4 e produce una lista per l'ufficio crediti: dati e consistenza locali. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_CREDIT_CHECK aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_CREDIT_CHECK oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_CREDIT_CHECK. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_CREDIT_CHECK: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.90): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_CREDIT_CHECK le app standard «Display Credit Exposure», «Display Credit Master Data» e «Manage Documented Credit Decisions» risultano eliminate dal launchpad da S/4HANA 2021 (SAP Help 2021.000, snippet); il successore 2025 è da verificare e nessuna funzione sostituisce con parità verificata la lista dei clienti sopra la soglia. Il ritorno allo standard non è scritto: «non verificato».

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_CREDIT_CHECK le app standard «Display Credit Exposure», «Display Credit Master Data» e «Manage Documented Credit Decisions» risultano eliminate dal launchpad da S/4HANA 2021 (SAP Help 2021.000, snippet); il successore 2025 è da verificare e nessuna funzione sostituisce con parità verificata la lista dei clienti sopra la soglia. Il ritorno allo standard non è scritto: «non verificato».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_CREDIT_CHECK: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report; nessun punto di estensione Key User letto per KNKK.
- **Side-by-side su SAP BTP**: ZNOVA_SD_CREDIT_CHECK: ZNOVA_SD_CREDIT_CHECK legge KNKK/UKM locali di S/4 e produce una lista per l'ufficio crediti: dati e consistenza locali. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_CREDIT_CHECK non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: il calcolo dell'utilizzo del fido su KNKK e la lista per l'ufficio crediti non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_CREDIT_CHECK sul limite, che ha il successore rilasciato I_CREDITMANAGEMENTACCOUNT; per l'esposizione (SKFOR, SSOBL, SAUFT) non c'è un'API classica letta da isolare: un wrapper di KNKK sarebbe un'eccezione tempificata, non un livello B.
- **Livello B come destinazione**: Livello B come destinazione non dimostrato per ZNOVA_SD_CREDIT_CHECK: KNKK non è un'API classica ammessa (NOT_RELEASED, nessun successore classico letto); il ripiego sarebbe la lettura di KNKK con un'eccezione tempificata (wrapper) fino alla scelta della fonte del credito.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_CREDIT_CHECK: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.90): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.
- **Interfaccia abap2UI5 o app RAP**: ZNOVA_SD_CREDIT_CHECK è un job notturno senza schermata da sostituire (WRITE su spool): per i job la guida DSAG indica l'application job; abap2UI5 non serve.

## Decisione comune

**D-KNKK-CREDIT** (fonte del dato di credito: KNKK o SAP Credit Management), **D-CLASSIC-REPORT-UI** (qui applicata come application job: nessuna schermata) e **D-ABAP-CLOUD-TARGET**. L'unità entra nelle wave dopo queste decisioni (non è un caso singolo: aspetta scelte comuni).

## Dubbi

- Quale credit management usa il cliente (KNKK classico o UKM): non verificato.
- Esposizione: nessuna vista rilasciata letta; I_CreditManagementExposure e I_CreditExposure non trovate.
- L'output originale dell'API_STATE di I_CreditManagementAccount non è in release-states-raw.json (solo i sorgenti DDLS): rileggere lo stato prima di fondarvi la decisione.
- Dettaglio tecnico dell'application job (catalogo, template, interfaccia di esecuzione): non letto nelle fonti; ipotesi che serva la classe di esecuzione di application job.
- Parametri del driver di test: passa p_kkber = organizzazione commerciale (valore del driver), non un'area di controllo crediti: il test non prova la logica di credito.
- Rischio di precisione: lv_used e lv_pct dedotti come P(8,0) (SLIN r.22-23): se i decimali o i valori grandi contano, il risultato di oggi è già approssimato.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 4-8 giorni persona (somma dei passi del piano, scelta primaria: livello A, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 26 righe con una sola SELECT su KNKK, ma il credit management in uso (classico o SAP Credit Management) non è noto e le viste rilasciate leggono il limite, non l'esposizione (SKFOR, SSOBL, SAUFT): il piano passa da un wrapper tempificato e un application job; l'intervallo è largo perché una fonte UKM può cambiare il lavoro.
- **Sintesi del piano**: Si decide la fonte del credito e si leggono le viste di esposizione di Credit Management; la lettura di KNKK si isola in un wrapper tempificato ZCL_NOVA_SD_KNKK_WRAPPER; un application job ZCL_NOVA_SD_CREDIT_JOB sostituisce il report con un log; parallelo e dismissione.
- Passo 1: Decisione sulla fonte del credito e lettura delle viste di esposizione di Credit Management (0.5-1.5 giorni persona)
- Passo 2: Wrapper tempificato sulla lettura di KNKK per limite ed esposizione (1-2 giorni persona)
- Passo 3: Application job con parametri e log al posto del report con lista WRITE (2-3.5 giorni persona)
- Passo 4: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_CREDIT_CHECK (0.5-1 giorni persona)
- **Punti aperti**:
  - Credit management in uso (classico o SAP Credit Management) non noto.
  - Viste di esposizione di SAP Credit Management non lette (I_CreditManagementExposure e I_CreditExposure non trovate).
  - Mappatura cliente verso business partner e area di controllo verso segmento non letta.
  - Definizione del job notturno di oggi non letta (frequenza, utente, destinatari).
  - Firme di if_apj_dt_exec_object, if_apj_rt_exec_object e delle classi del log applicativo da verificare in ADT.
  - Una fonte UKM con viste di esposizione rilasciate cambierebbe i passi 2 e 3 e l'impegno.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
