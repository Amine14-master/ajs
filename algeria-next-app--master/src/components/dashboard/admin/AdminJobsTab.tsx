"use client";

import React, { useState, useMemo } from "react";
import { AdminJob } from "./types";

interface AdminJobsTabProps {
  realJobs: AdminJob[];
  onToggleHighlightJob: (jobId: string, currentHighlighted?: boolean, title?: string) => void;
  onDeleteJob: (jobId: string, title?: string) => void;
}

export const AdminJobsTab: React.FC<AdminJobsTabProps> = ({
  realJobs,
  onToggleHighlightJob,
  onDeleteJob,
}) => {
  const [search, setSearch] = useState("");

  const filteredJobs = useMemo(() => {
    if (!search.trim()) return realJobs;
    const q = search.toLowerCase();
    return realJobs.filter(
      (job) =>
        job.title?.toLowerCase().includes(q) ||
        job.companyName?.toLowerCase().includes(q) ||
        job.location?.toLowerCase().includes(q) ||
        job.sector?.toLowerCase().includes(q) ||
        job.contractType?.toLowerCase().includes(q)
    );
  }, [realJobs, search]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900">Gestion et Modération des Offres</h3>
          <p className="text-xs text-slate-500">
            Consultez et gérez la mise en avant ou la suppression des offres d&apos;emploi réelles publiées.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher une offre..."
              className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#3662e3]"
            />
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-[#3662e3] text-xs font-bold border border-blue-200 shrink-0">
            {filteredJobs.length} / {realJobs.length} Offre{realJobs.length > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {filteredJobs.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  job.isHighlighted
                    ? "bg-amber-100 text-amber-700 border border-amber-300"
                    : "bg-blue-50 text-[#3662e3]"
                }`}>
                  <span className="material-symbols-outlined text-xl">
                    {job.isHighlighted ? "star" : "work"}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-slate-900 text-sm">{job.title || "Offre d'emploi"}</h4>
                    {job.isHighlighted && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold border border-amber-300 flex items-center gap-1">
                        <span>✨</span>
                        <span>À la une</span>
                      </span>
                    )}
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

              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  Actif
                </span>
                <button
                  onClick={() => onToggleHighlightJob(job.id, job.isHighlighted, job.title)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 ${
                    job.isHighlighted
                      ? "bg-amber-500 hover:bg-amber-600 text-white"
                      : "bg-slate-100 hover:bg-[#ed952b] text-slate-700 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">
                    {job.isHighlighted ? "star_half" : "star"}
                  </span>
                  <span>{job.isHighlighted ? "Retirer de la une" : "Mettre à la une"}</span>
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
            {search ? "Aucune offre ne correspond à votre recherche" : "Aucune offre publiée pour le moment"}
          </h4>
          <p className="text-xs text-slate-400">
            {search ? "Essayez d'autres mots-clés." : "Les offres publiées par les entreprises vérifiées apparaîtront ici en direct."}
          </p>
        </div>
      )}
    </div>
  );
};
