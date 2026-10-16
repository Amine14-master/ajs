/**
 * Safe URL Sanitizer for Links
 * Prevents XSS via javascript:, data:, vbscript: or other malicious pseudo-protocols.
 */
export function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') {
    return '#';
  }

  const trimmed = url.trim();

  // Block dangerous schemes
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:')
  ) {
    return '#';
  }

  // Allow standard safe protocols
  if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) {
    return trimmed;
  }

  // If looks like an external domain (e.g. www.example.com or example.dz), prepend https://
  if (/^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  // Allow safe relative anchor or path
  if (trimmed.startsWith('/') || trimmed.startsWith('#')) {
    return trimmed;
  }

  return '#';
}

export default sanitizeUrl;
