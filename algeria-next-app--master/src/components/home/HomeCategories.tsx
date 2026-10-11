"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CategoryItem } from "./types";

interface HomeCategoriesProps {
  categories: CategoryItem[];
}

export function HomeCategories({ categories }: HomeCategoriesProps) {
  return (
    <section className="bg-gradient-to-b from-white via-[#f1f8fc]/70 to-white py-24 border-y border-slate-200/80 relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#2196c8]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(33,150,200,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 relative"
        >
          {/* Subtle luminous halo behind header */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-32 bg-gradient-to-r from-[#2196c8]/15 via-sky-300/10 to-[#E8961E]/15 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Graphic Badge */}
          <div className="flex justify-center mb-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#2196c8]/30 shadow-[0_4px_20px_rgba(33,150,200,0.12)]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#2196c8] to-[#56c2ed] text-white flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-xs">explore</span>
              </div>
              <span className="text-xs font-black tracking-wider uppercase bg-gradient-to-r from-[#14648e] to-[#2196c8] bg-clip-text text-transparent">
                Secteurs d&apos;Activité Clés
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#2196c8]/40" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest hidden sm:inline">
                8 Domaines Phares
              </span>
            </div>
          </div>

          {/* Heading */}
          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Explorez les Métiers{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#2196c8] via-[#1a7bab] to-[#E8961E] bg-clip-text text-transparent">
                les Plus Recherchés
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-2.5 text-[#2196c8]/40 -z-10"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                fill="none"
              >
                <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 mt-3 font-normal max-w-2xl mx-auto leading-relaxed">
            Accédez aux opportunités les plus convoitées par les grandes entreprises et startups leaders du marché algérien.
          </p>

          {/* Rich Visual Metric Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-[#2196c8]/50 transition-colors">
              <span className="material-symbols-outlined text-sm text-[#2196c8]">trending_up</span>
              <span>Forte Demande 2026</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-amber-400/50 transition-colors">
              <span className="material-symbols-outlined text-sm text-[#E8961E]">stars</span>
              <span>Profils Juniors & Experts</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700 hover:border-emerald-400/50 transition-colors">
              <span className="material-symbols-outlined text-sm text-emerald-600">handshake</span>
              <span>Recrutements Immédiats</span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <Link
                href={`/jobs?q=${encodeURIComponent(cat.label)}`}
                className="group bg-white rounded-3xl p-6 border border-slate-200/80 hover:border-[#2196c8]/60 hover:shadow-[0_20px_35px_-12px_rgba(33,150,200,0.18)] transition-all duration-300 flex items-center gap-4 h-full relative overflow-hidden"
              >
                <div className={`w-14 h-14 rounded-2xl ${cat.bg} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-xs`}>
                  <span className={`material-symbols-outlined text-2xl ${cat.iconColor}`}>
                    {cat.icon}
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-outfit font-bold text-slate-900 group-hover:text-[#2196c8] transition-colors text-base truncate">
                    {cat.label}
                  </h3>
                  <span className="inline-block px-2.5 py-0.5 mt-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold group-hover:bg-[#e0f5fc] group-hover:text-[#14648e] transition-colors">
                    {cat.count}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
