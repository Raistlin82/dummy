---
name: nova-rap-business-config
description: "BO RAP di Business Configuration per le tabelle di customizing degli sviluppi NOVA su ABAP (S/4HANA on-premise e Private Edition, Public Edition, BTP ABAP environment): l'oggetto SMBC che porta la tabella nell'app Custom Business Configurations (F4579), con il wizard Generate ABAP Repository Objects › Maintenance Object o scritto a mano (singleton con draft, API di trasporto mbc_cp_api su una richiesta di customizing, binding OData V4 UI, registrazione SMBC con mbc_cp_api=>business_configuration_api), le autorizzazioni (S_TABU_NAM, S_START sul service group) e i requisiti della tabella, compresi i campi ABP_* di una tabella esistente che non si può cambiare. Usala nei passi BC_MAINTENANCE_OBJECT e CUSTOMIZING_CHECK del playbook, quando un parametro diventa una tabella di customizing, quando una manutenzione SM30 va portata in ABAP Cloud, o quando l'utente chiede un'app per mantenere una tabella di configurazione con le richieste di trasporto."
---

# BO RAP di Business Configuration (SMBC)

In ABAP Cloud una tabella di customizing non si mantiene con SM30: la si espone con un **BO RAP con draft**, un **binding OData V4 UI** e un **oggetto di Business Configuration Maintenance** (tipo `SMBC`), che la porta nell'app **Custom Business Configurations** (F4579, «CUBCO»). L'app disegna da sé list report e object page; tu non scrivi una UI. Le modifiche dei valori vanno su una **richiesta di customizing**, che il BO valida e registra con l'API di trasporto `mbc_cp_api`.

Due strade, con lo stesso risultato:

| Strada | Quando | Chi la fa |
|---|---|---|
| **Wizard** *Generate ABAP Repository Objects › Business Configuration Management › Maintenance Object* | tabella nuova o che rispetta i requisiti (sotto); il default | **a mano in ADT**: Nova ARC-1 non esegue i generatori di ADT. Tu prepari le impostazioni esatte e dopo rileggi e verifichi con Nova ARC-1 |
| **Scritto a mano** | il wizard non c'è o non basta (più livelli, logica in più, oggetti che esistono già: il wizard non sovrascrive e non genera un sottoinsieme), o sviluppo solo con Nova ARC-1 | tu, con Nova ARC-1 (SAPWrite, SAPActivate); la registrazione SMBC con una classe che chiama l'API |

Le fonti, con versione e data di lettura, sono in `references/sources.md`. Per la release del target leggi la pagina SAP di quella release: i requisiti cambiano tra 2023 e le release cloud.

## 1. La tabella: requisiti e regola dei campi ABP_*

Requisiti della tabella di base (ABAP Platform 2023, pagina del wizard):

- campo client nella chiave; la tabella è client-dependent (tutto il modello dati deve esserlo);
- **delivery class C**;
- manutenzione dati consentita (`@AbapCatalog.dataMaintenance : #ALLOWED`; nelle release cloud anche `#RESTRICTED`);
- tabella di testo, se c'è: chiave lingua (`abap.lang`) e chiave esterna `#TEXT_KEY` che copre la chiave della tabella di base (lingua esclusa);
- software component del package di destinazione e del package della tabella modificabili.

**Regola sui campi `ABP_*` (chiude la voce D4 del 2026-10-31).** Nessuno dei due campi blocca il wizard, né nella 2023 né nelle release cloud:

| Campo (data element) | Se c'è | Se manca |
|---|---|---|
| `ABP_LASTCHANGE_TSTMPL` (tabella di base) | total ETag del BO | l'ETag complessivo lo gestisce la vista CDS `I_CstmBizConfignLastChgd` |
| `ABP_LOCINST_LASTCHANGE_TSTMPL` (ogni tabella) | controllo di concorrenza (ETag di istanza) | **niente controllo di concorrenza**: due utenti possono sovrascriversi |

La pagina 2023 elenca `ABP_LASTCHANGE_TSTMPL` tra i requisiti ma subito dopo dice cosa succede senza: lo tratti come raccomandato, non obbligatorio. Le fonti di community che lo dicono obbligatorio si riferiscono a release precedenti. Quindi:

- **tabella nuova**: aggiungi tutti e due i campi (`last_changed_at : abp_lastchange_tstmpl; local_last_changed_at : abp_locinst_lastchange_tstmpl;`);
- **tabella esistente che non si può cambiare** (modifica in place, tabella v1 con dati in produzione): niente campi nuovi. Il wizard funziona lo stesso; scrivi in `docs/bc/<oggetto>.md` che manca il controllo di concorrenza, e che l'ETag passa da `I_CstmBizConfignLastChgd`. Se la concorrenza serve, aggiungere i campi è una modifica della tabella con conversione: decide il responsabile tecnico, con il passo di import in place;
- **delivery class diversa da C o tabella client-independent**: niente SMBC. Proponi una tabella di customizing nuova con la migrazione dei valori, o lascia la manutenzione com'è e scrivilo come deviazione.

