"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeCta() {
  const { isRtl } = useLanguage();

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {/* Candidate Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="group relative bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 hover:border-[#f97316]/60 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
        >
          <div className="relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-[#fff7ed] border border-[#fed7aa] text-[#f97316] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl">person</span>
            </div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#f97316] block mb-1">
              Espace Candidats • Emploi &amp; Carrière
            </span>
            <h3 className="font-outfit text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight mb-2">
              Prêt à décrocher votre prochain poste ?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-6 text-pretty">
              Déposez votre CV en 2 minutes, recevez des offres ciblées par wilaya et postulez en 1 clic auprès des entreprises qui recrutent.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Link
              href="/auth/register?role=candidate"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#d48318] text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-sm shadow-[#f97316]/25"
            >
              <span>Créer mon profil gratuit</span>
              <span className={`material-symbols-outlined text-sm ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-[#2196c8] hover:text-[#14648e] px-3 py-2"
            >
              <span>Voir les offres</span>
            </Link>
          </div>
        </motion.div>

        {/* Recruiter Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="group relative bg-gradient-to-br from-[#0f172a] via-[#14648e] to-[#0e4d70] text-white rounded-3xl p-6 sm:p-8 border border-[#2196c8]/40 shadow-md transition-all flex flex-col justify-between overflow-hidden"
        >
          <div className="relative z-10">
            <div className="w-11 h-11 rounded-2xl bg-[#f97316] text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-sm">
              <span className="material-symbols-outlined text-2xl">apartment</span>
            </div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#fed7aa] block mb-1">
              Espace Entreprises • Recrutement
            </span>
            <h3 className="font-outfit text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-2">
              Recrutez les meilleurs talents
            </h3>
            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed font-normal mb-6 text-pretty">
              Publiez vos offres d&apos;emploi, consultez notre CVthèque nationale vérifiée et sélectionnez les profils adaptés grâce au matching IA.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3">
            <Link
              href="/auth/register?role=recruiter"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#fff7ed] text-[#0f172a] font-extrabold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shadow-sm"
            >
              <span>Publier une offre d&apos;emploi</span>
              <span className={`material-symbols-outlined text-sm text-[#f97316] ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* School / Center Note */}
      <div className="text-center mt-6">
        <span className="text-xs text-slate-600">
          Vous représentez une université ou un centre de formation ?{" "}
          <Link href="/espace-ecole" className="text-[#f97316] font-bold hover:text-[#ea580c] hover:underline">
            Accédez à l&apos;Espace Formations &amp; Écoles
          </Link>
        </span>
      </div>
    </section>
  );
}
