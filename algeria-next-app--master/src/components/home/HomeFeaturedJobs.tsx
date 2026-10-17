"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { LiveJob } from "./types";

interface HomeFeaturedJobsProps {
  jobs: LiveJob[];
}

export function HomeFeaturedJobs({ jobs }: HomeFeaturedJobsProps) {
  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full relative">
      {/* Ambient background aura */}
      <div className="absolute top-10 left-10 w-96 h-64 bg-[#2196c8]/8 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-80 h-64 bg-[#E8961E]/8 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Enhanced Title Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative bg-gradient-to-r from-white/95 via-white/85 to-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-[0_10px_35px_-10px_rgba(33,150,200,0.12)] mb-12 overflow-hidden"
      >
        {/* Subtle decorative background watermark / pattern */}
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#2196c8]/5 to-transparent pointer-events-none" />
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-[#2196c8]/10 via-[#E8961E]/5 to-transparent blur-2xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6">
            {/* Visual Icon Anchor */}
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#0a1628] via-[#0f223f] to-[#2196c8] text-white flex items-center justify-center shadow-lg shadow-cyan-950/20 border border-cyan-400/30 shrink-0 relative group">
              <span className="material-symbols-outlined text-2xl sm:text-3xl text-cyan-300">
                bolt
              </span>
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8961E] opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#E8961E] border-2 border-white" />
              </span>
            </div>

            <div>
              {/* Badges / Pill Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[#E8961E] text-xs font-black tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#E8961E] animate-pulse" />
                  <span>Opportunités en Direct</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-50 border border-cyan-200/80 text-[#14648e] text-xs font-semibold">
                  <span className="material-symbols-outlined text-xs text-[#2196c8]">verified</span>
                  <span>Sélection Vérifiée AJS</span>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
                  <span className="material-symbols-outlined text-xs text-emerald-600">timer</span>
                  <span>Mises à jour quotidiennes</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-outfit text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Offres d&apos;Emploi{" "}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#2196c8] via-[#1a7bab] to-[#E8961E] bg-clip-text text-transparent">
                    à la Une
                  </span>
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full h-2 text-[#2196c8]/40"
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>

              <p className="text-slate-500 text-xs sm:text-sm mt-2 max-w-xl font-normal leading-relaxed">
                Postulez immédiatement aux postes clés ouverts par les entreprises partenaires de l&apos;Algeria Job Summit.
              </p>
            </div>
          </div>

          {/* Action Button */}
          <Link
            href="/jobs"
            className="self-start lg:self-center inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200/90 hover:border-[#2196c8] text-slate-800 hover:text-[#14648e] font-outfit font-bold text-xs sm:text-sm shadow-xs hover:shadow-md hover:shadow-cyan-500/15 transition-all duration-300 group shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-[#e0f5fc] text-[#2196c8] flex items-center justify-center group-hover:bg-[#2196c8] group-hover:text-white transition-colors duration-300">
              <span className="material-symbols-outlined text-lg">work</span>
            </div>
            <div className="text-left">
              <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold group-hover:text-[#2196c8] transition-colors">Explorer tout</div>
              <div className="flex items-center gap-1.5 leading-tight font-extrabold text-slate-900 group-hover:text-[#14648e]">
                <span>Toutes les offres</span>
                <span className="material-symbols-outlined text-base group-hover:translate-x-1.5 transition-transform duration-300 text-[#2196c8]">
                  arrow_forward
                </span>
              </div>
            </div>
          </Link>
        </div>
      </motion.div>

      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {jobs.map((job: any, index: number) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#2196c8]/60 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-15px_rgba(33,150,200,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden shimmer-card hover-lift"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    {job.logoUrl ? (
                      <div className="w-13 h-13 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-1.5 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                        <img
                          src={job.logoUrl}
                          alt={job.companyName || job.company || "Entreprise"}
                          className="w-full h-full object-contain rounded-xl"
                        />
                      </div>
                    ) : (
                      <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#2196c8] to-[#14648e] text-white font-outfit font-black flex items-center justify-center text-base shadow-sm border border-white/20 shrink-0 group-hover:scale-105 transition-transform duration-300">
                        {(job.companyName || job.company || "ENT").substring(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-outfit font-black text-slate-900 group-hover:text-[#2196c8] transition-colors text-lg leading-snug capitalize">
                        {job.title}
                      </h3>
                      <p className="text-xs font-black text-slate-800 mt-0.5 flex items-center gap-1.5 capitalize">
                        <span>{job.companyName || job.company || "Entreprise Partenaire AJS"}</span>
                        <span className="material-symbols-outlined text-[15px] text-[#E8961E]">verified</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold shrink-0">
                    {job.contractType || job.type || "CDI"}
                  </span>
                </div>

                {/* Tags & Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 text-slate-700 text-xs font-semibold">
                    <span className="material-symbols-outlined text-sm text-slate-500">location_on</span>
                    {job.location || "Alger"}
                  </span>
                  {job.salary && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/70 text-xs font-semibold">
                      <span className="material-symbols-outlined text-sm text-amber-600">payments</span>
                      {job.salary}
                    </span>
                  )}
                  {job.skills &&
                    job.skills.slice(0, 3).map((sk: string) => (
                      <span
                        key={sk}
                        className="px-3 py-1 rounded-full bg-[#e0f5fc] text-[#14648e] border border-[#b8e8f9] text-xs font-bold"
                      >
                        {sk}
                      </span>
                    ))}
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString("fr-FR")
                    : job.posted || "Aujourd'hui"}
                </span>
                <Link
                  href="/jobs"
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2196c8] to-[#14648e] hover:from-[#E8961E] hover:to-[#ea580c] text-white text-xs font-extrabold transition-all duration-300 shadow-md shadow-cyan-600/20 hover:shadow-orange-500/30 flex items-center gap-1.5"
                >
                  <span>Postuler</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)] text-center max-w-2xl mx-auto overflow-hidden"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2196c8]/10 via-[#2196c8]/5 to-[#E8961E]/10 border border-[#2196c8]/20 text-[#2196c8] flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-3xl">work_outline</span>
          </div>
          <h3 className="font-outfit text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Ouverture des recrutements du Sommet
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 max-w-lg mx-auto">
            Les entreprises partenaires préparent actuellement la publication de leurs offres d&apos;emploi exclusives. Créez votre compte candidat ou recruteur pour participer au sommet.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#2196c8] to-[#14648e] text-white text-xs sm:text-sm font-bold shadow-md shadow-cyan-600/20 hover:from-[#E8961E] hover:to-[#ea580c] transition-all"
            >
              <span>Créer un profil candidat</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold transition-colors"
            >
              <span>Espace Recruteur</span>
            </Link>
          </div>
        </motion.div>
      )}
    </section>
  );
}
