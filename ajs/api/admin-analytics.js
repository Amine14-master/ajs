const RTDB_BASE_URL = 'https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app';

const asTime = (value, fallback) => {
  const parsed = Date.parse(value || '');
  return Number.isFinite(parsed) ? parsed : fallback;
};
const unique = (events, field = 'sessionId') => new Set(events.map((event) => event[field]).filter(Boolean)).size;
const attemptKey = (event) => event.attemptId || event.metadata?.attemptId || event.registrationId || `${event.sessionId || 'unknown'}:${event.eventName}`;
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
const pct = (value, total) => total ? Math.round((value / total) * 1000) / 10 : 0;

function summarize(events, databaseSuccessCount = 0) {
  const distinct = (name) => unique(events.filter((event) => event.eventName === name));
  const successfulEvents = events.filter((event) => event.eventName === 'visitor_registration_success');
  const failedEvents = events.filter((event) => event.eventName === 'visitor_registration_failure' && event.eventStatus === 'failed');
  const eventSuccessful = new Set(successfulEvents.map((event) => event.registrationId || event.attemptId || event.sessionId).filter(Boolean)).size;
  const successful = Math.max(eventSuccessful, databaseSuccessCount);
  const starts = distinct('visitor_form_start');
  const submissions = new Set(events.filter((event) => event.eventName === 'visitor_form_submit').map(attemptKey)).size;
  const popupViews = events.filter((event) => event.eventName === 'registration_popup_view').length;
  const uniquePopupViewers = distinct('registration_popup_view');
  const failed = new Set(failedEvents.map(attemptKey)).size;
  const abandoned = Math.max(0, starts - successful);
  return {
    totalWebsiteVisitors: unique(events),
    totalEvents: events.length,
    registrationPopupViews: popupViews,
    uniquePopupViewers,
    formStarts: starts,
    registrationSubmissions: submissions,
    successfulRegistrations: successful,
    failedRegistrations: failed,
    abandonedForms: abandoned,
    pendingSubmissions: Math.max(0, submissions - successful - failed),
    badgesGenerated: distinct('visitor_badge_generated'),
    registrationConversionRate: pct(successful, unique(events)),
    formAbandonmentRate: pct(abandoned, starts),
    startRate: pct(starts, popupViews),
    formCompletionRate: pct(successful, starts),
    submissionSuccessRate: pct(successful, submissions),
    popupConversionRate: pct(successful, popupViews)
  };
}

function groupPerformance(events, field) {
  const groups = {};
  for (const event of events) {
    const key = field === 'trafficSource' ? normalizeTrafficSource(event.trafficSource) : (event[field] || 'unknown');
    if (!groups[key]) groups[key] = { name: key, visitors: new Set(), registrations: new Set() };
    groups[key].visitors.add(event.sessionId);
    if (event.eventName === 'visitor_registration_success') groups[key].registrations.add(event.registrationId || event.sessionId);
  }
  return Object.values(groups).map((item) => ({ name: item.name, visitors: item.visitors.size, registrations: item.registrations.size, conversionRate: pct(item.registrations.size, item.visitors.size) })).sort((a, b) => b.registrations - a.registrations);
}

