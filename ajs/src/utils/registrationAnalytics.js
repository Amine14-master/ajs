const EVENT_NAMES = new Set([
  'homepage_view',
  'registration_popup_view',
  'registration_popup_close',
  'registration_cta_click',
  'visitor_registration_page_view',
  'visitor_form_start',
  'visitor_form_field_completed',
  'visitor_form_validation_error',
  'visitor_form_step_completed',
  'visitor_form_submit',
  'visitor_registration_success',
  'visitor_registration_failure',
  'visitor_badge_generated',
  'visitor_badge_email_sent',
  'visitor_badge_email_failed'
]);

import { db } from '../firebase';
import { push, ref } from 'firebase/database';

const SESSION_KEY = 'ajs_analytics_session_id';

function getSessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = `ajs_${crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}_${Math.random().toString(36).slice(2)}`}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return `ajs_ephemeral_${Date.now()}`;
  }
}

function getDeviceType() {
  const width = window.innerWidth;
  return width < 768 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
}

function getTrafficSource() {
  const params = new URLSearchParams(window.location.search);
  const source = params.get('utm_source') || params.get('source');
  if (source) return source.toLowerCase();
  const referrer = document.referrer;
  if (!referrer) return 'direct';
  try {
    const host = new URL(referrer).hostname.toLowerCase();
    if (host.includes('google')) return 'google';
    if (host.includes('instagram')) return 'instagram';
    if (host.includes('youtube')) return 'youtube';
    if (host.includes('facebook')) return 'facebook';
    return 'referral';
  } catch {
    return 'other';
  }
}

const sentOnce = new Set();

export function trackRegistrationEvent(eventName, details = {}, options = {}) {
  if (typeof window === 'undefined' || !EVENT_NAMES.has(eventName)) return;
  const dedupeKey = options.dedupeKey || (options.once ? `${eventName}:${window.location.pathname}` : null);
  if (dedupeKey && sentOnce.has(dedupeKey)) return;
  if (dedupeKey) sentOnce.add(dedupeKey);

  const params = new URLSearchParams(window.location.search);
  const payload = {
    eventName,
    sessionId: getSessionId(),
    pageUrl: `${window.location.origin}${window.location.pathname}`,
    deviceType: getDeviceType(),
    browser: navigator.userAgent.includes('Edg/') ? 'edge' : navigator.userAgent.includes('Chrome') ? 'chrome' : navigator.userAgent.includes('Firefox') ? 'firefox' : navigator.userAgent.includes('Safari') ? 'safari' : 'other',
    trafficSource: getTrafficSource(),
    utmSource: params.get('utm_source') || null,
    utmMedium: params.get('utm_medium') || null,
    utmCampaign: params.get('utm_campaign') || null,
    registrationStage: details.registrationStage || null,
    eventStatus: details.eventStatus || 'completed',
    registrationId: details.registrationId || null,
    metadata: details.metadata || null
  };

  const event = { ...payload, createdAt: Date.now() };
  // Firebase Hosting is static, so write directly to the existing RTDB node.
  // The API remains a fallback for deployments that provide serverless routes.
  push(ref(db, 'analytics_events'), event).catch(() => {
    fetch('/api/track-event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  });
}

export { getSessionId };
