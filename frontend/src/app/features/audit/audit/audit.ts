import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ApiService } from '../../../core/services/api.service';
import { toPageParams } from '../../../shared/utils/pagination';
import { labelStatut } from '../../../shared/utils/statut';

interface EntreeAudit {
  id_journal: number;
  id_compte: number | null;
  email: string | null;
  nom_utilisateur: string | null;
  role: string | null;
  action: string;
  type_objet: string;
  id_objet: number | null;
  details: string | null;
  date_action: string;
}

const LIBELLES: Record<string, string> = {
  creation: 'Création',
  modification: 'Modification',
  suppression: 'Suppression',
  prise_en_charge: 'Prise en charge',
  resolution: 'Résolution',
  connexion: 'Connexion',
  activation: 'Activation',
  suspension: 'Suspension',
};

@Component({
  selector: 'app-audit',
  imports: [DatePipe, TableModule, TagModule],
  templateUrl: './audit.html',
  styleUrl: './audit.css',
})
export class Audit {
  private api = inject(ApiService);

  items = signal<EntreeAudit[]>([]);
  total = signal(0);
  loading = signal(false);

  libelle = (s: string) => LIBELLES[s] ?? labelStatut(s);

  charger(e: TableLazyLoadEvent) {
    this.loading.set(true);
    this.api.list<EntreeAudit>('/audit', toPageParams(e)).subscribe({
      next: (p) => {
        this.items.set(p.items);
        this.total.set(p.meta.total);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}