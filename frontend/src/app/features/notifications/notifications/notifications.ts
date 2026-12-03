import { DatePipe } from '@angular/common';
import { Component, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { Table, TableLazyLoadEvent, TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { libelleNotification } from '../../../core/config/libelles';
import { AppNotification } from '../../../core/models/notification.model';
import { ApiService } from '../../../core/services/api.service';
import { NotificationNavService } from '../../../core/services/notification-nav.service';
import { NotificationService } from '../../../core/services/notification.service';
import { toPageParams } from '../../../shared/utils/pagination';

@Component({
  selector: 'app-notifications',
  imports: [DatePipe, ReactiveFormsModule, TableModule, TagModule, ButtonModule, SelectModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css',
})
export class Notifications {
  private api = inject(ApiService);
  private nav = inject(NotificationNavService);
  private table = viewChild.required(Table);
  notif = inject(NotificationService);

  libelleType = libelleNotification;

  items = signal<AppNotification[]>([]);
  total = signal(0);
  loading = signal(false);

  filtre = new FormControl('toutes', { nonNullable: true });
  filtres = [
    { label: 'Toutes', value: 'toutes' },
    { label: 'Non lues', value: 'non_lue' },
  ];

  private requete = { page: 1, limit: 20 };

  constructor() {
    this.filtre.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.table().reset());
  }

  charger(e: TableLazyLoadEvent) {
    this.requete = toPageParams(e);
    this.recharger();
  }

  recharger() {
    this.loading.set(true);
    this.api
      .list<AppNotification>('/notifications', { ...this.requete, statut: this.filtre.value === 'non_lue' ? 'non_lue' : null })
      .subscribe({
        next: (p) => {
          this.items.set(p.items);
          this.total.set(p.meta.total);
          this.notif.nonLues.set(p.meta.non_lues ?? this.notif.nonLues());
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  ouvrir(n: AppNotification) {
    if (n.statut === 'non_lue') {
      this.notif.lire(n).subscribe(() => {
        this.items.update((l) => l.map((x) => (x.id_notification === n.id_notification ? { ...x, statut: 'lue' as const } : x)));
      });
    }
    this.nav.ouvrir(n);
  }

  toutLire() {
    this.notif.lireTout().subscribe(() => this.recharger());
  }
}