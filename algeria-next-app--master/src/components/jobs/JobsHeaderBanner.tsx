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
    { label: "Alger", action: () => setSelectedWilaya("16 - Alger") },
    { label: "Oran", action: () => setSelectedWilaya("31 - Oran") },
    { label: "Constantine", action: () => setSelectedWilaya("25 - Constantine") },
    { label: "Télétravail / Remote", action: () => setSelectedWilaya("Remote") },
    { label: "CDI", action: () => setSelectedContract("CDI") },
    { label: "Stage", action: () => setSelectedContract("Stage") },
    { label: "Commercial", action: () => setSearchQuery("Commercial") },
    { label: "Informatique", action: () => setSearchQuery("Informatique") },
  ];

  return (
    <section className="relative w-full bg-gradient-to-b from-[#eef7fd] via-[#f5faff] to-white border-b border-sky-100/90 text-slate-900 pt-7 pb-8 sm:pt-8 sm:pb-9 px-4 sm:px-6 z-30 overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      {/* Soft Ambient Light Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 left-1/4 w-[500px] h-[250px] bg-[#2196c8]/10 rounded-full blur-[100px]" />
        <div className="absolute top-5 right-10 w-[350px] h-[350px] bg-[#E8961E]/8 rounded-full blur-[90px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(33,150,200,0.05)_1px,transparent_1px)] [background-size:20px_20px] opacity-70" />
      </div>

      <div className="max-w-[1280px] mx-auto relative z-40 text-center flex flex-col items-center">
        {/* Top Mini Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-sky-200/90 text-[11px] font-bold text-[#14648e] mb-3 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8961E] animate-ping" />
          <span>{isRtl ? "المنصة والصالون الوطني للتشغيل بالجزائر" : "Plateforme & Sommet de l'Emploi Algérie"}</span>
          <span className="bg-sky-100 text-[#14648e] px-2 py-0.5 rounded-full text-[10px] font-black">
            {jobsCount} {isRtl ? "عرض عمل متاح" : "offres actives"}
          </span>
        </div>

        {/* Compact Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-outfit mb-2">
          {isRtl ? "استكشف أحدث عروض العمل والتوظيف في الجزائر" : "Explorez les Opportunités de Recrutement en Algérie"}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 font-normal max-w-2xl leading-relaxed mb-6">
          {isRtl
            ? "اعثر بنقرات قليلة على الوظيفة المثالية لدى كبرى الشركات المشاركة في الصالون والتي توظف عبر 58 ولاية."
            : "Trouvez en quelques clics le poste idéal parmi les entreprises leaders participant au salon et recrutant dans les 58 wilayas."}
        </p>

        {/* COMPACT & ELEVATED SEARCH BAR */}
        <div className="w-full max-w-4xl bg-white p-2 sm:p-2.5 rounded-2xl shadow-[0_10px_30px_rgba(33,150,200,0.08)] flex flex-col md:flex-row items-center gap-2 border border-sky-100 relative z-50">
          {/* Autocomplete Input */}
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
              inputClassName="bg-slate-50/70 hover:bg-slate-50 focus:bg-white text-slate-800 text-xs sm:text-sm border-slate-200/80"
            />
          </div>

          {/* Wilaya Selector */}
          <div className="w-full md:w-auto flex items-center gap-1.5 border-t md:border-t-0 md:border-l border-slate-100 pt-2 md:pt-0 md:pl-2">
            <span className="material-symbols-outlined text-[#2196c8] text-base hidden sm:inline shrink-0">
              location_on
            </span>
            <select
              value={selectedWilaya}
              onChange={(e) => setSelectedWilaya(e.target.value)}
              className="w-full md:w-44 text-xs font-semibold text-slate-700 bg-slate-50/70 hover:bg-slate-100 focus:bg-white border border-slate-200/80 rounded-xl focus:outline-hidden focus:border-[#2196c8] cursor-pointer py-2.5 px-2.5 transition-colors"
            >
              {ALL_WILAYAS.map((wil) => (
                <option key={wil} value={wil}>
                  {wil}
                </option>
              ))}
            </select>
          </div>

          {/* Contract Selector */}
          <div className="w-full md:w-auto flex items-center gap-1.5 border-t md:border-t-0 md:border-l border-slate-100 pt-2 md:pt-0 md:pl-2">
            <span className="material-symbols-outlined text-[#E8961E] text-base hidden sm:inline shrink-0">
              badge
            </span>
            <select
              value={selectedContract}
              onChange={(e) => setSelectedContract(e.target.value)}
              className="w-full md:w-36 text-xs font-semibold text-slate-700 bg-slate-50/70 hover:bg-slate-100 focus:bg-white border border-slate-200/80 rounded-xl focus:outline-hidden focus:border-[#2196c8] cursor-pointer py-2.5 px-2.5 transition-colors"
            >
              {ALL_CONTRACTS.map((cnt) => (
                <option key={cnt} value={cnt}>
                  {cnt}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters Button */}
          {hasFilters && (
            <button
              onClick={handleReset}
              className="px-3 py-2 text-xs font-bold text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer flex items-center gap-1 shrink-0"
              title={t("clearFilters")}
            >
              <span className="material-symbols-outlined text-sm">close</span>
              <span className="hidden sm:inline">{t("clearFilters")}</span>
            </button>
          )}
        </div>

        {/* Quick Filter Tags */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3.5 text-xs">
          <span className="text-slate-400 font-medium mr-1 text-[11px]">{t("quickFiltersLabel")}</span>
          {quickFilters.map((qf, i) => (
            <button
              key={i}
              type="button"
              onClick={qf.action}
              className="px-2.5 py-1 rounded-full bg-white hover:bg-sky-50 text-slate-600 hover:text-[#14648e] border border-sky-100/80 hover:border-sky-300 text-[11px] font-semibold transition-all cursor-pointer shadow-2xs hover:scale-105"
            >
              {qf.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
