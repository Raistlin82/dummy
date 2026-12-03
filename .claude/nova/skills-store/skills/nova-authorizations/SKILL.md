---
name: nova-authorizations
description: "Autorizzazioni del codice custom quando si passa a SAP S/4HANA o al Clean Core. Conversione e upgrade: SU25 (valori SAP di SU22 contro quelli del cliente in SU24, ruoli da controllare), oggetti di autorizzazione cambiati per gli elementi di semplificazione (Business Partner B_BUPA_*, credit management F_UKM_SGMT), AUTHORITY-CHECK del codice custom, proposte SU24 per transazioni Z, servizi OData (R3TR IWSG, R3TR G4BA), SICF e app SAP Fiori, cataloghi e spaces/pages nei ruoli PFCG. Clean Core: autorizzazioni dei BO RAP (master, global, instance), oggetti rilasciati, IAM app e business catalog. Prepara elenchi e proposte e corregge il codice solo in sviluppo; ruoli, assegnazioni e produzione restano a una persona. Caricata al bisogno da A-06 e A-07, accanto ad authorization-iam (SU21, SU22, DCL, disegno dei ruoli). Usala in CC_SECURITY_SCOPE, CC_ROLES, CCW_SECURITY_FIX, come sfidante in CCW_SECURITY, e negli sviluppi ABAP in AUTH_MATRIX e APP_JOB_ROLES."
---

# Autorizzazioni in SAP S/4HANA e nel Clean Core

Quando il sistema passa a SAP S/4HANA, o il codice passa al Clean Core, le autorizzazioni cambiano in tre punti: i
valori di default di SAP (SU22) cambiano con la release, alcuni oggetti di autorizzazione cambiano con gli elementi di
semplificazione, e il codice nuovo (RAP, ABAP Cloud) controlla le autorizzazioni in un altro modo. Questa skill trova
cosa cambia e lo prepara per chi decide. **Non cambia mai un ruolo.**

**Non è un agente.** La carica A-06 (adeguamento, scrive il codice) o A-07 (Clean Core, solo disegno) quando un passo
tocca le autorizzazioni (decisione del product owner, docs/wolf/29, «Squadra di agenti per scenario», punto 3).

## 1. Come si completa con `authorization-iam`

| Tema | `authorization-iam` (esterna) | `nova-authorizations` (questa) |
|---|---|---|
| Oggetti custom | SU21, campi, ACTVT | Solo se il Clean Core chiede un oggetto rilasciato |
| Valori di default | SU22 per i wrapper rilasciati | SU24 del cliente e SU25 dopo conversione e upgrade |
| Codice | Come si scrive un AUTHORITY-CHECK, la DCL | Quali AUTHORITY-CHECK cambiano per gli elementi di semplificazione |
| Ruoli | Disegno di PFCG, IAM app, business catalog, business role | Elenco dei ruoli da controllare e proposte per l'amministratore |
| Launchpad | — | Cataloghi e spaces/pages nel menu del ruolo PFCG |
| Persone | — | Cosa resta all'amministratore della sicurezza (§6) |

Nei passi dove la procedura nomina `authorization-iam` (CC_ROLES, CCW_SECURITY_FIX, APP_JOB_ROLES, sfidante di
AUTH_MATRIX) le due skill lavorano insieme: lei per il «come si costruisce», questa per il «cosa cambia».

## 2. Quando si accende

| Passo | Cosa fa questa skill |
|---|---|
| CC_SECURITY_SCOPE | In sola lettura: AUTHORITY-CHECK su oggetti cambiati, transazioni Z e ruoli custom che le contengono, app SAP Fiori che sostituiscono le transazioni → `docs/program/scopes/SECURITY.json` |
| CC_ROLES | L'elenco per SU25 e SU24 e i ruoli da controllare → `docs/program/roles.md` |
| CCW_SECURITY_FIX | Corregge gli AUTHORITY-CHECK della wave; scrive le proposte SU24 in `docs/security.md` |
| CCW_SECURITY (sfidante) | Nessun controllo tolto o aggirato nel diff della wave |
| AUTH_MATRIX, APP_JOB_ROLES (`STACK=ABAP`) | Proposte SU24 dei servizi e delle transazioni, autorizzazioni RAP, IAM app e catalogo |

