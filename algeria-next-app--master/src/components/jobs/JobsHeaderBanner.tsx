"use client";

import React from "react";
import SearchAutocomplete from "@/components/SearchAutocomplete";
import { ALL_WILAYAS, ALL_CONTRACTS, Job } from "./types";
import { useLanguage } from "@/context/LanguageContext";

interface JobsHeaderBannerProps {
  jobsCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedWilaya: string;
  setSelectedWilaya: (wilaya: string) => void;
  selectedContract: string;
  setSelectedContract: (contract: string) => void;
  jobs: Job[];
}

export function JobsHeaderBanner({
  jobsCount,
  searchQuery,
  setSearchQuery,
  selectedWilaya,
  setSelectedWilaya,
  selectedContract,
  setSelectedContract,
  jobs,
}: JobsHeaderBannerProps) {
  const { t, isRtl } = useLanguage();

  const hasFilters =
    Boolean(searchQuery) ||
    selectedWilaya !== "Toutes les wilayas" ||
    selectedContract !== "Tous les contrats";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedWilaya("Toutes les wilayas");
    setSelectedContract("Tous les contrats");
  };

  const quickFilters = [
    { label: "Alger", active: selectedWilaya === "16 - Alger", action: () => setSelectedWilaya("16 - Alger") },
    { label: "Oran", active: selectedWilaya === "31 - Oran", action: () => setSelectedWilaya("31 - Oran") },
    { label: "Constantine", active: selectedWilaya === "25 - Constantine", action: () => setSelectedWilaya("25 - Constantine") },
    { label: "Ouargla", active: selectedWilaya === "30 - Ouargla", action: () => setSelectedWilaya("30 - Ouargla") },
    { label: "Béjaïa", active: selectedWilaya === "06 - Béjaïa", action: () => setSelectedWilaya("06 - Béjaïa") },
    { label: "Télétravail", active: selectedWilaya === "Remote", action: () => setSelectedWilaya("Remote") },
    { label: "CDI", active: selectedContract === "CDI", action: () => setSelectedContract("CDI") },
    { label: "Stage", active: selectedContract === "Stage", action: () => setSelectedContract("Stage") },
    { label: "Freelance", active: selectedContract === "Freelance", action: () => setSelectedContract("Freelance") },
    { label: "IT & Tech", active: searchQuery === "Informatique", action: () => setSearchQuery("Informatique") },
    { label: "Finance", active: searchQuery === "Finance", action: () => setSearchQuery("Finance") },
  ];

  return (
    <section
      className="relative w-full bg-gradient-to-b from-[#eef8fc] via-[#f6fbfe] to-white border-b border-slate-200/80 text-[#0f172a] pt-8 pb-10 sm:pt-10 sm:pb-12 px-4 sm:px-6 z-40"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-10 left-1/4 w-[500px] h-[250px] bg-[#2196c8]/10 rounded-full blur-[100px]" />
        <div className="absolute top-5 right-10 w-[350px] h-[350px] bg-[#f97316]/10 rounded-full blur-[90px]" />
      </div>

      <div className="max-w-[1280px] mx-auto relative z-40 text-center flex flex-col items-center">
        {/* Top Mini Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#fed7aa] text-xs font-bold text-[#14648e] mb-3 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#f97316] animate-ping" />
          <span>{isRtl ? "بوابة التوظيف وعروض العمل في الجزائر" : "Portail National de l'Emploi • Algérie"}</span>
          <span className="bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa] px-2.5 py-0.5 rounded-full text-[11px] font-black">
            {jobsCount} {isRtl ? "عرض عمل متاح" : "offres actives"}
          </span>
        </div>

        {/* Compact Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight font-outfit mb-2">
          {isRtl ? "استكشف أحدث عروض العمل في الجزائر" : "Explorez les Offres d'Emploi en Algérie"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 font-normal max-w-2xl leading-relaxed mb-6">
          {isRtl
            ? "اعثر بنقرات قليلة على الوظيفة المثالية لدى كبرى الشركات التي توظف عبر 58 ولاية."
            : "Trouvez facilement le poste qui vous correspond parmi les entreprises qui recrutent dans les 58 wilayas."}
        </p>

        {/* ELEVATED SEARCH BAR */}
        <div className="w-full max-w-4xl bg-white p-2 sm:p-2.5 rounded-2xl shadow-[0_12px_36px_rgba(33,150,200,0.12)] flex flex-col md:flex-row items-center gap-2 border border-slate-200/90 relative z-50">
          <div className="flex-1 w-full relative z-50">
            <SearchAutocomplete
              value={searchQuery}
              onChange={setSearchQuery}
              onSelectSuggestion={(item) => {
                setSearchQuery(item.text);
              }}
              jobs={jobs}
              filterType="job"
              placeholder={t("searchPlaceholder")}
              inputClassName="bg-slate-50 hover:bg-[#eef8fc]/70 focus:bg-white text-[#0f172a] text-xs sm:text-sm border-slate-200/80"
            />
          </div>

          <div className="w-full md:w-auto flex items-center gap-1.5 border-t md:border-t-0 md:border-l border-slate-100 pt-2 md:pt-0 md:pl-2 shrink-0">
            <span className="material-symbols-outlined text-[#f97316] text-base hidden sm:inline shrink-0">
              location_on
            </span>
            <select
              value={selectedWilaya}
              onChange={(e) => setSelectedWilaya(e.target.value)}
              className="w-full md:w-44 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200/80 rounded-xl focus:outline-hidden focus:border-[#2196c8] cursor-pointer py-2.5 px-2.5 transition-colors"
            >
              {ALL_WILAYAS.map((wil) => (
                <option key={wil} value={wil}>
                  {wil}
                </option>
              ))}
            </select>
          </div>

          <div className="w-full md:w-auto flex items-center gap-1.5 border-t md:border-t-0 md:border-l border-slate-100 pt-2 md:pt-0 md:pl-2 shrink-0">
            <span className="material-symbols-outlined text-[#2196c8] text-base hidden sm:inline shrink-0">
              work_outline
            </span>
            <select
              value={selectedContract}
              onChange={(e) => setSelectedContract(e.target.value)}
              className="w-full md:w-36 text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 focus:bg-white border border-slate-200/80 rounded-xl focus:outline-hidden focus:border-[#2196c8] cursor-pointer py-2.5 px-2.5 transition-colors"
            >
              {ALL_CONTRACTS.map((cnt) => (
                <option key={cnt} value={cnt}>
                  {cnt}
                </option>
              ))}
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={handleReset}
              className="px-3 py-2 text-xs font-bold text-[#c2410c] bg-[#fff7ed] hover:bg-[#ffedd5] border border-[#fed7aa] rounded-xl transition-colors cursor-pointer flex items-center gap-1 shrink-0"
              title={t("clearFilters")}
            >
              <span className="material-symbols-outlined text-sm">close</span>
              <span className="hidden sm:inline">{t("clearFilters")}</span>
            </button>
          )}
        </div>

        {/* Quick Filter Tags */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-4 text-xs relative z-30">
          <span className="text-[#c2410c] font-bold mr-1 text-[11px]">{t("quickFiltersLabel")}</span>
          {quickFilters.map((qf, i) => (
            <button
              key={i}
              type="button"
              onClick={qf.action}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer shadow-2xs hover:scale-105 active:scale-95 border ${
                qf.active
                  ? "bg-[#f97316] text-white border-[#f97316]"
                  : "bg-white hover:bg-[#fff7ed] text-slate-600 hover:text-[#c2410c] border-slate-200 hover:border-[#fed7aa]"
              }`}
            >
              {qf.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
