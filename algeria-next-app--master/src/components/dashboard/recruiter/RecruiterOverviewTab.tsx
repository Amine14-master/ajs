"use client";

import React from "react";
import { CompanyProfile, JobPosting, CandidateInfo } from "./types";

interface RecruiterOverviewTabProps {
  company: CompanyProfile | null;
  jobs: JobPosting[];
  candidatesDb: CandidateInfo[];
  onViewAllPostings: () => void;
  onViewApplicants: (job: JobPosting) => void;
  onOpenPostJobModal: () => void;
}

export const RecruiterOverviewTab: React.FC<RecruiterOverviewTabProps> = ({
  company,
  jobs,
  candidatesDb,
  onViewAllPostings,
  onViewApplicants,
  onOpenPostJobModal,
}) => {
  const isApproved = company?.status === "approved";
  const isPending = company?.status === "pending";
  const isRejected = company?.status === "rejected";

  const totalApplicants = jobs.reduce((sum, j) => sum + (j.applicantCount || 0), 0);

  return (
    <div className="space-y-8">
      {/* Pending Account Alert */}
      {isPending && (
        <div className="bg-gradient-to-r from-amber-50 to-amber-100/60 border border-amber-200/80 rounded-2xl p-5 flex items-start gap-4 text-amber-900 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">hourglass_top</span>
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-amber-950">
              Compte Entreprise en attente d&apos;approbation par l&apos;administrateur
            </h4>
            <p className="text-xs text-amber-800/90 mt-1 leading-relaxed">
              Votre inscription est bien enregistrée. L&apos;administrateur vérifie actuellement vos informations. Vous pourrez publier des offres et contacter des candidats dès que votre compte sera approuvé.
            </p>
          </div>
        </div>
      )}

      {/* Rejected Account Alert */}
      {isRejected && (
        <div className="bg-gradient-to-r from-rose-50 to-rose-100/60 border border-rose-200/80 rounded-2xl p-5 flex items-start gap-4 text-rose-900 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-700 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">cancel</span>
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-rose-950">Accès Entreprise Refusé</h4>
            <p className="text-xs text-rose-800/90 mt-1 leading-relaxed">
              Votre demande d&apos;accès recruteur n&apos;a pas été validée. Veuillez contacter le support Algeria Job Summit pour plus d&apos;informations.
            </p>
          </div>
        </div>
      )}

      {/* Recruiter Welcome Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-[#0d182e] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 -mb-16 w-60 h-60 bg-[#ed952b]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15 text-xs font-bold mb-3 backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm text-[#ed952b]">stars</span>
              <span>Espace Entreprise • Algeria Job Summit 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bonjour, {company?.companyName || "Entreprise"} 👋
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
              Gérez vos offres de recrutement, examinez les candidatures avec le score de matching IA et invitez directement les profils de la Cvthèque nationale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenPostJobModal}
              className="bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white px-5 py-3 rounded-2xl text-xs font-black shadow-lg shadow-amber-500/25 active:scale-95 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>+ Publier une offre</span>
            </button>
            <button
              onClick={onViewAllPostings}
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-2xl text-xs font-bold border border-white/20 backdrop-blur-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">work</span>
              <span>Mes offres ({jobs.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Balanced KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Jobs */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:border-blue-300/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
              Offres Publiées
            </span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">work</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="font-extrabold text-3xl text-slate-900">{jobs.length}</p>
            <span className="inline-block mt-1 text-[11px] font-bold text-blue-600">
              {jobs.length > 0 ? "Offres actives en ligne" : "Aucune offre pour l'instant"}
            </span>
          </div>
        </div>

        {/* Metric 2: CV Database */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:border-indigo-300/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
              Talents Cvthèque
            </span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">groups</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="font-extrabold text-3xl text-indigo-600">{candidatesDb.length}</p>
            <span className="inline-block mt-1 text-[11px] font-bold text-indigo-600">
              Profils qualifiés disponibles
            </span>
          </div>
        </div>

        {/* Metric 3: Total Applicants */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:border-amber-300/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
              Candidatures Totales
            </span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-xl">person_search</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="font-extrabold text-3xl text-amber-600">{totalApplicants}</p>
            <span className="inline-block mt-1 text-[11px] font-bold text-amber-700">
              Postulations enregistrées
            </span>
          </div>
        </div>

        {/* Metric 4: Recruiter Status */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between hover:border-emerald-300/80 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
              Accès Recruteur
            </span>
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                isApproved
                  ? "bg-emerald-50 text-emerald-600"
                  : isRejected
                  ? "bg-rose-50 text-rose-600"
                  : "bg-amber-50 text-amber-600"
              }`}
            >
              <span className="material-symbols-outlined text-xl">
                {isApproved ? "verified" : isRejected ? "cancel" : "hourglass_top"}
              </span>
            </div>
          </div>
          <div className="mt-4">
            {isApproved ? (
              <>
                <p className="font-extrabold text-xl text-emerald-600 flex items-center gap-1.5">
                  Vérifié & Actif
                </p>
                <span className="inline-block mt-1 text-[11px] font-bold text-emerald-700">
                  Accès Entreprise validé
                </span>
              </>
            ) : isRejected ? (
              <>
                <p className="font-extrabold text-xl text-rose-600 flex items-center gap-1.5">
                  Refusé
                </p>
                <span className="inline-block mt-1 text-[11px] font-bold text-rose-700">
                  Contactez le support
                </span>
              </>
            ) : (
              <>
                <p className="font-extrabold text-xl text-amber-600 flex items-center gap-1.5">
                  En Attente
                </p>
                <span className="inline-block mt-1 text-[11px] font-bold text-amber-700">
                  Validation en cours
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recent Job Postings List */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900 tracking-tight">
              Offres Récemment Publiées
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Consultez vos annonces en direct et le nombre de candidats ayant postulé.
            </p>
          </div>
          <button
            onClick={onViewAllPostings}
            className="text-xs font-extrabold text-[#ed952b] hover:text-orange-600 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>Voir toutes ({jobs.length})</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {jobs.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="py-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:bg-slate-50/60 rounded-2xl px-3 -mx-3 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black border border-blue-100">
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
                      {job.skills.slice(0, 4).map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold"
                        >
                          {sk}
                        </span>
                      ))}
                      {job.skills.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded-lg bg-slate-100 text-slate-400 text-[10px] font-bold">
                          +{job.skills.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-black border border-amber-200/60 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm text-amber-600">
                      person_search
                    </span>
                    <span>{job.applicantCount || 0} candidat{(job.applicantCount || 0) > 1 ? "s" : ""}</span>
                  </span>

                  <button
                    onClick={() => onViewApplicants(job)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Voir les candidats</span>
                    <span className="material-symbols-outlined text-sm">visibility</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <div className="w-14 h-14 rounded-2xl bg-white text-slate-300 flex items-center justify-center mx-auto mb-3 shadow-xs border border-slate-100">
              <span className="material-symbols-outlined text-3xl">work_outline</span>
            </div>
            <h4 className="font-extrabold text-sm text-slate-700">Aucune offre publiée pour le moment</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Publiez votre première offre d&apos;emploi pour recevoir des candidatures et activer le matching IA.
            </p>
            <button
              onClick={onOpenPostJobModal}
              className="mt-4 bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white px-5 py-2.5 rounded-xl text-xs font-black shadow-md shadow-amber-500/20 transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              <span>Publier ma première offre</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
