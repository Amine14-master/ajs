"use client";

import React from "react";
import Link from "next/link";
import { TrainingAdvertisement } from "@/lib/db";

interface JobsSponsoredAdProps {
  ad: TrainingAdvertisement | null;
}

export function JobsSponsoredAd({ ad }: JobsSponsoredAdProps) {
  if (!ad) return null;

  return (
    <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-blue-500/10 border border-amber-300/60 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition-all">
      <div className="flex items-start sm:items-center gap-4">
        {ad.bannerUrl ? (
          <div className="w-20 h-16 rounded-xl overflow-hidden bg-slate-900 shrink-0 shadow-sm">
            <img
              src={ad.bannerUrl}
              alt="Ad"
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-12 h-12 rounded-xl bg-[#ed952b]/15 text-[#ed952b] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
        )}

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded-full bg-[#ed952b] text-white text-[10px] font-black uppercase tracking-wider">
              Sponsorisé
            </span>
            <span className="text-xs font-bold text-slate-700">
              {ad.centerName}
            </span>
          </div>
          <h3 className="font-bold text-slate-900 text-sm sm:text-base">
            {ad.title}
          </h3>
          {ad.description && (
            <p className="text-xs text-slate-600 line-clamp-1 max-w-xl">
              {ad.description}
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 w-full sm:w-auto flex items-center justify-end">
        {ad.linkUrl ? (
          <a
            href={ad.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#ed952b] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>Découvrir la formation</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        ) : (
          <Link
            href="/dashboard/school"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all flex items-center justify-center"
          >
            Voir les détails
          </Link>
        )}
      </div>
    </div>
  );
}
