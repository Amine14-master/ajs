"use client";

import React from "react";
import Link from "next/link";
import { CompanyProfile, RecruiterTab } from "./types";

interface SidebarLink {
  id: RecruiterTab;
  label: string;
  icon: string;
  badge?: number | string;
  badgeColor?: string;
}

interface RecruiterSidebarProps {
  company: CompanyProfile | null;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeTab: RecruiterTab;
  setActiveTab: (tab: RecruiterTab) => void;
  sidebarLinks: SidebarLink[];
  onSignOut: () => void;
  onOpenPostJobModal?: () => void;
}

export const RecruiterSidebar: React.FC<RecruiterSidebarProps> = ({
  company,
  sidebarCollapsed,
  mobileMenuOpen,
  setMobileMenuOpen,
  activeTab,
  setActiveTab,
  sidebarLinks,
  onSignOut,
  onOpenPostJobModal,
}) => {
  const isApproved = company?.status === "approved";
  const isPending = company?.status === "pending";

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
        className={`fixed top-16 left-0 bottom-0 z-40 bg-white/85 backdrop-blur-2xl text-slate-800 flex flex-col justify-between border-r border-slate-200/80 transition-all duration-300 shadow-[4px_0_30px_rgba(0,0,0,0.02)] ${
          sidebarCollapsed ? "w-20" : "w-72"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="overflow-y-auto overflow-x-hidden flex-1 py-1">
          {/* Recruiter Profile Card */}
          {!sidebarCollapsed ? (
            <div className="p-4 mx-3 my-3 bg-gradient-to-br from-white/95 via-slate-50/90 to-blue-50/40 rounded-2xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shrink-0 shadow-md shadow-blue-500/15">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center p-1">
                    {company?.logoUrl ? (
                      <img
                        src={company.logoUrl}
                        alt="logo"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="font-black text-blue-600 text-lg">
                        {(company?.companyName || "Entreprise").charAt(0)}
                      </span>
                    )}
                  </div>
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-2 border-white rounded-full ${
                      isApproved
                        ? "bg-emerald-500"
                        : isPending
                        ? "bg-amber-500"
                        : "bg-slate-400"
                    }`}
                    title={
                      isApproved
                        ? "Compte validé"
                        : isPending
                        ? "En attente de validation"
                        : "Statut entreprise"
                    }
                  />
                </div>
                <div className="overflow-hidden min-w-0 flex-1">
                  <h4 className="font-extrabold text-slate-900 text-sm truncate">
                    {company?.companyName || "Entreprise"}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-500 truncate flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[13px] text-blue-500">
                      location_on
                    </span>
                    <span>{company?.location || "Algérie"}</span>
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {isApproved ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="material-symbols-outlined text-[11px]">verified</span>
                        <span>Vérifié</span>
                      </span>
                    ) : isPending ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200">
                        <span className="material-symbols-outlined text-[11px]">hourglass_top</span>
                        <span>En attente</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-600 border border-slate-200">
                        <span>Recruteur Pro</span>
                      </span>
                    )}
                    {company?.sector && (
                      <span className="text-[10px] font-semibold text-slate-500 truncate max-w-[85px]">
                        • {company.sector}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4 flex justify-center">
              <div className="w-11 h-11 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shadow-md shadow-blue-500/15">
                <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center p-1">
                  {company?.logoUrl ? (
                    <img
                      src={company.logoUrl}
                      alt="logo"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="font-black text-blue-600 text-sm">
                      {(company?.companyName || "Entreprise").charAt(0)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <div className="px-3 space-y-1.5 mt-2">
            {!sidebarCollapsed && (
              <div className="px-3 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Menu Recruteur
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
                  className={`w-full flex items-center rounded-2xl text-xs font-bold transition-all duration-200 group cursor-pointer ${
                    sidebarCollapsed ? "justify-center p-3" : "justify-between px-4 py-3.5"
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white shadow-lg shadow-blue-500/25 font-extrabold scale-[1.01]"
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
                          : link.badgeColor ||
                            "bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600"
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Action Button for Expanded Sidebar */}
          {!sidebarCollapsed && onOpenPostJobModal && (
            <div className="px-3 mt-4">
              <button
                onClick={() => {
                  onOpenPostJobModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-3 rounded-2xl bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-black shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">add_circle</span>
                <span>+ Publier une Offre</span>
              </button>
            </div>
          )}

          {/* AI Matching Feature Spotlight Box */}
          {!sidebarCollapsed && (
            <div className="p-3.5 mx-3 my-4 bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-amber-50/40 rounded-2xl border border-blue-100/80 shadow-xs">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-xs">auto_awesome</span>
                </div>
                <span className="text-[11px] font-black text-slate-900">Matching IA Talents</span>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-700 text-[9px] font-extrabold rounded-full border border-emerald-200/60">
                  Actif
                </span>
              </div>
              <p className="text-[10px] text-slate-600 leading-snug">
                Le moteur IA calcule la compatibilité automatique de chaque candidat avec vos exigences de poste.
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
            title={sidebarCollapsed ? "Portail Emploi" : undefined}
          >
            <span className="material-symbols-outlined text-lg text-[#f97316]">public</span>
            {!sidebarCollapsed && <span>Portail Emploi</span>}
          </Link>
          <button
            onClick={onSignOut}
            className={`w-full flex items-center rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50/80 transition-colors cursor-pointer ${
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
};
