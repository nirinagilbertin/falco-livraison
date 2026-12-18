# Conventions, erreurs, routes et authentification

## Base et en-têtes

- Base : `http://localhost:3000/api` (développement).
- Depuis un émulateur Android : `http://10.0.2.2:3000/api`. Simulateur iOS : `http://localhost:3000/api`. Téléphone réel : IP locale de la machine (même réseau Wi-Fi).
- Routes protégées : en-tête `Authorization: Bearer <jeton>`.
- Corps JSON : `Content-Type: application/json`.

## Format des réponses

Succès :

```json
{ "success": true, "message": "optionnel", "data": {}, "meta": {} }
```

Erreur :

```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Données invalides", "details": [] } }
```

Particularité : sur un paiement refusé (402), la réponse contient aussi `data.paiement` (voir fichier 04).

## Pagination

- Paramètres : `?page=1&limit=20` (100 maximum).
- `meta` : `page`, `limit`, `total`, `totalPages` (+ champs propres à certaines listes : `non_lues` pour les notifications, `total_valide` pour les paiements).
- Exceptions **sans** pagination (renvoient un simple tableau dans `data`) : `GET /positions`, `GET /livraisons/:id/livreurs-eligibles`.

## Erreurs de validation [VÉRIFIÉ]

HTTP 400, `code: "VALIDATION_ERROR"`, `details` = un élément par champ fautif :

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Données invalides",
    "details": [
      { "in": "body", "field": "email", "message": "Entrée invalide : chaîne de caractères attendu, indéfini reçu" },
      { "in": "body", "field": "latitude_recuperation", "message": "Entrée invalide : nombre attendu, NaN reçu" },
      { "in": "body", "field": "type_incident", "message": "Type invalide : colis_non_conforme, adresse_incorrecte, expediteur_absent, colis_endommage, retard, accident, autre" }
    ]
  }
}
```

- `field` = nom du champ du body (`adresse_recuperation`, `type_incident`…). Pour des tableaux, le format du chemin n'est pas capturé : prévoir `colis.0.libelle` et `colis[0].libelle`.
- Un envoi `{}` sur une route POST est un moyen rapide de lister ses champs obligatoires.
- Les erreurs métier de zone sont aussi des `VALIDATION_ERROR` (ex. `field: "adresse_recuperation"`, message « L'adresse de récupération est hors des zones desservies »).

## Codes d'erreur

| HTTP | code | Signification | Statut |
| --- | --- | --- | --- |
| 400 | VALIDATION_ERROR | Données invalides (voir `details`) | VÉRIFIÉ |
| 401 | UNAUTHORIZED | Jeton absent ou invalide, ou identifiants incorrects | API.md |
| 401 | TOKEN_EXPIRED | Jeton expiré | API.md |
| 402 | PAYMENT_FAILED | Paiement simulé refusé (`error.message` = motif) | VÉRIFIÉ |
| 403 | FORBIDDEN | Rôle non autorisé / ressource d'un autre utilisateur | API.md |
| 403 | ACCOUNT_SUSPENDED | Compte suspendu | API.md |
| 403 | PASSWORD_CHANGE_REQUIRED | Mot de passe temporaire à changer | API.md |
| 404 | NOT_FOUND | Ressource introuvable | API.md |
| 409 | PROPOSITION_EN_ATTENTE | Une proposition est déjà en attente pour la livraison | VÉRIFIÉ |
| 409 | NO_SERVED_ZONE | Aucune zone avec polygone n'est configurée | notes backend |
| 409 | NO_ACTIVE_TARIFF | Aucun tarif actif | notes backend |
| 409 | (autres conflits métier) | Annulation d'une demande déjà annulée ou validée, suppression avec historique, livreur non éligible… | API.md |
| 429 | (trop de tentatives) | Limitation de débit sur la connexion | API.md |

## Matrice des routes et accès

Rôles : `administrateur` (A), `gestionnaire` (G), `superviseur` (S), `livreur` (L), `expediteur` (E : client ou partenaire commercial).

| Méthode | Route | Accès | Rôle de la route |
| --- | --- | --- | --- |
| GET | /health, /health/db | public | État du serveur et de la base |
| POST | /auth/register | public | Inscription d'un expéditeur |
| POST | /auth/login | public | Connexion par e-mail |
| POST | /auth/refresh | connecté | Renouvelle le jeton |
| GET | /auth/me | connecté | Compte et profil |
| POST | /auth/change-password | connecté | Change le mot de passe |
| PATCH | /profil | connecté | Modifie son profil |
| GET, POST | /utilisateurs | A | Liste, création (gestionnaire, superviseur) |
| GET, DELETE | /utilisateurs/:id | A | Détail, suppression (sans historique) |
| PATCH | /utilisateurs/:id/role | A | Gestionnaire ↔ superviseur |
| POST | /utilisateurs/:id/suspendre, /reactiver | A | Suspension, réactivation |
| GET, POST | /livreurs | A, G | Liste, création |
| GET, PATCH, DELETE | /livreurs/:id | A, G | Détail, modification, suppression ou désactivation |
| GET, POST | /vehicules | lecture A, G ; écriture A, G | Liste, création |
| GET, PATCH, DELETE | /vehicules/:id | A, G | Détail, modification, suppression ou désactivation |
| GET, POST | /zones, /depots | lecture A, G ; écriture A | Liste, création |
| GET, PATCH, DELETE | /zones/:id, /depots/:id | lecture A, G ; écriture A | Détail, modification, suppression ou désactivation |
| GET | /tarifs/actif, /tarifs/simuler?distance=&poids= | connecté | Tarif actif, estimation des frais |
| GET, POST | /tarifs | A | Liste, création (`activer: true` pour l'activer) |
| GET | /tarifs/:id | A | Détail |
| POST | /tarifs/:id/activer | A | Active un tarif (désactive l'ancien) |
| GET | /parametres | A, G | Jour commun, délais |
| PATCH | /parametres/:cle | A ; G pour `jour_livraison_commune` | `{"valeur": 6}` |
| POST | /demandes | E | Crée une demande |
| GET | /demandes, /demandes/:id | E (les siennes), A, G, S | Consultation |
| POST | /demandes/:id/annuler | E | Annule tant que non validée |
| POST | /demandes/:id/paiements | E | Paiement simulé : 201 validé, 402 échoué |
| GET | /demandes/:id/paiements | E, A | Récapitulatif et tentatives |
| GET | /livraisons, /livraisons/:id | A, G, S | Suivi (filtres `statut`, `q`, `sans_livreur`) |
| GET | /livraisons/:id/livreurs-eligibles | A, G | Livreurs éligibles, du plus proche au plus éloigné |
| POST | /livraisons/:id/affecter | A, G | `{"id_livreur": 3}` |
| POST | /livraisons/:id/relancer-recherche | A, G | Relance la recherche automatique |
| POST | /livraisons/:id/affecter-depot | A, G | Impose un livreur pour une reprise au dépôt |
| POST | /livraisons/redistribution/lancer | A, G | Lance la redistribution tout de suite |
| GET | /affectations | L | Ses propositions et missions (`?statut=`) |
| GET | /affectations/:id | L propriétaire, A, G, S | Détail |
| POST | /affectations/:id/accepter, /refuser | L | Réponse à une mission |
| POST | /affectations/:id/annuler | A, G | Annule une proposition en attente |
| POST | /livraisons/:id/verifier | L affecté | Vérification du colis, frais définitifs |
| POST | /livraisons/:id/recuperer | L affecté | Après paiement validé |
| POST | /livraisons/:id/livrer | L affecté | Remise au destinataire |
| POST | /livraisons/:id/echec | L affecté | Signale un échec de remise |
| POST | /livraisons/:id/confirmer-depot | A, G | Colis déposé, livreur libéré |
| POST | /positions | L | Envoie la position GPS |
| GET | /positions | A, G, S | Dernières positions des livreurs |
| GET | /livraisons/:id/position | E (pendant `en_cours`), A, G, S | Position du livreur |
| GET | /livraisons/:id/trajet | A, G, S | Trajet enregistré |
| GET | /livraisons/:id/itineraire | L affecté, A, G, S | Distance, durée, tracé GeoJSON |
| POST | /incidents | L, E | Déclare un incident |
| GET | /incidents, /incidents/:id | A, G, S (tout) ; L, E (les leurs) | Consultation |
| POST | /incidents/:id/prendre-en-charge, /resoudre | A, G | Traitement |
| GET | /alertes, /alertes/:id | A, G, S | Consultation |
| POST | /alertes/:id/prendre-en-charge, /resoudre | A, G | Traitement |
| GET | /notifications | connecté | Mes notifications (`meta.non_lues`) |
| POST | /notifications/:id/lire, /notifications/lire-tout | connecté | Marquer comme lues |
| GET | /statistiques/tableau-de-bord, /evolution, /livreurs | A, S | Chiffres clés, séries, performance (`?du=&au=`) |
| GET | /statistiques/moi | E, L | Statistiques personnelles |
| GET | /paiements | A | Paiements (filtres `statut`, `mode_paiement`, `du`, `au`, `q`) |
| GET | /audit | A | Journal d'audit |

## Authentification

### Jeton

- JWT signé (HS256). Charge utile observée : `{ "role": "livreur", "iat": …, "exp": …, "sub": "10" }` où `sub` = `id_compte` (chaîne).
- Durée : `expires_in = 259200` secondes (3 jours).
- Les routes protégées exigent aussi un compte `actif` et un mot de passe non temporaire.

### POST /auth/login — public [VÉRIFIÉ]

Body :

```json
{ "email": "admin@falco.local", "mot_de_passe": "••••••••" }
```

Réponse 200 :

```json
{
  "success": true,
  "data": {
    "token": "<jwt>",
    "expires_in": 259200,
    "compte": {
      "id_compte": 1,
      "email": "admin@falco.local",
      "nom_utilisateur": "admin",
      "role": "administrateur",
      "statut": "actif",
      "mot_de_passe_temporaire": false,
      "photo_profil": null,
      "date_creation": "2026-10-28T06:28:56.000Z",
      "derniere_connexion": "2026-11-27T12:25:03.000Z"
    }
  }
}
```

- `role` ∈ `administrateur | gestionnaire | superviseur | livreur | expediteur`.
- Identifiants incorrects : 401 (message affiché tel quel par le web). Compte suspendu : 403 `ACCOUNT_SUSPENDED`. Trop de tentatives : 429.
- Tant que `mot_de_passe_temporaire` vaut `true`, seules `/auth/me` et `/auth/change-password` répondent (les autres : 403 `PASSWORD_CHANGE_REQUIRED`).
- L'application web refuse la connexion d'un `livreur` (message côté client, pas une règle serveur).

### POST /auth/change-password — connecté [VÉRIFIÉ]

Body :

```json
{ "ancien_mot_de_passe": "9t6DXdPXPR", "nouveau_mot_de_passe": "NouveauMdp123" }
```

Réponse 200 (nouveau jeton à utiliser immédiatement) :

```json
{
  "success": true,
  "message": "Mot de passe modifié",
  "data": {
    "token": "<nouveau jwt>",
    "expires_in": 259200,
    "compte": {
      "id_compte": 10,
      "email": "renep@gmail.com",
      "nom_utilisateur": "rene",
      "role": "livreur",
      "statut": "actif",
      "mot_de_passe_temporaire": false,
      "photo_profil": null,
      "date_creation": "2026-11-23T07:52:39.000Z",
      "derniere_connexion": "2026-11-26T18:48:39.000Z"
    }
  }
}
```

- Body `{}` → 400 avec les champs `ancien_mot_de_passe` et `nouveau_mot_de_passe`.
- Règle de complexité du nouveau mot de passe : non capturée (le web impose 8 caractères minimum côté client).
- Un mauvais ancien mot de passe renvoie une erreur 4xx sans déconnexion (le web ne déconnecte pas sur cette route).

### POST /auth/register — public [WEB]

Body (partenaire commercial) :

```json
{
  "type_expediteur": "entreprise",
  "nom_complet": "Agrivet SARL",
  "secteur": "Agriculture",
  "email": "agrivet@gmail.com",
  "nom_utilisateur": "Agrivet",
  "telephone": "0324567815",
  "adresse": "Fianarantsoa",
  "mot_de_passe": "••••••••"
}
```

- `type_expediteur` ∈ `client | entreprise | fournisseur | commercant`.
- `adresse` facultative. `secteur` : réservé aux partenaires ; **pour un `client`, ne pas l'envoyer** (contrainte SQL `ck_expediteur_secteur`).
- E-mail ou nom d'utilisateur déjà utilisé : 409 (le web affiche `error.message`).
- Inscription **client** non testée depuis le web (le web n'inscrit que des partenaires) : [À CAPTURER] au premier essai mobile.
- Réponse de succès : non capturée (le web redirige vers la connexion).

### POST /auth/refresh — connecté [À CAPTURER]

Route prévue pour renouveler le jeton. Forme de la réponse et durée de vie à capturer avant d'implémenter le renouvellement silencieux.

### GET /auth/me — connecté [WEB]

Renvoie le compte et son profil. Le web lit (formes tolérées : `{ compte, profil }` ou compte à plat) :

- `compte` : mêmes champs que dans la réponse de login.
- `profil` :
  - tous les rôles : `telephone` ;
  - interne : `id_utilisateur`, `nom`, `prenom`, `telephone` ;
  - expéditeur : `type_expediteur`, `nom_complet`, `telephone`, `adresse`, `secteur` ;
  - livreur : `id_livreur`, `nom`, `prenom`, `telephone`, `cin`… (non capturé).

### PATCH /profil — connecté [WEB]

Champs selon le rôle (validés depuis le web) :

```json
{ "telephone": "0345678912", "nom_complet": "Commercant test", "adresse": "Fianarantsoa", "secteur": "Commerce" }
```

- Tous : `telephone`. Expéditeur : en plus `nom_complet`, `adresse`, `secteur` (partenaires seulement, jamais pour un `client`).
- Photo de profil : aucune route d'envoi de fichier à ce jour (voir fichier 12).
