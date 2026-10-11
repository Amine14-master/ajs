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
  bgColor: string;
  borderColor: string;
  textColor: string;
  iconColor: string;
  badgeBg: string;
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
        fr: "Chaque talent compte : postes ouverts aux jeunes diplômés, profils autodidactes et reconversions professionnelles.",
        en: "Every talent counts: openings for graduates, self-taught professionals, and career switchers.",
        ar: "كل موهبة تصنع الفارق: فرص عمل مخصصة للمتخرجين الجدد وأصحاب التكوين الذاتي وإعادة التوجيه المهني.",
      },
      badge: {
        fr: "Inclusif & Tous Niveaux",
        en: "Inclusive & All Levels",
        ar: "شامل ولكافة المستويات",
      },
      icon: "diversity_3",
      href: "/jobs?type=all",
      bgColor: "bg-sky-50/70 hover:bg-sky-50",
      borderColor: "border-sky-200/90 hover:border-sky-300",
      textColor: "text-[#14648e]",
      iconColor: "text-[#2196c8]",
      badgeBg: "bg-sky-100 text-[#14648e]",
    },
    {
      title: {
        fr: "Travaillez à votre rythme !",
        en: "Work at your own pace!",
        ar: "اعمل بمرونة وتوازن!",
      },
      desc: {
        fr: "Postes avec des horaires modulables, temps partiel et missions flexibles pour concilier vos projets personnels.",
        en: "Flexible hours, part-time schedules and adaptable missions to balance your lifestyle.",
        ar: "وظائف بدوام مرن وجزئي لتوفير التوازن الأمثل بين حياتك المهنية ومشاريعك الشخصية.",
      },
      badge: {
        fr: "Flexibilité & Équilibre",
        en: "Flexibility & Balance",
        ar: "مرونة وتوازن",
      },
      icon: "schedule",
      href: "/jobs?type=Temps Partiel",
      bgColor: "bg-blue-50/70 hover:bg-blue-50",
      borderColor: "border-blue-200/90 hover:border-blue-300",
      textColor: "text-[#1e40af]",
      iconColor: "text-[#3b82f6]",
      badgeBg: "bg-blue-100 text-[#1e40af]",
    },
    {
      title: {
        fr: "Développez votre avenir professionnel !",
        en: "Build your professional future!",
        ar: "طوّر مسارك المهني والقيادي!",
      },
      desc: {
        fr: "Postes cadres, ingénieurs et postes à responsabilités offrant des perspectives d'évolution de carrière rapides.",
        en: "Managerial roles, engineering positions and leadership tracks with high upward mobility.",
        ar: "مناصب إطارات ومهندسين ووظائف قيادية تمنحك آفاق ترقية سريعة ومميزة.",
      },
      badge: {
        fr: "Carrière & Leadership",
        en: "Career & Leadership",
        ar: "تطور وقيادة",
      },
      icon: "rocket_launch",
      href: "/jobs?type=CDI",
      bgColor: "bg-amber-50/70 hover:bg-amber-50",
      borderColor: "border-amber-200/90 hover:border-amber-300",
      textColor: "text-[#92400e]",
      iconColor: "text-[#E8961E]",
      badgeBg: "bg-amber-100 text-[#92400e]",
    },
    {
      title: {
        fr: "Travaillez où vous le souhaitez !",
        en: "Work from wherever you want!",
        ar: "اعمل من أي مكان تريده!",
      },
      desc: {
        fr: "Profitez de la liberté de travailler en télétravail ou en mode hybride depuis votre wilaya avec des équipes nationales.",
        en: "Enjoy remote or hybrid arrangements from your wilaya connected with national teams.",
        ar: "استفد من حرية العمل عن بعد أو بنظام هجين من ولايتك مع فرق عمل رائدة.",
      },
      badge: {
        fr: "Télétravail & Remote",
        en: "Remote & Hybrid",
        ar: "عمل عن بعد وهجين",
      },
      icon: "home_work",
      href: "/jobs?q=Remote",
      bgColor: "bg-indigo-50/70 hover:bg-indigo-50",
      borderColor: "border-indigo-200/90 hover:border-indigo-300",
      textColor: "text-[#3730a3]",
      iconColor: "text-[#6366f1]",
      badgeBg: "bg-indigo-100 text-[#3730a3]",
    },
    {
      title: {
        fr: "Stages PFE & Premier Emploi !",
        en: "Internships & First Job!",
        ar: "تربصات تخرج وفرص العمل الأول!",
      },
      desc: {
        fr: "Accélérez votre insertion professionnelle grâce aux stages de fin d'études et opportunités de pré-embauche.",
        en: "Accelerate your career start with graduation internships and direct pre-employment programs.",
        ar: "ابدأ مسيرتك بقوة مع تربصات نهاية الدراسة وفرص التوظيف المباشر للخريجين الجدد.",
      },
      badge: {
        fr: "Jeunes Diplômés & Étudiants",
        en: "Graduates & Students",
        ar: "طلبة وخريجون جدد",
      },
      icon: "school",
      href: "/jobs?type=Stage",
      bgColor: "bg-cyan-50/70 hover:bg-cyan-50",
      borderColor: "border-cyan-200/90 hover:border-cyan-300",
      textColor: "text-[#155e75]",
      iconColor: "text-[#0ea5e9]",
      badgeBg: "bg-cyan-100 text-[#155e75]",
    },
    {
      title: {
        fr: "Un emploi avec de vrais avantages !",
        en: "Jobs with great benefits!",
        ar: "وظائف مع مزايا وحوافز مجزية!",
      },
      desc: {
        fr: "Offres offrant une assurance santé de groupe, primes de performance, transport d'entreprise et restauration.",
        en: "Offers with health insurance, performance bonuses, shuttle transportation, and meal vouchers.",
        ar: "عروض تشمل تأميناً صحياً ومكافآت أداء ووسائل نقل وإطعام مهني متكامل.",
      },
      badge: {
        fr: "Avantages Sociaux & Bien-être",
        en: "Social Benefits & Wellbeing",
        ar: "مزايا اجتماعية ورفاهية",
      },
      icon: "health_and_safety",
      href: "/jobs?q=Avantages",
      bgColor: "bg-sky-50/80 hover:bg-sky-50",
      borderColor: "border-sky-200/90 hover:border-sky-300",
      textColor: "text-[#0c4a6e]",
      iconColor: "text-[#0284c7]",
      badgeBg: "bg-sky-100 text-[#0c4a6e]",
    },
  ];

  return (
    <section className="py-20 lg:py-24 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative" dir={isRtl ? "rtl" : "ltr"}>
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
          <span className="material-symbols-outlined text-sm text-[#2196c8]">auto_awesome</span>
          <span>{isRtl ? "البحث الذكي AJS" : "Recherche Intelligente AJS"}</span>
        </div>
        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            whileHover={{ y: -6, scale: 1.015 }}
          >
            <Link
              href={card.href}
              className={`flex flex-col justify-between h-full p-6 sm:p-7 rounded-3xl border ${card.bgColor} ${card.borderColor} shadow-xs hover:shadow-xl transition-all duration-300 group`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-xs border border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className={`material-symbols-outlined text-2xl ${card.iconColor}`}>
                      {card.icon}
                    </span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${card.badgeBg}`}>
                    {card.badge[language] || card.badge.fr}
                  </span>
                </div>

                <h3 className={`font-outfit text-xl font-extrabold mb-2.5 ${card.textColor} leading-snug group-hover:underline`}>
                  {card.title[language] || card.title.fr}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {card.desc[language] || card.desc.fr}
                </p>
              </div>

              <div className="flex items-center justify-between pt-5 mt-6 border-t border-slate-200/60">
                <span className={`text-xs font-bold ${card.textColor} flex items-center gap-1 group-hover:gap-2 transition-all`}>
                  <span>{t("seeOpportunities")}</span>
                  <span className={`material-symbols-outlined text-sm ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
                </span>
                <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-2xs group-hover:bg-[#2196c8] group-hover:text-white transition-colors">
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
