/**
 * Lightweight client-side input sanitization & validation helpers.
 * Note: Always re-validate and sanitize on the server/API once connected.
 */

export function sanitizeText(value = '', maxLength = 200) {
  return String(value)
    .replace(/[\u0000-\u001F\u007F]/g, '') // strip ASCII control chars
    .replace(/[<>]/g, '') // strip HTML angle brackets
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value = '', maxLength = 1000) {
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function sanitizePhone(value = '') {
  return String(value).replace(/[^\d+\-\s()]/g, '').trim().slice(0, 20);
}

export function isValidEmail(value = '') {
  const email = String(value).trim();
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidPhone(value = '') {
  const digits = String(value).replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}
