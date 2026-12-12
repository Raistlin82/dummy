# ZNOVA_SD_ORDER_MONITOR — Ordini acquisiti per cliente (lista ALV)

- **Unità**: ZNOVA_SD_ORDER_MONITOR
- **Oggetti**: PROG ZNOVA_SD_ORDER_MONITOR
- **Package**: ZNOVA_SD
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / basso
- **Revisione A-02**: confermato, 12/12/2026. KNA1 e VBAK si leggono con I_SalesDocument e un join a I_Customer; l'ALV classico diventa abap2UI5: la mappa degli otto campi è verificata.
- **Rettifica dopo la revisione di A-02**: nessun fatto del sistema smentisce il dossier; si aggiunge l'impegno per passo e la mappa campo per campo riletta.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite (SD-SLS): per un periodo e un'organizzazione commerciale somma per cliente numero di ordini e valore netto, con il nome del cliente da KNA1. Intestazione: «order intake per customer, ALV list», 2014-02-27, «replaces the old list ZSDL001».
- **Chi la usa**: Non letto (commento: sostituisce la vecchia lista ZSDL001; probabilmente vendite/controllo, ipotesi). Numero di utenti non letto.
- **Quando**: Lanciato a mano o da job (frequenza non letta); s_erdat con default sy-datum.
- **Impatti**: Sola lettura. Il report somma gli importi senza separare le valute (vedi Dubbi): chi usa la lista con più valute riceve totali misti.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_ORDER_MONITOR, 57 righe: TABLES vbak; SELECT-OPTIONS s_erdat; PARAMETERS p_vkorg (default 1000); tipo ty_out (kunnr, name1, count, netwr, waerk); un solo START-OF-SELECTION.

