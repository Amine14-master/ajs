"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";

export function HomeTalentSpotlight() {
  const { isRtl } = useLanguage();

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-black uppercase text-[#f97316] tracking-widest block mb-2">
          Solutions Carrière &amp; Recrutement Sur-Mesure
        </span>
        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
          Deux Espaces Dédiés à Votre Succès
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
          Que vous soyez à la recherche d&apos;un nouveau poste ou d&apos;un talent clé pour votre équipe, AJS Talents simplifie chaque étape.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Candidate Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-white via-[#eef8fc] to-[#fff7ed]/60 rounded-3xl p-8 sm:p-10 border border-sky-200/80 shadow-[0_10px_35px_rgba(33,150,200,0.08)] flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-[#2196c8] text-white flex items-center justify-center mb-6 shadow-md shadow-[#2196c8]/25 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">person_pin</span>
            </div>

            <span className="text-xs font-black uppercase text-[#f97316] tracking-wider block mb-2">
              Espace Candidat
            </span>

            <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-[#0f172a] mb-3 tracking-tight leading-snug">
              Déposez votre CV &amp; Recevez des offres ciblées
            </h3>

            <p className="text-sm text-slate-600 leading-relaxed mb-6 font-normal">
              Bénéficiez du matching par compétences avec les entreprises qui recrutent et configurez des alertes personnalisées selon votre wilaya.
            </p>

            <ul className="flex flex-col gap-3 text-xs sm:text-sm text-slate-700 font-medium mb-8">
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#f97316] text-xl shrink-0">check_circle</span>
                <span>Analyse et score de compatibilité automatique avec chaque poste</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#2196c8] text-xl shrink-0">check_circle</span>
                <span>Générateur de CV professionnel au format ATS gratuit</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#f97316] text-xl shrink-0">check_circle</span>
                <span>Visibilité directe auprès des DRH et recruteurs vérifiés</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-2">
            <Link
              href="/auth/register?role=candidate"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#2196c8] to-[#14648e] hover:brightness-105 text-white font-extrabold text-xs sm:text-sm px-7 py-3.5 rounded-full transition-all shadow-md shadow-[#2196c8]/25 hover:scale-[1.02]"
            >
              <span>Créer mon profil gratuitement</span>
              <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>
          </div>
        </motion.div>

        {/* Recruiter Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-[#0f172a] via-[#14648e] to-[#0e4d70] text-white rounded-3xl p-8 sm:p-10 border border-[#38b0e0]/30 shadow-[0_15px_40px_rgba(15,23,42,0.28)] flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-[#f97316] text-white flex items-center justify-center mb-6 shadow-md shadow-[#f97316]/30 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-3xl">corporate_fare</span>
            </div>

            <span className="text-xs font-black uppercase text-[#fed7aa] tracking-wider block mb-2">
              Espace Entreprise
            </span>

            <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight leading-snug">
              Recrutez les bons profils plus rapidement
            </h3>

            <p className="text-sm text-sky-100/90 leading-relaxed mb-6 font-normal">
              Diffusez vos annonces dans les 58 wilayas, explorez la CVthèque qualifiée et triez vos candidatures en quelques secondes.
            </p>

            <ul className="flex flex-col gap-3 text-xs sm:text-sm text-sky-100 font-medium mb-8">
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#f97316] text-xl shrink-0">verified</span>
                <span>Accès direct à une CVthèque nationale vérifiée</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#56c2ed] text-xl shrink-0">verified</span>
                <span>Suivi complet des candidatures et invitations en entretien</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[#f97316] text-xl shrink-0">verified</span>
                <span>Score de matching IA automatique pour chaque candidat</span>
              </li>
            </ul>
          </div>

          <div className="relative z-10 pt-2">
            <Link
              href="/recruteur"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#d48318] text-white font-extrabold text-xs sm:text-sm px-7 py-3.5 rounded-full transition-all shadow-md shadow-[#f97316]/30 hover:scale-[1.02]"
            >
              <span>Publier une offre d&apos;emploi</span>
              <span className={`material-symbols-outlined text-base ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
