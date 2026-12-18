# Livraisons, missions, exécution par le livreur

## Côté personnel (A, G, S en lecture ; A, G en action)

### GET /livraisons — A, G, S [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut`, `q` (numéro, adresse, expéditeur), `sans_livreur=true` (livraisons sans livreur, hors annulées).

```json
{
  "success": true,
  "data": [
    {
      "id_livraison": 6,
      "statut": "affectee",
      "date_creation": "2026-11-28T18:55:33.000Z",
      "motif_inachevement": null,
      "date_reprogrammation": null,
      "id_demande": 6,
      "numero_suivi": "FAL-2026-000006",
      "statut_demande": "validee",
      "adresse_recuperation": "Anjoma, Fianarantsoa…",
      "adresse_livraison": "Ambatovory, Fianarantsoa…",
      "distance_estimee": 2.7,
      "expediteur_nom": "Commercant test",
      "livreur_nom": "pepe rene",
      "proposition_livreur_nom": null
    }
  ],
  "meta": { "page": 1, "limit": 3, "total": 6, "totalPages": 2 }
}
```

- `livreur_nom` = « prénom nom » du livreur affecté ; `proposition_livreur_nom` = livreur ayant une proposition en attente.

### GET /livraisons/:id — A, G, S [VÉRIFIÉ]

```json
{
  "success": true,
  "data": {
    "id_livraison": 5,
    "statut": "terminee",
    "date_affectation": "2026-11-27T12:35:18.000Z",
    "date_debut": "2026-11-28T18:39:05.000Z",
    "date_fin": "2026-11-28T18:48:26.000Z",
    "motif_inachevement": null,
    "date_reprogrammation": null,
    "demande": {
      "id_demande": 5,
      "numero_suivi": "FAL-2026-000005",
      "statut": "validee",
      "adresse_recuperation": "Ankofafa Ambony, Fianarantsoa…",
      "latitude_recuperation": -21.428699,
      "longitude_recuperation": 47.106882,
      "adresse_livraison": "Tanambao, Fianarantsoa…",
      "latitude_livraison": -21.455974,
      "longitude_livraison": 47.0942,
      "distance_estimee": 4.85,
      "poids_total": 1
    },
    "expediteur": { "nom_complet": "Commercant test", "telephone": "0345678912" },
    "colis": [
      {
        "id_colis": 5, "libelle": "boite", "description": "chose", "emballage": null,
        "poids_estime": 1, "poids_reel": 3.2, "longueur": 12, "largeur": 12, "hauteur": 12,
        "instructions": "rien", "statut": "livre", "id_depot": null, "date_depot": null
      }
    ],
    "destinataires": [
      { "id_destinataire": 5, "nom": "RABENDRAINY", "prenom": "Nirina Gilbertin", "telephone": "0326465413", "est_principal": true }
    ],
    "affectations": [
      {
        "id_affectation": 2, "id_livraison": 5, "id_livreur": 3, "id_vehicule": 5,
        "id_utilisateur_proposant": null, "type_recuperation": "expediteur", "statut": "acceptee",
        "date_proposition": "2026-11-27T12:29:34.000Z", "date_reponse": "2026-11-27T12:35:18.000Z",
        "expire_le": "2026-11-27T12:44:34.000Z", "livreur_nom": "rene", "livreur_prenom": "pepe", "immatriculation": "FICAR"
      }
    ],
    "historique": [
      { "ancien_statut": null, "nouveau_statut": "en_attente", "id_compte": 5, "motif": "Création de la demande", "date_changement": "2026-11-27T12:29:34.000Z" },
      { "ancien_statut": "en_attente", "nouveau_statut": "affectee", "id_compte": 10, "motif": "Mission acceptée par le livreur", "date_changement": "2026-11-27T12:35:18.000Z" },
      { "ancien_statut": "affectee", "nouveau_statut": "en_cours", "id_compte": 10, "motif": "Colis récupéré chez l'expéditeur", "date_changement": "2026-11-28T18:39:05.000Z" },
      { "ancien_statut": "en_cours", "nouveau_statut": "terminee", "id_compte": 10, "motif": "Colis remis à Nirina Gilbertin RABENDRAINY (vérification : cin)", "date_changement": "2026-11-28T18:48:26.000Z" }
    ],
    "alertes": []
  }
}
```