Su un sistema reale verifica la regola sulla release: la pagina del wizard della release del target (link in `references/sources.md`) e il wizard stesso, che segnala un requisito mancante nella prima schermata.

## 2. Con il wizard (in ADT)

Prepara per lo sviluppatore, in `docs/bc/<oggetto>.md`, le impostazioni esatte, poi chiedigli di eseguire il wizard (AskUserQuestion: *Fatto* · *Errore del wizard* · *Lo scrivi a mano*):

1. In ADT, menu contestuale sulla tabella › *Generate ABAP Repository Objects* › *Business Configuration Management* › *Maintenance Object*; package di destinazione (la versione di linguaggio degli oggetti generati è quella del package: ABAP for Cloud Development per il livello A).
2. *Configure Generator*: nomi degli oggetti secondo le convenzioni del progetto; tabelle e tabelle di testo del modello dati; opzioni dello scenario:
   - *Transport Selection*: **Manual with preselection** per un sistema di sviluppo con richieste di customizing (determina la richiesta all'Edit); **No Transport** solo per configurazioni da mantenere nel client di produzione;
   - *Enable Transport Selection Strip*: sì (default);
   - *Add Data Consistency Check*: sì, se la tabella ha domini a valori fissi o chiavi esterne con `screenCheck : true`;
   - *Add Copy Action*, *Add Deprecate Actions* (serve il campo `CONFIGDEPRECATIONCODE` con data element `CONFIG_DEPRECATION_CODE`) secondo la richiesta;
   - *BC Maintenance Object* e, se serve, *Transport Object* (oggetto di trasporto di tipo *Individual Transaction*; senza, le modifiche si registrano come TABU).
3. *Preview Generator Output*, richiesta di trasporto **workbench**, *Finish*.

Dopo: rileggi con Nova ARC-1 gli oggetti generati (SAPRead, SAPSearch nel package), controlla che il BO sia managed con draft, l'autorizzazione su `S_TABU_NAM` con il nome della vista CDS della tabella, l'API di trasporto nel salvataggio, il binding V4 UI; scrivi l'elenco in `docs/bc/<oggetto>.md`. ATC sul package (CLEAN_CORE_ATC).

## 3. Scritto a mano

Gli oggetti, nell'ordine, come li genera il wizard (prendi come modello un oggetto generato dallo stesso sistema, se c'è):

1. **Viste CDS**: una vista interfaccia per ogni tabella (`define view entity ZI_<Tab>`) e, per la tabella di testo, con l'associazione `_Text`; una **entità singleton** di root (`ZI_<Tab>_S`, «all entities») con un campo chiave fisso (`1 as SingletonID`), il massimo del timestamp per il total ETag (`max(last_changed_at) as LastChangedAtMax`, o da `I_CstmBizConfignLastChgd` senza il campo), un campo virtuale o transiente per la richiesta di trasporto scelta, e la composizione verso le entità della tabella. Le proiezioni `C_*` con le annotazioni UI, se servono più di quelle che l'app ricava.
2. **Albero del BO**: l'app supporta un albero alto al massimo 2 livelli, o 3 con root singleton con un solo figlio e l'opzione *skip root entity list report* (pagina *Business Configuration Maintenance Object*). Il modello «singleton → tabella → testo» sta in questo limite.
3. **Behavior definition** managed, con draft, `with additional save`, `lock master total etag` sul singleton, `authorization master ( global )` sul singleton e `authorization dependent` sui figli; sul singleton l'azione di scelta della richiesta con parametro `D_SelectCustomizingTransptReqP` (la vista astratta restituisce le richieste di customizing modificabili dell'utente con l'attributo `SAP_CUS_TRANSPORT_CATEGORY` = `MANUAL_CUST` o `DEFAULT_CUST`); su ogni entità una **validation on save** su create, update e delete; tabelle di draft per ogni entità.
4. **Behavior implementation**:
   - l'API di trasporto: `mbc_cp_api=>rap_tdat_cts( tdat_name = '<oggetto di trasporto>' table_entity_relations = VALUE #( ( entity = 'ZI_<Tab>' table = 'Z<TAB>' ) ( entity = 'ZI_<Tab>Text' table = 'Z<TAB>T' ) ) )`; senza oggetto di trasporto si registra come TABU;
   - nelle validation, `validate_changes` dell'API con la richiesta presa dal draft del singleton;
   - in `save_modified`, `record_changes` dell'API: le chiavi cambiate vanno sulla richiesta di customizing. Firme ed esempi nell'ABAP Doc dei due metodi sul sistema (`if_mbc_cp_rap_tdat_cts`), non a memoria;
   - autorizzazione globale con `AUTHORITY-CHECK OBJECT 'S_TABU_NAM'` sul nome della vista CDS della tabella (`ACTVT` 02 per la modifica, 03 per la lettura).
