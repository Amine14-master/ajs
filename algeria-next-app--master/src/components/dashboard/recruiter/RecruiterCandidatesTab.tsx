"use client";

import React from "react";
import { CompanyApplicant, JobPosting, CandidateInfo } from "./types";

interface RecruiterCandidatesTabProps {
  allCompanyApplicants: CompanyApplicant[];
  filteredAllApplicants: CompanyApplicant[];
  jobs: JobPosting[];
  allCandidatesSearch: string;
  setAllCandidatesSearch: (search: string) => void;
  allCandidatesJobFilter: string;
  setAllCandidatesJobFilter: (filter: string) => void;
  allCandidatesStatusFilter: string;
  setAllCandidatesStatusFilter: (status: string) => void;
  onViewAllPostings: () => void;
  onOpenPostJobModal: () => void;
  onNavigateToCvtheque: () => void;
  onUpdateApplicantStatus: (
    applicationId: string,
    candidateId: string,
    newStatus: string,
    jobId?: string
  ) => void;
  onDeleteApplicant: (
    applicationId: string,
    candidateId: string,
    jobId: string
  ) => void;
  onViewCv: (candidate: { name: string; url: string }) => void;
  onSelectCandidateDetail: (app: CompanyApplicant) => void;
  onOpenInviteModal: (candidate: CandidateInfo) => void;
}

