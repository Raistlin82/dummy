# Stima Clean Core — package ZNOVA_OBSOLETE

_Analisi Clean Core in simulazione (sola lettura) sul sistema S4H, fase discover/estimate. Letture del 12/12/2026. Fatti e fonti: docs/program/research/._

## Contesto e capacità

- **Sistema**: S4H, S/4HANA 2025 on-premise di sviluppo (SAP_BASIS 816, S4CORE 109), lettura in sola lettura con Nova ARC-1 (utente tecnico KEY2_DEV) il 12/12/2026. SID indicato dalla configurazione, non confermato dal sistema; kernel, mandante e lingua non letti (docs/program/system-info.md).
- **Landscape e release**: on-premise (rilevato dalla verifica del sistema). Per i livelli vale la release dell'analisi; i dati di rilascio del ricercatore sono del dataset SAP/abap-atc-cr-cv-s4hc (system_type on_premise e private_cloud come proxy), **release del dataset non dichiarata**: la corrispondenza con S4CORE 109 / SAP_BASIS 816 non è verificata.
- **Capacità ARC-1**: RAP/CDS sì, AMDP sì, HANA dedotta dai componenti (verifica diretta non riuscita), UI5/Fiori BSP sì, trasporti (CTS) sì ma in questa analisi nessuna chiamata di trasporto; abapGit no (servizio ICF non attivo), gCTS disattivata, repository UI5 e FLP disattivati; ricerca testuale nel sorgente non supportata (SADT_REST 020).
- **Variante ATC**: Z_CLEAN_CORE (cliente, copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con Usage of APIs, Allowed enhancement technologies, modifiche con «Only Business Modifications» nota 3679781, Critical statements; nota 3627152); 73 esecuzioni (un oggetto per volta) con variantSource=requested, complete=true, nessun troncamento. Predefinita di sistema ZABAP_CLOUD_DEVELOPMENT; variante indicata da system-info.md per lo sviluppo ABAP_CLEAN_CORE_DEVELOPMENT (non eseguita: Z_CLEAN_CORE è la variante preparata dal Basis per il programma, docs/program/atc-variant.md; la coincidenza dei finding fra le due varianti non è verificata); readiness S4HANA_READINESS_2025 presente (registrazione remota: azione di una persona, non eseguita). Stato della nota 3627152 sul sistema: non letto.
- **Package e trasporto**: simulazione in sola lettura: nessun package di destinazione, nessuna richiesta di trasporto. Layer: sviluppi locali (vuoto), SAP→CL5, ZS4H; rotte oltre il layer SAP non lette. SPDD/SPAU, sistema di controllo ATC centrale e note SAP collegate: non letti.
- **Owner**: autore di tutte le versioni lette KEY2_ADMIN (2026-11-20, «NOVA - Setup package», una sola revisione per oggetto: non è un segnale di non uso); owner di business: non letto.
- **Regole di livello**: A/B/C/D dall'ATC Z_CLEAN_CORE (prio 1=D, 2=C, 3=B, nessun finding Clean Core=A); Unknown è un'evidenza che manca, mai un D; l'unità prende il peggior livello noto dei suoi membri (Unknown se un membro di codice ha evidenza incompleta). Livello raggiungibile: A o B, mai C/D; il ritiro è una strada (ANY_TO_REMOVED), senza livello e senza punteggio.

## Sintesi del package

