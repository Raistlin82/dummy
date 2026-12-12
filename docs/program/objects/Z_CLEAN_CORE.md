# Dossier — unità Z_CLEAN_CORE

- **Unità**: Z_CLEAN_CORE
- **Oggetti**: CHKV Z_CLEAN_CORE
- **Package**: ZNOVA
- **Livello oggi → raggiungibile**: Unknown → A (configurazione, da confermare)
- **Strada**: verifica manuale del Basis: nessuno strumento del programma legge o misura una variante ATC
- **Revisione A-02**: DA CONFERMARE, 12/12/2026: Variante ATC (CHKV): configurazione senza codice e senza API SAP usate; il livello A è quello di una configurazione, ma l'oggetto non è leggibile con gli strumenti di lettura né controllabile con l'ATC (oggi sconosciuto).
- **Letture**: 12/12/2026, sola lettura (Nova ARC-1), fonti in docs/program/research/ e docs/program/estimate/ZNOVA.md

> Rettifica dopo la revisione di A-02: nessuna correzione ai fatti; il piano è confermato (un passo del Basis). Il livello A è quello di una configurazione, non misurato; resta caso singolo perché nessuno strumento del programma legge o misura un oggetto CHKV.

## Analisi funzionale

- **Processo di business**: Variante di controllo ATC con cui il programma misura il livello Clean Core: preparata dal Basis, è una copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con «Usage of APIs», «Allowed SAP enhancement technologies», la ricerca di modifiche con «Only Business Modifications» (nota 3679781) e «Critical statements»; note applicate 3627152 e 3679781 la descrizione della variante ATC. È configurazione di governance, non codice applicativo.
- **Chi la usa**: Il Basis la mantiene; il programma Nova la usa per ogni esecuzione ATC (73 esecuzioni il 12/12/2026, tutte con variantSource=requested). Owner di business: non letto.
- **Quando**: A ogni misura ATC del programma e, secondo la descrizione della variante ATC, nei controlli di sviluppo.
- **Impatti**: Se la variante cambia, cambiano i livelli di partenza di tutte le unità misurate; non ha impatto su dati o processi di business.

## Codice e where-used

**Struttura**: oggetto CHKV (variante di controllo ATC) nel package ZNOVA. **Non leggibile**: il tipo CHKV non è supportato da SAPRead e l'ATC non lo accetta come oggetto; non c'è copia locale. Il contenuto e l'elenco dei check sono quindi noti solo da la descrizione della variante ATC e dall'elenco delle varianti (research/atc-variants.json: nome Z_CLEAN_CORE, descrizione di sistema «Default ATC variant for ABAP Cloud Development»).

**Indizio indiretto**: le esecuzioni con questa variante hanno prodotto finding dei check «Usage of APIs» e «Critical Statements» (per esempio ZNOVA_USAGE_JOB r.45 e r.57), quindi quei due check sono attivi nella variante effettivamente usata; «Search for customer modifications» e «Allowed SAP enhancement technologies» non hanno prodotto finding e la loro presenza non è provata.

**Tabelle, chiamate, chiamanti**: nessuno (non è codice). **Cloni**: non applicabile.

- **Righe lette**: 0
- **Chiamanti**: nessuno statico

**Oggetti SAP usati** (stato di rilascio letto sul sistema S4H):

Nessun oggetto SAP usato.

## Cosa dice SAP

- **NOTE** — SAP Note 3627152 (aggiornamenti dei check ATC Clean Core) e blog SAP del 26/08/2025: community.sap.com/t5/technology-blog-posts-by-sap/abap-test-cockpit-atc-recommendations-for-governance-of-clean-core-abap/ba-p/14186130 · letto il 2026-12-12. Dice: Il check «Usage of APIs» classifica con il catalogo delle classificazioni degli oggetti SAP: nessun finding = A, info = API classica (B), warning = C, error = D (nessuna API con successore). Il testo della nota non è stato letto (me.sap.com non accessibile). Perché conta: È la regola con cui il programma assegna il livello di partenza; lo stato della nota sul sistema non è stato letto.
- **NOTE** — SAP Note 3679781 (parametro «Only Business Modifications» del check ATC) — blog SAP 14186130 · letto il 2026-12-12. Dice: La nota introduce il parametro del check delle modifiche. Testo della nota non letto (me.sap.com non accessibile). Perché conta: È citata in la descrizione della variante ATC come parte della variante: la presenza effettiva non è verificata.
- **GUIDE** — SAP Help / repository SAP/abap-atc-cr-cv-s4hc: il catalogo delle classificazioni degli oggetti SAP; variante ABAP_CLEAN_CORE_DEVELOPMENT per 2025 FPS01+ (nota 3449860 supporto API classiche) · letto il 2026-12-12. Dice: Per S/4HANA 2025 FPS01 e successivi SAP indica la variante ATC ABAP_CLEAN_CORE_DEVELOPMENT; mapping SAP_BASIS 816 / S4CORE 109 → FPS/PCE2025: non trovato. Perché conta: le informazioni di sistema indica ABAP_CLEAN_CORE_DEVELOPMENT per lo sviluppo: Z_CLEAN_CORE è la variante preparata dal Basis e la coincidenza dei finding non è verificata.

