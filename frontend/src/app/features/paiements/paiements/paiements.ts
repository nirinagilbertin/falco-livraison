import { DatePipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { debounceTime, distinctUntilChanged, merge } from 'rxjs';
import { PaiementAdmin } from '../../../core/models/paiement.model';
import { Periode } from '../../../core/models/statistique.model';
import { PaiementService } from '../../../core/services/paiement.service';
import { FiltrePeriode } from '../../../shared/components/filtre-periode/filtre-periode';
import { StatCard } from '../../../shared/components/stat-card/stat-card';
import { ArPipe } from '../../../shared/pipes/ar-pipe';
import { toPageParams } from '../../../shared/utils/pagination';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';

@Component({
  selector: 'app-paiements',
  imports: [DatePipe, ReactiveFormsModule, RouterLink, TableModule, TagModule, InputTextModule, SelectModule, FiltrePeriode, StatCard, ArPipe],
  templateUrl: './paiements.html',
  styleUrl: './paiements.css',
})
export class Paiements {
  private svc = inject(PaiementService);
  table = viewChild.required(Table);

  labelStatut = labelStatut;
  severite = severiteStatut;

  items = signal<PaiementAdmin[]>([]);
  total = signal(0);
  totalValide = signal(0);
  loading = signal(false);
  periode = signal<Periode | null>(null);

  recherche = new FormControl('', { nonNullable: true });
  filtreStatut = new FormControl<string | null>(null);
  filtreMode = new FormControl<string | null>(null);

  statuts = ['valide', 'echoue', 'en_cours', 'annule'].map((s) => ({ label: labelStatut(s), value: s }));
  modes = [
    { label: 'Carte bancaire', value: 'carte' },
    { label: 'Mobile money', value: 'mobile_money' },
  ];

  private requete = { page: 1, limit: 20 };

  constructor() {
    merge(this.recherche.valueChanges.pipe(debounceTime(400), distinctUntilChanged()), this.filtreStatut.valueChanges, this.filtreMode.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.table().reset());
  }

  charger(e: TableLazyLoadEvent) {
    this.requete = toPageParams(e);
    this.loading.set(true);
    const p = this.periode();
    this.svc
      .liste({
        ...this.requete,
        statut: this.filtreStatut.value,
        mode_paiement: this.filtreMode.value,
        q: this.recherche.value.trim(),
        du: p?.du,
        au: p?.au,
      })
      .subscribe({
        next: (r) => {
          this.items.set(r.items);
          this.total.set(r.meta.total);
          this.totalValide.set(r.meta.total_valide ?? 0);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  libelleMode(p: PaiementAdmin) {
    return p.mode_paiement === 'carte'
      ? `Carte •••• ${p.carte_derniers_chiffres ?? ''}`
      : `${p.operateur_mobile ?? 'Mobile money'} · ${p.numero_payeur ?? ''}`;
  }
}