- Unità logiche definite (main nel package ZNOVA_OBSOLETE): **8** (oggetti membri: 12, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 1, B 0, C 6, D 1, Unknown 0.
- Per strada: ANY_TO_REMOVED 8.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZNOVA_OB_EDI_EXPORT | 5 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZCL_NOVA_OB_OLD_PRICING | 1 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZNOVA_OB_KONV_FIX_2014 | 1 | D → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM, D-WRITE-API |
| ZNOVA_OB_MATNR_CONVERT | 1 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZNOVA_OB_MIGRATION_1999 | 1 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZNOVA_OB_STATUS_REPAIR | 1 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZNOVA_OB_TEST_JSB | 1 | A → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM |
| ZNOVA_OB_UNUSED_RFC | 1 | C → ritiro | ANY_TO_REMOVED | — (nessuno stato) | D-OBSOLETE-DECOM, D-RFC-INTERFACES |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| PROG | ZNOVA_OB_EDI_EXPORT | ZNOVA_OB_EDI_EXPORT | C | — (ritiro) | 1 finding Clean Core |
| FUGR | ZNOVA_OB_EDI | ZNOVA_OB_EDI_EXPORT | C | — (ritiro) | 3 finding Clean Core |
| CLAS | ZCL_NOVA_OB_EDI_MAPPER | ZNOVA_OB_EDI_EXPORT | A | — (ritiro) |  |
| INTF | ZIF_NOVA_OB_EDI_FORMAT | ZNOVA_OB_EDI_EXPORT | A | — (ritiro) |  |
| TABL | ZNOVA_OBEDILOG | ZNOVA_OB_EDI_EXPORT | A | — (ritiro) |  |
| CLAS | ZCL_NOVA_OB_OLD_PRICING | ZCL_NOVA_OB_OLD_PRICING | C | — (ritiro) | 1 finding Clean Core |
| PROG | ZNOVA_OB_KONV_FIX_2014 | ZNOVA_OB_KONV_FIX_2014 | D | — (ritiro) | 1 finding Clean Core |
| PROG | ZNOVA_OB_MATNR_CONVERT | ZNOVA_OB_MATNR_CONVERT | C | — (ritiro) | 1 finding Clean Core |
| PROG | ZNOVA_OB_MIGRATION_1999 | ZNOVA_OB_MIGRATION_1999 | C | — (ritiro) | 2 finding Clean Core |
| PROG | ZNOVA_OB_STATUS_REPAIR | ZNOVA_OB_STATUS_REPAIR | C | — (ritiro) | 2 finding Clean Core |
| PROG | ZNOVA_OB_TEST_JSB | ZNOVA_OB_TEST_JSB | A | — (ritiro) |  |
| FUGR | ZNOVA_OB_UNUSED_RFC | ZNOVA_OB_UNUSED_RFC | C | — (ritiro) | 1 finding Clean Core |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| KONP | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| KONV | Simplified Data Model in Pricing and Condition Technique (KONV → PRCD_ELEMENTS) | pre-check CL_S4_CHECKS_PRICING, nota 2188735 | https://community.sap.com/t5/enterprise-resource-planning-blog-posts-by-sap/simplification-item-simplified-data-model-in-pricing-and-condition-technique/ba-p/13204475 | ID 2025 non verificato; KONV e PRCD_ELEMENTS C notToBeReleased (dataset); Learning: KONV resta come struttura di comunicazione | 2026-12-12 |
| MARA | Field length extension MATNR 18 → 40 caratteri | nota non letta | https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (Help 2025.002); Simplification List 2025 (snippet) | ID non verificato; lista 2025: https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf (PDF non leggibile dal ricercatore) | 2026-12-12 |
| KNA1 | Business Partner approach (customer/vendor integration) | nota 2265093 (testo non letto) | — | ID 2025 non verificato | 2026-12-12 |
| VBAK | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |
| VBUK | S4TWL - SD Simplified Data Models (stati in VBAK/VBAP, LIKP/LIPS, VBRK) | nota 2267306 (secondo il ricercatore; testo non letto) | https://community.sap.com/t5/enterprise-resource-planning-q-a/what-table-in-s-4-hana-replaced-vbup/qaq-p/12633099 | ID 2025 non verificato; VBUK/VBUP presenti ma non riempite alla creazione ordine (Learning SAP) | 2026-12-12 |
| MARD | nessun Simplification Item letto | — | — | non verificato | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZNOVA_OB_EDI_EXPORT

**Oggetti**: PROG ZNOVA_OB_EDI_EXPORT; FUGR ZNOVA_OB_EDI; CLAS ZCL_NOVA_OB_EDI_MAPPER; INTF ZIF_NOVA_OB_EDI_FORMAT; TABL ZNOVA_OBEDILOG

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Catalogo prezzi EDI per il portale del gruppo d'acquisto (2006): il report chiama Z_NOVA_OB_EDI_BUILD (A004+KONP → record con ZCL_NOVA_OB_EDI_MAPPER) e Z_NOVA_OB_EDI_SEND (GUI_DOWNLOAD + log in ZNOVA_OBEDILOG); legge fino a 100 righe KONV (tipo ZPOR) e ne stampa solo il conteggio (nessuna riga entra nel catalogo). Commento nel sorgente: «2019-01-31 portal switched off (do not schedule)».

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| FUNC GUI_DOWNLOAD | C0=NOT_RELEASED; C1=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL A004 | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL KONP | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 4 finding Clean Core, 11 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 27 | `FROM konv` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 16 | `FROM a004 AS p` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 17 | `INNER JOIN konp AS k ON k~knumh = p~knumh` |
| Usage of APIs | Usage of classic API | 3 | B | no | 14 | `CALL FUNCTION 'GUI_DOWNLOAD'` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso (non prova) dichiarato dal sorgente: «2019-01-31 portal switched off (do not schedule)». Altri fatti: GUI_DOWNLOAD richiede il PC locale (non eseguibile in background); il package ZNOVA_OBSOLETE è un nome dato da chi ha preparato il perimetro, non una prova. L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. L'unità si ritirerebbe intera (report, funzioni, classe, interfaccia, tabella di log). Lettura A004/KONP: mappa non completata (gap) perché candidata al ritiro. Dati d'uso non letti: candidato al decommissioning, che verifica l'uso.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KONP, KONV.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.
- Mappa campo A004/KONP → I_SLSPRCGCONDITIONRECORD: non completata (oggetto candidato al ritiro).
- Contenuto di ZNOVA_OBEDILOG (dati da conservare?): non letto.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZCL_NOVA_OB_OLD_PRICING

**Oggetti**: CLAS ZCL_NOVA_OB_OLD_PRICING

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Sovrapprezzo trasporto di un ordine (SUM KWERT da KONV per ZFRA/ZFRB). Commento: «replaced in 2017 by ZCL_NOVA_SD_PRICING».

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 1 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 13 | `SELECT SUM( kwert ) FROM konv` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso (non prova) dichiarato dal sorgente: «replaced in 2017 by ZCL_NOVA_SD_PRICING». L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Non verificato che ZCL_NOVA_SD_PRICING copra le condizioni ZFRA/ZFRB: va confermato prima del ritiro. Candidato al decommissioning, che verifica l'uso.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KONV.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.
- Copertura funzionale di ZCL_NOVA_SD_PRICING sulle condizioni ZFRA/ZFRB: non verificata.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_KONV_FIX_2014

**Oggetti**: PROG ZNOVA_OB_KONV_FIX_2014

**Livello di partenza → raggiungibile**: D → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Correzione una tantum della condizione di trasporto dopo il caricamento prezzi errato di marzo 2014 (ticket 2014-0311): UPDATE diretto su KONV-KBETR.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KONV | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SLSPRCGCONDITIONRECORD; C3=NOT_RELEASED | C notToBeReleased | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Updating DDIC database tables or DDIC table views is not allowed | 1 | D | no | 16 | `UPDATE konv SET kbetr = p_kbetr` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso (non prova) dichiarato dal sorgente: «One-off» (correzione dopo il caricamento prezzi errato di marzo 2014, ticket 2014-0311). L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Ipotesi dell'analista, da verificare (non è un'affermazione del ricercatore): in S/4HANA KONV è una struttura di comunicazione (il ricercatore cita solo che «resta come struttura di comunicazione» e che i dati di pricing sono in PRCD_ELEMENTS) e l'UPDATE potrebbe non avere più l'effetto atteso; il comportamento a runtime non è stato letto. Nessun successore di scrittura per KONV-KBETR letto (gap). L'ATC dà D (prio 1, UPDATE r.16: vietato); sintassi senza errori. Candidato al decommissioning, che verifica l'uso.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KONV.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.
- Successore di scrittura per KONV-KBETR: non letto.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning); D-WRITE-API — strategia per le scritture sui dati SAP. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_MATNR_CONVERT

