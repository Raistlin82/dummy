# Fonti

Lette il 2026-11-02.

| Argomento | Fonte | Cosa se ne prende |
|---|---|---|
| Nomi dei file e namespace | abapGit docs, [Namespaces](https://docs.abapgit.org/user-guide/reference/namespaces.html) e [Folders & Files](https://docs.abapgit.org/user-guide/reference/folders-filenames.html) (repository abapGit/docs.abapgit.org, commit b215636, 2026-10-28) | `/FOOBAR/REPORT` → `#foobar#report.prog.abap`; il namespace in `#foobar#.nspc.xml` con la chiave di riparazione (non la chiave di sviluppo); namespace da creare in SE03 se non si fa il pull del file NSPC; `package.devc.xml` senza nome del pacchetto; il pacchetto radice deve essere nel namespace; pacchetti di 30 caratteri al massimo |
| Folder logic | abapGit docs, [Repository Settings › Folder Logic](https://docs.abapgit.org/user-guide/repo-settings/dot-abapgit.html#folder-logic) | `PREFIX` (nome del padre come prefisso), `FULL` (qualsiasi nome, la cartella è il pacchetto), `MIXED`; `STARTING_FOLDER`; lista di file da ignorare con pattern come `*#namespc#cl_test.*` |
| Limiti dei nomi DDIC | ABAP Keyword Documentation: [ABENDDIC_TYPES_NAMES](https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENDDIC_TYPES_NAMES.html), [ABENDDIC_DBTAB_NAMES](https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENDDIC_DBTAB_NAMES.html), [ABENDDIC_VIEW_NAMES](https://help.sap.com/doc/abapdocu_latest_index_htm/latest/en-US/ABENDDIC_VIEW_NAMES.html) | tipi DDIC (data element, strutture, table type) al massimo 30 caratteri con prefisso di namespace ammesso; tabelle di database e viste DDIC al massimo 16 |

Non verificati in un documento (colonna `limit_source` = `system`): classi e interfacce 30, programmi 40, gruppi di funzioni 26, moduli funzione 30, message class 20, oggetti di autorizzazione e campi di autorizzazione 10, oggetti di numerazione 10, oggetti di blocco 16, service binding 26, transazioni 20. Sono i limiti che il Workbench applica: quando un nome è vicino al limite, prova a creare l'oggetto sul sistema prima di fissare la tabella.
