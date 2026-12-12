# Dossier unità ZNOVA_MM_MVT_TEXT_FIX

- **Unità**: ZNOVA_MM_MVT_TEXT_FIX
- **Oggetti**: PROG ZNOVA_MM_MVT_TEXT_FIX (package ZNOVA_MM, livello di partenza D)
- **Package**: ZNOVA_MM
- **Livello oggi → raggiungibile dopo la revisione**: D → ritiro (nessun livello raggiungibile): candidato al decommissioning
- **Strada dopo la revisione**: ritiro: candidato al decommissioning, nessun punteggio (provvisorio, dipende dalla verifica d'uso)
- **Impegno (ipotesi, qualitativo)**: basso · **Rischio**: basso
- **Revisione A-02**: candidato al ritiro, 12/12/2026, candidato al decommissioning: correttivo una tantum del 2011 dichiarato dal sorgente; nessun punteggio

_Fatti letti il 12/12/2026 sul sistema S4H (S/4HANA 2025 on-premise, SAP_BASIS 816, S4CORE 109) con Nova ARC-1 in sola lettura; fonti SAP dal ricercatore del passo. Ciò che non è nelle fonti è in «Dubbi»._

## Analisi funzionale

Report del 09/02/2011, dichiarato nel commento «one-off correction after the inventory 2010»: per un documento materiale (numero e anno) conta le righe e, con il flag p_upd, scrive lo stesso testo (SGTXT) su tutte le righe con un UPDATE diretto su MSEG e COMMIT WORK. Chi l'ha usato è il team che ha corretto i testi dopo l'inventario 2010; se è ancora lanciato non è noto (nessun chiamante, dati d'uso assenti, proprietario di business non letto). Impatto: una scrittura diretta su una tabella dei documenti materiale contabilizzati salta i controlli di SAP; il rischio sta nell'eventuale uso ripetuto.

## Codice e where-used

Report ZNOVA_MM_MVT_TEXT_FIX (27 righe lette). PARAMETERS P_MBLNR, P_MJAHR (obbligatori), P_SGTXT, P_UPD (default vuoto). `SELECT COUNT(*) FROM mseg WHERE mblnr = @p_mblnr AND mjahr = @p_mjahr` (r.16, rilievo ATC C) e scrittura del numero di righe; se P_UPD è attivo: `UPDATE mseg SET sgtxt = @p_sgtxt WHERE mblnr = @p_mblnr AND mjahr = @p_mjahr` (r.22, rilievo ATC D «Updating DDIC database tables … is not allowed»), WRITE di sy-dbcnt e COMMIT WORK. Controllo di sintassi: nessun errore, due warning («MSEG has a replacement object»).

Tabelle lette: MSEG (COUNT); scritte: MSEG (SGTXT). Chiamate SAP: nessuna. Chiamanti: nessun chiamante statico (where-used 12/12/2026), che qui non è un segnale. Versioni: una sola revisione (KEY2_ADMIN, 20/11/2026, «NOVA - Setup package»), che non distingue gli oggetti obsoleti dagli altri.

Righe lette: 27 (copia locale dei sorgenti, ognuna una sola revisione KEY2_ADMIN del 20/11/2026, che non è un segnale di non uso).

Oggetti SAP usati e stato di rilascio sul sistema (12/12/2026):

| Oggetto | Come lo usa | Stato di rilascio | Successore | Fonte | Nota |
|---|---|---|---|---|---|
| TABL MSEG | SELECT COUNT(*) per documento (r.16) e UPDATE di SGTXT (r.22) | NOT_TO_BE_RELEASED (C1); UPDATE non ammesso | I_MATERIALDOCUMENTITEM_2 (sola lettura); nessun successore di scrittura per SGTXT letto | Stato di rilascio sul sistema S4H, 12/12/2026; ricerca SAP del 12/12/2026 (quarta tornata) | I_MATERIALDOCUMENTTP (released A, MM-IM-GF) e API_MATERIAL_DOCUMENT_SRV (SAP Help 2025.002) offrono creazione e storno; modifica del testo riga non trovata. |

## Cosa dice SAP

Release dell'analisi: S/4HANA 2025 on-premise (SAP_BASIS 816, S4CORE 109). I dati del Cloudification Repository vengono dal dataset SAP/abap-atc-cr-cv-s4hc (release non dichiarata: la corrispondenza con S4CORE 109 non è verificata); lo stato letto sul sistema (API_STATE) ha la precedenza e nessuna fonte è in conflitto per questa unità. Non sono stati letti testi di note (me.sap.com non accessibile).

- **NOTE** — Nota SAP 3627152 (aggiornamenti dei controlli ATC Clean Core). Estratto: Il controllo «Usage of APIs» usa la classificazione degli oggetti SAP: nessun finding = livello A, info = API classica (B), warning = C, error = D. Fonte: blog SAP del 26/08/2025 sulla governance Clean Core con ATC; il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui i rilievi ATC di questa unità sono stati tradotti in livello di partenza; lo stato della nota sul sistema non è stato letto. (letto il 12/12/2026)
- **CR** — Cloudification Repository e stato di rilascio sul sistema S4H, TABL MKPF e TABL MSEG.. Stato di rilascio: NOT_TO_BE_RELEASED → I_MATERIALDOCUMENTHEADER_2, I_MATERIALDOCUMENTITEM_2. Estratto: MKPF: C1=NOT_TO_BE_RELEASED con successore I_MATERIALDOCUMENTHEADER_2; MSEG: C1=NOT_TO_BE_RELEASED con successore I_MATERIALDOCUMENTITEM_2; entrambe le viste CDS hanno C1=RELEASED. Perché conta: Sono i due successori che sostituiscono la lettura diretta e coincidono con il dato del ricercatore (C notToBeReleased). (letto il 12/12/2026)
- **SIMPLIFICATION_ITEM** — Documenti materiale: MKPF/MSEG → MATDOC (community.sap.com, «New MM tables in SAP S/4HANA», ba-p/13974217). Estratto: MKPF e MSEG sono sostituite dal modello MATDOC; successori CDS I_MATERIALDOCUMENTHEADER_2 e I_MATERIALDOCUMENTITEM_2 (C notToBeReleased nel dataset). ID del Simplification Item 2025 non verificato; la fonte è un blog di membri della community, non SAP. Perché conta: Conferma che la lettura di MKPF/MSEG passa alle viste rilasciate; volumi e semantica vanno confermati sul modello MATDOC. (letto il 12/12/2026)
- **API_HUB** — I_MATERIALDOCUMENTTP (business object rilasciato, componente MM-IM-GF) e SAP Help 2025.002, API_MATERIAL_DOCUMENT_SRV.. Stato di rilascio: released A (dato del ricercatore) → I_MATERIALDOCUMENTTP (non per la modifica del testo). Estratto: I_MaterialDocumentTP è released A; API_MATERIAL_DOCUMENT_SRV: POST di creazione e storno del documento materiale; nessuna modifica del testo riga trovata. BDEF non letta. Perché conta: È l'unico candidato di scrittura per i documenti materiale e non copre la modifica del testo riga di un documento già contabilizzato: per il report non c'è un successore di scrittura. (letto il 12/12/2026)

## Rilievi ATC

Variante Z_CLEAN_CORE, 12/12/2026 (output originale nel file dei rilievi del package). Rilievi Clean Core:

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice | Soluzione progettata |
|---|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 16 | `SELECT COUNT(*) FROM mseg` | Solo se il report resta: SELECT COUNT(*) FROM I_MATERIALDOCUMENTITEM_2 WHERE MaterialDocument = @p_mblnr AND MaterialDocumentYear = @p_mjahr. Per il ritiro il rilievo cade con l'oggetto. |
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 22 | `UPDATE mseg SET sgtxt = @p_sgtxt` | Nessun successore di scrittura rilasciato letto per MSEG-SGTXT: la soluzione è il ritiro dell'oggetto (correzione una tantum del 2011) tramite il programma di decommissioning; se l'uso fosse confermato, serve un'API di modifica rilasciata da verificare. |

Rilievi non Clean Core: warning SLIN su MSEG (r.16, r.22, «has a replacement object») e stringhe senza elemento di testo («Items found:», «Items changed:»); avviso sui fusi orari del sistema S4H. Controllo di sintassi dell'oggetto D (12/12/2026): nessun errore.

## Ragionamento

I fatti: due rilievi Clean Core, la lettura di MSEG (livello C) e soprattutto l'UPDATE diretto di MSEG-SGTXT, che l'ATC classifica D (priorità 1, «not allowed»); il controllo di sintassi è senza errori, quindi il D è un finding dell'ATC e non una mancanza di evidenza. Le fonti: per la lettura c'è il successore I_MATERIALDOCUMENTITEM_2; per la scrittura nessun successore rilasciato letto (I_MaterialDocumentTP gestisce creazione e storno). Il sorgente dichiara il report una correzione una tantum del 2011 dopo l'inventario 2010: è un segnale di non uso, non una prova (dati d'uso non letti, versione unica, assenza di chiamanti statici non conta). La strada è quindi il ritiro tramite il programma di decommissioning, che verifica l'uso, mette in quarantena e sa ripristinare; non ha livello raggiungibile né punteggio. Se l'uso risultasse ricorrente la strada valida sarebbe sullo stack a livello A, ma richiederebbe un'API di scrittura che oggi non è stata letta.

Stima: nessuna stima di refactoring, candidato al decommissioning.

**Revisione di A-02 (12/12/2026)**: candidato al ritiro (decommissioning), nessun punteggio. Il sorgente dichiara un correttivo una tantum del 2011. Se l'uso fosse confermato, la scrittura rilasciata esiste staticamente: MSEG-SGTXT → MaterialDocumentItemText di I_MaterialDocumentTP non è in sola lettura (update con features e precheck su un documento in bozza), ma Edit su un documento già contabilizzato non è verificato.

Rettifica dopo la revisione di A-02: il dossier diceva che non c'era alcun successore di scrittura letto: la scrittura rilasciata esiste staticamente (update su bozza); resta non verificato Edit su un documento registrato, che dipende dal controllo a runtime.

## Mappa campo per campo dopo la revisione

Letta sul sistema S4H il 12/12/2026 (revisione di A-02):

| Campo oggi | Campo del successore | Stato | Fonte |
|---|---|---|---|
| MSEG-MBLNR | I_MATERIALDOCUMENTITEM_2.MaterialDocument | verificato (scheda) | mappa precedente della scheda |
| MSEG-MJAHR | I_MATERIALDOCUMENTITEM_2.MaterialDocumentYear | verificato (scheda) | mappa precedente della scheda |
| MSEG-SGTXT | I_MATERIALDOCUMENTITEM_2.MaterialDocumentItemText | verificato in lettura; le viste CDS non scrivono: nessun elemento di scrittura (gap) | mappa precedente della scheda |

## Opzioni

Punteggi da 1 a 5 (5 il migliore: impegno, rischio e costo bassi valgono 5); nessun peso; «ipotesi» dove la fonte non è un fatto letto. Il totale lo calcola WOLF.

### Sullo stack, livello A (solo se l'uso fosse confermato)

Solo se la verifica del decommissioning conferma un uso ricorrente: lettura da I_MATERIALDOCUMENTITEM_2 e scrittura del testo con un'API rilasciata di modifica, oggi non letta, in una classe del package ABAP Cloud di destinazione e con una nuova interfaccia.

Pro: Livello A se esiste un'API di scrittura rilasciata; Elimina l'UPDATE diretto su MSEG. Contro: Nessun successore di scrittura per MSEG-SGTXT letto; Impegno non giustificato per un correttivo una tantum. Impegno medio, rischio alto.

| Criterio | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Ipotesi: A raggiungibile solo con un'API di scrittura che oggi non è letta (I_MATERIALDOCUMENTTP gestisce creazione e storno). |
| Impegno | 2 | Ipotesi: richiede API di scrittura da trovare, riscrittura e nuova interfaccia. |
| Rischio | 2 | Ipotesi: scrittura su documenti contabilizzati, rischio alto di incoerenza. |
| Impatto sul business | 2 | Ipotesi: uso non confermato; il report è dichiarato una tantum. |
| Dipendenze e prerequisiti | 2 | Ipotesi: dipende dalla decisione sulle scritture, dal package ABAP Cloud e dall'API ancora da trovare. |
| Sostenibilità negli upgrade | 3 | Ipotesi: dipende dalla stabilità dell'API di scrittura, non letta. |
| Costo | 2 | Ipotesi: costo non giustificato se l'uso non è confermato. |

### Side-by-side su SAP BTP (non è la strada proposta)

ZNOVA_MM_MVT_TEXT_FIX legge e scrive MSEG-SGTXT, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.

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

Strada scelta in via provvisoria: ritiro di ZNOVA_MM_MVT_TEXT_FIX tramite il programma di decommissioning, con prove di non uso (commento del sorgente «one-off correction after the inventory 2010», nessun chiamante statico, UPDATE D senza successore di scrittura); dati d'uso non letti: è un segnale, non una prova.

Senza punteggio: candidato alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino).

