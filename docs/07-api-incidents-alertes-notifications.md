# Incidents, alertes, notifications

## Incidents

- Déclarés par un **livreur** ou un **expéditeur** sur une livraison ; traités par le gestionnaire (ou l'administrateur) ; suivis par le superviseur.
- Statuts : `nouveau` → `en_cours` → `resolu`.
- Déclarer un incident crée automatiquement une **alerte** liée (`type_alerte: "incident"`, priorité `moyen`) ; résoudre l'incident résout aussi cette alerte.

### POST /incidents — L, E [VÉRIFIÉ]

Body :

```json
{ "id_livraison": 6, "type_incident": "colis_endommage", "description": "Colis reçu abîmé" }
```

- `type_incident` ∈ `colis_non_conforme | adresse_incorrecte | expediteur_absent | colis_endommage | retard | accident | autre`.
- Body `{}` → 400 : `id_livraison`, `type_incident` (message qui liste les types), `description`.
- Le web propose l'action pour toute livraison non annulée ; les statuts de livraison refusés par le serveur ne sont pas capturés (le serveur renvoie 400/409 avec message).

Réponse 201 :

```json
{
  "success": true,
  "message": "Incident déclaré",
  "data": {
    "id_incident": 1,
    "id_livraison": 6,
    "numero_suivi": "FAL-2026-000006",
    "type_incident": "colis_endommage",
    "description": "Test",
    "statut": "nouveau",
    "id_declarant": 5,
    "declarant": "Testeur",
    "declarant_role": "expediteur",
    "id_responsable": null,
    "responsable": null,
    "date_creation": "2026-12-03T07:08:24.000Z",
    "date_resolution": null,
    "alertes": [
      {
        "id_alerte": 7,
        "niveau_priorite": "moyen",
        "statut": "nouvelle",
        "libelle": "Incident (colis endommagé) sur FAL-2026-000006",
        "date_creation": "2026-12-03T07:08:24.000Z",
        "date_resolution": null
      }
    ]
  }
}
```

### GET /incidents — A, G, S (tous) ; L, E (les leurs) [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut` (utilisé par le web). Ligne de liste : mêmes champs que ci-dessus, sans `alertes`. `meta` standard.

### GET /incidents/:id [VÉRIFIÉ]

Même forme que la réponse de création (avec `alertes`).

### POST /incidents/:id/prendre-en-charge — A, G [VÉRIFIÉ]

Sans body. Réponse 200 (message « Incident pris en charge ») : l'incident avec `statut: "en_cours"`, `id_responsable: 1`, `responsable: "Falco Administrateur"`, et l'alerte liée en `en_cours`.

### POST /incidents/:id/resoudre — A, G [VÉRIFIÉ]

Body `{}` (aucune note de résolution demandée). Réponse 200 (« Incident résolu ») : `statut: "resolu"`, `date_resolution` renseignée, alerte liée `resolue` avec sa `date_resolution`.

## Alertes

- Une alerte signale une anomalie détectée par le **système** (ou issue d'un incident).
- Types : `retard`, `refus_mission`, `absence_reponse`, `aucun_livreur`, `livraison_inachevee`, `incident`, `autre`.
- Priorités : `faible`, `moyen`, `eleve`. Statuts : `nouvelle` → `en_cours` → `resolue`.
- Notifiés : administrateur + superviseur + gestionnaire pour un refus ou une absence de réponse ; superviseur pour « aucun livreur ».

### GET /alertes — A, G, S [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut`, `niveau_priorite` (utilisés par le web).

```json
{
  "success": true,
  "data": [
    {
      "id_alerte": 4,
      "id_livraison": 7,
      "numero_suivi": "FAL-2026-000007",
      "id_incident": null,
      "type_alerte": "aucun_livreur",
      "libelle": "Aucun livreur disponible pour la livraison FAL-2026-000007",
      "niveau_priorite": "eleve",
      "statut": "nouvelle",
      "id_responsable": null,
      "responsable": null,
      "date_creation": "2026-11-30T18:52:09.000Z",
      "date_resolution": null
    }
  ],
  "meta": { "page": 1, "limit": 3, "total": 7, "totalPages": 3 }
}
```

### GET /alertes/:id [VÉRIFIÉ]

Même forme plus `"incident": null` (ou l'objet incident lié).

### POST /alertes/:id/prendre-en-charge — A, G [VÉRIFIÉ]

Sans body. Message « Alerte prise en charge » ; `statut: "en_cours"`, `id_responsable`, `responsable`.

### POST /alertes/:id/resoudre — A, G [VÉRIFIÉ]

Sans body. Message « Alerte résolue » ; `statut: "resolue"`, `date_resolution`.

## Notifications (dans l'application uniquement)

Aucun SMS, e-mail ni notification push dans le périmètre actuel : il faut **interroger** l'API (le web le fait toutes les 60 s pour la cloche).

### GET /notifications — connecté [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut=non_lue` (filtre utilisé par le web).

```json
{
  "success": true,
  "data": [
    {
      "id_notification": 29,
      "type": "changement_statut",
      "libelle": "Votre colis (FAL-2026-000006) est en cours de livraison",
      "id_livraison": 6,
      "statut": "non_lue",
      "date_creation": "2026-12-02T12:36:07.000Z",
      "date_lecture": null
    }
  ],
  "meta": { "page": 1, "limit": 10, "total": 7, "totalPages": 1, "non_lues": 1 }
}
```

- `type` observés : `alerte`, `changement_statut`, `colis_verifie`. Autres types prévus par le schéma : `mission_proposee`, `incident`… (à confirmer).
- `statut` : `non_lue | lue`. `meta.non_lues` = compteur pour le badge.

Exemples de libellés :

- Partenaire : « Un livreur a été affecté à votre livraison FAL-2026-000006 », « Colis vérifié (FAL-2026-000006) : montant définitif 4 550 Ar, à payer dans les 30 minutes », « Votre colis (FAL-2026-000006) est en cours de livraison », « Votre colis (FAL-2026-000005) a été livré ».
- Administrateur : « Mission FAL-2026-000007 : aucune réponse de roy fianaroi dans le délai ».

### POST /notifications/:id/lire — connecté [WEB]

### POST /notifications/lire-tout — connecté [WEB]

Sans body. Réponses non capturées.

### Navigation depuis une notification

La notification ne porte que `id_livraison` (pas d'`id_demande`) :

- Personnel : ouvrir la livraison `id_livraison`.
- Expéditeur : retrouver la demande via `GET /demandes?limit=100` en cherchant `id_livraison`, sinon ouvrir la liste des demandes.