- `id_utilisateur_proposant: null` = proposition automatique du système.
- `alertes[]` : alertes liées à la livraison (champs : voir fichier 07).

### GET /livraisons/:id/livreurs-eligibles — A, G [À CAPTURER non vide]

Réponse observée avec aucun éligible : `{ "success": true, "data": [] }` (tableau, sans `meta`). Un éligible est triable du plus proche au plus éloigné ; le web lit `id_livreur`, `nom`, `prenom`, `immatriculation`, `distance_km` (ou `distance`). Forme exacte à capturer.

Critères d'éligibilité : compte actif, `disponibilite = libre`, véhicule assigné et non `en_service` pour un autre livreur, zone de récupération couverte, capacité du véhicule suffisante (poids des colis).

### POST /livraisons/:id/affecter — A, G [VÉRIFIÉ]

Body :

```json
{ "id_livreur": 3 }
```

Réponse 200 (la mission proposée) :

```json
{
  "success": true,
  "message": "Mission proposée au livreur",
  "data": {
    "id_affectation": 4,
    "statut": "en_attente",
    "type_recuperation": "expediteur",
    "date_proposition": "2026-11-30T19:14:36.000Z",
    "date_reponse": null,
    "expire_le": "2026-11-30T19:29:36.000Z",
    "livreur": { "id_livreur": 5, "nom": "fianaroi", "prenom": "roy" },
    "vehicule": { "id_vehicule": 6, "immatriculation": "FICAR 2", "type_vehicule": "moto" },
    "livraison": { "id_livraison": 7, "statut": "en_attente" },
    "demande": {
      "id_demande": 7,
      "numero_suivi": "FAL-2026-000007",
      "adresse_recuperation": "Tanambao, Fianarantsoa…",
      "latitude_recuperation": -21.455974,
      "longitude_recuperation": 47.0942,
      "adresse_livraison": "Anjoma, Fianarantsoa…",
      "latitude_livraison": -21.454318,
      "longitude_livraison": 47.087691,
      "distance_estimee": 1.59,
      "poids_total": 12
    },
    "expediteur": { "nom_complet": "Commercant test", "telephone": "0345678912" },
    "colis": [
      {
        "id_colis": 7, "libelle": "Test colis affect", "description": "test", "emballage": null,
        "poids_estime": 12, "poids_reel": null, "longueur": 10, "largeur": 10, "hauteur": 10,
        "instructions": "rien", "statut": "a_recuperer", "id_depot": null, "date_depot": null
      }
    ],
    "destinataires": [
      { "id_destinataire": 7, "nom": "RABENDRAINY", "prenom": "Nirina Gilbertin", "telephone": "0326465413", "est_principal": true }
    ]
  }
}
```

- Cette forme « mission » est celle que reçoit aussi le livreur (voir plus bas).
- Le serveur accepte aussi un livreur absent de la liste des éligibles (il a accepté un livreur occupé par une proposition en attente). Les refus d'éligibilité sont des 400/409 avec message.

### POST /livraisons/:id/relancer-recherche — A, G [VÉRIFIÉ]

Sans body. Relance la recherche automatique. Erreur si une proposition est déjà en attente :

```json
{
  "success": false,
  "error": { "code": "PROPOSITION_EN_ATTENTE", "message": "Une proposition est déjà en attente de réponse pour cette livraison" }
}
```

(HTTP 409.) Succès : réponse non capturée [WEB] (le web affiche « Recherche relancée »).

### POST /livraisons/:id/affecter-depot — A, G [VÉRIFIÉ pour le body]

Impose un livreur pour une **reprise au dépôt** (livraison `en_attente` dont le colis est `depose`).

```json
{ "id_livreur": 3 }
```

Sans `id_livreur` : 400 `VALIDATION_ERROR` (`field: "id_livreur"`, « nombre attendu, NaN reçu »).

### POST /livraisons/:id/confirmer-depot — A, G [WEB]

