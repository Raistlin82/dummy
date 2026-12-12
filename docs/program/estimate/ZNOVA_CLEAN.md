# Stima Clean Core — package ZNOVA_CLEAN

_Analisi Clean Core in simulazione (sola lettura) sul sistema S4H, fase discover/estimate. Letture del 12/12/2026. Fatti e fonti: docs/program/research/._

## Contesto e capacità

- **Sistema**: S4H, S/4HANA 2025 on-premise di sviluppo (SAP_BASIS 816, S4CORE 109), lettura in sola lettura con Nova ARC-1 (utente tecnico KEY2_DEV) il 12/12/2026. SID indicato dalla configurazione, non confermato dal sistema; kernel, mandante e lingua non letti (docs/program/system-info.md).
- **Landscape e release**: on-premise (rilevato dalla verifica del sistema). Per i livelli vale la release dell'analisi; i dati di rilascio del ricercatore sono del dataset SAP/abap-atc-cr-cv-s4hc (system_type on_premise e private_cloud come proxy), **release del dataset non dichiarata**: la corrispondenza con S4CORE 109 / SAP_BASIS 816 non è verificata.
- **Capacità ARC-1**: RAP/CDS sì, AMDP sì, HANA dedotta dai componenti (verifica diretta non riuscita), UI5/Fiori BSP sì, trasporti (CTS) sì ma in questa analisi nessuna chiamata di trasporto; abapGit no (servizio ICF non attivo), gCTS disattivata, repository UI5 e FLP disattivati; ricerca testuale nel sorgente non supportata (SADT_REST 020).
- **Variante ATC**: Z_CLEAN_CORE (cliente, copia di ABAP_CLOUD_DEVELOPMENT_DEFAULT con Usage of APIs, Allowed enhancement technologies, modifiche con «Only Business Modifications» nota 3679781, Critical statements; nota 3627152); 73 esecuzioni (un oggetto per volta) con variantSource=requested, complete=true, nessun troncamento. Predefinita di sistema ZABAP_CLOUD_DEVELOPMENT; variante indicata da system-info.md per lo sviluppo ABAP_CLEAN_CORE_DEVELOPMENT (non eseguita: Z_CLEAN_CORE è la variante preparata dal Basis per il programma, docs/program/atc-variant.md; la coincidenza dei finding fra le due varianti non è verificata); readiness S4HANA_READINESS_2025 presente (registrazione remota: azione di una persona, non eseguita). Stato della nota 3627152 sul sistema: non letto.
- **Package e trasporto**: simulazione in sola lettura: nessun package di destinazione, nessuna richiesta di trasporto. Layer: sviluppi locali (vuoto), SAP→CL5, ZS4H; rotte oltre il layer SAP non lette. SPDD/SPAU, sistema di controllo ATC centrale e note SAP collegate: non letti.
- **Owner**: autore di tutte le versioni lette KEY2_ADMIN (2026-11-20, «NOVA - Setup package», una sola revisione per oggetto: non è un segnale di non uso); owner di business: non letto.
- **Regole di livello**: A/B/C/D dall'ATC Z_CLEAN_CORE (prio 1=D, 2=C, 3=B, nessun finding Clean Core=A); Unknown è un'evidenza che manca, mai un D; l'unità prende il peggior livello noto dei suoi membri (Unknown se un membro di codice ha evidenza incompleta). Livello raggiungibile: A o B, mai C/D; il ritiro è una strada (ANY_TO_REMOVED), senza livello e senza punteggio.

## Stato del package

Il package ZNOVA_CLEAN (descrizione «Clean Test») è stato trovato da SAPSearch (packageName ZNOVA_CLEAN, «Clean Test»: docs/program/perimeter-raw/search-ZNOVA.json) e non compare nell'elenco diretto di ZNOVA (devc-ZNOVA.json: 5 package, 14 oggetti) ma la lettura diretta (SAPRead type DEVC, packageScope direct) **non ha restituito né oggetti né una prova di vuoto**: la risposta dice «SAP returned no package-tree evidence. The package may be empty, missing or inaccessible… this response cannot establish an empty package» (docs/program/research/devc-ZNOVA_CLEAN.json). **Non si può affermare che sia vuoto: non dimostrato vuoto.** Nessun altro strumento è stato tentato (una lettura rifiutata o inconcludente non si riprova con un altro strumento o un'altra tabella: regola del passo).

- Unità logiche: nessuna (0 oggetti nel registro).
- Contesto indiretto: il driver del pilota (ZCL_NOVA_USAGE_DRIVER) cita ZCL_NOVA_CC_PRODUCT_READER, _SALES_SUMMARY, _ORDER_ITEMS, _RANDOM_PICKER, _DATE_UTIL, _PRICE_CALC, _TEXT_UTIL (gruppo «livello A»): SAPSearch ZCL_NOVA_CC* e ZCX_NOVA* non ha trovato oggetti sul sistema. Non prova che il package sia vuoto.
- **Evidenza mancante**: contenuto reale del package ZNOVA_CLEAN. Per verificarlo serve una lettura che dia un albero del package o una conferma del Basis (nessuna chiamata TADIR in questo passo).
- Strada, livello e alternative: non applicabili (nessun oggetto). Se la lettura dovesse restituire oggetti, vanno aggiunti al perimetro e classificati.

ZNOVA_STR (package di struttura sopra ZNOVA, contiene solo il package ZNOVA) è escluso dall'analisi come struttura: nessun file di stima.
