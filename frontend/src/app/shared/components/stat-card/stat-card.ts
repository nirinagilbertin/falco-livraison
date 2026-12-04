import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-stat-card',
  imports: [RouterLink, NgTemplateOutlet],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css',
})
export class StatCard {
  libelle = input.required<string>();
  valeur = input.required<string | number>();
  detail = input('');
  icone = input('');
  lien = input<string | null>(null);
  ton = input<'neutre' | 'alerte' | 'ok'>('neutre');

  classeValeur = computed(() => (this.ton() === 'alerte' ? 'text-red-600' : this.ton() === 'ok' ? 'text-green-600' : 'text-gray-900'));
}