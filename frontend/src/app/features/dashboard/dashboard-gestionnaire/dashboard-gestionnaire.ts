import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin, timer } from 'rxjs';
import { AlerteService, IncidentService } from '../../../core/services/incidents.service';
import { LivraisonService } from '../../../core/services/livraison.service';
import { StatCard } from '../../../shared/components/stat-card/stat-card';

interface Compteurs {
  sansLivreur: number;
  inachevees: number;
  enCours: number;
  alertes: number;
  incidents: number;
}

@Component({
  selector: 'app-dashboard-gestionnaire',
  imports: [StatCard],
  templateUrl: './dashboard-gestionnaire.html',
  styleUrl: './dashboard-gestionnaire.css',
})
export class DashboardGestionnaire {
  private livraisons = inject(LivraisonService);
  private alertes = inject(AlerteService);
  private incidents = inject(IncidentService);

  c = signal<Compteurs | null>(null);

  constructor() {
    this.charger();
    timer(30_000, 30_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.charger());
  }

  private charger() {
    const un = { limit: 1 };
    forkJoin({
      sansLivreur: this.livraisons.list({ ...un, sans_livreur: true }),
      inachevees: this.livraisons.list({ ...un, statut: 'inachevee' }),
      enCours: this.livraisons.list({ ...un, statut: 'en_cours' }),
      alertes: this.alertes.list({ ...un, statut: 'nouvelle' }),
      incidents: this.incidents.list({ ...un, statut: 'nouveau' }),
    }).subscribe((r) =>
      this.c.set({
        sansLivreur: r.sansLivreur.meta.total,
        inachevees: r.inachevees.meta.total,
        enCours: r.enCours.meta.total,
        alertes: r.alertes.meta.total,
        incidents: r.incidents.meta.total,
      }),
    );
  }
}