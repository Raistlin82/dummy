---
description: Esegue i test di processo e la suite completa dello sviluppo, indaga ogni fallimento leggendo test e applicazione, corregge dove sta davvero l'errore e riesegue fino a zero rossi.
argument-hint: "[percorso o filtro dei test]"
---

Esegue i test dell'applicazione e li porta a zero fallimenti, correggendo l'applicazione o il test secondo dove sta
davvero l'errore.

Comando generico del toolkit NOVA, derivato da `test-run` di un prodotto CAP + Fiori elements: i comandi di test non
sono scritti qui, si misurano dal progetto.

## Argomento: $ARGUMENTS

Facoltativo: un percorso o un filtro (un file, una cartella, un nome di gruppo). Senza argomento: prima i test di
processo, poi la suite completa.

## Contesto — Fase 0, sempre

1. **Il dominio**: `.claude/nova/REQUEST.md` e, se c'è, `docs/specification.md`. Servono a giudicare se un
   comportamento è giusto.
2. **I comandi di test**, misurati:
   ```bash
   node -e "console.log(JSON.stringify(require('./package.json').scripts ?? {}, null, 1))" 2>/dev/null | grep -iE '"test|"check'
   git ls-files | grep -E '(^|/)(jest|vitest|mocha|playwright)\.config\.|\.mocharc|karma\.conf|ui5\.yaml$' | head
   ```
   Distingui i gruppi che il progetto ha (unitari, di processo, di integrazione, end-to-end) e quale script li lancia.
   Per lo stack `abap`: ABAP Unit sul package dello sviluppo con Nova ARC-1 (SAPDiagnose `unittest`), in sola lettura.

## Procedura

1. **Esegui** i test di processo (o quelli dell'argomento), con lo script misurato.
2. **Conta**: quanti verdi, quanti rossi, quanti saltati. Un test saltato non è verde: dillo.
3. **Per ogni rosso**:
   - leggi il codice del test **e** quello dell'applicazione coinvolto;
   - decidi se il problema è nel test o nell'applicazione;
   - nell'applicazione: correggi e documenta il difetto trovato, con un test che lo copre se non c'è;
   - nel test: correggi e spiega quale assunzione era sbagliata.
4. **Riesegui** fino a zero rossi.
5. **Suite completa**: `npm test`, o lo script che il progetto usa per tutto, per escludere regressioni.
6. **Riporta**: test / suite / tempo, difetti trovati nell'applicazione con `file:riga`, test corretti con il motivo.

## Regole

- **Mai assumere che l'applicazione sia corretta.** Ogni fallimento si indaga leggendo il test e il codice.
- **Ragiona da esperto del dominio** della richiesta.
- Un test instabile non è un test da ignorare: se passa e fallisce senza cambiare codice, trova la causa (dati
  condivisi, ordine, tempo, stato non ripulito) o dichiaralo come finding.
- Non disattivare, saltare o mettere in quarantena un test per avere il verde.
- Nel playbook NOVA, il passo di test si chiude con
  `node .claude/nova/install.mjs done <PASSO> --evidence "<comando>: <N verdi su N>"`.
