import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AppNotification } from '../models/notification.model';
import { AuthService } from './auth.service';
import { DemandeService } from './demande.service';

/** Ouvre la page liée à une notification, selon le rôle. */
@Injectable({ providedIn: 'root' })
export class NotificationNavService {
  private auth = inject(AuthService);
  private demandes = inject(DemandeService);
  private router = inject(Router);

  ouvrir(n: AppNotification) {
    const role = this.auth.role();
    const personnel = role === 'administrateur' || role === 'gestionnaire' || role === 'superviseur';

    if (n.type === 'incident') {
      this.router.navigateByUrl('/incidents');
      return;
    }
    if (n.id_livraison === null) {
      if (personnel && n.type === 'alerte') this.router.navigateByUrl('/alertes');
      return;
    }
    if (personnel) {
      this.router.navigateByUrl(`/livraisons/${n.id_livraison}`);
      return;
    }
    // partenaire : on retrouve la demande à partir de sa livraison
    this.demandes.list({ limit: 100 }).subscribe({
      next: (p) => {
        const d = p.items.find((x) => x.id_livraison === n.id_livraison);
        this.router.navigateByUrl(d ? `/demandes/${d.id_demande}` : '/demandes');
      },
      error: () => this.router.navigateByUrl('/demandes'),
    });
  }
}