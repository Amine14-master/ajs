"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

export function HomeSummitAbout() {
  const features = [
    {
      icon: "visibility",
      title: "Visibilité & Marque Employeur",
      desc: "Offrez à votre entreprise une vitrine de premier ordre auprès de milliers de candidats et diplômés qualifiés.",
      color: "from-blue-500/10 to-cyan-500/5",
      textColor: "text-[#2196c8]",
    },
    {
      icon: "psychology",
      title: "Recrutement Direct & Matching IA",
      desc: "Bénéficiez de la puissance de notre algorithme IA de matching couplée à des sessions d'entretiens physiques au salon.",
      color: "from-amber-500/10 to-orange-500/5",
      textColor: "text-[#E8961E]",
    },
    {
      icon: "school",
      title: "Synergie Écoles & Entreprises",
      desc: "Connectez universités, centres de formation et recruteurs pour faciliter les stages, PFE et premières embauches.",
      color: "from-emerald-500/10 to-teal-500/5",
      textColor: "text-emerald-600",
    },
    {
      icon: "flag",
      title: "Couverture Nationale (58 Wilayas)",
      desc: "Une plateforme continue et des événements décentralisés pour démocratiser l'accès à l'emploi sur tout le territoire.",
      color: "from-purple-500/10 to-indigo-500/5",
      textColor: "text-purple-600",
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-amber-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* ── LEFT: REAL EVENT PHOTOGRAPHY COLLAGE (Directly from AJS About section) ── */}
          <div className="lg:col-span-6 flex flex-col gap-5 relative">
            {/* Decorative vertical gradient line */}
            <div className="hidden sm:block absolute -left-4 top-8 w-1.5 h-28 bg-gradient-to-b from-[#2196c8] to-[#E8961E] rounded-full origin-top" />

            {/* Top Large Event Photo */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 relative group"
            >
              <img
                src="/assets/images/staf/IMG_8254.JPG"
                alt="Algeria Job Summit Salon et Exposants"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">
                  En direct du sommet
                </span>
                <span className="font-outfit font-extrabold text-sm sm:text-base leading-snug">
                  Rencontres et échanges entre candidats et directeurs RH
                </span>
              </div>
            </motion.div>

            {/* Bottom Wide Event Photo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="w-full aspect-[16/7] rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 relative group"
            >
              <img
                src="/assets/images/staf/IMG_8420.JPG"
                alt="Networking et Recrutement AJS"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 text-white text-xs font-bold">
                Sessions d&apos;orientation & Ateliers CV
              </div>
            </motion.div>

            {/* Floating Stats Badge (Exact from AJS About section) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -right-3 sm:-right-6 bottom-8 sm:bottom-12 bg-white/95 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-2xl border border-slate-200/80 z-20"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2196c8] to-[#14648e] flex items-center justify-center text-white font-black text-xl shadow-md">
                  20+
                </div>
                <div>
                  <p className="font-outfit font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                    Éditions Réussies
                  </p>
                  <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                    au service de l&apos;emploi en Algérie
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: MISSION & PURPOSE CONTENT (Exact from AJS About section) ── */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2196c8]/10 border border-[#2196c8]/20 text-[#14648e] text-xs font-bold tracking-wider uppercase mb-4">
                <span className="w-2 h-2 rounded-full bg-[#2196c8] animate-pulse" />
                <span>À Propos du Sommet & de la Plateforme</span>
              </div>

              <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
                Une Passerelle Continue pour l&apos;Emploi et l&apos;Avenir Professionnel
              </h2>

              <p className="text-base text-slate-600 leading-relaxed font-normal mb-8">
                Créé pour répondre aux besoins grandissants de recrutement des entreprises et à l&apos;insertion des jeunes diplômés, l&apos;<strong>Algeria Job Summit</strong> allie la puissance d&apos;un sommet présentiel d&apos;envergure nationale à une plateforme technologique moderne accessible 365 jours par an.
              </p>
            </motion.div>

            {/* Feature Cards Grid (4 items from AJS About) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#2196c8]/40 hover:shadow-lg transition-all duration-300 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform`}
                  >
                    <span className={`material-symbols-outlined text-2xl ${item.textColor}`}>
                      {item.icon}
                    </span>
                  </div>
                  <h4 className="font-outfit font-extrabold text-sm text-slate-900 mb-1 group-hover:text-[#2196c8] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 bg-[#2196c8] hover:bg-[#14648e] text-white font-extrabold text-xs sm:text-sm py-3 px-6 rounded-full shadow-md shadow-cyan-600/25 transition-all hover:scale-[1.02]"
              >
                <span>Explorer les Offres</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link
                href="/recruteur"
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm py-3 px-6 rounded-full border border-slate-200 transition-all"
              >
                <span>Dossier Recruteur & Stands</span>
              </Link>
            </div>
          </div>

        </div>

        {/* ── INSTITUTIONAL PATRONAGE & ORGANIZER (From AJS Patronage.jsx) ── */}
        <div className="mt-20 pt-10 border-t border-slate-100">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Cadre Institutionnel
            </span>
            <h3 className="font-outfit text-lg sm:text-xl font-extrabold text-slate-800">
              Sous le Haut Patronage & Organisation Officielle
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
            <div className="bg-slate-50 hover:bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4 transition-all">
              <img
                src="/assets/images/mesrs-dz.jpg"
                alt="Ministère de l'Enseignement Supérieur et de la Recherche Scientifique"
                className="h-12 w-auto object-contain"
              />
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Patronage
                </span>
                <span className="text-xs font-extrabold text-slate-800 block">
                  Enseignement Supérieur & Recherche
                </span>
              </div>
            </div>

            <div className="bg-slate-50 hover:bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4 transition-all">
              <img
                src="/assets/images/mdm-dz.jpg"
                alt="Ministère"
                className="h-12 w-auto object-contain"
              />
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Partenariat
                </span>
                <span className="text-xs font-extrabold text-slate-800 block">
                  Formation & Emploi
                </span>
              </div>
            </div>

            <div className="bg-slate-50 hover:bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4 transition-all">
              <img
                src="/assets/images/organized.jpg"
                alt="Organisé par SARL Culture Communication"
                className="h-12 w-auto object-contain"
              />
              <div className="text-left">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Organisateur Officiel
                </span>
                <span className="text-xs font-extrabold text-slate-800 block">
                  SARL Culture Communication
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
