import { Component, computed, effect, inject, signal, untracked } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { forkJoin } from 'rxjs';
import { Evolution, Periode, StatLivreur, TableauDeBord } from '../../../core/models/statistique.model';
import { StatistiqueService } from '../../../core/services/statistique.service';
import { DoughnutStatuts } from '../../../shared/components/doughnut-statuts/doughnut-statuts';
import { FiltrePeriode } from '../../../shared/components/filtre-periode/filtre-periode';
import { StatCard } from '../../../shared/components/stat-card/stat-card';
import { ArPipe } from '../../../shared/pipes/ar-pipe';
import { derniersJours, jourCourt } from '../../../shared/utils/dates';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';

const MODES: Record<string, string> = { carte: 'Carte bancaire', mobile_money: 'Mobile money' };

@Component({
  selector: 'app-statistiques',
  imports: [BaseChartDirective, TableModule, TagModule, StatCard, FiltrePeriode, DoughnutStatuts, ArPipe],
  templateUrl: './statistiques.html',
  styleUrl: './statistiques.css',
})
export class Statistiques {
  private svc = inject(StatistiqueService);

  labelStatut = labelStatut;
  severite = severiteStatut;

  periode = signal<Periode | null>(derniersJours(30));
  stats = signal<TableauDeBord | null>(null);
  evolution = signal<Evolution | null>(null);
  livreurs = signal<StatLivreur[]>([]);

  parMode = computed(() =>
    Object.entries(this.stats()?.paiements.par_mode ?? {}).map(([mode, v]) => ({ libelle: MODES[mode] ?? mode, ...v })),
  );

  lineData = computed<ChartData<'line'>>(() => {
    const pts = this.evolution()?.points ?? [];
    return {
      labels: pts.map((p) => jourCourt(p.periode)),
      datasets: [
        {
          data: pts.map((p) => p.demandes_creees),
          label: 'Demandes créées',
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.1)',
          fill: true,
          tension: 0.3,
          pointRadius: 2,
        },
        {
          data: pts.map((p) => p.livraisons_terminees),
          label: 'Livraisons terminées',
          borderColor: '#16a34a',
          backgroundColor: 'rgba(22, 163, 74, 0.1)',
          fill: true,
          tension: 0.3,
          pointRadius: 2,
        },
      ],
    };
  });

  barData = computed<ChartData<'bar'>>(() => {
    const pts = this.evolution()?.points ?? [];
    return {
      labels: pts.map((p) => jourCourt(p.periode)),
      datasets: [{ data: pts.map((p) => p.revenus), label: 'Revenus (Ar)', backgroundColor: '#6366f1', borderRadius: 4 }],
    };
  });

  lineOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
  };

  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { callback: (v) => new Intl.NumberFormat('fr-FR').format(Number(v)) } },
    },
  };

  constructor() {
    effect(() => {
      const p = this.periode();
      if (p) untracked(() => this.charger(p));
    });
  }

  private charger(p: Periode) {
    forkJoin({
      stats: this.svc.tableauDeBord(p),
      evolution: this.svc.evolution(p),
      livreurs: this.svc.livreurs(p),
    }).subscribe((r) => {
      this.stats.set(r.stats);
      this.evolution.set(r.evolution);
      this.livreurs.set(r.livreurs.livreurs);
    });
  }

  minutes(n: number | null) {
    return n === null || n === undefined ? '—' : `${n} min`;
  }
}