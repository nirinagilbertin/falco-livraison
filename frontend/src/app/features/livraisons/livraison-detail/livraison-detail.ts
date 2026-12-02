import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { AppError } from '../../../core/models/api.model';
import { AffectationFiche, LivraisonFiche } from '../../../core/models/livraison.model';
import { AuthService } from '../../../core/services/auth.service';
import { LivraisonService } from '../../../core/services/livraison.service';
import { NotifyService } from '../../../core/services/notify.service';
import { messagesServeur } from '../../../shared/utils/form-errors';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';
import { AffecterDialog } from '../affecter-dialog/affecter-dialog';
import { SuiviLivraison } from '../suivi-livraison/suivi-livraison';

@Component({
  selector: 'app-livraison-detail',
  imports: [DatePipe, DecimalPipe, RouterLink, TableModule, TagModule, ButtonModule, AffecterDialog, SuiviLivraison],
  templateUrl: './livraison-detail.html',
  styleUrl: './livraison-detail.css',
})
export class LivraisonDetail {
  private route = inject(ActivatedRoute);
  private svc = inject(LivraisonService);
  private notify = inject(NotifyService);
  private confirm = inject(ConfirmationService);
  private auth = inject(AuthService);
  private id = Number(this.route.snapshot.paramMap.get('id'));

  labelStatut = labelStatut;
  severite = severiteStatut;

  peutAgir = computed(() => ['administrateur', 'gestionnaire'].includes(this.auth.role() ?? ''));

  livraison = signal<LivraisonFiche | null>(null);
  erreur = signal<string | null>(null);
  affecterOuvert = signal(false);
  enAction = signal(false);

  propositionEnAttente = computed(() => this.livraison()?.affectations.find((a) => a.statut === 'en_attente') ?? null);
  reprise = computed(() => !!this.livraison()?.colis.some((c) => c.statut === 'depose'));
  peutAffecter = computed(() => this.peutAgir() && this.livraison()?.statut === 'en_attente');
  peutRelancer = computed(() => this.peutAffecter() && !this.reprise() && !this.propositionEnAttente());
  colisAuDepot = computed(() => {
    const l = this.livraison();
    return !!l && l.colis.length > 0 && l.colis.every((c) => c.statut === 'depose');
  });
  peutConfirmerDepot = computed(() => {
    const l = this.livraison();
    return this.peutAgir() && l?.statut === 'inachevee' && !this.colisAuDepot();
  });

  constructor() {
    this.charger();
  }

  private charger() {
    this.svc.get(this.id).subscribe({
      next: (l) => this.livraison.set(l),
      error: (e: AppError) =>
        this.erreur.set(e.status === 404 || e.status === 403 ? 'Livraison introuvable.' : 'Impossible de charger la livraison.'),
    });
  }

  recharger() {
    this.charger();
  }

  private erreurAction(e: AppError) {
    this.enAction.set(false);
    if (e.code === 'VALIDATION_ERROR') this.notify.error(messagesServeur(e).join(' · ') || e.message);
    else if ([400, 404, 409].includes(e.status)) this.notify.error(e.message);
  }

  relancer() {
    this.enAction.set(true);
    this.svc.relancer(this.id).subscribe({
      next: () => {
        this.enAction.set(false);
        this.notify.success('Recherche relancée.');
        this.recharger();
      },
      error: (e: AppError) => this.erreurAction(e),
    });
  }

  confirmerDepot() {
    this.confirm.confirm({
      header: 'Confirmer le dépôt',
      icon: 'pi pi-exclamation-triangle',
      message: 'Le colis rapporté par le livreur est-il bien au dépôt et conforme ? Le livreur sera libéré et l\'expéditeur notifié.',
      acceptLabel: 'Confirmer',
      rejectLabel: 'Annuler',
      rejectButtonProps: { severity: 'secondary', text: true },
      accept: () => {
        this.enAction.set(true);
        this.svc.confirmerDepot(this.id).subscribe({
          next: () => {
            this.enAction.set(false);
            this.notify.success('Dépôt confirmé. Le livreur est libéré.');
            this.recharger();
          },
          error: (e: AppError) => this.erreurAction(e),
        });
      },
    });
  }

  annulerProposition(a: AffectationFiche) {
    this.confirm.confirm({
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      message: `Annuler la proposition faite à ${a.livreur_prenom} ${a.livreur_nom} ?`,
      acceptLabel: 'Annuler la proposition',
      rejectLabel: 'Retour',
      acceptButtonProps: { severity: 'danger' },
      rejectButtonProps: { severity: 'secondary', text: true },
      accept: () =>
        this.svc.annulerProposition(a.id_affectation).subscribe({
          next: () => {
            this.notify.success('Proposition annulée.');
            this.recharger();
          },
          error: (e: AppError) => this.erreurAction(e),
        }),
    });
  }
}