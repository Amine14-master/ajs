const RTDB_BASE_URL = 'https://ajss-226ba-default-rtdb.europe-west1.firebasedatabase.app';

const asTime = (value, fallback) => {
  const parsed = Date.parse(value || '');
  return Number.isFinite(parsed) ? parsed : fallback;
};
const unique = (events, field = 'sessionId') => new Set(events.map((event) => event[field]).filter(Boolean)).size;
const pct = (value, total) => total ? Math.round((value / total) * 1000) / 10 : 0;

function summarize(events) {
  const count = (name) => events.filter((event) => event.eventName === name).length;
  const distinct = (name) => unique(events.filter((event) => event.eventName === name));
  const successful = distinct('visitor_registration_success');
  const starts = distinct('visitor_form_start') || distinct('visitor_form_submit');
  const submissions = distinct('visitor_form_submit');
  const popupViews = distinct('registration_popup_view');
  return {
    totalWebsiteVisitors: distinct('homepage_view'),
    registrationPopupViews: popupViews,
    formStarts: starts,
    registrationSubmissions: submissions,
    successfulRegistrations: successful,
    failedRegistrations: count('visitor_registration_failure'),
    badgesGenerated: distinct('visitor_badge_generated'),
    registrationConversionRate: pct(successful, distinct('homepage_view')),
    formAbandonmentRate: Math.max(0, Math.round((1 - (successful / (starts || 0))) * 1000) / 10) || 0,
    startRate: pct(starts, popupViews),
    formCompletionRate: pct(successful, starts),
    submissionSuccessRate: pct(successful, submissions),
    popupConversionRate: pct(successful, popupViews)
  };
}

function groupPerformance(events, field) {
  const groups = {};
  for (const event of events) {
    const key = event[field] || (field === 'trafficSource' ? 'direct' : 'unknown');
    if (!groups[key]) groups[key] = { name: key, visitors: new Set(), registrations: new Set() };
    groups[key].visitors.add(event.sessionId);
    if (event.eventName === 'visitor_registration_success') groups[key].registrations.add(event.registrationId || event.sessionId);
  }
  return Object.values(groups).map((item) => ({ name: item.name, visitors: item.visitors.size, registrations: item.registrations.size, conversionRate: pct(item.registrations.size, item.visitors.size) })).sort((a, b) => b.registrations - a.registrations);
}

function timeline(events) {
  const days = {};
  for (const event of events.filter((item) => item.eventName === 'visitor_registration_success')) {
    const day = new Date(event.createdAt).toISOString().slice(0, 10);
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
    const response = await fetch(`${RTDB_BASE_URL}/analytics_events.json?access_token=${encodeURIComponent(token)}`);
    if (response.status === 401 || response.status === 403) return res.status(401).json({ success: false, message: 'Admin authentication expired' });
    if (!response.ok) return res.status(502).json({ success: false, message: 'Analytics storage unavailable' });
    const raw = await response.json();
    const allEvents = Object.entries(raw || {}).map(([id, event]) => ({ id, ...event })).filter((event) => event.createdAt >= start && event.createdAt <= end);
    const previousStart = start - (end - start);
    const previousEvents = Object.values(raw || {}).filter((event) => event.createdAt >= previousStart && event.createdAt < start);
    const page = Math.max(1, Number(req.query?.page || 1));
    const pageSize = Math.min(100, Math.max(10, Number(req.query?.pageSize || 25)));
    const filtered = allEvents.filter((event) => (!req.query?.event || event.eventName === req.query.event) && (!req.query?.device || event.deviceType === req.query.device) && (!req.query?.source || event.trafficSource === req.query.source));
    const events = filtered.sort((a, b) => b.createdAt - a.createdAt).slice((page - 1) * pageSize, page * pageSize).map((event) => ({ id: event.id, createdAt: event.createdAt, eventName: event.eventName, sessionId: event.sessionId, deviceType: event.deviceType, trafficSource: event.trafficSource, eventStatus: event.eventStatus, registrationId: event.registrationId || null }));
    const stageNames = ['homepage_view', 'registration_popup_view', 'visitor_form_start', 'visitor_form_submit', 'visitor_registration_success', 'visitor_badge_generated'];
    const funnel = stageNames.map((eventName, index) => {
      const users = unique(allEvents.filter((event) => event.eventName === eventName));
      const previous = index ? unique(allEvents.filter((event) => event.eventName === stageNames[index - 1])) : users;
      return { stage: eventName, users, conversionRate: index ? pct(users, previous) : 100, dropOff: index ? Math.max(0, previous - users) : 0 };
    });
    return res.status(200).json({ success: true, range: { start, end }, overview: summarize(allEvents), previousOverview: summarize(previousEvents), funnel, timeline: timeline(allEvents), devices: groupPerformance(allEvents, 'deviceType'), sources: groupPerformance(allEvents, 'trafficSource'), popup: ['registration_popup_view', 'registration_popup_close', 'registration_cta_click', 'visitor_form_start', 'visitor_registration_success'].map((eventName) => ({ eventName, count: unique(allEvents.filter((event) => event.eventName === eventName)) })), events, pagination: { page, pageSize, total: filtered.length, pages: Math.ceil(filtered.length / pageSize) } });
  } catch (error) {
    console.error('[AJS admin analytics]', error);
    return res.status(500).json({ success: false, message: 'Unable to load analytics' });
  }
}
