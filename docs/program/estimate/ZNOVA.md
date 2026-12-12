# Stima Clean Core — package ZNOVA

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

- Unità logiche definite (main nel package ZNOVA): **3** (oggetti membri: 13, di cui alcuni di altri package come indicato).
- Per livello di partenza delle unità: A 2, B 0, C 0, D 0, Unknown 1.
- Per strada: A_RETAIN 2, ANY_TO_RESEARCH 1.
- Il package ZNOVA_STR (struttura sopra ZNOVA, solo il package ZNOVA) è escluso come struttura. TABL ZNOVA_PRCACHE (package ZNOVA) è membro dell'unità ZNOVA_SD_PRICE_LIST (package ZNOVA_SD), non di un'unità ZNOVA.

## Unità logiche

| Unità | Oggetti | Livello oggi → raggiungibile | Strada | Stato registro | Decisioni comuni |
|---|---|---|---|---|---|
| ZCL_NOVA_LOGGER | 6 | A → A | A_RETAIN | NO_CHANGE | — |
| ZNOVA_MATNR18 | 6 | A → A (to_confirm) | A_RETAIN | NO_CHANGE (5 oggetti) · TO_ADAPT (TTYP ZNOVA_TT_MATKEY: conferma) | — |
| Z_CLEAN_CORE | 1 | Unknown → A (to_confirm) | ANY_TO_RESEARCH | — (nessuno stato) | D-NOVA-TOOLS |

## Oggetti: livello di partenza e raggiungibile

Livello di partenza dall'ATC Z_CLEAN_CORE (regola: Unknown = evidenza mancante, mai D). Gli include seguono il report padre (l'ATC del padre li copre). Raggiungibile: sempre A o B, tranne il ritiro.

| Tipo | Oggetto | Unità | Partenza | Raggiungibile | Note |
|---|---|---|---|---|---|
| CLAS | ZCL_NOVA_LOGGER | ZCL_NOVA_LOGGER | A | A |  |
| INTF | ZIF_NOVA_LOGGER | ZCL_NOVA_LOGGER | A | A |  |
| TABL | ZNOVA_RUNLOG | ZCL_NOVA_LOGGER | A | A |  |
| DTEL | ZNOVA_RUN_ID | ZCL_NOVA_LOGGER | A | A |  |
| DTEL | ZNOVA_RUN_STATUS | ZCL_NOVA_LOGGER | A | A |  |
| DOMA | ZNOVA_RUN_STATUS | ZCL_NOVA_LOGGER | A | A |  |
| TTYP | ZNOVA_TT_MATKEY | ZNOVA_MATNR18 | A (da confermare) | A | ATC non eseguito sul tipo TTYP (nessun risultato); livello derivato dalla definizione letta (rowType ZNOVA_S_MATKEY, misurata A): da confermare; stato TO_ADAPT |
| TABL | ZNOVA_S_MATKEY | ZNOVA_MATNR18 | A | A |  |
| DOMA | ZNOVA_MATNR18 | ZNOVA_MATNR18 | A | A |  |
| DTEL | ZNOVA_MATNR18 | ZNOVA_MATNR18 | A | A |  |
| DOMA | ZNOVA_DOC_KEY | ZNOVA_MATNR18 | A | A |  |
| DTEL | ZNOVA_DOC_KEY | ZNOVA_MATNR18 | A | A |  |
| CHKV | Z_CLEAN_CORE | Z_CLEAN_CORE | Unknown | A (da confermare) | ATC non eseguito (tipo CHKV non accettato) e oggetto non leggibile con SAPRead: nessuna evidenza |

## Simplification Item delle tabelle SAP usate nel package

Letti dal ricercatore il 12/12/2026 (researcher-CR_DISCOVER.md). Il PDF della lista 2025 (SIMPL_OP2025) **non è stato letto**: dove manca l'ID 2025 è scritto «non verificato». Nessun testo di nota è stato letto (me.sap.com non accessibile).

| Tabella | Simplification Item / tema | Nota | Link | Release e verifica | Data lettura |
|---|---|---|---|---|---|
| MARA | Field length extension MATNR 18 → 40 caratteri | nota non letta | https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/22bbe89ef68b4d0e98d05f0d56a7f6c8/8aecfa1ef4914cd1bb9b9da3c9b16dbf.html (Help 2025.002); Simplification List 2025 (snippet) | ID non verificato; lista 2025: https://help.sap.com/doc/0df2ffddebab40cf9338488b2f18dc41/2025.latest/en-US/SIMPL_OP2025.pdf (PDF non leggibile dal ricercatore) | 2026-12-12 |

## Unità: analisi, strada e alternative

### ZCL_NOVA_LOGGER

**Oggetti**: CLAS ZCL_NOVA_LOGGER; INTF ZIF_NOVA_LOGGER; TABL ZNOVA_RUNLOG; DTEL ZNOVA_RUN_ID; DTEL ZNOVA_RUN_STATUS; DOMA ZNOVA_RUN_STATUS

