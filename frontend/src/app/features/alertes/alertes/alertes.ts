import { DatePipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { merge, timer } from 'rxjs';
import { libelleAlerte, libellePriorite, PRIORITES, severitePriorite } from '../../../core/config/libelles';
import { AppError } from '../../../core/models/api.model';
import { Alerte } from '../../../core/models/incident.model';
import { AuthService } from '../../../core/services/auth.service';
import { AlerteService } from '../../../core/services/incidents.service';
import { NotifyService } from '../../../core/services/notify.service';
import { toPageParams } from '../../../shared/utils/pagination';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';
import { IncidentDialog } from '../../incidents/incident-dialog/incident-dialog';

@Component({
  selector: 'app-alertes',
  imports: [DatePipe, ReactiveFormsModule, RouterLink, TableModule, TagModule, ButtonModule, SelectModule, IncidentDialog],
  templateUrl: './alertes.html',
  styleUrl: './alertes.css',
})
export class Alertes {
  private svc = inject(AlerteService);
  private notify = inject(NotifyService);
  private confirm = inject(ConfirmationService);
  private table = viewChild.required(Table);

  peutAgir = ['administrateur', 'gestionnaire'].includes(inject(AuthService).role() ?? '');

  labelStatut = labelStatut;
  severite = severiteStatut;
  libelleType = libelleAlerte;
  libellePriorite = libellePriorite;
  severitePriorite = severitePriorite;

  items = signal<Alerte[]>([]);
  total = signal(0);
  loading = signal(false);
  incidentOuvert = signal(false);
  idIncident = signal<number | null>(null);

  filtreStatut = new FormControl<string | null>(null);
  filtrePriorite = new FormControl<string | null>(null);
  statuts = ['nouvelle', 'en_cours', 'resolue'].map((s) => ({ label: labelStatut(s), value: s }));
  priorites = PRIORITES;

  private requete = { page: 1, limit: 20 };

  constructor() {
    merge(this.filtreStatut.valueChanges, this.filtrePriorite.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.table().reset());

    timer(30_000, 30_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.recharger(true));
  }

  charger(e: TableLazyLoadEvent) {
    this.requete = toPageParams(e);
    this.recharger();
  }

  recharger(silencieux = false) {
    if (!silencieux) this.loading.set(true);
    this.svc
      .list({ ...this.requete, statut: this.filtreStatut.value, niveau_priorite: this.filtrePriorite.value })
      .subscribe({
        next: (p) => {
          this.items.set(p.items);
          this.total.set(p.meta.total);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  voirIncident(a: Alerte) {
    this.idIncident.set(a.id_incident);
    this.incidentOuvert.set(true);
  }

  prendreEnCharge(a: Alerte) {
    this.svc.prendreEnCharge(a.id_alerte).subscribe({
      next: () => {
        this.notify.success('Alerte prise en charge.');
        this.recharger();
      },
      error: (e: AppError) => this.echec(e),
    });
  }

  resoudre(a: Alerte) {
    this.confirm.confirm({
      header: "Résoudre l'alerte",
      icon: 'pi pi-exclamation-triangle',
      message: `Marquer l'alerte « ${a.libelle} » comme résolue ?`,
      acceptLabel: 'Résoudre',
      rejectLabel: 'Annuler',
      rejectButtonProps: { severity: 'secondary', text: true },
      accept: () =>
        this.svc.resoudre(a.id_alerte).subscribe({
          next: () => {
            this.notify.success('Alerte résolue.');
            this.recharger();
          },
          error: (e: AppError) => this.echec(e),
        }),
    });
  }

  private echec(e: AppError) {
    if ([400, 404, 409].includes(e.status)) this.notify.error(e.message);
  }
}