**Oggetti**: PROG ZNOVA_OB_MATNR_CONVERT

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Controllo dei vecchi material number (MARA-BISMT) del catalogo 2002 con prefisso ACM.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARA | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCT,I_PRODUCTPROCUREMENT,I_PRODUCTQM,I_PRODUCTSALES,I_PRODUCTSTORAGE_2; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 1 finding Clean Core, 5 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 16 | `SELECT matnr, bismt FROM mara` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso **debole**: solo la data nell'intestazione (2002-03-01, «marketing», catalogo 2002), il nome e il package; il sorgente non dichiara alcuna dismissione. L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Fatto tecnico, non segnale di non uso: usa MATNR a 18 caratteri (CHAR 18) mentre in S/4HANA 2025 sono 40. Candidato al decommissioning, che verifica l'uso; senza ulteriori prove la scelta è debole.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_MIGRATION_1999

**Oggetti**: PROG ZNOVA_OB_MIGRATION_1999

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Mappatura numeri cliente dall'AS/400 (migrazione R/3 4.5B del 1999): Native SQL su KNA1 con SORTL come vecchio numero.

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL KNA1 | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_CUSTOMER; C3=NOT_RELEASED | -> I_CUSTOMER | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 2 finding Clean Core, 1 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Critical Statements | Use of Native SQL | 2 | C | no | 20 | `EXEC SQL.` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | sì | 29 | `SELECT SINGLE name1 FROM kna1 INTO gv_name1` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso (non prova) dichiarato dal sorgente: «data migration R/3 4.5B» del 1999-10-04 (mappatura dei numeri cliente dall'AS/400 con Native SQL). Il sorgente non dice che sia stato dismesso: la mappatura potrebbe servire ancora. L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Candidato al decommissioning, che verifica l'uso.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per KNA1.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_STATUS_REPAIR

**Oggetti**: PROG ZNOVA_OB_STATUS_REPAIR

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Strumento di supporto (2003): ordini con stato testata mancante (VBUK-GBSTK vuoto).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL VBAK | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_SALESDOCUMENT; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| TABL VBUK | C0=NOT_RELEASED; C1=NOT_RELEASED; C3=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 2 finding Clean Core, 4 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 14 | `FROM vbak AS k` |
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended | 2 | C | no | 15 | `INNER JOIN vbuk AS s ON s~vbeln = k~vbeln` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso **debole**: solo la data (2003-07-15, «support tool»), il nome e il package; il sorgente non dichiara alcuna dismissione. L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Fatto tecnico, non segnale di non uso: in S/4HANA VBUK non viene più riempita alla creazione dell'ordine (Learning/community citati dal ricercatore: VBUK presente ma non riempita), quindi il report potrebbe non misurare più ciò che dichiara; il comportamento reale non è stato letto. Candidato al decommissioning, che verifica l'uso; senza ulteriori prove la scelta è debole.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per VBAK, VBUK.

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.
- Comportamento reale di VBUK su S4H: non letto dai dati.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_TEST_JSB

**Oggetti**: PROG ZNOVA_OB_TEST_JSB

**Livello di partenza → raggiungibile**: A → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Programma di prova: scrive «Hello from <sysid>/<mandt>, <utente>». Commento: «test program - do not transport».

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 0 finding Clean Core, 2 di altri check non conteggiati):

