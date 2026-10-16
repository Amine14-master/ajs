"use client";

import React from "react";
import { JobPosting } from "./types";

interface RecruiterPostingsTabProps {
  jobs: JobPosting[];
  onOpenPostJobModal: () => void;
  onViewApplicants: (job: JobPosting) => void;
  onDeleteJob?: (jobId: string, title?: string) => void;
}

export const RecruiterPostingsTab: React.FC<RecruiterPostingsTabProps> = ({
  jobs,
  onOpenPostJobModal,
  onViewApplicants,
  onDeleteJob,
}) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#101b33] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold mb-3 backdrop-blur-sm">
            <span className="material-symbols-outlined text-sm">work</span>
            <span>Campagnes de Recrutement Sommet 2026</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Mes Offres d&apos;Emploi & Candidatures
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
            Gérez vos annonces publiées et accédez directement aux candidats ayant postulé avec leur analyse de matching IA.
          </p>
        </div>

        <button
          onClick={onOpenPostJobModal}
          className="bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white px-5 py-3 rounded-2xl text-xs font-black shadow-lg shadow-amber-500/25 active:scale-95 transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-lg">add_circle</span>
          <span>+ Nouvelle Offre</span>
        </button>
      </div>

      {/* Postings Card */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900">
              Annonces Actives ({jobs.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Sélectionnez une offre pour examiner, convoquer ou accepter les candidats.
            </p>
          </div>
        </div>

        {jobs.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:bg-slate-50/60 rounded-2xl px-3 -mx-3 transition-colors"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black border border-blue-200/60">
                      {job.contractType}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">•</span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-slate-400">
                        location_on
                      </span>
                      {job.location}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                    {job.title}
                  </h4>

                  {job.skills && job.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {job.skills.map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200/60"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                  <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-black border border-amber-200/60 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm text-amber-600">
                      groups
                    </span>
                    <span>{job.applicantCount || 0} candidat{(job.applicantCount || 0) > 1 ? "s" : ""}</span>
                  </span>

                  <button
                    onClick={() => onViewApplicants(job)}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <span>Gérer les candidats</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>

                  {onDeleteJob && (
                    <button
                      onClick={() => onDeleteJob(job.id, job.title)}
                      title="Supprimer cette offre"
                      className="p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-all cursor-pointer hover:shadow-xs active:scale-95 flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <div className="w-14 h-14 rounded-2xl bg-white text-slate-300 flex items-center justify-center mx-auto mb-3 shadow-xs border border-slate-100">
              <span className="material-symbols-outlined text-3xl">work_outline</span>
            </div>
            <h4 className="font-extrabold text-sm text-slate-700">Aucune offre active</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Publiez votre première offre d&apos;emploi pour lancer votre recrutement pour le Sommet.
            </p>
            <button
              onClick={onOpenPostJobModal}
              className="mt-4 bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white px-5 py-2.5 rounded-xl text-xs font-black shadow-md shadow-amber-500/20 transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              <span>+ Créer une offre</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
