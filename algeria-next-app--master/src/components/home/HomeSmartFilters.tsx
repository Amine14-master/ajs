"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

interface SmartFilterCard {
  title: { fr: string; en: string; ar: string };
  desc: { fr: string; en: string; ar: string };
  badge: { fr: string; en: string; ar: string };
  icon: string;
  href: string;
  isOrange: boolean;
}

export function HomeSmartFilters() {
  const { language, t, isRtl } = useLanguage();

  const cards: SmartFilterCard[] = [
    {
      title: {
        fr: "Des emplois pour TOUS, sans exception !",
        en: "Jobs for EVERYONE, without exception!",
        ar: "وظائف متاحة للجميع، دون استثناء!",
      },
      desc: {
        fr: "Postes ouverts aux jeunes diplômés, profils expérimentés, autodidactes et reconversions professionnelles.",
        en: "Openings for graduates, experienced specialists, self-taught professionals, and career switchers.",
        ar: "فرص عمل مخصصة للمتخرجين الجدد وأصحاب الخبرة والتكوين الذاتي.",
      },
      badge: {
        fr: "Tous Niveaux",
        en: "All Levels",
        ar: "كافة المستويات",
      },
      icon: "diversity_3",
      href: "/jobs",
      isOrange: false,
    },
    {
      title: {
        fr: "Postes en CDI & Plein Temps",
        en: "Permanent & Full-Time Roles",
        ar: "عقود دائمة ودوام كامل",
      },
      desc: {
        fr: "Découvrez les contrats stables avec perspectives d'évolution au sein des entreprises leaders en Algérie.",
        en: "Discover stable contracts with career growth opportunities across leading companies.",
        ar: "اكتشف عقود عمل مستقرة مع فرص تطور وظيفي في كبرى المؤسسات.",
      },
      badge: {
        fr: "CDI & Stabilité",
        en: "Full-Time",
        ar: "عقود دائمة",
      },
      icon: "schedule",
      href: "/jobs?type=CDI",
      isOrange: true,
    },
    {
      title: {
        fr: "Évolution & Postes Cadres",
        en: "Leadership & Engineering",
        ar: "مناصب قيادية وهندسية",
      },
      desc: {
        fr: "Postes cadres, ingénieurs et managers offrant des responsabilités à fort impact.",
        en: "Managerial roles, engineering positions and leadership tracks with high impact.",
        ar: "مناصب إطارات ومهندسين ووظائف قيادية ذات تأثير عالٍ.",
      },
      badge: {
        fr: "Carrière",
        en: "Career",
        ar: "تطور مهني",
      },
      icon: "rocket_launch",
      href: "/jobs?type=CDI",
      isOrange: false,
    },
    {
      title: {
        fr: "Télétravail & Mode Hybride",
        en: "Remote & Hybrid Work",
        ar: "العمل عن بعد والنظام الهجين",
      },
      desc: {
        fr: "Travaillez à distance ou en mode hybride depuis votre wilaya avec des équipes nationales et tech.",
        en: "Work remotely or hybrid from your wilaya with national tech teams.",
        ar: "اعمل عن بعد أو بنظام هجين من ولايتك مع فرق عمل رائدة.",
      },
      badge: {
        fr: "Remote",
        en: "Remote",
        ar: "عن بعد",
      },
      icon: "home_work",
      href: "/jobs?wilaya=Remote",
      isOrange: true,
    },
    {
      title: {
        fr: "Stages PFE & Premier Emploi",
        en: "Internships & First Job",
        ar: "تربصات تخرج وأول وظيفة",
      },
      desc: {
        fr: "Démarrez votre carrière grâce aux stages de fin d'études et programmes de pré-embauche.",
        en: "Kickstart your career with graduation internships and pre-employment programs.",
        ar: "ابدأ مسيرتك المهنية مع تربصات نهاية الدراسة وفرص التوظيف الأول.",
      },
      badge: {
        fr: "Jeunes Diplômés",
        en: "Graduates",
        ar: "خريجون جدد",
      },
      icon: "school",
      href: "/jobs?type=Stage",
      isOrange: false,
    },
    {
      title: {
        fr: "Missions Freelance & Conseil",
        en: "Freelance & Consulting",
        ar: "مهام حرة واستشارات",
      },
      desc: {
        fr: "Trouvez des missions ponctuelles ou récurrentes adaptées à votre expertise technique ou créative.",
        en: "Find flexible project-based or recurring assignments matching your expertise.",
        ar: "اعثر على مشاريع ومهام مرنة تناسب خبرتك التقنية أو الإبداعية.",
      },
      badge: {
        fr: "Freelance",
        en: "Freelance",
        ar: "عمل حر",
      },
      icon: "bolt",
      href: "/jobs?type=Freelance",
      isOrange: true,
    },
  ];

  return (
    <section className="py-20 lg:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative" dir={isRtl ? "rtl" : "ltr"}>
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-3">
          <span className="material-symbols-outlined text-sm text-[#f97316]">auto_awesome</span>
          <span>{isRtl ? "بحث ذكي" : "Recherche Rapide & Ciblée"}</span>
        </div>
        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
          {t("smartFiltersTitle")}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal max-w-2xl mx-auto">
          {t("smartFiltersSub")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
          >
            <Link
              href={card.href}
              className={`flex flex-col justify-between h-full p-6 sm:p-7 rounded-3xl bg-white border shadow-xs hover:shadow-lg transition-all duration-300 group ${
                card.isOrange
                  ? "border-slate-200 hover:border-[#f97316]/60"
                  : "border-slate-200 hover:border-[#2196c8]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ${
                      card.isOrange
                        ? "bg-[#fff7ed] border border-[#fed7aa] text-[#f97316]"
                        : "bg-[#e0f5fc] border border-[#b8e8f9] text-[#2196c8]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{card.icon}</span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${
                      card.isOrange
                        ? "bg-[#fff7ed] text-[#c2410c]"
                        : "bg-[#e0f5fc] text-[#14648e]"
                    }`}
                  >
                    {card.badge[language] || card.badge.fr}
                  </span>
                </div>

                <h3 className="font-outfit text-lg sm:text-xl font-extrabold mb-2 text-[#0f172a] group-hover:text-[#2196c8] transition-colors leading-snug">
                  {card.title[language] || card.title.fr}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {card.desc[language] || card.desc.fr}
                </p>
              </div>

              <div className="flex items-center justify-between pt-5 mt-6 border-t border-slate-100">
                <span
                  className={`text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all ${
                    card.isOrange ? "text-[#ea580c]" : "text-[#2196c8]"
                  }`}
                >
                  <span>{t("seeOpportunities")}</span>
                  <span className={`material-symbols-outlined text-sm ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
                </span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    card.isOrange
                      ? "bg-[#fff7ed] text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white"
                      : "bg-[#e0f5fc] text-[#2196c8] group-hover:bg-[#2196c8] group-hover:text-white"
                  }`}
                >
                  <span className={`material-symbols-outlined text-sm ${isRtl ? "rotate-270" : ""}`}>north_east</span>
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
