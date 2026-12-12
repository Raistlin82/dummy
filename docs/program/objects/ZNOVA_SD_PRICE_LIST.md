# ZNOVA_SD_PRICE_LIST — Listino prezzi per gli agenti (file a formato fisso)

- **Unità**: ZNOVA_SD_PRICE_LIST
- **Oggetti**: PROG ZNOVA_SD_PRICE_LIST; TABL ZNOVA_PRCACHE
- **Package**: ZNOVA_SD, ZNOVA (ZNOVA_SD_PRICE_LIST → ZNOVA_SD; ZNOVA_PRCACHE → ZNOVA)
- **Livello oggi → raggiungibile (dopo la revisione di A-02)**: C → A (confermato dalla revisione)
- **Strada (dopo la revisione di A-02)**: adeguamento sullo stack a livello A (revisione A-02: confermata)
- **Impegno / rischio** (ipotesi qualitative dell'estimate): medio / medio
- **Revisione A-02**: confermato, 12/12/2026. MARA si legge con I_Product (Product, CreationDate, mappa verificata); ZNOVA_PRCACHE è una tabella cliente già a livello A, quindi il livello A non dipende dalla lunghezza del materiale. Il dominio MATNR sul sistema è CHAR 40: il campo MATNR18 della cache tronca i numeri oltre 18 caratteri.
- **Rettifica dopo la revisione di A-02**: il materiale a 40 caratteri non è più una sola ipotesi: il dominio MATNR del sistema è CHAR 40 (MATNR18 della cache lo tronca) e la scheda lo riporta come fatto con la sua conseguenza sul database.
- **Fonti di questo dossier**: docs/program/estimate/ZNOVA_SD.md (sezione dell'unità), docs/program/objects-registry.json, decisions.json, assumptions.json, docs/program/research/ (atc-ZNOVA_SD.json, whereused.md, stato di rilascio letto sul sistema, mappe campi verificate sui DDLS, sap-tables-used.md, researcher-CR_DISCOVER.md, discover-notes.md, clones.md), sorgenti in .nova-work/abap/ letti il 12/12/2026.

## Analisi funzionale

- **Processo di business**: Vendite (SD-MD, listino): produce il listino per gli agenti in un formato a record fissi di 37 caratteri (materiale 18 + organizzazione commerciale 4 + prezzo 15) dalla tabella Z di cache ZNOVA_PRCACHE più, in coda, i materiali creati oggi (MARA-ERSDA) con prezzo 0. Intestazione: «price list for the agents (fixed-format file)», 2006-12-01, cache 2012-02-14.
- **Chi la usa**: Il listino è destinato agli agenti di vendita (dal commento); chi lo lancia e chi lo importa non è letto.
- **Quando**: Periodicamente, a mano o da job (frequenza non letta); parametri p_vkorg (default 1000) e p_max (default 500).
- **Impatti**: Se il formato cambia (lunghezza del materiale, posizioni), il file degli agenti non è più leggibile da chi lo importa. Il codice materiale in S/4HANA 2025 può avere 40 caratteri: un codice più lungo di 18 non entra nel record (vedi Dubbi). Chi popola la cache ZNOVA_PRCACHE non è noto.

## Codice e where-used

**Struttura**: PROG ZNOVA_SD_PRICE_LIST, 48 righe, nessun include né FORM. PARAMETERS p_vkorg, p_max; variabili gv_record C(37), gv_matnr C(18), gv_price C(15), gt_file (tabella di stringhe).

**Tabelle**: (1) SELECT matnr18, vkorg, kbetr FROM znova_prcache WHERE vkorg = @p_vkorg INTO TABLE @DATA(lt_cache) UP TO @p_max ROWS (r.21-25; tabella Z, nessun finding ATC); (2) SELECT matnr FROM mara WHERE ersda = @sy-datum INTO TABLE @DATA(lt_new) (r.37-39). Solo lettura.

**Logica**: per ogni riga della cache costruisce il record con offset fissi gv_record+0(18) = matnr18, +18(4) = vkorg, +22(15) = prezzo formattato con WRITE kbetr TO gv_price (r.27-34); per i materiali nuovi WRITE matnr TO gv_matnr e CONCATENATE gv_matnr p_vkorg '0' INTO gv_record RESPECTING BLANKS (r.41-45); infine WRITE di ogni riga (r.47-49): il «file» è la lista in uscita.

**TABL ZNOVA_PRCACHE** (package ZNOVA, letta in .nova-work/abap/ZNOVA/): chiave mandt, matnr18 (elemento dati ZNOVA_MATNR18, CHAR 18), vkorg; campi kschl (kscha), kbetr (DEC 11,2), konwa (valuta); classe di consegna A, manutenzione dati RESTRICTED, non estendibile. ATC: nessun finding (livello A). Where-used statico: l'unico utente è PROG ZNOVA_SD_PRICE_LIST; **nessun chiamante statico trovato che la popoli**.

**Versioni e cloni**: versioni (SAPRead VERSIONS, 12/12/2026): una sola revisione, autore KEY2_ADMIN, 2026-11-20, «NOVA - Setup package»; non è un segnale di non uso e non distingue l'oggetto da quelli attivi. Non è tra i report confrontati con originali SAP in clones.md; nessun oggetto del perimetro risulta clonato.

**Chiamanti**: where-used statico (SAPNavigate references, 12/12/2026): nessun riferimento esterno, nessun chiamante fuori dai package ZNOVA* (ZNOVA_PRCACHE è usata solo da questo report) · ZCL_NOVA_USAGE_DRIVER (package ZNOVA_TOOLS, metodo plan(), r.97, passo SD di tipo PROG, parametri P_VKORG: chiamata dinamica, generatore di uso di test, non un segnale d'uso di business)

**Righe lette**: PROG ZNOVA_SD_PRICE_LIST 48 righe e TABL ZNOVA_PRCACHE (definizione), letti per intero dalla copia locale

## Cosa dice SAP

Fonti come le dà docs/program/research/researcher-CR_DISCOVER.md e release-states.md (lettura 12/12/2026). I dati del dataset SAP/abap-atc-cr-cv-s4hc sono un proxy (release non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata); l'API_STATE è letto sul sistema S4H.

- **CR** — Cloudification Repository / API_STATE, TABL MARA (S4H, 12/12/2026) · release: S4CORE 109 · stato: NOT_RELEASED (C0, C3); C1 NOT_TO_BE_RELEASED · successore: I_PRODUCT (e I_PRODUCTPROCUREMENT, I_PRODUCTQM, I_PRODUCTSALES, I_PRODUCTSTORAGE_2)
  - Dice: MARA non è rilasciata; il successore indicato è I_PRODUCT (dataset: livello C, notToBeReleased).
  - Perché conta: Il C della lettura di MARA in ZNOVA_SD_PRICE_LIST viene da qui; quick fix ATC segnalato.
- **API_HUB** — DDLS I_PRODUCT (sorgente letto sul sistema S4H, 12/12/2026) · release: S4CORE 109 · stato: C0 RELEASED; C1 RELEASED; C2 NOT_RELEASED
  - Dice: Elementi trovati nel sorgente: Product (MATNR), ProductType, ProductGroup, ProductOldID, CreationDate (ERSDA), IsMarkedForDeletion.
  - Perché conta: Copre MATNR ed ERSDA letti dal report (mappa verificata).
- **SIMPLIFICATION_ITEM** — Field length extension MATNR (SAP Help 2025.002 https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html; Simplification List 2025, snippet) · release: 2025.002
  - Dice: The field length of the MATNR field on the database has been extended from 18 to 40 characters (snippet della Simplification List 2025).
  - Perché conta: Il record a formato fisso e la cache ZNOVA_PRCACHE usano un materiale di 18 caratteri: rischio funzionale con chi legge il file (non verificato). ID del Simplification Item non verificato: PDF SIMPL_OP2025 non leggibile.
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

Variante Z_CLEAN_CORE, esecuzione del 12/12/2026 (output: docs/program/research/atc-ZNOVA_SD.json (report) e atc-ZNOVA.json). Livello dalla regola prio 1 = D, prio 2 = C, prio 3 = B, nessun finding Clean Core = A.

| Oggetto | Riga | Check | Messaggio | Prio | Quick fix | Soluzione progettata |
|---|---|---|---|---|---|---|
| PROG ZNOVA_SD_PRICE_LIST | 37 | Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | sì, segnalato dall'ATC (non applicato) | Sostituire SELECT matnr FROM mara WHERE ersda = sy-datum con SELECT Product FROM I_Product WHERE CreationDate = sy-datum; il record del file va adattato alla lunghezza del materiale (MATNR di quaranta caratteri) d'accordo con chi importa il file. |

**Altri rilievi dello stesso ATC (non Clean Core, non contati nel livello)**:
- prio 1 «Analysis of WHERE Condition for SELECT» (r.37, quick fix no): S/4HANA - Large table MARA: nessun campo di un indice HDB nella WHERE (ersda): rilievo di prestazione.
- prio 3 «SELECT .. UP TO .. ROWS without ORDER BY found» (r.21, quick fix sì): il limite p_max sulla cache prende un sottoinsieme arbitrario.
- prio 3 «WRITE in LOOP for result of statement … without ORDER BY» (r.48, quick fix sì) e SLIN fusi orari (r.1, nota 481835). TABL ZNOVA_PRCACHE: nessun rilievo.

## Mappa campo per campo (letta sul sistema, revisione A-02)

Mappa dalla tabella al successore, riletta dall'architetto A-02 sulla scheda e sul sorgente della vista.

| Campo di origine | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MARA-MATNR | I_Product.Product | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| MARA-ERSDA | I_Product.CreationDate | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| ZNOVA_PRCACHE-MATNR18 | ZNOVA_PRCACHE-MATNR18 (nessuna sostituzione) | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| ZNOVA_PRCACHE-VKORG | ZNOVA_PRCACHE-VKORG (nessuna sostituzione) | verificato | sorgente della vista (scheda), letta il 12/12/2026 |
| ZNOVA_PRCACHE-KBETR | ZNOVA_PRCACHE-KBETR (nessuna sostituzione) | verificato | sorgente della vista (scheda), letta il 12/12/2026 |

## Ragionamento

**Fatti.** Un report di sola lettura che costruisce un listino a record fissi dalla cache Z ZNOVA_PRCACHE (già livello A) e da MARA: un solo finding Clean Core (r.37, prio 2, successore disponibile, quick fix): livello C. La tabella ZNOVA_PRCACHE, di package ZNOVA, è membro dell'unità perché ha come unico utente statico questo report.

**Fonti.** MARA → I_Product (C0 e C1 RELEASED), MATNR → Product e ERSDA → CreationDate verificati. La Simplification sul campo MATNR (da 18 di quaranta caratteri, Help 2025.002) tocca il formato del file e la chiave della cache: rischio funzionale, non una questione di vista.

**Livello e strada.** A raggiungibile on-stack (to_confirm): la lettura ha il successore; l'uscita come lista WRITE richiede una uscita nuova (D-CLASSIC-REPORT-UI) e i destinatari del file e il formato con codici materiale lunghi sono da verificare. Non è un caso di ritiro: nessuna prova di non uso, e la cache dichiara un uso.

**Giudizio di A-02 (12/12/2026).** confermato il livello A sullo stack; la mappa di MARA su I_Product è verificata e ZNOVA_PRCACHE è già a livello A. Fatto nuovo letto sul sistema: il dominio MATNR è CHAR 40 con exit di conversione MATN1; ZNOVA_PRCACHE-MATNR18 (18 caratteri) tronca i numeri più lunghi e il record a formato fisso va concordato con i destinatari (D-MATNR-40). Allargare la chiave di ZNOVA_PRCACHE ha un impatto sul database (conversione della tabella), da tenere fuori dalla scelta del livello. Impegno per passo 0,5-1 / 1-2 / 1-2,5 / 0,5-1 giorni persona (totale 3-6,5 invariato).

## Opzioni

Punteggi da 1 a 5 (5 = meglio; per impegno, rischio e costo 5 = il più basso), nessun peso applicato in questo dossier; il totale su 100 indicato è il calcolo del metodo (pesi fissi del metodo di classifica). Ogni punteggio ha la sua fonte o fatto; «ipotesi» dove non c'è. Il totale non decide la strada: il livello obiettivo è A dove raggiungibile (regola del passo) e il livello B è il ripiego ammesso on-premise; la decisione spetta ad A-02 e alla persona che approva.

### Sullo stack, livello A: lettura da I_Product e nuova uscita del listino (livello A)

La lettura dei materiali nuovi passa a I_PRODUCT; la cache resta com'è; la lista WRITE si sostituisce con una uscita nuova (abap2UI5 o job con file in cartella applicativa) con un formato rivisto per il materiale di quaranta caratteri.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | I_Product è rilasciata (C0 e C1) e contiene Product e CreationDate (verificati); ZNOVA_PRCACHE è già al livello A: ZNOVA_SD_PRICE_LIST non avrebbe finding Clean Core, da misurare con l'ATC sul codice nuovo. |
| Impegno | 3 | Impegno medio (estimate): una SELECT da cambiare, uscita nuova al posto di WRITE e revisione del formato a record fissi con il materiale di quaranta caratteri, da concordare con chi importa il file. |
| Rischio | 3 | Rischio medio (estimate): il formato del file degli agenti e la lunghezza del materiale non sono verificati con chi lo importa; il file sbagliato non si nota finché l'agente non lo carica. |
| Impatto sul business | 3 | Ipotesi: gli agenti continuano a ricevere il listino, ma un cambio di formato o di consegna richiede un accordo con loro; i destinatari non sono noti. |
| Dipendenze e prerequisiti | 2 | Dipende dalla decisione comune sul package ABAP Cloud di destinazione e sulla language version (aperta) e dalla decisione comune sulla interfaccia dei report classici (aperta); in più dipende dall'accordo con i destinatari del file sul formato con il materiale di quaranta caratteri e dalla scelta del canale di consegna. |
| Sostenibilità negli upgrade | 5 | Le viste I_PRODUCT sono rilasciate (stato C1 RELEASED letto sul sistema, 12/12/2026): contratto stabile negli upgrade, a differenza delle tabelle non rilasciate che il codice legge oggi. |
| Costo | 3 | Ipotesi: il costo segue l'impegno medio stimato; nessun dato di costo è stato letto. |

Totale indicativo del metodo: 72/100.

### Sullo stack, livello B: viste rilasciate e interfaccia classica (livello B)

Si sostituiscono solo le letture di MARA con le viste rilasciate e si tiene la UI classica di ZNOVA_SD_PRICE_LIST (ripiego ammesso on-premise). Il livello B richiede solo di sostituire la SELECT su MARA con I_PRODUCT.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Livello B ammesso on-premise (guida DSAG, nota 3578329 con testo non letto); la UI classica non è ABAP Cloud (DSAG). Il livello va misurato con l'ATC sul codice nuovo: Z_CLEAN_CORE non ha segnalato WRITE/ALV/dynpro in ZNOVA_SD_PRICE_LIST (ipotesi che resti B). |
| Impegno | 4 | Ipotesi: cambiano solo le istruzioni SELECT di ZNOVA_SD_PRICE_LIST (quick fix ATC dove segnalato), la UI resta. |
| Rischio | 3 | Ipotesi: il rischio sul formato del file degli agenti resta anche al livello B, perché dipende dalla lunghezza del materiale (MARA e cache) e non dall'interfaccia. |
| Impatto sul business | 4 | Ipotesi: nessun cambio di interfaccia per chi lancia il report, ma il formato del file con il materiale lungo va comunque concordato con i destinatari. |
| Dipendenze e prerequisiti | 4 | Non richiede una nuova UI né una scelta sull'interfaccia; resta comunque il package di destinazione se si vuole misurare il livello con la language version cloud. |
| Sostenibilità negli upgrade | 3 | La UI classica resta fuori da ABAP Cloud (DSAG): un passaggio futuro ad A richiede ancora il rifacimento della UI di ZNOVA_SD_PRICE_LIST. |
| Costo | 4 | Ipotesi: segue l'impegno ridotto; nessun dato di costo letto. |

Totale indicativo del metodo: 70/100.

### Side-by-side su SAP BTP (livello A)

Estensione separata su SAP BTP (ambiente ABAP o CAP) che rilegge i dati di ZNOVA_SD_PRICE_LIST da S/4 tramite API rilasciate.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 5 | Ipotesi: un'app su BTP ABAP Environment sarebbe ABAP Cloud; non c'è un requisito che la imponga per ZNOVA_SD_PRICE_LIST. |
| Impegno | 1 | Ipotesi: servono progetto su BTP, destinazione verso S/4 ed esposizione dei dati con servizi rilasciati; ZNOVA_SD_PRICE_LIST legge la cache Z e MARA locali di S/4 per produrre un file per gli agenti; un'estensione su BTP dovrebbe comunque rileggere i prezzi da S/4. |
| Rischio | 2 | Ipotesi: un salto di piattaforma per ZNOVA_SD_PRICE_LIST aggiunge consistenza fra sistemi e autorizzazioni da replicare. |
| Impatto sul business | 2 | Ipotesi: ZNOVA_SD_PRICE_LIST oggi gira dentro S/4 e un'app esterna cambia accesso e utenza per chi la usa; nessun requisito di utenti non SAP letto. |
| Dipendenze e prerequisiti | 1 | Fatto: in questa simulazione non esistono sottoscrizione BTP, destinazione né servizi rilasciati di esposizione dei dati di ZNOVA_SD_PRICE_LIST. |
| Sostenibilità negli upgrade | 4 | Ipotesi: i servizi rilasciati sono stabili, ma l'integrazione aggiunge un punto da mantenere ad ogni upgrade. |
| Costo | 1 | Ipotesi: piattaforma, connettività e sviluppo separati; nessun dato di costo letto. |

Totale indicativo del metodo: 52/100.

### Ritiro (candidato alla verifica nel programma di decommissioning, senza punteggio)

Nessun segnale di non uso letto per ZNOVA_SD_PRICE_LIST: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.97): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

### Back to standard (non punteggiato)

Per ZNOVA_SD_PRICE_LIST il ricercatore non ha confermato alcuna funzione standard che produca un listino agenti a record fissi con parità verificata: il ritorno allo standard non si scrive, «non verificato». I destinatari del file non sono noti.

## Alternative scartate

- **Ritorno allo standard**: Per ZNOVA_SD_PRICE_LIST il ricercatore non ha confermato alcuna funzione standard che produca un listino agenti a record fissi con parità verificata: il ritorno allo standard non si scrive, «non verificato». I destinatari del file non sono noti.
- **Key User on-stack**: Non applicabile a ZNOVA_SD_PRICE_LIST: non è un'estensione di campo, UI o form di un'app standard ma logica di lettura e produzione di un file; nessun punto di estensione Key User letto per MARA.
- **Side-by-side su SAP BTP**: ZNOVA_SD_PRICE_LIST: ZNOVA_SD_PRICE_LIST legge la cache Z e MARA locali di S/4 per produrre un file per gli agenti; un'estensione su BTP dovrebbe comunque rileggere i prezzi da S/4. Un'estensione su SAP BTP (ambiente ABAP o CAP su Cloud Foundry o Kyma) richiederebbe servizi rilasciati e una destinazione verso S/4 che in questa simulazione non esistono, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: Per ZNOVA_SD_PRICE_LIST non c'è una divisione di responsabilità fra una parte transazionale on-stack e una parte su SAP BTP: la lettura di ZNOVA_PRCACHE e dei materiali nuovi e la produzione del file per gli agenti non si dividono in una parte on-stack e una su SAP BTP.
- **Wrapper**: Non serve per ZNOVA_SD_PRICE_LIST: MARA ha il successore rilasciato I_PRODUCT e ZNOVA_PRCACHE è una tabella del cliente già al livello A, quindi non c'è API classica da isolare.
- **Livello B come destinazione**: Ripiego ammesso on-premise (A preferito, B permesso: guida DSAG, nota 3578329 con testo non letto) per ZNOVA_SD_PRICE_LIST; non è la prima scelta perché i successori rilasciati I_PRODUCT permettono il livello A.
- **Ritiro**: Nessun segnale di non uso letto per ZNOVA_SD_PRICE_LIST: SCMON/SUSG non attivi (la nota sull'uso del 3/12/2026 non cita fonte né strumento), una sola versione di setup (KEY2_ADMIN, 2026-11-20), e l'assenza di chiamanti statici è normale per un report lanciato a mano o da job. Il driver di test ZCL_NOVA_USAGE_DRIVER lo richiama dinamicamente (plan(), r.97): il where-used statico non vede quel richiamo. Candidato alla verifica del programma di decommissioning, senza punteggio.

## Decisione comune

**D-CLASSIC-REPORT-UI** (uscita di arrivo di WRITE e schermata di selezione) e **D-ABAP-CLOUD-TARGET**. L'unità (report più tabella ZNOVA_PRCACHE, del package ZNOVA) aspetta queste scelte comuni e l'accordo con i destinatari del file: entra nelle wave dopo di esse, non è un caso singolo.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)», «Lunghezza del numero materiale e della chiave documento»; va in una wave dopo di esse.

## Dubbi

- Destinatari del file agenti e formato con codici materiale di quaranta caratteri: non verificati.
- Chi popola ZNOVA_PRCACHE: nessun chiamante statico trovato.
- Il record è lungo 37 caratteri e il materiale 18: con un MATNR di 40 caratteri WRITE TO nel campo C(18) non lo contiene intero (comportamento esatto da provare).
- Il limite p_max con UP TO ROWS senza ORDER BY sulla cache (r.25) può escludere righe: l'effetto dipende dai volumi, non letti.
- Stato di abap2UI5: «installato, ramo e compatibilità con SAP_BASIS 816 non verificati».
- ID del Simplification Item 2025 sulla lunghezza di MATNR non verificato (PDF SIMPL_OP2025 non leggibile).
- Dati d'uso: SCMON/SUSG non attivi, nessun utente né frequenza letti; servono gli snapshot di Basis.
- Release del dataset di rilascio (proxy private_cloud/on_premise) non dichiarata: corrispondenza con S4CORE 109 / SAP_BASIS 816 non verificata; l'API_STATE letto sul sistema è la fonte primaria.
- Testi delle note 3627152 e 3578329 non letti (me.sap.com non accessibile); stato della 3627152 sul sistema non letto.
- La coincidenza dei finding fra Z_CLEAN_CORE e la variante ABAP_CLEAN_CORE_DEVELOPMENT di le informazioni di sistema non è verificata.
- Allargamento della chiave di ZNOVA_PRCACHE (da 18 a 40 caratteri): impatto sul database (conversione della tabella); da decidere con D-MATNR-40, non letto altro che il dominio MATNR.

## Stima dell'impegno

- **Intervallo**: 3-6.5 giorni persona (somma dei passi del piano, scelta primaria: livello A).
- **Confidenza**: media.
- **Da cosa dipende**: Report di 48 righe con una lettura della cache ZNOVA_PRCACHE e una di MARA, record a formato fisso di 37 caratteri e uscita WRITE; la logica è piccola ma il formato del file con materiale di 40 caratteri va concordato con i destinatari e la consegna del file senza WRITE è da progettare.
- **Sintesi del piano**: Si concorda con i destinatari formato e canale del file; una classe ZCL_NOVA_SD_PRCLST_FILE costruisce i record leggendo ZNOVA_PRCACHE e I_Product; una app abap2UI5 ZCL_NOVA_SD_PRCLST_APP mostra e scarica il listino; parallelo con confronto del file e dismissione.
- Passo 1: Accordo con i destinatari su formato del record, materiale a quaranta caratteri e canale di consegna (0.5-1 giorni persona)
- Passo 2: Classe che costruisce i record da ZNOVA_PRCACHE e I_Product al posto di MARA e dei WRITE TO (1-2 giorni persona)
- Passo 3: App abap2UI5 che mostra il listino e lo consegna agli agenti al posto della lista WRITE (1-2.5 giorni persona)
- Passo 4: Esecuzione in parallelo, confronto dei risultati e dismissione del vecchio report ZNOVA_SD_PRICE_LIST (0.5-1 giorni persona)
- **Punti aperti**:
  - Destinatari del file degli agenti e formato di importazione non noti.
  - Chi popola la cache ZNOVA_PRCACHE non è noto (nessun chiamante statico).
  - Meccanismo di download o di consegna del file senza WRITE da progettare.
  - Utilizzabilità di ZNOVA_PRCACHE e di ZNOVA_MATNR18 da un package ABAP Cloud (contratto di rilascio dei due oggetti non letto).
  - Uscita di conversione del materiale che WRITE TO applicava: ALPHA = OUT è un'ipotesi, da confrontare con il file.
  - I tipi della mappa sono quelli DDIC delle tabelle di origine (conoscenza, non letti dal sistema); i nomi degli elementi delle viste sono letti nei sorgenti DDLS.
  - La costruzione della view con z2ui5_cl_xml_view e le chiamate client->_bind, _bind_edit, _event e view_display sono scritte dalla conoscenza della libreria abap2UI5: la firma esatta dipende dal ramo installato (non determinato) e va verificata sul sistema prima di implementare.
  - Allargamento della chiave di ZNOVA_PRCACHE da 18 a 40 caratteri: impatto sul database (conversione della tabella), da decidere con D-MATNR-40.
