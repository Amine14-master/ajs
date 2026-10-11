"use client";

import React from "react";
import { JobApplicant, JobPosting, CompanyApplicant } from "./types";

interface RecruiterJobApplicantsModalProps {
  selectedJobApplicants: {
    job: JobPosting;
    applicants: JobApplicant[];
  } | null;
  onClose: () => void;
  onBulkMatchScore: () => void;
  isScoringCandidates: boolean;
  matchScores: Record<string, { score: number; reason: string }>;
  modalCandidateSearch: string;
  setModalCandidateSearch: (search: string) => void;
  modalStatusFilter: string;
  setModalStatusFilter: (status: string) => void;
  filteredModalApplicants: JobApplicant[];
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
}

export const RecruiterJobApplicantsModal: React.FC<RecruiterJobApplicantsModalProps> = ({
  selectedJobApplicants,
  onClose,
  onBulkMatchScore,
  isScoringCandidates,
  matchScores,
  modalCandidateSearch,
  setModalCandidateSearch,
  modalStatusFilter,
  setModalStatusFilter,
  filteredModalApplicants,
  onUpdateApplicantStatus,
  onDeleteApplicant,
  onViewCv,
  onSelectCandidateDetail,
}) => {
  if (!selectedJobApplicants) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ed952b]">
                Candidatures par Offre
              </span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                {selectedJobApplicants.applicants.length} candidat
                {selectedJobApplicants.applicants.length > 1 ? "s" : ""}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              {selectedJobApplicants.job.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {selectedJobApplicants.applicants.length > 0 && (
              <button
                onClick={onBulkMatchScore}
                disabled={isScoringCandidates}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                {isScoringCandidates ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">
                      progress_activity
                    </span>{" "}
                    Analyse...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">auto_awesome</span> Trier par IA (MatchScore)
                  </>
                )}
              </button>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
              title="Fermer"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {/* Modal Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-5">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
              search
            </span>
            <input
              type="text"
              value={modalCandidateSearch}
              onChange={(e) => setModalCandidateSearch(e.target.value)}
              placeholder="Rechercher par nom, compétence, poste..."
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white transition-all"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {[
              { id: "all", label: "Tous", count: selectedJobApplicants.applicants.length },
              {
                id: "applied",
                label: "Reçues",
                count: selectedJobApplicants.applicants.filter((a) => a.status === "applied").length,
              },
              {
                id: "reviewing",
                label: "En examen",
                count: selectedJobApplicants.applicants.filter((a) => a.status === "reviewing").length,
              },
              {
                id: "selected",
                label: "Acceptés",
                count: selectedJobApplicants.applicants.filter((a) => a.status === "selected").length,
              },
              {
                id: "interview",
                label: "Entretiens",
                count: selectedJobApplicants.applicants.filter((a) => a.status === "interview").length,
              },
              {
                id: "rejected",
                label: "Refusés",
                count: selectedJobApplicants.applicants.filter((a) => a.status === "rejected").length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setModalStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  modalStatusFilter === tab.id
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Candidates List */}
        {filteredModalApplicants.length > 0 ? (
          <div className="space-y-3.5">
            {filteredModalApplicants.map((app) => (
              <div
                key={app.applicationId}
                className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-all shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                {/* Candidate Information */}
                <div className="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white border border-[#ed952b] flex items-center justify-center shadow-xs">
                      {app.candidate.photoUrl ? (
                        <img
                          src={app.candidate.photoUrl}
                          alt={app.candidate.firstName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="font-extrabold text-slate-700 text-base">
                          {app.candidate.firstName ? app.candidate.firstName[0].toUpperCase() : "C"}
                        </span>
                      )}
                    </div>
                    {/* Status dot indicator */}
                    <span
                      className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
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
                      <h4 className="font-bold text-slate-900 text-base leading-tight truncate">
                        {app.candidate.firstName} {app.candidate.lastName}
                      </h4>

                      {/* Status Badge */}
                      {app.status === "selected" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[13px] text-emerald-600">verified</span>
                          <span>Retenu / Accepté</span>
                        </span>
                      )}
                      {app.status === "rejected" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                          Non Retenu
                        </span>
                      )}
                      {app.status === "interview" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold">
                          Entretien
                        </span>
                      )}
                      {app.status === "reviewing" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                          En cours d&apos;examen
                        </span>
                      )}
                      {app.status === "applied" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">
                          Candidature Reçue
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
                      {app.candidate.title && <span>{app.candidate.title}</span>}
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

                    {matchScores[app.candidate.uid] && (
                      <div className="mt-2 p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 max-w-lg">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="material-symbols-outlined text-indigo-600 text-[14px]">auto_awesome</span>
                          <span className="text-xs font-bold text-indigo-900">
                            MatchScore: {matchScores[app.candidate.uid].score}%
                          </span>
                        </div>
                        <p className="text-[11px] text-indigo-800 leading-relaxed italic">
                          &ldquo;{matchScores[app.candidate.uid].reason}&rdquo;
                        </p>
                      </div>
                    )}

                    {app.candidate.skills && app.candidate.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {app.candidate.skills.map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Candidate Action Buttons */}
                <div className="flex flex-col sm:items-end gap-2.5 w-full md:w-auto shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  {/* Top Action Row: Quick Accept / Reject / Delete */}
                  <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                    {/* ACCEPT BUTTON */}
                    <button
                      onClick={() =>
                        onUpdateApplicantStatus(
                          app.applicationId,
                          app.candidateId,
                          "selected",
                          selectedJobApplicants.job.id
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

                    {/* REJECT BUTTON */}
                    <button
                      onClick={() =>
                        onUpdateApplicantStatus(
                          app.applicationId,
                          app.candidateId,
                          "rejected",
                          selectedJobApplicants.job.id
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

                    {/* DELETE CANDIDATURE BUTTON */}
                    <button
                      onClick={() =>
                        onDeleteApplicant(
                          app.applicationId,
                          app.candidateId,
                          selectedJobApplicants.job.id
                        )
                      }
                      className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 hover:border-rose-200 flex items-center justify-center transition-all cursor-pointer"
                      title="Supprimer définitivement la candidature"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>

                  {/* Bottom Controls Row: Status Select, CV & Details */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    {app.candidate.cvUrl && (
                      <button
                        onClick={() =>
                          onViewCv({
                            name: `${app.candidate.firstName} ${app.candidate.lastName}`,
                            url: app.candidate.cvUrl!,
                          })
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-bold transition-colors cursor-pointer"
                        title="Consulter le CV"
                      >
                        <span className="material-symbols-outlined text-sm">description</span>
                        <span>CV</span>
                      </button>
                    )}

                    <button
                      onClick={() =>
                        onSelectCandidateDetail({
                          ...app,
                          jobTitle: selectedJobApplicants.job.title,
                          jobId: selectedJobApplicants.job.id,
                        })
                      }
                      className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                      title="Voir le profil complet du candidat"
                    >
                      <span className="material-symbols-outlined text-sm">visibility</span>
                      <span>Détails</span>
                    </button>

                    <select
                      value={app.status}
                      onChange={(e) =>
                        onUpdateApplicantStatus(
                          app.applicationId,
                          app.candidateId,
                          e.target.value,
                          selectedJobApplicants.job.id
                        )
                      }
                      className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-800 focus:outline-none focus:border-[#ed952b] cursor-pointer"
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
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">person_search</span>
            <p className="text-sm font-bold text-slate-700">Aucun candidat correspondant</p>
            <p className="text-xs text-slate-500 mt-0.5">Modifiez vos critères de recherche ou vos filtres.</p>
          </div>
        )}
      </div>
    </div>
  );
};
