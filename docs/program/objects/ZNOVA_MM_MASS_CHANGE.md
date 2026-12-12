# Dossier unità ZNOVA_MM_MASS_CHANGE

- **Unità**: ZNOVA_MM_MASS_CHANGE
- **Oggetti**: PROG ZNOVA_MM_MASS_CHANGE (package ZNOVA_MM, livello di partenza B); PROG ZNOVA_MM_MASS_CHANGE_TOP (package ZNOVA_MM, livello di partenza B)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: B → A (confermato)
- **Strada dopo la revisione**: adeguamento on-stack a livello A (invariata); il livello B resta il ripiego solo se la prova in ADT fallisce
- **Impegno (ipotesi, qualitativo)**: alto · **Rischio**: medio
- **Revisione A-02**: confermato, 12/12/2026, ProductGroup non è in sola lettura nella definizione di I_ProductTP_2 e l'update è esposto: scrittura rilasciata al livello A, nessun campo manca

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 2008 del team anagrafiche materiali: cambia il gruppo merce (MATKL) di un materiale eseguendo la transazione MM02 con batch input in background. È in modalità test per default (spunta p_test) e in test non cambia nulla. Chi lo usa è il team anagrafiche (dal commento del sorgente); frequenza, utenti e criticità non sono noti (nessun chiamante, dati d'uso assenti, proprietario di business non letto). Impatto: è una scrittura su dati anagrafici SAP: un errore si propaga ai documenti e alla reportistica per gruppo merce.

## Codice e where-used

Report ZNOVA_MM_MASS_CHANGE (51 righe lette) con include ZNOVA_MM_MASS_CHANGE_TOP (6 righe: tabelle gt_bdcdata di tipo BDCDATA e gt_messages di tipo BDCMSGCOLL). PARAMETERS P_MATNR, P_MATKL, P_TEST (default 'X'). Se il materiale è vuoto o P_TEST = 'X' scrive «Test mode: no change» ed esce. Altrimenti costruisce il batch input con le form locali BDC_DYNPRO e BDC_FIELD sui dynpro SAPLMGMM 0060 (campo RMMG1-MATNR), SAPLMGMM 0070 (selezione vista MSICHTAUSW-KZSEL(01)) e SAPLMGMM 4004 (campo MARA-MATKL, ok-code =BU), poi `CALL TRANSACTION 'MM02' USING gt_bdcdata MODE 'N' UPDATE 'S' MESSAGES INTO gt_messages` (r.31, rilievo ATC) e scrive tipo, id e numero di ogni messaggio.

Tabelle SAP lette o scritte direttamente: nessuna (la scrittura passa dalla transazione). Chiamate: CALL TRANSACTION MM02. Strutture usate: BDCDATA, BDCMSGCOLL. Interfaccia: PARAMETERS e WRITE (non rilasciate per ABAP Cloud). Chiamanti: nessun chiamante statico; l'include è usato solo dal report (where-used 12/12/2026). Osservazioni sul sorgente: i messaggi sono scritti solo come codici, senza testo; non c'è controllo dell'esito per materiale né della validità del gruppo merce prima del batch input.

Righe lette: 57 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TRAN MM02 (CALL TRANSACTION con batch input) | Cambio del campo MARA-MATKL tramite dynpro SAPLMGMM 0060, 0070 e 4004 (r.31) | Critical Statement (livello B per l'ATC); nessun contratto di rilascio | nessun successore diretto del batch input | ATC Z_CLEAN_CORE, 12/12/2026 | Per analogia funzionale il business object I_PRODUCTTP_2 (released A, dato del ricercatore) gestisce i dati prodotto: non è dichiarato successore del batch input. |
| TABL BDCDATA | Tabella del batch input (include TOP) | NOT_RELEASED (C0, C1) | nessuno | Stato di rilascio sul sistema S4H, 12/12/2026 | Nessun finding ATC; non nel dataset del ricercatore. |
| TABL BDCMSGCOLL | Messaggi restituiti da CALL TRANSACTION (include TOP) | NOT_RELEASED (C0, C1) | nessuno | Stato di rilascio sul sistema S4H, 12/12/2026 | Nessun finding ATC; non nel dataset del ricercatore. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **NOTE** — Nota SAP 3578329 (API classiche, livello B). Estratto: La guida DSAG indica il livello B per le tecnologie classiche (IDoc, ALV Grid, API classiche) con rimando alla nota 3578329; il testo della nota non è stato letto. Perché conta: Sostiene il livello B come ripiego ammesso on-premise per le API classiche usate o candidate in questa unità. (letto il 12/12/2026)
- **GUIDE** — DSAG ABAP Guide, Clean Core, solution approach (marianfoo.github.io/DSAG-ABAP-Guide/clean-core/solution-approach/). Estratto: I report non fanno più parte di ABAP Cloud; successori: app Fiori (RAP) e application job. Il livello B comprende tecnologie classiche come IDoc o ALV Grid. Perché conta: La lista WRITE o la schermata di selezione dell'unità non sono rilasciate per ABAP Cloud: l'obiettivo A richiede una nuova interfaccia o un job. (letto il 12/12/2026)
- **GUIDE** — abap2UI5 (github.com/abap2UI5/abap2UI5). Estratto: Interfacce UI5 scritte solo in ABAP, senza OData né RAP; licenza MIT; progetto community senza supporto SAP; installazione con abapGit; il ramo per S/4HANA 2025 candidato è main; compatibilità esplicita con SAP_BASIS 816 non trovata. Perché conta: Alternativa per la nuova interfaccia di un report piccolo e interno. Sul sistema S4H il frontend Z2UI5 risulta presente ma il ramo non è determinato e abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 abapGit fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis». (letto il 12/12/2026)
- **CR** — Cloudification Repository (dataset on_premise), BAPI_MATERIAL_SAVEDATA e business object I_PRODUCTTP_2.. Stato di rilascio: released A (dato del ricercatore) → I_PRODUCTTP_2. Estratto: BAPI_MATERIAL_SAVEDATA: C notToBeReleased con successore I_PRODUCTTP_2 (released A, LO-MD-MM). Campi e azioni modificabili della BDEF non letti: il tool non espone le BDEF. Perché conta: Dà il candidato per la scrittura rilasciata dell'anagrafica prodotto; non è un successore dichiarato del batch input MM02. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Critical Statements | Call Transaction 'MM02' | 3 | B | no | 31 | `CALL TRANSACTION 'MM02' USING gt_bdcdata MODE 'N' UPDATE 'S'` | Per il livello A: MODIFY ENTITIES OF I_PRODUCTTP_2 con ProductGroup e COMMIT ENTITIES, leggendo failed e reported al posto di BDCMSGCOLL (ProductGroup è modificabile, letto nella revisione); il livello B resta il ripiego se la prova in ADT fallisce. |

Rilievi non Clean Core: stringa senza elemento di testo («Test mode: no change», priorità 3) e avviso sui fusi orari del sistema S4H (cache SLIN). L'include ZNOVA_MM_MASS_CHANGE_TOP non è eseguibile da solo: segue il report padre.

## Ragionamento

I fatti: un solo rilievo Clean Core, il batch input con CALL TRANSACTION 'MM02' (Critical Statements, priorità 3, livello B, nessun quick fix); l'ATC non trova altro. Il livello di partenza è quindi B. Le fonti: il batch input non ha un successore diretto; il business object I_PRODUCTTP_2 è rilasciato A nel dato del ricercatore (sesta tornata) e gestisce i dati prodotto, ma la BDEF non è stata letta e la modificabilità di ProductGroup è ipotesi: la destinazione A resta «da confermare». Per questo il successore è un'analogia funzionale con la BAPI_MATERIAL_SAVEDATA (non usata dal codice), non un successore dichiarato. Il livello raggiungibile è A con riscrittura (EML più nuova interfaccia), impegno alto e rischio medio; se la BDEF non copre ProductGroup l'unità resta B. La scrittura dell'anagrafica dipende dalla decisione comune sulle scritture e la lista WRITE da quella sui report classici. Il batch input è sensibile ai dynpro SAPLMGMM, quindi il ripiego B è fragile negli upgrade (ipotesi).

Stima: l'impegno del piano è 3,5-7 giorni persona con confidenza bassa; non cambia il livello obiettivo né la strada.

**Revisione di A-02 (12/12/2026)**: confermato, livello A. La definizione R_ProductTP (base di I_ProductTP_2, rilasciata C1) non ha ProductGroup fra i campi in sola lettura (solo creazione, modifica, ultima modifica e configurazione variante lo sono) e l'update è esposto; l'entità ha validazioni al salvataggio. Il rischio alto resta dichiarato: è un dato anagrafico.

Rettifica dopo la revisione di A-02: il passo «leggere la definizione di I_ProductTP_2» è fatto e viene tolto; la BDEF è managed with unmanaged save con ETag su LastChangeDateTime: in ADT va verificato se l'EML locale richiede l'ETag; in modo di prova (P_TEST attivo) nessun MODIFY, come oggi; i messaggi vengono da REPORTED al posto di BDCMSGCOLL. Impegno 3-5,5 giorni persona (era 3,5-7).

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| RMMG1-MATNR (P_MATNR) | I_ProductTP_2.Product (chiave, readonly:update) | verificato | definizione di R_PRODUCTTP |
| MARA-MATKL (P_MATKL) | I_ProductTP_2.ProductGroup (modificabile) | verificato | definizione di I_PRODUCTTP_2 r.41; BDEF-R_PRODUCTTP.txt r.70-80 |
| CALL TRANSACTION … MESSAGES INTO | FAILED/REPORTED dell'EML | pratica RAP | — |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A

Riscrivere la modifica del gruppo merce con EML su I_PRODUCTTP_2 in una classe del package ABAP Cloud di destinazione e sostituire WRITE e schermata di selezione con la nuova interfaccia.

Pro: Elimina il batch input e la dipendenza dai dynpro SAPLMGMM; Gestione esplicita di failed e reported al posto dei codici dei messaggi. Contro: ETag di modifica e validazioni al salvataggio da provare in ADT; Impegno alto: scrittura più nuova interfaccia. Impegno alto, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Cosa dice SAP: I_PRODUCTTP_2 è rilasciato (C1) sul sistema e nella definizione di base R_ProductTP ProductGroup non è fra i campi in sola lettura: il livello A è raggiungibile. |
| Impegno | 2 | Stima dell'analisi: riscrittura della scrittura più nuova interfaccia; impegno alto. |
| Rischio | 2 | Stima dell'analisi: scrittura su anagrafica con validazioni al salvataggio e ETag di modifica; rischio medio. |
| Impatto sul business | 3 | Scrittura su dati anagrafici con uso e criticità non noti (ipotesi): un errore si propaga ai documenti. |
| Dipendenze e prerequisiti | 2 | Dipendenze: decisioni comuni sulle scritture, sui report classici e sul package ABAP Cloud, tutte aperte. |
| Sostenibilità negli upgrade | 5 | Cosa dice SAP: business object rilasciato, contratto stabile negli upgrade. |
| Costo | 2 | Ipotesi: costo alto, proporzionale all'impegno. |

### Sullo stack, livello B

Restare a livello B: tenere il batch input MM02 (Critical Statement B), isolato nella classe e con la UI invariata.

Pro: Nessuna modifica: il codice è già a livello B; Nessuna dipendenza dalla BDEF. Contro: Resta la dipendenza dai dynpro SAPLMGMM, fragile agli upgrade (ipotesi); Livello finale B. Impegno basso, rischio medio.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Cosa dice SAP: il livello B è ammesso on-premise per le tecnologie classiche (guida DSAG, nota 3578329 citata, testo non letto). |
| Impegno | 5 | Nessuna modifica del codice, già a livello B secondo l'ATC. |
| Rischio | 2 | Ipotesi: il batch input dipende dai dynpro SAPLMGMM 0060, 0070 e 4004, che possono cambiare con gli upgrade. |
| Impatto sul business | 4 | Ipotesi: comportamento invariato per il team anagrafiche. |
| Dipendenze e prerequisiti | 4 | Ipotesi: nessun prerequisito nuovo. |
| Sostenibilità negli upgrade | 1 | Ipotesi: CALL TRANSACTION è un Critical Statement e la UI classica non è ABAP Cloud; sostenibilità bassa. |
| Costo | 4 | Ipotesi: nessun costo di sviluppo, restano i costi di manutenzione. |

### Side-by-side su SAP BTP (non è la strada proposta)

ZNOVA_MM_MASS_CHANGE scrive MARA-MATKL tramite MM02, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 4 | Ipotesi: il livello A sarebbe misurato su BTP, ma nessun servizio rilasciato né destinazione è stato letto. |
| Impegno | 1 | Ipotesi: nuovo progetto su SAP BTP con replica o API dei dati locali. |
| Rischio | 2 | Ipotesi: consistenza e latenza dei dati locali S/4. |
| Impatto sul business | 2 | Ipotesi: cambia il canale di accesso per gli utenti. |
| Dipendenze e prerequisiti | 1 | Ipotesi: richiede subaccount BTP, destinazione e servizi rilasciati inesistenti in questa simulazione. |
| Sostenibilità negli upgrade | 4 | Ipotesi: disaccoppiato dagli upgrade S/4 se usa API rilasciate. |
| Costo | 1 | Ipotesi: licenze e operatività BTP in più. |

### Ritiro

Senza punteggio. Nessun segnale di non uso per ZNOVA_MM_MASS_CHANGE: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MASS_CHANGE con parità approvata; nessuna app per la modifica in massa del gruppo merce è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MASS_CHANGE con parità approvata; nessuna app per la modifica in massa del gruppo merce è stata trovata o confermata; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_MASS_CHANGE è logica di scrittura sull'anagrafica MARA tramite MM02, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_MASS_CHANGE scrive MARA-MATKL tramite MM02, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_MASS_CHANGE non ha una parte da tenere on-stack e una da portare su BTP: una sola scrittura sul dato locale MARA-MATKL.
- **Wrapper**: Un wrapper non è la prima scelta per ZNOVA_MM_MASS_CHANGE: non esiste un successore diretto del batch input MM02 e l'analogia con I_PRODUCTTP_2 è la strada verso A; il wrapper di livello B resta il ripiego.
- **Livello B**: Livello B per ZNOVA_MM_MASS_CHANGE: è il livello di oggi (Critical Statement CALL TRANSACTION MM02) e il ripiego ammesso on-premise; non primario perché A è raggiungibile con EML su I_PRODUCTTP_2 (ProductGroup modificabile, letto nella revisione).
- **Interfaccia per il livello A**: Per l'interfaccia di ZNOVA_MM_MASS_CHANGE (il batch input su MM02): abap2UI5: il frontend Z2UI5 è presente sul sistema S4H ma il ramo (main o cloud) e la compatibilità con SAP_BASIS 816 non sono verificati; abapGit non è disponibile (servizio ICF non attivo; da SAP_BASIS 816 fallisce sui package, issue abapGit 7479): per ogni installazione o aggiornamento lo stato è «dopo l'installazione da parte di Basis»; progetto community MIT senza supporto SAP. Per un'app di business a uso diffuso la strada è RAP con Fiori elements. Il livello lo misura l'ATC sul codice dell'app: il framework non lo alza da solo.
- **Ritiro**: Nessun segnale di non uso per ZNOVA_MM_MASS_CHANGE: l'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job), i chiamanti dinamici non sono visibili e i dati d'uso (SCMON/SUSG) non sono attivi; nessun punteggio al ritiro.

## Decisione comune

- **D-WRITE-API** — Strategia per le scritture dirette sui dati SAP (stato OPEN, decide: Architetto A-02 con i responsabili funzionali FI, SD e MM). Le unità che scrivono dati SAP entrano in wave dopo questa decisione.
- **D-CLASSIC-REPORT-UI** — Strada dei report classici (WRITE, ALV, dynpro, upload) (stato OPEN, decide: Architetto A-02, Basis (installazione) e proprietari dei report). Le unità elencate entrano in wave dopo questa decisione.
- **D-ABAP-CLOUD-TARGET** — Package ABAP Cloud di destinazione e language version (stato OPEN, decide: Basis, architetto A-02 e Lead). Le unità elencate entrano in wave dopo questa decisione.

Non è un caso singolo: l'unità aspetta soltanto le decisioni comuni elencate e va in wave dopo di esse.

Collegamento alle decisioni comuni: questa unità attende «Dove si riscrive il codice che arriva al livello A», «Come si sostituiscono le scritture dirette sui dati SAP», «Quale interfaccia per i report classici (liste, ALV, schermate, caricamento file)»; va in una wave dopo di esse.

## Dubbi

- ETag di modifica e validazioni al salvataggio dell'EML locale su I_ProductTP_2: da provare in ADT con un materiale di prova.
- Uso reale e utenti: dati d'uso assenti.
- Ramo e compatibilità di abap2UI5 con SAP_BASIS 816: non verificati.

Cosa servirebbe per verificare:

- ETag e validazioni al salvataggio dell'EML locale: Prova in ADT con un materiale di prova
- Utenti e criticità del report: SCMON/SUSG con Basis e intervista al team anagrafiche

## Stima dell'impegno

- **Intervallo**: 3-5,5 giorni persona (somma dei passi del piano).
- **Confidenza**: bassa.
- **Da cosa dipende**: scrittura con EML al posto del batch input di undici istruzioni e un'app di interfaccia nuova; la definizione del business object è letta, restano la prova dell'ETag e il ripiego a livello B solo se fallisce.
- **Livello obiettivo**: A, scelta primaria (da confermare dove scritto nei punti aperti).

**Sintesi del piano** (scheda .json, campo implementation): Scrittura del gruppo merce con EML su I_ProductTP_2 in una classe e app abap2UI5 al posto del batch input e dei WRITE.

1. Classe di scrittura: MODIFY ENTITIES su I_ProductTP_2 per il gruppo merce al posto del batch input MM02: 1,5-3 giorni persona. il batch input di undici istruzioni diventa una MODIFY ENTITIES con failed e reported, COMMIT ENTITIES e modo di prova; la definizione del business object è letta, resta la prova dell'ETag e il test double di una scrittura EML è costoso
2. App abap2UI5 ZCL_NOVA_MM_MASS_CHANGE_APP al posto di PARAMETERS e WRITE: 1,5-2,5 giorni persona. una classe applicativa di circa quaranta righe con tre campi e una lista di messaggi, framework con ramo non determinato

**Punti aperti**:
- ETag di modifica e validazioni al salvataggio dell'EML locale su I_ProductTP_2: da provare in ADT
- Compatibilità di abap2UI5 con SAP_BASIS 816: non verificata; Metodi e nomi del framework come nel ramo main di abap2UI5: da confrontare con la versione installata sul sistema (ramo non determinato).
- Nome del tipo REPORTED nel codice proposto: ipotesi
