import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CATALOG_ITEMS } from '../../core/data/catalog.data';
import { NU_OFFICES } from '../../core/data/nu-products.data';
import { QuoteService } from '../../core/services/quote.service';
import { CITY_PATTERN, QUOTE_LIMITS } from '../../../shared/quote-rules';
import { emailValidator, keepDigits, keepNameCharacters, nameValidator, phoneValidator } from '../forms/contact-validators';

type SubmitState = 'idle' | 'sending' | 'sent' | 'error' | 'failed';

/**
 * The site-wide "Request a quote" dialog.
 *
 * Any product's quote button opens it through `QuoteService.open()` with the
 * product filled in; the header's button opens it with a product picker. It is
 * a native <dialog> shown modally, so focus stays inside it and Escape closes
 * it. The request goes to `/api/quote`, which e-mails the India office and
 * sends the visitor a thank-you.
 */
@Component({
  selector: 'app-quote-dialog',
  imports: [ReactiveFormsModule],
  templateUrl: './quote-dialog.html',
  styleUrl: './quote-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteDialog {
  private readonly quotes = inject(QuoteService);
  private readonly fb = inject(FormBuilder);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly target = this.quotes.target;
  protected readonly state = signal<SubmitState>('idle');
  protected readonly reference = signal('');
  protected readonly sentTo = signal('');
  protected readonly limits = QUOTE_LIMITS;

  protected readonly office = NU_OFFICES.find((office) => office.id === 'india') ?? NU_OFFICES[0];
  protected readonly whatsapp = this.office.links?.find((link) => link.kind === 'whatsapp')?.href ?? null;

  /**
   * Opened without a product (header, closing band), the form offers four
   * plain choices instead of a long list: the three devices and "tabs &
   * spares" — the message field takes the details.
   */
  protected readonly productOptions: { value: string; label: string }[] = [
    ...CATALOG_ITEMS.filter((item) => item.kind === 'device').map((item) => ({
      value: item.slug,
      label: item.name.replace(/^SPÜLBOY®?\s*/, ''),
    })),
    { value: 'tabs-and-spares', label: 'Tabs & spares' },
  ];

  protected readonly form = this.fb.nonNullable.group({
    productSlug: ['', Validators.required],
    quantity: [1, [Validators.required, Validators.min(QUOTE_LIMITS.quantityMin), Validators.max(QUOTE_LIMITS.quantityMax)]],
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(QUOTE_LIMITS.name), nameValidator]],
    company: ['', Validators.maxLength(QUOTE_LIMITS.company)],
    city: [
      '',
      [Validators.required, Validators.minLength(2), Validators.maxLength(QUOTE_LIMITS.city), Validators.pattern(CITY_PATTERN)],
    ],
    phone: ['', [Validators.required, phoneValidator]],
    email: ['', [Validators.required, Validators.maxLength(QUOTE_LIMITS.email), emailValidator]],
    message: ['', Validators.maxLength(QUOTE_LIMITS.message)],
    consent: [false, Validators.requiredTrue],
    // Honeypot: hidden from people, irresistible to bots.
    website: [''],
  });

  protected readonly productName = computed(() => this.target()?.name ?? '');

  constructor() {
    effect(() => {
      const open = this.quotes.isOpen();
      if (!this.isBrowser) return;
      const dialog = this.dialogRef().nativeElement;
      if (open && !dialog.open) {
        this.prepare();
        dialog.showModal();
        // Land on the first field the visitor has to fill.
        queueMicrotask(() =>
          (dialog.querySelector<HTMLElement>('[data-autofocus]') ?? dialog.querySelector<HTMLElement>('.choice input'))?.focus(),
        );
      } else if (!open && dialog.open) {
        dialog.close();
      }
    });
  }

  /** Resets the form for a new request, keeping the visitor's own details. */
  private prepare(): void {
    const target = this.target();
    this.state.set('idle');
    this.form.patchValue({ productSlug: target?.slug ?? '', quantity: 1, message: '', website: '' });
    this.form.controls.productSlug.markAsUntouched();
    this.form.controls.quantity.markAsUntouched();
  }

  protected close(): void {
    this.quotes.close();
  }

  /** The <dialog> closed itself (Escape); keep the service in step. */
  protected onNativeClose(): void {
    if (this.quotes.isOpen()) this.quotes.close();
  }

  /** A click on the backdrop — outside the panel — closes the dialog. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef().nativeElement) this.close();
  }

  protected invalid(control: keyof typeof this.form.controls): boolean {
    const field = this.form.controls[control];
    return field.invalid && (field.touched || field.dirty);
  }

  protected sanitize(control: 'name' | 'phone' | 'city', event: Event): void {
    const input = event.target as HTMLInputElement;
    const clean = control === 'phone' ? keepDigits(input.value) : keepNameCharacters(input.value);
    if (clean !== input.value) this.form.controls[control].setValue(clean);
  }

  protected stepQuantity(delta: number): void {
    const current = Number(this.form.controls.quantity.value) || 0;
    const next = Math.min(QUOTE_LIMITS.quantityMax, Math.max(QUOTE_LIMITS.quantityMin, current + delta));
    this.form.controls.quantity.setValue(next);
    this.form.controls.quantity.markAsDirty();
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.state.set('error');
      this.dialogRef().nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }

    const value = this.form.getRawValue();
    const product =
      this.target()?.slug === value.productSlug
        ? this.target()!.name
        : (CATALOG_ITEMS.find((item) => item.slug === value.productSlug)?.name ??
          this.productOptions.find((option) => option.value === value.productSlug)?.label ??
          value.productSlug);

    this.state.set('sending');
    this.quotes
      .submit({
        product,
        productSlug: value.productSlug,
        quantity: Number(value.quantity),
        name: value.name,
        company: value.company,
        city: value.city,
        phone: value.phone,
        email: value.email,
        message: value.message,
        consent: value.consent,
        website: value.website,
      })
      .subscribe({
        next: (result) => {
          this.reference.set(result.reference);
          this.sentTo.set(value.email);
          this.state.set('sent');
          this.form.patchValue({ message: '', consent: false });
        },
        error: (error: unknown) => {
          // 400 means the server disagreed with a field; anything else is delivery.
          this.state.set(error instanceof HttpErrorResponse && error.status === 400 ? 'error' : 'failed');
        },
      });
  }
}