`ROLES_NON_CODE` (SAP Datasphere, SAP Analytics Cloud, SAP BW/4HANA e gli altri strumenti) resta fuori: lì la
matrice la fa il passo con i suoi strumenti.

## 3. Conversione e upgrade: SU25 e SU24

I valori di default di SAP arrivano con l'upgrade, i support package o una nota, e si vedono in SU22. PFCG usa solo
i valori del cliente, in SU24. Dopo la conversione o l'upgrade i valori SAP possono essere cambiati: l'amministratore li
confronta con SU25 e aggiorna i ruoli (Upgrade Guide di SAP S/4HANA 2025; note SAP 1539556 e 440231).

| Passo SU25 | Cosa fa l'amministratore | Cosa gli prepari tu |
|---|---|---|
| 2a | Confronto dei valori SAP con quelli del cliente | Le transazioni Z e i servizi custom con proposte proprie in SU24 |
| 2b | Riconciliazione delle transazioni toccate | Le transazioni Z che chiamano transazioni sostituite (dagli elementi di semplificazione) |
| 2c | Ruoli da controllare | I ruoli custom che contengono transazioni sostituite o ritirate, con l'app SAP Fiori che le sostituisce |
| 2d | Transazioni cambiate | Le transazioni Z cambiate o ritirate dalle wave |
| Ruoli e cataloghi | Aggiornamento dei gruppi di applicazioni nel menu dei ruoli | I cataloghi SAP Fiori cambiati nei ruoli custom |

Con `CONVERSION=UPGRADE` SU25 serve comunque.

## 4. Oggetti di autorizzazione cambiati

