"use client";

import React from "react";
import Link from "next/link";
import { AdminTab } from "./types";

interface SidebarLink {
  id: AdminTab;
  label: string;
  icon: string;
  badge?: number | string;
  badgeColor?: string;
}

interface AdminSidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  userEmail?: string | null;
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  sidebarLinks: SidebarLink[];
  onSignOut: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  sidebarCollapsed,
  userEmail,
  activeTab,
  setActiveTab,
  sidebarLinks,
  onSignOut,
}) => {
  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 bg-slate-900/50 z-30 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed top-16 left-0 bottom-0 z-40 bg-white/95 backdrop-blur-xl text-slate-700 flex flex-col justify-between border-r border-slate-200/90 transition-all duration-300 shadow-[2px_0_12px_rgba(0,0,0,0.03)] ${
          sidebarCollapsed ? "w-20" : "w-72"
        } ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div>
          {/* Admin Sidebar Profile Card */}
          {!sidebarCollapsed ? (
            <div className="p-4 mx-4 my-4 bg-slate-50/80 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 font-extrabold flex items-center justify-center text-lg shrink-0 shadow-xs">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-extrabold text-slate-900 text-xs truncate">
                    Console Centrale
                  </h4>
                  <p className="text-[11px] text-slate-500 truncate">
                    {userEmail || "Admin Plateforme"}
                  </p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black uppercase">
                    ✔ Super Admin
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4 flex justify-center">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center text-lg shadow-xs">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <div className="px-3 space-y-1 mt-2">
            {!sidebarCollapsed && (
              <div className="px-3 pb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                Navigation Admin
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
                  className={`w-full flex items-center rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                    sidebarCollapsed ? "justify-center p-3" : "justify-between px-3.5 py-3"
                  } ${
                    isActive
                      ? "bg-blue-600 text-white font-extrabold shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                  title={sidebarCollapsed ? link.label : undefined}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`material-symbols-outlined text-xl transition-transform ${
                        isActive ? "text-white" : "text-slate-500"
                      }`}
                    >
                      {link.icon}
                    </span>
                    {!sidebarCollapsed && <span>{link.label}</span>}
                  </div>
                  {!sidebarCollapsed && link.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        isActive ? "bg-white/20 text-white" : (link.badgeColor || "bg-slate-100 text-slate-700")
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-100 space-y-1.5">
          <Link
            href="/"
            className={`w-full flex items-center rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-2.5 px-3.5 py-2.5"
            }`}
            title={sidebarCollapsed ? "Retour à l'accueil" : undefined}
          >
            <span className="material-symbols-outlined text-lg">home</span>
            {!sidebarCollapsed && <span>Accueil</span>}
          </Link>
          <button
            onClick={onSignOut}
            className={`w-full flex items-center rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer ${
              sidebarCollapsed ? "justify-center p-2.5" : "gap-2 px-3.5 py-2.5"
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
