import { DatePipe } from '@angular/common';
import { Component, effect, inject, input, model, output, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TagModule } from 'primeng/tag';
import { libelleIncident, libellePriorite, severitePriorite } from '../../../core/config/libelles';
import { ROLE_LABELS } from '../../../core/config/menu';
import { AppError } from '../../../core/models/api.model';
import { Role } from '../../../core/models/auth.model';
import { Incident } from '../../../core/models/incident.model';
import { AuthService } from '../../../core/services/auth.service';
import { IncidentService } from '../../../core/services/incidents.service';
import { NotifyService } from '../../../core/services/notify.service';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-incident-dialog',
  imports: [DatePipe, RouterLink, DialogModule, ButtonModule, TagModule],
  templateUrl: './incident-dialog.html',
  styleUrl: './incident-dialog.css',
})
export class IncidentDialog {
  private svc = inject(IncidentService);
  private notify = inject(NotifyService);
  private confirm = inject(ConfirmationService);
  private auth = inject(AuthService);

  visible = model(false);
  idIncident = input<number | null>(null);
  peutAgir = input(false);
  modifie = output<void>();

  labelStatut = labelStatut;
  severite = severiteStatut;
  libelleType = libelleIncident;
  libellePriorite = libellePriorite;
  severitePriorite = severitePriorite;

  estPersonnel = ['administrateur', 'gestionnaire', 'superviseur'].includes(this.auth.role() ?? '');

  incident = signal<Incident | null>(null);
  erreur = signal<string | null>(null);
  enAction = signal(false);

  constructor() {
    effect(() => {
      const id = this.idIncident();
      if (!this.visible() || id === null) return;
      this.incident.set(null);
      this.erreur.set(null);
      untracked(() =>
        this.svc.get(id).subscribe({
          next: (i) => this.incident.set(i),
          error: () => this.erreur.set("Impossible de charger l'incident."),
        }),
      );
    });
  }

  roleDeclarant(i: Incident) {
    return ROLE_LABELS[i.declarant_role as Role] ?? i.declarant_role;
  }

  prendreEnCharge() {
    const i = this.incident();
    if (!i) return;
    this.enAction.set(true);
    this.svc.prendreEnCharge(i.id_incident).subscribe({
      next: (res) => {
        this.enAction.set(false);
        this.incident.set(res);
        this.notify.success('Incident pris en charge.');
        this.modifie.emit();
      },
      error: (e: AppError) => this.echec(e),
    });
  }

  resoudre() {
    const i = this.incident();
    if (!i) return;
    this.confirm.confirm({
      header: 'Résoudre l\'incident',
      icon: 'pi pi-exclamation-triangle',
      message: "Marquer cet incident comme résolu ? L'alerte associée sera aussi résolue.",
      acceptLabel: 'Résoudre',
      rejectLabel: 'Annuler',
      rejectButtonProps: { severity: 'secondary', text: true },
      accept: () => {
        this.enAction.set(true);
        this.svc.resoudre(i.id_incident).subscribe({
          next: (res) => {
            this.enAction.set(false);
            this.incident.set(res);
            this.notify.success('Incident résolu.');
            this.modifie.emit();
          },
          error: (e: AppError) => this.echec(e),
        });
      },
    });
  }

  private echec(e: AppError) {
    this.enAction.set(false);
    if ([400, 404, 409].includes(e.status)) this.notify.error(e.message);
  }
}