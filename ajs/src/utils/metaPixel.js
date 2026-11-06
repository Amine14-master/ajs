/**
 * Official Meta Pixel + Conversions API (CAPI) Integration
 * Pixel ID: 2218440338719998
 * 
 * Features:
 * - Single initialization guarantee
 * - React Router PageView tracking
 * - Standard conversion events: ViewContent, Lead, CompleteRegistration, Contact
 * - Event deduplication between Browser Pixel and Vercel CAPI using unique eventID
 * - Cookie helpers for _fbp and _fbc
 * - Test event code forwarding for Meta Events Manager testing
 */

export const META_PIXEL_ID = 
  import.meta.env.VITE_META_PIXEL_ID || 
  (typeof process !== 'undefined' && process.env?.META_PIXEL_ID) || 
  '2218440338719998';

// Cookie helper
export function getCookie(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'));
  return match ? decodeURIComponent(match[3]) : '';
}

// Generate or retrieve Meta Click ID (fbc)
export function getOrCreateFbc() {
  const existingCookie = getCookie('_fbc');
  if (existingCookie) return existingCookie;

  if (typeof window !== 'undefined' && window.location) {
    const params = new URLSearchParams(window.location.search);
    const fbclid = params.get('fbclid');
    if (fbclid) {
      const creationTime = Date.now();
      const fbcVal = `fb.1.${creationTime}.${fbclid}`;
      try {
        // Set cookie for 90 days
        const expires = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toUTCString();
        document.cookie = `_fbc=${encodeURIComponent(fbcVal)};path=/;expires=${expires};SameSite=Lax`;
      } catch (err) {
        // ignore storage errors
      }
      return fbcVal;
    }
  }
  return '';
}

// Helper to check for test_event_code from URL or sessionStorage
export function getTestEventCode() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const urlTestCode = params.get('test_event_code');
    if (urlTestCode) {
      sessionStorage.setItem('meta_test_event_code', urlTestCode.trim());
      return urlTestCode.trim();
    }
    return sessionStorage.getItem('meta_test_event_code') || '';
  } catch (err) {
    return '';
  }
}

/**
 * Initialize Meta Pixel in the browser.
 * Guaranteed to initialize only once.
 */
export function initMetaPixel() {
  if (typeof window === 'undefined') return;

  if (window._metaPixelInitialized) {
    return;
  }

  // Standard official Meta Pixel snippet
  /* eslint-disable */
  (function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  try {
    window.fbq('init', META_PIXEL_ID);
    window._metaPixelInitialized = true;
    console.log(`[Meta Pixel] Initialized successfully with ID: ${META_PIXEL_ID}`);
  } catch (err) {
    console.warn('[Meta Pixel] Initialization warning:', err);
  }
}

/**
 * Dispatch server-side event to Vercel CAPI endpoint (/api/meta-capi)
 */
async function sendToCapi(payload) {
  try {
    const response = await fetch('/api/meta-capi', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    return result;
  } catch (err) {
    console.warn('[Meta CAPI] Dispatch warning:', err.message);
    return null;
  }
}

/**
 * Generate a unique deduplication Event ID
 */
export function generateEventId(eventName) {
  const prefix = (eventName || 'evt').toLowerCase().replace(/[^a-z0-9]/g, '');
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9);
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Track an event with dual Pixel + CAPI deduplication
 * @param {string} eventName - Standard Meta event name ('PageView', 'ViewContent', 'Lead', 'CompleteRegistration', 'Contact')
 * @param {object} customData - Event properties (content_name, value, currency, status, etc.)
 * @param {object} userData - Customer data (email, phone, firstName, lastName, city, country)
 * @param {object} options - Optional config { eventId, testEventCode }
 */
export async function trackMetaEvent(eventName, customData = {}, userData = {}, options = {}) {
  const eventId = options.eventId || generateEventId(eventName);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://algeriajobsummit.com/';

  // 1. Browser Pixel tracking
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    try {
      window.fbq('track', eventName, customData, { eventID: eventId });
    } catch (pixelErr) {
      console.warn(`[Meta Pixel] track error for ${eventName}:`, pixelErr);
    }
  }

  // 2. Extract cookie identifiers
  const fbp = getCookie('_fbp');
  const fbc = getOrCreateFbc();
  const testEventCode = options.testEventCode || getTestEventCode();

  // 3. Serverless CAPI dispatch (non-blocking)
  sendToCapi({
    eventName,
    eventId,
    eventSourceUrl: currentUrl,
    customData,
    userData: {
      ...userData,
      fbp,
      fbc,
      clientUserAgent: typeof navigator !== 'undefined' ? navigator.userAgent : ''
    },
    testEventCode
  });

  return eventId;
}

/**
 * Dedicated PageView tracker for React Router navigation
 */
export function trackPageView(url) {
  const eventId = generateEventId('PageView');
  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : 'https://algeriajobsummit.com/');

  // 1. Browser Pixel
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    try {
      window.fbq('track', 'PageView', {}, { eventID: eventId });
    } catch (pixelErr) {
      console.warn('[Meta Pixel] PageView tracking warning:', pixelErr);
    }
  }

  // 2. Server CAPI (deduplicated)
  const fbp = getCookie('_fbp');
  const fbc = getOrCreateFbc();
  const testEventCode = getTestEventCode();

  sendToCapi({
    eventName: 'PageView',
    eventId,
    eventSourceUrl: targetUrl,
    customData: {},
    userData: {
      fbp,
      fbc,
      clientUserAgent: typeof navigator !== 'undefined' ? navigator.userAgent : ''
    },
    testEventCode
  });

  return eventId;
}

