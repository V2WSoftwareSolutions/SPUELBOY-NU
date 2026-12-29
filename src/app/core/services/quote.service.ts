import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import type { QuoteRequestFields } from '../../../shared/quote-rules';

/** The product the visitor asked a quote for; null opens the form with a product picker. */
export interface QuoteTarget {
  slug: string;
  name: string;
}

export interface QuoteSubmission extends QuoteRequestFields {
  consent: boolean;
  /** Honeypot — always empty when a person fills the form. */
  website: string;
}

export interface QuoteResult {
  reference: string;
  delivered: boolean;
}

/**
 * Opens the site-wide quote dialog and sends what the visitor filled in.
 *
 * Every "Request a quote" button calls `open()`; the one dialog in the app
 * shell watches `target` and `isOpen`. Posting goes to `/api/quote`, which
 * e-mails the India office and thanks the visitor. With `quoteEndpoint`
 * empty the request resolves locally and is flagged `delivered: false`.
 */
@Injectable({ providedIn: 'root' })
export class QuoteService {
  private readonly http = inject(HttpClient);

  readonly isOpen = signal(false);
  readonly target = signal<QuoteTarget | null>(null);

  open(target: QuoteTarget | null = null): void {
    this.target.set(target);
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  submit(request: QuoteSubmission): Observable<QuoteResult> {
    if (!environment.quoteEndpoint) {
      return of({ reference: 'LOCAL', delivered: false }).pipe(delay(600));
    }
    return this.http
      .post<{ reference?: string }>(environment.quoteEndpoint, request)
      .pipe(map((response) => ({ reference: response?.reference ?? '', delivered: true })));
  }
}
