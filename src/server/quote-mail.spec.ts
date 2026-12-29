import { describe, expect, it } from 'vitest';

import { buildQuoteReference, isSpam, validateQuoteRequest } from '../shared/quote-rules';
import type { SmtpConfig } from './contact-mail';
import { buildQuoteMail, buildQuoteThankYouMail } from './quote-mail';

const CONFIG: SmtpConfig = {
  host: 'smtp.example.com',
  port: 587,
  username: 'sales@example.com',
  password: 'secret',
  from: 'website@example.com',
  to: 'sales@example.com',
  secure: false,
};

const BODY = {
  product: 'SPÜLBOY NU® PORTABLE',
  productSlug: 'nu-portable',
  quantity: 2,
  name: 'Priya Rao',
  company: 'Hoppy Taproom',
  city: 'Bengaluru',
  phone: '9876543210',
  email: 'priya@example.com',
  message: 'Two for the new taproom, please.',
  consent: true,
  website: '',
};

describe('validateQuoteRequest', () => {
  it('accepts a complete request and trims it', () => {
    const result = validateQuoteRequest({ ...BODY, name: '  Priya Rao  ', city: ' Bengaluru ' });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value).toMatchObject({ name: 'Priya Rao', city: 'Bengaluru', quantity: 2 });
    expect(result.value).not.toHaveProperty('consent');
  });

  it('accepts the quantity as a numeric string', () => {
    const result = validateQuoteRequest({ ...BODY, quantity: '12' });
    expect(result.ok && result.value.quantity).toBe(12);
  });

  it('accepts an empty company and message', () => {
    expect(validateQuoteRequest({ ...BODY, company: '', message: '' }).ok).toBe(true);
  });

  it('requires quantity, name, city, phone, e-mail and consent', () => {
    const result = validateQuoteRequest({ product: 'X', quantity: 0, name: '', city: '', phone: '', email: '', consent: false });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    const text = result.errors.join(' ');
    for (const word of ['Quantity', 'Name', 'City', 'Phone', 'E-mail', 'consent']) expect(text).toContain(word);
  });

  it('rejects fractional and out-of-range quantities', () => {
    expect(validateQuoteRequest({ ...BODY, quantity: 1.5 }).ok).toBe(false);
    expect(validateQuoteRequest({ ...BODY, quantity: 10000 }).ok).toBe(false);
  });

  it('rejects a phone number that is not an Indian mobile', () => {
    expect(validateQuoteRequest({ ...BODY, phone: '1234567890' }).ok).toBe(false);
    expect(validateQuoteRequest({ ...BODY, phone: '+919876543210' }).ok).toBe(false);
  });

  it('rejects a product slug that is not a plain slug', () => {
    expect(validateQuoteRequest({ ...BODY, productSlug: '../etc' }).ok).toBe(false);
  });

  it('rejects a body that is not an object', () => {
    expect(validateQuoteRequest(null).ok).toBe(false);
    expect(validateQuoteRequest('quote').ok).toBe(false);
  });
});

describe('isSpam', () => {
  it('flags a filled honeypot and nothing else', () => {
    expect(isSpam({ ...BODY, website: 'http://spam.example' })).toBe(true);
    expect(isSpam(BODY)).toBe(false);
    expect(isSpam(null)).toBe(false);
  });
});

describe('buildQuoteReference', () => {
  it('stamps the date and a four-character suffix', () => {
    expect(buildQuoteReference(new Date('2026-12-24T10:00:00Z'), () => 0.5)).toMatch(/^Q-261224-[0-9A-Z]{4}$/);
  });
});

describe('quote e-mails', () => {
  const result = validateQuoteRequest(BODY);
  if (!result.ok) throw new Error('fixture must be valid');
  const request = result.value;

  it('sends the full request to the office, replying to the visitor', () => {
    const mail = buildQuoteMail(request, CONFIG, 'Q-261224-AB12', new Date('2026-12-24T10:00:00Z'));
    expect(mail).toMatchObject({ from: 'website@example.com', to: 'sales@example.com', replyTo: 'priya@example.com' });
    expect(mail.subject).toBe('Quote request — 2 × SPÜLBOY NU® PORTABLE — Priya Rao, Bengaluru (Q-261224-AB12)');
    for (const part of ['Quantity: 2', 'City: Bengaluru', 'Phone: +91 9876543210', 'Hoppy Taproom', 'Two for the new taproom']) {
      expect(mail.text).toContain(part);
    }
  });

  it('thanks the visitor, replying to the office', () => {
    const mail = buildQuoteThankYouMail(request, CONFIG, 'Q-261224-AB12');
    expect(mail).toMatchObject({ to: 'priya@example.com', replyTo: 'sales@example.com' });
    expect(mail.subject).toContain('Q-261224-AB12');
    expect(mail.text).toContain('Dear Priya Rao,');
    expect(mail.text).toContain('SPÜLBOY NU® PORTABLE');
  });

  it('escapes what the visitor typed in the HTML of both mails', () => {
    const hostile = { ...request, company: '<script>alert(1)</script>' };
    for (const mail of [buildQuoteMail(hostile, CONFIG, 'Q'), buildQuoteThankYouMail(hostile, CONFIG, 'Q')]) {
      expect(mail.html).not.toContain('<script>');
      expect(mail.html).toContain('&lt;script&gt;');
    }
  });
});
