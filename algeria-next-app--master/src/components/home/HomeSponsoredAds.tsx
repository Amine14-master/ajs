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
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8961E] animate-ping" />
          <span className="font-outfit text-xs font-black uppercase tracking-wider text-[#E8961E]">
            Campagnes Sponsorisées • Partenaires Officiels AJS
          </span>
        </div>
        <Link
          href="/dashboard/school"
          className="text-xs font-bold text-slate-500 hover:text-[#2196c8] transition-colors flex items-center gap-1 group"
        >
          <span>Diffuser votre formation</span>
          <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {approvedAds.map((ad) => (
          <motion.div
            key={ad.id}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/90 hover:border-amber-400/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(232,150,30,0.18)] transition-all flex flex-col justify-between overflow-hidden shimmer-card"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-50 text-[#E8961E] text-[11px] font-black uppercase tracking-wider border border-amber-200/80 flex items-center gap-1.5 shadow-2xs">
                  <span className="material-symbols-outlined text-[13px] icon-fill">verified</span>
                  <span>Sponsorisé • {ad.centerName}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                  {ad.placement}
                </span>
              </div>

              {ad.bannerUrl && (
                <div className="w-full h-44 rounded-2xl overflow-hidden bg-slate-900 shadow-inner relative">
                  <img
                    src={ad.bannerUrl}
                    alt={ad.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
                </div>
              )}

              <h3 className="font-outfit font-extrabold text-slate-900 text-lg group-hover:text-[#2196c8] transition-colors leading-snug">
                {ad.title}
              </h3>
              {ad.description && (
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {ad.description}
                </p>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Public cible : <strong className="text-slate-800 font-bold">{ad.targetAudience}</strong>
              </span>
              {ad.linkUrl ? (
                <a
                  href={ad.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-slate-900 hover:bg-[#E8961E] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
                >
                  <span>Découvrir</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              ) : (
                <Link
                  href="/dashboard/school"
                  className="px-4 py-2 rounded-full bg-[#2196c8] hover:bg-[#14648e] text-white text-xs font-bold transition-all shadow-sm shadow-cyan-600/20"
                >
                  En savoir plus
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
