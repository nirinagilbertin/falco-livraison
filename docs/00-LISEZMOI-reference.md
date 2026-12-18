# Falco Livraison — Documentation de référence

Dernière mise à jour des données de test : 4 décembre 2026.
Objectif : éviter de refaire les tests d'API pendant le développement mobile et les évolutions. Chaque route est documentée avec son accès, son body, sa réponse et ses erreurs.

## Contenu

| Fichier | Sujet |
| --- | --- |
| 01-api-conventions-auth.md | Conventions, erreurs, matrice complète des routes, authentification |
| 02-api-comptes-livreurs.md | Utilisateurs internes, livreurs, profil |
| 03-api-ressources-configuration.md | Dépôts, zones, véhicules, tarifs, paramètres |
| 04-api-demandes-paiements.md | Demandes et paiements simulés |
| 05-api-livraisons-missions.md | Livraisons, affectations, exécution par le livreur, dépôt, redistribution |
| 06-api-geolocalisation-suivi.md | Positions, trajet, itinéraire |
| 07-api-incidents-alertes-notifications.md | Incidents, alertes, notifications |
| 08-api-statistiques-paiements-audit.md | Statistiques, liste des paiements, journal d'audit |
| 09-regles-metier-enums-cycles.md | Règles de gestion, énumérations, cycles de vie, schéma de données |
| 10-guide-application-mobile.md | Parcours et correspondance écrans / routes pour le mobile |
| 11-donnees-de-test.md | Comptes et identifiants de test, état des données |
| 12-points-ouverts-et-ameliorations.md | Ce qu'il reste à capturer, écarts, idées d'évolution |
| 13-frontend-web-etat.md | État de l'application web (architecture, conventions, décisions) |

## Légende de fiabilité

- **[VÉRIFIÉ]** : réponse réelle capturée dans Postman.
- **[WEB]** : appel fonctionnel depuis l'application web ; réponse brute non capturée, forme déduite du code web validé en recette.
- **[À CAPTURER]** : inconnu à ce jour (voir fichier 12).

## Conventions générales

- Noms de champs en `snake_case`, identiques aux colonnes de la base MySQL.
- Dates au format ISO 8601 en UTC (`2026-12-03T07:08:24.000Z`).
- Monnaie : Ariary (Ar). Les montants sont des nombres entiers dans les réponses observées (ex. `4065`). MySQL peut renvoyer les `DECIMAL` sous forme de chaîne : convertir avec `Number()` côté client.
- Numéro de suivi : `FAL-AAAA-NNNNNN` (ex. `FAL-2026-000006`).
- Variable Postman : `{{base_url}}` = `http://localhost:3000/api`.
- Stack : Node.js + Express + MySQL (backend), Angular 21 + Tailwind 4 + PrimeNG 21 (web), React Native (mobile prévu).

## Périmètre

- Application web : administrateur, gestionnaire, superviseur, partenaire commercial.
- Application mobile : client, partenaire commercial, livreur.
- Hors périmètre : vente en ligne, transactions réelles, tournées multi-livraisons, notifications externes (SMS, e-mail, push), retour du colis à l'expéditeur.
