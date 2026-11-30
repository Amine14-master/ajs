"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

export function HomeMission() {
  const pillars = [
    {
      title: "Pour les Candidats & Diplômés",
      role: "Candidat",
      icon: "person",
      color: "from-[#f97316] to-[#ea580c]",
      accentBg: "bg-[#fff7ed]",
      textColor: "text-[#c2410c]",
      borderColor: "border-[#fed7aa]",
      link: "/candidat",
      linkText: "Découvrir l'Espace Candidat",
      points: [
        "Postulez en 1 clic à des offres vérifiées en CDI, CDD, stages et freelance",
        "Matching intelligent par IA selon vos compétences et votre wilaya",
        "Créez votre CV au format ATS et suivez vos candidatures en direct",
      ],
    },
    {
      title: "Pour les Entreprises & Recruteurs",
      role: "Recruteur",
      icon: "corporate_fare",
      color: "from-[#2196c8] to-[#14648e]",
      accentBg: "bg-[#e0f5fc]",
      textColor: "text-[#14648e]",
      borderColor: "border-[#b8e8f9]",
      link: "/recruteur",
      linkText: "Découvrir l'Espace Recruteur",
      points: [
        "Accédez à un vivier de plus de 50 000 profils qualifiés dans 58 wilayas",
        "Publiez vos offres avec pré-sélection automatisée par algorithme IA",
        "Planifiez vos entretiens et gérez vos recrutements en ligne",
      ],
    },
    {
      title: "Pour les Écoles & Centres",
      role: "Formations",
      icon: "school",
      color: "from-[#f97316] via-[#E8961E] to-[#2196c8]",
      accentBg: "bg-[#fff7ed]",
      textColor: "text-[#c2410c]",
      borderColor: "border-[#fed7aa]",
      link: "/espace-ecole",
      linkText: "Espace Formations & Écoles",
      points: [
        "Promouvez vos filières, masters et certifications professionnelles",
        "Recommandation IA auprès des candidats qui cherchent à monter en compétences",
        "Recevez et gérez directement les demandes d'inscription en ligne",
      ],
    },
  ];

  return (
    <section className="relative py-20 bg-white border-y border-slate-100 overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#e0f5fc]/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-[#fff7ed]/80 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] text-xs font-bold tracking-wider uppercase mb-4">
            <span className="material-symbols-outlined text-sm text-[#f97316]">flag</span>
            <span>Notre Mission</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
            La Plateforme Digitale de l&apos;Emploi et du Recrutement en Algérie
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal">
            AJS Talents connecte rapidement les candidats qualifiés, les entreprises qui recrutent et les centres de formation à travers les 58 wilayas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${pillar.color}`} />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-13 h-13 rounded-2xl ${pillar.accentBg} ${pillar.borderColor} border flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}
                  >
                    <span className={`material-symbols-outlined text-2xl ${pillar.textColor}`}>
                      {pillar.icon}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${pillar.accentBg} ${pillar.textColor} border ${pillar.borderColor}`}
                  >
                    {pillar.role}
                  </span>
                </div>

                <h3 className="font-outfit text-xl font-bold text-[#0f172a] mb-3 group-hover:text-[#2196c8] transition-colors">
                  {pillar.title}
                </h3>

                <ul className="space-y-3 mb-8">
                  {pillar.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <span className="material-symbols-outlined text-[#f97316] text-base shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={pillar.link}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all border ${pillar.borderColor} ${pillar.accentBg} ${pillar.textColor} hover:bg-[#0f172a] hover:text-white hover:border-[#0f172a] shadow-2xs`}
              >
                <span>{pillar.linkText}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0f172a] via-[#14648e] to-[#2196c8] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#38b0e0]/25">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-[#fed7aa] font-bold text-xs uppercase tracking-wider flex items-center justify-center md:justify-start gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#f97316]" />
              Plateforme Continue 24/7
            </span>
            <h4 className="font-outfit text-lg sm:text-xl font-extrabold text-white">
              Un écosystème complet pour l&apos;emploi et les carrières
            </h4>
            <p className="text-xs sm:text-sm text-sky-100 mt-1">
              Offres vérifiées, CVthèque intelligente et suivi des candidatures accessibles toute l&apos;année pour réussir vos recrutements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/auth/register"
              className="bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-extrabold py-3 px-6 rounded-full text-xs sm:text-sm transition-all shadow-md shadow-[#f97316]/30"
            >
              Créer un compte gratuit
            </Link>
            <Link
              href="/jobs"
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-5 rounded-full text-xs sm:text-sm border border-white/25 transition-all backdrop-blur-md"
            >
              Explorer les Offres
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
