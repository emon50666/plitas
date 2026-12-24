const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Strips angle brackets, control characters, and collapses excess whitespace
 * to prevent markup injection and keep form inputs clean.
 */
export function sanitizeText(value: string, maxLength = 120): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Allows live typing while blocking control characters and angle brackets.
 */
export function sanitizeLiveInput(value: string, maxLength = 120): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .slice(0, maxLength);
}

/**
 * Strictly validates URLs configurable through the site editor.
 * Allows only https://, http://, or relative hash/path references.
 */
export function sanitizeSafeUrl(raw: string, fallback = '#pricing'): string {
  const value = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!value) return fallback;
  if (value.startsWith('#') || value.startsWith('/')) {
    return value.replace(/[<>"'`]/g, '');
  }
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

export function isValidEmail(email: string): boolean {
  const trimmed = sanitizeText(email, 254);
  return trimmed.length <= 254 && EMAIL_PATTERN.test(trimmed);
}

/**
 * Lightweight client-side spam guard for public marketing forms.
 */
export function isLikelyHumanSubmission(
  honeypotValue: string,
  formOpenedAtMs: number,
  minElapsedMs = 1200,
): boolean {
  if (honeypotValue.trim().length > 0) return false;
  if (Date.now() - formOpenedAtMs < minElapsedMs) return false;
  return true;
}
