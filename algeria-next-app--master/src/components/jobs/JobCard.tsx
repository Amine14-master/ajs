"use client";

import React, { useState } from "react";
import { Job } from "./types";

interface JobCardProps {
  job: Job;
  alreadyApplied: boolean;
  timeAgo: (timestamp?: number) => string;
  onSelect: () => void;
  onApply: () => void;
}

export function JobCard({
  job,
  alreadyApplied,
  timeAgo,
  onSelect,
  onApply,
}: JobCardProps) {
  const [logoError, setLogoError] = useState(false);

  const getContractColor = (contract?: string) => {
    switch (contract?.toUpperCase()) {
      case "CDI":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/90";
      case "CDD":
        return "bg-[#e0f5fc] text-[#14648e] border-[#b8e8f9]";
      case "STAGE":
        return "bg-[#e0f5fc] text-[#2196c8] border-[#b8e8f9]";
      case "FREELANCE":
        return "bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const companyName = job.companyName?.trim() || "Entreprise Partenaire";
  const initials = companyName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase() || "EP";

  const hasRealLogo = Boolean(job.logoUrl && !logoError);

  return (
    <div
      onClick={onSelect}
      className="group relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-2xs hover:shadow-[0_12px_28px_-8px_rgba(33,150,200,0.14)] hover:border-[#f97316]/60 transition-all cursor-pointer overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
    >
      <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
        {hasRealLogo ? (
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200 shadow-2xs p-1.5 flex items-center justify-center shrink-0 group-hover:border-[#f97316]/50 group-hover:scale-105 transition-all duration-300 overflow-hidden">
            <img
              src={job.logoUrl}
              alt={companyName}
              className="w-full h-full object-contain rounded-xl"
              onError={() => setLogoError(true)}
            />
          </div>
        ) : (
          <div
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${
              job.logoBg || "bg-gradient-to-br from-[#2196c8] to-[#14648e]"
            } text-white font-outfit font-black flex items-center justify-center text-base sm:text-lg shadow-xs shrink-0 border border-white/20 group-hover:scale-105 transition-transform duration-300`}
          >
            {initials}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 group-hover:bg-[#fff7ed] border border-slate-200/90 group-hover:border-[#fed7aa] text-[#0f172a] transition-colors">
              <span className="material-symbols-outlined text-[15px] text-[#f97316]">
                verified
              </span>
              <span className="font-outfit font-black text-[#0f172a] text-xs sm:text-sm tracking-tight capitalize">
                {companyName}
              </span>
            </div>

            <span
              className={`px-3 py-0.5 rounded-full text-xs font-bold border ${getContractColor(
                job.contractType
              )}`}
            >
              {job.contractType || "CDI"}
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 text-xs font-medium border border-slate-200/80">
              <span className="material-symbols-outlined text-[13px] text-[#f97316]">
                location_on
              </span>
              <span className="capitalize">{job.location || "Algérie"}</span>
            </span>

            <span className="text-xs text-slate-400 font-medium ml-auto sm:ml-0 inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>{timeAgo(job.createdAt)}</span>
            </span>
          </div>

          <h3 className="font-outfit font-black text-[#0f172a] text-lg sm:text-xl group-hover:text-[#2196c8] transition-colors leading-snug tracking-tight mt-1 capitalize">
            {job.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 line-clamp-2 max-w-2xl leading-relaxed text-pretty">
            {job.description ? job.description.replace(/[*#_]/g, "") : ""}
          </p>

          {job.skills && job.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.skills.slice(0, 5).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-lg bg-slate-50 text-slate-700 text-[11px] font-semibold border border-slate-200/80 group-hover:bg-[#eef8fc] group-hover:text-[#14648e] group-hover:border-[#b8e8f9] transition-colors"
                >
                  {sk}
                </span>
              ))}
              {job.skills.length > 5 && (
                <span className="px-2 py-0.5 text-[11px] font-bold text-[#f97316]">
                  +{job.skills.length - 5}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action / Salary block */}
      <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3.5 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
        <div className="text-left md:text-right">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Rémunération
          </div>
          <span className="text-xs sm:text-sm font-black text-[#c2410c] flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-[#f97316]">payments</span>
            <span>{job.salary || "Négociable"}</span>
          </span>
        </div>

        {alreadyApplied ? (
          <span className="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-black inline-flex items-center gap-1.5 shadow-2xs">
            <span className="material-symbols-outlined text-sm text-emerald-600 font-black">
              check_circle
            </span>
            <span>Candidature transmise</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onApply();
            }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2196c8] to-[#14648e] group-hover:from-[#f97316] group-hover:to-[#ea580c] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-sm cursor-pointer"
          >
            <span>Postuler</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        )}
      </div>
    </div>
  );
}
