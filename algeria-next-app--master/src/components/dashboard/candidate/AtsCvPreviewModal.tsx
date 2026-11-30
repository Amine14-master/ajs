"use client";

import React from "react";
import { AtsCvData } from "@/app/api/ai/generate-ats-cv/route";
import { downloadAtsCvPdf } from "@/lib/atsPdfGenerator";

interface AtsCvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvData: AtsCvData | null;
  onRegenerate?: () => void;
  isGenerating?: boolean;
}

export default function AtsCvPreviewModal({
  isOpen,
  onClose,
  cvData,
  onRegenerate,
  isGenerating = false,
}: AtsCvPreviewModalProps) {
  if (!isOpen || !cvData) return null;

  const handleDownload = () => {
    downloadAtsCvPdf(cvData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Modal Bar */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center border border-sky-400/30">
              <span className="material-symbols-outlined text-lg">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-outfit font-extrabold text-sm sm:text-base text-white">
                CV Optimisé ATS (Généré par l&apos;IA)
              </h3>
              <span className="text-[11px] text-slate-400">
                Format standardisé 100% compatible avec les logiciels de recrutement (Taleo, Workday, ATS)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                disabled={isGenerating}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-sm ${isGenerating ? "animate-spin" : ""}`}>
                  sync
                </span>
                <span>{isGenerating ? "Régénération..." : "Régénérer avec l'IA"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95"
            >
              <span className="material-symbols-outlined text-base">download</span>
              <span>Télécharger le PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-lg">close</span>
            </button>
          </div>
        </div>

        {/* Scrollable Document Body Styled EXACTLY like cv_ats.pdf */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-12 bg-slate-100 flex justify-center">
          <div className="w-full max-w-3xl bg-white p-8 sm:p-14 shadow-md rounded-xl text-slate-800 font-sans border border-slate-200">
            {/* Header: NOM Prénom */}
            <div className="text-center pb-4 border-b border-slate-200">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {cvData.fullName}
              </h1>

              {/* Contact Information */}
              <p className="text-xs sm:text-sm text-slate-600 mt-2 flex flex-wrap justify-center items-center gap-2">
                <span>{cvData.location}</span>
                <span>•</span>
                <span>{cvData.phone}</span>
                <span>•</span>
                <span>{cvData.email}</span>
              </p>

              {(cvData.linkedin || cvData.portfolio) && (
                <p className="text-xs text-slate-500 mt-1 flex flex-wrap justify-center items-center gap-2">
                  {cvData.linkedin && <span>LinkedIn : {cvData.linkedin}</span>}
                  {cvData.linkedin && cvData.portfolio && <span>•</span>}
                  {cvData.portfolio && <span>Portfolio : {cvData.portfolio}</span>}
                </p>
              )}

              {/* Professional Title */}
              {cvData.professionalTitle && (
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <h2 className="text-sm sm:text-base font-extrabold text-[#005d90] uppercase tracking-wide">
                    {cvData.professionalTitle}
                  </h2>
                </div>
              )}
            </div>

            {/* Résumé Professionnel */}
            {cvData.professionalSummary && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300">
                  Résumé Professionnel
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-2.5 font-normal">
                  {cvData.professionalSummary}
                </p>
              </div>
            )}

            {/* Expérience Professionnelle */}
            {cvData.experiences && cvData.experiences.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-3">
                  Expérience Professionnelle
                </h3>

                <div className="space-y-4">
                  {cvData.experiences.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                          {exp.title}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{exp.period}</span>
                      </div>
                      <div className="text-xs text-slate-600 italic">
                        {[exp.company, exp.location].filter(Boolean).join(" – ")}
                      </div>

                      {exp.bullets && exp.bullets.length > 0 && (
                        <ul className="mt-2 space-y-1 text-xs text-slate-700 list-disc list-inside">
                          {exp.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="leading-relaxed">
                              {b.replace(/^[•\-\*]\s*/, "")}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formation */}
            {cvData.education && cvData.education.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-3">
                  Formation
                </h3>

                <div className="space-y-3">
                  {cvData.education.map((edu, idx) => (
                    <div key={idx}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                          {edu.degree}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{edu.period}</span>
                      </div>
                      <div className="text-xs text-slate-600 italic">{edu.institution}</div>
                      {edu.details && (
                        <p className="text-xs text-slate-700 mt-1 pl-2 border-l-2 border-slate-200">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {cvData.certifications && cvData.certifications.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-2">
                  Certifications
                </h3>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {cvData.certifications.map((c, idx) => (
                    <li key={idx}>{c.replace(/^[•\-\*]\s*/, "")}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Langues */}
            {cvData.languages && cvData.languages.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-2">
                  Langues
                </h3>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {cvData.languages.map((l, idx) => (
                    <li key={idx}>
                      <strong className="font-semibold text-slate-900">{l.language} :</strong>{" "}
                      {l.level}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Compétences Informatiques & Outils */}
            {cvData.computerSkills && cvData.computerSkills.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-2">
                  Compétences Informatiques &amp; Outils
                </h3>
                <ul className="space-y-1 text-xs text-slate-700 list-disc list-inside">
                  {cvData.computerSkills.map((tool, idx) => (
                    <li key={idx}>{tool.replace(/^[•\-\*]\s*/, "")}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Compétences Clés */}
            {cvData.coreCompetencies && cvData.coreCompetencies.length > 0 && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-2">
                  Compétences Clés
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-700 list-disc list-inside">
                  {cvData.coreCompetencies.map((comp, idx) => (
                    <li key={idx}>{comp.replace(/^[•\-\*]\s*/, "")}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Centres d'intérêt */}
            {cvData.interests && (
              <div className="mt-6">
                <h3 className="text-xs font-black uppercase text-slate-900 tracking-wider pb-1.5 border-b border-slate-300 mb-1.5">
                  Centres d&apos;Intérêt
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">{cvData.interests}</p>
              </div>
            )}

            {/* Footer note */}
            <div className="mt-8 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400">
              Ce CV est généré par l&apos;Intelligence Artificielle AJS Talents • Standard ATS Officiel
            </div>
          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="material-symbols-outlined text-emerald-600 text-base">check_circle</span>
            <span>Document optimisé pour le passage des filtres de sélection automatisés</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
            >
              Fermer
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white text-xs sm:text-sm font-bold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">picture_as_pdf</span>
              <span>Télécharger le CV ATS (PDF)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

