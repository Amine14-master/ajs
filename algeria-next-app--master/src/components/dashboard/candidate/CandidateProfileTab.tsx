"use client";

import React from "react";
import { CandidateProfile } from "./types";

interface CandidateProfileTabProps {
  profile: CandidateProfile;
  onOpenEditModal: () => void;
}

export default function CandidateProfileTab({
  profile,
  onOpenEditModal,
}: CandidateProfileTabProps) {
  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shrink-0 shadow-md">
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-100 flex items-center justify-center">
              {profile.photoUrl ? (
                <img
                  src={profile.photoUrl}
                  alt="Photo de profil"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-black text-blue-600">
                  {profile.firstName ? profile.firstName[0] : "C"}
                </span>
              )}
            </div>
          </div>
          <div>
            <h3 className="font-black text-xl sm:text-2xl text-slate-900">
              {profile.firstName} {profile.lastName}
            </h3>
            <p className="text-xs font-bold text-slate-500 mt-0.5 flex items-center gap-1.5">
              <span className="text-blue-600">{profile.title || "Titre non précisé"}</span>
              <span>•</span>
              <span>{profile.location || "Wilaya non spécifiée"}</span>
            </p>
            <p className="text-xs text-slate-600 mt-2 max-w-xl leading-relaxed">
              {profile.bio || "Présentez brièvement votre profil pour capter l'attention des recruteurs."}
            </p>
          </div>
        </div>
        <button
          onClick={onOpenEditModal}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all shadow-md shadow-blue-500/20 flex items-center gap-2 mt-4 sm:mt-0 active:scale-95"
        >
          <span className="material-symbols-outlined text-sm">edit</span>
          Mettre à jour mon profil
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/70">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">Téléphone</span>
          <p className="font-black text-slate-900 text-base mt-1">
            {profile.phone || "Non spécifié"}
          </p>
        </div>
        <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/70">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">Wilaya de résidence</span>
          <p className="font-black text-slate-900 text-base mt-1">{profile.location || "Non spécifiée"}</p>
        </div>
        <div className="sm:col-span-2 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/70">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">
            Compétences techniques & managériales
          </span>
          <div className="flex flex-wrap gap-2 mt-3">
            {profile.skills && profile.skills.length > 0 ? (
              profile.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 text-xs font-black border border-amber-200/80 shadow-xs"
                >
                  {s}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Aucune compétence enregistrée</span>
            )}
          </div>
        </div>
        <div className="sm:col-span-2 bg-slate-50/80 p-5 rounded-2xl border border-slate-200/70">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-3">
            CV & Documents Officiels
          </span>
          {profile.cvUrl ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white border border-blue-200/70 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-2xl">description</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-black text-slate-900">
                      Curriculum Vitae Numérique
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black">
                      Actif
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Consultable par les recruteurs et utilisé pour le scoring de matching IA.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={profile.cvUrl.startsWith("data:") ? `${profile.firstName || "candidat"}_CV` : undefined}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-105 text-white text-xs font-black transition-all shadow-md shadow-blue-500/20 active:scale-95"
                >
                  <span className="material-symbols-outlined text-sm">visibility</span>
                  <span>Consulter / Télécharger</span>
                </a>
                <button
                  onClick={onOpenEditModal}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                  title="Modifier ou remplacer le CV"
                >
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-amber-50/60 border border-amber-200/80">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">upload_file</span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-amber-900">Aucun CV importé</h4>
                  <p className="text-[11px] text-amber-700 mt-0.5">
                    Ajoutez votre CV pour débloquer le remplissage automatique par l&apos;IA et booster vos opportunités auprès des recruteurs.
                  </p>
                </div>
              </div>
              <button
                onClick={onOpenEditModal}
                className="px-4 py-2 rounded-xl bg-[#ed952b] hover:bg-[#d8821f] text-white text-xs font-black transition-all shadow-xs shrink-0 active:scale-95"
              >
                Importer mon CV
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