## Rilievi ATC

Nessun finding Clean Core.

**ATC non eseguito** sull'oggetto (tipo CHKV non accettato): nessun risultato, non «0 finding». Livello di partenza Unknown per la regola del programma (evidenza che manca, mai D). Output originale: docs/program/research/atc-<package>.json. Variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con i check Clean Core); la coincidenza dei finding con ABAP_CLEAN_CORE_DEVELOPMENT non è verificata. I finding non Clean Core (SLIN, ordinamento, buffer) non contano nel livello.

## Ragionamento

Fatti: (1) l'oggetto CHKV non è leggibile e non è eseguibile con l'ATC: nessuna misura del livello; (2) la sola descrizione è in la descrizione della variante ATC (Basis) e nell'elenco varianti. La regola del programma è che Unknown sia un'evidenza mancante, mai un D, quindi il livello di partenza è Unknown. Il livello raggiungibile è A, ma da confermare: non usa API SAP in codice ABAP (nessun touchpoint) perché è configurazione, non un programma. Non c'è un refactoring da disegnare: la matrice non ha evidenze complete e dà ricerca, in attesa della decisione D-NOVA-TOOLS (resta come strumento del Basis, fuori dalle wave). Non è un caso singolo per un problema tecnico dell'oggetto, ma perché è configurazione del Basis e non c'è un'attività di sviluppo da portare avanti.
- Stima (CR_ESTIMATE): il piano dà da 0,25 a 0,5 giorni persona con confidenza bassa; non cambia il livello né la strada.

**Giudizio di A-02 (12/12/2026): DA CONFERMARE, livello A, piano confermato.** È configurazione senza codice e senza API SAP usate: il livello A è quello di una configurazione. L'oggetto non è leggibile con SAPRead né controllabile con l'ATC, quindi oggi è sconosciuto e resta da verificare. Punto da verificare: contenuto della variante e check attivi (SCI o ADT) e coincidenza con ABAP_CLEAN_CORE_DEVELOPMENT, impegno del Basis 0,25-0,5. Caso singolo: nessuno strumento del programma legge o misura un CHKV; la verifica è manuale.

## Opzioni

### Tenere la variante come configurazione del Basis, fuori dalle wave (livello A, nessun intervento)  (ON_STACK, livello A)

Nessuna modifica; il Basis conferma il contenuto effettivo della variante e la tiene allineata alla nota 3627152.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 3 | Ipotesi: oggetto non misurabile (ATC non accettato, CHKV non leggibile); il livello A raggiungibile è un'ipotesi basata sull'assenza di codice ABAP. |
| Impegno | 5 | Fatto: nessuna modifica di codice; ipotesi: solo conferma del contenuto da parte del Basis. |
| Rischio | 4 | Ipotesi: nessun impatto sui dati; il rischio è che il contenuto reale differisca da la descrizione della variante ATC (non verificato). |
| Impatto sul business | 5 | Fatto: la variante non ha impatto su processi di business. |
| Dipendenze e prerequisiti | 3 | Fatto: dipende dal Basis (preparazione e aggiornamento con le note 3627152 e 3679781); ipotesi sullo stato delle note sul sistema (non letto). |
| Sostenibilità negli upgrade | 3 | Cosa dice SAP: i check si aggiornano con la nota 3627152 (Note Analyzer); ipotesi: il Basis la mantiene aggiornata. |
| Costo | 5 | Ipotesi: costo nullo per il programma. |

Pro:
- nessun lavoro di sviluppo

Contro:
- il livello non è misurabile con gli strumenti del passo

### Side-by-side su SAP BTP  (SIDE_BY_SIDE)

_Non applicabile._ Z_CLEAN_CORE: Non applicabile: è una variante ATC del sistema S4H, non codice o dato di business.

| Criterio (1-5, 5 = migliore) | Punteggio | Fonte o fatto |
|---|---|---|
| Livello Clean Core raggiunto | 1 | Non applicabile: spostare Z_CLEAN_CORE su SAP BTP non alza nessun livello misurato dall'ATC sul codice del sistema S4H. |
| Impegno | 1 | Non applicabile: ipotesi: servirebbe un nuovo sviluppo su SAP BTP per Z_CLEAN_CORE senza requisito di business che lo giustifichi. |
| Rischio | 2 | Non applicabile: ipotesi: nuova integrazione remota con il sistema S4H da mantenere per Z_CLEAN_CORE. |
| Impatto sul business | 2 | Non applicabile: ipotesi: nessun beneficio di business letto per Z_CLEAN_CORE. |
| Dipendenze e prerequisiti | 1 | Non applicabile: richiederebbe un account SAP BTP e un'integrazione non presenti nelle fonti di Z_CLEAN_CORE. |
| Sostenibilità negli upgrade | 2 | Non applicabile: ipotesi: il vantaggio sugli upgrade non è dimostrato per Z_CLEAN_CORE. |
| Costo | 1 | Non applicabile: ipotesi: costo di piattaforma e sviluppo senza ritorno per Z_CLEAN_CORE. |

