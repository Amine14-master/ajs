"use client";

import Link from "next/link";
import { CandidateProfile, CandidateTab } from "./types";

interface CandidateSidebarProps {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeTab: CandidateTab;
  setActiveTab: (tab: CandidateTab) => void;
  profile: CandidateProfile;
  completenessPercentage: number;
  jobsCount: number;
  applicationsAndInvitationsCount: number;
  unreadNotificationsCount?: number;
  trainingsCount?: number;
  acceptedTrainingsCount?: number;
  onSignOut: () => void;
}

export default function CandidateSidebar({
  sidebarCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeTab,
  setActiveTab,
  profile,
  completenessPercentage,
  jobsCount,
  applicationsAndInvitationsCount,
  unreadNotificationsCount,
  trainingsCount,
  acceptedTrainingsCount,
  onSignOut,
}: CandidateSidebarProps) {
  const sidebarLinks = [
    {
      id: "offers" as CandidateTab,
      label: "Matching IA & Offres",
      icon: "work",
      badge: jobsCount,
      badgeColor: "bg-blue-50 text-blue-700 border border-blue-200",
    },
    {
      id: "applications" as CandidateTab,
      label: "Candidatures & Invitations",
      icon: "assignment_turned_in",
      badge: applicationsAndInvitationsCount,
      badgeColor: "bg-indigo-50 text-indigo-700 border border-indigo-200",
    },
    {
      id: "trainings" as CandidateTab,
      label: "Mes Formations",
      icon: "school",
      badge: acceptedTrainingsCount
        ? `${acceptedTrainingsCount} validée${acceptedTrainingsCount > 1 ? "s" : ""}`
        : trainingsCount,
      badgeColor: acceptedTrainingsCount
        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
        : "bg-teal-50 text-teal-700 border border-teal-200",
    },
    {
      id: "notifications" as CandidateTab,
      label: "Smart Alertes IA",
      icon: "notifications_active",
      badge: unreadNotificationsCount,
      badgeColor: "bg-amber-50 text-amber-700 border border-amber-200",
    },
    {
      id: "profile" as CandidateTab,
      label: "Mon Profil & CV",
      icon: "person",
    },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-slate-900/40 z-30 lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 bg-white/80 backdrop-blur-2xl text-slate-800 flex flex-col justify-between border-r border-slate-200/80 transition-all duration-300 shadow-[4px_0_30px_rgba(0,0,0,0.02)] ${
          sidebarCollapsed ? "w-20" : "w-72"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="overflow-y-auto overflow-x-hidden">
          {/* User Profile Progress Mini-Card */}
          {!sidebarCollapsed ? (
            <div className="p-4 mx-3 my-3 bg-gradient-to-br from-white/90 via-slate-50/80 to-blue-50/50 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-[#ed952b] shrink-0 shadow-md shadow-blue-500/20">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                    {profile.photoUrl ? (
                      <img
                        src={profile.photoUrl}
                        alt="Profil"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-black text-blue-600 text-base">
                        {profile.firstName ? profile.firstName[0] : "C"}
                      </span>
                    )}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
                </div>
                <div className="overflow-hidden min-w-0 flex-1">
                  <h4 className="font-extrabold text-slate-900 text-sm truncate">
                    {profile.firstName} {profile.lastName}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate flex items-center gap-1">
                    <span className="material-symbols-outlined text-[12px] text-blue-500">work</span>
                    {profile.title || "Talent Algérie"}
                  </p>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                      <span>Force du Profil</span>
                      <span className={completenessPercentage >= 80 ? "text-emerald-600" : "text-[#ed952b]"}>
                        {completenessPercentage}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-[#ed952b] transition-all duration-500 rounded-full"
                        style={{ width: `${completenessPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4 flex justify-center">
              <div className="w-11 h-11 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 to-[#ed952b] shadow-md shadow-blue-500/20">
                <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                  {profile.photoUrl ? (
                    <img src={profile.photoUrl} alt="Profil" className="w-full h-full object-cover" />
                  ) : (
                    <span className="font-black text-blue-600 text-sm">
                      {profile.firstName ? profile.firstName[0] : "C"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Items */}
          <div className="px-3 space-y-1.5 mt-1">
            {!sidebarCollapsed && (
              <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Navigation Candidat
              </div>
            )}
            {sidebarLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center rounded-2xl text-xs font-bold transition-all duration-200 group ${
                    sidebarCollapsed ? "justify-center p-3" : "justify-between px-4 py-3.5"
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 font-extrabold scale-[1.01]"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                  title={sidebarCollapsed ? link.label : undefined}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`material-symbols-outlined text-xl transition-transform group-hover:scale-110 ${
                        isActive ? "text-white" : "text-slate-500 group-hover:text-blue-600"
                      }`}
                    >
                      {link.icon}
                    </span>
                    {!sidebarCollapsed && <span>{link.label}</span>}
                  </div>
                  {!sidebarCollapsed && link.badge !== undefined && (
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-black transition-all ${
                        isActive
                          ? "bg-white/20 text-white backdrop-blur-sm"
                          : link.badgeColor || "bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mini Coach Rakiza IA helper box */}
          {!sidebarCollapsed && (
            <div className="p-3.5 mx-3 my-4 bg-gradient-to-br from-indigo-50/90 via-blue-50/60 to-amber-50/50 rounded-2xl border border-indigo-100/80 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-xs">smart_toy</span>
                </div>
                <span className="text-[11px] font-black text-slate-900">Coach Rakiza IA</span>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-600 text-[9px] font-extrabold rounded-full">
                  Actif
                </span>
              </div>
              <p className="text-[10px] text-slate-600 leading-snug">
                Posez vos questions sur vos candidatures ou demandez une simulation d&apos;entretien via la bulle en bas à droite.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-200/80 space-y-1.5">
          <Link
            href="/"
            className={`w-full flex items-center rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-2.5 px-4 py-2.5"
            }`}
            title={sidebarCollapsed ? "Retour au portail" : undefined}
          >
            <span className="material-symbols-outlined text-lg text-slate-500">public</span>
            {!sidebarCollapsed && <span>Portail Sommet</span>}
          </Link>
          <button
            onClick={onSignOut}
            className={`w-full flex items-center rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50/80 transition-colors ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-2.5 px-4 py-2.5"
            }`}
            title={sidebarCollapsed ? "Déconnexion" : undefined}
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            {!sidebarCollapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
