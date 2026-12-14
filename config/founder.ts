/**
 * Founder contact configuration — the single central place for the phone
 * channel shown on the About page (/about#contact).
 *
 * The phone number is NEVER stored in this repository. It is injected at
 * deploy time through the FOUNDER_CONTACT_PHONE environment variable
 * (Cloudflare Pages → Settings → Environment variables → Production).
 *
 * While the variable is unset (the default) — or set to an invalid value —
 * no phone number and no WhatsApp link are rendered anywhere: the contact
 * section simply shows the existing direct-contact channel (/contact).
 *
 * Accepted format: international number, e.g. "+2010XXXXXXXX" or "2010XXXXXXXX".
 */
export interface FounderContact {
  /** Display form, e.g. "+2010XXXXXXXX" — always rendered LTR. */
  display: string;
  /** href for direct-call links, e.g. "tel:+2010XXXXXXXX". */
  telHref: string;
  /** href for WhatsApp deep link, e.g. "https://wa.me/2010XXXXXXXX". */
  whatsappHref: string;
}

/** Digits-only length check (international numbers, without the "+"). */
const MIN_DIGITS = 8;
const MAX_DIGITS = 15;

/**
 * Reads FOUNDER_CONTACT_PHONE from the server environment and normalizes it.
 * Returns null when the number is not configured (default) or malformed —
 * callers must treat null as "channel not published yet" and hide it.
 */
export function getFounderContact(): FounderContact | null {
  const raw = (process.env.FOUNDER_CONTACT_PHONE ?? '').trim();
  if (!raw) return null;

  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length < MIN_DIGITS || digits.length > MAX_DIGITS) return null;
  if (digits.startsWith('0')) return null; // must be international, no leading zero

  const e164 = `+${digits}`;
  return {
    display: e164,
    telHref: `tel:${e164}`,
    whatsappHref: `https://wa.me/${digits}`,
  };
}
