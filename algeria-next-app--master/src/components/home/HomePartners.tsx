"use client";

import React from "react";
import { motion } from "motion/react";
import { PartnerItem } from "./types";

interface HomePartnersProps {
  partners: PartnerItem[];
}

export function HomePartners({ partners }: HomePartnersProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
      {/* Ambient background aura */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-36 bg-gradient-to-r from-amber-500/10 via-[#2196c8]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Enhanced Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16 relative"
      >
        {/* Graphic Badge */}
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-500/30 shadow-[0_4px_20px_rgba(232,150,30,0.12)] backdrop-blur-md">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#E8961E] to-[#fbbf24] text-white flex items-center justify-center shadow-xs">
              <span className="material-symbols-outlined text-xs">workspace_premium</span>
            </div>
            <span className="text-xs font-black tracking-wider uppercase text-[#E8961E]">
              Partenaires & Recruteurs Leaders
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden sm:inline">
              Réseau d&apos;Excellence
            </span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Ils Recrutent au{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#2196c8] bg-clip-text text-transparent">
              Algeria Job Summit
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full h-2.5 text-[#E8961E]/40 -z-10"
              viewBox="0 0 100 20"
              preserveAspectRatio="none"
              fill="none"
            >
              <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal max-w-2xl mx-auto leading-relaxed">
          Des fleurons de l&apos;économie nationale et de grands groupes multinationaux mobilisés pour recruter leurs futurs talents.
        </p>

        {/* Rich Metric & Trust Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-[#2196c8]/50 transition-colors">
            <span className="material-symbols-outlined text-sm text-[#2196c8]">apartment</span>
            <span>+480 Entreprises Partenaires</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-amber-400/50 transition-colors">
            <span className="material-symbols-outlined text-sm text-[#E8961E]">groups</span>
            <span>Sessions Recrutement Direct</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-emerald-400/50 transition-colors">
            <span className="material-symbols-outlined text-sm text-emerald-600">verified</span>
            <span>Stands & Job Dating sur Place</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {partners.map((partner, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group bg-white rounded-3xl p-6 border border-slate-200/90 flex flex-col items-center justify-center text-center shadow-xs hover:shadow-[0_15px_30px_-10px_rgba(33,150,200,0.2)] hover:border-[#2196c8]/50 transition-all duration-300 cursor-pointer relative overflow-hidden"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 group-hover:from-[#e0f5fc] group-hover:to-[#b8e8f9] border border-slate-200/60 group-hover:border-cyan-400/40 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-all duration-300">
              <span className="material-symbols-outlined text-slate-700 group-hover:text-[#14648e] text-2xl transition-colors">
                corporate_fare
              </span>
            </div>
            <span className="font-outfit font-extrabold text-slate-900 group-hover:text-[#2196c8] text-sm block transition-colors tracking-tight">
              {partner.name}
            </span>
            <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#E8961E] mt-1 transition-colors">
              {partner.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
