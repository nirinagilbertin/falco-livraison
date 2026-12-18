# Application web — état et architecture

## Stack

Angular 21 (composants autonomes, signaux, formulaires réactifs) · Tailwind CSS 4 · PrimeNG 21 + `@primeuix/themes` (Aura) + `tailwindcss-primeui` · Leaflet · Chart.js via ng2-charts · RxJS.

## Démarrage

```bat
npm install
npm start
```

- `http://localhost:4200` ; le proxy (`proxy.conf.json`) redirige `/api` vers `http://localhost:3000`.
- `environment.apiUrl` vaut `/api`.
- Backend et base MySQL doivent tourner.

## Conventions

- Un composant = un dossier avec `.ts`, `.html`, `.css` séparés, créé avec `npx ng g c <chemin>`.
- Appels API : `ApiService` (renvoie `data` ; `list()` renvoie `{ items, meta }`) et services par domaine.
- Intercepteurs : `auth.interceptor` (ajoute le jeton aux URL `/api`), `error.interceptor` (transforme toute erreur en `AppError { status, code, message, details }`, déconnecte sur 401 hors connexion, redirige sur `PASSWORD_CHANGE_REQUIRED`, affiche un toast pour réseau, 5xx, 403 et 429).
- Erreurs de validation : `applyServerErrors(form, error)` place les messages sous les champs ; les autres messages sont affichés en toast ou en bandeau.
- Listes : `p-table` en mode `lazy` + `toPageParams` (page/limit).
- Actualisation automatique : cloche de notifications 60 s ; livraisons, alertes, tableau gestionnaire 30 s ; carte de suivi et suivi livraison/expéditeur 15 s.
- Montants : pipe `ar` (« 4 550 Ar »).

## Rôles et pages

| Rôle | Pages |
| --- | --- |
| Administrateur | Accueil (tableau de bord), Statistiques, Demandes, Livraisons, Carte, Incidents, Alertes, Utilisateurs, Livreurs, Véhicules, Zones, Dépôts, Paiements, Configuration, Journal d'audit, Notifications, Profil |
| Gestionnaire | Accueil (actions du jour), Demandes, Livraisons, Carte, Incidents, Alertes, Livreurs, Véhicules, Zones et Dépôts (lecture), Configuration (jour commun, tarif actif), Notifications, Profil |
| Superviseur | Accueil (tableau de bord), Statistiques, Demandes, Livraisons, Carte, Incidents, Alertes, Notifications, Profil (consultation seulement) |
| Partenaire | Accueil (ses statistiques), Mes demandes, Nouvelle demande, Détail (paiement, suivi, incident, annulation), Mes incidents, Notifications, Profil |

Le livreur est refusé sur le web (message : utiliser l'application mobile).

## Découpage réalisé (étapes)

1. Installation et configuration · 1. Socle technique · 2. Authentification · 3. Layout (menu par rôle, notifications, profil) · 4. Dépôts, zones (carte), véhicules · 5. Utilisateurs internes et livreurs · 6. Configuration (tarifs, paramètres) · 7. Demandes (création avec Nominatim + carte, liste, détail, annulation) · 8. Paiement simulé · 9. Suivi et affectation des livraisons · 10. Carte de suivi · 11. Incidents, alertes, notifications · 12. Tableaux de bord, statistiques, paiements, audit · 13. Finitions (devise, pages 404/403, titres, nettoyage).

## Points d'attention

- Les gestionnaires ne voient pas « Statistiques » (route réservée à l'administrateur et au superviseur).
- `roleGuard` redirige vers `/acces-refuse` ; les routes inconnues affichent la page 404.
- Le menu est défini dans `core/config/menu.ts`, les libellés d'énumérations dans `shared/utils/statut.ts` et `core/config/libelles.ts`.
- Hypothèses d'API validées en recette : filtres `statut` (incidents, alertes), `niveau_priorite` (alertes), `role` (utilisateurs), `statut=non_lue` (notifications), `sans_livreur` (livraisons), `q`, `du`, `au` (paiements), body `{}` de `confirmer-depot`.
- Non gérés volontairement : expiration de session par inactivité, photo de profil, configuration de production.
