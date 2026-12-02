import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { timer } from 'rxjs';
import { LivraisonFiche } from '../../../core/models/livraison.model';
import { Itineraire, PositionLivraison, TrajetLivraison } from '../../../core/models/suivi.model';
import { SuiviService } from '../../../core/services/suivi.service';
import { Ligne, Marqueur, TrackingMap } from '../../../shared/components/tracking-map/tracking-map';
import { ageTexte } from '../../../shared/utils/temps';

const ETAPES: Record<string, string> = {
  recuperation: 'Vers la récupération',
  livraison: 'Vers la livraison',
  depot: 'Vers le dépôt',
};

@Component({
  selector: 'app-suivi-livraison',
  imports: [DecimalPipe, TrackingMap],
  templateUrl: './suivi-livraison.html',
  styleUrl: './suivi-livraison.css',
})
export class SuiviLivraison {
  private svc = inject(SuiviService);

  livraison = input.required<LivraisonFiche>();

  itineraire = signal<Itineraire | null>(null);
  trajet = signal<TrajetLivraison | null>(null);
  position = signal<PositionLivraison | null>(null);

  constructor() {
    effect(() => {
      this.livraison();
      untracked(() => this.rafraichir());
    });
    // actualisation automatique tant que la livraison est en cours
    timer(15_000, 15_000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (this.livraison().statut === 'en_cours') this.rafraichir();
      });
  }

  private rafraichir() {
    const { id_livraison: id, statut } = this.livraison();

    if (['affectee', 'en_cours'].includes(statut)) {
      this.svc.itineraire(id).subscribe({ next: (i) => this.itineraire.set(i), error: () => this.itineraire.set(null) });
    }
    if (!['en_attente', 'annulee'].includes(statut)) {
      this.svc.trajet(id).subscribe({ next: (t) => this.trajet.set(t), error: () => this.trajet.set(null) });
    }
    if (statut === 'en_cours') {
      this.svc.position(id).subscribe({ next: (p) => this.position.set(p), error: () => this.position.set(null) });
    }
  }

  marqueurs = computed<Marqueur[]>(() => {
    const d = this.livraison().demande;
    const res: Marqueur[] = [
      {
        position: { lat: Number(d.latitude_recuperation), lng: Number(d.longitude_recuperation) },
        label: `Récupération\n${d.adresse_recuperation}`,
        couleur: '#7c3aed',
        rayon: 9,
      },
      {
        position: { lat: Number(d.latitude_livraison), lng: Number(d.longitude_livraison) },
        label: `Livraison\n${d.adresse_livraison}`,
        couleur: '#dc2626',
        rayon: 9,
      },
    ];
    const p = this.position();
    if (p?.position) {
      res.push({
        position: { lat: Number(p.position.latitude), lng: Number(p.position.longitude) },
        label: `${p.livreur ? p.livreur.prenom + ' ' + p.livreur.nom : 'Livreur'}\n${ageTexte(p.position.age_secondes)}`,
        couleur: p.position.ancienne ? '#9ca3af' : '#2563eb',
        rayon: 11,
        permanent: true,
      });
    }
    return res;
  });

  lignes = computed<Ligne[]>(() => {
    const res: Ligne[] = [];
    const t = this.trajet();
    if (t && t.points.length > 1) {
      res.push({
        points: t.points.map((p) => ({ lat: Number(p.latitude), lng: Number(p.longitude) })),
        couleur: '#f59e0b',
        epaisseur: 3,
        pointille: true,
      });
    }
    const i = this.itineraire();
    if (i) {
      const coords = i.geometrie?.coordinates;
      const points = coords?.length
        ? coords.map(([lng, lat]) => ({ lat, lng }))
        : [
            { lat: Number(i.depart.latitude), lng: Number(i.depart.longitude) },
            { lat: Number(i.arrivee.latitude), lng: Number(i.arrivee.longitude) },
          ];
      res.push({ points, couleur: '#2563eb', epaisseur: 4, pointille: i.approximation });
    }
    return res;
  });

  resume = computed(() => {
    const i = this.itineraire();
    return i
      ? { etape: ETAPES[i.etape] ?? i.etape, distance: Number(i.distance_km), duree: Number(i.duree_min), approx: i.approximation }
      : null;
  });

  positionAncienne = computed(() => !!this.position()?.position?.ancienne);

  texteLivreur = computed(() => {
    if (this.livraison().statut !== 'en_cours') return null;
    const p = this.position()?.position;
    if (!p) return 'Aucune position reçue du livreur pour le moment.';
    return `Dernière position du livreur : ${ageTexte(p.age_secondes)}${p.ancienne ? ' (ancienne)' : ''}.`;
  });
}