### Ritorno allo standard  (STANDARD)

_Non applicabile._ Nessuna funzione standard identificata: la variante standard SAP è ABAP_CLEAN_CORE_DEVELOPMENT (da 2025 FPS01), ma l'equivalenza con Z_CLEAN_CORE non è verificata; non punteggiata.

_Nessuna funzione standard identificata: non punteggiata._

### Ritiro a fine pilota  (RETIRE)

Opzione RETIRE_AT_END di D-NOVA-TOOLS: non punteggiata; candidata alla verifica nel programma di decommissioning solo se il team Nova e il Basis la decidono.

_Senza punteggio: candidata alla verifica nel programma di decommissioning (uso verificato, quarantena, ripristino)._

Pro:
- nessun codice da adeguare
- riduce la superficie da mantenere

Contro:
- richiede la verifica d'uso prima di togliere
- il ripristino va previsto

## Alternative scartate

- **Back to standard**: La variante SAP ABAP_CLEAN_CORE_DEVELOPMENT è citata dalle fonti ma non è stata eseguita in questa analisi e la coincidenza dei finding con Z_CLEAN_CORE non è verificata: «non verificato».
- **Side-by-side BTP / ibrido / wrapper / Key User / livello B**: Z_CLEAN_CORE: Non applicabili: è configurazione ATC senza codice ABAP da rifattorizzare.
- **Ritiro**: Z_CLEAN_CORE: La variante serve a tutte le misure ATC del programma (73 esecuzioni): ritirarla ora le invaliderebbe; eventuale ritiro solo a fine pilota (D-NOVA-TOOLS), non punteggiato.

## Decisione comune

D-NOVA-TOOLS (strumenti del pilota Nova e controllo ATC): le unità Z_CLEAN_CORE, ZNOVA_USAGE_JOB, ZNOVA_PILOT_PREFLIGHT non entrano nelle wave automatiche; raccomandazione: fuori dalle wave finché dura il pilota, Z_CLEAN_CORE resta configurazione del Basis. Caso singolo per motivo tecnico: oggetto di configurazione non leggibile con gli strumenti del passo.

Collegamento alle decisioni comuni: questa unità attende «Strumenti di misura Nova e controllo di qualità»; va in una wave dopo di esse.

## Dubbi

- Oggetto CHKV non letto (tipo non supportato da SAPRead) e ATC non eseguibile: contenuto effettivo e elenco dei check non verificati rispetto a la descrizione della variante ATC. — Il Basis esporta o mostra la variante da SCI/ADT; oppure un secondo ricercatore la legge con uno strumento che supporti CHKV.
- Descrizione di sistema «Default ATC variant for ABAP Cloud Development» diversa dalla descrizione in la descrizione della variante ATC (copia con check Clean Core aggiuntivi): non riconciliata. — Confronto fra SCI e la descrizione della variante ATC.
- Stato della nota 3627152 sul sistema e testo di 3627152 e 3679781: non letti. — Lettura in SNOTE / me.sap.com.
- Coincidenza dei finding fra Z_CLEAN_CORE e ABAP_CLEAN_CORE_DEVELOPMENT (indicata da le informazioni di sistema): non verificata. — Eseguire l'ATC con la seconda variante su un campione e confrontare.
- Se il package ZNOVA_TOOLS sia tra i package esclusi dal potenziale (impostazione cleancore.excludedPackages): non letto. — Chiedere al Lead/architetto A-02; incide su come l'unità è contata nel rapporto.

- Punto da verificare dopo la revisione: contenuto della variante e coincidenza con ABAP_CLEAN_CORE_DEVELOPMENT. — Lettura del Basis in SCI o ADT (0,25-0,5 giornate); conferma e trade-off nel programma Clean Core in CRW_APPROVE.

## Stima dell'impegno

- Impegno: da 0,25 a 0,5 giorni persona; confidenza bassa.
- Perché: un solo controllo del Basis su un oggetto di configurazione non leggibile con gli strumenti dell'analisi; l'impegno è minimo ma il livello non è misurabile
- Livello obiettivo del piano: A.

Sintesi del piano:
Nessuna modifica di codice: la variante è configurazione senza ABAP; il Basis conferma il contenuto e lo stato delle note.

- Passo 1 (organizzativo): Il Basis legge il contenuto della variante e lo confronta con la variante SAP (0,25-0,5 giorni persona).

Dipende da: D-NOVA-TOOLS.

Punti aperti:
- Contenuto effettivo della variante: oggetto CHKV non leggibile con gli strumenti dell'analisi.
- Mappatura fra SAP_BASIS 816 e il rilascio FPS che introduce ABAP_CLEAN_CORE_DEVELOPMENT: non trovata.
