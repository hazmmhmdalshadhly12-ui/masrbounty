/**
 * config/founder.ts — getFounderContact() security contract:
 * without a valid FOUNDER_CONTACT_PHONE the phone/WhatsApp channels must
 * never be produced (the /about page hides them entirely).
 */
import { getFounderContact } from '@/config/founder';

describe('config/founder — getFounderContact()', () => {
  const KEY = 'FOUNDER_CONTACT_PHONE';

  afterEach(() => {
    delete process.env[KEY];
  });

  test('returns null while the phone is not configured (default)', () => {
    delete process.env[KEY];
    expect(getFounderContact()).toBeNull();
  });

  test('normalizes a configured international number into all three channels', () => {
    process.env[KEY] = '+20 100 123 4567';
    const c = getFounderContact();
    if (!c) throw new Error('expected a contact for a valid international number');
    expect(c.display).toBe('+201001234567');
    expect(c.telHref).toBe('tel:+201001234567');
    expect(c.whatsappHref).toBe('https://wa.me/201001234567');
  });

  test('accepts a number provided without the leading + and normalizes it', () => {
    process.env[KEY] = '201001234567';
    const c = getFounderContact();
    if (!c) throw new Error('expected a contact');
    expect(c.display).toBe('+201001234567');
  });

  test('rejects malformed numbers: too short, too long, or local leading-zero format', () => {
    process.env[KEY] = '1234567'; // fewer than 8 digits
    expect(getFounderContact()).toBeNull();
    process.env[KEY] = '12345678901234567890'; // more than 15 digits
    expect(getFounderContact()).toBeNull();
    process.env[KEY] = '01001234567'; // local format — must be international
    expect(getFounderContact()).toBeNull();
  });

  test('rejects blank or whitespace-only values', () => {
    process.env[KEY] = '   ';
    expect(getFounderContact()).toBeNull();
  });
});
