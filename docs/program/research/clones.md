# Clonazione di oggetti SAP (cloneOf / cloneSimilarity) — S4H, letto 2026-12-12

Metodo: i sorgenti di programmi, classi e gruppi di funzioni ZNOVA* sono stati letti (SAPRead) e cercati per indizi di copia (commenti «copy of», nomi di report standard, include SAP, strutture tipiche RF*/RM*/RV*/SAPM*). Nessun sorgente dichiara un originale SAP; le intestazioni citano il team e il ticket Acme (es. «consulting team», «helpdesk request 4711»). Per verifica oggettiva sono stati letti 7 report SAP candidati per somiglianza funzionale e confrontati riga per riga (righe significative normalizzate, senza commenti né spazi) con i report Z corrispondenti.

| Oggetto Z | Originale SAP candidato (letto) | Righe Z significative | Righe Z presenti nell'originale | cloneOf | cloneSimilarity |
|---|---|---|---|---|---|
| PROG ZNOVA_FI_OPEN_ITEMS | PROG RFITEMGL (1325 righe) | 17 | 2 (12%: solo START-OF-SELECTION, ENDLOOP) | — | 0 (nessuna copia: 12% sono righe generiche) |
| PROG ZNOVA_FI_VENDOR_AGING | PROG RFKOPR00 (3726 righe) | 33 | 4 (12%, solo costrutti generici) | — | 0 |
| PROG ZNOVA_FI_DOC_REPORT | PROG RFBELJ00 (3161 righe) | 24 | 3 (13%) | — | 0 |
| PROG ZNOVA_MM_GOODS_MVT_LIST | PROG RM07DOCS (7382 righe) | 18 | 2 (11%) | — | 0 |
| PROG ZNOVA_SD_CREDIT_CHECK | PROG RVKRED77 (42 righe) | 15 | 0 | — | 0 |
| PROG ZNOVA_MM_INVENTORY_LIST | PROG RM07MLBS (6180 righe) | 16 | 2 (13%) | — | 0 |
| PROG ZNOVA_FI_DUNNING_NOTES | PROG RFFMS200 (1737 righe) | 25 | 4 (16%, solo ENDFORM/ENDLOOP) | — | 0 |

Esito: nessun oggetto del perimetro risulta clonato da un oggetto SAP (cloneOf vuoto, cloneSimilarity 0 per tutti). Limiti: il confronto copre solo i 7 originali candidati scelti per somiglianza funzionale; non esiste un modo di risalire all'originale da un nome (la ricerca testuale nel sorgente non è supportata dal backend, SADT_REST 020). Un tentativo con un ulteriore candidato (SDORDERSTATUS) ha dato 404 (oggetto inesistente). Per classi, interfacce, gruppi di funzioni e DDIC Z non si sono trovati indizi di copia; rimane «non verificato» che un oggetto sia stato copiato e poi riscritto del tutto.
