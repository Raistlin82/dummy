# CR_DISCOVER — risposta di nova-researcher (3/3, concetti e regole)

Thread sthr_01MVZc976AHN5NLdxMpNxWH6 · letture del 2026-12-10 · testo integrale della risposta, salvato dal Lead.

**Limiti di lettura:**
- Le note SAP su me.sap.com (3578329, 3627152, 3758771, 3752345, 3762392) non sono leggibili. Ne ho solo il testo come citato in blog SAP Community e in SAP Help.
- Il white paper «Clean core extensibility» (sap.com/documents/2024/09/20aece06-…) non è stato aperto. Le definizioni che seguono vengono dal blog SAP che lo riassume.
- Il PDF SAP Custom Code Migration Guide (help.sap.com, 2025.000) è stato rifiutato dal fetch (url_not_allowed). Ho usato lo snippet di ricerca. Non ritento.
- Il blog SAP ATC è stato letto dal documento completo recuperato con sap_docs.fetch; il fetch diretto web era stato rifiutato.
- Il llms.txt e building-apps.md di abap2UI5 non sono stati aperti (URL non ammesso nel contesto).

## 1. Clean core level A/B/C/D
Risposta (letta):
- A: sviluppo cloud e uso di API rilasciate. Sono le estensioni on-stack in ABAP Cloud, oppure side-by-side con SAP BTP (ABAP Cloud, CAP, low-code).
- B: codice classico conforme alle raccomandazioni SAP, cioè le classic APIs (framework e reuse services SAP raccomandati).
- C: estensioni che non possono essere qualificate B perché usano oggetti SAP interni arbitrari. Sono «conditional clean core» se si eseguono controlli pre-upgrade con il changelog degli oggetti SAP.
- D: non clean core. Include modifiche, uso di oggetti non raccomandati, enhancement implicite.
Fonti:
- community.sap.com, blog «ABAP Extensibility Guide – Clean Core for SAP S/4HANA Cloud – August 2025 Update», ba-p/14175399, pubblicato 12/08/2025.
- help.sap.com, SAP Cloud ALM «Extensibility», loio eaa61d6ae6744ccdb0d18820fb8998c9. Tabella: A = Clean Core; B = classic SAP API; C = Conditional Clean Core; D = Not Clean Core. Dice che per la classificazione si usano le API classiche e la nota 3578329.
Per A on-premise: l'ATC di riferimento è la variante ABAP_CLEAN_CORE_DEVELOPMENT, disponibile in SAP S/4HANA 2025 FPS01 on-premise o private cloud (blog ATC). La versione linguistica è «ABAP for Cloud Development» (help.sap.com/doc/abapdocu_latest_index_htm, ABENABAP_LANGUAGE_VERSIONS, letto 2026-12-10).
Deduzione: un oggetto in ABAP for Cloud Development con solo API rilasciate è un candidato A; la conformità va verificata con l'ATC. Il «tier» non è definito nelle fonti lette.

## 2. Note 3578329 e 3627152
- 3578329: raccomandazioni SAP per tecnologie classiche, reuse services e framework applicativi nello sviluppo classico; le classic API si basano su questa nota. Fonte: community.sap.com ATC blog, ba-p/14186130, pubblicato 26/08/2025, letto 2026-12-10. Titolo esatto non letto.
- 3627152: indicata per aggiornamenti e bugfix dei clean core checks, con i Note Analyzer file per verificare le note raccomandate. Il blog non dice che lo stato della 3627152 cambi i risultati della variante. Deduzione: una nota mancante può lasciare fuori aggiornamenti dei check. Da verificare.
- Classic API: file objectClassifications_SAP.json (GitHub SAP/abap-atc-cr-cv-s4hc); senza internet si carica con SYCM_API_CLASSIFICATION_MANAGR (stesso blog).
- Changelog: nota 3693326 (download del Simplification Database), nota 3758771 (changelog nel check Usage of APIs). Fonte: community.sap.com ba-p/14509473, pubblicato 23/10/2026. Il changelog copre solo cancellazioni per classi, interfacce, FM e CDS view tra 2023 e 2025.

## 3. Variante ABAP_CLEAN_CORE_DEVELOPMENT e check «Usage of APIs»
Fonte: community.sap.com ATC blog, ba-p/14186130, letto 2026-12-10.
- Variante su ATC on SAP BTP o su S/4HANA ≥ 2025 FPS01; su 2023/2025 senza FPS01 si aggiungono i check alla variante standard (2023: nota 3565942).
- Check raccomandati: Allowed SAP enhancement technologies, Usage of APIs, Search for customer modifications (nota 3679781), Critical statements.
- Mappa «Usage of APIs»: API rilasciata → nessun finding; Classic API → info; API non classificata (interna) → warning; «No API» con successore → error con il successore; lettura di tabelle DDIC → warning; scrittura → error; tipi DDIC non controllati.
- Priorità per messaggio non elencate; la mappa verso A/B/C/D rimanda al cap. 5.1.2 della ABAP Extensibility Guide (non letto). Deduzione: info→B, warning→C o D da verificare, error→D.
- Quick fix: nota 3752345 (richiede 3762392), solo SELECT diretti su tabelle standard con CDS successore e tutti i campi mappabili.
- Esistono ATC exemptions e baseline (cap. 5.1.3, non letto).

## 4. abap2UI5
- Framework per app UI5 interamente in ABAP; un'app è una classe ABAP. Fonte: github.com/abap2UI5/abap2UI5 (README, snippet), letto 2026-12-10.
- Licenza MIT secondo il README (non letto il file LICENSE). Compatibilità dichiarata «ABAP NW 7.02 to ABAP Cloud».
- Installazione con abapGit non verificata; abapGit è open source senza supporto SAP e va approvato dall'amministratore (help.sap.com BTP «Install and Set Up abapGit», letto 2026-12-10).
- Livello A su S/4HANA 2025 on-premise: non verificato; A solo se l'app usa solo API rilasciate in ABAP for Cloud Development, da controllare con ATC.

## 5. Ritiro del codice non usato senza SCMON/SUSG
- SAP Custom Code Migration Guide for SAP S/4HANA, 2025.000 (PDF 2025-10-08, help.sap.com, snippet): lo scope si basa su dati d'uso SUSG o Solution Manager 7.2 SP8+; SAP raccomanda di attivare SUSG in produzione.
- learning.sap.com «Practicing clean core extensibility…», «Collecting Usage Data for Custom Code» (snippet): SUSG aggrega i dati; l'app Custom Code Migration può generare il trasporto di cancellazione.
- SAP Help Cloud ALM «Extensibility»: KPI «unused objects» dai data collection tools (ritardo fino a 1,5 settimane).
- Deduzione: senza dati d'uso non c'è prova di non uso; il ritiro si decide con lo scope, non dall'assenza di dati.

## Punti da verificare
- Titoli e contenuto delle note 3578329 e 3627152 (me.sap.com).
- White paper completo (definizioni ufficiali, tier per A on-premise).
- Mappa messaggi ATC → livelli (cap. 5.1.2 ABAP Extensibility Guide).
- Installazione e licenza di abap2UI5 dal repository.
- Raccomandazione SAP sul ritiro senza dati d'uso (PDF Custom Code Migration).
