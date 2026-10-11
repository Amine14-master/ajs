/**
 * Input validation utilities for AJS forms.
 * All validation happens client-side AND data should be validated
 * via Firebase Security Rules server-side.
 */

// Phone: Algerian format (+213 or 0 followed by 5/6/7 + 8 digits)
const PHONE_REGEX = /^(\+213|0)(5|6|7)\d{8}$/;

// Email: standard email regex
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

// Name: 2-80 chars, letters, spaces, hyphens, apostrophes
const NAME_REGEX = /^[\p{L}\s'\-]{2,80}$/u;

// Max field lengths
const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 254;
const MAX_PHONE_LENGTH = 20;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_COMPANY_LENGTH = 200;

/**
 * Sanitize a string: trim whitespace and remove control characters
 */
export function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  // Remove control chars except newlines/tabs, then trim
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

/**
 * Validate a phone number (Algerian format)
 */
export function validatePhone(phone) {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  if (!PHONE_REGEX.test(cleaned)) {
    return { valid: false, error: 'Numéro de téléphone invalide. Format: 05/06/07 XX XX XX XX' };
  }
  return { valid: true, cleaned };
}

/**
 * Validate an email address
 */
export function validateEmail(email) {
  const trimmed = email.trim().toLowerCase();
  if (trimmed.length > MAX_EMAIL_LENGTH) {
    return { valid: false, error: 'Adresse email trop longue.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Adresse email invalide.' };
  }
  return { valid: true, cleaned: trimmed };
}

/**
 * Validate a name field (nom / prenom)
 */
export function validateName(name) {
  const trimmed = sanitizeString(name);
  if (trimmed.length < 2) {
    return { valid: false, error: 'Doit contenir au moins 2 caractères.' };
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return { valid: false, error: `Maximum ${MAX_NAME_LENGTH} caractères.` };
  }
  if (!NAME_REGEX.test(trimmed)) {
    return { valid: false, error: 'Caractères non valides détectés.' };
  }
  return { valid: true, cleaned: trimmed };
}

/**
 * Validate a message field
 */
export function validateMessage(message) {
  const trimmed = sanitizeString(message);
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `Maximum ${MAX_MESSAGE_LENGTH} caractères.` };
  }
  return { valid: true, cleaned: trimmed };
}

/**
 * Validate company name
 */
export function validateCompanyName(name) {
  const trimmed = sanitizeString(name);
  if (trimmed.length < 2) {
    return { valid: false, error: 'Doit contenir au moins 2 caractères.' };
  }
  if (trimmed.length > MAX_COMPANY_LENGTH) {
    return { valid: false, error: `Maximum ${MAX_COMPANY_LENGTH} caractères.` };
  }
  return { valid: true, cleaned: trimmed };
}

/**
 * Validate visitor registration form data
 */
export function validateVisitorForm(data) {
  const errors = {};
  
  const nomResult = validateName(data.nom);
  if (!nomResult.valid) errors.nom = nomResult.error;
  
  const prenomResult = validateName(data.prenom);
  if (!prenomResult.valid) errors.prenom = prenomResult.error;
  
  const emailResult = validateEmail(data.email);
  if (!emailResult.valid) errors.email = emailResult.error;
  
  const phoneResult = validatePhone(data.phone);
  if (!phoneResult.valid) errors.phone = phoneResult.error;
  
  if (!data.wilaya || data.wilaya.trim() === '') {
    errors.wilaya = 'Veuillez sélectionner une wilaya.';
  }
  
  const fonctionResult = validateName(data.fonction);
  if (!fonctionResult.valid) errors.fonction = fonctionResult.error;
  
  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      nom: nomResult.valid ? nomResult.cleaned : data.nom,
      prenom: prenomResult.valid ? prenomResult.cleaned : data.prenom,
      email: emailResult.valid ? emailResult.cleaned : data.email,
      phone: phoneResult.valid ? phoneResult.cleaned : data.phone,
      wilaya: sanitizeString(data.wilaya),
      fonction: fonctionResult.valid ? fonctionResult.cleaned : data.fonction
    }
  };
}

/**
 * Simple rate limiter for form submissions (client-side)
 * Prevents rapid-fire submissions from the same browser session
 */
export function createRateLimiter(windowMs = 60000, maxAttempts = 3) {
  const attempts = [];
  
  return {
    canAttempt() {
      const now = Date.now();
      // Remove expired attempts
      while (attempts.length > 0 && attempts[0] < now - windowMs) {
        attempts.shift();
      }
      return attempts.length < maxAttempts;
    },
    recordAttempt() {
      attempts.push(Date.now());
    },
    getTimeUntilReset() {
      if (attempts.length === 0) return 0;
      const oldestRelevant = attempts[0];
      return Math.max(0, oldestRelevant + windowMs - Date.now());
    }
  };
}
