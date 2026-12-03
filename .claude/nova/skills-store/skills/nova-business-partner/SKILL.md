---
name: nova-business-partner
description: "Codice custom che legge, crea o cambia clienti e fornitori in SAP S/4HANA, dove passano dal Business Partner con la Customer Vendor Integration (CVI): trova i punti di contatto (KNA1, LFA1 e le loro tabelle, batch input su XD/XK/FD/FK/MK/VD, BAPI e moduli funzione, append e exit di schermata), li classifica e li porta al Business Partner con il minimo per la conversione o con le API rilasciate per il Clean Core, verificando ogni API sul sistema con Nova ARC-1 prima di usarla; poi prova la sincronizzazione CVI con un cliente e un fornitore di prova e le code del Postprocessing Office (MDS_PPO2). Complementare: non è una tipologia, si accende in ogni sviluppo o wave che tocca clienti e fornitori (caratteristica BUSINESS_PARTNER, focus BUSINESS_PARTNER). Usala in CCW_BP, CC_BUSINESS_PARTNER e, quando lo sviluppo ha BUSINESS_PARTNER=YES, nei passi che scrivono o provano codice ABAP (ABAP_CHANGE, ABAP_IMPLEMENT, RAP_LOGIC, CUSTOM_CODE_ADAPT, CCW_MECHANICAL, CCW_MINIMAL, REGRESSION_TESTS, CCW_TEST)."
---

# Clienti e fornitori nel Business Partner

In SAP S/4HANA il Business Partner è l'unico punto di ingresso per clienti e fornitori: con la Customer Vendor
Integration (CVI, nota SAP 2265093) ogni cliente e ogni fornitore ha il suo Business Partner, e la CVI tiene
sincronizzati Business Partner, cliente (KNA1 e tabelle collegate) e fornitore (LFA1 e tabelle collegate). Il codice
custom che scrive clienti e fornitori «di lato», senza passare dal Business Partner, rompe questa sincronizzazione.

**Non è una tipologia di sviluppo.** Il Business Partner sta sempre dentro qualcos'altro: un report, un'interfaccia,
un BO RAP, un job, una wave di codice. Questa skill si aggiunge al lavoro della skill principale del passo: lei scrive
il codice del suo tema, tu ti assicuri che la parte su clienti e fornitori passi dal Business Partner.

## 1. Quando si accende

| Dove | Come |
|---|---|
| Sviluppo singolo con `BUSINESS_PARTNER=YES` | Le righe `?[BUSINESS_PARTNER=YES]` delle istruzioni dei passi che scrivono o provano codice, e il ruolo di sfidante |
| Wave con focus `BUSINESS_PARTNER` | Esecutrice di CCW_BP |
| Wave sul codice con `BUSINESS_PARTNER=YES` | Sfidante di CCW_MECHANICAL e CCW_MINIMAL, e la prova CVI in CCW_TEST |
| Programma con l'ambito `BUSINESS_PARTNER` | L'analisi CC_BUSINESS_PARTNER, in sola lettura |

## 2. Trovare i punti di contatto (sola lettura)

Con Nova ARC-1, sul perimetro dello sviluppo o della wave, cerca i punti di contatto di
[`references/touchpoints.json`](references/touchpoints.json) (where-used delle tabelle, dei moduli funzione e delle
transazioni; ricerca nel sorgente per `CALL TRANSACTION` e `BDC` sulle transazioni). Ogni punto va in
`docs/business-partner.md` con:

| Colonna | Valori |
|---|---|
| Oggetto | tipo e nome (PROG, CLAS, FUGR, …) |
| Punto | tabella, modulo funzione, transazione o exit |
| Classe | `READ` (lettura), `WRITE_DIRECT` (UPDATE, INSERT, MODIFY, DELETE su tabelle di clienti e fornitori), `BATCH_INPUT` (CALL TRANSACTION o BDC su XD, XK, FD, FK, MK, VD), `API_CLASSIC` (BAPI o modulo funzione di cliente e fornitore), `CUSTOM_FIELD` (append, include, exit di schermata) |
| Pattern | il codice del pattern di [`references/patterns.md`](references/patterns.md) |
| Decisione | chi decide, se serve una persona (§5) |

