"use client";

import React, { useState, useMemo } from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";
import {
  SKILL_DOMAINS,
  CORE_FEATURED_SKILLS,
  ALL_PRESET_SKILLS as DEFAULT_ALL_PRESET_SKILLS,
} from "@/lib/skillsData";
import {
  CandidateExperience,
  CandidateEducation,
  CandidateLanguage,
} from "./types";

export interface CandidateEditProfileModalProps {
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
  editLinkedin: string;
  setEditLinkedin: (val: string) => void;
  editPortfolio: string;
  setEditPortfolio: (val: string) => void;
  editExperiences: CandidateExperience[];
  setEditExperiences: React.Dispatch<React.SetStateAction<CandidateExperience[]>>;
  editEducation: CandidateEducation[];
  setEditEducation: React.Dispatch<React.SetStateAction<CandidateEducation[]>>;
  editCertifications: string[];
  setEditCertifications: React.Dispatch<React.SetStateAction<string[]>>;
  editLanguages: CandidateLanguage[];
  setEditLanguages: React.Dispatch<React.SetStateAction<CandidateLanguage[]>>;
  editComputerSkills: string[];
  setEditComputerSkills: React.Dispatch<React.SetStateAction<string[]>>;
  editInterests: string;
  setEditInterests: (val: string) => void;
}

const COMMON_LANGUAGES = [
  "Arabe",
  "Français",
  "Anglais",
  "Tamazight",
  "Espagnol",
  "Allemand",
  "Italien",
  "Autre",
];

