"use client";

import React from "react";
import { TrainingRequest } from "@/lib/db";

interface SchoolCandidateDetailsModalProps {
  request: TrainingRequest | null;
  onClose: () => void;
  getCandidateInfo: (req: TrainingRequest) => {
    wilaya: string;
    phone: string;
    title: string;
    skills: string[];
    photoUrl: string;
    bio: string;
    cvUrl: string;
  };
  handleUpdateRequestStatus: (requestId: string, status: "pending" | "contacted" | "accepted" | "declined") => void;
  setSelectedCandidateRequest: React.Dispatch<React.SetStateAction<TrainingRequest | null>>;
}

export default function SchoolCandidateDetailsModal({
  request,
  onClose,
  getCandidateInfo,
  handleUpdateRequestStatus,
  setSelectedCandidateRequest,
}: SchoolCandidateDetailsModalProps) {
  if (!request) return null;

  const candInfo = getCandidateInfo(request);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-50/60 via-slate-50 to-indigo-50/40 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
              {candInfo.photoUrl ? (
                <img
                  src={candInfo.photoUrl}
                  alt={request.candidateName}
                  className="w-full h-full object-cover rounded-2xl"
                />
              ) : (
                request.candidateName.slice(0, 2).toUpperCase()
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  {request.candidateName}
                </h3>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    request.status === "accepted"
                      ? "bg-emerald-100 text-emerald-800"
                      : request.status === "contacted"
                      ? "bg-blue-100 text-blue-800"
                      : request.status === "declined"
                      ? "bg-rose-100 text-rose-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {request.status === "accepted"
                    ? "Inscrit / Validé"
                    : request.status === "contacted"
                    ? "Contacté"
                    : request.status === "declined"
                    ? "Refusé"
                    : "En attente"}
                </span>
              </div>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                {candInfo.title || "Profil Candidat Sommet de l'Emploi"}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-all shrink-0"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Status Decision Ribbon */}
        <div className="p-4 bg-slate-50/90 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
            Décision d&apos;inscription :
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                handleUpdateRequestStatus(request.id!, "accepted");
                setSelectedCandidateRequest((prev) => (prev ? { ...prev, status: "accepted" } : null));
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                request.status === "accepted"
                  ? "bg-emerald-700 text-white shadow-emerald-500/20"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              <span className="material-symbols-outlined text-sm">check_circle</span>
              <span>Valider & Accepter</span>
            </button>

            <button
              onClick={() => {
                handleUpdateRequestStatus(request.id!, "contacted");
                setSelectedCandidateRequest((prev) => (prev ? { ...prev, status: "contacted" } : null));
              }}
              className="px-3.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 transition-all flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm">phone_in_talk</span>
              <span>Marquer Contacté</span>
            </button>

            <button
              onClick={() => {
                handleUpdateRequestStatus(request.id!, "declined");
                setSelectedCandidateRequest((prev) => (prev ? { ...prev, status: "declined" } : null));
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                request.status === "declined"
                  ? "bg-rose-700 text-white"
                  : "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"
              }`}
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
              <span>Refuser</span>
            </button>
          </div>
        </div>

        {/* Popup Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Contact Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">
                Wilaya / Localisation
              </span>
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-[#ed952b]">location_on</span>
                {candInfo.wilaya || "Algérie (Non spécifiée)"}
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">
                Numéro de Téléphone
              </span>
              {candInfo.phone ? (
                <a
                  href={`tel:${candInfo.phone}`}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">phone</span>
                  {candInfo.phone}
                </a>
              ) : (
                <span className="text-xs text-slate-400 italic">Non renseigné</span>
              )}
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <span className="text-[10px] uppercase font-black text-slate-400 block mb-1">
                Email Candidat
              </span>
              <a
                href={`mailto:${request.candidateEmail}`}
                className="text-xs font-bold text-blue-600 hover:underline truncate block"
              >
                {request.candidateEmail}
              </a>
            </div>
          </div>

          {/* Formation Demandée */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/70 to-indigo-50/50 border border-blue-100 space-y-2">
            <span className="text-[10px] font-black uppercase text-blue-700 tracking-wider block">
              Formation Sollicitée
            </span>
            <h4 className="font-extrabold text-base text-slate-900">
              {request.courseTitle}
            </h4>
            {request.jobTitle && (
              <p className="text-xs text-slate-600">
                Candidature liée à l&apos;offre :{" "}
                <strong className="text-blue-700">{request.jobTitle}</strong> (
                {request.companyName || "Entreprise partenaire"})
              </p>
            )}
          </div>

          {/* Candidate Message / Motivation */}
          {request.message && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">
                Message ou Motif de la Demande
              </span>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                &ldquo;{request.message}&rdquo;
              </p>
            </div>
          )}

          {/* Skills tags */}
          {candInfo.skills && candInfo.skills.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">
                Compétences & Atouts du Candidat ({candInfo.skills.length})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {candInfo.skills.map((sk: string) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Candidate Bio if available */}
          {candInfo.bio && (
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 block">Présentation / Bio</span>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {candInfo.bio}
              </p>
            </div>
          )}

          {/* Direct Action triggers: Call, Mail, View CV */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            {candInfo.cvUrl && (
              <a
                href={candInfo.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-base">description</span>
                <span>Consulter le CV</span>
              </a>
            )}
            {candInfo.phone && (
              <a
                href={`tel:${candInfo.phone}`}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-base">call</span>
                <span>Appeler ({candInfo.phone})</span>
              </a>
            )}
            <a
              href={`mailto:${request.candidateEmail}?subject=Inscription Formation: ${request.courseTitle}&body=Bonjour ${request.candidateName},`}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span className="material-symbols-outlined text-base">mail</span>
              <span>Envoyer un Email</span>
            </a>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">
            {request.createdAt &&
              `Reçue le ${new Date(request.createdAt).toLocaleString("fr-FR")}`}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold shadow-sm transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
