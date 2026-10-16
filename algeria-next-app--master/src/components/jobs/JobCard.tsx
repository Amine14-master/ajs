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
        return "bg-blue-50 text-blue-700 border-blue-200/90";
      case "STAGE":
        return "bg-purple-50 text-purple-700 border-purple-200/90";
      case "FREELANCE":
        return "bg-amber-50 text-amber-700 border-amber-200/90";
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
      className="group relative bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-15px_rgba(33,150,200,0.18)] hover:border-[#2196c8]/50 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
    >
      {/* Top Accent Gradient on Hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2196c8] via-[#E8961E] to-[#f58220] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
        {/* Company Avatar / Real Logo */}
        {hasRealLogo ? (
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200/90 shadow-xs p-1.5 flex items-center justify-center shrink-0 group-hover:border-[#2196c8]/40 group-hover:shadow-md group-hover:scale-105 transition-all duration-300 overflow-hidden">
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
              job.logoBg || "bg-gradient-to-br from-[#14648e] via-[#2196c8] to-[#0284c7]"
            } text-white font-outfit font-black flex items-center justify-center text-base sm:text-lg shadow-sm shrink-0 border border-white/20 group-hover:scale-105 transition-transform duration-300`}
          >
            {initials}
          </div>
        )}

        {/* Job Details */}
        <div className="flex-1 min-w-0">
          {/* Header Row: Company Name (BOLD & Attractive) + Badges */}
          <div className="flex items-center gap-2 flex-wrap mb-1">
            {/* Attractive bold company badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 hover:bg-sky-50/80 border border-slate-200/90 hover:border-sky-200 text-slate-900 transition-colors">
              <span className="material-symbols-outlined text-[15px] text-[#E8961E]">
                verified
              </span>
              <span className="font-outfit font-black text-slate-900 text-xs sm:text-sm tracking-tight capitalize">
                {companyName}
              </span>
            </div>

            {/* Contract Badge */}
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-bold border ${getContractColor(
                job.contractType
              )}`}
            >
              {job.contractType || "CDI"}
            </span>

            {/* Location */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100/90 text-slate-600 text-xs font-medium border border-slate-200/60">
              <span className="material-symbols-outlined text-[13px] text-slate-400">
                location_on
              </span>
              <span className="capitalize">{job.location || "Algérie"}</span>
            </span>

            {/* Publication Date */}
            <span className="text-xs text-slate-400 font-medium ml-auto sm:ml-0 inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>{timeAgo(job.createdAt)}</span>
            </span>
          </div>

          {/* Job Title */}
          <h3 className="font-outfit font-black text-slate-900 text-lg sm:text-xl group-hover:text-[#2196c8] transition-colors leading-snug tracking-tight mt-1 capitalize">
            {job.title}
          </h3>

          {/* Clean Description Excerpt */}
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5 line-clamp-2 max-w-2xl leading-relaxed">
            {job.description ? job.description.replace(/[*#_]/g, "") : ""}
          </p>

          {/* Skills pills */}
          {job.skills && job.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.skills.slice(0, 5).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-lg bg-slate-50 text-slate-600 text-[11px] font-semibold border border-slate-200/70 group-hover:bg-[#2196c8]/5 group-hover:text-[#14648e] group-hover:border-[#2196c8]/20 transition-colors"
                >
                  {sk}
                </span>
              ))}
              {job.skills.length > 5 && (
                <span className="px-2 py-0.5 text-[11px] font-bold text-slate-400">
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
          <span className="text-xs sm:text-sm font-black text-emerald-600 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">payments</span>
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
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-md shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
          >
            <span>Postuler</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        )}
      </div>
    </div>
  );
}