**Livello di partenza → raggiungibile**: A → A · **Strada**: A_RETAIN · **Impegno** (ipotesi, qualitativo): nessuno · **Rischio**: basso

**Che cosa fa** (dal sorgente letto): Registro delle esecuzioni del codice custom: la classe scrive (MODIFY) nella tabella ZNOVA_RUNLOG con un run id generato da CL_SYSTEM_UUID. Usato dal gruppo di funzioni ZNOVA_SD_EXIT (where-used statico).

**Touchpoint SAP e stato di rilascio** (fonte: SAPRead API_STATE sul sistema, release-states.md; dato proxy del ricercatore):

| Oggetto | API_STATE S4H | Dato dataset (proxy) | Esito |
|---|---|---|---|
| CLAS CL_SYSTEM_UUID | C1=RELEASED; C4=NOT_RELEASED | - | coerente / nessun conflitto rilevato |
| CLAS CX_UUID_ERROR | C1=RELEASED; C4=NOT_RELEASED | - | coerente / nessun conflitto rilevato |

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA.json; 0 finding Clean Core, 2 di altri check non conteggiati):

nessun finding Clean Core.

**Strada della DECISION_MATRIX e giustificazione**: Nessun finding Clean Core dell'ATC Z_CLEAN_CORE su tutti i membri (classe, interfaccia, tabella, elementi dati, dominio); gli unici SAP object usati (CL_SYSTEM_UUID, CX_UUID_ERROR) hanno C1=RELEASED su S4H. Allowed technology: ABAP SQL su tabella Z, nessun statement critico. Già al livello obiettivo (A): A_RETAIN, nessun intervento.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Mantenere (già A) (A_RETAIN) | Scelta: nessun intervento. |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto; dati d'uso non disponibili. Nessun punteggio. |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Non applicabili: oggetto già al livello obiettivo o di configurazione. |

**Gap (nessun dato inventato)**:
- Il livello A dei membri DDIC (tabella, elementi dati) deriva da «nessun finding ATC» con la variante Z_CLEAN_CORE (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT + check Clean Core): la prova che l'oggetto sia sviluppato con ABAP language version «ABAP for Cloud Development» non è stata letta (invariante 6: l'ATC da solo non basta per A on-stack incorporato).

### ZNOVA_MATNR18

**Oggetti**: TTYP ZNOVA_TT_MATKEY; TABL ZNOVA_S_MATKEY; DOMA ZNOVA_MATNR18; DTEL ZNOVA_MATNR18; DOMA ZNOVA_DOC_KEY; DTEL ZNOVA_DOC_KEY

**Livello di partenza → raggiungibile**: A → A (to_confirm) · **Strada**: A_RETAIN · **Impegno** (ipotesi, qualitativo): basso · **Rischio**: medio (troncamento dati, ipotesi)

**Che cosa fa** (dal sorgente letto): Tipi DDIC della chiave materiale «vecchio WMS»: material number a 18 caratteri (ZNOVA_MATNR18), chiave documento plant(4)+materiale (ZNOVA_DOC_KEY, CHAR 30), struttura ZNOVA_S_MATKEY e tipo tabella ZNOVA_TT_MATKEY. Usati da ZNOVA_PRCACHE, ZNOVA_MM_UTIL, ZCL_NOVA_MM_MATERIAL, ZNOVA_OB_UNUSED_RFC.

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA.json): ATC eseguito su 5 oggetti su 6 (0 finding Clean Core); **sul TTYP ZNOVA_TT_MATKEY l'ATC non è stato eseguito** (tipo non accettato): nessun risultato, non «0 finding».

**Strada della DECISION_MATRIX e giustificazione**: Domini, elementi dati e struttura: nessun finding Clean Core. Il TTYP ZNOVA_TT_MATKEY non è eseguibile con l'ATC (tipo non accettato): ATC non eseguito. Il livello di partenza dell'oggetto è dichiarato A «da confermare» solo perché la definizione letta (znova_tt_matkey.ttyp.txt: rowType ZNOVA_S_MATKEY) dipende da una sola struttura Z misurata A dall'ATC e da nessun altro oggetto; non è una misura. Stato registro dell'oggetto TO_ADAPT (conferma con ATC o lettura della language version), non NO_CHANGE. Rischio funzionale (non di livello Clean Core): MATNR in S/4HANA 2025 è a 40 caratteri (fonte del ricercatore: Simplification List 2025, snippet, Help 2025.002), i campi a 18 caratteri troncano i material number lunghi; non è un tema di vista ma va rivisto dove il dato lascia il sistema.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Mantenere (già A) (A_RETAIN) | Scelta: nessun intervento sui 5 oggetti misurati A; il TTYP resta da confermare (ATC non eseguito, TO_ADAPT). |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto; dati d'uso non disponibili. Nessun punteggio. |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Non applicabili: oggetto già al livello obiettivo o di configurazione. |

