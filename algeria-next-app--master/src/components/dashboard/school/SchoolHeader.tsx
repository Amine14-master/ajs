"use client";

import React from "react";

interface SchoolHeaderProps {
  profileName: string;
  profileType?: string;
  profileLocation?: string;
  setMobileMenuOpen: (open: boolean) => void;
  onOpenCourseModal: () => void;
  onOpenAdModal: () => void;
}

export default function SchoolHeader({
  profileName,
  profileType = "Établissement AJS",
  profileLocation = "Algérie",
  setMobileMenuOpen,
  onOpenCourseModal,
  onOpenAdModal,
}: SchoolHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-6 py-4 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"
          title="Menu"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div>
          <h1 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <span>{profileName}</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black border border-emerald-200">
              Agréé Officiel
            </span>
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            {profileType} • {profileLocation}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenCourseModal}
          className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          <span>Publier Formation</span>
        </button>
        <button
          onClick={onOpenAdModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#ed952b] to-amber-600 hover:brightness-105 text-white text-xs font-bold shadow-md shadow-amber-500/20 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-sm">campaign</span>
          <span>Lancer une Pub</span>
        </button>
      </div>
    </header>
  );
}
