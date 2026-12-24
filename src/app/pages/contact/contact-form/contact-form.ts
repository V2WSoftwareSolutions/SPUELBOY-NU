import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CATALOG_ITEMS } from '../../../core/data/catalog.data';
import { NU_OFFICES } from '../../../core/data/nu-products.data';
import { ContactService } from '../../../core/services/contact.service';
import { emailValidator, keepDigits, keepNameCharacters, nameValidator, phoneValidator } from '../../../shared/forms/contact-validators';
import { NuSelect, NuSelectOption } from '../../../shared/nu-select/nu-select';

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

/**
 * The general enquiry form on the Contact Us page. It posts to
 * `/api/contact`, which e-mails the India office. Product quotes use the
 * quote dialog instead, which also asks for quantity and city.
 */
@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, NuSelect],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);
  private readonly contact = inject(ContactService);

  /** The "I am interested in" choices: every device, then the catch-alls. */
  protected readonly interests: NuSelectOption[] = [
    ...CATALOG_ITEMS.filter((item) => item.kind === 'device').map((item) => ({ value: item.slug, label: item.name })),
    { value: 'accessories', label: 'Tabs, brushes & spare parts' },
    { value: 'several', label: 'Several devices' },
    { value: 'demo', label: 'A demo at my venue' },
    { value: 'dealer', label: 'Becoming a dealer' },
  ];

  protected readonly contactPhone = NU_OFFICES.find((office) => office.id === 'india') ?? NU_OFFICES[0];
  protected readonly state = signal<SubmitState>('idle');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80), nameValidator]],
    company: ['', Validators.maxLength(120)],
    email: ['', [Validators.required, Validators.maxLength(120), emailValidator]],
    phone: ['', phoneValidator],
    interest: ['nu-portable', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    consent: [false, Validators.requiredTrue],
  });

  protected dismissStatus(): void {
    this.state.set('idle');
  }

  protected invalid(control: keyof typeof this.form.controls): boolean {
    const field = this.form.controls[control];
    return field.invalid && (field.touched || field.dirty);
  }

  /** Drops characters a field does not take the moment they are typed or pasted. */
  protected sanitize(control: 'name' | 'phone', event: Event): void {
    const input = event.target as HTMLInputElement;
    const clean = control === 'phone' ? keepDigits(input.value) : keepNameCharacters(input.value);
    if (clean !== input.value) this.form.controls[control].setValue(clean);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.state.set('error');
      return;
    }

    const value = this.form.getRawValue();
    this.state.set('sending');

    this.contact
      .submit({
        name: value.name,
        company: value.company,
        email: value.email,
        phone: value.phone,
        interest: value.interest,
        interestLabel: this.interests.find((option) => option.value === value.interest)?.label ?? value.interest,
        message: value.message,
      })
      .subscribe({
        next: () => {
          this.state.set('sent');
          this.form.reset({ interest: value.interest, consent: false });
        },
        error: () => this.state.set('error'),
      });
  }
}
