import { Component, computed, input, model, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { SelectButtonModule } from 'primeng/selectbutton';
import { Periode } from '../../../core/models/statistique.model';
import { derniersJours, iso } from '../../utils/dates';

@Component({
  selector: 'app-filtre-periode',
  imports: [FormsModule, SelectButtonModule, DatePickerModule],
  templateUrl: './filtre-periode.html',
  styleUrl: './filtre-periode.css',
})
export class FiltrePeriode implements OnInit {
  periode = model<Periode | null>(null);
  /** Nombre de jours présélectionné au départ (7, 30, 90). */
  jours = input<number | null>(null);
  autoriserVide = input(false);

  preset = signal<number | null>(null);
  plage: Date[] | null = null;

  options = computed(() => [
    { label: '7 jours', value: 7 },
    { label: '30 jours', value: 30 },
    { label: '90 jours', value: 90 },
    ...(this.autoriserVide() ? [{ label: 'Tout', value: 0 }] : []),
  ]);

  ngOnInit() {
    this.preset.set(this.jours());
  }

  choisir(n: number | null) {
    this.preset.set(n);
    this.plage = null;
    if (n === null) return;
    this.periode.set(n === 0 ? null : derniersJours(n));
  }

  surPlage(v: Date[] | null) {
    this.plage = v;
    if (v && v[0] && v[1]) {
      this.preset.set(null);
      this.periode.set({ du: iso(v[0]), au: iso(v[1]) });
    }
  }
}