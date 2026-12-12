# ZNOVA_SD_CREDIT_CHECK — Clienti vicini al fido (job notturno)

- **Unità**: ZNOVA_SD_CREDIT_CHECK
- **Oggetti**: PROG ZNOVA_SD_CREDIT_CHECK
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (da confermare)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: da confermare con la lettura delle categorie di esposizione e della mappatura)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: da confermare, 12/12/2026. Il limite si legge da I_CreditManagementAccount (C1 RELEASED); l'esposizione da I_CreditExposureItem (C1 RELEASED, per categoria di esposizione); il job notturno diventa un application job (CL_APJ_RT_API C1 RELEASED, con IF_APJ_RT_RUN raccomandata) con il log applicativo CL_BALI_LOG (C1 RELEASED). Dipende solo da D-KNKK-CREDIT. Da verificare: Vuoto reale: SKFOR, SSOBL e SAUFT non sono elementi ma categorie di esposizione (codici nella tabella di customizing UKMCOMM_TYPES, non letta); mappatura cliente verso business partner e area di controllo (KKBER) verso segmento di credito (CreditSegment) non letta. La verifica è il primo passo del piano.
- **Rettifica dopo la revisione di A-02**: l'esposizione ha una vista rilasciata letta (I_CreditExposureItem, C1 RELEASED): il wrapper tempificato su KNKK del vecchio piano cade e la lettura va su I_CreditManagementAccount e I_CreditExposureItem; SKFOR, SSOBL e SAUFT non sono elementi ma categorie di esposizione; l'impegno scende da 4-8 a 3,5-7 giorni persona.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Controllo del credito clienti: elenca i clienti che hanno usato almeno p_pct % (default 90) del fido dell'area di controllo crediti p_kkber (default 1000); utilizzo = SKFOR + SSOBL + SAUFT contro KLIMK. Intestazione: «credit department, nightly job», 2010-01-18.
- **Chi la usa**: Ufficio crediti (dal commento d'intestazione); numero di utenti non letto.
- **Quando**: Job notturno (dal commento); schedulazione reale non letta.
- **Impatti**: Alimenta le decisioni dell'ufficio crediti sui clienti vicini al limite. Se la fonte del credito non è più KNKK (credit management classico) ma SAP Credit Management (UKM), il report leggerebbe dati non aggiornati: dipende da quale credit management è in uso, C1 RELEASED (letto sul sistema, 12/12/2026).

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
  - Dice: Insieme a I_CREDITMANAGEMENTBP, _SEGMENT, _SEGMENTTXT è rilasciata; espone BusinessPartner, CreditSegment e il limite (CustomerCreditLimitAmount); l'esposizione sta in I_CreditExposureItem (C1 RELEASED), con BusinessPartner, CreditSegment, ExposureAmount e CreditExposureCategory.
  - Perché conta: Copre KLIMK ma non SKFOR, SSOBL, SAUFT: Vista CDS rilasciata (FIN-FSCM-CR) per il calcolo della percentuale. Stato di rilascio letto e archiviato nella revisione: C1 RELEASED." 
- **CR** — Cloudification Repository, DDLS I_BUSINESSPARTNERCREDITPROFILE (S4H, 12/12/2026) · release: S4CORE · stato: NOT_RELEASED (C0, C1, C2); contratto #SAP_INTERNAL_API
  - Dice: La vista del profilo di credito del business partner non è rilasciata.
  - Perché conta: Esclude un altro candidato per la lettura del credito.
- **SIMPLIFICATION_ITEM** — Credit Management → SAP Credit Management, note 2270544, 2217124, 2227014, 2267306, 2518127 (indicate dal ricercatore; testi non letti) · release: ID 2025 C1 RELEASED (letto sul sistema, 12/12/2026) · successore: SAP Credit Management (UKM, FIN-FSCM-CR)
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
| PROG ZNOVA_SD_CREDIT_CHECK | 16 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Sostituire FROM knkk con una lettura di I_CreditManagementAccount (BusinessPartner, CreditSegment, CustomerCreditLimitAmount) e delle viste di esposizione UKM, dopo aver letto i loro elementi; il filtro kkber diventa un filtro sul segmento di credito. Senza viste di esposizione rilasciate la lettura di SKFOR, SSOBL, SAUFT resta un Vista CDS rilasciata (FIN-FSCM-CR). |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 «Extended Program Check (SLIN)» (r.22 e r.23, due messaggi): per il risultato di un calcolo di tipo P il compilatore usa P(8,0): lv_used e lv_pct dedotti con DATA( ) perdono i decimali e vanno in overflow oltre 99.999.999 (a differenza di p_pct con due decimali); con le nuove API si dichiarano i tipi esplicitamente.
- prio 3 SLIN (r.25): manca l'addizione CURRENCY dopo WRITE di KLIMK (importi senza valuta corretta).
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.25, quattro messaggi, quick fix sì): l'ordine di uscita non è garantito.
- prio 3 «Prerequisites for the extended program check (SLIN)» (r.1): configurazione fusi orari (nota 481835), non riguarda il codice.

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore letta dall'architetto A-02 sul sistema.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| KNKK-KUNNR | I_CreditManagementAccount.BusinessPartner | elemento verificato; mappatura da confermare | sorgente della vista (DDLS) letto sul sistema il 12/12/2026 |
| KNKK-KKBER | …CreditSegment | elemento verificato; mappatura da confermare | sorgente della vista (DDLS) letto sul sistema il 12/12/2026 |
| KNKK-KLIMK | …CustomerCreditLimitAmount | verificato | sorgente della vista (DDLS) letto sul sistema il 12/12/2026 |
| KNKK-SKFOR + SSOBL + SAUFT | SUM(I_CreditExposureItem.ExposureAmount) per CreditExposureCategory | elementi verificati; codici di categoria GAP | API_STATE e sorgente letti sul sistema il 12/12/2026 |
| WRITE (lista) | CL_BALI_LOG / IF_BALI_LOG (C1 RELEASED) | verificato | API_STATE e sorgente letti sul sistema il 12/12/2026 |
| job notturno (SM36) | CL_APJ_RT_API + job template | verificato (C1), template da creare | API_STATE e sorgente letti sul sistema il 12/12/2026 |

