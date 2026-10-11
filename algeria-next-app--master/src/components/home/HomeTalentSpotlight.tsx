"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";

export function HomeTalentSpotlight() {
  return (
    <section className="py-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gradient-to-br from-white via-[#f0f7fc] to-[#e1f2fc] rounded-3xl p-8 sm:p-12 lg:p-14 border-2 border-sky-100 shadow-[0_20px_50px_rgba(33,150,200,0.08)] relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Glow ambient background circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#2196c8]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-[#E8961E]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Left Column: Value Proposition & Action (7 cols) */}
        <div className="lg:col-span-7 relative z-10 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-bold text-[#14648e] mb-5 shadow-2xs">
            <span className="material-symbols-outlined text-sm text-[#E8961E]">smart_toy</span>
            <span>CVthèque & Matching IA AJS</span>
          </div>

          <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
            Laissez les Offres Venir à Vous.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-8 max-w-xl">
            Créez votre profil sur l&apos;<strong>Algeria Job Summit</strong> en 2 minutes et déposez votre CV. Notre technologie intelligente analyse vos compétences et présente votre profil directement aux recruteurs en recherche active sans que vous ayez à postuler manuellement.
          </p>

          {/* 3 Value Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-lg mt-0.5 shrink-0">
                check_circle
              </span>
              <span className="text-xs font-bold text-slate-700 leading-snug">
                Accès direct pour 480+ DRH
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-lg mt-0.5 shrink-0">
                check_circle
              </span>
              <span className="text-xs font-bold text-slate-700 leading-snug">
                Score de Matching IA
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-emerald-600 text-lg mt-0.5 shrink-0">
                check_circle
              </span>
              <span className="text-xs font-bold text-slate-700 leading-snug">
                100% Gratuit & Confidentiel
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <Link
              href="/auth/register?role=candidate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm sm:text-base py-3.5 px-8 rounded-full shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
            >
              <span>Créez votre profil et commencez</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </Link>

            <Link
              href="/candidat"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-bold text-sm sm:text-base py-3.5 px-6 rounded-full shadow-xs hover:border-[#2196c8]/40 transition-all hover:text-[#2196c8]"
            >
              <span>En savoir plus</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Interactive AI Matching Simulation Card (5 cols) */}
        <div className="lg:col-span-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl border border-sky-100 flex flex-col gap-5 relative"
          >
            {/* Top Match Status */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#e0f5fc] text-[#14648e] flex items-center justify-center font-bold text-sm">
                  <span className="material-symbols-outlined text-xl">person</span>
                </div>
                <div>
                  <h4 className="font-outfit font-bold text-xs sm:text-sm text-slate-900">
                    Amina B. • Développeuse Fullstack
                  </h4>
                  <span className="text-[11px] text-slate-400 font-medium">
                    Inscrite il y a 2h • Alger
                  </span>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold flex items-center gap-1 border border-emerald-200/70">
                <span className="material-symbols-outlined text-sm">verified</span>
                <span>98% Match</span>
              </div>
            </div>

            {/* AI Recommendation Box */}
            <div className="p-4 rounded-2xl bg-[#f8fbfe] border border-sky-100 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#14648e]">
                  Opportunité Détectée
                </span>
                <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                  Entretien Recommandé
                </span>
              </div>
              <h5 className="font-outfit font-extrabold text-sm sm:text-base text-slate-900">
                Senior React & Node.js Developer
              </h5>
              <p className="text-xs text-slate-500">
                Grande Entreprise Télécoms & Digital • Alger (Hybride)
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                  TypeScript
                </span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                  React 19
                </span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                  Node.js
                </span>
                <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-semibold text-slate-600">
                  CDI
                </span>
              </div>
            </div>

            {/* Notification simulated */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/70 border border-orange-200/70 text-xs text-amber-900 font-semibold">
              <span className="material-symbols-outlined text-base text-[#E8961E] shrink-0">
                notifications_active
              </span>
              <span>
                3 recruteurs ont consulté votre CV aujourd&apos;hui
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