Body `{}` accepté (validé depuis le web). Effets : colis `depose` (dépôt, date, gestionnaire enregistrés), livreur `libre`, expéditeur notifié. Réponse non capturée.

### POST /livraisons/redistribution/lancer — A, G [VÉRIFIÉ]

Sans body. Lance tout de suite la redistribution des livraisons inachevées dont le colis est au dépôt.

```json
{ "success": true, "message": "Redistribution exécutée", "data": { "reactivated": 0, "proposed": 0 } }
```

- `reactivated` : livraisons repassées `en_attente` ; `proposed` : propositions de reprise envoyées.

### POST /affectations/:id/annuler — A, G [WEB]

Sans body. Annule une proposition `en_attente`.

## Côté livreur (application mobile)

### GET /affectations — L [VÉRIFIÉ]

Paramètres : `page`, `limit`, `statut` (`en_attente | acceptee | refusee | expiree | annulee`).

```json
{
  "success": true,
  "data": [
    {
      "id_affectation": 3,
      "id_livraison": 6,
      "statut": "acceptee",
      "type_recuperation": "expediteur",
      "date_proposition": "2026-11-28T18:55:33.000Z",
      "date_reponse": "2026-11-28T18:58:27.000Z",
      "expire_le": "2026-11-28T19:10:33.000Z",
      "statut_livraison": "affectee",
      "numero_suivi": "FAL-2026-000006",
      "adresse_recuperation": "Anjoma, Fianarantsoa…",
      "adresse_livraison": "Ambatovory, Fianarantsoa…",
      "distance_estimee": 2.7,
      "poids_total": 12,
      "nb_colis": 1
    }
  ],
  "meta": { "page": 1, "limit": 20, "total": 2, "totalPages": 1 }
}
```

- Un livreur sans propositions en attente reçoit `data: []`. Une proposition `en_attente` doit être acceptée avant `expire_le`.
- `type_recuperation: "depot"` = reprise d'une livraison inachevée au dépôt (acceptation obligatoire).

### GET /affectations/:id — L propriétaire, A, G, S [WEB]

Détail de la mission (forme « mission », voir `POST /livraisons/:id/affecter`).

### POST /affectations/:id/accepter — L [VÉRIFIÉ]

Sans body. Réponse 200 :

```json
{
  "success": true,
  "message": "Mission acceptée",
  "data": {
    "id_affectation": 2,
    "statut": "acceptee",
    "type_recuperation": "expediteur",
    "date_proposition": "2026-11-27T12:29:34.000Z",
    "date_reponse": "2026-11-27T12:35:18.000Z",
    "expire_le": "2026-11-27T12:44:34.000Z",
    "livreur": { "id_livreur": 3, "nom": "rene", "prenom": "pepe" },
    "vehicule": { "id_vehicule": 5, "immatriculation": "FICAR", "type_vehicule": "moto" },
    "livraison": { "id_livraison": 5, "statut": "affectee" },
    "demande": { "id_demande": 5, "numero_suivi": "FAL-2026-000005", "adresse_recuperation": "…", "latitude_recuperation": -21.428699, "longitude_recuperation": 47.106882, "adresse_livraison": "…", "latitude_livraison": -21.455974, "longitude_livraison": 47.0942, "distance_estimee": 4.85, "poids_total": 1 },
    "expediteur": { "nom_complet": "Commercant test", "telephone": "0345678912" },
    "colis": [ { "id_colis": 5, "libelle": "boite", "poids_estime": 1, "poids_reel": null, "statut": "a_recuperer" } ],
    "destinataires": [ { "id_destinataire": 5, "nom": "RABENDRAINY", "prenom": "Nirina Gilbertin", "telephone": "0326465413", "est_principal": true } ]
  }
}
```

Effets : proposition `acceptee`, livraison `affectee`, livreur `occupe`, véhicule `en_service`, demande `en_cours`. La réponse contient tout ce qu'il faut pour la mission (coordonnées, colis avec `id_colis`, destinataires avec `id_destinataire`). Il y a **un seul `id_livraison`** à retenir pour les actions suivantes.

### POST /affectations/:id/refuser — L [À CAPTURER]

