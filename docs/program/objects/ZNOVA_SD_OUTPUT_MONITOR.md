# ZNOVA_SD_OUTPUT_MONITOR — Documenti di output in errore (conferme d'ordine e fatture)

- **Unità**: ZNOVA_SD_OUTPUT_MONITOR
- **Oggetti**: PROG ZNOVA_SD_OUTPUT_MONITOR
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile**: C → B (provvisorio, da confermare)
- **Strada**: ricerca (stato nel registro: nessuno stato (strada a ricerca))
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: da fare in CC_POTENTIAL_REVIEW
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite e fatturazione (SD, Output Management): elenca i record di output (NAST) con stato di elaborazione 2 (in errore) per l'applicazione scelta (default V1, vendite) negli ultimi p_days giorni (default 7). Intestazione: «failed order confirmations and invoices», 2013-09-02, richiesta helpdesk 4711.
- **Chi la usa**: Helpdesk (richiesta 4711 nel commento); numero di utenti non letto.
- **Quando**: Quando l'helpdesk controlla le conferme d'ordine e le fatture non partite; frequenza non letta.
- **Impatti**: Sola lettura. Se manca, l'helpdesk non vede le conferme e le fatture che non sono uscite. Se il cliente ha già migrato al nuovo Output Management, i record NAST possono non essere più la fonte (non verificato).

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_OUTPUT_MONITOR, 30 righe, nessun include né FORM. PARAMETERS p_kappl TYPE nast-kappl (default V1) e p_days (default 7); gv_from = sy-datum - p_days.

**Tabelle**: SELECT objky, kschl, nacha, erdat, vstat FROM nast WHERE kappl = @p_kappl AND vstat = '2' AND erdat >= @gv_from INTO TABLE @DATA(lt_nast) (r.18-23). Solo lettura; nessuna chiamata di funzione.

**Logica**: per ogni record WRITE oggetto (objky), tipo output (kschl), modalità (nacha), data (erdat); se sy-subrc <> 0 WRITE «No output in error» (r.25-31).

**Interfaccia**: schermata di selezione e lista WRITE.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.89, passo SD di tipo PROG, senza parametri: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_OUTPUT_MONITOR, 30 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL NAST (S4H, 12/12/2026; non nel dataset) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C1, C3) · successore: nessuno
  - Dice: NAST non è rilasciata e non ha un successore; non è nel dataset del ricercatore.
  - Perché conta: Il C della lettura di ZNOVA_SD_OUTPUT_MONITOR viene da qui e non ha quick fix né successore.
- **API_HUB** — DDLS I_OUTPUTREQUEST e I_OUTPUTREQUESTITEM (Output Management, sorgenti letti sul sistema, 12/12/2026) · release: S4CORE · stato: NOT_RELEASED (C0, C1, C2)
  - Dice: Le viste dell'Output Management esistono ma non sono rilasciate; nessun contratto nel sorgente DDLS; l'output originale dell'API_STATE non è tra i dati archiviati.
  - Perché conta: Escludono per ora una lettura rilasciata dello stato output; lo stato va riletto con API_STATE.
- **API_HUB** — Classe CL_APOC_OUTPUT_REQUEST_API (area CA-GTF-OC, componente SAP_ABA; sesta tornata, 12/12/2026) · release: SAP_ABA · stato: released A
  - Dice: La classe è rilasciata; I_OutputRequest e API_OUTPUT_REQUEST_SRV non sono stati trovati.
  - Perché conta: Candidato al livello A per leggere gli output, ma non è verificato che sostituisca NAST per lo stato in errore.
- **SIMPLIFICATION_ITEM** — S4TWL - OUTPUT MANAGEMENT, nota 2470711 (lista 1709, per la 2025 da verificare; testo non letto) · release: ID 2025 non verificato · successore: Output Management (BRF+, Adobe Forms)
  - Dice: Il nuovo Output Management sostituisce la gestione dei messaggi con NAST; nessuna evidenza specifica letta nella terza tornata.
  - Perché conta: Per ZNOVA_SD_OUTPUT_MONITOR dice che NAST potrebbe non essere più la fonte; il successore on-premise 2025 non è verificato.
- **HELP** — SAP Help, Output Management con BRF+ e Adobe Forms (Best Practices Cloud Public 2608, non pagina on-premise 2025; quarta tornata) · release: Cloud Public 2608 · successore: Output Management
  - Dice: Descrive l'Output Management nel cloud pubblico; la pagina on-premise 2025 non è stata trovata.
  - Perché conta: Indizio sul successore funzionale, non prova per la release on-premise.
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
| PROG ZNOVA_SD_OUTPUT_MONITOR | 19 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | no | Nessuna sostituzione verificata. Provvisorio: la SELECT su NAST in un metodo di wrapper isolato, con l'eccezione tempificata; definitivo: lettura dello stato degli output con CL_APOC_OUTPUT_REQUEST_API (released A) se espone lo stato in errore, da leggere in ADT. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.26, tre messaggi, quick fix sì), SLIN «Strings without text elements are not translated: 'No output in error'» (r.30) e SLIN fusi orari (r.1, nota 481835).

