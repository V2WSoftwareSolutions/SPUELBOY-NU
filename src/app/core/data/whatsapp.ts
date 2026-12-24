/**
 * The dedicated WhatsApp number for enquiries, and the messages the site
 * prefills for it.
 *
 * Every WhatsApp button links to `https://wa.me/<number>?text=<message>`: one
 * tap opens WhatsApp (app on phones, WhatsApp Web on computers) in a chat with
 * this number, the query already typed — the visitor only presses Send.
 *
 * To use a different number, change `WHATSAPP` below: digits only, with the
 * country code and no `+` or leading zero (e.g. 919966879792).
 */
export const WHATSAPP = {
  number: '919966879792',
  display: '+91 99668 79792',
};

/** Public address of the site, so a message can point at the page it came from. */
export const SITE_URL = 'https://www.spulboy.in';

const GREETING = 'Hello SPÜLBOY® India,';

/** A wa.me link that opens a chat with the dedicated number and `message` typed in. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
}

/** The general enquiry: footer, contact page, closing bands. */
export function generalEnquiry(): string {
  return `${GREETING}\nI'd like to know more about SPÜLBOY® glass washers for my venue. Please contact me.`;
}

/** Asking about one product, from its page or card. */
export function productEnquiry(productName: string, path?: string): string {
  const lines = [GREETING, `I'm interested in the ${productName}. Please send me a price and details.`];
  if (path) lines.push('', `${SITE_URL}${path}`);
  return lines.join('\n');
}

export interface WhatsappQuote {
  product: string;
  quantity: number;
  name: string;
  company: string;
  city: string;
  phone: string;
  email: string;
  message: string;
}

/** The whole quote request, laid out so the office can read it at a glance. */
export function quoteEnquiry(quote: WhatsappQuote): string {
  const lines = [
    GREETING,
    'I would like a quote for:',
    '',
    `*Product:* ${quote.product}`,
    `*Quantity:* ${quote.quantity}`,
    `*Name:* ${quote.name}`,
  ];
  if (quote.company) lines.push(`*Company:* ${quote.company}`);
  lines.push(`*City:* ${quote.city}`, `*Phone:* +91 ${quote.phone}`, `*E-mail:* ${quote.email}`);
  if (quote.message) lines.push('', quote.message);
  return lines.join('\n');
}
