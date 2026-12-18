# Comptes internes, livreurs

## GET /utilisateurs — A [VÉRIFIÉ]

Liste **tous** les comptes (internes, livreurs, expéditeurs). Paramètres : `page`, `limit`, `role` (filtre utilisé par le web).

Réponse 200 (lignes abrégées) :

```json
{
  "success": true,
  "data": [
    {
      "id_compte": 6,
      "email": "agrivet@gmail.com",
      "nom_utilisateur": "Agrivet",
      "role": "expediteur",
      "statut": "actif",
      "mot_de_passe_temporaire": false,
      "date_creation": "2026-11-18T18:57:28.000Z",
      "derniere_connexion": null,
      "nom_complet": "Fournisseur",
      "telephone": "0324567815",
      "type_expediteur": "fournisseur"
    }
  ],
  "meta": { "page": 1, "limit": 2, "total": 6, "totalPages": 3 }
}
```

- Les champs de profil sont fusionnés dans la ligne : expéditeur → `nom_complet`, `telephone`, `type_expediteur` ; interne → `nom`, `prenom`, `telephone`.
- L'identifiant utilisé dans les routes `/utilisateurs/:id` est **`id_compte`** [WEB].

## POST /utilisateurs — A [VÉRIFIÉ]

Crée un compte interne. Un mot de passe temporaire est **généré par le serveur** et renvoyé **une seule fois**.

Body :

```json
{
  "role": "gestionnaire",
  "nom": "Rakoto",
  "prenom": "Jean",
  "telephone": "0341234567",
  "email": "gestionnaire@falco.local",
  "nom_utilisateur": "gest.rakoto"
}
```

- `role` ∈ `gestionnaire | superviseur`.

Réponse 201 :

```json
{
  "success": true,
  "message": "Compte créé : transmettez le mot de passe temporaire à son titulaire",
  "data": {
    "compte": {
      "id_compte": 7,
      "email": "gestionnaire@falco.local",
      "nom_utilisateur": "gest.rakoto",
      "role": "gestionnaire",
      "statut": "actif",
      "mot_de_passe_temporaire": true,
      "photo_profil": null,
      "date_creation": "2026-11-22T12:32:52.000Z",
      "derniere_connexion": null
    },
    "profil": { "id_utilisateur": 3, "id_compte": 7, "nom": "Rakoto", "prenom": "Jean", "telephone": "0341234567" },
    "mot_de_passe_initial": "9t6DXdPXPR"
  }
}
```

Erreurs : 400 (champs), 409 (e-mail ou nom d'utilisateur déjà utilisé).

## Autres routes sur les utilisateurs — A [WEB]

| Route | Body | Effet |
| --- | --- | --- |
| GET /utilisateurs/:id | — | Détail |
| PATCH /utilisateurs/:id/role | `{ "role": "superviseur" }` | Gestionnaire ↔ superviseur uniquement |
| POST /utilisateurs/:id/suspendre | `{}` | Suspend (connexion refusée ensuite) |
| POST /utilisateurs/:id/reactiver | `{}` | Réactive |
| DELETE /utilisateurs/:id | — | Suppression définitive seulement sans historique, sinon 409 (suspendre à la place) |

Réponses de succès non capturées ; le web recharge la liste après chaque action. Un administrateur ne peut pas agir sur son propre compte (le web masque les boutons).

## GET /livreurs — A, G [VÉRIFIÉ]

Réponse 200 (ligne de liste) :

```json
{
  "success": true,
  "data": [
    {
      "id_livreur": 2,
      "id_compte": 8,
      "email": "livreur@falco.local",
      "statut_compte": "actif",
      "nom": "Rabe",
      "prenom": "Paul",
      "telephone": "0344444444",
      "cin": "101010101010",
      "disponibilite": "libre",
      "id_vehicule": 1,
      "immatriculation": "TST-MWHSLWVU",
      "permis": ["A", "B"],
      "nb_zones": 1
    }
  ],
  "meta": { "page": 1, "limit": 2, "total": 2, "totalPages": 1 }
}
```

## POST /livreurs — A, G [VÉRIFIÉ]

Body (forme validée par le web) :

```json
{
  "nom": "Rabe",
  "prenom": "Paul",
  "telephone": "0344444444",
  "cin": "101010101010",
  "email": "livreur@falco.local",
  "nom_utilisateur": "livreur.rabe",
  "id_vehicule": 1,
  "permis": ["A", "B"],
  "zones": [1]
}
```

- `id_vehicule` facultatif (un livreur sans véhicule ne peut pas recevoir de mission). `permis` : catégories (`A`, `B`, `C`…), au moins une. `zones` : identifiants de zones, au moins une.
- `cin` unique. Mot de passe temporaire généré et renvoyé une seule fois.

Réponse 201 (détail complet, identique à `GET /livreurs/:id` plus `mot_de_passe_initial`) :

```json
{
  "success": true,
  "message": "Livreur créé : transmettez-lui le mot de passe temporaire",
  "data": {
    "id_livreur": 2,
    "id_compte": 8,
    "email": "livreur@falco.local",
    "nom_utilisateur": "livreur.rabe",
    "statut_compte": "actif",
    "derniere_connexion": null,
    "nom": "Rabe",
    "prenom": "Paul",
    "telephone": "0344444444",
    "cin": "101010101010",
    "disponibilite": "libre",
    "derniere_latitude": null,
    "derniere_longitude": null,
    "date_derniere_position": null,
    "mot_de_passe_temporaire": true,
    "id_vehicule": 1,
    "vehicule": {
      "id_vehicule": 1,
      "immatriculation": "TST-MWHSLWVU",
      "marque": "Test",
      "modele": "Test",
      "type_vehicule": "moto",
      "capacite_poids": 50,
      "statut": "disponible"
    },
    "permis": ["A", "B"],
    "zones": [{ "id_zone": 1, "nom_zone": "TEST Zone mwhslwvu", "ville": "TEST mwhslwvu", "statut": "active" }],
    "mot_de_passe_initial": "i4SbfdSo9i"
  }
}
```

## GET / PATCH / DELETE /livreurs/:id — A, G

- GET : détail (forme ci-dessus, sans `mot_de_passe_initial`) [WEB].
- PATCH (e-mail et nom d'utilisateur non modifiables) [WEB] :

```json
{
  "nom": "Rabe",
  "prenom": "Paul",
  "telephone": "0344444444",
  "cin": "101010101010",
  "id_vehicule": 1,
  "permis": ["A", "B"],
  "zones": [1, 2]
}
```

- `id_vehicule: null` pour retirer le véhicule habituel (accepté depuis le web).
- DELETE : suppression, ou désactivation si le livreur a un historique (le web recharge simplement la liste).

## Règles liées

- Seuls l'administrateur et le gestionnaire créent des comptes livreurs ; le gestionnaire ne crée jamais d'autre type de compte.
- Un véhicule peut être le véhicule habituel de plusieurs livreurs, mais pas utilisé simultanément (`en_service`).
- La position la plus récente d'un livreur est aussi dans `livreur.derniere_latitude`, `derniere_longitude`, `date_derniere_position`.
