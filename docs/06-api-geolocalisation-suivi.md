# Géolocalisation et suivi

## POST /positions — L [VÉRIFIÉ]

Le livreur partage sa position même lorsqu'il est libre (si l'autorisation GPS est accordée).

Body :

```json
{ "latitude": -21.429, "longitude": 47.1065 }
```

Réponse 200 :

```json
{
  "success": true,
  "message": "Position enregistrée",
  "data": { "latitude": -21.429, "longitude": 47.1065, "id_livraison": 6, "historique_enregistre": true }
}
```

- `id_livraison` : livraison en cours du livreur, rattachée automatiquement (`null` si libre).
- Met à jour la dernière position connue (utilisée pour choisir le livreur le plus proche) et ajoute une ligne à l'historique (purgé selon une durée limitée côté serveur).
- Cadence conseillée pour le mobile : toutes les 10 à 15 secondes pendant une mission, plus rarement quand le livreur est libre (le web actualise toutes les 15 s).

## GET /positions — A, G, S [VÉRIFIÉ]

Renvoie un **tableau** (pas de `meta`), un élément par livreur :

```json
{
  "success": true,
  "data": [
    {
      "id_livreur": 3,
      "prenom": "pepe",
      "nom": "rene",
      "telephone": "0321025656",
      "disponibilite": "occupe",
      "latitude": -21.45,
      "longitude": 47.095,
      "date_position": "2026-12-02T12:49:26.000Z",
      "age_secondes": 179,
      "numero_suivi_en_cours": "FAL-2026-000006",
      "ancienne": false
    },
    {
      "id_livreur": 5,
      "prenom": "roy",
      "nom": "fianaroi",
      "telephone": "0375625588",
      "disponibilite": "libre",
      "latitude": null,
      "longitude": null,
      "date_position": null,
      "age_secondes": null,
      "numero_suivi_en_cours": null,
      "ancienne": false
    }
  ]
}
```

- Livreur sans position : `latitude`, `longitude`, `date_position`, `age_secondes` à `null`.
- `ancienne` : `true` quand la position est trop vieille. Seuil **déduit** des observations : environ 5 minutes (286 s → `false`, 544 s → `true`).

## GET /livraisons/:id/position — E (propriétaire, livraison `en_cours`), A, G, S [VÉRIFIÉ]

Personnel :

```json
{
  "success": true,
  "data": {
    "id_livraison": 6,
    "numero_suivi": "FAL-2026-000006",
    "statut": "en_cours",
    "livreur": { "id_livreur": 3, "prenom": "pepe", "nom": "rene" },
    "position": { "latitude": -21.45, "longitude": 47.095, "date_position": "2026-12-02T12:49:26.000Z", "age_secondes": 286, "ancienne": false }
  }
}
```

Expéditeur : même réponse **sans** `livreur`. Pour un expéditeur, la route n'est autorisée que pendant `en_cours` ; l'erreur renvoyée hors `en_cours` n'est pas capturée (le web n'appelle la route que lorsque la livraison est `en_cours`). Une livraison sans position reçue : `position` vide (comportement exact à confirmer).

## GET /livraisons/:id/trajet — A, G, S [VÉRIFIÉ]

Trajet réellement parcouru (historique des positions de la livraison) :

```json
{
  "success": true,
  "data": {
    "id_livraison": 6,
    "numero_suivi": "FAL-2026-000006",
    "nombre_points": 3,
    "points": [
      { "latitude": -21.429, "longitude": 47.1065, "date_enregistrement": "2026-12-02T12:40:17.000Z" },
      { "latitude": -21.44, "longitude": 47.1, "date_enregistrement": "2026-12-02T12:48:25.000Z" },
      { "latitude": -21.45, "longitude": 47.095, "date_enregistrement": "2026-12-02T12:49:26.000Z" }
    ]
  }
}
```

## GET /livraisons/:id/itineraire — L affecté, A, G, S [VÉRIFIÉ]

Distance, durée et tracé jusqu'à la prochaine étape :

```json
{
  "success": true,
  "data": {
    "id_livraison": 6,
    "etape": "livraison",
    "depart": { "latitude": -21.45, "longitude": 47.095, "source": "position_livreur" },
    "arrivee": { "latitude": -21.468953, "longitude": 47.08635, "adresse": "Ambatovory, Fianarantsoa…" },
    "distance_km": 3.43,
    "duree_min": 4,
    "geometrie": {
      "type": "LineString",
      "coordinates": [[47.09486, -21.451692], [47.094715, -21.451766], [47.086336, -21.46893]]
    },
    "approximation": false
  }
}
```

- `geometrie.coordinates` : GeoJSON **[longitude, latitude]** (inverser pour Leaflet / React Native Maps). Le vrai tracé compte plus d'une centaine de points ; l'exemple est tronqué.
- `etape` : `livraison` observé (livreur en route vers la livraison). Valeur attendue avant la récupération : `recuperation` [À CAPTURER].
- `depart.source` : `position_livreur` observé.
- `approximation: true` : le service de routage est indisponible, le tracé est une ligne droite (le web le trace en pointillé).

## Conseils d'affichage

- Carte : tuiles OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) avec attribution.
- Géocodage des adresses (hors API) : Nominatim `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=mg&accept-language=fr&q=…` — déclenché par l'utilisateur (pas de saisie semi-automatique), 1 requête par seconde maximum.
- Centre par défaut : Fianarantsoa (`-21.45, 47.08`).
