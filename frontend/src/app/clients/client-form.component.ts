import { Component, output, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';

import { ClientService } from './client.service';

const nonBlank: ValidatorFn = (control: AbstractControl) =>
  typeof control.value === 'string' && control.value.trim().length > 0
    ? null
    : { blank: true };

@Component({
  selector: 'app-client-form',
  imports: [ReactiveFormsModule],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent {
  readonly clientCreated = output<void>();
  readonly isSubmitting = signal(false);
  readonly successMessage = signal<string | null>(null);
  readonly errorMessage = signal<string | null>(null);

  readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, nonBlank],
    }),
    email: new FormControl('', { nonNullable: true }),
  });

  constructor(private readonly clientService: ClientService) {}

  submit(): void {
    this.form.markAllAsTouched();
    this.successMessage.set(null);
    this.errorMessage.set(null);

    if (this.form.invalid || this.isSubmitting()) {
      return;
    }

    const { name, email } = this.form.getRawValue();
    this.isSubmitting.set(true);
    this.clientService
      .createClient({ name: name.trim(), email: email.trim() || null })
      .subscribe({
        next: (client) => {
          this.isSubmitting.set(false);
          this.successMessage.set(`Cliente "${client.name}" cadastrado com sucesso.`);
          this.form.reset();
          this.clientCreated.emit();
        },
        error: () => {
          this.isSubmitting.set(false);
          this.errorMessage.set('Não foi possível cadastrar o cliente. Tente novamente.');
        },
      });
  }
}
