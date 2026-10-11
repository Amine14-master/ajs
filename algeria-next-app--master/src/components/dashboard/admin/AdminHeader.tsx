"use client";

import React from "react";
import Link from "next/link";
import { AdminTab } from "./types";

interface AdminHeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  activeTab: AdminTab;
  adminEmail?: string | null;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  activeTab,
  adminEmail,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 h-16 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 flex items-center justify-between px-4 sm:px-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
      {/* Left Section: Sidebar Toggle + Brand */}
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors flex lg:hidden items-center justify-center cursor-pointer"
          title="Menu"
        >
          <span className="material-symbols-outlined text-xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Desktop menu toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition-colors hidden lg:flex items-center justify-center cursor-pointer"
          title={sidebarCollapsed ? "Afficher le menu" : "Réduire le menu"}
        >
          <span className="material-symbols-outlined text-xl">
            {sidebarCollapsed ? "menu" : "menu_open"}
          </span>
        </button>

        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-xs text-white">
            <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
          </div>
          <div>
            <span className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">
              Algeria Job Summit
            </span>
            <span className="hidden sm:inline-block ml-2 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-black uppercase">
              Console Admin
            </span>
          </div>
        </Link>
      </div>

      {/* Current Section Title */}
      <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-700">
        <span className="text-slate-400">Section :</span>
        <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-900 font-extrabold">
          {activeTab === "approvals" && "Validation des Entreprises Recruteuses"}
          {activeTab === "training_centers" && "Gestion des Écoles & Centres de Formation"}
          {activeTab === "advertisements" && "Publicités & Sponsoring Écoles"}
          {activeTab === "jobs" && "Modération & Offres Publiées"}
          {activeTab === "candidates" && "Supervision Cvthèque Nationale"}
          {activeTab === "analytics" && "Statistiques & KPIs Sommet 2026"}
        </span>
      </div>

      {/* Right Section: Admin Profile Pill */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-blue-50 border border-blue-200 shrink-0 flex items-center justify-center text-blue-600">
            <span className="material-symbols-outlined text-base">admin_panel_settings</span>
          </div>
          <span className="text-xs font-bold text-slate-800 hidden sm:inline">
            {adminEmail || "Administrateur Sommet"}
          </span>
        </div>
      </div>
    </header>
  );
};