nessun finding Clean Core.

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso (non prova) dichiarato dal sorgente: «test program - do not transport»; nessun finding Clean Core (A). L'assenza di chiamanti statici è normale per questo perimetro (report lanciati a mano o da job) e non conta come segnale. Candidato al decommissioning, che verifica l'uso.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Gap (nessun dato inventato)**:
- Dati d'uso: non disponibili.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning). Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

### ZNOVA_OB_UNUSED_RFC

**Oggetti**: FUGR ZNOVA_OB_UNUSED_RFC

**Livello di partenza → raggiungibile**: C → — (ritiro) · **Strada**: ANY_TO_REMOVED · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Funzione Z_NOVA_OB_GET_STOCK_OLD: stock libero (SUM LABST da MARD) per l'interfaccia del vecchio WMS (RFC destination ACME_WMS_OLD).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| TABL MARD | C0=NOT_RELEASED; C1=NOT_TO_BE_RELEASED->I_PRODUCTSTORAGELOCATIONBASIC; C3=NOT_RELEASED | -> I_PRODUCTSTORAGELOCATIONBASIC | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA_OBSOLETE.json; 1 finding Clean Core, 2 di altri check non conteggiati):

| Check | Messaggio | Prio | Livello | Quick fix | Riga | Codice |
|---|---|---|---|---|---|---|
| Usage of APIs | Reading from DDIC database tables or DDIC table views is not recommended (successor available) | 2 | C | no | 15 | `SELECT SUM( labst ) FROM mard` |

