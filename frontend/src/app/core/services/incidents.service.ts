import { inject, Injectable } from '@angular/core';
import { Alerte, Incident } from '../models/incident.model';
import { ApiService } from './api.service';

type Params = Record<string, string | number | boolean | null | undefined>;

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private api = inject(ApiService);

  list(params?: Params) {
    return this.api.list<Incident>('/incidents', params);
  }
  get(id: number) {
    return this.api.get<Incident>(`/incidents/${id}`);
  }
  create(body: unknown) {
    return this.api.post<Incident>('/incidents', body);
  }
  prendreEnCharge(id: number) {
    return this.api.post<Incident>(`/incidents/${id}/prendre-en-charge`);
  }
  resoudre(id: number) {
    return this.api.post<Incident>(`/incidents/${id}/resoudre`);
  }
}

@Injectable({ providedIn: 'root' })
export class AlerteService {
  private api = inject(ApiService);

  list(params?: Params) {
    return this.api.list<Alerte>('/alertes', params);
  }
  prendreEnCharge(id: number) {
    return this.api.post<Alerte>(`/alertes/${id}/prendre-en-charge`);
  }
  resoudre(id: number) {
    return this.api.post<Alerte>(`/alertes/${id}/resoudre`);
  }
}