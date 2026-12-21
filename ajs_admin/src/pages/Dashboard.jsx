import React, { useEffect, useMemo, useState } from 'react';
import { auth, firebaseConfig } from '../firebase';
import { ArrowUpRight, BarChart3, Building2, CalendarDays, CheckCircle2, MailCheck, QrCode, TrendingUp, Trophy, UserCheck, Users } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import GlassCard from '../components/GlassCard';

const algeriaDate = (timestamp) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Algiers' }).format(new Date(timestamp));
const sourceName = (value) => {
  const source = String(value || '').trim().toLowerCase();
  if (!source || ['direct', 'none', '(none)', 'null', 'undefined'].includes(source)) return 'direct';
  if (source === 'ig' || source.includes('instagram')) return 'instagram';
  if (source === 'fb' || source.includes('facebook')) return 'facebook';
  if (source.includes('google')) return 'google';
  return source.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0] || 'other';
};
const formatNumber = (value) => Number(value || 0).toLocaleString('fr-FR');
const formatDate = (value) => new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(new Date(`${value}T12:00:00`));

function StatCard({ icon: Icon, label, value, hint, tone = 'blue' }) {
  const tones = { blue: 'bg-blue-500/10 text-blue-600', teal: 'bg-teal-500/10 text-teal-600', orange: 'bg-orange-500/10 text-orange-600', amber: 'bg-amber-500/10 text-amber-600', violet: 'bg-violet-500/10 text-violet-600' };
  return <GlassCard noTilt className="p-5 sm:p-6 transition-shadow hover:shadow-lg"><div className="flex items-start justify-between gap-3"><div className={`size-11 rounded-2xl flex items-center justify-center ${tones[tone] || tones.blue}`}><Icon size={22} /></div><ArrowUpRight size={17} className="text-slate-300" aria-hidden="true" /></div><p className="mt-5 text-xs font-bold uppercase tracking-wide text-text-muted">{label}</p><p className="mt-1 text-3xl font-black tabular-nums text-text-main">{value}</p>{hint && <p className="mt-1 text-xs text-text-muted">{hint}</p>}</GlassCard>;
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let timer;
    let inFlight = false;
    let failures = 0;
    const user = auth.currentUser;
    if (!user) {
      setError('Veuillez vous reconnecter pour charger les statistiques.');
      setLoading(false);
      return;
    }
    const cacheKey = `ajs-dashboard-v1:${user.uid}`;
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached?.stats && Number.isFinite(cached.savedAt)) {
        setData(cached.stats);
        setError('Affichage des dernières statistiques confirmées. Actualisation en cours.');
        setLoading(false);
      }
    } catch { /* Storage may be unavailable. */ }

    const calculate = (collections) => {
      const visitors = Object.values(collections.visitors || {}).filter(Boolean);
      const exhibitors = Object.values(collections.exhibitors || {}).filter(Boolean);
      const sponsors = Object.values(collections.sponsors || {}).filter(Boolean);
      const today = algeriaDate(Date.now());
      const dayStart = new Date(`${today}T00:00:00+01:00`).getTime();
      const sevenDaysAgo = dayStart - 6 * 86400000;
      const sourceCounts = {};
      visitors.forEach((visitor) => {
        const source = sourceName(visitor.source);
        sourceCounts[source] = (sourceCounts[source] || 0) + 1;
      });
      const dateKeys = Array.from({ length: 7 }, (_, index) => algeriaDate(dayStart + (index - 6) * 86400000));
      const trend = dateKeys.map((date) => ({
        date, label: formatDate(date),
        registrations: visitors.filter((visitor) => Number.isFinite(visitor.createdAt) && algeriaDate(visitor.createdAt) === date).length
      }));
      const scannedVisitors = visitors.filter((visitor) => visitor.status === 'scanné').length;
      return {
        totalVisitors: visitors.length,
        todayVisitors: visitors.filter((visitor) => visitor.createdAt >= dayStart && visitor.createdAt < dayStart + 86400000).length,
        last7Visitors: visitors.filter((visitor) => visitor.createdAt >= sevenDaysAgo && visitor.createdAt < dayStart + 86400000).length,
        scannedVisitors,
        badges: visitors.filter((visitor) => Boolean(visitor.badgeUrl)).length,
        totalExhibitors: exhibitors.length, totalSponsors: sponsors.length,
        pendingApprovals: exhibitors.filter((item) => item.status === 'pending').length + sponsors.filter((item) => item.status === 'pending').length,
        sourceData: Object.entries(sourceCounts).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value),
        trend,
        attendance: [{ name: 'Scannés', value: scannedVisitors }, { name: 'En attente', value: visitors.length - scannedVisitors }]
      };
    };
    const refresh = async () => {
      if (!active || inFlight) return;
      clearTimeout(timer);
      if (!navigator.onLine) {
        setError('Connexion interrompue. Nouvelle tentative au retour du réseau.');
        setLoading(false);
        timer = setTimeout(refresh, 15000);
        return;
      }
      inFlight = true;
      try {
        const read = async (forceRefresh = false) => {
          const token = await user.getIdToken(forceRefresh);
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 25000);
          try {
            const entries = await Promise.all(['visitors', 'exhibitors', 'sponsors'].map(async (path) => {
              const url = `${firebaseConfig.databaseURL}/${path}.json?auth=${encodeURIComponent(token)}&_=${Date.now()}`;
              const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
              if (response.status === 401) throw Object.assign(new Error('Session expirée'), { unauthorized: true });
              if (!response.ok) throw new Error('Lecture Firebase impossible');
              return [path, await response.json()];
            }));
            return Object.fromEntries(entries);
          } finally { clearTimeout(timeout); controller.abort(); }
        };
        let collections;
        try { collections = await read(); }
        catch (readError) {
          if (!readError.unauthorized) throw readError;
          collections = await read(true);
        }
        if (!active) return;
        const stats = calculate(collections);
        setData(stats);
        setError('');
        failures = 0;
        try { sessionStorage.setItem(cacheKey, JSON.stringify({ stats, savedAt: Date.now() })); } catch { /* Storage may be unavailable. */ }
      } catch {
        if (active) {
          failures += 1;
          setError('Actualisation impossible. Les dernières valeurs confirmées restent affichées si disponibles. Nouvelle tentative automatique.');
        }
      } finally {
        inFlight = false;
        if (active) {
          setLoading(false);
          timer = setTimeout(refresh, failures ? Math.min(60000, 2000 * 2 ** Math.min(failures - 1, 5)) : 60000);
        }
      }
    };
    const resume = () => { if (document.visibilityState !== 'hidden') refresh(); };
    refresh();
    window.addEventListener('online', resume);
    document.addEventListener('visibilitychange', resume);
    return () => {
      active = false;
      clearTimeout(timer);
      window.removeEventListener('online', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);
  const badgeCoverage = useMemo(() => data?.totalVisitors ? Math.round((data.badges / data.totalVisitors) * 100) : 0, [data]);
  const attendanceRate = useMemo(() => data?.totalVisitors ? Math.round((data.scannedVisitors / data.totalVisitors) * 100) : 0, [data]);
  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="size-10 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" /></div>;
  if (!data) return <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">{error || 'Aucune donnée disponible.'}</div>;

  return <div className="space-y-6 pb-12">
    <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-7 lg:flex-row lg:items-end lg:justify-between"><div><p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-teal-600"><span className="size-2 rounded-full bg-teal-500" /> Live overview</p><h1 className="text-balance text-3xl font-black tracking-tight text-[#123F78] sm:text-4xl">Tableau de bord</h1><p className="mt-2 max-w-2xl text-pretty text-sm font-medium text-text-muted sm:text-base">Une vue claire des inscriptions, de l’acquisition et de la présence visiteurs.</p></div><div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-bold text-text-muted"><CalendarDays size={18} className="text-[#20B6B2]" /> Données en direct</div></header>
    {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Statistiques visiteurs"><StatCard icon={Users} label="Visiteurs inscrits" value={formatNumber(data.totalVisitors)} hint="Fiches confirmées dans Firebase" /><StatCard icon={CalendarDays} label="Inscriptions aujourd’hui" value={formatNumber(data.todayVisitors)} hint="Fuseau Africa/Algiers" tone="teal" /><StatCard icon={TrendingUp} label="Derniers 7 jours" value={formatNumber(data.last7Visitors)} hint="Nouvelles fiches visiteurs" tone="orange" /><StatCard icon={UserCheck} label="Visiteurs scannés" value={`${formatNumber(data.scannedVisitors)} · ${attendanceRate}%`} hint="Statut marqué scanné" tone="violet" /><StatCard icon={QrCode} label="Badges disponibles" value={`${formatNumber(data.badges)} · ${badgeCoverage}%`} hint="Badge Cloudinary enregistré" tone="amber" /></section>
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.35fr_0.65fr]"><GlassCard noTilt className="p-5 sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><h2 className="text-lg font-black text-[#123F78] sm:text-xl">Dynamique des inscriptions</h2><p className="mt-1 text-sm text-text-muted">Évolution quotidienne des visiteurs sur les 7 derniers jours.</p></div><TrendingUp className="text-teal-500" size={21} /></div><div className="h-64 w-full sm:h-72"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.trend} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}><defs><linearGradient id="visitorTrendFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#20B6B2" stopOpacity={0.28} /><stop offset="100%" stopColor="#20B6B2" stopOpacity={0.02} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#e2e8f0" /><XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} /><YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} /><Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #e2e8f0' }} /><Area type="monotone" dataKey="registrations" name="Inscriptions" stroke="#20B6B2" strokeWidth={3} fill="url(#visitorTrendFill)" /></AreaChart></ResponsiveContainer></div></GlassCard><GlassCard noTilt className="p-5 sm:p-6"><div className="mb-5 flex items-start justify-between"><div><h2 className="text-lg font-black text-[#123F78] sm:text-xl">Présence visiteurs</h2><p className="mt-1 text-sm text-text-muted">Suivi des badges scannés à l’accueil.</p></div><QrCode className="text-orange-500" size={21} /></div><div className="h-64"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.attendance} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={4}><Cell fill="#20B6B2" /><Cell fill="#e2e8f0" /></Pie><Tooltip /><text x="50%" y="47%" textAnchor="middle" dominantBaseline="middle" className="fill-[#123F78] text-2xl font-black">{attendanceRate}%</text><text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 text-[11px]">présents</text></PieChart></ResponsiveContainer></div></GlassCard></section>
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-2"><GlassCard noTilt className="p-5 sm:p-6"><div className="mb-5 flex items-start justify-between"><div><h2 className="text-lg font-black text-[#123F78] sm:text-xl">Sources visiteurs</h2><p className="mt-1 text-sm text-text-muted">Origine déclarée des fiches visiteurs inscrites.</p></div><BarChart3 className="text-[#123F78]" size={21} /></div><div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={data.sourceData.slice(0, 6)} layout="vertical" margin={{ left: 8, right: 14 }}><CartesianGrid horizontal={false} stroke="#e2e8f0" /><XAxis type="number" allowDecimals={false} hide /><YAxis type="category" dataKey="name" width={78} tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#475569' }} /><Tooltip /><Bar dataKey="value" name="Visiteurs" fill="#0c58cb" radius={[0, 8, 8, 0]} /></BarChart></ResponsiveContainer></div></GlassCard><GlassCard noTilt className="p-5 sm:p-6"><div className="mb-5 flex items-start justify-between"><div><h2 className="text-lg font-black text-[#123F78] sm:text-xl">Vue globale</h2><p className="mt-1 text-sm text-text-muted">Toutes les catégories enregistrées dans la plateforme.</p></div><BarChart3 className="text-teal-500" size={21} /></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-4"><div className="rounded-2xl bg-blue-50 p-4"><Users size={18} className="text-blue-600" /><p className="mt-5 text-xs font-bold text-slate-500">Visiteurs</p><p className="text-2xl font-black tabular-nums text-[#123F78]">{formatNumber(data.totalVisitors)}</p></div><div className="rounded-2xl bg-slate-50 p-4"><Building2 size={18} className="text-slate-600" /><p className="mt-5 text-xs font-bold text-slate-500">Exposants</p><p className="text-2xl font-black tabular-nums text-[#123F78]">{formatNumber(data.totalExhibitors)}</p></div><div className="rounded-2xl bg-amber-50 p-4"><Trophy size={18} className="text-amber-600" /><p className="mt-5 text-xs font-bold text-slate-500">Sponsors</p><p className="text-2xl font-black tabular-nums text-[#123F78]">{formatNumber(data.totalSponsors)}</p></div><div className="rounded-2xl bg-orange-50 p-4"><MailCheck size={18} className="text-orange-600" /><p className="mt-5 text-xs font-bold text-slate-500">En attente</p><p className="text-2xl font-black tabular-nums text-[#123F78]">{formatNumber(data.pendingApprovals)}</p></div></div><div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-text-muted"><CheckCircle2 size={19} className="shrink-0 text-teal-500" /><span>Les visiteurs sont comptés à partir des fiches réellement présentes dans la collection <strong className="text-[#123F78]">visitors</strong>.</span></div></GlassCard></section>
  </div>;
}