## Ragionamento

**Fatti.** Job notturno di 26 righe che legge solo KNKK; l'ATC segnala un solo finding Clean Core (r.16, prio 2, senza «successor available», senza quick fix): livello C. Nessuna scrittura, nessuna API classica usata, quindi nessun B intermedio.

**Fonti.** KNKK è NOT_RELEASED senza successore in API_STATE; il credit management classico è sostituito da SAP Credit Management (note 2270544 e collegate, testi non letti, ID 2025 C1 RELEASED (letto sul sistema, 12/12/2026)). I_CreditManagementAccount (C1 RELEASED) espone BusinessPartner, CreditSegment e il limite; l'esposizione sta in I_CreditExposureItem (C1 RELEASED, letta nella revisione) per categoria: SKFOR, SSOBL e SAUFT sono categorie di esposizione e non elementi, e i loro codici non sono letti: per questo l'A resta «da confermare». Le app standard di esposizione del credito sono eliminate dal 2021 (SAP Help, snippet); il successore 2025 è da verificare.

**Livello e strada.** Raggiungibile A on-stack con le viste rilasciate di limite ed esposizione, con riserva sui codici di categoria e sulle mappature; dipende dalla decisione comune sulla fonte del credito (D-KNKK-CREDIT): se il cliente resta sul credit management classico servirebbe un'eccezione tempificata con wrapper. Il livello B non è dimostrabile per la lettura di KNKK (nessuna API classica letta per leggerla). È un job, quindi non serve una UI nuova: il successore indicato dalla guida DSAG è l'application job.

**Stima.** La stima conferma la scelta primaria (livello A, da confermare): con le viste di limite ed esposizione rilasciate il livello A regge senza wrapper tempificato; l'intervallo largo e la confidenza bassa dipendono dalla decisione sul credit management e dai dati di configurazione non letti.

**Giudizio di A-02 (12/12/2026).** da confermare, livello A sullo stack. Letto sul sistema: il limite KLIMK è I_CreditManagementAccount.CustomerCreditLimitAmount (chiavi BusinessPartner e CreditSegment); l'esposizione è in I_CreditExposureItem (C1 RELEASED, chiavi BusinessPartner, CreditSegment, CreditManagementLineItem; ExposureAmount, Currency, CreditExposureCategory); SKFOR, SSOBL e SAUFT sono categorie di esposizione (UKMCOMM_TYPES, non letta) e non elementi. Le viste I_CreditExposureTotal, I_CreditManagementItem, I_CreditExposureCategory, I_BusinessPartnerCreditProfile e le classi CL_UKM_CREDITEXPOSURE_QUERY non sono rilasciate. Il job notturno diventa un application job (CL_APJ_RT_API C1 RELEASED; richiede un modello di job SAJC e SAJT e non lancia un report) con log CL_BALI_LOG (C1 RELEASED). Piano corretto: si toglie il passo del wrapper su KNKK; impegno 0,5-1 / 1-2 / 1,5-3 / 0,5-1 giorni persona, totale 3,5-7 (era 4-8). Da verificare nel primo passo: codici delle categorie e mappatura cliente → business partner e area di controllo → segmento (vuoto reale). Dipende solo da D-KNKK-CREDIT.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: I_CreditManagementAccount, I_CreditExposureItem e application job (livello A)

