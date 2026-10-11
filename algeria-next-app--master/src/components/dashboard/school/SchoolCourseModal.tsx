"use client";

import React from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

interface SchoolCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingCourseId: string | null;
  courseTitle: string;
  setCourseTitle: (val: string) => void;
  courseCategory: string;
  setCourseCategory: (val: string) => void;
  courseMode: "Présentiel" | "En Ligne" | "Hybride";
  setCourseMode: (val: "Présentiel" | "En Ligne" | "Hybride") => void;
  courseDuration: string;
  setCourseDuration: (val: string) => void;
  courseLocation: string;
  setCourseLocation: (val: string) => void;
  coursePrice: string;
  setCoursePrice: (val: string) => void;
  courseSkillsInput: string;
  setCourseSkillsInput: (val: string) => void;
  courseDescription: string;
  setCourseDescription: (val: string) => void;
  submittingCourse: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SchoolCourseModal({
  isOpen,
  onClose,
  editingCourseId,
  courseTitle,
  setCourseTitle,
  courseCategory,
  setCourseCategory,
  courseMode,
  setCourseMode,
  courseDuration,
  setCourseDuration,
  courseLocation,
  setCourseLocation,
  coursePrice,
  setCoursePrice,
  courseSkillsInput,
  setCourseSkillsInput,
  courseDescription,
  setCourseDescription,
  submittingCourse,
  onSubmit,
}: SchoolCourseModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              {editingCourseId ? "Modifier la Formation" : "Ajouter une Nouvelle Formation"}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Ces programmes seront mis en avant sur le portail et recommandés aux candidats via l&apos;IA.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Intitulé du programme *
            </label>
            <input
              required
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              placeholder="Ex: Masterclass React, Next.js & Fullstack TypeScript"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Domaine
              </label>
              <select
                value={courseCategory}
                onChange={(e) => setCourseCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="Informatique & Tech">Informatique & Tech</option>
                <option value="Ingénierie & BTP">Ingénierie & BTP</option>
                <option value="Énergie & Industrie">Énergie & Industrie</option>
                <option value="Finance & Comptabilité">Finance & Comptabilité</option>
                <option value="Management & Stratégie">Management & Stratégie</option>
                <option value="Marketing & Vente">Marketing & Vente</option>
                <option value="Langues & Communication">Langues & Communication</option>
                <option value="QHSE & Sécurité">QHSE & Sécurité</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Modalité
              </label>
              <select
                value={courseMode}
                onChange={(e) => setCourseMode(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                <option value="Hybride">Hybride (Présentiel + En ligne)</option>
                <option value="Présentiel">Présentiel</option>
                <option value="En Ligne">100% En Ligne</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Durée
              </label>
              <input
                value={courseDuration}
                onChange={(e) => setCourseDuration(e.target.value)}
                placeholder="Ex: 4 semaines (60h)"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Wilaya
              </label>
              <select
                value={courseLocation}
                onChange={(e) => setCourseLocation(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
              >
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.name}>
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Tarif
              </label>
              <input
                value={coursePrice}
                onChange={(e) => setCoursePrice(e.target.value)}
                placeholder="Ex: 35 000 DZD"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Compétences Clés Délivrées (séparées par des virgules) *
            </label>
            <input
              required
              value={courseSkillsInput}
              onChange={(e) => setCourseSkillsInput(e.target.value)}
              placeholder="Ex: React, TypeScript, Next.js, Node.js"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
            <span className="text-[10px] text-slate-500 mt-1 block">
              Ces compétences permettent au moteur IA de recommander votre formation aux candidats manquant de prérequis.
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Description du Programme & Objectifs *
            </label>
            <textarea
              required
              rows={4}
              value={courseDescription}
              onChange={(e) => setCourseDescription(e.target.value)}
              placeholder="Présentez les objectifs, travaux pratiques et certifications délivrées..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none leading-relaxed"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={submittingCourse}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black shadow-md transition-colors"
            >
              {submittingCourse ? "Enregistrement..." : editingCourseId ? "Modifier" : "Publier la Formation"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
