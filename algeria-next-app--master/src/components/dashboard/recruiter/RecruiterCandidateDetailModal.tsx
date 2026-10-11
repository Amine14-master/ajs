"use client";

import React from "react";
import { CompanyApplicant, CandidateInfo } from "./types";

interface RecruiterCandidateDetailModalProps {
  candidateDetail: CompanyApplicant | null;
  onClose: () => void;
  onUpdateStatus: (
    applicationId: string,
    candidateId: string,
    status: string,
    jobId?: string
  ) => void;
  onDelete: (
    applicationId: string,
    candidateId: string,
    jobId: string
  ) => void;
  onViewCv: (candidate: { name: string; url: string }) => void;
  onOpenInvite: (candidate: CandidateInfo) => void;
  matchScores: Record<string, { score: number; reason: string }>;
}

export const RecruiterCandidateDetailModal: React.FC<RecruiterCandidateDetailModalProps> = ({
  candidateDetail,
  onClose,
  onUpdateStatus,
  onDelete,
  onViewCv,
  onOpenInvite,
  matchScores,
}) => {
  if (!candidateDetail) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-slate-100 gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white border-2 border-[#ed952b] flex items-center justify-center shadow-xs shrink-0">
              {candidateDetail.candidate.photoUrl ? (
                <img
                  src={candidateDetail.candidate.photoUrl}
                  alt={candidateDetail.candidate.firstName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-extrabold text-slate-800 text-xl">
                  {candidateDetail.candidate.firstName
                    ? candidateDetail.candidate.firstName[0].toUpperCase()
                    : "C"}
                </span>
              )}
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ed952b]">
                Détails du Candidat
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {candidateDetail.candidate.firstName} {candidateDetail.candidate.lastName}
              </h3>
              {candidateDetail.candidate.title && (
                <p className="text-xs font-semibold text-slate-600 mt-0.5">
                  {candidateDetail.candidate.title}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
            title="Fermer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 py-5">
          {/* Job & Status Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-slate-400 font-semibold block uppercase">
                Candidature pour l&apos;offre
              </span>
              <span className="font-bold text-sm text-slate-900 flex items-center gap-1.5 mt-0.5">
                <span className="material-symbols-outlined text-base text-blue-600">work</span>
                <span>{candidateDetail.jobTitle || "Offre d'emploi"}</span>
              </span>
              <span className="text-[11px] text-slate-400 block mt-0.5">
                Postulé le {new Date(candidateDetail.appliedAt).toLocaleDateString("fr-FR")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500">Statut :</span>
              <select
                value={candidateDetail.status}
                onChange={(e) =>
                  onUpdateStatus(
                    candidateDetail.applicationId,
                    candidateDetail.candidateId,
                    e.target.value,
                    candidateDetail.jobId
                  )
                }
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-800 focus:outline-none focus:border-[#ed952b] cursor-pointer"
              >
                <option value="applied">Candidature Reçue</option>
                <option value="reviewing">En cours d&apos;examen</option>
                <option value="interview">Convocation Entretien</option>
                <option value="selected">Retenu au Sommet (Accepté)</option>
                <option value="rejected">Non Retenu (Refusé)</option>
              </select>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">
              Coordonnées & Localisation
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400 text-lg">location_on</span>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">
                    Wilaya / Ville
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    {candidateDetail.candidate.location || "Non renseignée"}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400 text-lg">mail</span>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Email</span>
                  <span className="text-xs font-bold text-slate-800">
                    {candidateDetail.candidate.uid.includes("@")
                      ? candidateDetail.candidate.uid
                      : "Accessible via CV ou contact"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio / Summary */}
          {candidateDetail.candidate.bio && (
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Présentation & Parcours
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                {candidateDetail.candidate.bio}
              </p>
            </div>
          )}

          {/* Skills */}
          {candidateDetail.candidate.skills &&
            candidateDetail.candidate.skills.length > 0 && (
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Compétences Clés
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {candidateDetail.candidate.skills.map((sk) => (
                    <span
                      key={sk}
                      className="px-3 py-1 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

          {/* MatchScore if scored */}
          {matchScores[candidateDetail.candidate.uid] && (
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="material-symbols-outlined text-indigo-600 text-base">auto_awesome</span>
                <span className="text-xs font-bold text-indigo-950">
                  Analyse IA MatchScore : {matchScores[candidateDetail.candidate.uid].score}%
                </span>
              </div>
              <p className="text-xs text-indigo-900 leading-relaxed italic">
                &ldquo;{matchScores[candidateDetail.candidate.uid].reason}&rdquo;
              </p>
            </div>
          )}
        </div>

        {/* Footer Quick Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onDelete(
                  candidateDetail.applicationId,
                  candidateDetail.candidateId,
                  candidateDetail.jobId || ""
                )
              }
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">delete</span>
              <span>Supprimer la candidature</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {candidateDetail.candidate.cvUrl && (
              <button
                type="button"
                onClick={() =>
                  onViewCv({
                    name: `${candidateDetail.candidate.firstName} ${candidateDetail.candidate.lastName}`,
                    url: candidateDetail.candidate.cvUrl!,
                  })
                }
                className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">description</span>
                <span>Consulter CV</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onOpenInvite(candidateDetail.candidate);
                onClose();
              }}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">mail</span>
              <span>Contacter</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateStatus(
                  candidateDetail.applicationId,
                  candidateDetail.candidateId,
                  "selected",
                  candidateDetail.jobId
                )
              }
              disabled={candidateDetail.status === "selected"}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-100 disabled:text-emerald-800 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>
                {candidateDetail.status === "selected" ? "Accepté" : "Accepter le candidat"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
