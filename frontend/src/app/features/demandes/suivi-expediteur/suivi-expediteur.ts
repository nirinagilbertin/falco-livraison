import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { PositionInfo } from '../../../core/models/suivi.model';
import { SuiviService } from '../../../core/services/suivi.service';
import { Marqueur, TrackingMap } from '../../../shared/components/tracking-map/tracking-map';
import { ageTexte } from '../../../shared/utils/temps';

@Component({
  selector: 'app-suivi-expediteur',
  imports: [TrackingMap],
  templateUrl: './suivi-expediteur.html',
  styleUrl: './suivi-expediteur.css',
})
export class SuiviExpediteur {
  private svc = inject(SuiviService);

  idLivraison = input.required<number>();
  position = signal<PositionInfo | null>(null);

  texteAge = computed(() => ageTexte(this.position()?.age_secondes));

  marqueurs = computed<Marqueur[]>(() => {
    const p = this.position();
    return p
      ? [
          {
            position: { lat: Number(p.latitude), lng: Number(p.longitude) },
            label: `Votre livreur\n${ageTexte(p.age_secondes)}`,
            couleur: p.ancienne ? '#9ca3af' : '#2563eb',
            rayon: 11,
            permanent: true,
          },
        ]
      : [];
  });

  constructor() {
    effect(() => {
      this.idLivraison();
      untracked(() => this.charger());
    });
    timer(15_000, 15_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.charger());
  }

  private charger() {
    this.svc.position(this.idLivraison()).subscribe({
      next: (r) => this.position.set(r.position),
      error: () => this.position.set(null),
    });
  }
}