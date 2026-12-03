---
name: nova-namespace-move
description: "Rinomina ripetibile di un'intera soluzione abapGit in un namespace di partner (da Z/Y a /NS/), con uno script senza dipendenze: inventario degli oggetti e dei pacchetti, tabella dei nomi che rispetta i limiti di lunghezza di ogni tipo (tabelle 16, classi 30, gruppi di funzioni 26…), generatore che rinomina sorgenti, nomi di file e cartelle in una cartella nuova src-new e applica le patch post-rinomina, e controllo finale (nessun nome Z/Y residuo, lunghezze, patch applicate). Usala nel passo REFACTOR_EXECUTE quando una soluzione diventa un prodotto o un add-on con namespace registrato, quando l'utente chiede di portare oggetti Z in /NAMESPACE/, o per preparare FOLDER_LOGIC FULL e il file #ns#.nspc.xml di abapGit."
---

# Rinomina di una soluzione in un namespace

Quando una soluzione nata con nomi `Z`/`Y` diventa un prodotto (add-on di partner, AAK, SAP Store), ogni oggetto passa nel namespace registrato, per esempio `/KEY2/`. A mano non è ripetibile: centinaia di oggetti, limiti di lunghezza diversi per tipo, maiuscole e minuscole nei nomi CDS, include dei gruppi di funzioni, campi che hanno lo stesso nome di un data element. Lo script `scripts/namespace-move.mjs` (Node 22, nessuna dipendenza) fa il lavoro in quattro comandi, sempre dagli stessi file, così la rinomina si rifà da capo ogni volta che i sorgenti `Z` cambiano.

```
node <skill>/scripts/namespace-move.mjs inventory --src <repo> [--root-package ZFOO]
node <skill>/scripts/namespace-move.mjs table     --src <repo> --namespace /KEY2/ --out names.tsv [--root-package ZFOO]
node <skill>/scripts/namespace-move.mjs generate  --src <repo> --table names.tsv --out src-new [--patches patches/] [--root-package ZFOO]
node <skill>/scripts/namespace-move.mjs check     --src src-new --table names.tsv [--patches patches/]
```

`--src` è la radice del repository (con `.abapgit.xml`: lo script legge `STARTING_FOLDER` e `FOLDER_LOGIC`) o la cartella degli oggetti. abapGit non salva i nomi dei pacchetti: con folder logic `PREFIX` o `MIXED` servono il pacchetto radice (`--root-package`) per ricavarli; con `FULL` il nome della cartella è il nome del pacchetto. Tutti i comandi accettano `--json`. Uscita 0 se pulito, 1 con errori, 2 per un errore d'uso.

## 1. Inventario

`inventory` elenca gli oggetti dai nomi dei file abapGit (`<nome>.<tipo>.<parte>.<estensione>`, con `/` scritto `#`), più i moduli funzione di ogni gruppo (`FUNCNAME` nel `.fugr.xml`) e le viste SQL delle DDL source (`@AbapCatalog.sqlViewName`), con pacchetto, lunghezza e limite del tipo. Segnala i **nomi di oggetto che sono anche nomi di campo** di una tabella: il generatore non tocca i `FIELDNAME` delle tabelle, ma nel codice non distingue il campo dal data element, quindi quelle righe vanno corrette con una patch.

## 2. Tabella dei nomi

`table` scrive la proposta in TSV: `type, old, new, length, limit, limit_source, status, note`.

- il nome nuovo è il namespace più il vecchio senza `Z`/`Y` (e senza il trattino basso che segue): `ZCL_LIC_CHECK` → `/KEY2/CL_LIC_CHECK`, `Z_LIC_GET` → `/KEY2/LIC_GET`, `ZI_LicenseKey` → `/KEY2/I_LicenseKey`;
- oltre il limite del tipo il nome è accorciato (`SHORTENED`: togliendo vocali dai segmenti più lunghi, poi tagliando) e va rivisto; un doppione nello stesso spazio dei nomi riceve una cifra (`COLLISION`); un nome che non è Z/Y resta (`KEEP`);
- lo stesso nome vecchio con più tipi (DTEL e DOMA, DDLS e BDEF) ha un solo nome nuovo, nel limite più piccolo;
- `limit_source` dice da dove viene il limite: `docs` (ABAP Keyword Documentation: tipi DDIC 30, tabelle di database e viste DDIC 16), `abapGit` (pacchetti 30), `system` (il limite del Workbench, non riletto in un documento per questo script: verificalo sul sistema quando un nome ci arriva vicino).

