import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DemandeListe } from '../../../core/models/demande.model';
import { StatMoi } from '../../../core/models/statistique.model';
import { DemandeService } from '../../../core/services/demande.service';
import { StatistiqueService } from '../../../core/services/statistique.service';
import { DoughnutStatuts } from '../../../shared/components/doughnut-statuts/doughnut-statuts';
import { StatCard } from '../../../shared/components/stat-card/stat-card';
import { ArPipe } from '../../../shared/pipes/ar-pipe';
import { dateFr } from '../../../shared/utils/dates';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-dashboard-expediteur',
  imports: [DatePipe, RouterLink, ButtonModule, TableModule, TagModule, StatCard, DoughnutStatuts, ArPipe],
  templateUrl: './dashboard-expediteur.html',
  styleUrl: './dashboard-expediteur.css',
})
export class DashboardExpediteur {
  private svc = inject(StatistiqueService);
  private demandes = inject(DemandeService);

  dateFr = dateFr;
  labelStatut = labelStatut;
  severite = severiteStatut;

  stats = signal<StatMoi | null>(null);
  recentes = signal<DemandeListe[]>([]);

  constructor() {
    this.svc.moi().subscribe((s) => this.stats.set(s));
    this.demandes.list({ limit: 5 }).subscribe((p) => this.recentes.set(p.items));
  }
}