import { inject, Injectable } from '@angular/core';
import { Evolution, Periode, StatLivreur, StatMoi, TableauDeBord } from '../models/statistique.model';
import { ApiService } from './api.service';

@Injectable({ providedIn: 'root' })
export class StatistiqueService {
  private api = inject(ApiService);

  private params(p?: Periode | null) {
    return p ? { du: p.du, au: p.au } : undefined;
  }

  tableauDeBord(p?: Periode | null) {
    return this.api.get<TableauDeBord>('/statistiques/tableau-de-bord', this.params(p));
  }
  evolution(p?: Periode | null) {
    return this.api.get<Evolution>('/statistiques/evolution', this.params(p));
  }
  livreurs(p?: Periode | null) {
    return this.api.get<{ periode: Periode; livreurs: StatLivreur[] }>('/statistiques/livreurs', this.params(p));
  }
  moi() {
    return this.api.get<StatMoi>('/statistiques/moi');
  }
}