Correggi solo la colonna `new` (anche in maiuscolo e minuscolo per i nomi CDS, per esempio `/KEY2/I_LicKey`), mai `old`; le righe che iniziano con `#` sono commenti. La tabella è un file del repository: la rinomina si rifà da lì.

## 3. Generatore e patch

`generate` copia la soluzione in `--out` (di default si usa `src-new`, accanto a `src`): rinomina i nomi della tabella nei sorgenti e nei metadati (rispettando il maiuscolo/minuscolo di ogni occorrenza), nei nomi dei file e, con folder logic **FULL**, nelle cartelle dei pacchetti; gli include dei gruppi di funzioni seguono il gruppo (`LZFGTOP` → `/KEY2/LFGTOP`, `SAPLZFG` → `/KEY2/SAPLFG`). `--out` si ricrea a ogni esecuzione; lo script rifiuta una cartella che contiene il sorgente, `.git` o `.abapgit.xml`.

Le **patch** sono le correzioni che la sostituzione meccanica non può fare (un campo che tiene il nome Z, un testo, una costante dinamica costruita a pezzi). Ogni `*.json` di `--patches`, in ordine di nome:

```json
{ "description": "il campo della tabella tiene il suo nome",
  "edits": [ { "file": "#key2#cl_lic_check.clas.abap", "find": "SELECT SINGLE /key2/lic_status FROM",
               "replace": "SELECT SINGLE zlic_status FROM", "count": 1 } ] }
```

`file` è il percorso sotto `--out` dopo la rinomina; `find` deve esserci esattamente `count` volte (default 1). Una patch già applicata si salta, una che non trova il testo fa fallire il comando: così una patch scaduta non passa in silenzio.

## 4. Controllo

`check` sul risultato: nessun nome vecchio della tabella nei contenuti, nei nomi dei file e delle cartelle; nessun oggetto o pacchetto fuori dal namespace; ogni nome entro il limite del tipo; tabella coerente (un solo namespace, nomi nuovi unici); patch applicate. I nomi Z/Y che non sono nella tabella sono un avviso: di solito una dipendenza da un oggetto fuori dalla soluzione (una classe di un altro team, un behavior pool che non è nel repository), da risolvere prima del rilascio. Un nome che una patch rimette apposta in un file non conta come residuo in quel file.

Esegui `check` a ogni generazione e mettilo nell'evidenza del passo.

## Configurazione di abapGit

- **`FOLDER_LOGIC` = `FULL`** in `.abapgit.xml`: i pacchetti in namespace non hanno il prefisso del padre, quindi `PREFIX` non li rappresenta; con `FULL` la cartella si chiama come il pacchetto (`/KEY2/LIC_CORE` → `#key2#lic_core`) e il repository si installa negli stessi pacchetti.
- **Oggetti nuovi in `src-new`**: il generato va in una cartella nuova (o in un repository nuovo) con `STARTING_FOLDER` su quella cartella; la `src` con i nomi Z resta la fonte finché la rinomina si rifà. Non sovrascrivere `src`.
- **`#<namespace>#.nspc.xml` in `.gitignore` per default**: abapGit serializza il namespace in quel file, con la chiave di licenza di riparazione. Tenerlo fuori da git vuol dire creare il namespace a mano prima del pull (SE03: namespace con ruolo C, chiave di riparazione, *modificabile*) e poi fare il pull degli oggetti; se il repository è privato e il team decide di versionarlo, scrivilo nella decisione.
- il pacchetto radice del repository deve essere nel namespace: abapGit rifiuta un repository con oggetti `/KEY2/` collegato a un pacchetto `Z`.

## Cosa non fa

Non crea il namespace né la chiave, non cambia gli oggetti sul sistema e non tocca i dati: il pull di `src-new` in un sistema con il namespace aperto lo fa abapGit. Non rinomina oggetti che non sono file del repository (un behavior pool o una classe di un'altra soluzione, testi di trasporto, contenuti di configurazione): `check` li fa vedere come avvisi.

Fonti in `references/sources.md`.