## Ragionamento

**Fatti.** Report di sola lettura su NAST: un finding Clean Core di priorità 2 senza «successor available» e senza quick fix: livello C.

**Fonti.** NAST è NOT_RELEASED senza successore; I_OutputRequest e I_OutputRequestItem esistono ma non sono rilasciate; CL_APOC_OUTPUT_REQUEST_API è released A ma non è verificato che dia lo stato di errore al posto di NAST; la Simplification «S4TWL - OUTPUT MANAGEMENT» (nota 2470711, lista 1709) è da verificare per la 2025.

**Livello e strada.** Senza un successore rilasciato né un'API classica documentata per leggere lo stato dell'output l'A non è dimostrabile: destinazione provvisoria B con wrapper tempificato (consumatore A, wrapper in eccezione), da confermare. Nessuna riga della matrice decisionale ha evidenze complete: ricerca. Una verifica puntuale può portare ad A: la classe CL_APOC_OUTPUT_REQUEST_API (rilasciata) potrebbe coprire il bisogno. Il livello non scende mai a C o D per un dubbio.

**Stima.** La stima è quella del livello B provvisorio (wrapper tempificato su NAST); il passaggio ad A dipende dalla ricerca del passo 1 e richiederebbe un nuovo piano, non incluso nell'intervallo.

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello B provvisorio: lettura di NAST in un wrapper tempificato e interfaccia nuova (livello B)

La lettura di NAST resta isolata in un wrapper (eccezione tempificata, consumatore al livello A) finché non esiste un successore rilasciato verificato; la lista WRITE si sostituisce con una interfaccia nuova.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Destinazione provvisoria B: senza successore rilasciato letto per NAST e senza API classica documentata, il wrapper è un'eccezione tempificata (consumatore A, wrapper C secondo il modello di estimate); il livello va confermato con la ricerca. |
| Impegno | 3 | Impegno medio (estimate): wrapper su NAST, nuova interfaccia al posto di WRITE; la ricerca del successore è un lavoro a parte non stimato. |
| Rischio | 3 | Rischio medio (estimate): il successore e il tipo di output in uso non sono noti; il wrapper su NAST può non funzionare più se il cliente è migrato al nuovo Output Management. |
| Impatto sul business | 3 | Ipotesi: l'helpdesk continua a vedere gli output in errore finché NAST è la fonte; se il cliente passa a Output Management, la lista di oggi si svuota. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla ricerca del successore di NAST su S/4HANA 2025 on-premise e dalla verifica del tipo di output in uso. |
| Sostenibilità negli upgrade | 5 | Le viste l'API di Output Management (da verificare) sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 62/100.

### Sullo stack, livello A: stato degli output da CL_APOC_OUTPUT_REQUEST_API (livello A)

Se CL_APOC_OUTPUT_REQUEST_API (rilasciata A, CA-GTF-OC) espone lo stato di errore degli output, la lettura di NAST sparisce e ZNOVA_SD_OUTPUT_MONITOR arriva ad A con interfaccia nuova. Non verificato.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | La classe è released A (sesta tornata): se copre lo stato in errore il livello è A; l'equivalenza con NAST non è verificata. |
| Impegno | 2 | Ipotesi: lettura della classe e verifica dei dati restituiti, poi riscrittura della lettura e nuova interfaccia. |
| Rischio | 2 | Ipotesi: se la classe non espone lo stato in errore la strada cade; il tipo di output in uso non è noto. |
| Impatto sul business | 3 | Ipotesi: l'helpdesk ottiene la stessa lista se l'API dà gli stessi dati. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dalla lettura della classe in ADT e dal modello di output in uso (NAST o Output Management). |
| Sostenibilità negli upgrade | 5 | Una classe released A ha un contratto stabile negli upgrade (stato letto nella sesta tornata). |
| Costo | 2 | Ipotesi: segue l'impegno stimato; nessun dato di costo letto. |