Il limite passa a I_CREDITMANAGEMENTACCOUNT, l'esposizione a I_CREDITEXPOSUREITEM (somma per categoria), l'esecuzione notturna diventa un application job con l'output nel log applicativo al posto della lista WRITE.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | A raggiungibile on-stack con viste rilasciate lette sul sistema: I_CreditManagementAccount (C1 RELEASED) per il limite e I_CreditExposureItem (C1 RELEASED) per l'esposizione; resta da leggere la mappatura delle categorie di esposizione e del segmento, per questo il punteggio non è il massimo. |
| Impegno | 3 | Impegno medio (estimate): riscrivere la SELECT su I_CreditManagementAccount e I_CreditExposureItem, tradurre area di controllo e cliente in segmento e business partner, tipi espliciti per il calcolo della percentuale, nuovo application job al posto del job con lista. |
| Rischio | 3 | Rischio medio (estimate): la mappatura delle categorie di esposizione (SKFOR, SSOBL, SAUFT) e del segmento non è letta e la somma sulle categorie sbagliate cambia i clienti elencati da ZNOVA_SD_CREDIT_CHECK; la fonte del credito (KNKK classico o UKM) resta da decidere con D-KNKK-CREDIT. |
| Impatto sul business | 3 | Ipotesi: l'ufficio crediti continua a ricevere la lista dei clienti sopra soglia; la parità dei numeri con KNKK dipende dalla mappatura segmento/area, non letta. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta), dalla decisione comune sulla interfaccia dei report classici (aperta) e dalla decisione comune sulla fonte del dato di credito (aperta); in più dalla lettura delle categorie di esposizione e della mappatura cliente e segmento. |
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

Per ZNOVA_SD_CREDIT_CHECK le app standard «Display Credit Exposure», «Display Credit Master Data» e «Manage Documented Credit Decisions» risultano eliminate dal launchpad da S/4HANA 2021 (SAP Help 2021.000, snippet); il successore 2025 è da verificare e nessuna funzione sostituisce con parità verificata la lista dei clienti sopra la soglia. Il ritorno allo standard non è scritto: «C1 RELEASED (letto sul sistema, 12/12/2026)».

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_CREDIT_CHECK le app standard «Display Credit Exposure», «Display Credit Master Data» e «Manage Documented Credit Decisions» risultano eliminate dal launchpad da S/4HANA 2021 (SAP Help 2021.000, snippet); il successore 2025 è da verificare e nessuna funzione sostituisce con parità verificata la lista dei clienti sopra la soglia. Il ritorno allo standard non è scritto: «C1 RELEASED (letto sul sistema, 12/12/2026)».
- **Key User on-stack**: Non applicabile a ZNOVA_SD_CREDIT_CHECK: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report; nessun punto di estensione Key User letto per KNKK.
- **Side-by-side su SAP BTP**: ZNOVA_SD_CREDIT_CHECK: ZNOVA_SD_CREDIT_CHECK legge KNKK/UKM locali di S/4 e produce una lista per l'ufficio crediti: dati e consistenza locali. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_CREDIT_CHECK non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: il calcolo dell'utilizzo del fido su KNKK e la lista per l'ufficio crediti non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_CREDIT_CHECK: il limite ha il successore rilasciato I_CREDITMANAGEMENTACCOUNT e l'esposizione ha I_CREDITEXPOSUREITEM (C1 RELEASED, letta sul sistema); un wrapper di KNKK sarebbe un'eccezione tempificata, non un livello B.
- **Livello B come destinazione**: Livello B come destinazione non necessario per ZNOVA_SD_CREDIT_CHECK: la lettura ha successori rilasciati per limite ed esposizione; KNKK non è un'API classica ammessa (NOT_RELEASED, nessun successore classico letto).
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_CREDIT_CHECK: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.90): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.
- **Interfaccia abap2UI5 o app RAP**: ZNOVA_SD_CREDIT_CHECK è un job notturno senza schermata da sostituire (WRITE su spool): per i job la guida DSAG indica l'application job; abap2UI5 non serve.

