import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, input, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { AppError } from '../../../core/models/api.model';
import { LivreurListe } from '../../../core/models/comptes.model';
import { LivreurEligible } from '../../../core/models/livraison.model';
import { LivraisonService } from '../../../core/services/livraison.service';
import { NotifyService } from '../../../core/services/notify.service';
import { LivreurService } from '../../../core/services/utilisateurs.service';
import { labelStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-affecter-dialog',
  imports: [DecimalPipe, FormsModule, DialogModule, ButtonModule, SelectModule],
  templateUrl: './affecter-dialog.html',
  styleUrl: './affecter-dialog.css',
})
export class AffecterDialog {
  private svc = inject(LivraisonService);
  private livreurSvc = inject(LivreurService);
  private notify = inject(NotifyService);

  visible = model(false);
  idLivraison = input.required<number>();
  reprise = input(false);
  affecte = output<void>();

  eligibles = signal<LivreurEligible[]>([]);
  livreurs = signal<LivreurListe[]>([]);
  choix = signal<number | null>(null);
  chargement = signal(false);
  saving = signal(false);
  erreur = signal<string | null>(null);

  optionsLivreurs = computed(() =>
    this.livreurs().map((l) => ({
      value: l.id_livreur,
      label: `${l.prenom} ${l.nom} · ${labelStatut(l.disponibilite)}`,
    })),
  );

  constructor() {
    this.livreurSvc.list({ limit: 100 }).subscribe((p) => this.livreurs.set(p.items));

    effect(() => {
      if (!this.visible()) return;
      this.choix.set(null);
      this.erreur.set(null);
      this.chargement.set(true);
      this.svc.eligibles(this.idLivraison()).subscribe({
        next: (l) => {
          this.eligibles.set(Array.isArray(l) ? l : []);
          this.chargement.set(false);
        },
        error: () => {
          this.eligibles.set([]);
          this.chargement.set(false);
        },
      });
    });
  }

  distance(l: LivreurEligible): number | null {
    const d = l.distance_km ?? l.distance;
    return d === null || d === undefined || Number.isNaN(Number(d)) ? null : Number(d);
  }

  valider() {
    const id = this.choix();
    if (id === null) return;
    this.saving.set(true);
    this.erreur.set(null);
    const requete$ = this.reprise() ? this.svc.affecterDepot(this.idLivraison(), id) : this.svc.affecter(this.idLivraison(), id);
    requete$.subscribe({
      next: () => {
        this.saving.set(false);
        this.visible.set(false);
        this.notify.success('Mission proposée au livreur.');
        this.affecte.emit();
      },
      error: (e: AppError) => {
        this.saving.set(false);
        if ([400, 404, 409].includes(e.status)) this.erreur.set(e.message);
      },
    });
  }
}