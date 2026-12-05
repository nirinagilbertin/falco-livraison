import { Routes } from '@angular/router';
import { authGuard, guestGuard, sessionGuard, roleGuard } from './core/guards/auth.guard';
import { Role } from './core/models/auth.model';

const ADMIN: Role[] = ['administrateur'];
const ADMIN_GEST: Role[] = ['administrateur', 'gestionnaire'];
const ADMIN_SUPERV: Role[] = ['administrateur', 'superviseur'];
const PERSONNEL: Role[] = ['administrateur', 'gestionnaire', 'superviseur'];

export const routes: Routes = [
  {
    path: 'login',
    title: 'Connexion',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: 'inscription',
    title: 'Inscription',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/inscription/inscription').then((m) => m.Inscription),
  },
  {
    path: 'changer-mot-de-passe',
    title: 'Changer le mot de passe',
    canActivate: [sessionGuard],
    loadComponent: () =>
      import('./features/auth/changer-mot-de-passe/changer-mot-de-passe').then((m) => m.ChangerMotDePasse),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/main-layout/main-layout').then((m) => m.MainLayout),
    children: [
      { path: '', pathMatch: 'full', title: 'Accueil', loadComponent: () => import('./features/accueil/accueil').then((m) => m.Accueil) },
      { path: 'profil', title: 'Mon profil', loadComponent: () => import('./features/profil/profil').then((m) => m.Profil) },

      {
        path: 'depots',
        title: 'Dépôts',
        canActivate: [roleGuard(...ADMIN_GEST)],
        loadComponent: () => import('./features/ressources/depots/depots').then((m) => m.Depots),
      },
      {
        path: 'zones',
        title: 'Zones',
        canActivate: [roleGuard(...ADMIN_GEST)],
        loadComponent: () => import('./features/ressources/zones/zones').then((m) => m.Zones),
      },
      {
        path: 'vehicules',
        title: 'Véhicules',
        canActivate: [roleGuard(...ADMIN_GEST)],
        loadComponent: () => import('./features/ressources/vehicules/vehicules').then((m) => m.Vehicules),
      },
      {
        path: 'utilisateurs',
        title: 'Utilisateurs',
        canActivate: [roleGuard(...ADMIN)],
        loadComponent: () => import('./features/utilisateurs/utilisateurs').then((m) => m.Utilisateurs),
      },
      {
        path: 'livreurs',
        title: 'Livreurs',
        canActivate: [roleGuard(...ADMIN_GEST)],
        loadComponent: () => import('./features/livreurs/livreurs').then((m) => m.Livreurs),
      },
      {
        path: 'configuration',
        title: 'Configuration',
        canActivate: [roleGuard(...ADMIN_GEST)],
        loadComponent: () => import('./features/configuration/configuration/configuration').then((m) => m.Configuration),
      },

      {
        path: 'demandes',
        title: 'Demandes',
        loadComponent: () => import('./features/demandes/demandes/demandes').then((m) => m.Demandes),
      },
      {
        path: 'demandes/nouvelle',
        title: 'Nouvelle demande',
        canActivate: [roleGuard('expediteur')],
        loadComponent: () => import('./features/demandes/demande-form/demande-form').then((m) => m.DemandeForm),
      },
      {
        path: 'demandes/:id',
        title: 'Détail de la demande',
        loadComponent: () => import('./features/demandes/demande-detail/demande-detail').then((m) => m.DemandeDetail),
      },

      {
        path: 'livraisons',
        title: 'Livraisons',
        canActivate: [roleGuard(...PERSONNEL)],
        loadComponent: () => import('./features/livraisons/livraisons/livraisons').then((m) => m.Livraisons),
      },
      {
        path: 'livraisons/:id',
        title: 'Détail de la livraison',
        canActivate: [roleGuard(...PERSONNEL)],
        loadComponent: () => import('./features/livraisons/livraison-detail/livraison-detail').then((m) => m.LivraisonDetail),
      },
      {
        path: 'carte',
        title: 'Carte de suivi',
        canActivate: [roleGuard(...PERSONNEL)],
        loadComponent: () => import('./features/suivi/carte-suivi/carte-suivi').then((m) => m.CarteSuivi),
      },

      {
        path: 'incidents',
        title: 'Incidents',
        canActivate: [roleGuard(...PERSONNEL, 'expediteur')],
        loadComponent: () => import('./features/incidents/incidents/incidents').then((m) => m.Incidents),
      },
      {
        path: 'alertes',
        title: 'Alertes',
        canActivate: [roleGuard(...PERSONNEL)],
        loadComponent: () => import('./features/alertes/alertes/alertes').then((m) => m.Alertes),
      },
      {
        path: 'notifications',
        title: 'Notifications',
        loadComponent: () => import('./features/notifications/notifications/notifications').then((m) => m.Notifications),
      },

      {
        path: 'statistiques',
        title: 'Statistiques',
        canActivate: [roleGuard(...ADMIN_SUPERV)],
        loadComponent: () => import('./features/statistiques/statistiques/statistiques').then((m) => m.Statistiques),
      },
      {
        path: 'paiements',
        title: 'Paiements',
        canActivate: [roleGuard(...ADMIN)],
        loadComponent: () => import('./features/paiements/paiements/paiements').then((m) => m.Paiements),
      },
      {
        path: 'audit',
        title: "Journal d'audit",
        canActivate: [roleGuard(...ADMIN)],
        loadComponent: () => import('./features/audit/audit/audit').then((m) => m.Audit),
      },

      {
        path: 'acces-refuse',
        title: 'Accès non autorisé',
        loadComponent: () => import('./features/erreurs/acces-refuse/acces-refuse').then((m) => m.AccesRefuse),
      },
      {
        path: '**',
        title: 'Page introuvable',
        loadComponent: () => import('./features/erreurs/page-introuvable/page-introuvable').then((m) => m.PageIntrouvable),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
