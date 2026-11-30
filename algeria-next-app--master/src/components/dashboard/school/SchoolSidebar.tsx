"use client";

import React from "react";
import Link from "next/link";
import { SchoolTab } from "./types";

interface SchoolSidebarProps {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (val: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (val: boolean) => void;
  activeTab: SchoolTab;
  setActiveTab: (tab: SchoolTab) => void;
  profileName: string;
  profileLogoUrl: string;
  pendingRequestsCount: number;
  coursesCount: number;
  approvedAdsCount: number;
  onSignOut: () => void;
}

export default function SchoolSidebar({
  sidebarCollapsed,
  setSidebarCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeTab,
  setActiveTab,
  profileName,
  profileLogoUrl,
  pendingRequestsCount,
  coursesCount,
  approvedAdsCount,
  onSignOut,
}: SchoolSidebarProps) {
  const sidebarLinks = [
    { id: "overview" as SchoolTab, label: "Tableau de Bord", icon: "dashboard", badge: undefined },
    {
      id: "requests" as SchoolTab,
      label: "Demandes Candidats",
      icon: "school",
      badge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
      badgeColor: "bg-amber-500 text-white",
    },
    {
      id: "courses" as SchoolTab,
      label: "Gestion Formations",
      icon: "menu_book",
      badge: coursesCount,
      badgeColor: "bg-blue-600 text-white",
    },
    {
      id: "advertising" as SchoolTab,
      label: "Publicités & Sponsoring",
      icon: "campaign",
      badge: approvedAdsCount > 0 ? `${approvedAdsCount} active(s)` : undefined,
      badgeColor: "bg-emerald-600 text-white",
    },
    { id: "profile" as SchoolTab, label: "Profil & Identité École", icon: "badge", badge: undefined },
  ];

  return (
    <>
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 bg-white/95 backdrop-blur-2xl text-slate-700 border-r border-slate-200/90 flex flex-col justify-between transition-all duration-300 shadow-[2px_0_12px_rgba(0,0,0,0.03)] ${
          sidebarCollapsed ? "w-20" : "w-72"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div>
          {/* Logo & School Identity Branding */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            {!sidebarCollapsed ? (
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] p-0.5 shrink-0 shadow-md shadow-blue-500/15">
                  <div className="w-full h-full bg-white rounded-[14px] overflow-hidden flex items-center justify-center">
                    {profileLogoUrl ? (
                      <img src={profileLogoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <span className="material-symbols-outlined text-xl text-[#ed952b]">domain</span>
                    )}
                  </div>
                </div>
                <div className="overflow-hidden">
                  <h3 className="font-extrabold text-sm text-slate-900 truncate">{profileName || "Centre AJS"}</h3>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#ed952b] block truncate">
                    Espace Établissement Pro
                  </span>
                </div>
              </div>
            ) : (
              <div className="w-10 h-10 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-lg text-[#ed952b]">domain</span>
              </div>
            )}

            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:flex w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 items-center justify-center transition-colors"
              title={sidebarCollapsed ? "Agrandir" : "Réduire"}
            >
              <span className="material-symbols-outlined text-base">
                {sidebarCollapsed ? "chevron_right" : "chevron_left"}
              </span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-1.5 mt-3">
            {!sidebarCollapsed && (
              <div className="px-3 pb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Administration Établissement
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
                  className={`w-full flex items-center rounded-2xl text-xs font-bold transition-all duration-200 ${
                    sidebarCollapsed ? "justify-center p-3" : "justify-between px-4 py-3.5"
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 font-extrabold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                  title={sidebarCollapsed ? link.label : undefined}
                >
                  <div className="flex items-center gap-3">
                    <span className={`material-symbols-outlined text-xl ${isActive ? "text-white" : "text-slate-500"}`}>
                      {link.icon}
                    </span>
                    {!sidebarCollapsed && <span>{link.label}</span>}
                  </div>
                  {!sidebarCollapsed && link.badge !== undefined && (
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${link.badgeColor || "bg-slate-200 text-slate-700"}`}>
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-100 space-y-1.5">
          <Link
            href="/"
            className={`w-full flex items-center rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
            }`}
          >
            <span className="material-symbols-outlined text-lg text-[#f97316]">public</span>
            {!sidebarCollapsed && <span>Portail Emploi</span>}
          </Link>
          <button
            onClick={onSignOut}
            className={`w-full flex items-center rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-3 px-3.5 py-2.5"
            }`}
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            {!sidebarCollapsed && <span>Déconnexion</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
