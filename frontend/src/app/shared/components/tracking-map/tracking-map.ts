import { AfterViewInit, Component, ElementRef, OnDestroy, effect, input, viewChild } from '@angular/core';
import * as L from 'leaflet';
import { LatLng } from '../../../core/models/geo.model';

export interface Marqueur {
  position: LatLng;
  label: string;
  couleur: string;
  rayon?: number;
  opacite?: number;
  permanent?: boolean;
}

export interface Ligne {
  points: LatLng[];
  couleur: string;
  epaisseur?: number;
  pointille?: boolean;
}

const CENTRE: L.LatLngTuple = [-21.45, 47.08];

@Component({
  selector: 'app-tracking-map',
  templateUrl: './tracking-map.html',
  styleUrl: './tracking-map.css',
})
export class TrackingMap implements AfterViewInit, OnDestroy {
  marqueurs = input<Marqueur[]>([]);
  lignes = input<Ligne[]>([]);
  hauteur = input('24rem');

  private conteneur = viewChild.required<ElementRef<HTMLDivElement>>('carte');
  private map?: L.Map;
  private couche = L.layerGroup();
  private observer?: ResizeObserver;
  private ajuste = false;
  private points: L.LatLng[] = [];

  constructor() {
    effect(() => {
      this.marqueurs();
      this.lignes();
      this.dessiner();
    });
  }

  ngAfterViewInit() {
    this.map = L.map(this.conteneur().nativeElement).setView(CENTRE, 13);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(this.map);
    this.couche.addTo(this.map);

    this.observer = new ResizeObserver(() => this.map?.invalidateSize());
    this.observer.observe(this.conteneur().nativeElement);

    this.dessiner();
  }

  private dessiner() {
    const map = this.map;
    if (!map) return;
    this.couche.clearLayers();
    const points: L.LatLng[] = [];

    for (const l of this.lignes()) {
      const pts = l.points.map((p) => L.latLng(p.lat, p.lng));
      if (pts.length < 2) continue;
      L.polyline(pts, {
        color: l.couleur,
        weight: l.epaisseur ?? 4,
        opacity: 0.85,
        dashArray: l.pointille ? '6 8' : undefined,
      }).addTo(this.couche);
      points.push(...pts);
    }

    for (const m of this.marqueurs()) {
      const ll = L.latLng(m.position.lat, m.position.lng);
      const marqueur = L.circleMarker(ll, {
        radius: m.rayon ?? 8,
        color: '#ffffff',
        weight: 2,
        fillColor: m.couleur,
        fillOpacity: m.opacite ?? 1,
      }).addTo(this.couche);

      // textContent : les noms et adresses ne sont jamais interprétés comme du HTML
      const contenu = document.createElement('div');
      contenu.style.whiteSpace = 'pre-line';
      contenu.textContent = m.label;
      marqueur.bindTooltip(contenu, { permanent: !!m.permanent, direction: 'top', offset: [0, -8] });
      points.push(ll);
    }

    this.points = points;
    // on ne recadre qu'une fois, pour ne pas écraser le zoom de l'utilisateur à chaque actualisation
    if (!this.ajuste && points.length) {
      this.recentrer();
      this.ajuste = true;
    }
  }

  recentrer() {
    const map = this.map;
    if (!map || !this.points.length) return;
    map.invalidateSize();
    if (this.points.length === 1) map.setView(this.points[0], 15);
    else map.fitBounds(L.latLngBounds(this.points), { padding: [30, 30], maxZoom: 16 });
  }

  centrer(p: LatLng, zoom = 15) {
    this.map?.setView([p.lat, p.lng], zoom);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    this.map?.remove();
  }
}