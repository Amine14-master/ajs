"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

/** Clean recruitment onboarding banner (replaces event/summit promotional section). */
export function HomeSummitAbout() {
  const { isRtl } = useLanguage();

  const steps = [
    {
      num: "01",
      title: isRtl ? "أنشئ ملفك أو سيرتك الذاتية" : "Créez votre profil",
      desc: isRtl ? "توليد سيرة ذاتية احترافية" : "CV ATS gratuit en 2 minutes",
      isOrange: true,
    },
    {
      num: "02",
      title: isRtl ? "مطابقة ذكية للوظائف" : "Matching IA ciblé",
      desc: isRtl ? "عروض عمل حسب مهاراتك" : "Offres adaptées à votre wilaya",
      isOrange: false,
    },
    {
      num: "03",
      title: isRtl ? "قدّم وتابع طلباتك" : "Postulez en 1 clic",
      desc: isRtl ? "ردود مباشرة من الشركات" : "Suivi en direct avec les RH",
      isOrange: true,
    },
  ];

  return (
    <section
      className="max-w-[1140px] mx-auto px-4 sm:px-6 py-4 w-full"
      id="comment-ca-marche"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#14648e] to-[#2196c8] text-white rounded-3xl p-6 sm:p-9 shadow-[0_20px_48px_-14px_rgba(15,23,42,0.35)] border border-[#38b0e0]/25"
      >
        <div className="absolute -top-24 -right-12 w-72 h-72 rounded-full bg-[#f97316]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-12 w-60 h-60 rounded-full bg-[#38b0e0]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f97316]/20 text-[#fed7aa] border border-[#f97316]/40 text-[11px] font-black uppercase tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
              {isRtl ? "توظيف بسيط وسريع" : "Simple, Rapide & 100% En Ligne"}
            </span>

            <h2 className="font-outfit text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight tracking-tight">
              {isRtl
                ? "وظّف أو اعثر على عمل في 3 خطوات واضحة"
                : "Trouvez votre emploi ou recrutez en 3 étapes claires"}
            </h2>

            <p className="text-xs sm:text-sm text-sky-100/90 font-normal leading-relaxed mt-2">
              {isRtl
                ? "منصة رقمية متكاملة تربط الكفاءات بالمؤسسات الموظفة دون تعقيد، مع متابعة فورية لملفك."
                : "Un parcours fluide conçu pour aller à l'essentiel : publiez votre CV ou votre offre d'emploi et échangez directement avec les bons profils."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/auth/register?role=candidate"
              className="bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#d48318] text-white px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm transition-all shadow-lg shadow-[#f97316]/25 hover:scale-[1.02] flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">upload_file</span>
              <span>{isRtl ? "أودع سيرتك الذاتية" : "Déposer mon CV"}</span>
            </Link>
            <Link
              href="/recruteur"
              className="bg-white hover:bg-[#e0f5fc] text-[#0f172a] px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base text-[#2196c8]">add_business</span>
              <span>{isRtl ? "نشر عرض عمل" : "Recruter des talents"}</span>
            </Link>
          </div>
        </div>

        {/* 3 Clear Visual Steps */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-7 pt-6 border-t border-white/15">
          {steps.map((st) => (
            <div
              key={st.num}
              className="flex items-center gap-3.5 bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/15"
            >
              <span
                className={`w-10 h-10 rounded-xl font-outfit font-black text-sm flex items-center justify-center shrink-0 ${
                  st.isOrange
                    ? "bg-[#f97316] text-white shadow-sm"
                    : "bg-[#2196c8] text-white shadow-sm"
                }`}
              >
                {st.num}
              </span>
              <div className="min-w-0">
                <h3 className="font-outfit font-bold text-white text-sm leading-snug">
                  {st.title}
                </h3>
                <p className="text-[11px] text-sky-100/85 mt-0.5 truncate">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
