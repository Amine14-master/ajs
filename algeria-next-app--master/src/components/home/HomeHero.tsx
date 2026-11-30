"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { StatItem } from "./types";

interface HomeHeroProps {
  stats: StatItem[];
}

export function HomeHero({ stats }: HomeHeroProps) {
  const { isRtl } = useLanguage();
  const router = useRouter();

  const [searchRole, setSearchRole] = useState("");
  const [searchWilaya, setSearchWilaya] = useState("all");
  const [searchContract, setSearchContract] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchRole.trim()) params.set("q", searchRole.trim());
    if (searchWilaya !== "all") params.set("wilaya", searchWilaya);
    if (searchContract !== "all") params.set("type", searchContract);
    router.push(`/jobs?${params.toString()}`);
  };

  const handleQuickSearch = (keyword: string) => {
    if (keyword === "Télétravail") {
      router.push("/jobs?wilaya=Remote");
      return;
    }
    if (keyword === "Stage") {
      router.push("/jobs?type=Stage");
      return;
    }
    router.push(`/jobs?q=${encodeURIComponent(keyword)}`);
  };

  return (
    <section
      className="relative w-full bg-gradient-to-b from-[#eef8fc] via-[#f6fbfe] to-[#f9fafb] text-[#0f172a] pt-10 sm:pt-14 pb-12 sm:pb-16 overflow-hidden border-b border-slate-200/80"
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Subtle AJS Blue & Orange ambient glows */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[260px] bg-[#2196c8]/12 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-12 right-10 w-[340px] h-[340px] bg-[#f97316]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
        {/* ── Recruitment Platform Pill ── */}
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#fed7aa] text-xs font-semibold text-[#0f172a] mb-5 shadow-xs"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f97316] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f97316]" />
          </span>
          <span className="font-extrabold text-[11px] uppercase tracking-wider text-[#14648e]">
            {isRtl ? "منصة التوظيف الوطنية" : "Plateforme Nationale de Recrutement"}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-[#c2410c] text-xs font-bold">
            {isRtl ? "أكثر من 1,350 عرض عمل نشط" : "+1 350 offres actives"}
          </span>
        </motion.div>

        {/* ── Clear, Direct Headline ── */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-outfit text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight max-w-4xl mb-4 text-[#0f172a] leading-[1.12] text-balance"
        >
          {isRtl ? (
            <>
              اعثر على وظيفتك القادمة عبر{" "}
              <span className="text-[#2196c8]">AJS Talents</span>
            </>
          ) : (
            <>
              Trouvez l&apos;emploi qui propulse votre{" "}
              <span className="relative inline-block text-[#2196c8]">
                carrière
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-1 left-0 w-full h-1.5 bg-gradient-to-r from-[#f97316] to-[#E8961E] rounded-full origin-left"
                />
              </span>{" "}
              en Algérie
            </>
          )}
        </motion.h1>

        {/* ── Subtitle ── */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mb-8 font-normal leading-relaxed text-pretty"
        >
          {isRtl
            ? "ابحث بسهولة عن فرص العمل المناسبة لمهاراتك وقدّم مباشرة لدى كبرى الشركات في 58 ولاية."
            : "Recherchez par métier, wilaya ou type de contrat et postulez en 1 clic auprès de plus de 480 entreprises qui recrutent dans les 58 wilayas."}
        </motion.p>

        {/* ── Easy-to-Use 3-Field Search Hub ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="w-full max-w-4xl bg-white rounded-2xl p-2.5 sm:p-3.5 shadow-[0_12px_36px_-8px_rgba(33,150,200,0.16)] border border-slate-200/90 hover:border-[#2196c8]/50 focus-within:border-[#2196c8] focus-within:ring-4 focus-within:ring-[#2196c8]/10 transition-all mb-7 text-left"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
            {/* Field 1: Métier / Compétence */}
            <div className="md:col-span-5 flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 hover:bg-[#eef8fc] focus-within:bg-white rounded-xl border border-slate-200/70 focus-within:border-[#2196c8] transition-colors">
              <span className="material-symbols-outlined text-[#2196c8] text-xl shrink-0">search</span>
              <input
                type="text"
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                aria-label="Métier, mot-clé ou entreprise"
                placeholder={isRtl ? "الوظيفة، المهارة أو الشركة..." : "Métier, compétence ou entreprise..."}
                className="bg-transparent text-sm font-medium text-[#0f172a] placeholder:text-slate-400 focus:outline-none w-full"
              />
            </div>

            {/* Field 2: Wilaya */}
            <div className="md:col-span-3 flex items-center gap-2 px-3 py-2.5 bg-slate-50 hover:bg-[#fff7ed] focus-within:bg-white rounded-xl border border-slate-200/70 focus-within:border-[#f97316] transition-colors">
              <span className="material-symbols-outlined text-[#f97316] text-lg shrink-0">location_on</span>
              <select
                value={searchWilaya}
                onChange={(e) => setSearchWilaya(e.target.value)}
                aria-label="Wilaya"
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#0f172a] focus:outline-none cursor-pointer w-full"
              >
                <option value="all">{isRtl ? "كل الولايات" : "Toutes les wilayas"}</option>
                <option value="Alger">16 - Alger</option>
                <option value="Oran">31 - Oran</option>
                <option value="Constantine">25 - Constantine</option>
                <option value="Ouargla">30 - Ouargla / Hassi M.</option>
                <option value="Sétif">19 - Sétif</option>
                <option value="Blida">09 - Blida</option>
                <option value="Béjaïa">06 - Béjaïa</option>
                <option value="Annaba">23 - Annaba</option>
                <option value="Tlemcen">13 - Tlemcen</option>
                <option value="Remote">Télétravail / Remote</option>
              </select>
            </div>

            {/* Field 3: Contract */}
            <div className="md:col-span-2 flex items-center gap-1.5 px-3 py-2.5 bg-slate-50 hover:bg-[#eef8fc] focus-within:bg-white rounded-xl border border-slate-200/70 focus-within:border-[#2196c8] transition-colors">
              <span className="material-symbols-outlined text-[#2196c8] text-lg shrink-0">work_outline</span>
              <select
                value={searchContract}
                onChange={(e) => setSearchContract(e.target.value)}
                aria-label="Type de contrat"
                className="bg-transparent text-xs sm:text-sm font-semibold text-[#0f172a] focus:outline-none cursor-pointer w-full"
              >
                <option value="all">{isRtl ? "كل العقود" : "Contrat"}</option>
                <option value="CDI">CDI</option>
                <option value="CDD">CDD</option>
                <option value="Stage">Stage</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            {/* CTA Submit (Vibrant AJS Orange) */}
            <div className="md:col-span-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full h-11 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#d48318] text-white font-extrabold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-[#f97316]/25 transition-all cursor-pointer"
              >
                <span>{isRtl ? "بحث" : "Rechercher"}</span>
                <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
              </motion.button>
            </div>
          </form>

          {/* Quick Trending Tags */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-100 px-1 text-left">
            <span className="text-[11px] font-bold text-[#c2410c] mr-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-[#f97316]">local_fire_department</span>
              {isRtl ? "شائع:" : "Recherches populaires :"}
            </span>
            {["Dev Web", "Commercial", "Ingénieur", "Comptabilité", "Télétravail", "Stage"].map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => handleQuickSearch(keyword)}
                className="px-3 py-1 rounded-full bg-slate-50 hover:bg-[#fff7ed] hover:text-[#c2410c] border border-slate-200/80 hover:border-[#fed7aa] text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {keyword}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Key Figures with Alternating Blue & Orange Icons ── */}
        <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-3 text-left mt-1">
          {stats.map((item, idx) => {
            const isOrange = idx % 2 === 1;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.22 + idx * 0.05 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`group bg-white rounded-2xl p-3.5 sm:p-4 border shadow-2xs flex items-center gap-3 transition-colors ${
                  isOrange
                    ? "border-[#fed7aa]/80 hover:border-[#f97316]"
                    : "border-sky-100 hover:border-[#2196c8]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    isOrange
                      ? "bg-[#fff7ed] text-[#f97316] border border-[#fed7aa]"
                      : "bg-[#e0f5fc] text-[#2196c8] border border-[#b8e8f9]"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                </div>
                <div className="min-w-0">
                  <span
                    className={`font-outfit text-lg sm:text-xl font-black tracking-tight block leading-none ${
                      isOrange ? "text-[#ea580c]" : "text-[#14648e]"
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold mt-1 block truncate">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