**Tabelle**: (1) SELECT * FROM kna1 INTO TABLE gt_cust WHERE loevm = space (r.26-27: tutti i clienti non cancellati, anagrafica intera; l'ATC conta lo 0,7% dei campi usati); (2) SELECT kunnr, netwr, waerk FROM vbak WHERE erdat IN @s_erdat AND vkorg = @p_vkorg (r.29-33). Solo lettura.

**Logica**: ciclo sugli ordini; READ TABLE gt_cust … BINARY SEARCH (r.36-37) per il nome; somma di count e netwr per cliente in gt_out (r.41-48). **gt_cust non è ordinata**: l'ATC lo segnala di priorità 1 («READ .. BINARY SEARCH for result of statement … without ORDER BY»): il nome cliente può non essere trovato.

**Interfaccia**: CL_SALV_TABLE=>factory + get_functions( )->set_all + display (r.51-55), CATCH cx_salv_msg con WRITE (r.56-57): ALV classico (API classica B).

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.93, passo SD di tipo PROG, parametri P_VKORG: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_ORDER_MONITOR, 57 righe lette per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL KNA1 (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_CUSTOMER
  - Dice: KNA1 non è rilasciata; il successore indicato è I_CUSTOMER (dataset: livello C, notToBeReleased).
  - Perché conta: Il C della lettura di KNA1 in ZNOVA_SD_ORDER_MONITOR viene da qui; quick fix ATC segnalato.
- **CR** — Cloudification Repository / API_STATE, TABL VBAK (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_SALESDOCUMENT
  - Dice: VBAK non è rilasciata; il successore indicato è I_SALESDOCUMENT.
  - Perché conta: Il C della lettura di VBAK; quick fix ATC segnalato.
- **API_HUB** — DDLS I_SALESDOCUMENT e I_CUSTOMER (sorgente letto sul sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: I_SALESDOCUMENT e I_CUSTOMER: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: I_SalesDocument contiene SalesDocument, CreationDate, SalesOrganization, SoldToParty, TotalNetAmount, TransactionCurrency; I_Customer contiene Customer, OrganizationBPName1, DeletionIndicator, CityName, Country.
  - Perché conta: Coprono tutti i campi letti da KNA1 e VBAK (mappa verificata).
- **CR** — Cloudification Repository / API_STATE, TABL CL_SALV_TABLE / CX_SALV_MSG (S4H, 12/12/2026) · release: S4CORE 109 · stato: C1 NOT_RELEASED; C4 NOT_RELEASED (sistema); dataset: livello B classicAPI · successore: nessuno
  - Dice: CL_SALV_TABLE e CX_SALV_MSG sono API classiche (livello B): non sono rilasciate per ABAP Cloud e non hanno successore.
  - Perché conta: L'ALV classico di ZNOVA_SD_ORDER_MONITOR resta al livello B; per A serve una interfaccia nuova.
- **SIMPLIFICATION_ITEM** — Business Partner approach (customer/vendor integration), nota 2265093 (testo non letto) · release: ID 2025 non verificato · successore: Business Partner
  - Dice: Il cliente KNA1 è integrato nel modello Business Partner; il ricercatore ha indicato la nota 2265093.
  - Perché conta: I_Customer è la vista rilasciata di lettura del cliente; ID del Simplification Item 2025 non verificato.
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
| PROG ZNOVA_SD_ORDER_MONITOR | 26 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | Sostituire SELECT * FROM kna1 WHERE loevm = space con Customer, OrganizationBPName1 FROM I_Customer WHERE DeletionIndicator = space, oppure (soluzione scelta) con un join a I_Customer nella SELECT degli ordini. |
| PROG ZNOVA_SD_ORDER_MONITOR | 30 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | SELECT SoldToParty, COUNT( * ), SUM( TotalNetAmount ), TransactionCurrency FROM I_SalesDocument LEFT OUTER JOIN I_Customer WHERE CreationDate IN s_erdat AND SalesOrganization = p_vkorg GROUP BY SoldToParty, TransactionCurrency: elimina il ciclo di aggregazione e la READ BINARY SEARCH. |
| PROG ZNOVA_SD_ORDER_MONITOR | 52 | Usage of APIs | Usage of classic API | 3 | no | cl_salv_table=>factory non è ammessa in ABAP Cloud: per il livello A si sostituisce con abap2UI5 (tabella in app interna) o con un'app RAP con Fiori elements su vista analitica; per il livello B si può tenere. |
| PROG ZNOVA_SD_ORDER_MONITOR | 56 | Usage of APIs | Usage of classic API | 3 | no | CATCH cx_salv_msg cade insieme a cl_salv_table: la gestione errori della nuova interfaccia non usa la classe di eccezioni dell'ALV. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 1 «Search problematic statements for result of SELECT/OPEN CURSOR without ORDER BY — READ .. BINARY SEARCH» (r.36, quick fix sì): la tabella gt_cust è usata con BINARY SEARCH senza essere ordinata: difetto funzionale reale (nome cliente non trovato). Sparisce con il join.
- prio 2 «Search problematic SELECT * statements» (r.26): Select-Statement can be transformed, 0.7% of fields used.
- prio 3 SLIN «Strings without text elements are not translated: 'ALV error'» (r.57) e SLIN fusi orari (r.1, nota 481835).

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore, riletta dall'architetto A-02 sulla scheda e sul sorgente della vista.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| KNA1-KUNNR | I_Customer.Customer | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| KNA1-NAME1 | I_Customer.OrganizationBPName1 | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| KNA1-LOEVM | I_Customer.DeletionIndicator | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-KUNNR | I_SalesDocument.SoldToParty | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-NETWR | I_SalesDocument.TotalNetAmount | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-WAERK | I_SalesDocument.TransactionCurrency | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-ERDAT | I_SalesDocument.CreationDate | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| VBAK-VKORG | I_SalesDocument.SalesOrganization | verificato | sorgente della vista (scheda), letta il 12/12/2026 |

## Ragionamento

**Fatti.** Report ALV di sola lettura: quattro finding Clean Core — due letture C (VBAK, KNA1, con quick fix) e due usi di API classica B (CL_SALV_TABLE, CX_SALV_MSG): livello C (il peggiore). Nel sorgente la ricerca del nome cliente usa BINARY SEARCH su una tabella non ordinata (ATC prio 1 non Clean Core).

**Fonti.** KNA1 → I_Customer e VBAK → I_SalesDocument, entrambe rilasciate (C0 e C1), campi verificati. CL_SALV_TABLE e CX_SALV_MSG sono API classiche livello B senza successore: l'ALV classico non è ABAP Cloud (DSAG).

**Livello e strada.** Dati e ALV: A raggiungibile on-stack sostituendo le letture con viste rilasciate e l'ALV con una interfaccia nuova (D-CLASSIC-REPORT-UI): Fiori elements su vista analitica se è un'app di business, abap2UI5 se è un monitor interno piccolo (numero di utenti non verificato). Il livello B (tenere CL_SALV_TABLE con le letture nuove) è il ripiego naturale, ammesso on-premise.

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack: i dati di KNA1 e VBAK passano a I_SalesDocument con join a I_Customer e l'ALV diventa abap2UI5; la mappa è verificata e non resta nulla da leggere. Il piano è corretto; impegno per passo 0,7-1,2 / 1,5-2,5 / 0,5-1 giorni persona (totale 2,7-4,7 invariato).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: SELECT aggregata su viste rilasciate e nuova interfaccia al posto dell'ALV (livello A)

Le due SELECT diventano una SELECT aggregata su I_SALESDOCUMENT con join a I_CUSTOMER; l'ALV classico si sostituisce con abap2UI5 o con un'app RAP con Fiori elements.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_SalesDocument e I_Customer sono rilasciate (C0 e C1) e coprono tutti i campi letti; con una interfaccia non classica al posto di CL_SALV_TABLE (API classica B) ZNOVA_SD_ORDER_MONITOR non avrebbe finding Clean Core, da misurare con l'ATC. |
| Impegno | 3 | Impegno medio (estimate): una SELECT aggregata al posto di due SELECT e del ciclo, interfaccia nuova al posto di CL_SALV_TABLE, test sui totali per cliente e valuta. |
| Rischio | 4 | Rischio basso (estimate): sola lettura e mappa verificata; il raggruppamento per valuta cambia i totali di oggi, che sommavano valute diverse (ipotesi da concordare con chi usa la lista). |
| Impatto sul business | 4 | Ipotesi: la lista per cliente continua a esistere con totali più corretti; chi la usa cambia strumento, e il numero di utenti non è noto. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta). |
| Sostenibilità negli upgrade | 5 | Le viste I_SALESDOCUMENT e I_CUSTOMER sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 78/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di VBAK e KNA1 con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_ORDER_MONITOR (ripiego ammesso on-premise). Il livello B richiede solo di sostituire le due SELECT e tenere CL_SALV_TABLE, già classificata API classica B.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_ORDER_MONITOR (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_ORDER_MONITOR (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 4 | Ipotesi: il comportamento visibile di ZNOVA_SD_ORDER_MONITOR non cambia; il rischio è nei campi di stato e nella semantica dei valori letti dalle viste. |
| Impatto sul business | 5 | Ipotesi: nessun cambio per chi usa ZNOVA_SD_ORDER_MONITOR. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_ORDER_MONITOR. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 76/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_ORDER_MONITOR da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_ORDER_MONITOR. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_ORDER_MONITOR aggrega ordini e clienti locali di S/4 (VBAK, KNA1) per una lista interna; la ricerca SAP non ha trovato una fonte che raccomandi il side-by-side su BTP per un ALV. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_ORDER_MONITOR aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_ORDER_MONITOR oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_ORDER_MONITOR. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_ORDER_MONITOR: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.93): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_ORDER_MONITOR il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né un'app che dia il totale ordini per cliente in un periodo con parità verificata: il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library prima di escluderlo.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_ORDER_MONITOR il ricercatore non ha trovato l'ID dell'app standard «Manage Sales Orders» né un'app che dia il totale ordini per cliente in un periodo con parità verificata: il ritorno allo standard non si scrive, «non verificato». Va confrontato con la Fiori Apps Reference Library prima di escluderlo.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_ORDER_MONITOR: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e report ALV; nessun punto di estensione Key User letto per VBAK e KNA1.
- **Side-by-side su SAP BTP**: ZNOVA_SD_ORDER_MONITOR: ZNOVA_SD_ORDER_MONITOR aggrega ordini e clienti locali di S/4 (VBAK, KNA1) per una lista interna; la ricerca SAP non ha trovato una fonte che raccomandi il side-by-side su BTP per un ALV. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_ORDER_MONITOR non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: l'aggregazione di VBAK per cliente e la lista ALV di ZNOVA_SD_ORDER_MONITOR non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_ORDER_MONITOR: VBAK e KNA1 hanno i successori rilasciati I_SALESDOCUMENT e I_CUSTOMER; CL_SALV_TABLE è una API classica senza successore ma si sostituisce con una nuova interfaccia, non con un wrapper.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_ORDER_MONITOR; non è la prima scelta perché i successori rilasciati I_SALESDOCUMENT e I_CUSTOMER permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_ORDER_MONITOR: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.93): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** (qui decide fra abap2UI5 e RAP con Fiori elements per l'ALV) e **D-ABAP-CLOUD-TARGET**. L'unità aspetta solo queste scelte comuni: entra nelle wave dopo di esse, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- Numero di utenti e criticità non verificati: da questi dipende la scelta fra abap2UI5 (monitor interno piccolo) e RAP con Fiori elements (app di business).
- Difetto del codice di oggi: BINARY SEARCH su gt_cust non ordinata (ATC prio 1): il nome cliente può mancare nell'uscita; la sostituzione con il join lo elimina ma cambia l'output di oggi.
- Difetto del codice di oggi: i totali sommano netwr senza separare le valute (la valuta mostrata è quella del primo ordine).
- Stato di abap2UI5: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- ID del Simplification Item 2025 sul Business Partner (nota 2265093, testo non letto): non verificato.
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.

## Stima dell'impegno

- **Intervallo**: 2.7-4.7 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: media.
- **Da cosa dipende**: Report di 57 righe: due SELECT e un ciclo di aggregazione diventano una SELECT con join e GROUP BY, l'ALV diventa una app abap2UI5 con un intervallo di date; due classi nuove con test double e una differenza di risultato da accettare (raggruppamento per valuta).
- **Sintesi del piano**: Una classe dati ZCL_NOVA_SD_ORDMON_DATA aggrega gli ordini per cliente e valuta con join a I_Customer; una app abap2UI5 ZCL_NOVA_SD_ORDMON_APP sostituisce schermata di selezione e ALV; parallelo e dismissione.
- Passo 1: SELECT aggregata con join a I_Customer al posto delle due SELECT e del ciclo (0.7-1.2 giorni persona)
- Passo 2: App abap2UI5 con intervallo date al posto di schermata di selezione e ALV CL_SALV_TABLE (1.5-2.5 giorni persona)
- Passo 3: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_ORDER_MONITOR (0.5-1 giorni persona)
- **Punti aperti**:
  - I_SalesDocument e VBAK potrebbero avere insiemi di documenti diversi (categorie di documento di vendita): da confrontare sui dati del sistema di test.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Utenti e uso reale dell'intervallo di date non noti.
