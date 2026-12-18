# Demandes et paiements

## POST /demandes — E [VÉRIFIÉ]

Une demande = une livraison : une adresse de récupération, une adresse de livraison, un ou plusieurs colis livrés ensemble, une ou plusieurs personnes de vérification (sans compte).

Body :

```json
{
  "adresse_recuperation": "Rue du Commerce, Haute-Ville",
  "latitude_recuperation": -21.45,
  "longitude_recuperation": 47.08,
  "adresse_livraison": "Quartier Ampasambazaha",
  "latitude_livraison": -21.47,
  "longitude_livraison": 47.10,
  "colis": [
    {
      "libelle": "Carton de livres",
      "poids_estime": 2.5,
      "longueur": 40,
      "largeur": 30,
      "hauteur": 20,
      "instructions": "Fragile"
    }
  ],
  "destinataires": [
    { "nom": "Randria", "prenom": "Soa", "telephone": "0341010101" }
  ]
}
```

Champs :

- Obligatoires : `adresse_recuperation`, `latitude_recuperation`, `longitude_recuperation`, `adresse_livraison`, `latitude_livraison`, `longitude_livraison`, `colis[]`, `destinataires[]`.
- Colis : `libelle`, `poids_estime` (kg, > 0) obligatoires ; `description`, `emballage`, `longueur`, `largeur`, `hauteur` (cm), `instructions` facultatifs.
- Destinataire : `nom`, `telephone` obligatoires ; `prenom`, `est_principal` facultatifs. Le premier devient principal si aucun ne l'est.
- Limites : 1 à 20 colis, 1 à 5 destinataires. Les deux adresses ne peuvent pas avoir les mêmes coordonnées.
- La **zone n'est pas envoyée** : le backend la déduit des coordonnées de récupération.

Calculé par le backend : `numero_suivi`, `statut: "en_attente"`, `distance_estimee` (km, par routage), `frais_estimes` (poids estimatif), `id_zone_recuperation` et `zone_recuperation`, `poids_total_estime`, la livraison associée (`en_attente`), l'historique. Si un livreur est éligible, une proposition lui est envoyée automatiquement.

Réponse 201 : détail de la demande (même forme que `GET /demandes/:id` ci-dessous) [WEB].

Erreurs observées :

- `{}` → 400 avec les 8 champs obligatoires.
- Adresse hors zone → 400 `VALIDATION_ERROR` avec `field: "adresse_recuperation"` (ou `adresse_livraison`) et le message « L'adresse de récupération est hors des zones desservies ».
- 409 `NO_SERVED_ZONE` (aucune zone avec polygone), 409 `NO_ACTIVE_TARIFF` (aucun tarif actif).

## GET /demandes — E (les siennes), A, G, S

Paramètres : `page`, `limit` ; pour le personnel en plus : `id_expediteur`, `statut`, `q` (numéro de suivi, adresse, nom), `du`, `au` (AAAA-MM-JJ). Le partenaire n'a pas de filtre documenté.

Ligne de liste [WEB] (identique pour tous les rôles ; la portée diffère) :

```json
{
  "id_demande": 6,
  "numero_suivi": "FAL-2026-000006",
  "statut": "validee",
  "adresse_recuperation": "Anjoma, Fianarantsoa…",
  "adresse_livraison": "Ambatovory, Fianarantsoa…",
  "distance_estimee": 2.7,
  "frais_estimes": 3700,
  "frais_definitifs": 4550,
  "date_creation": "2026-11-28T18:55:33.000Z",
  "id_expediteur": 2,
  "expediteur_nom": "Commercant test",
  "type_expediteur": "commercant",
  "id_livraison": 6,
  "statut_livraison": "en_cours",
  "nb_colis": 1
}
```

(Sur une liste vide : `"data": []` et `meta.total = 0`.)

## GET /demandes/:id — E (la sienne), A, G, S [WEB]

Forme déduite du code web validé (certains champs peuvent être absents) :

```json
{
  "id_demande": 6,
  "numero_suivi": "FAL-2026-000006",
  "statut": "validee",
  "adresse_recuperation": "…",
  "adresse_livraison": "…",
  "distance_estimee": 2.7,
  "frais_estimes": 3700,
  "frais_definitifs": 4550,
  "poids_total_estime": 12,
  "date_creation": "2026-11-28T18:55:33.000Z",
  "date_verification": "2026-11-28T19:09:29.000Z",
  "date_validation": "2026-11-28T19:10:46.000Z",
  "date_annulation": null,
  "motif_annulation": null,
  "expediteur": { "nom_complet": "Commercant test", "telephone": "0345678912", "type_expediteur": "commercant" },
  "zone_recuperation": { "nom_zone": "Fianarantsoa ville", "ville": "Fianarantsoa" },
  "colis": [
    {
      "id_colis": 6, "libelle": "PS5", "description": "Console de jeux", "poids_estime": 12, "poids_reel": 11,
      "longueur": 20, "largeur": 35, "hauteur": 50, "instructions": "rien", "statut": "recupere"
    }
  ],
  "destinataires": [
    { "id_destinataire": 6, "nom": "RABENDRAINY", "prenom": "Nirina Gilbertin", "telephone": "0326465413", "est_principal": true }
  ],
  "livraison": { "id_livraison": 6, "statut": "en_cours", "motif_inachevement": null },
  "historique": [
    { "ancien_statut": null, "nouveau_statut": "en_attente", "motif": "Création de la demande", "date_changement": "2026-11-28T18:55:33.000Z" }
  ]
}
```

- Le **paiement n'est pas dans ce détail** : utiliser `GET /demandes/:id/paiements`.
- Un partenaire qui demande la demande d'un autre reçoit une erreur (403 ou 404).

