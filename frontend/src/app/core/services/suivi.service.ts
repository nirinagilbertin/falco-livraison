import { inject, Injectable } from '@angular/core';
import { Itineraire, PositionLivraison, PositionLivreur, TrajetLivraison } from '../models/suivi.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class SuiviService {
  private api = inject(ApiService);

  positions() {
    return this.api.get<PositionLivreur[]>('/positions');
  }
  position(idLivraison: number) {
    return this.api.get<PositionLivraison>(`/livraisons/${idLivraison}/position`);
  }
  trajet(idLivraison: number) {
    return this.api.get<TrajetLivraison>(`/livraisons/${idLivraison}/trajet`);
  }
  itineraire(idLivraison: number) {
    return this.api.get<Itineraire>(`/livraisons/${idLivraison}/itineraire`);
  }
}