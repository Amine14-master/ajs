"use client";

import React from "react";
import { Job } from "./types";

interface JobDetailModalProps {
  job: Job | null;
  applied: boolean;
  applying: boolean;
  timeAgo: (timestamp?: number) => string;
  onClose: () => void;
  onApply: (job: Job) => void;
}

export function JobDetailModal({
  job,
  applied,
  applying,
  timeAgo,
  onClose,
  onApply,
}: JobDetailModalProps) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-20 pb-6">
      <div className="bg-white rounded-xl max-w-3xl w-full shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-200 text-slate-900 max-h-[85vh] flex flex-col overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 sm:px-8 pb-4 border-b border-slate-100 shrink-0 bg-white">
          <div className="flex items-center gap-4">
            {job.logoUrl ? (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src={job.logoUrl}
                  alt={job.companyName || "Entreprise"}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            ) : (
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${
                  job.logoBg || "bg-gradient-to-br from-[#2196c8] to-[#14648e]"
                } text-white font-outfit font-black flex items-center justify-center text-lg shadow-sm shrink-0`}
              >
                {(job.companyName || "ENT").substring(0, 3).toUpperCase()}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e0f5fc] text-[#14648e] text-xs font-bold border border-[#b8e8f9]">
                  {job.contractType || "CDI"}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {timeAgo(job.createdAt)}
                </span>
              </div>
              <h3 className="font-outfit font-black text-xl sm:text-2xl text-[#0f172a] mt-1 capitalize">
                {job.title}
              </h3>
              <p className="text-sm font-extrabold text-slate-800 mt-0.5 flex items-center gap-1.5 capitalize">
                <span>{job.companyName || "Entreprise Partenaire"}</span>
                <span className="material-symbols-outlined text-[15px] text-[#f97316]">verified</span>
                <span className="text-xs font-normal text-slate-500 capitalize">• {job.location || "Algérie"}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-500 hover:text-slate-700 transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:px-8 space-y-6">
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Description du Poste & Missions
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase block">
                Localisation
              </span>
              <span className="font-semibold text-slate-900 text-sm">
                {job.location}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-slate-500 uppercase block">
                Rémunération
              </span>
              <span className="font-semibold text-slate-900 text-sm">
                {job.salary || "Négociable"}
              </span>
            </div>
          </div>

          {job.skills && job.skills.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                Compétences & Technologies Requises
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {job.skills.map((sk, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium text-xs border border-slate-200/80"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="flex items-center justify-end gap-3 p-5 sm:px-8 border-t border-slate-100 bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
          >
            Fermer
          </button>

          {applied ? (
            <div className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs sm:text-sm font-semibold shadow-sm">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>Candidature transmise</span>
            </div>
          ) : (
            <button
              type="button"
              disabled={applying}
              onClick={() => onApply(job)}
              className="bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white font-bold py-2.5 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-[#f97316]/25 disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">send</span>
              <span>{applying ? "Envoi..." : "Postuler"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