**Strada della DECISION_MATRIX e giustificazione**: Segnale di non uso **debole**: il nome («unused») e il package; il sorgente dice «Stock for the old WMS interface (RFC destination ACME_WMS_OLD)», non che sia dismessa. È una funzione RFC: i chiamanti esterni sono invisibili al where-used statico (D-RFC-INTERFACES). Candidato al decommissioning, che verifica l'uso e i consumer; senza ulteriori prove la scelta è debole.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Ritiro (candidato al decommissioning, nessun punteggio) (ANY_TO_REMOVED) | SCELTA come strada: segnali di non uso (sotto). Non è una prova: senza dati d'uso (SCMON/SUSG non letti in questa analisi) il decommissioning verifica l'uso, mette in quarantena e sa ripristinare. |
| Adeguamento on-stack a livello A (ON_STACK_LEVEL_A) | Valida se l'uso fosse confermato: successori in «Mappa campo per campo» (dove letti). Non scelta ora: il candidato va prima al decommissioning, che verifica l'uso; il ritiro è una scelta provvisoria e dipende dall'esito della verifica. |
| Livello B (B_KEEP_PRIVATE) | Non applicabile come stato finale: il codice è C/D (o A di prova). |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Scartati: non si investe su un oggetto candidato al ritiro. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARD.

**Gap (nessun dato inventato)**:
- Dati d'uso e consumatori RFC: non verificati.
- Remote enablement della funzione: non letto.

**Decisioni comuni** (docs/program/decisions.json): D-OBSOLETE-DECOM — trattamento di ZNOVA_OBSOLETE e dei one-off (decommissioning); D-RFC-INTERFACES — interfacce RFC verso terzi. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

## Mappa campo per campo (tabella → successore rilasciato)

Fonte: sorgenti DDLS lette con SAPRead sul sistema S4H (copie in docs/program/research/ddls/), stato in release-states.md; «verificato» = elemento trovato nel sorgente della vista, «ipotesi» = per conoscenza del modello VDM, da confermare; «gap» = nessun elemento trovato. Testo copiato da docs/program/research/fieldmaps.md.

### MARA → I_PRODUCT; MAKT → I_PRODUCTTEXT
| Campo | Elemento | Stato |
|---|---|---|
| MARA-MATNR | Product | verificato |
| MTART | ProductType | verificato (cast mara.mtart) |
| MATKL | ProductGroup | verificato |
| BISMT | ProductOldID | verificato |
| ERSDA | CreationDate | verificato |
| LVORM | IsMarkedForDeletion | verificato |
| MAKT-MAKTX | ProductDescription (sul campo `maktx`) | verificato |
Nota: ZNOVA_MM_MATERIAL costruisce chiavi WMS plant(4)+material(18) con MATNR: in S/4HANA 2025 MATNR è 40 caratteri; la mappa non cambia ma il dato ZNOVA_MATNR18 (CHAR 18) va rivisto (non è un tema di vista).

### MARD → I_MATERIALSTOCK (quantità) / I_PRODUCTSTORAGELOCATIONBASIC (solo chiave)
| Campo MARD | Elemento | Stato |
|---|---|---|
| MATNR | Material (I_MATERIALSTOCK) / Product (I_PRODUCTSTORAGELOCATIONBASIC) | verificato |
| WERKS | Plant | verificato |
| LGORT | StorageLocation | verificato |
| LABST (libero utilizzo) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = libero utilizzo | elemento verificato, valore del tipo stock ('01') ipotesi |
| INSME (controllo qualità) | MatlWrhsStkQtyInMatlBaseUnit con InventoryStockType = QI ('02') | elemento verificato, valore ipotesi |
I_PRODUCTSTORAGELOCATIONBASIC non contiene quantità di stock (verificato: nessun elemento di quantità).

