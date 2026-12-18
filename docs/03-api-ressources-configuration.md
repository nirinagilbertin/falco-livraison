# Dépôts, zones, véhicules, tarifs, paramètres

Les formes ci-dessous suivent les colonnes de la base (snake_case) et sont validées par le web (liste paginée, création, modification, suppression). Les réponses brutes de ces routes n'ont pas été capturées : [WEB].

## Dépôts — GET, POST /depots ; GET, PATCH, DELETE /depots/:id

Lecture : A, G. Écriture : A.

```json
{
  "id_depot": 1,
  "nom": "Dépôt Fianarantsoa",
  "adresse": "Tanambao, Fianarantsoa",
  "latitude": -21.4527,
  "longitude": 47.0857,
  "statut": "actif"
}
```

- Body de création et de modification : `nom`, `adresse`, `latitude`, `longitude`, `statut` (`actif | inactif`).
- `latitude`, `longitude` : DECIMAL(9,6), peuvent arriver en chaîne.

## Zones — GET, POST /zones ; GET, PATCH, DELETE /zones/:id

Lecture : A, G. Écriture : A.

```json
{
  "id_zone": 1,
  "id_depot": 1,
  "nom_zone": "Fianarantsoa ville",
  "description": null,
  "ville": "Fianarantsoa",
  "limites_geographiques": {
    "type": "Polygon",
    "coordinates": [[[47.07, -21.44], [47.12, -21.44], [47.12, -21.47], [47.07, -21.47], [47.07, -21.44]]]
  },
  "statut": "active"
}
```

- Body : `nom_zone`, `ville`, `description` (facultative), `id_depot` (obligatoire), `statut` (`active | inactive`), `limites_geographiques` (facultatif).
- `limites_geographiques` : GeoJSON `Polygon`, anneau fermé, coordonnées **[longitude, latitude]**. Non envoyé si moins de 3 points.
- **Important** : la vérification « adresse desservie » des demandes utilise ce polygone. Sans zone avec polygone couvrant l'adresse : 400 `VALIDATION_ERROR` sur `adresse_recuperation` / `adresse_livraison` ; sans aucune zone avec polygone : 409 `NO_SERVED_ZONE`.
- Une zone dépend d'un seul dépôt ; un dépôt peut desservir plusieurs zones. `(nom_zone, ville)` est unique.

## Véhicules — GET, POST /vehicules ; GET, PATCH, DELETE /vehicules/:id

Accès : A, G (lecture et écriture).

```json
{
  "id_vehicule": 5,
  "id_zone": 1,
  "immatriculation": "FICAR",
  "marque": "Yamaha",
  "modele": "YBR",
  "type_vehicule": "moto",
  "carburant": "essence",
  "capacite_poids": 50,
  "statut": "disponible"
}
```

- Body : `immatriculation` (unique), `marque`, `modele`, `type_vehicule`, `carburant`, `capacite_poids` (kg, > 0), `id_zone`, `statut`.
- `carburant` ∈ `essence | diesel | electrique | hybride | autre`.
- `type_vehicule` est un texte libre en base ; l'interface propose `moto`, `voiture`, `camionnette`, `camion`.
- `statut` ∈ `disponible | en_service | en_maintenance | hors_service`. `en_service` est géré par le système (acceptation / fin de mission) : ne pas le positionner à la main.
- Suppression : désactivation si le véhicule a un historique.

## Tarifs

### GET /tarifs/actif — connecté [WEB]

Renvoie directement l'objet tarif actif (404 s'il n'y en a pas).

```json
{
  "id_tarif": 2,
  "frais_base": 1000,
  "prix_par_km": 500,
  "prix_par_kg": 200,
  "actif": 1,
  "date_creation": "2026-11-15T10:00:00.000Z",
  "id_utilisateur": 1
}
```

Valeurs **déduites** des frais observés (formule `frais_base + prix_par_km × distance + prix_par_kg × poids`) : demande 5 (4,85 km, 1 kg → 3 625 estimés ; 3,2 kg → 4 065 définitifs) et demande 6 (2,7 km, 11 kg → 4 550) donnent 1 000 / 500 / 200. À confirmer.

### GET /tarifs — A [WEB]

Liste paginée des tarifs, mêmes champs.

### POST /tarifs — A [WEB]

```json
{ "frais_base": 1000, "prix_par_km": 500, "prix_par_kg": 200, "activer": true }
```

- `activer: true` active immédiatement (l'ancien tarif actif est désactivé). Un seul tarif actif à la fois.
- Un tarif n'est jamais modifié : on en crée un nouveau. Les demandes déjà créées gardent leurs frais.

### POST /tarifs/:id/activer — A [WEB]

Sans body. Active ce tarif et désactive l'ancien.

### GET /tarifs/simuler?distance=&poids= — connecté [À CAPTURER]

Non utilisée par le web (le simulateur calcule en local avec le tarif actif). Forme de la réponse à capturer si le mobile veut une estimation avant création.

## Paramètres

### GET /parametres — A, G [À CAPTURER]

Forme exacte non capturée. Le web accepte `[{ "cle", "valeur", "description", "date_modification" }]` ou un objet `{ cle: valeur }`.

| Clé | Valeur par défaut | Sens |
| --- | --- | --- |
| `jour_livraison_commune` | `6` | Jour de redistribution des livraisons inachevées : 1 = lundi … 7 = dimanche (6 = samedi) |
| `delai_reponse_livreur_min` | `15` | Minutes avant expiration d'une proposition de mission |
| `delai_paiement_min` | `30` | Minutes laissées à l'expéditeur pour payer après la vérification du colis |

Vérifié par les données : `expire_le` = `date_proposition` + 15 min ; `paiement_avant` = date de vérification + 30 min.

### PATCH /parametres/:cle — A ; G pour `jour_livraison_commune` seulement [WEB]

```json
{ "valeur": 6 }
```

- L'administrateur modifie les trois clés ; le gestionnaire seulement `jour_livraison_commune`.
- Le changement du jour commun s'applique au prochain cycle.
- Erreurs 400/409 : message affiché tel quel.
