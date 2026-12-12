# Challenge CC_CLIENT_REPORT (kpi-dashboard-design)

Revisione in sola lettura di client-report.md/json e dei 4 grafici. Nessuna istruzione trovata nei documenti.

## Rilievi

- **R1 · major · Fig. 1 levels.png** — Scala non omogenea: "Oggi" somma 76 oggetti (23 = ~460 px), "Obiettivo" somma 62 ed è stirato alla stessa larghezza (59 = ~1446 px). A 59 sembra 3x di A 23, ma è 2,6x; i 14 oggetti in ritiro non compaiono. Fix: stessa scala px/oggetto, segmento "Ritiro 14" nell'obiettivo (barre entrambe a 76).
- **R2 · major · Sintesi KPI / §3** — "29 → 62" senza denominatore: 62 su 76 sembra 82%, ma 14 oggetti sono in ritiro. Fix: "62 su 62 oggetti mantenuti (14 in ritiro)" e dare le percentuali.
- **R3 · major · Sintesi / §5 / §6** — Totali fasi 48 unità / 62 oggetti contro 52 / 76 nella sintesi: mancano 4 unità e 14 oggetti non spiegati. Inoltre "36 A, 2 B, 14 da confermare" (=52) usa 14 per unità, mentre il ritiro è 10 unità / 14 oggetti. Fix: riga "già conformi, nessun intervento" in §5; chiarire i "14".
- **R4 · major · Richiesta vs rapporto** — La richiesta parla di 63 oggetti, il rapporto di 76 (62 nelle fasi; ZNOVA_TOOLS 4 esclusi). Riconciliare e dichiarare in sintesi il perimetro (76 = 72 + 4 esclusi).
- **R5 · major · Sintesi** — Il costo manca: effort.cost è null, nessuna frase lo dice. Fix: scrivere "costo non calcolato: manca la tariffa" o inserirlo.
- **R6 · major · §5 / Fig. 3 / roadmap** — Ritiro (10 unità, 14 oggetti) a 0 giorni in entrambe le stime: sembra incluso ma è fuori stima. Fix: "non stimato (decommissioning)".
- **R7 · minor · Fig. 3** — Mancano fase Ritiro e totale (93,4–188,2 vs 35,5–70,7; risparmio 57,9–117,5), il KPI principale; gli intervalli sono una sola barra senza dire se min o max. Fix: barre da–a o riga Totale.
- **R8 · minor · Sintesi** — Risparmio solo in giorni: manca ~62% e che il 35% WOLF è un'ipotesi prudente non misurata (detto solo in §5/§10).
- **R9 · minor · Fig. 2 / §3** — "Codice obsoleto" ha barra vuota con "12": sembra un errore; 12 ≠ 14 oggetti in ritiro. Fix: segmento "Ritiro" nel grafico e colonna nella tabella; togliere dalla legenda C/D/? senza dati.
- **R10 · minor · Colori** — Verde A / rosso D confondibili per daltonici; le lettere nei segmenti aiutano, mantenerle.
- **R11 · minor · Fig. 4** — Larghezze non proporzionali a nulla e non dichiarate "non in scala"; titolo fase 1 a filo del bordo; fase 4 senza giorni.
- **R12 · minor · Sintesi** — 8 decisioni senza chi decide né cosa sbloccano (solo la prima è citata). Fix: mini tabella 8 righe.
- **R13 · minor · Tabella KPI** — 17 righe, alcune tecniche ("Prima scelta per opzione", "Casi vicini", "Raccomandazioni per strada"): per la direzione bastano i 5 KPI; spostare il resto in §2/§3.
- **R14 · minor · §8** — "I diagrammi AS-IS e TO-BE non ci sono ancora": dire che non sono stati generati in questa esecuzione e come ottenerli.
- **R15 · minor · Formato** — Il .md pesa 1,9 MB (~22.000 righe di schede), senza indice; liste "Unità coinvolte" lunghe e ripetute. Fix: indice con link, liste per area.
- **R16 · minor · Testo scritto a mano** — I numeri usano i segnaposto, nessuna incongruenza. Fissi nel testo: "Due unità vanno tenute d'occhio" e l'elenco dei temi delle decisioni: non seguono i dati se cambiano.

## Conteggi
blocker 0 · major 6 · minor 10 (totale 16)
