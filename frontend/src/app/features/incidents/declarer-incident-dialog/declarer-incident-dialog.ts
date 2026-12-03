import { Component, inject, input, model, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { SelectModule } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { TYPES_INCIDENT } from '../../../core/config/libelles';
import { AppError } from '../../../core/models/api.model';
import { IncidentService } from '../../../core/services/incidents.service';
import { NotifyService } from '../../../core/services/notify.service';
import { applyServerErrors, clearServerErrors, fieldError, messagesServeur } from '../../../shared/utils/form-errors';

@Component({
  selector: 'app-declarer-incident-dialog',
  imports: [ReactiveFormsModule, DialogModule, ButtonModule, SelectModule, TextareaModule],
  templateUrl: './declarer-incident-dialog.html',
  styleUrl: './declarer-incident-dialog.css',
})
export class DeclarerIncidentDialog {
  private svc = inject(IncidentService);
  private notify = inject(NotifyService);
  private fb = inject(NonNullableFormBuilder);

  visible = model(false);
  idLivraison = input.required<number>();
  numeroSuivi = input('');
  declare = output<void>();

  types = TYPES_INCIDENT;
  saving = signal(false);
  erreur = signal<string | null>(null);

  form = this.fb.group({
    type_incident: ['', Validators.required],
    description: ['', [Validators.required, Validators.maxLength(2000)]],
  });

  err = (name: string) => fieldError(this.form.get(name));

  reinitialiser() {
    this.form.reset();
    this.erreur.set(null);
  }

  envoyer() {
    this.erreur.set(null);
    clearServerErrors(this.form);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.svc.create({ id_livraison: this.idLivraison(), ...this.form.getRawValue() }).subscribe({
      next: () => {
        this.saving.set(false);
        this.visible.set(false);
        this.reinitialiser();
        this.notify.success('Incident déclaré. Le gestionnaire a été informé.');
        this.declare.emit();
      },
      error: (e: AppError) => {
        this.saving.set(false);
        if (e.code === 'VALIDATION_ERROR') {
          applyServerErrors(this.form, e);
          this.erreur.set(messagesServeur(e).join(' · ') || e.message);
        } else if ([400, 404, 409].includes(e.status)) this.erreur.set(e.message);
      },
    });
  }
}