function timeline(events, start, end, registrations = []) {
  const days = {};
  const dateFormatter = new Intl.DateTimeFormat('en', { timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit' });
  const formatDate = (date) => { const values = Object.fromEntries(dateFormatter.formatToParts(date).map((part) => [part.type, part.value])); return `${values.year}-${values.month}-${values.day}`; };
  const cursor = new Date(start);
  const last = new Date(end);
  while (cursor <= last) {
    days[formatDate(cursor)] = 0;
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  const registrationDates = registrations.length ? registrations : events.filter((item) => item.eventName === 'visitor_registration_success');
  for (const event of registrationDates) {
    const day = formatDate(new Date(event.createdAt));
    days[day] = (days[day] || 0) + 1;
  }
  return Object.entries(days).sort(([a], [b]) => a.localeCompare(b)).map(([date, registrations]) => ({ date, registrations }));
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ success: false, message: 'Admin authentication required' });
  try {
    const now = Date.now();
    const end = asTime(req.query?.end, now);
    const start = asTime(req.query?.start, end - 30 * 86400000);
    if (start >= end || end - start > 366 * 86400000) return res.status(400).json({ success: false, message: 'Invalid date range' });
    const [response, visitorsResponse] = await Promise.all([
      fetch(`${RTDB_BASE_URL}/analytics_events.json?access_token=${encodeURIComponent(token)}`),
      fetch(`${RTDB_BASE_URL}/visitors.json?access_token=${encodeURIComponent(token)}`)
    ]);
    if (response.status === 401 || response.status === 403) return res.status(401).json({ success: false, message: 'Admin authentication expired' });
    if (!response.ok) return res.status(502).json({ success: false, message: 'Analytics storage unavailable' });
    const raw = await response.json();
    const visitorsRaw = visitorsResponse.ok ? await visitorsResponse.json() : {};
    const databaseRegistrations = Object.values(visitorsRaw || {}).filter((visitor) => visitor.createdAt >= start && visitor.createdAt <= end);
    const allEvents = Object.entries(raw || {}).map(([id, event]) => ({ id, ...event })).filter((event) => event.createdAt >= start && event.createdAt <= end);
    const previousStart = start - (end - start);
    const previousEvents = Object.values(raw || {}).filter((event) => event.createdAt >= previousStart && event.createdAt < start);
    const page = Math.max(1, Number(req.query?.page || 1));
    const pageSize = Math.min(100, Math.max(10, Number(req.query?.pageSize || 25)));
    const filtered = allEvents.filter((event) => (!req.query?.event || event.eventName === req.query.event) && (!req.query?.device || event.deviceType === req.query.device) && (!req.query?.source || event.trafficSource === req.query.source));
    const events = filtered.sort((a, b) => b.createdAt - a.createdAt).slice((page - 1) * pageSize, page * pageSize).map((event) => ({ id: event.id, createdAt: event.createdAt, eventName: event.eventName, sessionId: event.sessionId, deviceType: event.deviceType, trafficSource: normalizeTrafficSource(event.trafficSource), eventStatus: event.eventStatus, errorCategory: event.metadata?.errorCategory || null, registrationId: event.registrationId || null }));
    const stageNames = ['website_visitors', 'registration_popup_view', 'visitor_form_start', 'visitor_form_submit', 'visitor_registration_success', 'visitor_badge_generated'];
    const stageUsers = (eventName) => eventName === 'website_visitors'
      ? unique(allEvents)
      : eventName === 'visitor_form_submit'
      ? new Set(allEvents.filter((event) => event.eventName === eventName).map(attemptKey)).size
      : eventName === 'visitor_registration_success'
        ? Math.max(databaseRegistrations.length, new Set(allEvents.filter((event) => event.eventName === eventName).map((event) => event.registrationId || event.attemptId || event.sessionId)).size)
        : unique(allEvents.filter((event) => event.eventName === eventName));
    const funnel = stageNames.map((eventName, index) => {
      const users = stageUsers(eventName);
      const previous = index ? stageUsers(stageNames[index - 1]) : users;
      return { stage: eventName, users, conversionRate: index ? pct(users, previous) : 100, dropOff: index ? Math.max(0, previous - users) : 0 };
    });
    return res.status(200).json({ success: true, range: { start, end }, overview: summarize(allEvents, databaseRegistrations.length), previousOverview: summarize(previousEvents), funnel, timeline: timeline(allEvents, start, end, databaseRegistrations), devices: groupPerformance(allEvents, 'deviceType'), sources: groupPerformance(allEvents, 'trafficSource'), popup: ['registration_popup_view', 'registration_popup_close', 'registration_cta_click', 'visitor_form_start', 'visitor_registration_success'].map((eventName) => ({ eventName, count: eventName === 'registration_popup_view' ? allEvents.filter((event) => event.eventName === eventName).length : unique(allEvents.filter((event) => event.eventName === eventName)) })), events, pagination: { page, pageSize, total: filtered.length, pages: Math.ceil(filtered.length / pageSize) } });
  } catch (error) {
    console.error('[AJS admin analytics]', error);
    return res.status(500).json({ success: false, message: 'Unable to load analytics' });
  }
}
