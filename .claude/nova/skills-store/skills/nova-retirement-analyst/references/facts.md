# I fatti, fonte per fonte

La produzione non si collega mai: ogni dato arriva da Basis (snapshot o export) o, dove il cliente lo espone, dal
gateway (DM21 di [wolf/35](../../../docs/wolf/35-decommissioning.md)). Se ci sono tutti e due vale il più recente.
Per ogni dato scrivi in `docs/program/usage.md`: chi l'ha dato, la data dell'export, il periodo coperto.

## Uso: SCMON e SUSG

| Punto | Cosa sapere | Fonte |
|---|---|---|
| SCMON | L'ABAP Call Monitor registra quali programmi o procedure ABAP sono usati da quali applicazioni (transazioni, programmi) o servizi | SAP Help, Usage Data Collection |
| SUSG | Raccoglie ogni notte i dati nuovi di SCMON e li aggrega nelle sue tabelle; job `SUSG_COLLECT_FROM_SCMON` alle 2.30 | SAP Help, Aggregating Usage Data |
| Buchi | Se il job salta, recupera al massimo i 7 giorni precedenti (default di SCMON); il log di SUSG dice quando i dati non sono stati aggregati o sono stati cancellati | SAP Help, Aggregating Usage Data |
| Spegnere SUSG | Ferma l'aggregazione, non SCMON | SAP Help, Aggregating Usage Data |
| Snapshot | Fotografia dei dati già aggregati, da quando l'aggregazione è attiva fino a ieri; si trasferisce come file o via RFC verso il sistema di destinazione | SAP Help, Transferring Usage Data Between Systems |
| Release senza SCMON | `/SDF/SCMON` (nota SAP 2679723, citata nel passo `CC_USAGE_SETUP`) | Da verificare |

Cosa chiedere a Basis: il log di SUSG del periodo (i buchi diventano limiti nel dossier), la data di attivazione,
lo snapshot con il periodo.

## Carico: ST03N

Il Workload Monitor (ST03N) ha il profilo delle transazioni (anche per package) e i profili RFC (per transazione,
modulo funzione o destinazione). È un indizio di uso di una transazione o di un RFC, utile anche ad A-17 (prestazioni).
Non è nella lista di DM21: va nel dossier come nota, non nel punteggio. La durata di conservazione dei dati di ST03N
dipende dal sistema: chiedila a Basis.

## Job: SM37

Storico dei job eseguiti e job pianificati, con programma, variante, utente e periodicità. Un job annuale o
trimestrale fuori dalla finestra è il caso classico di falso «non usato». Quanto storico resta dipende dalla pulizia dei
job del sistema: chiedi a Basis quanto è lungo e scrivilo come finestra dei job.

## Transazioni: SM01 e ruoli

- Il blocco di una transazione ferma l'avvio a tutti, a prescindere dalle autorizzazioni; chi la chiama riceve un
  messaggio con il motivo. SAP lo prevede proprio per un'applicazione obsoleta non ancora tolta dal sistema.
- SM01_CUS è il blocco locale (customizing, per mandante o per tutti dal mandante 000, registrato nel trasporto del
  customizing indipendente dal mandante). SM01_DEV dovrebbe essere il blocco globale (da verificare, vedi le fonti); Nova usa SM01_DEV (passo
  `CC_RETIRE_QUARANTINE`) e lo fa una persona in SAP GUI.
- I cambi di stato del blocco si possono registrare nel Security Audit Log (eventi AUP e AUQ); il report
  RSAUDITC_BCE elenca i blocchi.
- Ruoli di produzione con le transazioni: una transazione assente dai ruoli attivi, o solo su utenze tecniche o
  SAP_ALL, è un segnale di canali.

## Esposizione e chiamanti

- RFC remoto, OData o RAP, SOAP, IDoc, PI/PO o CPI, BAdI o exit attivo: protezione −30 nel modello (sezione 4.4 di
  wolf/35); oggi va tra le evidenze di `CC_RETIRE_CANDIDATES` («chiamate RFC e job»).
- Where-used con Nova ARC-1 nel sistema di sviluppo. Le chiamate dinamiche (nome in una variabile, `SUBMIT` o
  `CALL FUNCTION` dinamici) non si vedono: scrivile tra «cosa manca».
- Un chiamante statico tra gli oggetti che restano blocca la quarantena (DM31, come R15 nelle wave).

## Gli altri dati di DM21

Varianti dei report, numero di record delle tabelle Z (e la prova usata, DM19), trasporti arrivati in PRD (un oggetto
mai arrivato in PRD è un caso a parte, DM18), data dell'ultimo refresh o copia di client.
