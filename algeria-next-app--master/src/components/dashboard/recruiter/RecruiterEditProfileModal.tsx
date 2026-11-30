"use client";

import React from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import { ALL_PRESET_SKILLS } from "@/lib/skillsData";

interface RecruiterEditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  savingProfile: boolean;
  editLogoUrl: string;
  onLogoFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  editCompanyName: string;
  setEditCompanyName: (val: string) => void;
  editSector: string;
  setEditSector: (val: string) => void;
  editContactName: string;
  setEditContactName: (val: string) => void;
  editPhone: string;
  setEditPhone: (val: string) => void;
  editLocation: string;
  setEditLocation: (val: string) => void;
  editWebsite: string;
  setEditWebsite: (val: string) => void;
  editDescription: string;
  setEditDescription: (val: string) => void;
  editSkills: string[];
  toggleCompanySkill: (skill: string) => void;
  customCompanySkillInput: string;
  setCustomCompanySkillInput: (val: string) => void;
  addCustomCompanySkill: () => void;
}

export const RecruiterEditProfileModal: React.FC<RecruiterEditProfileModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  savingProfile,
  editLogoUrl,
  onLogoFileUpload,
  editCompanyName,
  setEditCompanyName,
  editSector,
  setEditSector,
  editContactName,
  setEditContactName,
  editPhone,
  setEditPhone,
  editLocation,
  setEditLocation,
  editWebsite,
  setEditWebsite,
  editDescription,
  setEditDescription,
  editSkills,
  toggleCompanySkill,
  customCompanySkillInput,
  setCustomCompanySkillInput,
  addCustomCompanySkill,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-start justify-center p-4 pt-20 sm:pt-24 pb-6">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 max-h-[82vh] flex flex-col overflow-hidden text-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between p-6 sm:px-8 pb-4 border-b border-slate-100 shrink-0 bg-white">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#ed952b]">
              Espace Entreprise
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
              Modifier le Profil & Logo Officiel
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
          <div className="flex-1 overflow-y-auto p-6 sm:px-8 space-y-6">
            {/* REAL LOGO UPLOAD */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                1. Logo Officiel de votre Entreprise
              </label>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white border-2 border-[#ed952b] shrink-0 flex items-center justify-center p-1.5 shadow-sm">
                  {editLogoUrl ? (
                    <img src={editLogoUrl} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <span className="material-symbols-outlined text-4xl text-slate-400">
                      business
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#ed952b] text-white text-xs font-bold cursor-pointer transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-sm">upload_file</span>
                    <span>Télécharger votre logo (PNG, JPG)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={onLogoFileUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[11px] text-slate-500">
                    Importez un logo haute qualité. Il apparaîtra sur vos offres d&apos;emploi.
                  </p>
                </div>
              </div>
            </div>

            {/* Company Name & Sector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nom de l&apos;Entreprise
                </label>
                <input
                  required
                  value={editCompanyName}
                  onChange={(e) => setEditCompanyName(e.target.value)}
                  placeholder="Ex: Sonatrach, Cevital..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Secteur d&apos;Activité
                </label>
                <input
                  required
                  value={editSector}
                  onChange={(e) => setEditSector(e.target.value)}
                  placeholder="Ex: Énergie, Numérique, BTP..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            {/* Contact Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Nom & Prénom Contact RH
                </label>
                <input
                  value={editContactName}
                  onChange={(e) => setEditContactName(e.target.value)}
                  placeholder="Ex: M. Karim Hadj"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Téléphone
                </label>
                <input
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="0560 XX XX XX"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            {/* Location & Website */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Wilaya / Siège Social
                </label>
                <div className="relative">
                  <select
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full px-4 pr-10 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionnez votre Wilaya...</option>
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
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Site Web
                </label>
                <input
                  value={editWebsite}
                  onChange={(e) => setEditWebsite(e.target.value)}
                  placeholder="https://www.exemple.dz"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Présentation de l&apos;Entreprise
              </label>
              <textarea
                rows={3}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Présentez votre entreprise et vos besoins en recrutement..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50 focus:bg-white resize-none"
              />
            </div>

            {/* Company Skills */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                2. Compétences ou Technologies recherchées
              </label>

              {/* Active Selected Skills Bar */}
              {editSkills.length > 0 && (
                <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-200/80 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-black text-blue-950 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-[#3662e3]">check_circle</span>
                      Compétences sélectionnées ({editSkills.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        editSkills.forEach((s) => toggleCompanySkill(s));
                      }}
                      className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      Tout effacer
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                    {editSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#3662e3] text-white text-xs font-bold shadow-xs"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => toggleCompanySkill(skill)}
                          className="w-4 h-4 rounded-full bg-black/15 hover:bg-black/30 flex items-center justify-center text-[11px] transition-colors leading-none cursor-pointer"
                          title="Supprimer"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-3 max-h-48 overflow-y-auto pr-1">
                {Array.from(new Set([...ALL_PRESET_SKILLS, ...editSkills])).map((skill) => {
                  const selected = editSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleCompanySkill(skill)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                        selected
                          ? "bg-[#3662e3] border-[#3662e3] text-white shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-[#3662e3]/40"
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {selected ? "check" : "add"}
                      </span>
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customCompanySkillInput}
                  onChange={(e) => setCustomCompanySkillInput(e.target.value)}
                  placeholder="Ajouter une compétence personnalisée..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomCompanySkill();
                    }
                  }}
                  className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-medium focus:border-[#3662e3] focus:outline-none bg-white"
                />
                <button
                  type="button"
                  onClick={addCustomCompanySkill}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span>Ajouter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Submit Buttons */}
          <div className="flex items-center justify-end gap-3 p-5 sm:px-8 border-t border-slate-100 bg-slate-50 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={savingProfile}
              className="bg-gradient-to-r from-[#ed952b] to-[#ff6600] hover:from-[#ff6600] hover:to-[#ed952b] text-white font-bold py-2.5 px-8 rounded-xl text-xs transition-all shadow-lg shadow-[#ed952b]/25 disabled:opacity-50 cursor-pointer"
            >
              {savingProfile ? "Enregistrement..." : "Enregistrer le Profil Entreprise"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