Body (motif éventuel) et réponse non capturés. Effets : proposition `refusee`, livraison reste `en_attente`, alerte `refus_mission`, administrateur + superviseur + gestionnaire notifiés, le gestionnaire réaffecte. Pour une reprise au dépôt, le refus est traité comme une anomalie.

### POST /livraisons/:id/verifier — L affecté [VÉRIFIÉ]

Sur place chez l'expéditeur. Mettre **tous** les colis de la demande.

Body :

```json
{ "colis": [ { "id_colis": 5, "poids_reel": 3.2 } ] }
```

(Correction des dimensions `longueur`/`largeur`/`hauteur` : champs acceptés ? [À CAPTURER].)

Réponse 200 :

```json
{
  "success": true,
  "message": "Colis vérifié : en attente du paiement de l'expéditeur",
  "data": {
    "id_livraison": 5,
    "id_demande": 5,
    "numero_suivi": "FAL-2026-000005",
    "statut_demande": "verifiee",
    "frais_estimes": 3625,
    "frais_definitifs": 4065,
    "poids_estime_total": 1,
    "poids_reel_total": 3.2,
    "delai_paiement_min": 30,
    "paiement_avant": "2026-11-27T13:08:41.000Z",
    "colis": [
      {
        "id_colis": 5, "libelle": "boite", "description": "chose", "emballage": null, "poids_estime": 1, "poids_reel": 3.2,
        "longueur": 12, "largeur": 12, "hauteur": 12, "instructions": "rien", "statut": "a_recuperer", "id_depot": null, "date_depot": null
      }
    ]
  }
}
```

- Effets : frais définitifs recalculés avec le poids réel, demande `verifiee`, expéditeur notifié (« Colis vérifié (…) : montant définitif 4 550 Ar, à payer dans les 30 minutes »).

### POST /livraisons/:id/recuperer — L affecté [VÉRIFIÉ]

Sans body. Prérequis : paiement validé (l'erreur renvoyée si le paiement manque n'est pas capturée [À CAPTURER]). Réponse 200 : détail de la livraison (même forme que `GET /livraisons/:id`), `statut: "en_cours"`, `date_debut` renseignée, colis `recupere`, message « Colis récupéré : livraison en cours ». L'expéditeur est notifié.

Sur une reprise au dépôt : même route, sans nouvelle vérification ni nouveau paiement.

### POST /livraisons/:id/livrer — L affecté [WEB / backend]

À destination, le livreur vérifie **en face à face** le CIN ou le numéro de téléphone d'une personne de vérification (le CIN n'est pas enregistré).

Body :

```json
{ "id_destinataire": 5, "methode_verification": "cin" }
```

- `id_destinataire` : l'un des `destinataires[].id_destinataire` de la mission. `methode_verification` ∈ `cin | telephone`.
- Effets : livraison `terminee`, colis `livre`, livreur `libre`, véhicule `disponible`, expéditeur notifié. Historique : « Colis remis à <prénom> <NOM> (vérification : cin) ».
- Réponse brute non capturée.

### POST /livraisons/:id/echec — L affecté [WEB / backend]

Si la vérification échoue ou si le destinataire est absent.

Body :

```json
{ "motif_type": "destinataire_absent", "detail": "Personne à l'adresse" }
```

- `motif_type` : `destinataire_absent` est la seule valeur capturée ; autres valeurs (ex. vérification d'identité échouée) [À CAPTURER].
- Effets : livraison `inachevee` (motif enregistré), le livreur ramène le colis au dépôt. Il reste `occupe` jusqu'à la confirmation du dépôt par le gestionnaire.

## Cycle d'un colis déposé (rappel)

1. `echec` → livraison `inachevee`.
2. Gestionnaire : `confirmer-depot` → colis `depose`, livreur `libre`.
3. Au jour commun (ou `redistribution/lancer`) → livraison `en_attente`, propositions de reprise (`type_recuperation: "depot"`) aux livreurs libres des zones du dépôt, par vagues, jusqu'à épuisement des colis du dépôt, sans calcul de proximité.
4. Livreur accepte (obligatoire) → `affectee` → `recuperer` (colis `recupere`) → `livrer`.
