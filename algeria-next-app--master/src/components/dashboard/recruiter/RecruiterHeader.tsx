"use client";

import React from "react";
import Link from "next/link";
import { RecruiterTab } from "./types";

interface RecruiterHeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  activeTab: RecruiterTab;
  onOpenEditModal: () => void;
  onOpenPostJobModal: () => void;
}

export const RecruiterHeader: React.FC<RecruiterHeaderProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  activeTab,
  onOpenEditModal,
  onOpenPostJobModal,
}) => {
  return (
    <header className="fixed top-0 inset-x-0 h-16 z-50 bg-white/85 backdrop-blur-2xl border-b border-slate-200/80 flex items-center justify-between px-4 sm:px-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all">
      {/* Left Section: Sidebar Toggle + Brand */}
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 transition-colors flex lg:hidden items-center justify-center cursor-pointer shadow-xs"
          title="Menu"
        >
          <span className="material-symbols-outlined text-xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Desktop menu toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-700 transition-colors hidden lg:flex items-center justify-center cursor-pointer shadow-xs"
          title={sidebarCollapsed ? "Afficher le menu" : "Réduire le menu"}
        >
          <span className="material-symbols-outlined text-xl">
            {sidebarCollapsed ? "menu" : "menu_open"}
          </span>
        </button>

        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shadow-md shadow-blue-500/15 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-base">business_center</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">
                Algeria Job Summit
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200/60 text-[10px] font-black uppercase tracking-wider">
                Espace Recruteur
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Current Tab Title Pill */}
      <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/80 text-xs font-bold text-slate-700 shadow-xs">
        <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
        <span className="text-slate-400 font-semibold">Section :</span>
        <span className="text-slate-900 font-extrabold">
          {activeTab === "dashboard" && "Vue d'ensemble & KPIs"}
          {activeTab === "postings" && "Offres d'Emploi Actives"}
          {activeTab === "candidates" && "Gestion Complète des Candidats"}
          {activeTab === "cvtheque" && "Cvthèque Nationale & Moteur IA"}
          {activeTab === "notifications" && "Smart Alertes IA"}
          {activeTab === "profile" && "Profil Entreprise & Identité"}
        </span>
      </div>

      {/* Right Section: Edit Profile/Logo + Publish Button */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          onClick={onOpenEditModal}
          className="border border-slate-200/90 bg-white/90 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer hover:border-slate-300"
        >
          <span className="material-symbols-outlined text-base text-slate-500">settings</span>
          <span className="hidden sm:inline">Modifier Profil & Logo</span>
        </button>

        <button
          onClick={onOpenPostJobModal}
          className="bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white px-4 py-2 rounded-xl text-xs font-black transition-all shadow-md shadow-amber-500/20 active:scale-95 flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          <span className="hidden sm:inline">Publier une offre</span>
        </button>
      </div>
    </header>
  );
};
