import { Component, computed, inject } from '@angular/core';
import { ROLE_LABELS } from '../../core/config/menu';
import { AuthService } from '../../core/services/auth.service';
import { DashboardExpediteur } from '../dashboard/dashboard-expediteur/dashboard-expediteur';
import { DashboardGestionnaire } from '../dashboard/dashboard-gestionnaire/dashboard-gestionnaire';
import { DashboardGlobal } from '../dashboard/dashboard-global/dashboard-global';

@Component({
  selector: 'app-accueil',
  imports: [DashboardGlobal, DashboardGestionnaire, DashboardExpediteur],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  auth = inject(AuthService);
  roleLabel = computed(() => ROLE_LABELS[this.auth.role() ?? 'expediteur']);
}