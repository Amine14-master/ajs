"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeRegionAndFunction() {
  const { language, t, isRtl } = useLanguage();
  const [activeTab, setActiveTab] = useState<"wilayas" | "functions">("wilayas");

  const regions = [
    { name: { fr: "Alger", en: "Algiers", ar: "الجزائر العاصمة" }, count: "450+ offres", highlight: true },
    { name: { fr: "Oran", en: "Oran", ar: "وهران" }, count: "210+ offres", highlight: true },
    { name: { fr: "Constantine", en: "Constantine", ar: "قسنطينة" }, count: "185+ offres", highlight: true },
    { name: { fr: "Sétif", en: "Setif", ar: "سطيف" }, count: "140+ offres", highlight: true },
    { name: { fr: "Blida", en: "Blida", ar: "البليدة" }, count: "130+ offres" },
    { name: { fr: "Hassi Messaoud / Ouargla", en: "Hassi Messaoud / Ouargla", ar: "حاسي مسعود / ورقلة" }, count: "165+ offres", highlight: true },
    { name: { fr: "Annaba", en: "Annaba", ar: "عنابة" }, count: "95+ offres" },
    { name: { fr: "Béjaïa", en: "Bejaia", ar: "بجاية" }, count: "90+ offres" },
    { name: { fr: "Tlemcen", en: "Tlemcen", ar: "تلمسان" }, count: "75+ offres" },
    { name: { fr: "Batna", en: "Batna", ar: "باتنة" }, count: "65+ offres" },
    { name: { fr: "Mostaganem", en: "Mostaganem", ar: "مستغانم" }, count: "55+ offres" },
    { name: { fr: "Tizi Ouzou", en: "Tizi Ouzou", ar: "تيزي وزو" }, count: "50+ offres" },
    { name: { fr: "Biskra", en: "Biskra", ar: "بسكرة" }, count: "45+ offres" },
    { name: { fr: "Bordj Bou Arreridj", en: "Bordj Bou Arreridj", ar: "برج بوعريريج" }, count: "40+ offres" },
    { name: { fr: "Boumerdès", en: "Boumerdes", ar: "بومرداس" }, count: "60+ offres" },
    { name: { fr: "Tipaza", en: "Tipaza", ar: "تيبازة" }, count: "35+ offres" },
  ];

  const functions = [
    { name: { fr: "Informatique & Technologies", en: "IT & Software", ar: "الإعلام الآلي وتكنولوجيا المعلومات" }, count: "340 offres", icon: "computer", highlight: true },
    { name: { fr: "Commercial, Vente & Export", en: "Sales, Commerce & Export", ar: "المبيعات والتجارة والتصدير" }, count: "280 offres", icon: "point_of_sale", highlight: true },
    { name: { fr: "Ingénierie & BTP", en: "Engineering & Construction", ar: "الهندسة والبناء والأشغال" }, count: "245 offres", icon: "engineering", highlight: true },
    { name: { fr: "Comptabilité, Audit & Finance", en: "Accounting & Finance", ar: "المحاسبة والمالية والتدقيق" }, count: "165 offres", icon: "account_balance", highlight: true },
    { name: { fr: "Ressources Humaines & Paie", en: "HR & Payroll", ar: "الموارد البشرية وتسيير الأجور" }, count: "115 offres", icon: "groups" },
    { name: { fr: "Logistique, Achats & Transport", en: "Logistics & Procurement", ar: "اللوجستيك والمشتريات والنقل" }, count: "120 offres", icon: "local_shipping" },
    { name: { fr: "Marketing, Com & Digital", en: "Marketing & Communications", ar: "التسويق والاتصال الرقمي" }, count: "140 offres", icon: "campaign" },
    { name: { fr: "Santé, Médical & Pharmacie", en: "Healthcare & Pharmaceuticals", ar: "الصحة والطب والصيدلة" }, count: "110 offres", icon: "medication" },
    { name: { fr: "Production, Maintenance & Qualité", en: "Manufacturing & QA", ar: "الإنتاج والصيانة ومراقبة الجودة" }, count: "95 offres", icon: "precision_manufacturing" },
    { name: { fr: "Service Client & Télécoms", en: "Customer Care & Telecom", ar: "خدمة العملاء والاتصالات" }, count: "85 offres", icon: "support_agent" },
    { name: { fr: "Juridique, Fiscalité & Droit", en: "Legal & Corporate Law", ar: "الشؤون القانونية والضريبية" }, count: "60 offres", icon: "gavel" },
    { name: { fr: "Hôtellerie & Restauration", en: "Hospitality & Catering", ar: "الفندقة والإطعام" }, count: "70 offres", icon: "hotel" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-sky-50/40 to-white border-y border-sky-100/80 relative overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
              <span className="material-symbols-outlined text-sm text-[#2196c8]">travel_explore</span>
              <span>{isRtl ? "تصفح حسب المعايير" : "Navigation par Critères"}</span>
            </div>
            <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t("regionsFunctionsTitle")}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
              {t("regionsFunctionsSub")}
            </p>
          </div>

          {/* Toggle Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-full border border-slate-200 self-start md:self-auto">
            <button
              onClick={() => setActiveTab("wilayas")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "wilayas"
                  ? "bg-[#2196c8] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-base">location_on</span>
              <span>{t("tabByRegion")}</span>
            </button>
            <button
              onClick={() => setActiveTab("functions")}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "functions"
                  ? "bg-[#2196c8] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span className="material-symbols-outlined text-base">work</span>
              <span>{t("tabByFunction")}</span>
            </button>
          </div>
        </div>

        {/* Content Tab 1: Wilayas Cloud */}
        {activeTab === "wilayas" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-wrap gap-3 sm:gap-3.5"
          >
            {regions.map((region, idx) => (
              <Link
                key={idx}
                href={`/jobs?location=${encodeURIComponent(region.name.fr)}`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-all duration-200 group ${
                  region.highlight
                    ? "bg-white hover:bg-sky-50 border-sky-200/90 text-slate-800 shadow-xs hover:border-[#2196c8]/60 hover:shadow-md"
                    : "bg-white/80 hover:bg-white border-slate-200/80 text-slate-700 hover:border-slate-300"
                }`}
              >
                <span className="material-symbols-outlined text-base text-[#2196c8] group-hover:scale-110 transition-transform">
                  location_on
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#2196c8] transition-colors">
                  {region.name[language] || region.name.fr}
                </span>
                <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 group-hover:bg-[#e0f5fc] group-hover:text-[#14648e] px-2 py-0.5 rounded-full transition-colors">
                  {region.count}
                </span>
              </Link>
            ))}
          </motion.div>
        )}

        {/* Content Tab 2: Functions Cloud */}
        {activeTab === "functions" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {functions.map((fn, idx) => (
              <Link
                key={idx}
                href={`/jobs?q=${encodeURIComponent(fn.name.fr.split(",")[0].trim())}`}
                className="flex items-center justify-between p-4 rounded-2xl bg-white hover:bg-sky-50/50 border border-slate-200/80 hover:border-[#2196c8]/50 shadow-xs hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#14648e] flex items-center justify-center shrink-0 border border-sky-100 group-hover:bg-[#2196c8] group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-xl">{fn.icon}</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-outfit font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#2196c8] transition-colors truncate">
                      {fn.name[language] || fn.name.fr}
                    </h4>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {fn.count}
                    </span>
                  </div>
                </div>
                <span className={`material-symbols-outlined text-slate-400 text-sm group-hover:text-[#2196c8] transition-all shrink-0 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                  chevron_right
                </span>
              </Link>
            ))}
          </motion.div>
        )}

        {/* Bottom All Jobs Quick Link */}
        <div className="mt-10 pt-6 border-t border-sky-100/80 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs sm:text-sm text-slate-500 font-medium">
            {isRtl ? "لم تجد تخصصك المطلوب؟ أكثر من 1,350 عرض عمل في انتظارك." : "Vous ne trouvez pas votre spécialité ? Plus de 1 350 annonces vous attendent."}
          </span>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#2196c8] hover:text-[#14648e] transition-colors"
          >
            <span>{t("viewAllJobs")}</span>
            <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
