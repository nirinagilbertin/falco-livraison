import { DatePipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { libelleIncident } from '../../../core/config/libelles';
import { Incident } from '../../../core/models/incident.model';
import { AuthService } from '../../../core/services/auth.service';
import { IncidentService } from '../../../core/services/incidents.service';
import { toPageParams } from '../../../shared/utils/pagination';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';
import { IncidentDialog } from '../incident-dialog/incident-dialog';

@Component({
  selector: 'app-incidents',
  imports: [DatePipe, ReactiveFormsModule, TableModule, TagModule, ButtonModule, SelectModule, IncidentDialog],
  templateUrl: './incidents.html',
  styleUrl: './incidents.css',
})
export class Incidents {
  private svc = inject(IncidentService);
  private table = viewChild.required(Table);

  private role = inject(AuthService).role() ?? '';
  estPersonnel = ['administrateur', 'gestionnaire', 'superviseur'].includes(this.role);
  peutAgir = ['administrateur', 'gestionnaire'].includes(this.role);

  labelStatut = labelStatut;
  severite = severiteStatut;
  libelleType = libelleIncident;

  items = signal<Incident[]>([]);
  total = signal(0);
  loading = signal(false);
  dialogOuvert = signal(false);
  idOuvert = signal<number | null>(null);

  filtreStatut = new FormControl<string | null>(null);
  statuts = ['nouveau', 'en_cours', 'resolu'].map((s) => ({ label: labelStatut(s), value: s }));

  private requete = { page: 1, limit: 20 };

  constructor() {
    this.filtreStatut.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.table().reset());
  }

  charger(e: TableLazyLoadEvent) {
    this.requete = toPageParams(e);
    this.recharger();
  }

  recharger() {
    this.loading.set(true);
    this.svc.list({ ...this.requete, statut: this.filtreStatut.value }).subscribe({
      next: (p) => {
        this.items.set(p.items);
        this.total.set(p.meta.total);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  ouvrir(i: Incident) {
    this.idOuvert.set(i.id_incident);
    this.dialogOuvert.set(true);
  }
}