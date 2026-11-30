"use client";

import React, { useState, useMemo } from "react";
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
  const [wilayaSearch, setWilayaSearch] = useState("");

  const hasActiveFilters =
    Boolean(searchQuery) ||
    selectedWilaya !== "Toutes les wilayas" ||
    selectedContract !== "Tous les contrats";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedWilaya("Toutes les wilayas");
    setSelectedContract("Tous les contrats");
    setWilayaSearch("");
  };

  const filteredWilayas = useMemo(() => {
    if (!wilayaSearch.trim()) return ALL_WILAYAS;
    const q = wilayaSearch.toLowerCase().trim();
    return ALL_WILAYAS.filter(
      (w) => w === "Toutes les wilayas" || w.toLowerCase().includes(q)
    );
  }, [wilayaSearch]);

  const quickSectors = [
    { label: "Tech & Dev", query: "Informatique" },
    { label: "Finance & Audit", query: "Finance" },
    { label: "Énergie & Pétrole", query: "Forage" },
    { label: "BTP & Chantier", query: "BTP" },
    { label: "Santé & Pharma", query: "Pharma" },
    { label: "Télécoms", query: "Télécom" },
    { label: "Supply Chain", query: "Logistique" },
  ];

  return (
    <aside className="w-full lg:w-80 shrink-0 space-y-6">
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_4px_24px_rgba(33,150,200,0.06)] space-y-6 sticky top-20">
        {/* Header with Title and Reset */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <h3 className="font-outfit font-black text-[#0f172a] text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-lg text-[#f97316]">
              tune
            </span>
            <span>Filtres de Recherche</span>
          </h3>
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="text-xs font-bold text-[#ea580c] hover:text-[#c2410c] cursor-pointer transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">restart_alt</span>
              <span>Réinitialiser</span>
            </button>
          )}
        </div>

        {/* Quick Contract Chips */}
        <div>
          <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-2.5">
            Type de Contrat
          </label>
          <div className="flex flex-wrap gap-1.5">
            {ALL_CONTRACTS.map((contract) => (
              <button
                key={contract}
                onClick={() => setSelectedContract(contract)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedContract === contract
                    ? "bg-[#2196c8] text-white shadow-2xs"
                    : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-[#eef8fc] hover:border-[#2196c8]/40"
                }`}
              >
                {contract}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Sector Tags */}
        <div>
          <label className="block text-[11px] font-black text-slate-600 uppercase tracking-wider mb-2.5">
            Secteurs & Métiers Populaires
          </label>
          <div className="flex flex-wrap gap-1.5">
            {quickSectors.map((sec) => {
              const isActive = searchQuery.toLowerCase().includes(sec.query.toLowerCase());
              return (
                <button
                  key={sec.label}
                  type="button"
                  onClick={() => setSearchQuery(isActive ? "" : sec.query)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "bg-[#f97316] text-white border-[#f97316] shadow-2xs"
                      : "bg-slate-50 text-slate-600 border-slate-200/70 hover:bg-[#fff7ed] hover:text-[#c2410c] hover:border-[#fed7aa]"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Wilayas Filter with Mini Search & Full Scrollable List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-black text-slate-600 uppercase tracking-wider">
              Wilayas d&apos;Algérie (58)
            </label>
            <span className="text-[10px] font-bold text-[#2196c8]">
              {filteredWilayas.length} choix
            </span>
          </div>

          <div className="relative mb-2">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              value={wilayaSearch}
              onChange={(e) => setWilayaSearch(e.target.value)}
              placeholder="Chercher une wilaya (ex: 16, Oran, Sétif...)"
              className="w-full pl-8 pr-7 py-1.5 border border-slate-200 rounded-xl text-xs font-medium focus:border-[#2196c8] focus:outline-none bg-slate-50 focus:bg-white transition-all"
            />
            {wilayaSearch && (
              <button
                type="button"
                onClick={() => setWilayaSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          <div className="max-h-60 overflow-y-auto pr-1 space-y-1 scrollbar-thin border border-slate-100 rounded-xl p-1 bg-slate-50/50">
            {filteredWilayas.map((wilaya) => {
              const isSelected = selectedWilaya === wilaya;
              return (
                <button
                  key={wilaya}
                  type="button"
                  onClick={() => setSelectedWilaya(wilaya)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all cursor-pointer text-left ${
                    isSelected
                      ? "bg-[#2196c8] text-white font-extrabold shadow-2xs"
                      : "text-slate-700 hover:bg-white hover:text-[#2196c8] font-medium"
                  }`}
                >
                  <span className="truncate">{wilaya}</span>
                  {isSelected && (
                    <span className="material-symbols-outlined text-sm shrink-0 ml-1">
                      check
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA Recruteur */}
        <div className="pt-3 border-t border-slate-100">
          <div className="bg-gradient-to-br from-[#fff7ed] via-white to-[#eef8fc] rounded-2xl p-4 text-[#0f172a] border border-[#fed7aa] shadow-2xs">
            <span className="text-[10px] font-black text-[#f97316] uppercase tracking-wider block mb-1">
              Espace Entreprise
            </span>
            <h4 className="font-outfit font-black text-xs sm:text-sm text-[#0f172a] leading-snug">
              Vous recrutez en Algérie ?
            </h4>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              Publiez vos offres en ligne et recevez rapidement des candidatures ciblées par l&apos;IA.
            </p>
            <Link
              href="/auth/register?role=recruiter"
              className="inline-flex items-center gap-1.5 mt-3 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white text-xs font-extrabold transition-all shadow-xs"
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
