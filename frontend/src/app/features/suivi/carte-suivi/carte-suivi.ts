import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { timer } from 'rxjs';
import { PositionLivreur } from '../../../core/models/suivi.model';
import { SuiviService } from '../../../core/services/suivi.service';
import { Marqueur, TrackingMap } from '../../../shared/components/tracking-map/tracking-map';
import { labelStatut, severiteStatut } from '../../../shared/utils/statut';
import { ageTexte } from '../../../shared/utils/temps';

@Component({
  selector: 'app-carte-suivi',
  imports: [DatePipe, ButtonModule, TagModule, TrackingMap],
  templateUrl: './carte-suivi.html',
  styleUrl: './carte-suivi.css',
})
export class CarteSuivi {
  private svc = inject(SuiviService);
  private carte = viewChild.required(TrackingMap);

  labelStatut = labelStatut;
  severite = severiteStatut;
  ageTexte = ageTexte;

  livreurs = signal<PositionLivreur[]>([]);
  maj = signal<Date | null>(null);
  loading = signal(true);

  localises = computed(() => this.livreurs().filter((l) => this.estLocalise(l)));

  marqueurs = computed<Marqueur[]>(() =>
    this.localises().map((l) => ({
      position: { lat: Number(l.latitude), lng: Number(l.longitude) },
      label:
        `${l.prenom} ${l.nom}\n${labelStatut(l.disponibilite)}` +
        (l.numero_suivi_en_cours ? ` · ${l.numero_suivi_en_cours}` : '') +
        `\n${ageTexte(l.age_secondes)}${l.ancienne ? ' (position ancienne)' : ''}`,
      couleur: this.couleur(l),
      rayon: l.disponibilite === 'occupe' ? 10 : 8,
      opacite: l.ancienne ? 0.5 : 1,
    })),
  );

  constructor() {
    this.charger();
    timer(15_000, 15_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.charger(true));
  }

  estLocalise(l: PositionLivreur) {
    return l.latitude !== null && l.longitude !== null;
  }

  private couleur(l: PositionLivreur) {
    if (l.ancienne || l.disponibilite === 'hors_service') return '#9ca3af';
    return l.disponibilite === 'occupe' ? '#2563eb' : '#16a34a';
  }

  charger(silencieux = false) {
    if (!silencieux) this.loading.set(true);
    this.svc.positions().subscribe({
      next: (liste) => {
        this.livreurs.set(liste);
        this.maj.set(new Date());
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  centrer(l: PositionLivreur) {
    if (this.estLocalise(l)) this.carte().centrer({ lat: Number(l.latitude), lng: Number(l.longitude) });
  }
}