### VBAK → I_SALESDOCUMENT / I_SALESORDER; VBAP → I_SALESDOCUMENTITEM / I_SALESORDERITEM
| Campo | Elemento | Stato |
|---|---|---|
| VBAK-VBELN | SalesDocument | verificato (vbeln as) |
| ERDAT | CreationDate | verificato |
| VKORG | SalesOrganization | verificato |
| KUNNR | SoldToParty | verificato |
| NETWR | TotalNetAmount (I_SALESDOCUMENT) / NetAmount (item) | verificato |
| WAERK | TransactionCurrency | verificato |
| KNUMV (numero documento condizioni) | non esposto: PricingDocument assente in I_SALESDOCUMENT/I_SALESORDER; il pricing si legge dall'associazione _PricingElement (chiave SalesDocument) | verificato (assenza) |
| VBAP-POSNR | SalesDocumentItem | verificato |
| MATNR | Material | verificato |
| KWMENG / VRKME | OrderQuantity (anche RequestedQuantity) / OrderQuantityUnit | verificato |
| WERKS | Plant | verificato |
| ABGRU | SalesDocumentRjcnReason | verificato |
| VBUK-GBSTK (stato globale) | OverallSDProcessStatus (I_SALESDOCUMENT) | verificato |
| VBUK-LFSTK (stato consegna) | OverallDeliveryStatus (I_SALESDOCUMENT) | verificato |
| VBUP-GBSTA (stato posizione) | SDProcessStatus (I_SALESDOCUMENTITEM / I_SALESORDERITEM) | verificato |
| VBUP-LFSTA | DeliveryStatus (item) | verificato |
VBUK/VBUP: API_STATE C1=NOT_RELEASED senza successore; gli stati sono in VBAK/VBAP (Simplification «S4TWL - SD Simplified Data Models», nota 2267306 secondo il ricercatore).

### KNA1 → I_CUSTOMER
| Campo | Elemento | Stato |
|---|---|---|
| KUNNR | Customer | verificato |
| NAME1 | OrganizationBPName1 | verificato |
| ORT01 | CityName | verificato |
| LAND1 | Country | verificato |
| AUFSD (blocco ordini) | OrderIsBlockedForCustomer | verificato |
| SPERR (blocco registrazione) | PostingIsBlocked | verificato |
| LOEVM | DeletionIndicator | verificato |
| SORTL (campo ricerca) | SortField | verificato |

### KONV → I_SALESDOCUMENTPRICINGELEMENT / I_SALESDOCITEMPRICINGELEMENT / I_SALESORDERITEMPRICINGELEMENT (C1=RELEASED, basate su I_PricingElement)
API_STATE indica come successore di KONV I_SLSPRCGCONDITIONRECORD, che è il condition record (come KONP/KONH), NON il valore di pricing di un documento: il successore funzionale per KONV (condizioni del documento) sono le viste PricingElement qui sotto.
| Campo KONV | Elemento | Stato |
|---|---|---|
| KNUMV | PricingDocument (I_SALESDOCITEMPRICINGELEMENT); su I_SALESDOCUMENTPRICINGELEMENT chiave SalesDocument | verificato |
| KPOSN | SalesDocumentItem / PricingDocumentItem | verificato |
| KSCHL | ConditionType | verificato |
| KBETR | ConditionRateValue (o ConditionRateAmount per i tassi in importo) | verificato |
| KWERT | ConditionAmount | verificato |
| KINAK (flag condizione inattiva) | ConditionInactiveReason (iniziale = attiva) | verificato il nome; semantica ipotesi |
| UPDATE KONV SET KBETR (ZNOVA_OB_KONV_FIX_2014) | nessun successore di scrittura letto | gap |

### KONP / A004 (ZNOVA_OB_EDI, obsoleto) → I_SLSPRCGCONDITIONRECORD (C1=RELEASED)
Campi usati: KONP-KNUMH, KONP-KBETR, A004-MATNR/KSCHL/DATBI/KNUMH. La vista I_SLSPRCGCONDITIONRECORD (151 righe lette) è un condition record; la mappa campo per campo non è stata completata (A004 non ha successore in API_STATE: C1=NOT_RELEASED). gap: da fare se l'oggetto resta (è in ZNOVA_OBSOLETE, candidato al ritiro).

## Evidenze mancanti (package ZNOVA_OBSOLETE)

- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): non verificate (nessuna app standard confermata dal ricercatore per questo package); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