### Back to standard

Nessuna funzione standard identificata: non punteggiato. Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MVT_TEXT_FIX con parità approvata; I_MATERIALDOCUMENTTP e API_MATERIAL_DOCUMENT_SRV offrono creazione e storno, non la correzione del testo delle righe di MSEG; il ritorno allo standard non è punteggiato senza una funzione verificata.

## Alternative scartate

- **Ritorno allo standard**: Nessuna funzione SAP standard verificata che copra il bisogno di ZNOVA_MM_MVT_TEXT_FIX con parità approvata; I_MATERIALDOCUMENTTP e API_MATERIAL_DOCUMENT_SRV offrono creazione e storno, non la correzione del testo delle righe di MSEG; il ritorno allo standard non è punteggiato senza una funzione verificata.
- **Key User on-stack**: ZNOVA_MM_MVT_TEXT_FIX è un correttivo che scrive su MSEG, non un campo, una UI o un form di un'app standard: nessun punto di estensione Key User letto.
- **Side-by-side su SAP BTP (ABAP environment, CAP su Cloud Foundry o Kyma)**: ZNOVA_MM_MVT_TEXT_FIX legge e scrive MSEG-SGTXT, dati transazionali locali di S/4: su BTP ABAP Environment o CAP servirebbero servizi rilasciati e una connessione di destinazione inesistenti, senza un requisito indipendente (utenti non SAP, hub multi-sistema, ciclo di rilascio autonomo) letto.
- **Ibrido**: ZNOVA_MM_MVT_TEXT_FIX non ha una parte da tenere on-stack e una da portare su BTP: un solo UPDATE su MSEG.
- **Wrapper**: Un wrapper non è possibile per ZNOVA_MM_MVT_TEXT_FIX: l'UPDATE su MSEG è livello D e non esiste un'API classica o rilasciata di modifica del testo riga letta.
- **Livello B**: Livello B per ZNOVA_MM_MVT_TEXT_FIX: non ammesso, perché l'UPDATE diretto di MSEG è livello D e non c'è un'API classica che lo sostituisca.
- **Interfaccia per il livello A**: Non serve una nuova interfaccia (abap2UI5 o RAP): il report è candidato al ritiro e il suo uso non è confermato.
- **Ritiro**: Strada scelta in via provvisoria: ritiro di ZNOVA_MM_MVT_TEXT_FIX tramite il programma di decommissioning, con prove di non uso (commento del sorgente «one-off correction after the inventory 2010», nessun chiamante statico, UPDATE D senza successore di scrittura); dati d'uso non letti: è un segnale, non una prova.

