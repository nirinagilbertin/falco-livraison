import { Routes } from '@angular/router';
import { authGuard, guestGuard, sessionGuard, roleGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'inscription',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/inscription/inscription').then((m) => m.Inscription),
  },
  {
    path: 'changer-mot-de-passe',
    canActivate: [sessionGuard],
    loadComponent: () =>
      import('./features/auth/changer-mot-de-passe/changer-mot-de-passe').then((m) => m.ChangerMotDePasse),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/accueil/accueil').then((m) => m.Accueil) },
      { path: 'profil', loadComponent: () => import('./features/profil/profil').then((m) => m.Profil) },
      {
        path: 'depots',
        canActivate: [roleGuard('administrateur', 'gestionnaire')],
        loadComponent: () => import('./features/ressources/depots/depots').then((m) => m.Depots),
      },
      {
        path: 'zones',
        canActivate: [roleGuard('administrateur', 'gestionnaire')],
        loadComponent: () => import('./features/ressources/zones/zones').then((m) => m.Zones),
      },
      {
        path: 'vehicules',
        canActivate: [roleGuard('administrateur', 'gestionnaire')],
        loadComponent: () => import('./features/ressources/vehicules/vehicules').then((m) => m.Vehicules),
      },
      {
        path: 'utilisateurs',
        canActivate: [roleGuard('administrateur')],
        loadComponent: () => import('./features/utilisateurs/utilisateurs').then((m) => m.Utilisateurs),
      },
      {
        path: 'livreurs',
        canActivate: [roleGuard('administrateur', 'gestionnaire')],
        loadComponent: () => import('./features/livreurs/livreurs').then((m) => m.Livreurs),
      },
      {
        path: 'configuration',
        canActivate: [roleGuard('administrateur', 'gestionnaire')],
        loadComponent: () => import('./features/configuration/configuration/configuration').then((m) => m.Configuration),
      },
            {
        path: 'demandes',
        loadComponent: () => import('./features/demandes/demandes/demandes').then((m) => m.Demandes),
      },
      {
        path: 'demandes/nouvelle',
        canActivate: [roleGuard('expediteur')],
        loadComponent: () => import('./features/demandes/demande-form/demande-form').then((m) => m.DemandeForm),
      },
      {
        path: 'demandes/:id',
        loadComponent: () => import('./features/demandes/demande-detail/demande-detail').then((m) => m.DemandeDetail),
      },
            {
        path: 'livraisons',
        canActivate: [roleGuard('administrateur', 'gestionnaire', 'superviseur')],
        loadComponent: () => import('./features/livraisons/livraisons/livraisons').then((m) => m.Livraisons),
      },
      {
        path: 'livraisons/:id',
        canActivate: [roleGuard('administrateur', 'gestionnaire', 'superviseur')],
        loadComponent: () => import('./features/livraisons/livraison-detail/livraison-detail').then((m) => m.LivraisonDetail),
      },
      {
        path: 'carte',
        canActivate: [roleGuard('administrateur', 'gestionnaire', 'superviseur')],
        loadComponent: () => import('./features/suivi/carte-suivi/carte-suivi').then((m) => m.CarteSuivi),
      },
            {
        path: 'incidents',
        canActivate: [roleGuard('administrateur', 'gestionnaire', 'superviseur', 'expediteur')],
        loadComponent: () => import('./features/incidents/incidents/incidents').then((m) => m.Incidents),
      },
      {
        path: 'alertes',
        canActivate: [roleGuard('administrateur', 'gestionnaire', 'superviseur')],
        loadComponent: () => import('./features/alertes/alertes/alertes').then((m) => m.Alertes),
      },
      {
        path: 'notifications',
        loadComponent: () => import('./features/notifications/notifications/notifications').then((m) => m.Notifications),
      },
            {
        path: 'statistiques',
        canActivate: [roleGuard('administrateur', 'superviseur')],
        loadComponent: () => import('./features/statistiques/statistiques/statistiques').then((m) => m.Statistiques),
      },
      {
        path: 'paiements',
        canActivate: [roleGuard('administrateur')],
        loadComponent: () => import('./features/paiements/paiements/paiements').then((m) => m.Paiements),
      },
      {
        path: 'audit',
        canActivate: [roleGuard('administrateur')],
        loadComponent: () => import('./features/audit/audit/audit').then((m) => m.Audit),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