Una lettura (`READ`) in un adeguamento di solito resta com'è: le tabelle ci sono ancora. Le altre classi si adeguano.

## 3. Portare il codice al Business Partner

Segui il pattern di ogni punto in [`references/patterns.md`](references/patterns.md). Due profondità:

- **Adeguamento** (CC_S4_WAVE, CUSTOM_CODE_ADAPT, sviluppo classico): il minimo perché il codice giri con la CVI, cioè
  ogni scrittura passa dal Business Partner. Le letture restano.
- **Clean Core** (CC_REFACTOR_WAVE, ABAP Cloud, livello A): solo API rilasciate, sia per leggere sia per scrivere; i
  campi custom diventano campi custom key user.

### Ogni API si verifica sul sistema

Le API del Business Partner cambiano tra le release (1909, 2020, 2023, 2025) e tra le edizioni. Questa skill conosce i
pattern, il sistema dice cosa c'è: **prima di usare una classe, una BO interface, una vista CDS o un servizio**,
controlla con Nova ARC-1 che esista nel sistema e, per il Clean Core, che sia rilasciata (stato di rilascio e
successore). I nomi di [`references/patterns.md`](references/patterns.md) segnati *da verificare* non vanno mai usati
senza questo controllo; se non c'è, il punto va in `docs/business-partner.md` come *da decidere*, non si inventa
un'API.

### Mai

- Mai una scrittura diretta su KNA1, LFA1 o sulle loro tabelle, neppure «temporanea».
- Mai un batch input su XD01/XD02, XK01/XK02, FD01/FD02, FK01/FK02, MK01/MK02, VD01/VD02: con la CVI attiva
  clienti e fornitori si creano e si cambiano dal Business Partner.
- Mai una modifica del customizing del Business Partner (raggruppamenti, ruoli, intervalli di numerazione, mapping
  CVI dei campi standard): è del responsabile funzionale. Se il codice ne dipende, scrivilo in
  `docs/business-partner.md` e chiedi a lui.

## 4. Provare la sincronizzazione

Dopo le modifiche, nel sistema di sviluppo o di test (mai in produzione):

1. con il codice cambiato crea un cliente e un fornitore di prova, poi cambiali (un indirizzo, un dato di società o di
   organizzazione commerciale o d'acquisto);
2. leggi con Nova ARC-1 il Business Partner (BUT000) e il cliente (KNA1) o il fornitore (LFA1) collegati: i dati
   cambiati coincidono;
3. controlla che non ci siano ordini aperti nel Postprocessing Office per la componente AP-MD (transazione MDS_PPO2,
   processi CVI_01–CVI_04): un ordine aperto è un errore di sincronizzazione, con il motivo;
4. scrivi l'esito in `docs/business-partner.md` (Business Partner, cliente o fornitore, cosa hai cambiato, esito,
   ordini PPO).

Se il Postprocessing Office non è attivo nel sistema, scrivilo: senza, un errore di sincronizzazione può finire in un
dump (documentazione SAP del PPO). Attivarlo è del responsabile del sistema.

## 5. Cosa decide una persona

| Caso | Chi |
|---|---|
| Un campo custom nuovo sul Business Partner, o dove va un campo custom di oggi | Responsabile funzionale |
| Customizing del Business Partner e del mapping CVI | Responsabile funzionale |
| Un punto senza API disponibile nella release | Architetto tecnico (A-02) |
| Attivare il Postprocessing Office | Responsabile del sistema |

## 6. Output

- `docs/business-partner.md`: i punti di contatto con classe, pattern e decisione, e l'esito della prova CVI;
- il codice adeguato, sulla richiesta di trasporto dello sviluppo o della wave;
- le API usate, con lo stato di rilascio letto sul sistema.

Fonti in [`references/sources.md`](references/sources.md).
