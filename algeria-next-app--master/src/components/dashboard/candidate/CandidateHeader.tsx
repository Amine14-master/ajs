"use client";

import Link from "next/link";
import { CandidateProfile, CandidateTab } from "./types";
import { BrandLogo } from "@/components/BrandLogo";

interface CandidateHeaderProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  activeTab: CandidateTab;
  profile: CandidateProfile;
  onOpenEditModal: () => void;
}

export default function CandidateHeader({
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  activeTab,
  profile,
  onOpenEditModal,
}: CandidateHeaderProps) {
  return (
    <header className="fixed top-0 inset-x-0 h-16 z-50 bg-white/80 backdrop-blur-2xl border-b border-slate-200/70 flex items-center justify-between px-4 sm:px-6 shadow-[0_4px_25px_rgba(0,0,0,0.03)]">
      {/* Left Section: Sidebar Toggle + Brand */}
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl border border-slate-200/80 bg-white/80 hover:bg-slate-100 text-slate-700 transition-colors flex lg:hidden items-center justify-center shadow-xs"
          title="Menu"
        >
          <span className="material-symbols-outlined text-xl">
            {mobileMenuOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Desktop menu toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="p-2 rounded-xl border border-slate-200/80 bg-white/80 hover:bg-slate-100 text-slate-700 transition-colors hidden lg:flex items-center justify-center shadow-xs"
          title={sidebarCollapsed ? "Afficher le menu" : "Réduire le menu"}
        >
          <span className="material-symbols-outlined text-xl">
            {sidebarCollapsed ? "menu" : "menu_open"}
          </span>
        </button>

        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="hidden sm:block">
            <BrandLogo />
          </div>
          <div className="sm:hidden">
            <BrandLogo compact />
          </div>
          <span className="px-2 py-0.5 rounded-md bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa] text-[10px] font-black uppercase tracking-wider">
            Candidat
          </span>
        </Link>
      </div>

      {/* Current Tab Page Title Indicator */}
      <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-700">
        <span className="px-3 py-1 rounded-full bg-slate-100/90 border border-slate-200/80 text-slate-800 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm text-blue-600">
            {activeTab === "offers" && "auto_awesome"}
            {activeTab === "applications" && "assignment_turned_in"}
            {activeTab === "trainings" && "school"}
            {activeTab === "notifications" && "notifications_active"}
            {activeTab === "profile" && "badge"}
          </span>
          <span>
            {activeTab === "offers" && "Matching IA & Offres d'Emploi"}
            {activeTab === "applications" && "Mes Candidatures & Invitations Directes"}
            {activeTab === "trainings" && "Mes Formations & Inscriptions Certifiantes"}
            {activeTab === "notifications" && "Smart Alertes IA & Activité"}
            {activeTab === "profile" && "Mon Profil & CV Numérique"}
          </span>
        </span>
      </div>

      {/* Right Section: Edit Action & User Pill */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenEditModal}
          className="border border-slate-200/80 bg-white/90 hover:bg-slate-50 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 hover:border-blue-400"
        >
          <span className="material-symbols-outlined text-sm text-[#ed952b]">edit</span>
          <span className="hidden sm:inline">Modifier mon Profil</span>
        </button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200/80">
          <div className="relative w-9 h-9 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-[#ed952b] shrink-0 shadow-xs">
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
              {profile.photoUrl ? (
                <img src={profile.photoUrl} alt="avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-black text-blue-600">
                  {profile.firstName ? profile.firstName[0] : "C"}
                </span>
              )}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
          </div>
          <div className="hidden lg:block text-left">
            <span className="text-xs font-black text-slate-900 block leading-tight">
              {profile.firstName} {profile.lastName}
            </span>
            <span className="text-[10px] font-semibold text-slate-500 block leading-tight">
              {profile.title || "Talent Algérien"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
