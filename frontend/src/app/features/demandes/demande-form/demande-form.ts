
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { Tag } from 'primeng/tag';
import { AppError } from '../../../core/models/api.model';
import { DemandeService } from '../../../core/services/demande.service';
import { NotifyService } from '../../../core/services/notify.service';
import { AddressPicker } from '../../../shared/components/address-picker/address-picker';
import { applyServerErrors, clearServerErrors, fieldError, messagesServeur } from '../../../shared/utils/form-errors';
import { compact } from '../../../shared/utils/payload';

@Component({
  selector: 'app-demande-form',
  imports: [ReactiveFormsModule, RouterLink, ButtonModule, InputTextModule, InputNumberModule, AddressPicker, Tag],
  templateUrl: './demande-form.html',
  styleUrl: './demande-form.css',
})
export class DemandeForm {
  private fb = inject(NonNullableFormBuilder);
  private svc = inject(DemandeService);
  private notify = inject(NotifyService);
  private router = inject(Router);

  saving = signal(false);
  etapeActive = signal(1);

  form = this.fb.group({
    adresse_recuperation: ['', Validators.required],
    latitude_recuperation: this.fb.control<number | null>(null, Validators.required),
    longitude_recuperation: this.fb.control<number | null>(null, Validators.required),
    adresse_livraison: ['', Validators.required],
    latitude_livraison: this.fb.control<number | null>(null, Validators.required),
    longitude_livraison: this.fb.control<number | null>(null, Validators.required),
    colis: this.fb.array([this.nouveauColis()]),
    destinataires: this.fb.array([this.nouveauDestinataire()]),
  });

  get colis() {
    return this.form.controls.colis;
  }

  get destinataires() {
    return this.form.controls.destinataires;
  }

  private nouveauColis() {
    return this.fb.group({
      libelle: ['', Validators.required],
      description: [''],
      poids_estime: this.fb.control<number | null>(null, [Validators.required, Validators.min(0.01)]),
      longueur: this.fb.control<number | null>(null),
      largeur: this.fb.control<number | null>(null),
      hauteur: this.fb.control<number | null>(null),
      instructions: [''],
    });
  }

  private nouveauDestinataire() {
    return this.fb.group({
      nom: ['', Validators.required],
      prenom: [''],
      telephone: ['', Validators.required],
    });
  }

  ajouterColis() {
    if (this.colis.length < 20) this.colis.push(this.nouveauColis());
  }

  retirerColis(i: number) {
    if (this.colis.length > 1) this.colis.removeAt(i);
  }

  ajouterDestinataire() {
    if (this.destinataires.length < 5) this.destinataires.push(this.nouveauDestinataire());
  }

  retirerDestinataire(i: number) {
    if (this.destinataires.length > 1) this.destinataires.removeAt(i);
  }

  errColis = (i: number, nom: string) => fieldError(this.colis.at(i).get(nom));
  errDest = (i: number, nom: string) => fieldError(this.destinataires.at(i).get(nom));

  // Navigation entre les étapes
  etapeSuivante() {
    if (!this.validerEtapeActive()) return;

    this.etapeActive.update((etape) => Math.min(etape + 1, 3));
  }

  etapePrecedente() {
    this.etapeActive.update((etape) => Math.max(etape - 1, 1));
  }

  private validerEtapeActive(): boolean {
    if (this.etapeActive() === 1) {
      const champs = [
        this.form.controls.adresse_recuperation,
        this.form.controls.latitude_recuperation,
        this.form.controls.longitude_recuperation,
        this.form.controls.adresse_livraison,
        this.form.controls.latitude_livraison,
        this.form.controls.longitude_livraison,
      ];

      champs.forEach((champ) => champ.markAsTouched());

      if (champs.some((champ) => champ.invalid)) {
        this.notify.warn('Veuillez renseigner les deux adresses de livraison.');
        return false;
      }
    }

    if (this.etapeActive() === 2) {
      this.colis.controls.forEach((colis) => colis.markAllAsTouched());

      if (this.colis.invalid) {
        this.notify.warn('Veuillez compléter les informations obligatoires des colis.');
        return false;
      }
    }

    if (this.etapeActive() === 3) {
      this.destinataires.controls.forEach((destinataire) => destinataire.markAllAsTouched());

      if (this.destinataires.invalid) {
        this.notify.warn('Veuillez compléter les informations des personnes de vérification.');
        return false;
      }
    }

    return true;
  }

  envoyer() {
    clearServerErrors(this.form);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.notify.warn('Complétez les champs obligatoires avant d\'envoyer la demande.');
      return;
    }

    this.saving.set(true);

    const v = this.form.getRawValue();

    const body = {
      ...v,
      colis: v.colis.map((c) => compact(c)),
      destinataires: v.destinataires.map((d) => compact(d)),
    };

    this.svc.create(body).subscribe({
      next: (res) => {
        this.saving.set(false);
        this.notify.success(`Demande ${res.numero_suivi} enregistrée. Un livreur va être recherché.`);
        this.router.navigate(['/demandes', res.id_demande]);
      },
      error: (e: AppError) => {
        this.saving.set(false);

        if (e.code === 'VALIDATION_ERROR') {
          applyServerErrors(this.form, e);
          this.notify.error(messagesServeur(e).join(' · ') || e.message);
        } else if (e.status === 409) {
          this.notify.error(e.message);
        }
      },
    });
  }
}