## Decisione comune

- **D-OBSOLETE-DECOM** — Trattamento di ZNOVA_OBSOLETE e dei correttivi una tantum (stato OPEN, decide: Basis e proprietari funzionali). Le unità vanno al programma di decommissioning, non nelle wave automatiche.
- **D-WRITE-API** — Strategia per le scritture dirette sui dati SAP (stato OPEN, decide: Architetto A-02 con i responsabili funzionali FI, SD e MM). Le unità che scrivono dati SAP entrano in wave dopo questa decisione.

Non è un caso singolo né una wave automatica: va al programma di decommissioning dopo la decisione D-OBSOLETE-DECOM; D-WRITE-API serve solo se l'uso fosse confermato.

Collegamento alle decisioni comuni: questa unità attende «Come si sostituiscono le scritture dirette sui dati SAP», «Ritiro del codice obsoleto e dei correttivi una tantum»; passa dal programma di decommissioning.

## Dubbi

- Dati d'uso non disponibili: il ritiro è un segnale di non uso, non una prova.
- Edit su un documento materiale già contabilizzato (I_MaterialDocumentTP): non verificato, dipende dal controllo a runtime; lo storno (Cancel) non è una correzione del testo.
- ID del Simplification Item MKPF/MSEG → MATDOC per la 2025: non verificato (fonte community).

Cosa servirebbe per verificare:

- Uso reale del report: SCMON/SUSG o log di esecuzione con Basis, nel programma di decommissioning
- Edit su un documento materiale registrato (I_MaterialDocumentTP): Controllo di abilitazione a runtime in un mandante di prova

## Stima dell'impegno

Nessuna stima di refactoring: candidato al decommissioning (strada ritiro, senza punteggio). L'uso va verificato nel programma di decommissioning; se risultasse ricorrente servirebbe una stima nuova per la scrittura su MSEG-SGTXT, per cui non è letto alcun successore.
