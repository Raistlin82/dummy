# Letture rifiutate — passo CC_PERIMETER (sistema S4H)

Letture fatte con Nova ARC-1 (SAPRead) dalla copia del Lead A-01. Nessuna è stata riprovata con un altro strumento o un'altra tabella.

| # | Lettura | Chiamata | Testo esatto del rifiuto |
|---|---|---|---|
| 1 | Tabella TRNSPACE (spazi dei nomi registrati) | SAPRead type=TABLE_CONTENTS name=TRNSPACE | Insufficient scope: 'data' required for SAPRead(type="TABLE_CONTENTS"). Your scopes: [git, read, transports, write] |
| 2 | Tabella TFRM (routine VOFM, GRPNO >= 600) | SAPRead type=TABLE_QUERY name=TFRM | Insufficient scope: 'data' required for SAPRead(type="TABLE_QUERY"). Your scopes: [git, read, transports, write] |
| 3 | Tabella T80D (form pool exit validazione/sostituzione) | SAPRead type=TABLE_CONTENTS name=T80D | Insufficient scope: 'data' required for SAPRead(type="TABLE_CONTENTS"). Your scopes: [git, read, transports, write] |
| 4 | Tabella SWETYPECOU (collegamenti workflow-eventi, OBJTYPE LIKE 'Z%') | SAPRead type=TABLE_QUERY name=SWETYPECOU | Insufficient scope: 'data' required for SAPRead(type="TABLE_QUERY"). Your scopes: [git, read, transports, write] |
| 5 | Tabella T77S0 (gruppo PLOGI) | SAPRead type=TABLE_QUERY name=T77S0 | Insufficient scope: 'data' required for SAPRead(type="TABLE_QUERY"). Your scopes: [git, read, transports, write] |

Conseguenza: il contenuto di queste tabelle è «non controllato». Per leggerlo serve l'ambito (scope) 'data' sulla connessione Nova ARC-1, che solo una persona può concedere.