**Mappa campo per campo**: vedi la sezione «Mappa campo per campo» di questo file per MARA.

**Gap (nessun dato inventato)**:
- TTYP ZNOVA_TT_MATKEY: ATC non eseguito sul tipo; A «da confermare» derivato dalla definizione letta, non misurato.
- Uso reale dei campi a 18 caratteri con material number a 40 caratteri: non verificato.

### Z_CLEAN_CORE

**Oggetti**: CHKV Z_CLEAN_CORE

**Livello di partenza → raggiungibile**: Unknown (provisionalWorstKnownLevel nessuno) → A (to_confirm) · **Strada**: ANY_TO_RESEARCH · **Impegno** (ipotesi, qualitativo): nessuno · **Rischio**: basso

**Che cosa fa** (da docs/program/atc-variant.md; l'oggetto CHKV non è stato letto): Variante di controllo ATC Clean Core del programma (copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con Usage of APIs, Allowed enhancement technologies, modifiche con «Only Business Modifications», Critical statements), preparata dal Basis (docs/program/atc-variant.md). È configurazione di governance, non codice applicativo.

**Rilievi ATC Z_CLEAN_CORE** (output originale: docs/program/research/atc-ZNOVA.json): **ATC non eseguito** sull'oggetto (tipo CHKV non accettato dall'ATC): nessun risultato, non «0 finding».

**Strada della DECISION_MATRIX e giustificazione**: Il tipo CHKV non è leggibile con SAPRead e l'ATC non lo accetta (ATC non eseguito): nessuna evidenza di livello, quindi Unknown (non D). Non usa API SAP in codice ABAP: nessun refactoring da progettare; il livello raggiungibile è A (nessun touchpoint) ma da confermare con la lettura dell'oggetto. Strada ANY_TO_RESEARCH perché l'evidenza richiesta dalla matrice manca; non è una decisione di refactoring.

**Alternative valide e perché non sono la prima**:

| Alternativa | Esito |
|---|---|
| Back to standard (STANDARD_FIRST) | Non selezionata: nessuna funzione SAP standard verificata che copra il bisogno con parità approvata (il «back to standard» senza una funzione verificata non si scrive: «non verificato»; fonte: ricerca del ricercatore fino alla settima tornata). In due tempi: prima si adotta lo standard, poi il codice custom va al decommissioning. |
| Mantenere (già A) (A_RETAIN) | — |
| Ritiro (ANY_TO_REMOVED) | Nessun segnale di non uso letto; dati d'uso non disponibili. Nessun punteggio. |
| Side-by-side BTP / ibrido / wrapper / Key User (SIDE_BY_SIDE) | Non valutate: oggetto di configurazione ATC del Basis, livello di partenza Unknown (ATC non eseguito, oggetto non letto). |

**Gap (nessun dato inventato)**:
- Oggetto CHKV non letto (tipo non supportato da SAPRead) e ATC non eseguito: contenuto e check list effettivi non verificati rispetto a atc-variant.md; nessuna misura del livello.

**Decisioni comuni** (docs/program/decisions.json): D-NOVA-TOOLS — strumenti del pilota Nova e controllo ATC. Un'unità che aspetta solo queste decisioni va in wave dopo di esse.

**Caso singolo**: Non è codice da adeguare: oggetto di configurazione ATC del Basis, non leggibile con gli strumenti del passo.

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

## Evidenze mancanti (package ZNOVA)

- ATC non eseguito sui 3 TTYP (ZNOVA_TT_MATKEY, ZNOVA_TT_ACCCR, ZNOVA_TT_ACCGL) e sul CHKV Z_CLEAN_CORE: nessun risultato (non «0 finding»).
- Dati d'uso reali (SCMON/SUSG non letti in questa analisi; docs/program/usage.md del 3/12/2026 li dice non attivi, senza fonte né strumento): nessun candidato al ritiro è provato; vale «segnale di non uso».
- Stato della nota SAP 3627152 sul sistema e testo delle note 3627152, 3578329, 3679781: non letti.
- Confronto con il Cloudification Repository della release esatta: dataset con release non dichiarata (proxy private_cloud/on_premise).
- Prova della language version «ABAP for Cloud Development» e del package ABAP Cloud di destinazione: non disponibili in simulazione (gate di piano).
- Funzioni SAP standard che coprano i bisogni («back to standard»): verificate solo in parte dal ricercatore (sesta e settima tornata: app F2217, F0717A, F2141, F0703A, F0701A; le altre non trovate o da verificare, vedi le singole unità); nessun back to standard senza conferma nella Fiori Apps Reference Library.
- Owner di business: non letto. Chiamanti esterni e dinamici: non visibili al where-used statico.
