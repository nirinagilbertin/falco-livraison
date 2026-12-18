# Données de test (état au 4 décembre 2026)

Cet état est celui de la base de développement et peut avoir changé. Les mots de passe et jetons ne sont pas reproduits ici : les noter dans un gestionnaire de mots de passe. Les mots de passe temporaires affichés lors des créations ont été changés.

## Comptes

| id_compte | E-mail | Nom d'utilisateur | Rôle | Remarques |
| --- | --- | --- | --- | --- |
| 1 | <admin@falco.local> | admin | administrateur | |
| 7 | <gestionnaire@falco.local> | gest.rakoto | gestionnaire | Jean Rakoto (`id_utilisateur` 3) |
| 5 | <commercant@test.com> | Testeur | expediteur | « Commercant test », `type_expediteur` commercant, `id_expediteur` 2, tél. 0345678912 |
| 6 | <agrivet@gmail.com> | Agrivet | expediteur | Fournisseur, tél. 0324567815 |
| 8 | <livreur@falco.local> | livreur.rabe | livreur | Paul Rabe, `id_livreur` 2, CIN 101010101010, véhicule 1 |
| 3 | <livreur.mwhslwvu@test.local> | — | livreur | Livreur Test, `id_livreur` 1, CIN CINMWHSLWVU, véhicule 1 |
| 10 | <renep@gmail.com> | rene | livreur | pepe rene, `id_livreur` 3, tél. 0321025656, véhicule 5 |
| — | — | — | livreur | roy fianaroi, `id_livreur` 5, tél. 0375625588, véhicule 6 |

Au 4 décembre : 3 gestionnaires, 0 superviseur, 3 livreurs actifs, 3 expéditeurs actifs (selon les statistiques).

## Ressources

- Véhicules : `id_vehicule` 1 (TST-MWHSLWVU, moto, 50 kg), 5 (FICAR, moto), 6 (FICAR 2, moto).
- Zone `id_zone` 1 : zone de test (« TEST Zone mwhslwvu »). Une zone « Fianarantsoa ville » avec polygone large a été créée pour les demandes réelles (identifiant à relever).
- Tarif actif déduit : 1 000 / 500 / 200 (base / km / kg).
- Paramètres : jour commun 6 (samedi), réponse livreur 15 min, paiement 30 min (le délai de paiement a pu être modifié pendant les recettes).

## Demandes et livraisons connues

| id | Numéro de suivi | Situation observée |
| --- | --- | --- |
| 4 | FAL-2026-000004 | Annulée (alerte « aucun livreur » associée) |
| 5 | FAL-2026-000005 | Livraison `terminee`, payée : 4 065 Ar (carte 1111), 3 tentatives de paiement (0002, orange_money, 1111) |
| 6 | FAL-2026-000006 | Payée : 4 550 Ar, livraison `en_cours`, 3 positions enregistrées, incidents liés |
| 7 | FAL-2026-000007 | Livraison `en_attente`, alerte « aucun livreur », 2 propositions expirées pour roy fianaroi, incident résolu |

Autres : 3 incidents (n° 1 à 3, résolus), 7 alertes (3 de priorité élevée ouvertes), 130 entrées de journal d'audit au 3 décembre.

## Jeux de données de test réutilisables

Création de demande (avec coordonnées dans la zone de Fianarantsoa ville) :

```json
{
  "adresse_recuperation": "Tanambao, Fianarantsoa",
  "latitude_recuperation": -21.455974,
  "longitude_recuperation": 47.0942,
  "adresse_livraison": "Anjoma, Fianarantsoa",
  "latitude_livraison": -21.454318,
  "longitude_livraison": 47.087691,
  "colis": [{ "libelle": "Carton", "poids_estime": 5, "longueur": 30, "largeur": 20, "hauteur": 15, "instructions": "Fragile" }],
  "destinataires": [{ "nom": "RABENDRAINY", "prenom": "Nirina", "telephone": "0326465413" }]
}
```

(Les points de l'exemple du cahier `-21.45, 47.08` → `-21.47, 47.10` ne passent que si une zone avec polygone les couvre.)

Positions de test (livreur en mouvement) :

```json
{ "latitude": -21.4290, "longitude": 47.1065 }
{ "latitude": -21.4400, "longitude": 47.1000 }
{ "latitude": -21.4500, "longitude": 47.0950 }
```

Paiements de test : voir le tableau des scénarios du simulateur (fichier 04).

## Séquence de test d'une livraison complète (Postman)

Variables : `base_url`, jetons `token_admin`, `token_partenaire`, `token_livreur`.

1. Partenaire : `POST /demandes` (jeu ci-dessus) → noter `id_demande` et `livraison.id_livraison`.
2. Livreur : `GET /affectations?statut=en_attente` → `id_affectation`.
3. Livreur : `POST /affectations/{id}/accepter`.
4. Livreur : `POST /livraisons/{id_livraison}/verifier` avec `{"colis":[{"id_colis":N,"poids_reel":3.2}]}`.
5. Partenaire : `POST /demandes/{id_demande}/paiements` (échec `…0002`, puis succès `4111 1111 1111 1111`).
6. Livreur : `POST /livraisons/{id_livraison}/recuperer`, puis 2 à 3 `POST /positions`.
7. Livreur : `POST /livraisons/{id_livraison}/livrer` avec `{"id_destinataire":N,"methode_verification":"cin"}` (ou `/echec`).
8. Contrôle : `GET /livraisons/{id}`, `GET /notifications`, `GET /statistiques/tableau-de-bord`.

Attention : le livreur de test doit être `libre` (sa livraison précédente terminée ou confirmée au dépôt) pour recevoir une nouvelle proposition.
