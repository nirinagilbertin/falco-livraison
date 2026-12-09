# Falco Livraison — Application web (Frontend)

Interface web de la plateforme **Falco Livraison** : administration, gestion logistique, supervision et espace partenaire commercial. Elle consomme l'API REST du backend exposée sous `/api`.

## Prérequis

- **Node.js** et **npm**
- Backend Falco Livraison démarré sur `http://localhost:3000`

## Démarrage

```bash
npm install
npm start
```

L'application s'ouvre sur `http://localhost:4200`. Les appels `/api` sont redirigés vers le backend via `proxy.conf.json`. Le serveur de développement recharge automatiquement l'application à chaque modification des fichiers sources.

Pour lancer uniquement le serveur de développement Angular CLI :

```bash
ng serve
```

## Technologies

Angular 21 · Tailwind CSS 4 · PrimeNG 21 · Leaflet (OpenStreetMap) · Chart.js (ng2-charts)

> PrimeNG est volontairement fixé en version 21 : la version 22 est soumise à la licence PrimeUI.

## Structure du projet

```
src/app/
  core/       modèles, services d'API, intercepteurs, guards, configuration (menu, libellés)
  shared/     composants réutilisables (cartes, graphiques…), pipes, utilitaires
  layout/     structure de l'application (menu latéral, en-tête, notifications)
  features/   une page ou un groupe de pages par fonctionnalité
```

## Conventions

- **Un composant = un dossier** contenant les fichiers `.ts`, `.html` et `.css` séparés, créé avec `npx ng g c <chemin>`.
- Les appels à l'API passent par `ApiService` et les services dédiés ; l'intercepteur normalise les erreurs (`AppError`).
- Les erreurs de validation du serveur s'affichent sous les champs concernés (`applyServerErrors`).
- Les montants s'affichent avec le pipe `ar`.

### Génération de code (scaffolding)

Angular CLI fournit des outils de génération de code :

```bash
ng generate component component-name
```

Pour la liste complète des schematics disponibles (`components`, `directives`, `pipes`…) :

```bash
ng generate --help
```

## Rôles et accès

| Rôle | Accès principal |
|---|---|
| Administrateur | Tout : comptes, ressources, configuration, statistiques, paiements, audit |
| Gestionnaire | Livreurs, véhicules, affectations, incidents, alertes, livraisons inachevées |
| Superviseur | Consultation : livraisons, carte, alertes, incidents, statistiques |
| Partenaire commercial | Demandes, paiement, suivi en direct, incidents |

> Le **livreur** utilise l'application mobile, pas l'application web.

## Build

Pour compiler le projet :

```bash
ng build
```

Les artefacts de build sont générés dans le dossier `dist/`. Par défaut, le build de production optimise l'application pour la performance et la rapidité.

## Tests

### Tests unitaires

Le projet utilise [Vitest](https://vitest.dev/) comme exécuteur de tests :

```bash
ng test
```

### Tests end-to-end (e2e)

```bash
ng e2e
```

> Angular CLI n'inclut pas de framework de test e2e par défaut. Vous pouvez en choisir un adapté à vos besoins.

## Ressources supplémentaires

Pour plus d'informations sur l'utilisation d'Angular CLI (références détaillées des commandes, etc.), consultez la page [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).