export const RecruiterCandidatesTab: React.FC<RecruiterCandidatesTabProps> = ({
  allCompanyApplicants,
  filteredAllApplicants,
  jobs,
  allCandidatesSearch,
  setAllCandidatesSearch,
  allCandidatesJobFilter,
  setAllCandidatesJobFilter,
  allCandidatesStatusFilter,
  setAllCandidatesStatusFilter,
  onViewAllPostings,
  onOpenPostJobModal,
  onNavigateToCvtheque,
  onUpdateApplicantStatus,
  onDeleteApplicant,
  onViewCv,
  onSelectCandidateDetail,
  onOpenInviteModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#101b33] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-3 backdrop-blur-sm">
            <span className="material-symbols-outlined text-sm">person_search</span>
            <span>Gestion des Candidatures & Recrutement Sommet</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Gestion Complète de Tous les Candidats
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
            Visualisez, examinez, acceptez, convoquez en entretien ou refusez toutes les candidatures reçues sur l&apos;ensemble de vos offres.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onViewAllPostings}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all flex items-center gap-1.5 cursor-pointer backdrop-blur-sm"
          >
            <span className="material-symbols-outlined text-sm">work</span>
            <span>Voir mes offres ({jobs.length})</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 sm:gap-4">
        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
          <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">
            Total Candidatures
          </span>
          <p className="font-extrabold text-2xl sm:text-3xl text-slate-900 mt-1">
            {allCompanyApplicants.length}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-amber-200/80 bg-amber-50/30 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
          <span className="text-[11px] font-black text-amber-700 uppercase tracking-wider block">
            En Attente / Reçues
          </span>
          <p className="font-extrabold text-2xl sm:text-3xl text-amber-600 mt-1">
            {allCompanyApplicants.filter((a) => a.status === "applied").length}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-blue-200/80 bg-blue-50/30 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
          <span className="text-[11px] font-black text-blue-700 uppercase tracking-wider block">
            En Cours d&apos;Examen
          </span>
          <p className="font-extrabold text-2xl sm:text-3xl text-blue-600 mt-1">
            {allCompanyApplicants.filter((a) => a.status === "reviewing").length}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-emerald-200/80 bg-emerald-50/30 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
          <span className="text-[11px] font-black text-emerald-700 uppercase tracking-wider block">
            Retenus / Acceptés
          </span>
          <p className="font-extrabold text-2xl sm:text-3xl text-emerald-600 mt-1">
            {allCompanyApplicants.filter((a) => a.status === "selected").length}
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-purple-200/80 bg-purple-50/30 shadow-[0_4px_16px_rgba(0,0,0,0.02)] col-span-2 sm:col-span-1">
          <span className="text-[11px] font-black text-purple-700 uppercase tracking-wider block">
            Entretiens
          </span>
          <p className="font-extrabold text-2xl sm:text-3xl text-purple-600 mt-1">
            {allCompanyApplicants.filter((a) => a.status === "interview").length}
          </p>
        </div>
      </div>

      {/* Filtering Toolbar */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
            search
          </span>
          <input
            type="text"
            value={allCandidatesSearch}
            onChange={(e) => setAllCandidatesSearch(e.target.value)}
            placeholder="Filtrer par nom, compétence, titre, wilaya..."
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-800 focus:border-blue-500 focus:outline-none bg-slate-50 focus:bg-white transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Job Filter Dropdown */}
          <div className="relative min-w-[200px]">
            <select
              value={allCandidatesJobFilter}
              onChange={(e) => setAllCandidatesJobFilter(e.target.value)}
              className="w-full pl-3 pr-8 py-2.5 border border-slate-200/80 rounded-xl text-xs font-bold text-slate-700 bg-slate-50 focus:bg-white focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
            >
              <option value="all">Toutes les offres ({allCompanyApplicants.length})</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.applicantCount || 0})
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-base">
              expand_more
            </span>
          </div>

          {/* Status Pills */}
          <div className="flex items-center gap-1 overflow-x-auto">
            {[
              { id: "all", label: "Tous", count: allCompanyApplicants.length },
              {
                id: "applied",
                label: "Reçues",
                count: allCompanyApplicants.filter((a) => a.status === "applied").length,
              },
              {
                id: "reviewing",
                label: "Examen",
                count: allCompanyApplicants.filter((a) => a.status === "reviewing").length,
              },
              {
                id: "selected",
                label: "Acceptés",
                count: allCompanyApplicants.filter((a) => a.status === "selected").length,
              },
              {
                id: "interview",
                label: "Entretiens",
                count: allCompanyApplicants.filter((a) => a.status === "interview").length,
              },
              {
                id: "rejected",
                label: "Refusés",
                count: allCompanyApplicants.filter((a) => a.status === "rejected").length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setAllCandidatesStatusFilter(tab.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  allCandidatesStatusFilter === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 font-extrabold"
                    : "bg-slate-100 hover:bg-slate-200/80 text-slate-600"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* All Applicants Cards Grid / List */}
      {filteredAllApplicants.length > 0 ? (
        <div className="space-y-3.5">
          {filteredAllApplicants.map((app) => (
            <div
              key={app.applicationId}
              className="p-5 rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-md hover:border-slate-300 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
            >
              {/* Left: Info */}
              <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
                <div className="relative shrink-0">
                  <div className="w-13 h-13 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shadow-md shadow-blue-500/15">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                      {app.candidate.photoUrl ? (
                        <img
                          src={app.candidate.photoUrl}
                          alt={app.candidate.firstName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-black text-blue-600 text-lg">
                          {app.candidate.firstName ? app.candidate.firstName[0].toUpperCase() : "C"}
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white shadow-xs ${
                      app.status === "selected"
                        ? "bg-emerald-500"
                        : app.status === "rejected"
                        ? "bg-rose-500"
                        : app.status === "interview"
                        ? "bg-purple-500"
                        : app.status === "reviewing"
                        ? "bg-blue-500"
                        : "bg-amber-400"
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-extrabold text-slate-900 text-base leading-tight">
                      {app.candidate.firstName} {app.candidate.lastName}
                    </h4>

                    {/* Job Badge */}
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200/60 text-[11px] font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px] text-blue-600">work</span>
                      <span>{app.jobTitle}</span>
                    </span>

                    {/* Status Badge */}
                    {app.status === "selected" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-extrabold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px] text-emerald-600">verified</span>
                        <span>Retenu au Sommet</span>
                      </span>
                    )}
                    {app.status === "rejected" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200/80 text-[10px] font-extrabold">
                        Non Retenu
                      </span>
                    )}
                    {app.status === "interview" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200/80 text-[10px] font-extrabold">
                        Convocation Entretien
                      </span>
                    )}
                    {app.status === "reviewing" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 text-[10px] font-extrabold">
                        En cours d&apos;examen
                      </span>
                    )}
                    {app.status === "applied" && (
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80 text-[10px] font-extrabold">
                        Candidature Reçue
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
                    {app.candidate.title && <span className="font-semibold text-slate-700">{app.candidate.title}</span>}
                    {app.candidate.location && (
                      <span className="flex items-center gap-0.5 text-slate-400">
                        <span className="material-symbols-outlined text-[13px]">location_on</span>
                        <span>{app.candidate.location}</span>
                      </span>
                    )}
                    <span className="text-[11px] text-slate-400">
                      Postulé le {new Date(app.appliedAt).toLocaleDateString("fr-FR")}
                    </span>
                  </div>

                  {app.candidate.skills && app.candidate.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {app.candidate.skills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-lg bg-slate-100/90 text-slate-700 text-[10px] font-semibold border border-slate-200/60"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex flex-col sm:items-end gap-2.5 w-full lg:w-auto shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                {/* Quick Accept, Reject, Delete */}
                <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                  <button
                    onClick={() =>
                      onUpdateApplicantStatus(
                        app.applicationId,
                        app.candidateId,
                        "selected",
                        app.jobId
                      )
                    }
                    disabled={app.status === "selected"}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                      app.status === "selected"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                    }`}
                    title="Accepter / Retenir le candidat"
                  >
                    <span className="material-symbols-outlined text-sm">
                      {app.status === "selected" ? "check" : "check_circle"}
                    </span>
                    <span>{app.status === "selected" ? "Accepté" : "Accepter"}</span>
                  </button>

                  <button
                    onClick={() =>
                      onUpdateApplicantStatus(
                        app.applicationId,
                        app.candidateId,
                        "rejected",
                        app.jobId
                      )
                    }
                    disabled={app.status === "rejected"}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                      app.status === "rejected"
                        ? "bg-rose-100 text-rose-800 border border-rose-300 cursor-default"
                        : "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
                    }`}
                    title="Refuser la candidature"
                  >
                    <span className="material-symbols-outlined text-sm">cancel</span>
                    <span>Refuser</span>
                  </button>

                  <button
                    onClick={() =>
                      onDeleteApplicant(app.applicationId, app.candidateId, app.jobId || "")
                    }
                    className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 hover:border-rose-200 flex items-center justify-center transition-all cursor-pointer"
                    title="Supprimer définitivement la candidature"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>

                {/* Additional Tools: CV, Details, Status Select, Invite */}
                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {app.candidate.cvUrl && (
                    <button
                      onClick={() =>
                        onViewCv({
                          name: `${app.candidate.firstName} ${app.candidate.lastName}`,
                          url: app.candidate.cvUrl!,
                        })
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/80 text-xs font-bold transition-colors cursor-pointer"
                      title="Consulter le CV"
                    >
                      <span className="material-symbols-outlined text-sm">description</span>
                      <span>CV</span>
                    </button>
                  )}

                  <button
                    onClick={() => onSelectCandidateDetail(app)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                    title="Voir le profil complet et gérer"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    <span>Détails</span>
                  </button>

                  <button
                    onClick={() => onOpenInviteModal(app.candidate)}
                    className="px-2.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200/80 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                    title="Proposer une autre offre ou inviter"
                  >
                    <span className="material-symbols-outlined text-sm">mail</span>
                    <span>Contacter</span>
                  </button>

                  <select
                    value={app.status}
                    onChange={(e) =>
                      onUpdateApplicantStatus(
                        app.applicationId,
                        app.candidateId,
                        e.target.value,
                        app.jobId
                      )
                    }
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200/80 text-xs font-bold bg-white text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer shadow-xs"
                  >
                    <option value="applied">Reçue</option>
                    <option value="reviewing">En cours d&apos;examen</option>
                    <option value="interview">Convocation Entretien</option>
                    <option value="selected">Retenu au Sommet</option>
                    <option value="rejected">Non Retenu</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white/90 backdrop-blur-md rounded-3xl border border-dashed border-slate-200 p-8 shadow-xs">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 text-[#ed952b] flex items-center justify-center mx-auto mb-3 shadow-xs">
            <span className="material-symbols-outlined text-3xl">people_outline</span>
          </div>
          <h4 className="font-extrabold text-base text-slate-900">
            {allCompanyApplicants.length === 0
              ? "Aucune candidature reçue pour le moment"
              : "Aucun candidat ne correspond à vos filtres"}
          </h4>
          <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
            {allCompanyApplicants.length === 0
              ? "Publiez davantage d'offres ou parcourez la Cvthèque pour inviter des profils ciblés à postuler."
              : "Essayez de modifier votre mot-clé de recherche, le filtre d'offre ou le statut sélectionné."}
          </p>
          {allCompanyApplicants.length === 0 ? (
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                onClick={onOpenPostJobModal}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ed952b] to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-black shadow-xs transition-all cursor-pointer"
              >
                + Publier une offre
              </button>
              <button
                onClick={onNavigateToCvtheque}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                Explorer la Cvthèque
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAllCandidatesSearch("");
                setAllCandidatesJobFilter("all");
                setAllCandidatesStatusFilter("all");
              }}
              className="mt-3 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      )}
    </div>
  );
};
