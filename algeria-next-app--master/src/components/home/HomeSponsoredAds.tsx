"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { TrainingAdvertisement } from "@/lib/db";

interface HomeSponsoredAdsProps {
  approvedAds: TrainingAdvertisement[];
}

export function HomeSponsoredAds({ approvedAds }: HomeSponsoredAdsProps) {
  if (approvedAds.length === 0) return null;

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 pt-10 pb-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-7 gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f97316] animate-ping" />
          <span className="font-outfit text-xs font-black uppercase tracking-wider text-[#c2410c]">
            Formations &amp; Programmes Recommandés • AJS Talents
          </span>
        </div>
        <Link
          href="/dashboard/school"
          className="text-xs font-bold text-[#2196c8] hover:text-[#f97316] transition-colors flex items-center gap-1 group"
        >
          <span>Diffuser votre formation</span>
          <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {approvedAds.map((ad) => (
          <motion.div
            key={ad.id}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="group relative bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-[#f97316]/60 shadow-2xs hover:shadow-[0_14px_30px_-8px_rgba(249,115,22,0.16)] transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#fff7ed] text-[#c2410c] text-[11px] font-black uppercase tracking-wider border border-[#fed7aa] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[13px] text-[#f97316]">school</span>
                  <span className="truncate max-w-[140px]">{ad.centerName}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e0f5fc] text-[#14648e] text-[10px] font-bold border border-[#b8e8f9]">
                  {ad.placement}
                </span>
              </div>

              <div className="w-full py-3.5 px-4 rounded-xl bg-[#eef8fc] border border-[#b8e8f9] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2196c8] to-[#14648e] text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">workspace_premium</span>
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#14648e] block">
                    Formation Certifiante
                  </span>
                  <span className="text-xs font-semibold text-[#0f172a] truncate block">
                    {ad.targetAudience || "Tous profils"}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-outfit font-extrabold text-[#0f172a] text-lg group-hover:text-[#2196c8] transition-colors leading-snug">
                  {ad.title}
                </h3>
                {ad.description && (
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mt-1.5 font-normal">
                    {ad.description}
                  </p>
                )}
              </div>
            </div>

            <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-600">
                Public : <strong className="text-[#0f172a] font-bold">{ad.targetAudience}</strong>
              </span>
              {ad.linkUrl ? (
                <a
                  href={ad.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
                >
                  <span>Consulter</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              ) : (
                <Link
                  href="/dashboard/school"
                  className="px-4 py-2 rounded-full bg-[#2196c8] hover:bg-[#1a7bab] text-white text-xs font-bold transition-all shadow-xs"
                >
                  Détails
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
