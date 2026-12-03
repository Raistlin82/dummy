# Il dossier del ritiro

Va in `docs/program/retirement.md`. Serve a chi conferma (una persona nel configuratore) e al Referente funzionale.
Una scheda per oggetto principale; le parti (include, transazioni) stanno nella scheda del principale.

## In testa

| Voce | Cosa |
|---|---|
| Programma e sistema | ID del programma, sistema SAP |
| Dati usati | Ogni export con data e periodo coperto; refresh; export mancanti |
| Finestra osservata | Da – a, in mesi; se sotto 12, chi l'ha accettata e perché (oggi) |
| Riepilogo | Quanti candidati, quanti `INDETERMINATE` lasciati fuori e perché |

## La scheda di un oggetto

| Voce | Cosa |
|---|---|
| Oggetto | Tipo e nome TADIR, package, parti |
| A cosa serve | In parole del processo: transazione, report, interfaccia, chi lo usava |
| Classe d'uso (oggi) | `UNUSED`, `LIKELY_UNUSED` o `REMOVE` del dossier, con il motivo |
| Likelihood (obiettivo) | Il numero, la fascia, i gruppi che pesano di più, l'affidabilità, le protezioni, i segnali non determinati |
| Uso | Ultimo uso noto, esecuzioni nella finestra, buchi del log SUSG |
| Canali | Transazioni e ruoli, job (anche annuali), varianti |
| Chiamanti ed esposizione | Where-used statici, chiamate dinamiche possibili, RFC, OData, IDoc, BAdI |
| Cosa manca per esserne certi | Gli export assenti, i limiti della sezione 4 di SKILL.md |
| Quarantena proposta | Package di ritiro, transazioni da bloccare, job da togliere, durata |
| Come si torna indietro | Package di prima, blocchi e job da rimettere (con la pianificazione), change request |
| Decisione | Vuota: la scrive il configuratore (chi e quando) |

## Esempio di spiegazione per il Referente funzionale

> **ZFI_RICONC_BANCHE** (transazione ZFIRB, report di riconciliazione delle banche).
> Nei 14 mesi osservati non risulta eseguita, né a mano né da un job. Nessun altro programma la chiama.
> È candidata perché non risulta usata e non ha canali attivi.
> In quarantena resta nel sistema, ma la transazione ZFIRB non parte più per 90 giorni; se serve, si sblocca e si
> rimette com'era.
> **Domanda**: la riconciliazione si fa ancora con questo report, magari a fine anno o per un audit?

Niente gergo (SCMON, TADIR, where-used) nella spiegazione: quello sta nella scheda.