La fonte sono gli elementi di semplificazione del perimetro (CC_UPGRADE_SIMPL_ITEMS). Per ogni elemento che tocca le
autorizzazioni, con Nova ARC-1 cerca gli AUTHORITY-CHECK sugli oggetti vecchi (SAPSearch nel sorgente, where-used
dell'oggetto) e scrivi oggetto vecchio, oggetto nuovo e campi.

| Area | In SAP S/4HANA | Cosa controllare nel codice custom |
|---|---|---|
| Clienti e fornitori | Si gestiscono dal Business Partner: B_BUPA_RLT (ruoli BP), B_BUPA_GRP (gruppi di autorizzazione), accanto a F_KNA1_* e F_LFA1_* | Codice che scrive clienti e fornitori: va al Business Partner (skill `nova-business-partner`) e controlla gli oggetti B_BUPA_* |
| Credit management | SAP Credit Management: F_UKM_SGMT per segmento e attività; B_BUPA_RLT con il ruolo UKM000 per i dati indipendenti dal segmento | AUTHORITY-CHECK del credit management classico: *da verificare* quali oggetti sostituisce |
| Numero materiale | Campo esteso a 40 caratteri | *Da verificare*: campi di autorizzazione o valori nei ruoli con il materiale |
| Altro | Solo quello che l'elemento di semplificazione dice | Mai un oggetto «nuovo» senza la fonte |

Regole del codice:

- **Adeguamento** (CC_S4_WAVE): il controllo torna a funzionare con l'oggetto e i campi nuovi, con la correzione minima.
- **Refactoring** (CC_REFACTOR_WAVE): oggetti rilasciati e controlli nel BO RAP o nella IAM app, dove il livello lo chiede.
- Un AUTHORITY-CHECK tolto, commentato o con `sy-subrc` ignorato è un errore, mai una correzione.

## 5. Proposte SU24 e launchpad (on-premise e Private Edition)

Per ogni oggetto custom che l'utente avvia, prepara la proposta SU24 in `docs/security.md`: oggetto, campi, valori,
stato di controllo. Non la scrivi in SU24: la mantiene l'amministratore.

| Oggetto avviato | Autorizzazione di avvio | Proposta SU24 |
|---|---|---|
| Transazione Z | S_TCODE | Gli oggetti di business che il programma controlla (trace di SU24) |
| Servizio OData V2 | S_SERVICE con R3TR IWSG e R3TR IWSV (SRV_TYPE: hash dell'oggetto TADIR) | Oggetti di business del servizio |
| Servizio OData V4 | S_START su R3TR G4BA con l'ID del service group | Default del service group |
| Servizio SICF | S_ICF, se il nodo ha un'autorizzazione | *Da verificare* caso per caso |
| App SAP Fiori | Catalogo nel menu del ruolo PFCG (front-end); i servizi OData del catalogo portano start e default | Le proposte dei servizi del catalogo |

Il launchpad: i cataloghi danno le app (tile e target mapping); spaces e pages sono la struttura standard; i gruppi
sono deprecati. Nel ruolo di front-end vanno catalogo e space; nel ruolo di back-end i servizi OData, meglio tramite
il catalogo, così il ruolo segue il catalogo quando cambia.

Un oggetto di autorizzazione critico (criticità C, come gli S_ e P_) non si può mettere a «non controllare» in SU24.

## 6. Clean Core: API rilasciate e RAP

A-07 disegna, A-06 o lo sviluppatore implementano.

| Tema | Regola |
|---|---|
| BO RAP | Il root è `authorization master`; le altre entità master o `authorization dependent by`. Create, update, delete, azioni: `global` (metodo `FOR GLOBAL AUTHORIZATION`) e/o `instance` (`FOR INSTANCE AUTHORIZATION`), con `AUTHORITY-CHECK OBJECT` |
| Lettura | La governa la CDS access control (DCL), non il BDEF |
| Draft | `Activate`, `Discard`, `Prepare` non chiamano i metodi di autorizzazione: il controllo va in una validazione |
| Estensioni | Ogni azione di estensione ha la sua autorizzazione |
| `IN LOCAL MODE` | Salta l'autorizzazione: ammesso solo dentro il BO, mai per aggirare il controllo di un altro |
| Oggetti di autorizzazione | In ABAP for Cloud Development solo oggetti rilasciati (contratto C1); lo stato si legge sul sistema con Nova ARC-1 |
| BO e API SAP | Il BO interface eredita l'autorizzazione del BO di base: chi lo usa ha bisogno degli oggetti di autorizzazione del BO di base |
| Service binding | I default di autorizzazione nascono col binding; si aggiungono gli oggetti controllati |
| IAM app e catalogo | Service binding e app descriptor item del launchpad nella stessa IAM app; IAM app nel business catalog. Business role e restriction li fa l'amministratore |

## 7. Strumenti e confini

- **Nova ARC-1**: SAPRead, SAPSearch e where-used per codice, oggetti e ruoli; SAPQuery solo dove la via dei dati
  delle tabelle lo permette; SAPWrite e SAPActivate solo in sviluppo e sulla richiesta della wave o dello sviluppo.
- **Mai**: creare o cambiare un ruolo PFCG, un business role o una restriction; assegnare ruoli a utenti; scrivere in
  SU24 o eseguire SU25; toccare la produzione; leggere le assegnazioni degli utenti oltre il necessario.

| Cosa | Chi |
|---|---|
| SU25, SU24, ruoli PFCG, confronto utenti | Amministratore della sicurezza (CC_ROLES) |
| Business role, restriction, assegnazioni (Public, BTP ABAP) | Amministratore |
| Assegnazioni in produzione | Amministratore o gestione delle identità del cliente (PROD_ROLE_ASSIGNMENTS) |
| Un oggetto di autorizzazione nuovo senza fonte | Architetto tecnico (A-02) |

## 8. Output

- `docs/program/scopes/SECURITY.json` (perimetro) e `docs/program/roles.md` (elenco per SU25 e SU24, chi e quando);
- `docs/security.md`: AUTHORITY-CHECK cambiati e proposte SU24 della wave o dello sviluppo;
- il codice corretto sulla richiesta di trasporto, con gli oggetti di autorizzazione letti sul sistema.

Fonti e punti da verificare in [`references/sources.md`](references/sources.md).
