import { inject, Injectable } from '@angular/core';
import { BilanRedistribution, LivraisonFiche, LivraisonListe, LivreurEligible } from '../models/livraison.model';
import { ApiService } from './api.service';

type Params = Record<string, string | number | boolean | null | undefined>;

@Injectable({ providedIn: 'root' })
export class LivraisonService {
  private api = inject(ApiService);

  list(params?: Params) {
    return this.api.list<LivraisonListe>('/livraisons', params);
  }
  get(id: number) {
    return this.api.get<LivraisonFiche>(`/livraisons/${id}`);
  }
  eligibles(id: number) {
    return this.api.get<LivreurEligible[]>(`/livraisons/${id}/livreurs-eligibles`);
  }
  affecter(id: number, idLivreur: number) {
    return this.api.post(`/livraisons/${id}/affecter`, { id_livreur: idLivreur });
  }
  affecterDepot(id: number, idLivreur: number) {
    return this.api.post(`/livraisons/${id}/affecter-depot`, { id_livreur: idLivreur });
  }
  relancer(id: number) {
    return this.api.post(`/livraisons/${id}/relancer-recherche`);
  }
  confirmerDepot(id: number, body: unknown = {}) {
    return this.api.post(`/livraisons/${id}/confirmer-depot`, body);
  }
  redistribuer() {
    return this.api.post<BilanRedistribution>('/livraisons/redistribution/lancer');
  }
  annulerProposition(idAffectation: number) {
    return this.api.post(`/affectations/${idAffectation}/annuler`);
  }
}