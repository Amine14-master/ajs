const RTDB_BASE_URL = 'https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app';
const ALLOWED_EVENTS = new Set([
  'homepage_view', 'registration_popup_view', 'registration_popup_close', 'registration_cta_click',
  'visitor_registration_page_view', 'visitor_form_start', 'visitor_form_field_completed',
  'visitor_form_validation_error', 'visitor_form_step_completed', 'visitor_form_submit',
  'visitor_registration_success', 'visitor_registration_failure', 'visitor_badge_generated',
  'visitor_badge_email_sent', 'visitor_badge_email_failed'
]);
const ALLOWED_DEVICES = new Set(['mobile', 'tablet', 'desktop']);

const clean = (value, max = 160) => typeof value === 'string' ? value.slice(0, max) : null;
const normalizeTrafficSource = (value) => {
  const normalized = String(value || '').trim().toLowerCase();
  if (!normalized || ['direct', 'none', '(none)', 'null', 'undefined'].includes(normalized)) return 'direct';
  if (normalized === 'ig' || normalized.includes('instagram')) return 'instagram';
  if (normalized === 'fb' || normalized.includes('facebook')) return 'facebook';
  if (normalized === 'yt' || normalized.includes('youtube')) return 'youtube';
  if (normalized.includes('google') || normalized === 'g') return 'google';
  if (['referral', 'referrer'].includes(normalized)) return 'referral';
  return normalized.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0] || 'other';
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  try {
    const body = req.body || {};
    if (!ALLOWED_EVENTS.has(body.eventName) || !body.sessionId || !ALLOWED_DEVICES.has(body.deviceType)) {
      return res.status(400).json({ success: false, message: 'Invalid analytics event' });
    }
    const event = {
      eventName: body.eventName,
      sessionId: clean(body.sessionId, 100),
      registrationId: clean(body.registrationId, 100),
      attemptId: clean(body.attemptId, 100),
      pageUrl: clean(body.pageUrl, 500),
      deviceType: body.deviceType,
      browser: clean(body.browser, 40),
      trafficSource: normalizeTrafficSource(body.trafficSource),
      utmSource: clean(body.utmSource, 120),
      utmMedium: clean(body.utmMedium, 120),
      utmCampaign: clean(body.utmCampaign, 160),
      registrationStage: clean(body.registrationStage, 80),
      eventStatus: clean(body.eventStatus || 'completed', 40),
      metadata: body.metadata && typeof body.metadata === 'object' ? { ...body.metadata } : null,
      createdAt: Date.now()
    };
    const response = await fetch(`${RTDB_BASE_URL}/analytics_events.json`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event)
    });
    if (!response.ok) return res.status(502).json({ success: false, message: 'Analytics storage unavailable' });
    const result = await response.json();
    return res.status(202).json({ success: true, key: result?.name || null });
  } catch (error) {
    console.error('[AJS analytics]', error);
    return res.status(500).json({ success: false, message: 'Analytics error' });
  }
}
