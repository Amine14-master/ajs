"use client";

import React, { useState, useMemo } from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import {
  SKILL_DOMAINS,
  CORE_FEATURED_SKILLS,
  ALL_PRESET_SKILLS as DEFAULT_ALL_PRESET_SKILLS,
} from "@/lib/skillsData";

interface CandidateEditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  savingProfile: boolean;
  editPhotoUrl: string;
  handlePhotoFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  editFirstName: string;
  setEditFirstName: (val: string) => void;
  editLastName: string;
  setEditLastName: (val: string) => void;
  editTitle: string;
  setEditTitle: (val: string) => void;
  editSkills: string[];
  toggleSkill: (skill: string) => void;
  presetSkills: string[];
  customSkill: string;
  setCustomSkill: (val: string) => void;
  handleAddCustomSkill: () => void;
  editLocation: string;
  setEditLocation: (val: string) => void;
  editPhone: string;
  setEditPhone: (val: string) => void;
  editCvUrl: string;
  setEditCvUrl: (val: string) => void;
  handleCvFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  editCvText: string;
  setEditCvText: (val: string) => void;
  handleAnalyzeCv: () => void;
  isParsingCv: boolean;
  editBio: string;
  setEditBio: (val: string) => void;
}

export default function CandidateEditProfileModal({
  isOpen,
  onClose,
  onSubmit,
  savingProfile,
  editPhotoUrl,
  handlePhotoFileUpload,
  editFirstName,
  setEditFirstName,
  editLastName,
  setEditLastName,
  editTitle,
  setEditTitle,
  editSkills,
  toggleSkill,
  presetSkills,
  customSkill,
  setCustomSkill,
  handleAddCustomSkill,
  editLocation,
  setEditLocation,
  editPhone,
  setEditPhone,
  editCvUrl,
  setEditCvUrl,
  handleCvFileUpload,
  editCvText,
  setEditCvText,
  handleAnalyzeCv,
  isParsingCv,
  editBio,
  setEditBio,
}: CandidateEditProfileModalProps) {
  const [selectedDomainId, setSelectedDomainId] = useState<string>("all");
  const [skillSearchQuery, setSkillSearchQuery] = useState<string>("");
  const [userCustomSkills, setUserCustomSkills] = useState<string[]>([]);
  const [skillFeedback, setSkillFeedback] = useState<{
    type: "success" | "warning" | "info";
    msg: string;
  } | null>(null);

  const allAvailableSkills = useMemo(() => {
    return Array.from(
      new Set([
        ...DEFAULT_ALL_PRESET_SKILLS,
        ...(presetSkills || []),
        ...editSkills,
        ...userCustomSkills,
      ])
    );
  }, [presetSkills, editSkills, userCustomSkills]);

  const displayedSkills = useMemo(() => {
    const query = skillSearchQuery.trim().toLowerCase();
    if (query) {
      return allAvailableSkills.filter((s) => s.toLowerCase().includes(query));
    }
    if (selectedDomainId === "all") {
      return allAvailableSkills;
    }
    const domain = SKILL_DOMAINS.find((d) => d.id === selectedDomainId);
    return domain ? domain.skills : allAvailableSkills;
  }, [allAvailableSkills, selectedDomainId, skillSearchQuery]);

  const handleAddNewSkill = (e?: React.MouseEvent | React.KeyboardEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const trimmed = (customSkill || "").trim();
    if (!trimmed) {
      setSkillFeedback({
        type: "warning",
        msg: "Veuillez saisir l'intitulé d'une compétence avant de cliquer sur Ajouter.",
      });
      return;
    }

    const alreadySelected = editSkills.some((s) => s.toLowerCase() === trimmed.toLowerCase());
    if (alreadySelected) {
      setSkillFeedback({
        type: "info",
        msg: `La compétence "${trimmed}" est déjà sélectionnée dans votre profil.`,
      });
      return;
    }

    const matchedExisting = allAvailableSkills.find(
      (s) => s.toLowerCase() === trimmed.toLowerCase()
    );
    const finalSkillName = matchedExisting || trimmed;

    toggleSkill(finalSkillName);
    setUserCustomSkills((prev) => Array.from(new Set([...prev, finalSkillName])));
    setCustomSkill("");

    setSkillFeedback({
      type: "success",
      msg: `Compétence « ${finalSkillName} » ajoutée et activée avec succès !`,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-20 pb-6 overflow-y-auto">
      <div className="bg-white/95 backdrop-blur-2xl rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200/90 max-h-[86vh] flex flex-col overflow-hidden text-slate-900 animate-fade-in">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 sm:px-8 pb-4 border-b border-slate-100 shrink-0 bg-white/80 backdrop-blur-md">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#ed952b] block">
              Espace Talent & Recrutement Sommet 2026
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              Mettre à jour mon Profil & Photo réelle
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Body & Footer inside Form */}
        <form onSubmit={onSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 sm:px-8 space-y-6">
            {/* REAL PHOTO UPLOAD */}
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 backdrop-blur-sm">
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2.5">
                1. Votre Photo de Profil Professionnelle
              </label>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 border-2 border-[#ed952b] shrink-0 flex items-center justify-center shadow-md">
                  {editPhotoUrl ? (
                    <img
                      src={editPhotoUrl}
                      alt="Profil"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="material-symbols-outlined text-4xl text-slate-400">
                      add_a_photo
                    </span>
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#ed952b] text-white text-xs font-bold cursor-pointer transition-all shadow-md active:scale-95">
                    <span className="material-symbols-outlined text-sm">upload_file</span>
                    <span>Télécharger une photo (PNG, JPG)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoFileUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[11px] text-slate-500">
                    Votre photo sera affichée directement aux recruteurs lors des sélections et entretiens.
                  </p>
                </div>
              </div>
            </div>

            {/* Names */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Prénom
                </label>
                <input
                  required
                  value={editFirstName}
                  onChange={(e) => setEditFirstName(e.target.value)}
                  placeholder="Ex: Amine"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Nom
                </label>
                <input
                  required
                  value={editLastName}
                  onChange={(e) => setEditLastName(e.target.value)}
                  placeholder="Ex: Benali"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Profession Title */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                2. Intitulé du Poste Recherché ou Métier
              </label>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Ex: Ingénieur Fullstack, Responsable QHSE, Analyste Financier..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
              />
            </div>

            {/* Skills Interactive Chip Picker & Domain Taxonomy */}
            <div className="space-y-3 bg-gradient-to-br from-slate-50 to-blue-50/30 p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ed952b] animate-ping" />
                    <label className="text-xs font-black text-slate-800 uppercase tracking-wider">
                      3. Sélectionnez vos Compétences (Indispensable pour l&apos;Algorithme IA)
                    </label>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    Sélectionnez votre domaine d&apos;activité pour afficher vos compétences clés ou recherchez directement.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 self-start sm:self-auto bg-amber-100/70 border border-amber-300/60 px-2.5 py-1 rounded-full text-[10px] font-extrabold text-amber-800">
                  <span className="material-symbols-outlined text-xs text-[#ed952b]">smart_toy</span>
                  <span>Matching IA Actif</span>
                </div>
              </div>

              {/* Active Selected Skills Bar */}
              {editSkills.length > 0 ? (
                <div className="p-3 bg-white rounded-xl border border-amber-200/90 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-black text-amber-950 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-[#ed952b]">check_circle</span>
                      Vos compétences sélectionnées ({editSkills.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        editSkills.forEach((s) => toggleSkill(s));
                      }}
                      className="text-[10px] font-bold text-slate-400 hover:text-red-500 transition-colors"
                    >
                      Tout effacer
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                    {editSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-[#ed952b] to-amber-500 text-white text-xs font-bold shadow-sm shadow-[#ed952b]/20"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className="w-4 h-4 rounded-full bg-black/15 hover:bg-black/30 flex items-center justify-center text-[11px] transition-colors leading-none"
                          title="Supprimer"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="px-3.5 py-2 rounded-xl bg-amber-50/60 border border-amber-200/60 text-[11px] text-amber-900 font-semibold flex items-center gap-2">
                  <span className="material-symbols-outlined text-base text-[#ed952b]">lightbulb</span>
                  <span>Aucune compétence sélectionnée. Cliquez sur les compétences ci-dessous pour booster votre profil dans l&apos;algorithme IA !</span>
                </div>
              )}

              {/* Search & Domain Filter Bar */}
              <div className="space-y-2">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-base">
                    search
                  </span>
                  <input
                    type="text"
                    value={skillSearchQuery}
                    onChange={(e) => setSkillSearchQuery(e.target.value)}
                    placeholder="Filtrer ou chercher (ex: React, AutoCAD, QHSE, SAP, Finance, Droit...)..."
                    className="w-full pl-9 pr-9 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#ed952b] focus:outline-none bg-white shadow-xs"
                  />
                  {skillSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setSkillSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Domain Selector Horizontal Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDomainId("all");
                      setSkillSearchQuery("");
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 cursor-pointer ${
                      selectedDomainId === "all" && !skillSearchQuery
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">stars</span>
                    <span>Tous les Domaines</span>
                  </button>
                  {SKILL_DOMAINS.map((domain) => {
                    const active = selectedDomainId === domain.id && !skillSearchQuery;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => {
                          setSelectedDomainId(domain.id);
                          setSkillSearchQuery("");
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-1.5 cursor-pointer ${
                          active
                            ? "bg-[#3662e3] text-white shadow-sm"
                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <span className="material-symbols-outlined text-sm">{domain.icon}</span>
                        <span>{domain.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Skills Chips Grid */}
              <div className="space-y-3 pt-1">
                {/* When "all" is active and not searching: Show Featured 16 Core Skills first */}
                {selectedDomainId === "all" && !skillSearchQuery && (
                  <div className="p-3 bg-white/80 rounded-xl border border-amber-200/60 shadow-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-black text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-[#ed952b]">verified</span>
                        Compétences Indispensables & Fortement Recherchées (IA Priority)
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {CORE_FEATURED_SKILLS.map((skill) => {
                        const selected = editSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                              selected
                                ? "bg-gradient-to-r from-[#ed952b] to-amber-500 border-amber-500 text-white shadow-xs scale-102"
                                : "bg-amber-50/60 border-amber-200/80 text-amber-950 hover:bg-amber-100/80 hover:border-amber-400"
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
                  </div>
                )}

                {/* Current Domain or Filtered Skills */}
                <div className="bg-white/80 p-3 rounded-xl border border-slate-200/80">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[11px] font-black text-slate-700 uppercase tracking-wide">
                      {skillSearchQuery
                        ? `Résultats pour "${skillSearchQuery}" (${displayedSkills.length})`
                        : selectedDomainId === "all"
                        ? "Toutes les compétences généralistes par secteur"
                        : SKILL_DOMAINS.find((d) => d.id === selectedDomainId)?.label}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {displayedSkills.length} disponible{displayedSkills.length > 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 max-h-52 overflow-y-auto pr-1">
                    {displayedSkills.map((skill) => {
                      const selected = editSkills.includes(skill);
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => toggleSkill(skill)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                            selected
                              ? "bg-[#ed952b] border-[#ed952b] text-white shadow-xs"
                              : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-white hover:border-[#ed952b]/50"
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
                </div>
              </div>

              {/* Feedback banner right above input */}
              {skillFeedback && (
                <div
                  className={`p-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all animate-fade-in ${
                    skillFeedback.type === "success"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-300"
                      : skillFeedback.type === "warning"
                      ? "bg-amber-50 text-amber-800 border border-amber-300"
                      : "bg-blue-50 text-blue-800 border border-blue-300"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">
                      {skillFeedback.type === "success" ? "check_circle" : "info"}
                    </span>
                    <span>{skillFeedback.msg}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSkillFeedback(null)}
                    className="text-xs hover:opacity-75 font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}

              {/* Add Custom Skill Field */}
              <div className="pt-1 border-t border-slate-200/80 flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                    edit
                  </span>
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => {
                      setCustomSkill(e.target.value);
                      if (skillFeedback) setSkillFeedback(null);
                    }}
                    placeholder="Ajouter une autre compétence spécifique (ex: Sage, Échafaudage, Droit maritime...)..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAddNewSkill(e);
                      }
                    }}
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs font-medium focus:border-[#ed952b] focus:outline-none bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddNewSkill}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-1 shrink-0 cursor-pointer shadow-xs"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span>Ajouter</span>
                </button>
              </div>

              {/* User Custom Added Skills strip */}
              {userCustomSkills.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-black text-slate-500 uppercase flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs text-[#ed952b]">star</span>
                    Vos ajouts personnalisés :
                  </span>
                  {userCustomSkills.map((sk) => {
                    const isSelected = editSkills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type="button"
                        onClick={() => toggleSkill(sk)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer border ${
                          isSelected
                            ? "bg-[#ed952b] text-white border-[#ed952b] shadow-xs"
                            : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                        }`}
                      >
                        <span className="material-symbols-outlined text-xs">
                          {isSelected ? "check" : "add"}
                        </span>
                        <span>{sk}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Wilaya & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Wilaya de Résidence
                </label>
                <div className="relative">
                  <select
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full px-4 pr-10 py-3 border border-slate-200 rounded-xl text-sm font-bold text-slate-800 focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white appearance-none cursor-pointer transition-all"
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
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  Numéro de Téléphone
                </label>
                <input
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="0560 XX XX XX"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* CV NUMÉRIQUE & IA FILL */}
            <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/80 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  4. Votre CV Numérique (PDF, Image ou Texte)
                </label>
                {!editCvUrl && (
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 text-xs font-bold transition-all shadow-xs active:scale-95">
                    <span className="material-symbols-outlined text-sm">upload_file</span> Importer PDF / Image
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      onChange={handleCvFileUpload}
                      className="hidden"
                      disabled={isParsingCv}
                    />
                  </label>
                )}
              </div>

              {editCvUrl ? (
                /* Sleek CV Active Card */
                <div className="bg-white p-4 rounded-xl border border-blue-200/80 shadow-xs mb-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                        <span className="material-symbols-outlined text-xl">description</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-900">
                            {editCvUrl.startsWith("data:") ? "CV Numérique importé" : "Lien CV externe"}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-black">
                            Enregistré
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {editCvUrl.startsWith("data:")
                            ? "Document prêt pour les recruteurs et le matching IA"
                            : editCvUrl.slice(0, 45) + (editCvUrl.length > 45 ? "..." : "")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <a
                        href={editCvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download={editCvUrl.startsWith("data:") ? "Mon_CV" : undefined}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all border border-blue-200/60"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        <span>Consulter</span>
                      </a>

                      <label className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all">
                        <span className="material-symbols-outlined text-sm">cached</span>
                        <span>Remplacer</span>
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          onChange={handleCvFileUpload}
                          className="hidden"
                          disabled={isParsingCv}
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => setEditCvUrl("")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition-all border border-rose-200/60"
                        title="Supprimer ce CV"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                /* No CV: Input URL or dropzone */
                <div className="space-y-3 mb-3">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                      link
                    </span>
                    <input
                      value={editCvUrl}
                      onChange={(e) => setEditCvUrl(e.target.value)}
                      placeholder="Collez une URL (Google Drive, LinkedIn...) ou importez un PDF ci-dessus"
                      className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-white transition-all"
                    />
                  </div>

                  <textarea
                    value={editCvText}
                    onChange={(e) => setEditCvText(e.target.value)}
                    placeholder="Ou décrivez votre parcours ici (diplômes, expériences, compétences) pour que l'IA remplisse votre profil automatiquement..."
                    rows={3}
                    className="w-full p-4 border border-slate-200 rounded-xl text-sm focus:border-[#ed952b] focus:outline-none bg-white resize-none transition-all"
                  />
                </div>
              )}

              {/* IA Profil Fill Button */}
              {(editCvUrl || editCvText.trim().length > 10) && (
                <div className="mt-2 space-y-1.5">
                  <button
                    type="button"
                    onClick={handleAnalyzeCv}
                    disabled={isParsingCv}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#ed952b] via-amber-600 to-[#ed952b] hover:brightness-105 disabled:opacity-50 text-white text-xs font-black transition-all shadow-md shadow-amber-500/20 active:scale-[0.99]"
                  >
                    {isParsingCv ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-[16px]">progress_activity</span>
                        <span>Analyse IA de votre profil en cours...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                        <span>Remplir mon profil avec l&apos;IA</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-slate-500 text-center font-medium">
                    💡 L&apos;IA détecte votre métier, wilaya, téléphone, résumé et compétences clés pour compléter votre profil en un clic.
                  </p>
                </div>
              )}
            </div>

            {/* Bio */}
            <div>
              <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                5. Présentation abrégée (Bio)
              </label>
              <textarea
                rows={3}
                value={editBio}
                onChange={(e) => setEditBio(e.target.value)}
                placeholder="Présentez vos points forts et expériences en quelques phrases..."
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#ed952b] focus:outline-none bg-slate-50/90 focus:bg-white resize-none transition-all"
              />
            </div>
          </div>

          {/* Sticky Footer Buttons */}
          <div className="flex items-center justify-end gap-3 p-5 sm:px-8 border-t border-slate-100 bg-slate-50/80 backdrop-blur-md shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors"
            >
              Fermer
            </button>
            <button
              type="submit"
              disabled={savingProfile}
              className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:brightness-105 text-white font-extrabold py-2.5 px-8 rounded-xl text-xs transition-all shadow-lg shadow-blue-500/25 disabled:opacity-50 flex items-center gap-2"
            >
              {savingProfile ? "Enregistrement..." : "Enregistrer les modifications"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
