import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TooltipModule } from 'primeng/tooltip';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { debounceTime, distinctUntilChanged, merge, timer } from 'rxjs';
import { AppError } from '../../../core/models/api.model';
import { LivraisonListe } from '../../../core/models/livraison.model';
import { AuthService } from '../../../core/services/auth.service';
import { LivraisonService } from '../../../core/services/livraison.service';
import { NotifyService } from '../../../core/services/notify.service';
import { toPageParams } from '../../../shared/utils/pagination';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-livraisons',
  imports: [DatePipe, DecimalPipe, ReactiveFormsModule, RouterLink, TableModule, TagModule, ButtonModule, InputTextModule, SelectModule, CheckboxModule, TooltipModule],
  templateUrl: './livraisons.html',
  styleUrl: './livraisons.css',
})
export class Livraisons {
  private svc = inject(LivraisonService);
  private notify = inject(NotifyService);
  private confirm = inject(ConfirmationService);
  private table = viewChild.required(Table);

  peutAgir = ['administrateur', 'gestionnaire'].includes(inject(AuthService).role() ?? '');
  labelStatut = labelStatut;
  severite = severiteStatut;

  items = signal<LivraisonListe[]>([]);
  total = signal(0);
  loading = signal(false);
  redistribution = signal(false);

  recherche = new FormControl('', { nonNullable: true });
  filtreStatut = new FormControl<string | null>(null);
  sansLivreur = new FormControl(false, { nonNullable: true });

  statuts = ['en_attente', 'affectee', 'en_cours', 'terminee', 'inachevee', 'annulee'].map((s) => ({ label: labelStatut(s), value: s }));

  private requete = { page: 1, limit: 20 };

  constructor() {
    merge(
      this.recherche.valueChanges.pipe(debounceTime(400), distinctUntilChanged()),
      this.filtreStatut.valueChanges,
      this.sansLivreur.valueChanges,
    )
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.table().reset());

    // rafraîchissement automatique, sans indicateur de chargement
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
      .list({
        ...this.requete,
        statut: this.filtreStatut.value,
        q: this.recherche.value.trim(),
        sans_livreur: this.sansLivreur.value ? true : null,
      })
      .subscribe({
        next: (p) => {
          this.items.set(p.items);
          this.total.set(p.meta.total);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  redistribuer() {
    this.confirm.confirm({
      header: 'Redistribution',
      icon: 'pi pi-exclamation-triangle',
      message:
        "Lancer la redistribution maintenant ? Les livraisons inachevées dont le colis est au dépôt repasseront « En attente » et seront proposées aux livreurs libres des zones du dépôt.",
      acceptLabel: 'Lancer',
      rejectLabel: 'Annuler',
      rejectButtonProps: { severity: 'secondary', text: true },
      accept: () => {
        this.redistribution.set(true);
        this.svc.redistribuer().subscribe({
          next: (b) => {
            this.redistribution.set(false);
            if (!b.reactivated && !b.proposed) this.notify.info('Aucune livraison inachevée à redistribuer.');
            else this.notify.success(`${b.reactivated} livraison(s) réactivée(s), ${b.proposed} proposition(s) envoyée(s).`);
            this.recharger();
          },
          error: (e: AppError) => {
            this.redistribution.set(false);
            if (e.status === 400 || e.status === 409) this.notify.error(e.message);
          },
        });
      },
    });
  }
}