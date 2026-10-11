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
      color: "from-amber-500 to-orange-600",
      accentBg: "bg-orange-50",
      textColor: "text-orange-700",
      borderColor: "border-orange-200",
      link: "/candidat",
      linkText: "Découvrir l'Espace Candidat",
      points: [
        "Postulez à des offres vérifiées en CDI, CDD, stages et alternance",
        "Matching intelligent par IA selon vos compétences et votre wilaya",
        "Participez aux ateliers de préparation et rencontrez les DRH au salon",
      ],
    },
    {
      title: "Pour les Entreprises & Recruteurs",
      role: "Recruteur",
      icon: "corporate_fare",
      color: "from-blue-600 to-cyan-600",
      accentBg: "bg-blue-50",
      textColor: "text-blue-700",
      borderColor: "border-blue-200",
      link: "/recruteur",
      linkText: "Espace Recruteur & Stands",
      points: [
        "Accédez à un vivier de plus de 50 000 profils qualifiés",
        "Publiez vos offres avec pré-sélection automatisée par algorithme IA",
        "Exposez votre marque employeur au salon physique et virtuel",
      ],
    },
    {
      title: "Pour les Écoles & Universités",
      role: "Écoles & Instituts",
      icon: "school",
      color: "from-emerald-600 to-teal-600",
      accentBg: "bg-emerald-50",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200",
      link: "/espace-ecole",
      linkText: "Espace Établissements",
      points: [
        "Promouvez vos filières, masters et certifications professionnelles",
        "Nouez des partenariats directs avec les 480+ entreprises recruteuses",
        "Orientez les étudiants vers les compétences les plus demandées",
      ],
    },
  ];

  return (
    <section className="relative py-20 bg-white border-y border-slate-100 overflow-hidden">
      {/* Subtle backdrop elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-50/70 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-4">
            <span className="material-symbols-outlined text-sm text-[#2196c8]">flag</span>
            <span>Notre Mission & Vocation</span>
          </div>
          <h2 className="font-outfit text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Le Carrefour Stratégique de l&apos;Emploi et de la Formation en Algérie
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal">
            Algeria Job Summit est la plateforme de référence créée pour moderniser le marché du travail algérien, rapprocher les compétences locales des leaders économiques, et accélérer l&apos;insertion professionnelle dans les 58 wilayas.
          </p>
        </div>

        {/* 3 Pillars Grid */}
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
              <div
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${pillar.color}`}
              />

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

                <h3 className="font-outfit text-xl font-bold text-slate-900 mb-3 group-hover:text-[#2196c8] transition-colors">
                  {pillar.title}
                </h3>

                <ul className="space-y-3 mb-8">
                  {pillar.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <span className="material-symbols-outlined text-emerald-500 text-base shrink-0 mt-0.5">
                        check_circle
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={pillar.link}
                className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all border ${pillar.borderColor} ${pillar.accentBg} ${pillar.textColor} hover:bg-slate-900 hover:text-white hover:border-slate-900 shadow-2xs`}
              >
                <span>{pillar.linkText}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Impact Highlights Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0a1628] via-[#0f223f] to-[#14648e] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-cyan-500/20">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-amber-300 font-bold text-xs uppercase tracking-wider flex items-center justify-center md:justify-start gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Événement National & Plateforme Continue
            </span>
            <h4 className="font-outfit text-lg sm:text-xl font-extrabold text-white">
              Une passerelle continue entre le sommet physique et le digital
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Tous les entretiens, ateliers et CVthèques restent accessibles 365 jours par an pour maximiser le recrutement en Algérie.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/auth/register"
              className="bg-gradient-to-r from-[#E8961E] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold py-3 px-6 rounded-full text-xs sm:text-sm transition-all shadow-md shadow-orange-500/30"
            >
              Rejoindre la Plateforme
            </Link>
            <Link
              href="/jobs"
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3 px-5 rounded-full text-xs sm:text-sm border border-white/20 transition-all backdrop-blur-md"
            >
              Explorer les Offres
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
