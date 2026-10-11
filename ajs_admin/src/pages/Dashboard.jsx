import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { ref, get } from 'firebase/database';
import { Users, Building2, BarChart3, TrendingUp, Trophy } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import GlassCard from '../components/GlassCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const COLORS = ['#FF4A1C', '#0c58cb', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalVisitors: 0,
    totalExhibitors: 0,
    totalSponsors: 0,
    pendingApprovals: 0
  });

  const [sourcesData, setSourcesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [visitorsSnap, exhibitorsSnap, sponsorsSnap] = await Promise.all([
          get(ref(db, 'visitors')),
          get(ref(db, 'exhibitors')),
          get(ref(db, 'sponsors'))
        ]);

        let visitors = [];
        let exhibitors = [];
        let sponsors = [];

        if (visitorsSnap.exists()) {
          visitorsSnap.forEach(child => { visitors.push(child.val()); });
        }
        if (exhibitorsSnap.exists()) {
          exhibitorsSnap.forEach(child => { exhibitors.push(child.val()); });
        }
        if (sponsorsSnap.exists()) {
          sponsorsSnap.forEach(child => { sponsors.push(child.val()); });
        }

        const pendingExhibitors = exhibitors.filter(e => e.status === 'pending').length;
        const pendingSponsors = sponsors.filter(s => s.status === 'pending').length;

        setStats({
          totalVisitors: visitors.length,
          totalExhibitors: exhibitors.length,
          totalSponsors: sponsors.length,
          pendingApprovals: pendingExhibitors + pendingSponsors
        });

        // Compute Sources
        const allRegistrations = [...visitors, ...exhibitors, ...sponsors];
        const sourceCounts = {};
        
        allRegistrations.forEach(reg => {
          const src = reg.source || 'direct';
          sourceCounts[src] = (sourceCounts[src] || 0) + 1;
        });

        const formattedSources = Object.keys(sourceCounts).map(key => ({
          name: key.charAt(0).toUpperCase() + key.slice(1),
          value: sourceCounts[key]
        })).sort((a, b) => b.value - a.value);

        setSourcesData(formattedSources);

      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  useGSAP(() => {
    if (loading) return;
    const tl = gsap.timeline();
    tl.fromTo('.dashboard-header', 
      { opacity: 0, y: -20 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
    .fromTo('.kpi-card', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
      "-=0.4"
    )
    .fromTo('.chart-card', 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' },
      "-=0.4"
    );
  }, { scope: containerRef, dependencies: [loading] });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
        <div className="text-text-muted font-medium animate-pulse">Chargement des statistiques...</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-8 pb-12">
      <div className="dashboard-header opacity-0">
        <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
          Tableau de Bord
        </h1>
        <p className="text-text-muted font-medium">Aperçu général des statistiques de l'événement.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard noTilt className="kpi-card opacity-0 p-6 flex items-center gap-4 hover:border-blue-500/30 hover:scale-[1.03] transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-semibold mb-1">Total Visiteurs</p>
            <p className="text-3xl font-black text-text-main">{stats.totalVisitors}</p>
          </div>
        </GlassCard>

        <GlassCard noTilt className="kpi-card opacity-0 p-6 flex items-center gap-4 hover:border-primary-500/30 hover:scale-[1.03] transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-primary-500/10 text-primary-500 flex items-center justify-center shrink-0">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-semibold mb-1">Total Exposants</p>
            <p className="text-3xl font-black text-text-main">{stats.totalExhibitors}</p>
          </div>
        </GlassCard>

        <GlassCard noTilt className="kpi-card opacity-0 p-6 flex items-center gap-4 hover:border-yellow-500/30 hover:scale-[1.03] transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 text-yellow-500 flex items-center justify-center shrink-0">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-semibold mb-1">Total Sponsors</p>
            <p className="text-3xl font-black text-text-main">{stats.totalSponsors}</p>
          </div>
        </GlassCard>

        <GlassCard noTilt className="kpi-card opacity-0 p-6 flex items-center gap-4 hover:border-accent-orange/30 hover:scale-[1.03] transition-all duration-300">
          <div className="w-12 h-12 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center shrink-0 animate-pulse">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-text-muted font-semibold mb-1">En attente d'approbation</p>
            <p className="text-3xl font-black text-accent-orange">{stats.pendingApprovals}</p>
          </div>
        </GlassCard>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Source Pie Chart */}
        <GlassCard noTilt className="chart-card opacity-0 p-6 hover:shadow-2xl hover:border-primary-500/20 transition-all duration-500">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="text-text-muted" size={20} />
            <h2 className="text-xl font-bold text-text-main">Sources d'acquisition</h2>
          </div>
          
          <div className="h-[300px] w-full">
            {sourcesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourcesData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sourcesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}
                    itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-text-muted">
                Aucune donnée source disponible.
              </div>
            )}
          </div>
        </GlassCard>

        {/* Breakdown Bar Chart */}
        <GlassCard noTilt className="chart-card opacity-0 p-6 hover:shadow-2xl hover:border-primary-500/20 transition-all duration-500">
          <div className="flex items-center gap-2 mb-6">
            <BarChart3 className="text-text-muted" size={20} />
            <h2 className="text-xl font-bold text-text-main">Répartition des inscriptions</h2>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { name: 'Visiteurs', total: stats.totalVisitors },
                  { name: 'Exposants', total: stats.totalExhibitors },
                  { name: 'Sponsors', total: stats.totalSponsors },
                ]}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} fontWeight={600} />
                <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  cursor={{fill: 'rgba(0,0,0,0.02)'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="total" fill="#0c58cb" radius={[8, 8, 0, 0]} maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

    </div>
  );
}
