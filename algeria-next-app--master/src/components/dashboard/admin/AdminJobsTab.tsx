"use client";

import React from "react";
import { AdminJob } from "./types";

interface AdminJobsTabProps {
  realJobs: AdminJob[];
  onHighlightJob: (title?: string) => void;
  onDeleteJob: (jobId: string, title?: string) => void;
}

export const AdminJobsTab: React.FC<AdminJobsTabProps> = ({
  realJobs,
  onHighlightJob,
  onDeleteJob,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg text-slate-900">Gestion et Modération des Offres</h3>
          <p className="text-xs text-slate-500">
            Consultez et gérez la mise en avant ou la suppression des offres d&apos;emploi réelles publiées.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-blue-50 text-[#3662e3] text-xs font-bold border border-blue-200">
          {realJobs.length} Offre{realJobs.length > 1 ? "s" : ""} active{realJobs.length > 1 ? "s" : ""}
        </span>
      </div>

      {realJobs.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {realJobs.map((job) => (
            <div
              key={job.id}
              className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#3662e3] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">work</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-slate-900 text-sm">{job.title || "Offre d'emploi"}</h4>
                    {job.contractType && (
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold">
                        {job.contractType}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {job.companyName || "Entreprise"} • {job.location || "Algérie"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  Actif
                </span>
                <button
                  onClick={() => onHighlightJob(job.title)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#ed952b] text-xs font-semibold text-slate-700 hover:text-white transition-colors cursor-pointer"
                >
                  Mettre à la une
                </button>
                <button
                  onClick={() => onDeleteJob(job.id, job.title)}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-semibold text-rose-700 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-16 text-center">
          <span className="material-symbols-outlined text-6xl text-slate-300 mb-3 block">
            work_off
          </span>
          <h4 className="font-bold text-lg text-slate-800 mb-1">
            Aucune offre publiée pour le moment
          </h4>
          <p className="text-xs text-slate-400">
            Les offres publiées par les entreprises vérifiées apparaîtront ici en direct.
          </p>
        </div>
      )}
    </div>
  );
};
