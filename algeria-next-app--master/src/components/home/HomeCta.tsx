"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeCta() {
  const { t, isRtl } = useLanguage();

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative" dir={isRtl ? "rtl" : "ltr"}>
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-3">
          <span>{isRtl ? "المنظومة الوطنية AJS" : "Écosystème National AJS"}</span>
        </div>
        <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {isRtl ? "منصة موحدة لكافة أطراف عالم الشغل" : "Un Portail Unique pour Tous les Acteurs de l'Emploi"}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
          {isRtl
            ? "سواء كنت تبحث عن وظيفة، أو توظف كفاءات، أو تدير مركز تكوين، ملتقى التوظيف الجزائري يدعم انطلاقتك."
            : "Que vous soyez en recherche active, en recrutement de talents ou organisme de formation, l'Algeria Job Summit vous propulse."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {/* Candidate CTA (Warm Gold / Orange Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -6 }}
          className="bg-white rounded-3xl p-8 sm:p-9 text-slate-900 relative overflow-hidden shadow-md hover:shadow-2xl flex flex-col justify-between border-2 border-orange-100 hover:border-orange-300 transition-all duration-300 group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-orange-100/40 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
          <div className="relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-50 text-[#E8961E] border border-orange-200 text-xs font-bold tracking-wide uppercase mb-5">
              {t("ctaCandidateTag")}
            </span>
            <h3 className="font-outfit text-2xl font-extrabold mb-3 tracking-tight text-slate-900 group-hover:text-[#E8961E] transition-colors">
              {t("ctaCandidateTitle")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8 font-normal">
              {t("ctaCandidateDesc")}
            </p>
          </div>
          <Link
            href="/auth/register?role=candidate"
            className="relative z-10 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold py-3.5 px-6 rounded-full text-xs sm:text-sm transition-all duration-300 shadow-md shadow-orange-500/25 hover:scale-[1.02] w-fit"
          >
            <span>{t("ctaCandidateBtn")}</span>
            <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
          </Link>
        </motion.div>

        {/* Recruiter CTA (Sky Cyan Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -6 }}
          className="bg-white rounded-3xl p-8 sm:p-9 text-slate-900 relative overflow-hidden shadow-md hover:shadow-2xl flex flex-col justify-between border-2 border-sky-100 hover:border-sky-300 transition-all duration-300 group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-sky-100/50 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
          <div className="relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 text-[#14648e] border border-sky-200 text-xs font-bold tracking-wide uppercase mb-5">
              {t("ctaRecruiterTag")}
            </span>
            <h3 className="font-outfit text-2xl font-extrabold mb-3 tracking-tight text-slate-900 group-hover:text-[#2196c8] transition-colors">
              {t("ctaRecruiterTitle")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8 font-normal">
              {t("ctaRecruiterDesc")}
            </p>
          </div>
          <Link
            href="/auth/register?role=recruiter"
            className="relative z-10 inline-flex items-center justify-center gap-2 bg-[#2196c8] hover:bg-[#14648e] text-white font-extrabold py-3.5 px-6 rounded-full text-xs sm:text-sm transition-all duration-300 shadow-md shadow-cyan-600/25 hover:scale-[1.02] w-fit"
          >
            <span>{t("ctaRecruiterBtn")}</span>
            <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
          </Link>
        </motion.div>

        {/* Training Centre / School CTA (Royal Blue Chart Theme - No Green!) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileHover={{ y: -6 }}
          className="bg-white rounded-3xl p-8 sm:p-9 text-slate-900 relative overflow-hidden shadow-md hover:shadow-2xl flex flex-col justify-between border-2 border-sky-100 hover:border-[#2196c8]/50 transition-all duration-300 group"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#e0f5fc]/60 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />
          <div className="relative z-10">
            <span className="inline-block px-3.5 py-1 rounded-full bg-sky-50 text-[#14648e] border border-sky-200/90 text-xs font-bold tracking-wide uppercase mb-5">
              {t("ctaSchoolTag")}
            </span>
            <h3 className="font-outfit text-2xl font-extrabold mb-3 tracking-tight text-slate-900 group-hover:text-[#14648e] transition-colors">
              {t("ctaSchoolTitle")}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-8 font-normal">
              {t("ctaSchoolDesc")}
            </p>
          </div>
          <Link
            href="/auth/register?role=training_center"
            className="relative z-10 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#14648e] via-[#1b7fa8] to-[#2196c8] hover:from-[#0e4d70] hover:to-[#14648e] text-white font-extrabold py-3.5 px-6 rounded-full text-xs sm:text-sm transition-all duration-300 shadow-md shadow-sky-900/20 hover:scale-[1.02] w-fit"
          >
            <span>{t("ctaSchoolBtn")}</span>
            <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
