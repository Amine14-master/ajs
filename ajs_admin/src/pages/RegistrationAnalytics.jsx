import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { auth } from '../firebase';
import { db } from '../firebase';
import { get, ref } from 'firebase/database';
import { BarChart3, Download, RefreshCw, Users, CheckCircle2, AlertTriangle, MousePointerClick, MailCheck, QrCode, Database } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';

const dateValue = (date) => date.toISOString().slice(0, 10);
const presets = { today: 0, yesterday: 1, last7: 7, last30: 30, last90: 90 };
const percent = (value, total) => total ? Math.round((value / total) * 1000) / 10 : 0;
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
const attemptKey = (event) => event.attemptId || event.metadata?.attemptId || event.registrationId || `${event.sessionId || 'unknown'}:${event.eventName}`;
const uniqueKeys = (events, key = (event) => event.sessionId) => new Set(events.map(key).filter(Boolean)).size;
const distinct = (events, name) => uniqueKeys(events.filter((event) => event.eventName === name));
const dateKey = (timestamp) => {
  const parts = new Intl.DateTimeFormat('en', { timeZone: 'Africa/Algiers', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(timestamp));
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
};
const boundaryFor = (date, end = false) => new Date(`${date}T${end ? '23:59:59.999' : '00:00:00'}+01:00`);
const dateKeys = (start, end) => {
  const keys = [];
  const cursor = new Date(start);
  const last = new Date(end);
  while (cursor <= last) { keys.push(dateKey(cursor)); cursor.setTime(cursor.getTime() + 86400000); }
  return keys;
};
const summarize = (events, databaseSuccessCount = 0) => {
  const successfulEvents = events.filter((event) => event.eventName === 'visitor_registration_success');
  const failedEvents = events.filter((event) => event.eventName === 'visitor_registration_failure' && event.eventStatus === 'failed');
  const eventSuccessful = uniqueKeys(successfulEvents, (event) => event.registrationId || event.attemptId || event.sessionId);
  const successful = Math.max(eventSuccessful, databaseSuccessCount);
  const starts = distinct(events, 'visitor_form_start');
  const submissions = uniqueKeys(events.filter((event) => event.eventName === 'visitor_form_submit'), attemptKey);
  const popupViews = events.filter((event) => event.eventName === 'registration_popup_view').length;
  const uniquePopupViewers = distinct(events, 'registration_popup_view');
  const abandoned = Math.max(0, starts - successful);
  const badgesGenerated = distinct(events, 'visitor_badge_generated');
  const emailsSent = distinct(events.filter((event) => event.eventName === 'visitor_badge_email_sent'), attemptKey);
  const emailsFailed = uniqueKeys(events.filter((event) => event.eventName === 'visitor_badge_email_failed'), attemptKey);
  return {
    totalWebsiteVisitors: uniqueKeys(events), totalEvents: events.length, registrationPopupViews: popupViews, uniquePopupViewers, formStarts: starts,
    registrationSubmissions: submissions, successfulRegistrations: successful,
    failedRegistrations: uniqueKeys(failedEvents, attemptKey), abandonedForms: abandoned,
    registrationConversionRate: percent(successful, uniqueKeys(events)),
    popupConversionRate: percent(successful, uniquePopupViewers), formAbandonmentRate: percent(abandoned, starts),
    pendingSubmissions: Math.max(0, submissions - successful - uniqueKeys(failedEvents, attemptKey)),
    confirmedVisitorRecords: databaseSuccessCount, badgesGenerated, emailsSent, emailsFailed
  };
};
const performance = (events, field) => {
  const groups = {};
  events.forEach((event) => {
    const name = field === 'trafficSource' ? normalizeTrafficSource(event.trafficSource) : (event[field] || 'unknown');
    groups[name] ||= { name, visitors: new Set(), registrations: new Set() };
    groups[name].visitors.add(event.sessionId);
    if (event.eventName === 'visitor_registration_success') groups[name].registrations.add(event.registrationId || event.sessionId);
  });
  return Object.values(groups).map((group) => ({ name: group.name, visitors: group.visitors.size, registrations: group.registrations.size, conversionRate: percent(group.registrations.size, group.visitors.size) })).sort((a, b) => b.registrations - a.registrations);
};
const makeDirectAnalytics = (raw, start, end, filters, visitorsRaw = {}) => {
  const all = Object.entries(raw || {}).map(([id, event]) => ({ id, ...event })).filter((event) => event.createdAt >= start.getTime() && event.createdAt <= end.getTime());
  const filtered = all.filter((event) => (!filters.event || event.eventName === filters.event) && (!filters.device || event.deviceType === filters.device) && (!filters.source || normalizeTrafficSource(event.trafficSource) === normalizeTrafficSource(filters.source))).sort((a, b) => b.createdAt - a.createdAt);
  const pageSize = 25;
  const events = filtered.slice((filters.page - 1) * pageSize, filters.page * pageSize).map((event) => ({ id: event.id, createdAt: event.createdAt, eventName: event.eventName, sessionId: event.sessionId, deviceType: event.deviceType, trafficSource: normalizeTrafficSource(event.trafficSource), eventStatus: event.eventStatus, errorCategory: event.metadata?.errorCategory || null, registrationId: event.registrationId || null }));
  const databaseRegistrations = Object.values(visitorsRaw || {}).filter((visitor) => visitor.createdAt >= start.getTime() && visitor.createdAt <= end.getTime());
  const stages = ['website_visitors', 'registration_popup_view', 'visitor_form_start', 'visitor_form_submit', 'visitor_registration_success', 'visitor_badge_generated'];
  const stageUsers = (stage) => stage === 'website_visitors' ? uniqueKeys(all) : stage === 'visitor_form_submit' ? uniqueKeys(all.filter((event) => event.eventName === stage), attemptKey) : stage === 'visitor_registration_success' ? Math.max(databaseRegistrations.length, uniqueKeys(all.filter((event) => event.eventName === stage), (event) => event.registrationId || event.attemptId || event.sessionId)) : distinct(all, stage);
  const funnel = stages.map((stage, index) => { const users = stageUsers(stage); const previous = index ? stageUsers(stages[index - 1]) : users; return { stage, users, conversionRate: index ? percent(users, previous) : 100, dropOff: index ? Math.max(0, previous - users) : 0 }; });
  const byDay = {}; databaseRegistrations.forEach((visitor) => { const date = dateKey(visitor.createdAt); byDay[date] = (byDay[date] || 0) + 1; });
  if (!databaseRegistrations.length) all.filter((event) => event.eventName === 'visitor_registration_success').forEach((event) => { const date = dateKey(event.createdAt); byDay[date] = (byDay[date] || 0) + 1; });
  return { success: true, overview: summarize(all, databaseRegistrations.length), previousOverview: {}, funnel, timeline: dateKeys(start, end).map((date) => ({ date, registrations: byDay[date] || 0 })), devices: performance(all, 'deviceType'), sources: performance(all, 'trafficSource'), events, pagination: { page: filters.page, pageSize, total: filtered.length, pages: Math.ceil(filtered.length / pageSize) }, popup: [] };
};

export default function RegistrationAnalytics() {
  const [range, setRange] = useState('last30');
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState({ event: '', device: '', source: '', page: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [custom, setCustom] = useState({ start: dateValue(new Date(Date.now() - 30 * 86400000)), end: dateValue(new Date()) });

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const now = new Date();
      const today = dateKey(now);
      const todayStart = boundaryFor(today);
      const end = range === 'custom' ? boundaryFor(custom.end, true) : range === 'yesterday' ? todayStart : now;
      const start = range === 'custom' ? boundaryFor(custom.start) : range === 'today' ? todayStart : new Date(todayStart.getTime() - (presets[range] || 30) * 86400000);
      await auth.currentUser.getIdToken();
      const [analyticsSnapshot, visitorsSnapshot] = await Promise.all([get(ref(db, 'analytics_events')), get(ref(db, 'visitors'))]);
      setData(makeDirectAnalytics(analyticsSnapshot.exists() ? analyticsSnapshot.val() : {}, start, end, filters, visitorsSnapshot.exists() ? visitorsSnapshot.val() : {}));
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [range, custom, filters]);

  useEffect(() => { load(); }, [load]);

  const exportCsv = () => {
    if (!data?.events?.length) return;
    const rows = [['Date', 'Event', 'Session', 'Device', 'Source', 'Status', 'Error category', 'Registration reference'], ...data.events.map((item) => [new Date(item.createdAt).toISOString(), item.eventName, item.sessionId, item.deviceType, item.trafficSource, item.eventStatus, item.errorCategory || '', item.registrationId || ''])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); link.download = 'ajs-registration-analytics.csv'; link.click(); URL.revokeObjectURL(link.href);
  };

  const kpis = useMemo(() => data ? [
    ['Unique website visitors', data.overview.totalWebsiteVisitors, Users, 'Distinct anonymous sessions with any tracked website activity.'], ['Confirmed visitor records', data.overview.confirmedVisitorRecords, Database, 'Visitor records committed to Firebase in the selected period.'], ['Total events', data.overview.totalEvents, BarChart3, 'All tracked event records in the selected period.'], ['Popup views', data.overview.registrationPopupViews, MousePointerClick, 'Total popup impressions, including repeat views.'], ['Unique popup viewers', data.overview.uniquePopupViewers, Users, 'Distinct anonymous sessions that viewed the popup.'], ['Form starts', data.overview.formStarts, BarChart3, 'Distinct sessions that focused the visitor form.'], ['Submission attempts', data.overview.registrationSubmissions, BarChart3, 'Distinct valid submission attempts.'], ['Successful registrations', data.overview.successfulRegistrations, CheckCircle2, 'Confirmed visitor records committed to the database.'], ['Failed registrations', data.overview.failedRegistrations, AlertTriangle, 'Confirmed backend failures only; pending attempts are excluded.'], ['Pending attempts', data.overview.pendingSubmissions, AlertTriangle, 'Submission attempts without a final success or backend failure event.'], ['Abandoned forms', data.overview.abandonedForms, AlertTriangle, 'Form starts without a confirmed successful registration.'], ['Badges generated', data.overview.badgesGenerated, QrCode, 'Distinct visitor badge-generation events.'], ['Badge emails sent', data.overview.emailsSent, MailCheck, 'Distinct visitor badge email success events.'], ['Badge emails failed', data.overview.emailsFailed, AlertTriangle, 'Distinct visitor badge email failure events.'], ['Visitor conversion', `${data.overview.registrationConversionRate}%`, CheckCircle2, 'Successful registrations divided by unique website visitors.'], ['Popup conversion', `${data.overview.popupConversionRate}%`, CheckCircle2, 'Successful registrations divided by unique popup viewers.'], ['Abandonment rate', `${data.overview.formAbandonmentRate}%`, AlertTriangle, 'Abandoned forms divided by form starts.']
  ] : [], [data]);

  if (loading && !data) return <div className="min-h-[60vh] flex items-center justify-center"><RefreshCw className="animate-spin text-primary-500" /></div>;
  return <div className="space-y-6 pb-12">
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-black uppercase tracking-[0.16em] text-[#20B6B2]">Algeria Job Summit · Data studio</p><h1 className="mt-2 text-balance text-3xl font-black tracking-tight text-[#123F78] sm:text-4xl">Registration Analytics</h1><p className="mt-2 max-w-2xl text-pretty text-sm font-medium text-text-muted">Funnel performance, acquisition sources, visitor outcomes and delivery health.</p></div><div className="flex w-full flex-wrap gap-2 md:w-auto"><select aria-label="Reporting period" value={range} onChange={(e) => { setRange(e.target.value); setFilters((f) => ({ ...f, page: 1 })); }} className="min-w-36 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold md:flex-none"><option value="today">Today</option><option value="yesterday">Yesterday</option><option value="last7">Last 7 days</option><option value="last30">Last 30 days</option><option value="last90">Last 90 days</option><option value="custom">Custom range</option></select>{range === 'custom' && <><input aria-label="Start date" type="date" value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} className="min-w-36 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm" /><input aria-label="End date" type="date" value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} className="min-w-36 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm" /></>}<button aria-label="Refresh analytics" onClick={load} className="rounded-xl bg-[#123F78] px-3 py-2 text-white"><RefreshCw size={18} /></button><button onClick={exportCsv} className="flex items-center gap-2 rounded-xl bg-[#F5A126] px-3 py-2 text-white"><Download size={18} />CSV</button></div></div>
    {error && <div className="rounded-xl bg-red-50 text-red-700 px-4 py-3">{error}</div>}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{kpis.map(([label, value, Icon, explanation]) => <GlassCard key={label} noTilt className="p-4 sm:p-5" title={explanation}><Icon className="mb-3 text-[#20B6B2]" size={20} /><p className="text-xs font-bold uppercase text-text-muted" title={explanation}>{label}</p><p className="mt-1 text-2xl font-black tabular-nums text-[#123F78]">{value}</p></GlassCard>)}</div>
    <div className="grid lg:grid-cols-2 gap-6"><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Registration funnel</h2><div className="space-y-3">{data?.funnel.map((item) => <div key={item.stage}><div className="flex justify-between text-sm font-bold"><span>{item.stage.replaceAll('_', ' ')}</span><span>{item.users} users · {item.conversionRate}%</span></div><div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#123F78] to-[#20B6B2]" style={{ width: `${Math.min(100, item.conversionRate || (item.users ? 100 : 0))}%` }} /></div></div>)}</div></GlassCard><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Registrations over time</h2><div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={data?.timeline || []}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Line type="monotone" dataKey="registrations" stroke="#F5A126" strokeWidth={3} /></LineChart></ResponsiveContainer></div></GlassCard></div>
    <div className="grid lg:grid-cols-2 gap-6"><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Device performance</h2><div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={data?.devices || []}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="visitors" fill="#123F78" /><Bar dataKey="registrations" fill="#20B6B2" /></BarChart></ResponsiveContainer></div></GlassCard><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Traffic sources</h2><div className="space-y-3">{(data?.sources || []).map((item) => <div key={item.name} className="flex justify-between border-b border-slate-100 pb-2"><span className="font-semibold">{item.name}</span><span className="font-black text-[#123F78]">{item.visitors} visitors · {item.registrations} registrations · {item.conversionRate}%</span></div>)}</div></GlassCard></div>
    <GlassCard noTilt className="p-5"><div className="flex flex-wrap justify-between gap-3 mb-4"><h2 className="font-black text-[#123F78]">Event details</h2><div className="flex flex-wrap gap-2"><select value={filters.event} onChange={(e) => setFilters({ ...filters, event: e.target.value, page: 1 })} className="rounded-lg border px-2 py-1 text-sm"><option value="">All events</option>{['homepage_view','registration_popup_view','visitor_form_start','visitor_form_submit','visitor_registration_success','visitor_registration_failure','visitor_badge_generated'].map((event) => <option key={event}>{event}</option>)}</select><select value={filters.device} onChange={(e) => setFilters({ ...filters, device: e.target.value, page: 1 })} className="rounded-lg border px-2 py-1 text-sm"><option value="">All devices</option><option>mobile</option><option>tablet</option><option>desktop</option></select></div></div><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-xs uppercase text-text-muted border-b"><th className="py-2">Date/time</th><th>Event</th><th>Session</th><th>Device</th><th>Source</th><th>Status</th><th>Error category</th><th>Registration</th></tr></thead><tbody>{data?.events.map((item) => <tr key={item.id} className="border-b border-slate-100"><td className="py-3 whitespace-nowrap">{new Date(item.createdAt).toLocaleString()}</td><td className="font-semibold">{item.eventName}</td><td className="font-mono text-xs">{item.sessionId}</td><td>{item.deviceType}</td><td>{item.trafficSource}</td><td>{item.eventStatus}</td><td>{item.errorCategory || '—'}</td><td className="font-mono text-xs">{item.registrationId || '—'}</td></tr>)}</tbody></table></div><div className="flex justify-between items-center mt-4 text-sm"><span>{data?.pagination.total || 0} events</span><div className="flex gap-2"><button disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })} className="px-3 py-1 rounded border disabled:opacity-40">Previous</button><span>Page {filters.page}</span><button disabled={filters.page >= (data?.pagination.pages || 1)} onClick={() => setFilters({ ...filters, page: filters.page + 1 })} className="px-3 py-1 rounded border disabled:opacity-40">Next</button></div></div></GlassCard>
  </div>;
}