## POST /demandes/:id/annuler — E [VÉRIFIÉ (backend), WEB]

Body facultatif (`{}` ou rien fonctionne) :

```json
{ "motif": "Changement de plan" }
```

- `motif` : 255 caractères maximum.
- Possible tant que la demande n'est pas `validee` : états `en_attente`, `en_cours`, `verifiee`.
- Réponse 200 : détail de la demande avec `statut: "annulee"`, `motif_annulation`, `date_annulation`, `livraison.statut: "annulee"` et un historique de 2 lignes.
- Effets : proposition en cours annulée, livreur et véhicule libérés, livreur notifié.
- Erreurs : 409 si déjà annulée ou déjà validée par le paiement ; 403 si ce n'est pas la demande de l'appelant.
- Annulation **automatique** si le paiement n'est pas fait avant `paiement_avant` (mêmes effets).

## Paiements (simulés)

Aucune transaction réelle. Le paiement intervient **après** la vérification du colis par le livreur (statut de la demande `verifiee`). Aucun numéro de carte complet ni cryptogramme n'est conservé.

### GET /demandes/:id/paiements — E (propriétaire), A [VÉRIFIÉ]

```json
{
  "success": true,
  "data": {
    "id_demande": 5,
    "numero_suivi": "FAL-2026-000005",
    "statut": "verifiee",
    "frais_estimes": 3625,
    "frais_definitifs": 4065,
    "delai_paiement_min": 30,
    "paiement_avant": "2026-11-27T13:08:41.000Z",
    "tentatives": []
  }
}
```

Après paiement validé : `statut: "validee"`, `paiement_avant: null`, et `tentatives` contient toutes les tentatives (échouées et validée), de la plus ancienne à la plus récente.

### POST /demandes/:id/paiements — E

Prérequis : demande `verifiee`, délai non dépassé, aucun paiement déjà validé.

Body — carte [VÉRIFIÉ] :

```json
{
  "mode_paiement": "carte",
  "numero_carte": "4111 1111 1111 1111",
  "titulaire": "Jean Rakoto",
  "expiration": "12/2035",
  "cryptogramme": "123"
}
```

Body — mobile money [VÉRIFIÉ] :

```json
{ "mode_paiement": "mobile_money", "operateur": "mvola", "numero": "0341234567" }
```

- `expiration` au format `MM/AAAA`. `cryptogramme` : 3 ou 4 chiffres. `numero` : 10 chiffres.
- `operateur` : `mvola` ou `orange_money` (autres opérateurs éventuels : [À CAPTURER]).

Réponse **201** (succès) [VÉRIFIÉ] :

```json
{
  "success": true,
  "message": "Paiement validé",
  "data": {
    "paiement": {
      "id_paiement": 5,
      "id_demande": 5,
      "montant": 4065,
      "mode_paiement": "carte",
      "statut": "valide",
      "carte_derniers_chiffres": "1111",
      "titulaire_carte": "Jean Rakoto",
      "operateur_mobile": null,
      "numero_payeur": null,
      "reference_paiement": "PAY-20261127-5FBCADDA",
      "numero_recu": "REC-2026-000005",
      "motif_echec": null,
      "date_creation": "2026-11-27T12:53:10.000Z",
      "date_paiement": "2026-11-27T12:53:10.000Z"
    },
    "recu": {
      "numero_recu": "REC-2026-000005",
      "reference_paiement": "PAY-20261127-5FBCADDA",
      "date_paiement": "2026-11-27T12:53:10.000Z",
      "numero_suivi": "FAL-2026-000005",
      "expediteur": "Commercant test",
      "montant": 4065,
      "mode_paiement": "carte"
    }
  }
}
```

Réponse **402** (échec) [VÉRIFIÉ] — notez que `data.paiement` est présent **à côté** de `error` :

```json
{
  "success": false,
  "error": { "code": "PAYMENT_FAILED", "message": "Paiement refusé par la banque (carte de test)" },
  "data": {
    "paiement": {
      "id_paiement": 3,
      "id_demande": 5,
      "montant": 4065,
      "mode_paiement": "carte",
      "statut": "echoue",
      "carte_derniers_chiffres": "0002",
      "titulaire_carte": "Jean Rakoto",
      "operateur_mobile": null,
      "numero_payeur": null,
      "reference_paiement": "PAY-20261127-6B16BCFD",
      "numero_recu": null,
      "motif_echec": "Paiement refusé par la banque (carte de test)",
      "date_creation": "2026-11-27T12:48:38.000Z",
      "date_paiement": null
    }
  }
}
```

Échec mobile money [VÉRIFIÉ] : `operateur_mobile: "Orange Money"`, `numero_payeur: "034****67"` (masqué), `motif_echec: "Ce numéro n'est pas un numéro Orange Money"`.

Scénarios de test du simulateur :

| Entrée | Résultat |
| --- | --- |
| Carte `4111 1111 1111 1111` | Succès |
| Carte finissant par `0002` | Refusée : « Paiement refusé par la banque (carte de test) » |
| Carte `4111 1111 1111 1112` | Numéro de carte invalide |
| Carte finissant par `9995` | Fonds insuffisants |
| Mobile money `orange_money` + numéro 034… | Échec : numéro non Orange |
| Mobile money, numéro finissant par `0000` (ex. `0341230000`) | Solde insuffisant |
| Mobile money `mvola` + numéro 034… | Succès attendu |

Règles :

- Un seul paiement `valide` par demande (contrainte en base) ; tentatives illimitées tant que le délai n'est pas dépassé.
- Statuts de paiement : `en_cours`, `valide`, `echoue`, `annule`.
- Succès : demande `validee`, reçu généré (`numero_recu`), livreur notifié.
- Délai dépassé ou demande déjà validée : 409 avec message.
