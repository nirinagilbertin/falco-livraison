import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { timer } from 'rxjs';
import { TableauDeBord } from '../../../core/models/statistique.model';
import { AuthService } from '../../../core/services/auth.service';
import { StatistiqueService } from '../../../core/services/statistique.service';
import { DoughnutStatuts } from '../../../shared/components/doughnut-statuts/doughnut-statuts';
import { StatCard } from '../../../shared/components/stat-card/stat-card';
import { dateFr } from '../../../shared/utils/dates';
import { ArPipe } from '../../../shared/pipes/ar-pipe';
import { labelStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-dashboard-global',
  imports: [RouterLink, StatCard, DoughnutStatuts, ArPipe],
  templateUrl: './dashboard-global.html',
  styleUrl: './dashboard-global.css',
})
export class DashboardGlobal {
  private svc = inject(StatistiqueService);
  private role = inject(AuthService).role();

  estAdmin = this.role === 'administrateur';
  peutGerer = this.role === 'administrateur' || this.role === 'gestionnaire';
  dateFr = dateFr;
  priorites: Record<string, string> = { eleve: 'élevée(s)', moyen: 'moyenne(s)', faible: 'faible(s)' };

  stats = signal<TableauDeBord | null>(null);

  constructor() {
    this.charger();
    timer(60_000, 60_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.charger());
  }

  private charger() {
    this.svc.tableauDeBord().subscribe((s) => this.stats.set(s));
  }

  somme(r: Record<string, number>) {
    return Object.values(r).reduce((a, b) => a + b, 0);
  }

  /** { libre: 2, occupe: 1 } → « 2 libre · 1 occupé » */
  resume(r: Record<string, number>, libelles: Record<string, string> = {}) {
    const parties = Object.entries(r)
      .filter(([, n]) => n > 0)
      .map(([k, n]) => `${n} ${libelles[k] ?? labelStatut(k).toLowerCase()}`);
    return parties.length ? parties.join(' · ') : '—';
  }

  minutes(n: number | null) {
    return n === null || n === undefined ? '—' : `${n} min`;
  }
}