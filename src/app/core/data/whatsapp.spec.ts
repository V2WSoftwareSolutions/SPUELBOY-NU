import { describe, expect, it } from 'vitest';

import { NU_OFFICES } from './nu-products.data';
import { WHATSAPP, generalEnquiry, productEnquiry, quoteEnquiry, whatsappLink } from './whatsapp';

/** What the message in a wa.me link reads as, once WhatsApp decodes it. */
function decoded(link: string): string {
  return decodeURIComponent(new URL(link).searchParams.get('text') ?? '');
}

describe('whatsappLink', () => {
  it('opens a chat with the dedicated number', () => {
    const url = new URL(whatsappLink('Hi'));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP.number}`);
  });

  it('keeps the number to digits only, as wa.me requires', () => {
    expect(WHATSAPP.number).toMatch(/^[1-9]\d{9,14}$/);
  });

  it('encodes line breaks, ® and & so the message arrives intact', () => {
    const message = 'Hello SPÜLBOY® India,\nTabs & spares please';
    const link = whatsappLink(message);
    expect(link).not.toContain('\n');
    expect(link).not.toContain(' ');
    expect(decoded(link)).toBe(message);
  });
});

describe('messages', () => {
  it('names the product and links to its page', () => {
    const text = productEnquiry('SPÜLBOY NU® PORTABLE', '/shop/nu-line/nu-portable');
    expect(text).toContain("I'm interested in the SPÜLBOY NU® PORTABLE");
    expect(text).toContain('https://www.spulboy.in/shop/nu-line/nu-portable');
  });

  it('lays out a quote with every field, leaving out empty optional ones', () => {
    const text = quoteEnquiry({
      product: 'Neptun T2000',
      quantity: 3,
      name: 'Priya Rao',
      company: '',
      city: 'Bengaluru',
      phone: '9876543210',
      email: 'priya@example.com',
      message: '',
    });
    for (const part of ['*Product:* Neptun T2000', '*Quantity:* 3', '*Name:* Priya Rao', '*City:* Bengaluru', '*Phone:* +91 9876543210', '*E-mail:* priya@example.com']) {
      expect(text).toContain(part);
    }
    expect(text).not.toContain('Company');
  });

  it('gives the office WhatsApp link a general enquiry', () => {
    const india = NU_OFFICES.find((office) => office.id === 'india');
    const link = india?.links?.find((entry) => entry.kind === 'whatsapp')?.href ?? '';
    expect(decoded(link)).toBe(generalEnquiry());
  });
});