5. **Service definition** con il singleton e le entità, **service binding OData V4 - UI** (il BC object lo richiede: V4 UI con root con draft), pubblicato (on-premise e Private Edition: `/IWFND/V4_ADMIN`, service group; con Nova ARC-1 se lo pubblica, altrimenti a mano: GATEWAY_PUBLISH).
6. **Oggetto SMBC**: in ADT (*New › Business Configuration Maintenance Object*: binding, servizio, entity set di root, *skip root entity list report* per il singleton), oppure con una classe che chiama l'API, attivabile con Nova ARC-1 ed eseguita con F9 in ADT (o dal runner di classi di Nova ARC-1, se il fork lo ha):

   ```abap
   DATA(bc) = mbc_cp_api=>business_configuration_api( '<ID dell oggetto SMBC>' ).
   bc->create( iv_name = '<nome nell app>' iv_description = '<descrizione>'
               iv_service_binding = '<binding V4 UI>' iv_service_name = '<servizio del binding>'
               iv_service_version = 0001 iv_root_entity_set = '<entity set del singleton>'
               iv_transport = '<richiesta workbench>' ).
   " errori: cx_mbc_api_exception, messaggi con if_xco_news~get_messages( )
   ```

   L'API scrive sulla richiesta workbench una voce di tipo SMBC; `exists`, `read`, `update_name`, `update_description` e `delete` per le modifiche. La classe è uno strumento, non parte dello sviluppo: cancellala dopo, o tienila fuori dal package rilasciato.

Ogni oggetto si attiva con Nova ARC-1 (SAPActivate) e passa da ATC. Nova ARC-1 legge un SMBC esistente ma non lo crea: è la voce C7 (gap) del catalogo.

## 4. Autorizzazioni e app

On-premise e Private Edition (pagina *Business Configuration Maintenance Object*, 2023):

1. pubblica il servizio dell'oggetto SMBC;
2. SU24: l'oggetto di autorizzazione del BO (`S_TABU_NAM`) tra i default del servizio;
3. PFCG: i default del tipo *SAP Gateway OData V4 Backend Service Group & Assignments* e il servizio, cioè `S_START` con `R3TR` / `G4BA` / ID del service group (non `S_SERVICE`, che è OData V2);
4. l'app **Custom Business Configurations** (F4579), una volta per sistema: nel ruolo una copia del catalogo tecnico `SAP_BASIS_TCR_T` (F4579 per l'elenco, F6263 per aprire un oggetto da un'attività IMG), la transazione `S_YI3_39000548` dell'attività IMG `MBC_LIST`, il nodo ICF e il servizio OData attivi come dice la Fiori apps library per F4579 (pagina *Custom Business Configurations App*, 2023). Se l'app c'è già nel sistema, basta il ruolo.

Nel client in cui si mantengono i valori, SCC4 deve consentire le modifiche di customizing: con il client impostato come produttivo l'app non salva (SAP KBA 3668213).

Public Edition e BTP ABAP: business catalog e IAM app del servizio, con restriction; la richiesta di customizing passa da *Export Customizing Transports*.

Verifica con un utente di test: l'oggetto compare nell'app, *Edit* propone o chiede la richiesta di customizing, *Save* registra le chiavi sulla richiesta (SE09 on-premise), un secondo utente non sovrascrive (solo con `ABP_LOCINST_LASTCHANGE_TSTMPL`).

## 5. Richieste di customizing

- Le modifiche dei valori vanno su una richiesta **Customizing**, mai workbench; gli oggetti di sviluppo (tabella, CDS, BDEF, binding, SMBC) su una **workbench**.
- On-premise e Private Edition: la richiesta che l'app propone deve avere l'attributo `SAP_CUS_TRANSPORT_CATEGORY` = `MANUAL_CUST` (scelta manuale) o `DEFAULT_CUST` (default); senza, `D_SelectCustomizingTransptReqP` non la mostra. Dillo allo sviluppatore prima del collaudo: è la causa più comune di «nessuna richiesta disponibile».
- I valori iniziali delle tabelle (BC sets o voci della richiesta) si trasportano con la richiesta di customizing dopo quella workbench.

## 6. Output e controlli

Scrivi `docs/bc/<oggetto>.md`: tabella e requisiti verificati (con la regola dei campi ABP_* applicata), strada scelta e perché, oggetti con nome e richiesta, opzioni del wizard o del BDEF, autorizzazioni, esito del test con l'utente di test. Il passo è chiuso quando:

- l'oggetto SMBC esiste (`exists` = `abap_true`, o la vista `I_CustABAPObjDirectoryEntry` con `ABAPObjectType = 'SMBC'`) e compare nell'app;
- una modifica di prova finisce sulla richiesta di customizing scelta;
- ATC non ha finding di priorità 1 o 2 sugli oggetti.

**Senza sistema SAP** (playbook in `no-system`): scrivi `docs/bc/<oggetto>.md` come bozza, con le impostazioni del wizard o gli oggetti a mano e i nomi attesi, segnati NON VERIFICATO; sul sistema il passo si rifà.