const LANGUAGE_LEVELS = [
  "Langue maternelle",
  "Courant / Bilingue (C1/C2)",
  "Professionnel (B2)",
  "Intermédiaire (B1)",
  "Notions de base (A1/A2)",
];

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
  editLinkedin,
  setEditLinkedin,
  editPortfolio,
  setEditPortfolio,
  editExperiences,
  setEditExperiences,
  editEducation,
  setEditEducation,
  editCertifications,
  setEditCertifications,
  editLanguages,
  setEditLanguages,
  editComputerSkills,
  setEditComputerSkills,
  editInterests,
  setEditInterests,
}: CandidateEditProfileModalProps) {
  const [activeTab, setActiveTab] = useState<
    "identity" | "experiences" | "education" | "skills" | "languages" | "import"
  >("identity");

  const [selectedDomainId, setSelectedDomainId] = useState<string>("all");
  const [skillSearchQuery, setSkillSearchQuery] = useState<string>("");
  const [userCustomSkills, setUserCustomSkills] = useState<string[]>([]);
  const [newCertInput, setNewCertInput] = useState("");
  const [newToolInput, setNewToolInput] = useState("");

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

  const filteredSkills = useMemo(() => {
    let list: string[] = [];
    if (selectedDomainId === "all") {
      list = allAvailableSkills;
    } else {
      const currentDomain = SKILL_DOMAINS.find((d) => d.id === selectedDomainId);
      list = currentDomain ? currentDomain.skills : allAvailableSkills;
    }

    if (skillSearchQuery.trim()) {
      const q = skillSearchQuery.toLowerCase().trim();
      return list.filter((s) => s.toLowerCase().includes(q));
    }

    return list.slice(0, 36);
  }, [selectedDomainId, skillSearchQuery, allAvailableSkills]);

  // Handlers for Experiences
  const handleAddExperience = () => {
    setEditExperiences((prev) => [
      ...prev,
      {
        id: `exp_${Date.now()}`,
        title: "",
        company: "",
        location: editLocation || "Alger",
        period: "",
        description: "",
      },
    ]);
  };

  const handleUpdateExperience = (
    index: number,
    field: keyof CandidateExperience,
    val: string
  ) => {
    setEditExperiences((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: val };
      return next;
    });
  };

  const handleRemoveExperience = (index: number) => {
    setEditExperiences((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Education
  const handleAddEducation = () => {
    setEditEducation((prev) => [
      ...prev,
      {
        id: `edu_${Date.now()}`,
        degree: "",
        institution: "",
        period: "",
        details: "",
      },
    ]);
  };

  const handleUpdateEducation = (
    index: number,
    field: keyof CandidateEducation,
    val: string
  ) => {
    setEditEducation((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: val };
      return next;
    });
  };

  const handleRemoveEducation = (index: number) => {
    setEditEducation((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Languages
  const handleAddLanguage = () => {
    setEditLanguages((prev) => [
      ...prev,
      { language: "Français", level: "Courant / Bilingue (C1/C2)" },
    ]);
  };

  const handleUpdateLanguage = (
    index: number,
    field: keyof CandidateLanguage,
    val: string
  ) => {
    setEditLanguages((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: val };
      return next;
    });
  };

  const handleRemoveLanguage = (index: number) => {
    setEditLanguages((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Certifications
  const handleAddCertification = () => {
    const trimmed = newCertInput.trim();
    if (!trimmed) return;
    if (!editCertifications.includes(trimmed)) {
      setEditCertifications((prev) => [...prev, trimmed]);
    }
    setNewCertInput("");
  };

  const handleRemoveCertification = (index: number) => {
    setEditCertifications((prev) => prev.filter((_, i) => i !== index));
  };

  // Handlers for Computer Skills / Tools
  const handleAddTool = () => {
    const trimmed = newToolInput.trim();
    if (!trimmed) return;
    if (!editComputerSkills.includes(trimmed)) {
      setEditComputerSkills((prev) => [...prev, trimmed]);
    }
    setNewToolInput("");
  };

  const handleRemoveTool = (tool: string) => {
    setEditComputerSkills((prev) => prev.filter((t) => t !== tool));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-start justify-center p-3 sm:p-5 pt-14 sm:pt-16 pb-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200/90 max-h-[88vh] flex flex-col overflow-hidden text-slate-900 animate-fade-in">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 sm:px-8 pb-4 border-b border-slate-100 shrink-0 bg-white/90 backdrop-blur-md">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0077b6]" />
              <span className="text-xs font-black uppercase tracking-wider text-[#0077b6]">
                Espace Candidat — Données Réelles du Profil
              </span>
            </div>
            <h3 className="text-lg sm:text-2xl font-black text-slate-900 mt-0.5">
              Compléter et Mettre à jour mes Informations
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tab Navigation Navigation Bar */}
        <div className="flex items-center gap-1.5 px-4 sm:px-8 py-2.5 bg-slate-50 border-b border-slate-200/80 overflow-x-auto shrink-0 scrollbar-thin">
          <button
            type="button"
            onClick={() => setActiveTab("identity")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "identity"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">person</span>
            <span>1. Identité & Liens</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("experiences")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "experiences"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">work</span>
            <span>2. Expériences ({editExperiences.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("education")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "education"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">school</span>
            <span>3. Formations ({editEducation.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("skills")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "skills"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">psychology</span>
            <span>4. Compétences ({editSkills.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("languages")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "languages"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">translate</span>
            <span>5. Langues & Certifs</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("import")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              activeTab === "import"
                ? "bg-[#0077b6] text-white shadow-sm"
                : "text-slate-600 hover:bg-slate-200/70"
            }`}
          >
            <span className="material-symbols-outlined text-sm">upload_file</span>
            <span>6. Import CV</span>
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={onSubmit} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6">
            {/* ── TAB 1: IDENTITÉ & CONTACT ── */}
            {activeTab === "identity" && (
              <div className="space-y-5 animate-fade-in">
                {/* Photo Upload */}
                <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-2">
                    Photo de Profil Professionnelle
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-200 border-2 border-[#0077b6] shrink-0 flex items-center justify-center shadow-xs">
                      {editPhotoUrl ? (
                        <img
                          src={editPhotoUrl}
                          alt="Profil"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="material-symbols-outlined text-3xl text-slate-400">
                          account_circle
                        </span>
                      )}
                    </div>

                    <div className="flex-1 space-y-1.5">
                      <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white text-xs font-bold cursor-pointer transition-all shadow-xs">
                        <span className="material-symbols-outlined text-sm">upload_file</span>
                        <span>Choisir une photo (JPG, PNG)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoFileUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[11px] text-slate-500">
                        Image claire pour votre profil et vos candidatures aux entreprises.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Names */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Prénom <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={editFirstName}
                      onChange={(e) => setEditFirstName(e.target.value)}
                      placeholder="Ex: Amine"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Nom de famille <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={editLastName}
                      onChange={(e) => setEditLastName(e.target.value)}
                      placeholder="Ex: Boukhelifa"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* Profession Title */}
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Titre professionnel recherché / Métier <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Ex: Ingénieur DevOps, Développeur Full Stack, Comptable Senior, Responsable RH..."
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Ce titre apparaîtra en haut de votre CV et guidera l&apos;algorithme de recommandation d&apos;offres.
                  </p>
                </div>

                {/* Location & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Wilaya de résidence <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all cursor-pointer"
                    >
                      <option value="">Sélectionnez votre Wilaya</option>
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.name}>
                          {w.code} - {w.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Numéro de Téléphone <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="Ex: 0550 12 34 56"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                {/* LinkedIn & Portfolio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Profil LinkedIn (Optionnel)
                    </label>
                    <input
                      value={editLinkedin}
                      onChange={(e) => setEditLinkedin(e.target.value)}
                      placeholder="Ex: linkedin.com/in/amine-boukhelifa"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Portfolio / GitHub / Site web (Optionnel)
                    </label>
                    <input
                      value={editPortfolio}
                      onChange={(e) => setEditPortfolio(e.target.value)}
                      placeholder="Ex: github.com/amine ou mon-site.dz"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 2: EXPÉRIENCES PROFESSIONNELLES ── */}
            {activeTab === "experiences" && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                      Vos Expériences Professionnelles Réelles
                    </h4>
                    <p className="text-xs text-slate-500">
                      Ajoutez uniquement vos vraies expériences. L&apos;IA ne rajoutera aucune entreprise inventée.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddExperience}
                    className="px-3.5 py-2 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    <span>Ajouter une expérience</span>
                  </button>
                </div>

                {editExperiences.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
                    <span className="material-symbols-outlined text-4xl text-slate-300">
                      work_outline
                    </span>
                    <p className="text-xs text-slate-500 font-medium max-w-md mx-auto">
                      Aucune expérience enregistrée. Si vous débutez (jeune diplômé), vous pouvez laisser cette section vide ou renseigner vos stages et projets professionnels.
                    </p>
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      + Ajouter mon premier poste ou stage
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {editExperiences.map((exp, idx) => (
                      <div
                        key={exp.id || idx}
                        className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black uppercase text-[#0077b6] tracking-wider">
                            Poste #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveExperience(idx)}
                            className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                            <span>Supprimer</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Intitulé du poste *
                            </label>
                            <input
                              value={exp.title}
                              onChange={(e) =>
                                handleUpdateExperience(idx, "title", e.target.value)
                              }
                              placeholder="Ex: Chef de projet IT"
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Entreprise / Organisation *
                            </label>
                            <input
                              value={exp.company}
                              onChange={(e) =>
                                handleUpdateExperience(idx, "company", e.target.value)
                              }
                              placeholder="Ex: SARL Algérie Telecom, Sonatrach..."
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Ville / Wilaya
                            </label>
                            <input
                              value={exp.location || ""}
                              onChange={(e) =>
                                handleUpdateExperience(idx, "location", e.target.value)
                              }
                              placeholder="Ex: Alger, Oran..."
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Période (Dates) *
                            </label>
                            <input
                              value={exp.period}
                              onChange={(e) =>
                                handleUpdateExperience(idx, "period", e.target.value)
                              }
                              placeholder="Ex: Janvier 2022 – Présent, ou 2020 – 2021"
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            Missions, réalisations et tâches effectuées
                          </label>
                          <textarea
                            rows={3}
                            value={exp.description || ""}
                            onChange={(e) =>
                              handleUpdateExperience(idx, "description", e.target.value)
                            }
                            placeholder="Décrivez vos missions concrètes (ex: gestion d'une équipe de 5 personnes, développement d'une application web, réduction des coûts de 15%...)"
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:border-[#0077b6] focus:outline-none bg-white resize-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── TAB 3: FORMATIONS & DIPLÔMES ── */}
            {activeTab === "education" && (
              <div className="space-y-4 animate-fade-in">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                      Vos Diplômes et Formations Académiques Réels
                    </h4>
                    <p className="text-xs text-slate-500">
                      Renseignez vos diplômes réels (Universités, Écoles, Instituts nationaux).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddEducation}
                    className="px-3.5 py-2 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">add</span>
                    <span>Ajouter une formation</span>
                  </button>
                </div>

                {editEducation.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
                    <span className="material-symbols-outlined text-4xl text-slate-300">
                      school
                    </span>
                    <p className="text-xs text-slate-500 font-medium max-w-md mx-auto">
                      Aucune formation renseignée. Ajoutez vos diplômes (Bac, Licence, Master, Ingéniorat, Doctorat, BTS, etc.).
                    </p>
                    <button
                      type="button"
                      onClick={handleAddEducation}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      + Ajouter mon diplôme principal
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {editEducation.map((edu, idx) => (
                      <div
                        key={edu.id || idx}
                        className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black uppercase text-[#0077b6] tracking-wider">
                            Formation #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveEducation(idx)}
                            className="text-xs font-bold text-red-500 hover:text-red-700 transition-colors flex items-center gap-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                            <span>Supprimer</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Diplôme / Filière *
                            </label>
                            <input
                              value={edu.degree}
                              onChange={(e) =>
                                handleUpdateEducation(idx, "degree", e.target.value)
                              }
                              placeholder="Ex: Master en Informatique, Licence Finance..."
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Établissement / Université *
                            </label>
                            <input
                              value={edu.institution}
                              onChange={(e) =>
                                handleUpdateEducation(idx, "institution", e.target.value)
                              }
                              placeholder="Ex: USTHB Alger, ESI, Université d'Oran 1..."
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Année ou Période d&apos;études
                            </label>
                            <input
                              value={edu.period}
                              onChange={(e) =>
                                handleUpdateEducation(idx, "period", e.target.value)
                              }
                              placeholder="Ex: 2020 – 2023, ou Promotion 2022"
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 mb-1">
                              Mention ou Détails (Optionnel)
                            </label>
                            <input
                              value={edu.details || ""}
                              onChange={(e) =>
                                handleUpdateEducation(idx, "details", e.target.value)
                              }
                              placeholder="Ex: Mention Très Bien, Spécialité Systèmes Répartis"
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── TAB 4: COMPÉTENCES & OUTILS ── */}
            {activeTab === "skills" && (
              <div className="space-y-5 animate-fade-in">
                {/* Professional Summary / Bio */}
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Résumé Professionnel / Objectif de Carrière (Bio)
                  </label>
                  <textarea
                    rows={3}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    placeholder="Présentez votre parcours, vos forces et vos ambitions professionnelles en quelques phrases..."
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white resize-none transition-all"
                  />
                </div>

                {/* Computer Tools & Software */}
                <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80 space-y-3">
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                    Compétences Informatiques & Outils Logiciels
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newToolInput}
                      onChange={(e) => setNewToolInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddTool();
                        }
                      }}
                      placeholder="Ex: Microsoft Excel avancé, Git, SAP, Python, Docker, Figma, Canva..."
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddTool}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Ajouter
                    </button>
                  </div>

                  {editComputerSkills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {editComputerSkills.map((tool) => (
                        <span
                          key={tool}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-sky-100 text-sky-900 border border-sky-200 text-xs font-bold"
                        >
                          <span>{tool}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveTool(tool)}
                            className="text-sky-700 hover:text-red-600 transition-colors cursor-pointer"
                          >
                            ✕
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Key Skills Chip Picker */}
                <div className="space-y-3 bg-gradient-to-br from-slate-50 to-blue-50/30 p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                        Compétences Métiers & Techniques Clés ({editSkills.length} sélectionnées)
                      </label>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                        Cliquez pour sélectionner ou tapez une compétence personnalisée.
                      </p>
                    </div>
                  </div>

                  {/* Selected Chips */}
                  {editSkills.length > 0 && (
                    <div className="p-3 bg-white rounded-xl border border-amber-200/90 shadow-xs">
                      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                        {editSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-[#0077b6] to-sky-600 text-white text-xs font-bold shadow-xs"
                          >
                            <span>{skill}</span>
                            <button
                              type="button"
                              onClick={() => toggleSkill(skill)}
                              className="w-4 h-4 rounded-full bg-black/15 hover:bg-black/30 flex items-center justify-center text-[10px] leading-none"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add Custom Skill */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customSkill}
                      onChange={(e) => setCustomSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCustomSkill();
                        }
                      }}
                      placeholder="Ajouter une autre compétence spécifique..."
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomSkill}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      + Ajouter
                    </button>
                  </div>

                  {/* Search and Domain categories */}
                  <div className="space-y-2 pt-1">
                    <input
                      type="text"
                      value={skillSearchQuery}
                      onChange={(e) => setSkillSearchQuery(e.target.value)}
                      placeholder="Filtrer les compétences proposées..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                    />

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                      <button
                        type="button"
                        onClick={() => setSelectedDomainId("all")}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 ${
                          selectedDomainId === "all"
                            ? "bg-slate-900 text-white"
                            : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        Tous
                      </button>
                      {SKILL_DOMAINS.map((domain) => (
                        <button
                          key={domain.id}
                          type="button"
                          onClick={() => setSelectedDomainId(domain.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shrink-0 ${
                            selectedDomainId === domain.id
                              ? "bg-slate-900 text-white"
                              : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {domain.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-white rounded-xl border border-slate-200">
                      {filteredSkills.map((skill) => {
                        const isSelected = editSkills.includes(skill);
                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                              isSelected
                                ? "bg-[#0077b6] text-white shadow-xs"
                                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                            }`}
                          >
                            {isSelected ? `✓ ${skill}` : `+ ${skill}`}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── TAB 5: LANGUES & CERTIFICATIONS ── */}
            {activeTab === "languages" && (
              <div className="space-y-5 animate-fade-in">
                {/* Languages Section */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div>
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                        Langues Maîtrisées
                      </h4>
                      <p className="text-xs text-slate-500">
                        Indiquez vos langues et votre niveau réel.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddLanguage}
                      className="px-3.5 py-2 rounded-xl bg-[#0077b6] hover:bg-[#005d90] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">add</span>
                      <span>Ajouter une langue</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {editLanguages.map((lang, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-200"
                      >
                        <div className="w-full sm:w-1/2">
                          <select
                            value={lang.language}
                            onChange={(e) =>
                              handleUpdateLanguage(idx, "language", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                          >
                            {COMMON_LANGUAGES.map((l) => (
                              <option key={l} value={l}>
                                {l}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="w-full sm:w-1/2 flex items-center gap-2">
                          <select
                            value={lang.level}
                            onChange={(e) =>
                              handleUpdateLanguage(idx, "level", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                          >
                            {LANGUAGE_LEVELS.map((lvl) => (
                              <option key={lvl} value={lvl}>
                                {lvl}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => handleRemoveLanguage(idx)}
                            className="w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                            title="Supprimer"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications Section */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                      Certifications & Formations Professionnelles (Optionnel)
                    </h4>
                    <p className="text-xs text-slate-500">
                      Ex: Certification PMP, Scrum Master, CCNA Cisco, Google Cloud, QHSE...
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCertInput}
                      onChange={(e) => setNewCertInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddCertification();
                        }
                      }}
                      placeholder="Ex: Certification Scrum Master PSM I (2023)"
                      className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#0077b6] focus:outline-none bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddCertification}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-[#0077b6] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Ajouter
                    </button>
                  </div>

                  {editCertifications.length > 0 && (
                    <div className="space-y-2">
                      {editCertifications.map((cert, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
                        >
                          <span className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#0077b6] text-base">
                              verified
                            </span>
                            {cert}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveCertification(idx)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Interests Section */}
                <div className="pt-3 border-t border-slate-100">
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Centres d&apos;Intérêt & Activités (Optionnel)
                  </label>
                  <input
                    value={editInterests}
                    onChange={(e) => setEditInterests(e.target.value)}
                    placeholder="Ex: Veille technologique IA, échecs, randonnée, bénévolat associatif..."
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium focus:border-[#0077b6] focus:outline-none bg-slate-50/90 focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}

            {/* ── TAB 6: IMPORT CV EXISTANT (OPTIONNEL) ── */}
            {activeTab === "import" && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50/40 p-5 rounded-2xl border border-amber-200/80 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#ed952b] text-xl">auto_awesome</span>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                      Pré-remplir mon profil via un CV existant (IA)
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Vous avez déjà un CV ? Téléversez-le pour extraire automatiquement votre métier, téléphone, wilaya, bio et compétences, puis complétez vos expériences dans les onglets ci-dessus.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <label className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#ed952b] text-white text-xs font-bold cursor-pointer transition-all shadow-xs">
                      <span className="material-symbols-outlined text-sm">upload_file</span>
                      <span>Choisir mon fichier CV (PDF)</span>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleCvFileUpload}
                        className="hidden"
                      />
                    </label>

                    {editCvUrl && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        CV chargé avec succès
                      </span>
                    )}
                  </div>

                  <div className="pt-2">
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Ou collez le texte de votre CV ici :
                    </label>
                    <textarea
                      rows={3}
                      value={editCvText}
                      onChange={(e) => setEditCvText(e.target.value)}
                      placeholder="Collez ici le texte de votre CV..."
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-medium focus:border-[#ed952b] focus:outline-none bg-white resize-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleAnalyzeCv}
                    disabled={isParsingCv}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ed952b] hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-black transition-all shadow-xs cursor-pointer"
                  >
                    {isParsingCv ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                        <span>Analyse en cours...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-sm">auto_awesome</span>
                        <span>Extraire les informations avec l&apos;IA</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer: Only Save & Close. (NO ATS Generation Button here!) */}
          <div className="flex items-center justify-between p-4 sm:px-8 border-t border-slate-100 bg-slate-50/90 backdrop-blur-md shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              Fermer
            </button>

            <button
              type="submit"
              disabled={savingProfile}
              className="bg-gradient-to-r from-[#005d90] to-[#0077b6] hover:brightness-105 text-white font-extrabold py-2.5 px-6 sm:px-8 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-sky-600/20 disabled:opacity-50 flex items-center gap-2 cursor-pointer active:scale-95"
            >
              {savingProfile ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  <span>Enregistrement...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">check</span>
                  <span>Enregistrer mon profil</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
