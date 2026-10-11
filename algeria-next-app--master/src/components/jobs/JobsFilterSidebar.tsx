"use client";

import React from "react";
import Link from "next/link";
import { ALL_WILAYAS, ALL_CONTRACTS } from "./types";

interface JobsFilterSidebarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedWilaya: string;
  setSelectedWilaya: (wilaya: string) => void;
  selectedContract: string;
  setSelectedContract: (contract: string) => void;
}

export function JobsFilterSidebar({
  searchQuery,
  setSearchQuery,
  selectedWilaya,
  setSelectedWilaya,
  selectedContract,
  setSelectedContract,
}: JobsFilterSidebarProps) {
  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedWilaya !== "Toutes les wilayas" ||
    selectedContract !== "Tous les contrats";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedWilaya("Toutes les wilayas");
    setSelectedContract("Tous les contrats");
  };

  return (
    <aside className="w-full lg:w-72 shrink-0 space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-sky-100 shadow-[0_4px_20px_rgba(33,150,200,0.04)] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="font-outfit font-extrabold text-slate-900 text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-base text-[#2196c8]">
              tune
            </span>
            <span>Filtres de Recherche</span>
          </h3>
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="text-[11px] font-bold text-[#E8961E] hover:text-[#ea580c] cursor-pointer transition-colors"
            >
              Réinitialiser
            </button>
          )}
        </div>

        {/* Quick Contract Chips */}
        <div>
          <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-3">
            Type de Contrat
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_CONTRACTS.map((contract) => (
              <button
                key={contract}
                onClick={() => setSelectedContract(contract)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedContract === contract
                    ? "bg-[#2196c8] text-white shadow-xs shadow-cyan-600/30"
                    : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-sky-50/50 hover:border-sky-200"
                }`}
              >
                {contract}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Wilaya Filter */}
        <div>
          <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider mb-3">
            Wilayas Principales
          </label>
          <div className="space-y-1">
            {ALL_WILAYAS.slice(0, 7).map((wilaya) => (
              <button
                key={wilaya}
                onClick={() => setSelectedWilaya(wilaya)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedWilaya === wilaya
                    ? "bg-[#e0f5fc] text-[#14648e] border border-[#b8e8f9] font-bold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>{wilaya}</span>
                {selectedWilaya === wilaya && (
                  <span className="material-symbols-outlined text-sm text-[#2196c8]">check</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Recruteur (Luminous White-Blue Theme) */}
        <div className="pt-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-white via-sky-50/70 to-[#e0f5fc]/60 rounded-2xl p-4.5 text-slate-900 border border-sky-200/90 shadow-2xs">
            <span className="text-[10px] font-bold text-[#14648e] uppercase tracking-wider block mb-1">
              Espace Entreprise
            </span>
            <h4 className="font-outfit font-extrabold text-sm text-slate-900 leading-snug">
              Vous recrutez en Algérie ?
            </h4>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              Publiez vos offres en quelques clics et rencontrez vos futurs talents au salon.
            </p>
            <Link
              href="/auth/register?role=recruiter"
              className="inline-flex items-center gap-1.5 mt-3.5 px-4 py-2 rounded-xl bg-[#2196c8] hover:bg-[#14648e] text-white text-xs font-bold transition-all shadow-xs"
            >
              <span>Publier une offre</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
