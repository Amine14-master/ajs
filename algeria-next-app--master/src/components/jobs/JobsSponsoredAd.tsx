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
    <div className="p-5 rounded-2xl bg-gradient-to-r from-[#fff7ed] via-white to-[#eef8fc] border border-[#fed7aa] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition-all">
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
          <div className="w-12 h-12 rounded-xl bg-[#fff7ed] border border-[#fed7aa] text-[#f97316] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
        )}

        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-[#f97316] text-white text-[10px] font-black uppercase tracking-wider">
              Sponsorisé
            </span>
            <span className="text-xs font-bold text-[#14648e]">
              {ad.centerName}
            </span>
          </div>
          <h3 className="font-bold text-[#0f172a] text-sm sm:text-base">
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
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#0f172a] hover:bg-[#f97316] text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
          >
            <span>Découvrir la formation</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        ) : (
          <Link
            href="/dashboard/school"
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#2196c8] hover:bg-[#1a7bab] text-white text-xs font-bold transition-all flex items-center justify-center"
          >
            Voir les détails
          </Link>
        )}
      </div>
    </div>
  );
}
