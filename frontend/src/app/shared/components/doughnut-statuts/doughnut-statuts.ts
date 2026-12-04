import { Component, computed, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { labelStatut } from '../../utils/statut';

const COULEURS: Record<string, string> = {
  en_attente: '#f59e0b',
  affectee: '#06b6d4',
  verifiee: '#06b6d4',
  en_cours: '#2563eb',
  validee: '#16a34a',
  terminee: '#16a34a',
  inachevee: '#f97316',
  annulee: '#ef4444',
};

@Component({
  selector: 'app-doughnut-statuts',
  imports: [BaseChartDirective],
  templateUrl: './doughnut-statuts.html',
  styleUrl: './doughnut-statuts.css',
})
export class DoughnutStatuts {
  titre = input('');
  donnees = input<Record<string, number>>({});

  total = computed(() => Object.values(this.donnees()).reduce((a, b) => a + b, 0));

  data = computed<ChartData<'doughnut'>>(() => {
    const entrees = Object.entries(this.donnees()).filter(([, n]) => n > 0);
    return {
      labels: entrees.map(([s]) => labelStatut(s)),
      datasets: [
        {
          data: entrees.map(([, n]) => n),
          backgroundColor: entrees.map(([s]) => COULEURS[s] ?? '#9ca3af'),
          borderWidth: 0,
        },
      ],
    };
  });

  options: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: { legend: { position: 'bottom' } },
  };
}