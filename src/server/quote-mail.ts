import type { QuoteRequestFields } from '../shared/quote-rules';
import { escapeHtml, type ContactMail, type SmtpConfig } from './contact-mail';

/**
 * The two e-mails a quote request produces:
 *
 * - the full request to the India office mailbox, with Reply-To set to the
 *   visitor so answering it in the mail client answers the customer;
 * - a short thank-you to the visitor, with Reply-To set to the office.
 *
 * Composing is kept apart from sending, so both can be tested without a
 * mail server. `sendContactMail` in `contact-mail.ts` sends either.
 */

const OFFICE = {
  name: 'SPÜLBOY® India · Chef Tree Enterprises P. Ltd',
  phone: '+91 99668 79792',
  whatsapp: 'https://wa.me/919966879792',
  website: 'https://www.spulboy.in',
};

function shell(title: string, eyebrow: string, body: string): string {
  return `<!doctype html>
<html><body style="margin:0;background:#f6f8f9;padding:24px;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#333c43">
  <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #dde4e9;border-radius:16px;overflow:hidden">
    <div style="background:#e96b12;padding:16px 24px">
      <p style="margin:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#fff">${escapeHtml(eyebrow)}</p>
      <p style="margin:4px 0 0;font-size:20px;font-weight:700;color:#fff">${escapeHtml(title)}</p>
    </div>
    ${body}
  </div>
</body></html>`;
}

function table(rows: [string, string][]): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) => `<tr>
        <td style="padding:10px 24px;border-bottom:1px solid #eef1f4;font-size:13px;color:#6c767f;width:150px">${escapeHtml(label)}</td>
        <td style="padding:10px 24px;border-bottom:1px solid #eef1f4;font-size:14px;color:#14181c">${escapeHtml(value)}</td>
      </tr>`,
        )
        .join('\n      ')}
    </table>`;
}

function requestRows(request: QuoteRequestFields): [string, string][] {
  return [
    ['Product', request.product],
    ['Quantity', String(request.quantity)],
    ['Name', request.name],
    ['Company', request.company || '—'],
    ['City', request.city],
    ['Phone', `+91 ${request.phone}`],
    ['E-mail', request.email],
  ];
}

/** The full request, to the India office. */
export function buildQuoteMail(
  request: QuoteRequestFields,
  config: SmtpConfig,
  reference: string,
  now = new Date(),
): ContactMail {
  const rows: [string, string][] = [...requestRows(request), ['Reference', reference], ['Received', now.toISOString()]];

  const text = [
    'New quote request from spulboy.in',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    request.message || '—',
  ].join('\n');

  const html = shell(
    'New quote request',
    'spulboy.in · Request a quote',
    `${table(rows)}
    <div style="padding:20px 24px">
      <p style="margin:0 0 8px;font-size:13px;color:#6c767f">Message</p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#14181c;white-space:pre-wrap">${escapeHtml(request.message || '—')}</p>
    </div>`,
  );

  return {
    from: config.from,
    to: config.to,
    replyTo: request.email,
    subject: `Quote request — ${request.quantity} × ${request.product} — ${request.name}, ${request.city} (${reference})`,
    text,
    html,
  };
}

/** The thank-you to the visitor, confirming what they asked for. */
export function buildQuoteThankYouMail(
  request: QuoteRequestFields,
  config: SmtpConfig,
  reference: string,
): ContactMail {
  const greeting = `Dear ${request.name},`;
  const intro =
    'thank you for your interest in SPÜLBOY®. We have received your quote request and will send you a quote within one working day.';

  const text = [
    greeting,
    '',
    intro,
    '',
    `Your reference: ${reference}`,
    '',
    ...requestRows(request).map(([label, value]) => `${label}: ${value}`),
    '',
    `Questions in the meantime? Call or WhatsApp us on ${OFFICE.phone}.`,
    '',
    'Best regards,',
    OFFICE.name,
    OFFICE.website,
  ].join('\n');

  const html = shell(
    'Thank you for your request',
    'SPÜLBOY® India',
    `<div style="padding:20px 24px 4px">
      <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#14181c">${escapeHtml(greeting)}</p>
      <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:#333c43">${escapeHtml(intro)}</p>
      <p style="margin:0 0 16px;font-size:13px;color:#6c767f">Your reference: <strong style="color:#14181c">${escapeHtml(reference)}</strong></p>
    </div>
    ${table(requestRows(request))}
    <div style="padding:20px 24px">
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6">Questions in the meantime? Call or WhatsApp us on
        <a href="tel:+919966879792" style="color:#c4530a">${escapeHtml(OFFICE.phone)}</a>.</p>
      <a href="${OFFICE.whatsapp}" style="display:inline-block;background:#e96b12;color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:10px 20px;border-radius:999px">Chat on WhatsApp</a>
      <p style="margin:20px 0 0;font-size:13px;line-height:1.6;color:#6c767f">Best regards,<br>${escapeHtml(OFFICE.name)}<br>
        <a href="${OFFICE.website}" style="color:#6c767f">www.spulboy.in</a></p>
    </div>`,
  );

  return {
    from: config.from,
    to: request.email,
    replyTo: config.to,
    subject: `Your SPÜLBOY® quote request (${reference})`,
    text,
    html,
  };
}