Totale indicativo del metodo: 64/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_OUTPUT_MONITOR da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_OUTPUT_MONITOR. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_OUTPUT_MONITOR legge lo stato degli output di S/4 (NAST) per l'helpdesk interno: dati e consistenza locali. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_OUTPUT_MONITOR aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_OUTPUT_MONITOR oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_OUTPUT_MONITOR. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_OUTPUT_MONITOR: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.89): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_OUTPUT_MONITOR il ricercatore non ha trovato l'app standard «Manage Output Items» nelle fonti lette: nessuna app standard con parità verificata sulla lista degli output in errore; il ritorno allo standard non si scrive, «non verificato». Per l'Output Management esiste solo una pagina SAP Help del cloud pubblico (versione 2608), non on-premise 2025.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_OUTPUT_MONITOR il ricercatore non ha trovato l'app standard «Manage Output Items» nelle fonti lette: nessuna app standard con parità verificata sulla lista degli output in errore; il ritorno allo standard non si scrive, «non verificato». Per l'Output Management esiste solo una pagina SAP Help del cloud pubblico (versione 2608), non on-premise 2025.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_OUTPUT_MONITOR: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura di stato output e report; nessun punto di estensione Key User letto per NAST.
- **Side-by-side su SAP BTP**: ZNOVA_SD_OUTPUT_MONITOR: ZNOVA_SD_OUTPUT_MONITOR legge lo stato degli output di S/4 (NAST) per l'helpdesk interno: dati e consistenza locali. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_OUTPUT_MONITOR non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la lettura dello stato degli output e la lista per l'helpdesk di ZNOVA_SD_OUTPUT_MONITOR non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Per ZNOVA_SD_OUTPUT_MONITOR un wrapper è possibile solo con un'API classica documentata e isolata (consumatore A, wrapper B) o con un'eccezione tempificata (consumatore A, wrapper C): per NAST non è verificata alcuna API classica; è la destinazione provvisoria.
- **Livello B come destinazione**: Il livello B in senso pieno (API classica documentata) non è letto per NAST: ZNOVA_SD_OUTPUT_MONITOR resta quindi in destinazione provvisoria B con wrapper tempificato, non B dimostrato.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_OUTPUT_MONITOR: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.89): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** (interfaccia di arrivo della lista WRITE). **Caso singolo**: ZNOVA_SD_OUTPUT_MONITOR non aspetta soltanto una scelta comune: il programma non sa portarla avanti perché manca un successore rilasciato per NAST (e il tipo di output in uso); serve la ricerca sul successore di NAST su S/4HANA 2025 on-premise. Non dipende da D-ABAP-CLOUD-TARGET nel registro delle decisioni (la destinazione provvisoria è B).

## Dubbi

- Successore di NAST su S/4HANA 2025 on-premise: non verificato; I_OutputRequest e API_OUTPUT_REQUEST_SRV non trovati.
- Il livello raggiungibile B è provvisorio: se CL_APOC_OUTPUT_REQUEST_API (released A) copre lo stato in errore, il livello raggiungibile sale ad A.
- Se il cliente usa NAST o il nuovo Output Management per le conferme d'ordine e le fatture: non verificato.
- Output originale dell'API_STATE di I_OutputRequest e I_OutputRequestItem non archiviato: rileggere lo stato prima di fondarvi la decisione.
- Numero di utenti e criticità (helpdesk) non verificati; stato di abap2UI5 «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- Il driver di test lo richiama senza parametri (applicazione V1 di default): il test non prova la logica degli stati.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 1.3-3.1 giorni persona (somma dei passi del piano, scelta primaria: livello B, provvisorio).
- **Confidenza**: bassa.
- **Da cosa dipende**: Report di 30 righe con una sola SELECT su NAST, senza successore rilasciato verificato: il piano al livello B isola la lettura in un wrapper tempificato e lascia la lista WRITE, che al livello B è ammessa; l'intervallo è largo perché la ricerca del successore su Output Management (CL_APOC_OUTPUT_REQUEST_API) può portare al livello A con più lavoro, non incluso.
- **Sintesi del piano**: Si cerca il successore di NAST (CL_APOC_OUTPUT_REQUEST_API) e si verifica il modello di output in uso; la lettura di NAST si isola nel wrapper ZCL_NOVA_SD_NAST_READER; il report chiama il wrapper e resta con la lista WRITE.
- Passo 1: Ricerca del successore di NAST e verifica del modello di output in uso (0.5-1.5 giorni persona)
- Passo 2: Wrapper tempificato sulla lettura di NAST (0.5-1 giorni persona)
- Passo 3: Il report chiama il wrapper al posto della SELECT su NAST (0.3-0.6 giorni persona)
- **Punti aperti**:
  - Successore rilasciato di NAST non verificato: CL_APOC_OUTPUT_REQUEST_API è rilasciata ma non è verificato che dia lo stato di errore; I_OutputRequest e I_OutputRequestItem non sono rilasciate.
  - Modello di output in uso (NAST o Output Management) non noto.
  - Equivalente di VSTAT uguale a 2 nel nuovo modello non verificato.
  - Il piano è al livello B provvisorio: se la ricerca porta al livello A servono una vista o una classe rilasciata e una interfaccia nuova al posto di WRITE, con un nuovo piano e un nuovo impegno, non inclusi nella stima.
  - Uso reale non noto.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
