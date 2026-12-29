/**
 * What a quote request must look like — shared by the quote form in the
 * browser and `POST /api/quote` on the server, so both accept exactly the
 * same values. Nothing here touches Angular or Node.
 */
import { EMAIL_PATTERN, NAME_PATTERN, PHONE_PATTERN } from './contact-rules';

export { EMAIL_PATTERN, NAME_PATTERN, PHONE_PATTERN };

/** Letters from any script, spaces, hyphens, dots and apostrophes — "Navi Mumbai", "Thiruvananthapuram". */
export const CITY_PATTERN = /^\p{L}[\p{L}\p{M}' .-]*$/u;

export const QUOTE_LIMITS = {
  product: 120,
  productSlug: 80,
  quantityMin: 1,
  quantityMax: 9999,
  name: 80,
  company: 120,
  city: 80,
  email: 120,
  phone: 10,
  message: 2000,
} as const;

/**
 * The name of the hidden field bots fill in and people never see. A request
 * that carries a value in it is accepted silently and dropped.
 */
export const HONEYPOT_FIELD = 'website';

export interface QuoteRequestFields {
  /** Product name as the visitor saw it, e.g. `SPÜLBOY NU® PORTABLE`. */
  product: string;
  /** Catalogue slug, e.g. `nu-portable`; empty when chosen from the list. */
  productSlug: string;
  quantity: number;
  name: string;
  company: string;
  city: string;
  email: string;
  phone: string;
  message: string;
}

export type QuoteValidation = { ok: true; value: QuoteRequestFields } | { ok: false; errors: string[] };

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function asQuantity(value: unknown): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) return Number(value.trim());
  return Number.NaN;
}

/** True when the honeypot holds anything: the request came from a bot. */
export function isSpam(body: unknown): boolean {
  if (typeof body !== 'object' || body === null) return false;
  return asText((body as Record<string, unknown>)[HONEYPOT_FIELD]).length > 0;
}

/**
 * Checks an untrusted request body and returns the trimmed fields. The server
 * never takes the browser's word for it: anything can post to the endpoint.
 */
export function validateQuoteRequest(body: unknown): QuoteValidation {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, errors: ['The request body must be an object.'] };
  }

  const raw = body as Record<string, unknown>;
  const errors: string[] = [];

  const product = asText(raw['product']);
  const productSlug = asText(raw['productSlug']);
  const quantity = asQuantity(raw['quantity']);
  const name = asText(raw['name']);
  const company = asText(raw['company']);
  const city = asText(raw['city']);
  const email = asText(raw['email']);
  const phone = asText(raw['phone']);
  const message = asText(raw['message']);
  const consent = raw['consent'] === true;

  if (!product) errors.push('A product is required.');
  else if (product.length > QUOTE_LIMITS.product) errors.push('Product is too long.');
  if (productSlug.length > QUOTE_LIMITS.productSlug || (productSlug && !/^[a-z0-9-]+$/.test(productSlug))) {
    errors.push('Product reference is not valid.');
  }

  if (!Number.isInteger(quantity) || quantity < QUOTE_LIMITS.quantityMin || quantity > QUOTE_LIMITS.quantityMax) {
    errors.push(`Quantity must be a whole number from ${QUOTE_LIMITS.quantityMin} to ${QUOTE_LIMITS.quantityMax}.`);
  }

  if (!name) errors.push('Name is required.');
  else if (name.length < 2 || name.length > QUOTE_LIMITS.name) errors.push('Name must be 2 to 80 characters.');
  else if (!NAME_PATTERN.test(name)) errors.push('Name may only hold letters, spaces, hyphens and apostrophes.');

  if (company.length > QUOTE_LIMITS.company) errors.push('Company is too long.');

  if (!city) errors.push('City is required.');
  else if (city.length < 2 || city.length > QUOTE_LIMITS.city || !CITY_PATTERN.test(city)) {
    errors.push('City must be 2 to 80 letters.');
  }

  if (!email) errors.push('E-mail is required.');
  else if (email.length > QUOTE_LIMITS.email || !EMAIL_PATTERN.test(email)) errors.push('E-mail is not a valid address.');

  if (!phone) errors.push('Phone is required.');
  else if (!PHONE_PATTERN.test(phone)) errors.push('Phone must be a 10-digit Indian mobile number.');

  if (message.length > QUOTE_LIMITS.message) errors.push('Message must be at most 2000 characters.');

  if (!consent) errors.push('Privacy consent is required.');

  if (errors.length) return { ok: false, errors };

  return { ok: true, value: { product, productSlug, quantity, name, company, city, email, phone, message } };
}

/** The reference printed on a quote request, e.g. `Q-261224-4F2A`. */
export function buildQuoteReference(now = new Date(), random = Math.random): string {
  const stamp = now.toISOString().slice(2, 10).replace(/-/g, '');
  const suffix = random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  return `Q-${stamp}-${suffix}`;
}
