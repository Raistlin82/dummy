# Pattern: da clienti e fornitori al Business Partner

Ogni pattern ha un codice, che va nella colonna *Pattern* di `docs/business-partner.md`. I nomi segnati *da
verificare* non vengono dalle fonti verificate di `sources.md`: prima di usarli controlla con Nova ARC-1 che esistano
nel sistema e, per il Clean Core, che siano rilasciati.

| Codice | Oggi | Adeguamento (conversione) | Clean Core (livello A) |
|---|---|---|---|
| BP-01 | Batch input (`CALL TRANSACTION` o BDC) su XD01/XD02, FD01/FD02, VD01/VD02 per i clienti | Creazione e modifica dal Business Partner con l'API di manutenzione del Business Partner del sistema (*da verificare*: la classe di manutenzione del Business Partner con i dati CVI di cliente e fornitore) | API rilasciata: BO interface RAP del Business Partner con EML (*da verificare* il nome sul sistema), oppure il servizio `API_BUSINESS_PARTNER` da un'app side-by-side |
| BP-02 | Batch input su XK01/XK02, FK01/FK02, MK01/MK02 per i fornitori | Come BP-01, con i dati del fornitore | Come BP-01 |
| BP-03 | `UPDATE`, `INSERT`, `MODIFY`, `DELETE` su KNA1, KNB1, KNVV, LFA1, LFB1, LFM1 e tabelle collegate | Mai diretto: la modifica passa da BP-01 o BP-02 | Come BP-01 |
| BP-04 | BAPI e moduli funzione di cliente e fornitore che scrivono (creazione, modifica) | Se il sistema li mantiene e la CVI li sincronizza, restano con una nota; altrimenti BP-01 o BP-02. Verifica sul sistema e nella nota dell'elemento di semplificazione | API rilasciate come BP-01 |
| BP-05 | `SELECT` su KNA1, LFA1 e tabelle collegate | Restano: le tabelle ci sono e la CVI le tiene allineate | Viste CDS rilasciate del cliente, del fornitore e del Business Partner (*da verificare* i nomi e lo stato di rilascio sul sistema) |
| BP-06 | Append e include custom su KNA1, LFA1 e tabelle collegate | I campi restano sul cliente o fornitore; per mantenerli dal Business Partner servono il mapping CVI dei campi custom e la schermata nel Business Partner (decide il responsabile funzionale) | Campi custom key user nell'app Custom Fields and Logic, sui contesti del Business Partner, del cliente e del fornitore |
| BP-07 | Exit e BAdI di schermata delle transazioni XD e XK | Le schermate XD e XK non si usano più: il campo va nel Business Partner (BP-06) | Come BP-06 |
| BP-08 | Interfacce in entrata che creano clienti e fornitori (IDoc, RFC, file) | Il codice dell'interfaccia passa da BP-01 o BP-02; tracciato invariato verso il partner | `API_BUSINESS_PARTNER` o un'API rilasciata, con l'integrazione rifatta (skill `eas-sap-abap-integration`, `clean-core-integration`) |
| BP-09 | Numero del cliente o del fornitore usato come chiave nel codice custom | Resta: cliente e fornitore mantengono il loro numero; dove serve il Business Partner, leggi il legame cliente-Business Partner o fornitore-Business Partner della CVI | Il legame dalle viste CDS rilasciate (*da verificare*) |

## Note per pattern

- **BP-01, BP-02.** Il Business Partner si crea con i suoi ruoli (cliente, fornitore, e i ruoli di società e di
  organizzazione commerciale o d'acquisto): quali ruoli e quale raggruppamento sono customizing del responsabile
  funzionale, non vanno scritti a mano nel codice senza la sua indicazione.
- **`API_BUSINESS_PARTNER`** (verificato): servizio OData A2X per creare, leggere e cambiare Business Partner, cliente e
  fornitore con le loro parti (società, organizzazione commerciale e d'acquisto, banche, indirizzi, ruoli). Il cliente e
  il fornitore come entità si leggono e si cambiano, non si creano: si creano dal Business Partner con il ruolo. Non
  mantiene i ruoli Employee (BUP003), Freelancer (BBP010) e Service Performer (BBP005).
- **BP-06 Clean Core** (verificato): con l'app Custom Fields and Logic si estendono le entità del servizio scegliendo il
  contesto di business (Business Partner Core View, Customer Core View, Customer Sales Core, Customer company code core,
  Supplier Core View, Supplier Company Code Core, Supplier Purchasing Org Core).
