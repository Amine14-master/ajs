"use client";

import React from "react";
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
  const getContractColor = (contract?: string) => {
    switch (contract?.toUpperCase()) {
      case "CDI":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "CDD":
        return "bg-blue-50 text-blue-700 border-blue-200/80";
      case "STAGE":
        return "bg-purple-50 text-purple-700 border-purple-200/80";
      case "FREELANCE":
        return "bg-amber-50 text-amber-700 border-amber-200/80";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <div
      onClick={onSelect}
      className="group relative bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-[#2196c8]/40 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
    >
      {/* Subtle top indicator hover line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2196c8] via-[#E8961E] to-[#f58220] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
        {/* Company Avatar / Monogram */}
        <div
          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl ${
            job.logoBg || "bg-gradient-to-br from-[#2196c8] to-[#14648e]"
          } text-white font-extrabold flex items-center justify-center text-sm sm:text-base shadow-sm shrink-0 border border-white/20 group-hover:scale-105 transition-transform duration-300`}
        >
          {(job.companyName || "AJS").substring(0, 3).toUpperCase()}
        </div>

        {/* Job Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getContractColor(
                job.contractType
              )}`}
            >
              {job.contractType || "CDI"}
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200/60">
              <span className="material-symbols-outlined text-[13px] text-slate-400">
                location_on
              </span>
              <span>{job.location || "Algérie"}</span>
            </span>

            <span className="text-xs text-slate-400 font-medium ml-auto sm:ml-0 inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">schedule</span>
              <span>{timeAgo(job.createdAt)}</span>
            </span>
          </div>

          <h3 className="font-outfit font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-[#2196c8] transition-colors leading-snug truncate">
            {job.title}
          </h3>

          <p className="text-xs font-semibold text-slate-600 mt-0.5 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-[#E8961E]">
              verified
            </span>
            <span>{job.companyName || "Entreprise Algérienne"}</span>
          </p>

          <p className="text-xs text-slate-500 mt-2 line-clamp-2 max-w-2xl leading-relaxed">
            {job.description}
          </p>

          {/* Skills pills */}
          {job.skills && job.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {job.skills.slice(0, 5).map((sk, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-md bg-slate-50 text-slate-600 text-[11px] font-semibold border border-slate-200/70 group-hover:bg-[#2196c8]/5 group-hover:text-[#14648e] group-hover:border-[#2196c8]/20 transition-colors"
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
      <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
        <div className="text-left md:text-right">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Rémunération
          </div>
          <span className="text-xs sm:text-sm font-extrabold text-emerald-600 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">payments</span>
            <span>{job.salary || "Négociable"}</span>
          </span>
        </div>

        {alreadyApplied ? (
          <span className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs">
            <span className="material-symbols-outlined text-sm text-emerald-600">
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
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all shadow-md shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.03] cursor-pointer"
          >
            <span>Postuler</span>
            <span className="material-symbols-outlined text-sm">send</span>
          </button>
        )}
      </div>
    </div>
  );
}
