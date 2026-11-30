"use client";

import React from "react";
import { CandidateProfile } from "./types";
import { AtsCvData } from "@/app/api/ai/generate-ats-cv/route";

interface CandidateProfileTabProps {
  profile: CandidateProfile;
  onOpenEditModal: () => void;
  atsCvData: AtsCvData | null;
  onGenerateAtsCv: () => void;
  onOpenAtsPreview: () => void;
  onDownloadAtsPdf: () => void;
  isGeneratingAtsCv: boolean;
}

export default function CandidateProfileTab({
  profile,
  onOpenEditModal,
  atsCvData,
  onGenerateAtsCv,
  onOpenAtsPreview,
  onDownloadAtsPdf,
  isGeneratingAtsCv,
}: CandidateProfileTabProps) {
  const experiences = profile.experiences || [];
  const education = profile.education || [];
  const languages = profile.languages || [];
  const certifications = profile.certifications || [];
  const computerSkills = profile.computerSkills || [];

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-2xs space-y-6">
      {/* ── Candidate Identity Header Card ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-6 border-b border-slate-100">
        <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1 min-w-0">
          {/* Avatar with subtle clean accent */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-sky-50 border border-sky-200/80 p-1 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt="Photo de profil"
                className="w-full h-full object-cover rounded-xl"
              />
            ) : (
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#005d90] to-[#0077b6] text-white font-outfit font-black text-2xl flex items-center justify-center">
                {profile.firstName ? profile.firstName[0].toUpperCase() : "C"}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="font-outfit font-black text-xl sm:text-2xl text-slate-900 tracking-tight capitalize">
                {profile.firstName} {profile.lastName}
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black border border-emerald-200">
                Profil Vérifié
              </span>
            </div>

            {/* Title & Metadata Pills */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600">
              <span className="text-[#0077b6] font-bold">
                {profile.title || "Professionnel Polyvalent"}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1 text-slate-600">
                <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                <span>{profile.location || "Algérie"}</span>
              </span>
              {profile.phone && (
                <>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1 text-slate-500">
                    <span className="material-symbols-outlined text-sm text-slate-400">call</span>
                    <span>{profile.phone}</span>
                  </span>
                </>
              )}
            </div>

            {/* Links */}
            {(profile.linkedin || profile.portfolio) && (
              <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
                {profile.linkedin && (
                  <a
                    href={profile.linkedin.startsWith("http") ? profile.linkedin : `https://${profile.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-[#0077b6] border border-slate-200 transition-colors"
                  >
                    <span className="material-symbols-outlined text-xs text-[#0077b6]">link</span>
                    <span className="font-medium text-[11px]">LinkedIn</span>
                  </a>
                )}
                {profile.portfolio && (
                  <a
                    href={profile.portfolio.startsWith("http") ? profile.portfolio : `https://${profile.portfolio}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-[#0077b6] border border-slate-200 transition-colors"
                  >
                    <span className="material-symbols-outlined text-xs text-[#0077b6]">public</span>
                    <span className="font-medium text-[11px]">Portfolio</span>
                  </a>
                )}
              </div>
            )}

            {/* Bio callout */}
            {profile.bio && (
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 max-w-2xl leading-relaxed bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
                {profile.bio}
              </p>
            )}
          </div>
        </div>

        {/* Edit Button */}
        <button
          onClick={onOpenEditModal}
          className="bg-white hover:bg-slate-50 text-[#005d90] border border-sky-300 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-2xs flex items-center gap-1.5 shrink-0 cursor-pointer self-start sm:self-center"
        >
          <span className="material-symbols-outlined text-base text-[#0077b6]">edit</span>
          <span>Modifier mon profil</span>
        </button>
      </div>

      {/* ── ATS CV TOOL CARD (COMPACT & ELEGANT, NOT A BIG BLUE WALL) ── */}
      <div className="relative bg-gradient-to-br from-white via-sky-50/40 to-slate-50 rounded-2xl p-4 sm:p-5 border border-sky-200/90 shadow-2xs overflow-hidden">
        {/* Subtle accent border line on top */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#005d90] via-[#0077b6] to-amber-400" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0077b6]/10 text-[#005d90] text-[11px] font-extrabold border border-[#0077b6]/20">
                <span className="material-symbols-outlined text-xs">auto_awesome</span>
                <span>Format Officiel ATS</span>
              </span>
              {atsCvData && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold border border-emerald-200">
                  <span className="material-symbols-outlined text-xs">check_circle</span>
                  <span>CV ATS Prêt</span>
                </span>
              )}
            </div>

            {/* Title */}
            <h4 className="font-outfit text-base sm:text-lg font-black text-slate-900 tracking-tight">
              Générateur de CV-ATS Conforme aux Normes Recruteurs
            </h4>

            {/* Description */}
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
              Document officiel structuré selon les standards ATS (Applicant Tracking System), généré
              à partir de vos informations réelles enregistrées ci-dessous.
            </p>

            {/* Mini Stat Badges */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-semibold text-slate-600">
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80">
                Expériences : <strong className="text-slate-900">{experiences.length}</strong>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80">
                Formations : <strong className="text-slate-900">{education.length}</strong>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80">
                Compétences : <strong className="text-slate-900">{profile.skills?.length || 0}</strong>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200/80">
                Langues : <strong className="text-slate-900">{languages.length}</strong>
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full sm:w-auto pt-2 lg:pt-0">
            {atsCvData ? (
              <>
                <button
                  type="button"
                  onClick={onOpenAtsPreview}
                  className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm border border-slate-200/90 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <span className="material-symbols-outlined text-base text-slate-500">visibility</span>
                  <span>Aperçu</span>
                </button>

                <button
                  type="button"
                  onClick={onDownloadAtsPdf}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white font-black text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span className="material-symbols-outlined text-base">download</span>
                  <span>Télécharger le CV ATS (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={onGenerateAtsCv}
                  disabled={isGeneratingAtsCv}
                  title="Mettre à jour le CV avec les dernières modifications"
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 transition-all disabled:opacity-50 cursor-pointer shadow-2xs"
                >
                  <span className={`material-symbols-outlined text-base ${isGeneratingAtsCv ? "animate-spin" : ""}`}>
                    sync
                  </span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onGenerateAtsCv}
                disabled={isGeneratingAtsCv}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white font-extrabold text-xs sm:text-sm transition-all shadow-xs flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer active:scale-95"
              >
                <span className={`material-symbols-outlined text-base ${isGeneratingAtsCv ? "animate-spin" : ""}`}>
                  {isGeneratingAtsCv ? "autorenew" : "auto_awesome"}
                </span>
                <span>
                  {isGeneratingAtsCv ? "Génération en cours..." : "Générer mon CV ATS avec l'IA"}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── EXPÉRIENCES PROFESSIONNELLES ── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0077b6] text-lg">work</span>
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Expériences Professionnelles ({experiences.length})
            </span>
          </div>
          <button
            onClick={onOpenEditModal}
            className="text-xs font-bold text-[#0077b6] hover:text-[#005d90] hover:underline cursor-pointer"
          >
            + Modifier / Ajouter
          </button>
        </div>

        {experiences.length > 0 ? (
          <div className="space-y-3 pt-1">
            {experiences.map((exp, idx) => (
              <div key={idx} className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/70 hover:border-sky-200 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h5 className="font-extrabold text-sm text-slate-900">
                    {exp.title}
                  </h5>
                  <span className="text-xs text-slate-500 font-medium px-2 py-0.5 rounded-md bg-white border border-slate-200/80 w-fit">
                    {exp.period}
                  </span>
                </div>
                <div className="text-xs text-[#0077b6] font-bold mt-1">
                  {[exp.company, exp.location].filter(Boolean).join(" – ")}
                </div>
                {exp.description && (
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center">
            <span className="material-symbols-outlined text-slate-300 text-3xl mb-1 block">work_history</span>
            <p className="text-xs text-slate-400">
              Aucune expérience enregistrée. Cliquez sur &quot;Modifier / Ajouter&quot; pour renseigner vos postes ou stages.
            </p>
          </div>
        )}
      </div>

      {/* ── FORMATIONS & DIPLÔMES ── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#0077b6] text-lg">school</span>
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Formations & Diplômes ({education.length})
            </span>
          </div>
          <button
            onClick={onOpenEditModal}
            className="text-xs font-bold text-[#0077b6] hover:text-[#005d90] hover:underline cursor-pointer"
          >
            + Modifier / Ajouter
          </button>
        </div>

        {education.length > 0 ? (
          <div className="space-y-3 pt-1">
            {education.map((edu, idx) => (
              <div key={idx} className="p-4 bg-slate-50/70 rounded-xl border border-slate-200/70 hover:border-sky-200 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h5 className="font-extrabold text-sm text-slate-900">
                    {edu.degree}
                  </h5>
                  <span className="text-xs text-slate-500 font-medium px-2 py-0.5 rounded-md bg-white border border-slate-200/80 w-fit">
                    {edu.period}
                  </span>
                </div>
                <div className="text-xs text-slate-600 font-semibold mt-1">{edu.institution}</div>
                {edu.details && (
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{edu.details}</p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center">
            <span className="material-symbols-outlined text-slate-300 text-3xl mb-1 block">school</span>
            <p className="text-xs text-slate-400">
              Aucun diplôme renseigné. Cliquez sur &quot;Modifier / Ajouter&quot; pour ajouter vos études.
            </p>
          </div>
        )}
      </div>

      {/* ── COMPÉTENCES MÉTIERS & OUTILS INFORMATIQUES ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Key Skills */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Compétences Clés ({profile.skills?.length || 0})
            </span>
            <button
              onClick={onOpenEditModal}
              className="text-xs font-bold text-[#0077b6] hover:underline cursor-pointer"
            >
              Éditer
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {profile.skills && profile.skills.length > 0 ? (
              profile.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-lg bg-sky-50 text-[#005d90] text-xs font-bold border border-sky-100"
                >
                  {s}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Aucune compétence enregistrée.</span>
            )}
          </div>
        </div>

        {/* Computer Skills / Tools */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Outils & Logiciels ({computerSkills.length})
            </span>
            <button
              onClick={onOpenEditModal}
              className="text-xs font-bold text-[#0077b6] hover:underline cursor-pointer"
            >
              Éditer
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {computerSkills.length > 0 ? (
              computerSkills.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200"
                >
                  {tool}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Aucun outil renseigné.</span>
            )}
          </div>
        </div>
      </div>

      {/* ── LANGUES & CERTIFICATIONS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Languages */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Langues ({languages.length})
            </span>
            <button
              onClick={onOpenEditModal}
              className="text-xs font-bold text-[#0077b6] hover:underline cursor-pointer"
            >
              Éditer
            </button>
          </div>

          <div className="space-y-2 pt-1">
            {languages.length > 0 ? (
              languages.map((l, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs font-semibold text-slate-700 p-2.5 bg-slate-50/70 rounded-xl border border-slate-200/70"
                >
                  <span className="font-bold text-slate-900">{l.language}</span>
                  <span className="text-xs font-bold text-[#0077b6] bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                    {l.level}
                  </span>
                </div>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Aucune langue enregistrée.</span>
            )}
          </div>
        </div>

        {/* Certifications & Interests */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
              Certifications ({certifications.length})
            </span>
            <button
              onClick={onOpenEditModal}
              className="text-xs font-bold text-[#0077b6] hover:underline cursor-pointer"
            >
              Éditer
            </button>
          </div>

          <div className="space-y-2 pt-1">
            {certifications.length > 0 ? (
              certifications.map((c, idx) => (
                <div
                  key={idx}
                  className="text-xs font-bold text-slate-800 p-2.5 bg-slate-50/70 rounded-xl border border-slate-200/70 flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-amber-500 text-base">verified</span>
                  <span>{c}</span>
                </div>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">Aucune certification enregistrée.</span>
            )}
          </div>

          {profile.interests && (
            <div className="pt-2 border-t border-slate-100 mt-2">
              <span className="text-[11px] font-bold text-slate-400 block mb-1">Centres d&apos;intérêt :</span>
              <p className="text-xs text-slate-700">{profile.interests}</p>
            </div>
          )}
        </div>
      </div>

      {/* ── DOCUMENTS & CV NUMÉRIQUE ── */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-2xs">
        <span className="text-xs font-black text-slate-900 uppercase tracking-wider block mb-3 pb-2 border-b border-slate-100">
          Documents &amp; CV Numérique
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ATS CV Card */}
          <div className="p-4 rounded-xl bg-slate-50/70 border border-sky-200 shadow-2xs flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0077b6] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <span className="material-symbols-outlined text-xl">description</span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h5 className="text-xs font-black text-slate-900">CV ATS (Format Standardisé)</h5>
                  <span className="px-2 py-0.2 rounded-full bg-sky-100 text-[#005d90] text-[10px] font-bold">
                    IA
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {atsCvData ? "Prêt au téléchargement PDF" : "Non généré"}
                </p>
              </div>
            </div>

            {atsCvData ? (
              <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                <button
                  type="button"
                  onClick={onOpenAtsPreview}
                  className="flex-1 py-2 px-3 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-bold transition-colors text-center border border-slate-200 cursor-pointer"
                >
                  Aperçu
                </button>
                <button
                  type="button"
                  onClick={onDownloadAtsPdf}
                  className="flex-1 py-2 px-3 bg-[#0077b6] hover:bg-[#005d90] text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>PDF</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onGenerateAtsCv}
                disabled={isGeneratingAtsCv}
                className="w-full py-2 bg-[#0077b6] hover:bg-[#005d90] text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                <span>Générer en 1 clic</span>
              </button>
            )}
          </div>

          {/* Uploaded Raw CV Card */}
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 shadow-2xs flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-600 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">upload_file</span>
              </div>
              <div>
                <h5 className="text-xs font-black text-slate-900">CV Personnel Importé</h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {profile.cvUrl ? "Fichier actif attaché à votre profil" : "Aucun fichier téléversé"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
              {profile.cvUrl ? (
                <>
                  <a
                    href={profile.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-bold transition-colors text-center border border-slate-200"
                  >
                    Consulter
                  </a>
                  <button
                    type="button"
                    onClick={onOpenEditModal}
                    className="py-2 px-3 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-bold transition-colors cursor-pointer border border-slate-200"
                    title="Remplacer le fichier"
                  >
                    Remplacer
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onOpenEditModal}
                  className="w-full py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-bold transition-colors cursor-pointer border border-slate-200"
                >
                  Importer un fichier
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
