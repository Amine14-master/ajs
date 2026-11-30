"use client";

import React from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import { CompanyProfile } from "./types";
import { CORE_FEATURED_SKILLS } from "@/lib/skillsData";

const POPULAR_JOB_SKILLS = Array.from(CORE_FEATURED_SKILLS);

interface NewJobState {
  title: string;
  contractType: string;
  location: string;
  description: string;
  skills: string[];
}

interface RecruiterJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  newJob: NewJobState;
  setNewJob: React.Dispatch<React.SetStateAction<NewJobState>>;
  jobPrompt: string;
  setJobPrompt: (val: string) => void;
  handleGenerateJob: () => void;
  isGeneratingJob: boolean;
  handleCheckBias: () => void;
  isCheckingBias: boolean;
  biasFeedback: string | null;
  company: CompanyProfile | null;
  aiSuggestedSkills: string[];
  toggleJobSkill: (skill: string) => void;
  customSkillInput: string;
  setCustomSkillInput: (val: string) => void;
  addCustomJobSkill: (e?: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  posting: boolean;
}

export const RecruiterJobModal: React.FC<RecruiterJobModalProps> = ({
  isOpen,
  onClose,
  newJob,
  setNewJob,
  jobPrompt,
  setJobPrompt,
  handleGenerateJob,
  isGeneratingJob,
  handleCheckBias,
  isCheckingBias,
  biasFeedback,
  company,
  aiSuggestedSkills,
  toggleJobSkill,
  customSkillInput,
  setCustomSkillInput,
  addCustomJobSkill,
  onSubmit,
  posting,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-start justify-center p-4 pt-20 sm:pt-24 pb-6">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 text-slate-900 max-h-[82vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4 border-b border-slate-100 shrink-0 bg-white">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#f97316]">
              Nouvelle Offre d&apos;Emploi
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
              Publier une Nouvelle Offre
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={onSubmit} className="flex-1 flex flex-col overflow-hidden">
          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Intitulé du Poste
              </label>
              <input
                required
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                placeholder="Ex: Ingénieur DevOps Senior"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Type de Contrat
                </label>
                <select
                  value={newJob.contractType}
                  onChange={(e) => setNewJob({ ...newJob, contractType: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#ed952b] focus:outline-none bg-white cursor-pointer"
                >
                  <option value="CDI">CDI</option>
                  <option value="CDD">CDD</option>
                  <option value="Stage">Stage</option>
                  <option value="Freelance">Freelance</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Wilaya / Lieu
                </label>
                <div className="relative">
                  <select
                    required
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    className="w-full px-4 pr-10 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionnez la Wilaya...</option>
                    {ALGERIA_WILAYAS.map((w) => (
                      <option key={w.code} value={w.name}>
                        {w.code} - {w.name}
                      </option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-xl">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            {/* AI Job Writer */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-100">
              <label className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase mb-2">
                <span className="material-symbols-outlined text-sm text-[#3662e3]">smart_toy</span>
                Assistant IA : Générateur d&apos;offre
              </label>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <input
                  value={jobPrompt}
                  onChange={(e) => setJobPrompt(e.target.value)}
                  placeholder="Décrivez le poste en une phrase courte..."
                  className="flex-1 px-4 py-2.5 border border-blue-200 rounded-xl text-sm focus:border-[#3662e3] focus:outline-none bg-white"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleGenerateJob();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={handleGenerateJob}
                  disabled={isGeneratingJob}
                  className="w-full sm:w-auto bg-[#3662e3] hover:bg-[#254cc0] text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {isGeneratingJob ? (
                    <><span className="material-symbols-outlined animate-spin text-sm">progress_activity</span> Génération...</>
                  ) : (
                    <><span className="material-symbols-outlined text-sm">auto_awesome</span> Générer avec l&apos;IA</>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Description & Missions
              </label>
              <textarea
                rows={6}
                required
                value={newJob.description}
                onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                placeholder="Détaillez les compétences requises, missions et avantages..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:border-[#ed952b] focus:outline-none resize-y min-h-[150px] bg-slate-50 focus:bg-white"
              />
              <div className="flex flex-col gap-2 mt-2">
                <button
                  type="button"
                  onClick={handleCheckBias}
                  disabled={isCheckingBias || !newJob.description}
                  className="self-start text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isCheckingBias ? (
                    <><span className="material-symbols-outlined animate-spin text-[14px]">progress_activity</span> Analyse en cours...</>
                  ) : (
                    <><span className="material-symbols-outlined text-[14px] text-green-600">health_and_safety</span> Analyser l&apos;inclusivité (Anti-biais)</>
                  )}
                </button>
                {biasFeedback && (
                  <div className="bg-green-50/50 border border-green-200 p-3 rounded-xl text-sm text-slate-700 leading-relaxed">
                    <strong className="text-green-800 flex items-center gap-1 mb-1.5 text-xs uppercase tracking-wider">
                      <span className="material-symbols-outlined text-sm">shield_person</span> Feedback Inclusion Guard
                    </strong>
                    <div dangerouslySetInnerHTML={{ __html: biasFeedback.replace(/\n/g, '<br/>') }} />
                  </div>
                )}
              </div>
            </div>

            {/* Skills Picker */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Compétences & Technologies pour l&apos;Offre ({newJob.skills.length} sélectionnées)
                </label>
                {company?.skills && company.skills.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const merged = Array.from(new Set([...newJob.skills, ...company.skills!]));
                      setNewJob({ ...newJob, skills: merged });
                    }}
                    className="text-[11px] font-bold text-[#3662e3] hover:underline flex items-center gap-1 text-left cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm shrink-0">bolt</span>
                    Ajouter toutes les compétences de l&apos;entreprise
                  </button>
                )}
              </div>

              {aiSuggestedSkills.length > 0 && (
                <div className="bg-indigo-50/70 border border-indigo-200/80 rounded-xl p-2.5">
                  <span className="text-[11px] font-bold text-indigo-900 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">smart_toy</span>
                    Compétences suggérées par l&apos;IA
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {aiSuggestedSkills.map((sk) => {
                      const isSelected = newJob.skills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleJobSkill(sk)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#3662e3] text-white shadow-sm"
                              : "bg-white text-slate-700 border border-slate-200 hover:border-[#3662e3]"
                          }`}
                        >
                          {sk} {isSelected && "✓"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {company?.skills && company.skills.length > 0 && (
                <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-2.5">
                  <span className="text-[11px] font-bold text-blue-900 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">domain</span>
                    Compétences clés de votre entreprise (sélection rapide)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {company.skills.map((sk) => {
                      const isSelected = newJob.skills.includes(sk);
                      return (
                        <button
                          key={sk}
                          type="button"
                          onClick={() => toggleJobSkill(sk)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            isSelected
                              ? "bg-[#3662e3] text-white shadow-sm"
                              : "bg-white text-slate-700 border border-slate-200 hover:border-[#3662e3]"
                          }`}
                        >
                          {sk} {isSelected && "✓"}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Autres compétences suggérées
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1">
                  {POPULAR_JOB_SKILLS.filter((sk) => !company?.skills?.includes(sk)).map((sk) => {
                    const isSelected = newJob.skills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleJobSkill(sk)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#3662e3] text-white shadow-sm"
                            : "bg-white text-slate-700 border border-slate-200 hover:border-[#3662e3]"
                        }`}
                      >
                        {sk} {isSelected && "✓"}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom skill add */}
              <div className="flex items-center gap-2 pt-1 border-t border-slate-200">
                <input
                  type="text"
                  value={customSkillInput}
                  onChange={(e) => setCustomSkillInput(e.target.value)}
                  placeholder="Ajouter une compétence spécifique..."
                  className="flex-1 px-3.5 py-2 border border-slate-200 rounded-xl text-xs focus:border-[#3662e3] focus:outline-none bg-white"
                />
                <button
                  type="button"
                  onClick={addCustomJobSkill}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-[#3662e3] transition-colors cursor-pointer"
                >
                  + Ajouter
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3 p-4 px-6 border-t border-slate-100 bg-slate-50 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition-colors text-center cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={posting}
              className="w-full sm:w-auto bg-gradient-to-r from-[#ed952b] to-[#ff6600] hover:from-[#ff6600] hover:to-[#ed952b] text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md disabled:opacity-50 transition-all text-center cursor-pointer"
            >
              {posting ? "Publication..." : "Mettre en ligne l'offre"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
