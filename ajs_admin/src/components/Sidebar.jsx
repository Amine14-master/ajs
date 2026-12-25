import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Users, Building2, Handshake, CheckSquare, Settings, LogOut, Calendar, MessageSquare, X, Mic, BarChart3, QrCode } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../contexts/AuthContext';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: Settings, label: 'Tableau de bord', path: '/' },
  { icon: Calendar, label: 'Programme', path: '/programme' },
  { icon: Mic, label: 'Intervenants', path: '/intervenants' },
  { icon: Users, label: 'Visiteurs', path: '/visitors' },
  { icon: Building2, label: 'Exposants & Sponsors', path: '/companies' },
  { icon: QrCode, label: 'Submit (QR & CV)', path: '/submit' },
  { icon: Handshake, label: 'Partenaires', path: '/partenaires' },
  { icon: CheckSquare, label: 'Demandes en attente', path: '/approvals' },
  { icon: MessageSquare, label: 'Messages', path: '/messages' },
  { icon: BarChart3, label: 'Registration Analytics', path: '/registration-analytics' },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <aside className={cn(
      "w-64 bg-white/95 lg:bg-white/75 backdrop-blur-xl border-r border-border-subtle h-screen flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.03)] z-40 transition-all duration-300 ease-in-out fixed left-0 top-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-6 border-b border-border-subtle flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm w-fit hover:scale-105 hover:shadow-md transition-all duration-300">
          <img src="/logo.png" alt="AJS Logo" className="h-8 w-auto" />
          <span className="font-extrabold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange pr-2">Admin</span>
        </Link>
        <button 
          className="p-2 text-slate-400 hover:bg-slate-100 rounded-xl transition-colors"
          onClick={() => setIsOpen(false)}
        >
          <X size={20} />
        </button>
      </div>
      
      <nav className="flex-1 p-4 space-y-2.5">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-300 border-l-4",
                isActive 
                  ? "bg-primary-500/10 text-primary-500 border-primary-500 pl-3 shadow-[0_4px_12px_rgba(12,88,203,0.05)]" 
                  : "text-text-muted border-transparent hover:text-text-main hover:bg-slate-50 hover:translate-x-1 pl-4"
              )
            }
          >
            <item.icon size={20} className="transition-transform group-hover:scale-110" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border-subtle">
        {user && (
          <p className="text-xs text-slate-400 font-medium truncate mb-2 px-4">{user.email}</p>
        )}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-all duration-300 w-full text-left hover:scale-[1.02]"
        >
          <LogOut size={20} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