## Decisione comune

**D-KNKK-CREDIT** (fonte del dato di credito: KNKK o SAP Credit Management), **D-CLASSIC-REPORT-UI** (qui applicata come application job: nessuna schermata) e **D-ABAP-CLOUD-TARGET**. L'unità entra nelle wave dopo queste decisioni (non è un caso singolo: aspetta scelte comuni).

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Da dove si legge il dato di credito dei clienti»; va in una wave dopo di esse.

## Dubbi

- Quale credit management usa il cliente (KNKK classico o UKM): C1 RELEASED (letto sul sistema, 12/12/2026).
- Esposizione: I_CreditExposureItem (C1 RELEASED) letta nella revisione; I_CreditManagementExposure e I_CreditExposure non esistono con quei nomi.
- Stato di rilascio di I_CreditManagementAccount letto e archiviato nella revisione (C1 RELEASED): chiuso.
- Application job: CL_APJ_RT_API letta nella revisione (richiede un modello di job SAJC e SAJT e non lancia un report); le firme delle interfacce di esecuzione restano da verificare in ADT.
- Parametri del driver di test: passa p_kkber = organizzazione commerciale (valore del driver), non un'area di controllo crediti: il test non prova la logica di credito.
- Rischio di precisione: lv_used e lv_pct dedotti come P(8,0) (SLIN r.22-23): se i decimali o i valori grandi contano, il risultato di oggi è già approssimato.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- Codici delle categorie di esposizione per SKFOR, SSOBL e SAUFT (tabella UKMCOMM_TYPES) e mappatura cliente → business partner e KKBER → CreditSegment: non letti, primo passo del piano.
- Il wrapper tempificato su KNKK del dossier precedente non serve più: resterebbe solo se il cliente restasse sul credit management classico (D-KNKK-CREDIT).

## Stima dell'impegno

- **Intervallo**: 3.5-7 giorni persona (somma dei passi del piano, scelta primaria: livello A, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 26 righe con una sola SELECT su KNKK: la revisione ha letto le viste rilasciate che coprono limite (I_CreditManagementAccount) ed esposizione (I_CreditExposureItem), quindi il wrapper tempificato su KNKK cade; restano da leggere le categorie di esposizione che corrispondono a SKFOR, SSOBL e SAUFT e la mappatura cliente e area di controllo, e da scrivere l'application job con il suo log; l'intervallo resta largo perché i codici di categoria e la mappatura sono dati di configurazione non letti.
- **Sintesi del piano**: Si decide la fonte del credito e si leggono le categorie di esposizione; una classe dati ZCL_NOVA_SD_CREDIT_DATA legge limite da I_CreditManagementAccount ed esposizione da I_CreditExposureItem; un application job ZCL_NOVA_SD_CREDIT_JOB con log applicativo sostituisce il report; parallelo e dismissione.
- Passo 1: Decisione sulla fonte del credito e lettura delle categorie di esposizione e delle mappature (0.5-1 giorni persona)
- Passo 2: Classe dati con limite da I_CreditManagementAccount ed esposizione da I_CreditExposureItem al posto della SELECT su KNKK (1-2 giorni persona)
- Passo 3: Application job con parametri e log al posto del report con lista WRITE (1.5-3 giorni persona)
- Passo 4: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_CREDIT_CHECK (0.5-1 giorni persona)
- **Punti aperti**:
  - Credit management in uso (classico o SAP Credit Management) non noto: decisione D-KNKK-CREDIT.
  - Codici delle categorie di esposizione che corrispondono a SKFOR, SSOBL e SAUFT non letti (UKMCOMM_TYPES); le viste I_CreditManagementAccount e I_CreditExposureItem sono lette.
  - Mappatura cliente verso business partner e area di controllo verso segmento non letta.
  - Definizione del job notturno di oggi non letta (frequenza, utente, destinatari).
  - Firme di if_apj_dt_exec_object, if_apj_rt_exec_object e delle classi del log applicativo da verificare in ADT.
  - Se il cliente resta sul credit management classico KNKK, la strada cambia (eccezione tempificata con wrapper) e con essa i passi 2 e 3 e l'impegno.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
