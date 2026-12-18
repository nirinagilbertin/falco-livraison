# Points ouverts et améliorations

## 1. À capturer avant ou pendant le développement mobile

Chaque point : faire l'appel dans Postman, puis reporter la réponse dans le fichier indiqué.

| # | Appel | Pourquoi | Fichier |
| --- | --- | --- | --- |
| 1 | `POST /auth/refresh` (jeton valide) | Renouvellement silencieux de session | 01 |
| 2 | `GET /auth/me` (un compte de chaque rôle, dont livreur) | Forme exacte du profil par rôle | 01 |
| 3 | `POST /auth/register` en tant que **client** (sans `secteur`) | Inscription mobile client | 01 |
| 4 | `GET /parametres` | Forme exacte ; affichage des délais côté mobile | 03 |
| 5 | `GET /tarifs/actif`, `GET /tarifs/simuler?distance=5&poids=3` | Estimation de frais avant création de demande (mobile) | 03 |
| 6 | `GET /livraisons/:id/livreurs-eligibles` avec au moins un éligible | Forme d'un éligible | 05 |
| 7 | `POST /affectations/:id/refuser` (body éventuel, réponse) | Écran « refuser une mission » | 05 |
| 8 | `POST /livraisons/:id/livrer` et `POST /livraisons/:id/echec` (réponses) | Écrans de remise et d'échec | 05 |
| 9 | Valeurs acceptées pour `motif_type` de `echec` | Liste des motifs à proposer au livreur | 05 |
| 10 | `POST /livraisons/:id/recuperer` avant paiement (erreur) | Message et code à afficher si le paiement manque | 05 |
| 11 | `POST /livraisons/:id/verifier` avec dimensions corrigées | Les dimensions sont-elles modifiables ? | 05 |
| 12 | `GET /affectations/:id` (détail mission) | Forme exacte et statut de paiement visible ? | 05 |
| 13 | `GET /livraisons/:id/position` hors `en_cours` pour un expéditeur ; livraison `en_cours` sans position | Codes d'erreur et cas vide | 06 |
| 14 | `GET /livraisons/:id/itineraire` pour une livraison `affectee` | Valeur de `etape` avant récupération | 06 |
| 15 | `GET /statistiques/moi` avec un compte **livreur** | Écran « Mes statistiques » du mobile | 08 |
| 16 | `POST /notifications/:id/lire`, `POST /notifications/lire-tout` | Réponses | 07 |
| 17 | `GET /notifications` avec un compte livreur (types de notifications mission) | Types et libellés des notifications livreur | 07 |
| 18 | `DELETE` d'une ressource avec historique (utilisateur, livreur, véhicule, zone, dépôt) | Code d'erreur 409 et comportement (désactivation ou refus) | 02, 03 |
| 19 | `GET /demandes/:id` et `POST /demandes` (réponses brutes de succès) | Fixer la forme exacte du détail | 04 |
| 20 | Opérateurs mobile money acceptés (autres que `mvola`, `orange_money`) | Liste du sélecteur | 04 |
| 21 | Format des chemins d'erreur de tableau (`colis.0.libelle` ou `colis[0].libelle`) | Affichage des erreurs sur les colis | 01 |
| 22 | `GET /audit` avec filtres éventuels (`action`, `type_objet`, `du`, `au`) | Filtres de la page d'audit | 08 |

## 2. Écarts connus avec le cahier des charges

| Écart | Raison | État |
| --- | --- | --- |
| Photo de profil (facultative) | Aucune route d'envoi de fichier dans l'API | À ajouter côté backend, puis web et mobile |
| Expiration de session après inactivité (§5.4 du cahier) | Mise en archive par décision | À reprendre : déconnexion après 30 min d'inactivité + `/auth/refresh` |
| Configuration de production | Reportée par décision | À faire plus tard (URL de l'API, CORS, HTTPS, variables d'environnement) |
| Export des rapports (PDF / Excel) | Hors API et hors cahier | Hors périmètre sauf demande |
| Impression / téléchargement du reçu | Reçu affiché à l'écran uniquement | Facultatif |

## 3. Idées d'amélioration

- **Temps réel** : remplacer l'interrogation périodique par SSE ou WebSocket (positions, notifications, statut de paiement) ; à terme, notifications push pour le mobile (aujourd'hui hors périmètre).
- **Notification au livreur du paiement validé** : vérifier qu'elle existe ; sinon l'ajouter (le livreur doit savoir quand récupérer le colis).
- **Filtres d'audit** : par compte, action, type d'objet, période.
- **Recherche dans les listes déroulantes** : les listes de zones, dépôts, véhicules et livreurs sont chargées avec `limit=100` ; prévoir une recherche côté serveur au-delà.
- **Estimation des frais avant envoi** : exposer une estimation à partir des adresses (distance par routage) pour l'afficher avant la création de la demande.
- **Géocodage** : si Nominatim devient limitant (usage, disponibilité), héberger un service de géocodage ou passer par le backend.
- **Réaffectation d'une mission acceptée** (aujourd'hui seules les propositions en attente peuvent être annulées).
- **Historique des tentatives de redistribution** : il se déduit de l'historique de statuts ; un affichage dédié est possible.
- **Tests automatisés** : fichiers `.spec.ts` conservés dans le web ; tests de bout en bout à écrire à partir de la séquence du fichier 11.
- **Devise** : afficher « Ar » partout (fait en partie dans le web, voir fichier 13).

## 4. Décisions prises

- Paiement **après** la vérification du colis (frais définitifs avec le poids réel).
- Pas de livraison partielle ; un livreur = une livraison à la fois.
- Notifications dans l'application uniquement.
- PrimeNG volontairement en version 21 (la 22 est sous licence PrimeUI).
- Fichiers de test (`.spec.ts`) générés conservés ; doublon du type `Params` dans les services web non centralisé.
- Session et production mises en archive.
