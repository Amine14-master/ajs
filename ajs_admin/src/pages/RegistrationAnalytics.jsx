import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { auth } from '../firebase';
import { db } from '../firebase';
import { get, ref } from 'firebase/database';
import { BarChart3, Download, RefreshCw, Users, CheckCircle2, AlertTriangle, MousePointerClick } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import GlassCard from '../components/GlassCard';

const dateValue = (date) => date.toISOString().slice(0, 10);
const presets = { today: 0, yesterday: 1, last7: 7, last30: 30, last90: 90 };
const percent = (value, total) => total ? Math.round((value / total) * 1000) / 10 : 0;
const distinct = (events, name) => new Set(events.filter((event) => event.eventName === name).map((event) => event.sessionId).filter(Boolean)).size;
const summarize = (events) => {
  const successful = distinct(events, 'visitor_registration_success');
  const starts = distinct(events, 'visitor_form_start') || distinct(events, 'visitor_form_submit');
  const submissions = distinct(events, 'visitor_form_submit');
  const popupViews = distinct(events, 'registration_popup_view');
  return {
    totalWebsiteVisitors: distinct(events, 'homepage_view'), registrationPopupViews: popupViews, formStarts: starts,
    registrationSubmissions: submissions, successfulRegistrations: successful,
    failedRegistrations: events.filter((event) => event.eventName === 'visitor_registration_failure').length,
    registrationConversionRate: percent(successful, distinct(events, 'homepage_view')),
    formAbandonmentRate: starts ? Math.max(0, Math.round((1 - successful / starts) * 1000) / 10) : 0
  };
};
const performance = (events, field) => {
  const groups = {};
  events.forEach((event) => {
    const name = event[field] || (field === 'trafficSource' ? 'direct' : 'unknown');
    groups[name] ||= { name, visitors: new Set(), registrations: new Set() };
    groups[name].visitors.add(event.sessionId);
    if (event.eventName === 'visitor_registration_success') groups[name].registrations.add(event.registrationId || event.sessionId);
  });
  return Object.values(groups).map((group) => ({ name: group.name, visitors: group.visitors.size, registrations: group.registrations.size, conversionRate: percent(group.registrations.size, group.visitors.size) })).sort((a, b) => b.registrations - a.registrations);
};
const makeDirectAnalytics = (raw, start, end, filters) => {
  const all = Object.entries(raw || {}).map(([id, event]) => ({ id, ...event })).filter((event) => event.createdAt >= start.getTime() && event.createdAt <= end.getTime());
  const filtered = all.filter((event) => (!filters.event || event.eventName === filters.event) && (!filters.device || event.deviceType === filters.device) && (!filters.source || event.trafficSource === filters.source)).sort((a, b) => b.createdAt - a.createdAt);
  const pageSize = 25;
  const events = filtered.slice((filters.page - 1) * pageSize, filters.page * pageSize).map((event) => ({ id: event.id, createdAt: event.createdAt, eventName: event.eventName, sessionId: event.sessionId, deviceType: event.deviceType, trafficSource: event.trafficSource, eventStatus: event.eventStatus, registrationId: event.registrationId || null }));
  const stages = ['homepage_view', 'registration_popup_view', 'visitor_form_start', 'visitor_form_submit', 'visitor_registration_success', 'visitor_badge_generated'];
  const funnel = stages.map((stage, index) => { const users = distinct(all, stage); const previous = index ? distinct(all, stages[index - 1]) : users; return { stage, users, conversionRate: index ? percent(users, previous) : 100, dropOff: index ? Math.max(0, previous - users) : 0 }; });
  const byDay = {}; all.filter((event) => event.eventName === 'visitor_registration_success').forEach((event) => { const date = new Date(event.createdAt).toISOString().slice(0, 10); byDay[date] = (byDay[date] || 0) + 1; });
  return { success: true, overview: summarize(all), previousOverview: {}, funnel, timeline: Object.entries(byDay).sort(([a], [b]) => a.localeCompare(b)).map(([date, registrations]) => ({ date, registrations })), devices: performance(all, 'deviceType'), sources: performance(all, 'trafficSource'), events, pagination: { page: filters.page, pageSize, total: filtered.length, pages: Math.ceil(filtered.length / pageSize) }, popup: [] };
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
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const end = range === 'yesterday' ? todayStart : new Date();
      const start = range === 'custom' ? new Date(`${custom.start}T00:00:00`) : range === 'today' ? todayStart : new Date(end.getTime() - (presets[range] || 30) * 86400000);
      await auth.currentUser.getIdToken();
      const snapshot = await get(ref(db, 'analytics_events'));
      setData(makeDirectAnalytics(snapshot.exists() ? snapshot.val() : {}, start, end, filters));
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, [range, custom, filters]);

  useEffect(() => { load(); }, [load]);

  const exportCsv = () => {
    if (!data?.events?.length) return;
    const rows = [['Date', 'Event', 'Session', 'Device', 'Source', 'Status', 'Registration reference'], ...data.events.map((item) => [new Date(item.createdAt).toISOString(), item.eventName, item.sessionId, item.deviceType, item.trafficSource, item.eventStatus, item.registrationId || ''])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); link.download = 'ajs-registration-analytics.csv'; link.click(); URL.revokeObjectURL(link.href);
  };

  const kpis = useMemo(() => data ? [
    ['Website visitors', data.overview.totalWebsiteVisitors, Users], ['Popup views', data.overview.registrationPopupViews, MousePointerClick], ['Form starts', data.overview.formStarts, BarChart3], ['Submissions', data.overview.registrationSubmissions, BarChart3], ['Successful registrations', data.overview.successfulRegistrations, CheckCircle2], ['Failed registrations', data.overview.failedRegistrations, AlertTriangle], ['Conversion rate', `${data.overview.registrationConversionRate}%`, CheckCircle2], ['Abandonment rate', `${data.overview.formAbandonmentRate}%`, AlertTriangle]
  ] : [], [data]);

  if (loading && !data) return <div className="min-h-[60vh] flex items-center justify-center"><RefreshCw className="animate-spin text-primary-500" /></div>;
  return <div className="space-y-6 pb-12">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4"><div><p className="text-sm font-bold text-[#20B6B2] uppercase tracking-widest">Algeria Job Summit</p><h1 className="text-3xl font-black text-[#123F78]">Registration Analytics</h1><p className="text-text-muted">Funnel performance, acquisition sources and registration outcomes.</p></div><div className="flex flex-wrap gap-2"><select value={range} onChange={(e) => { setRange(e.target.value); setFilters((f) => ({ ...f, page: 1 })); }} className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold"><option value="today">Today</option><option value="yesterday">Yesterday</option><option value="last7">Last 7 days</option><option value="last30">Last 30 days</option><option value="last90">Last 90 days</option><option value="custom">Custom range</option></select>{range === 'custom' && <><input type="date" value={custom.start} onChange={(e) => setCustom({ ...custom, start: e.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" /><input type="date" value={custom.end} onChange={(e) => setCustom({ ...custom, end: e.target.value })} className="rounded-xl border border-slate-200 px-3 py-2" /></>}<button onClick={load} className="rounded-xl bg-[#123F78] text-white px-3 py-2"><RefreshCw size={18} /></button><button onClick={exportCsv} className="rounded-xl bg-[#F5A126] text-white px-3 py-2 flex gap-2 items-center"><Download size={18} />CSV</button></div></div>
    {error && <div className="rounded-xl bg-red-50 text-red-700 px-4 py-3">{error}</div>}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{kpis.map(([label, value, Icon]) => <GlassCard key={label} noTilt className="p-4"><Icon className="text-[#20B6B2] mb-3" size={20} /><p className="text-xs font-bold text-text-muted uppercase">{label}</p><p className="text-2xl font-black text-[#123F78]">{value}</p></GlassCard>)}</div>
    <div className="grid lg:grid-cols-2 gap-6"><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Registration funnel</h2><div className="space-y-3">{data?.funnel.map((item) => <div key={item.stage}><div className="flex justify-between text-sm font-bold"><span>{item.stage.replaceAll('_', ' ')}</span><span>{item.users} users · {item.conversionRate}%</span></div><div className="h-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#123F78] to-[#20B6B2]" style={{ width: `${Math.min(100, item.conversionRate || (item.users ? 100 : 0))}%` }} /></div></div>)}</div></GlassCard><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Registrations over time</h2><div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={data?.timeline || []}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis allowDecimals={false} /><Tooltip /><Line type="monotone" dataKey="registrations" stroke="#F5A126" strokeWidth={3} /></LineChart></ResponsiveContainer></div></GlassCard></div>
    <div className="grid lg:grid-cols-2 gap-6"><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Device performance</h2><div className="h-56"><ResponsiveContainer width="100%" height="100%"><BarChart data={data?.devices || []}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="visitors" fill="#123F78" /><Bar dataKey="registrations" fill="#20B6B2" /></BarChart></ResponsiveContainer></div></GlassCard><GlassCard noTilt className="p-5"><h2 className="font-black text-[#123F78] mb-4">Traffic sources</h2><div className="space-y-3">{(data?.sources || []).map((item) => <div key={item.name} className="flex justify-between border-b border-slate-100 pb-2"><span className="font-semibold">{item.name}</span><span className="font-black text-[#123F78]">{item.visitors} visitors · {item.registrations} registrations · {item.conversionRate}%</span></div>)}</div></GlassCard></div>
    <GlassCard noTilt className="p-5"><div className="flex flex-wrap justify-between gap-3 mb-4"><h2 className="font-black text-[#123F78]">Event details</h2><div className="flex flex-wrap gap-2"><select value={filters.event} onChange={(e) => setFilters({ ...filters, event: e.target.value, page: 1 })} className="rounded-lg border px-2 py-1 text-sm"><option value="">All events</option>{['homepage_view','registration_popup_view','visitor_form_start','visitor_form_submit','visitor_registration_success','visitor_registration_failure','visitor_badge_generated'].map((event) => <option key={event}>{event}</option>)}</select><select value={filters.device} onChange={(e) => setFilters({ ...filters, device: e.target.value, page: 1 })} className="rounded-lg border px-2 py-1 text-sm"><option value="">All devices</option><option>mobile</option><option>tablet</option><option>desktop</option></select></div></div><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-xs uppercase text-text-muted border-b"><th className="py-2">Date/time</th><th>Event</th><th>Session</th><th>Device</th><th>Source</th><th>Status</th><th>Registration</th></tr></thead><tbody>{data?.events.map((item) => <tr key={item.id} className="border-b border-slate-100"><td className="py-3 whitespace-nowrap">{new Date(item.createdAt).toLocaleString()}</td><td className="font-semibold">{item.eventName}</td><td className="font-mono text-xs">{item.sessionId}</td><td>{item.deviceType}</td><td>{item.trafficSource}</td><td>{item.eventStatus}</td><td className="font-mono text-xs">{item.registrationId || '—'}</td></tr>)}</tbody></table></div><div className="flex justify-between items-center mt-4 text-sm"><span>{data?.pagination.total || 0} events</span><div className="flex gap-2"><button disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })} className="px-3 py-1 rounded border disabled:opacity-40">Previous</button><span>Page {filters.page}</span><button disabled={filters.page >= (data?.pagination.pages || 1)} onClick={() => setFilters({ ...filters, page: filters.page + 1 })} className="px-3 py-1 rounded border disabled:opacity-40">Next</button></div></div></GlassCard>
  </div>;
}
