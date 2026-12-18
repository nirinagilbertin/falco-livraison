# Guide pour l'application mobile (React Native)

Trois profils : **livreur**, **client**, **partenaire commercial**. Client et partenaire utilisent les mêmes routes (rôle `expediteur`). Le livreur n'a pas accès à l'application web.

## Règles techniques communes

- **Jeton** : stocker dans un stockage sécurisé (Keychain / Keystore). Durée 3 jours (`expires_in = 259200`). Sur 401 (`TOKEN_EXPIRED` ou `UNAUTHORIZED`) : vider le jeton et revenir à la connexion (ou renouveler avec `/auth/refresh` une fois sa réponse capturée).
- **403 `PASSWORD_CHANGE_REQUIRED`** ou `compte.mot_de_passe_temporaire = true` au login : afficher uniquement l'écran « changer le mot de passe » (`POST /auth/change-password`), puis utiliser le **nouveau jeton** renvoyé.
- **403 `ACCOUNT_SUSPENDED`** : message et retour à la connexion.
- **Erreurs de validation** : afficher `details[].message` sous le champ `details[].field`.
- **Temps réel** : pas de push ni de websocket. Interroger régulièrement : notifications (60 s), missions et statuts (15 à 30 s en premier plan), position du livreur (15 s).
- **Décimaux** : convertir avec `Number()` (MySQL peut renvoyer des chaînes).
- **Monnaie** : Ariary (Ar), format `fr-FR`, sans décimales.
- **Carte** : OpenStreetMap (voir fichier 06), GeoJSON en **[lng, lat]**.
- **Adresses** : géocodage Nominatim hors API, puis coordonnées envoyées avec la demande.

## Parcours du livreur

1. **Connexion** (`/auth/login`). Premier accès : mot de passe temporaire → changer le mot de passe.
2. **Autorisation GPS** (premier plan et arrière-plan). Envoyer `POST /positions` toutes les 10 à 15 s en mission, moins souvent quand libre.
3. **Missions** : `GET /affectations?statut=en_attente`. Chaque proposition a un `expire_le` : afficher un compte à rebours, puis `POST /affectations/:id/accepter` ou `/refuser`. Une reprise au dépôt (`type_recuperation = "depot"`) doit être acceptée.
4. **Mission acceptée** : la réponse contient adresses, coordonnées, colis (`id_colis`), destinataires (`id_destinataire`), expéditeur (nom, téléphone) et `livraison.id_livraison`.
5. **Itinéraire** : `GET /livraisons/:id/itineraire` vers la récupération puis vers la livraison.
6. **Vérification chez l'expéditeur** : saisir le poids réel de **chaque** colis → `POST /livraisons/:id/verifier`. Afficher les frais définitifs. L'expéditeur dispose de `delai_paiement_min` minutes pour payer, sinon annulation automatique.
7. **Attendre le paiement** : la récupération n'est possible qu'après paiement validé. Moyen d'être informé : notifications ou consultation de la mission/livraison (moyen exact à confirmer, voir fichier 12).
8. **Récupération** : `POST /livraisons/:id/recuperer` (livraison `en_cours`).
9. **Remise** : demander à une personne de vérification son **CIN ou son téléphone** en face à face, comparer avec le nom et le téléphone de la mission, puis `POST /livraisons/:id/livrer` avec `id_destinataire` et `methode_verification`. Le CIN n'est pas saisi dans l'application.
10. **Échec** (identité non conforme ou destinataire absent) : `POST /livraisons/:id/echec` avec `motif_type` et `detail`, puis ramener le colis au dépôt. Le gestionnaire confirme le dépôt (le livreur redevient libre).
11. **Incident** : `POST /incidents` (`id_livraison`, `type_incident`, `description`).
12. **Statistiques personnelles** : `GET /statistiques/moi` (forme livreur à capturer).
13. **Notifications** : `GET /notifications`, `POST /notifications/:id/lire`, `POST /notifications/lire-tout`.

Un livreur ne traite qu'**une livraison à la fois** (pas de tournée).

## Parcours du client et du partenaire commercial

1. **Inscription** (`/auth/register`). Client : `type_expediteur = "client"`, **sans `secteur`**. Partenaire : type `entreprise | fournisseur | commercant` avec `secteur`.
2. **Nouvelle demande** (`POST /demandes`) : adresses (recherche Nominatim puis point sur la carte), 1 à 20 colis (nature, poids estimé, dimensions), 1 à 5 personnes de vérification (nom, téléphone). Pas de paiement à ce stade ; frais estimés affichés dans la réponse.
3. **Mes demandes** : `GET /demandes`, détail `GET /demandes/:id` (colis, destinataires, livraison, historique).
4. **Annulation** : `POST /demandes/:id/annuler` (motif facultatif), tant que la demande n'est pas validée.
5. **Paiement** : quand la demande est `verifiee`, `GET /demandes/:id/paiements` (montant définitif, `paiement_avant`), puis `POST /demandes/:id/paiements` (carte ou mobile money). 402 `PAYMENT_FAILED` → afficher `error.message` et laisser réessayer ; 201 → afficher le reçu (`data.recu`).
6. **Suivi** : tant que la livraison est `en_cours`, `GET /livraisons/:id/position` (id de livraison pris dans `demande.livraison.id_livraison`), toutes les 15 s.
7. **Incident** : `POST /incidents` sur une livraison non annulée.
8. **Statistiques** : `GET /statistiques/moi`.
9. **Notifications** : mêmes routes ; navigation vers la demande via `id_livraison` (voir fichier 07).
10. **Profil** : `GET /auth/me`, `PATCH /profil`, `POST /auth/change-password`.

Le destinataire n'a pas de compte et n'est jamais notifié par l'application.

## Correspondance statut → message utilisateur (proposition)

| Statut de la demande / livraison | Message |
| --- | --- |
| demande `en_attente` | Recherche d'un livreur en cours |
| livraison `affectee` | Un livreur est en route vers vous |
| demande `verifiee` | Colis vérifié : payez avant `paiement_avant` |
| demande `validee` + livraison `affectee` | Paiement reçu : le livreur récupère le colis |
| livraison `en_cours` | Colis en cours de livraison (suivi en direct) |
| livraison `terminee` | Colis livré |
| livraison `inachevee` | Remise impossible : colis au dépôt, nouvelle tentative au prochain jour commun |
| demande/livraison `annulee` | Demande annulée (afficher `motif_annulation`) |
