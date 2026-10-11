"use client";

import React from "react";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

interface SchoolProfileTabProps {
  profileLogoUrl: string;
  setProfileLogoUrl: (val: string) => void;
  handleLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  profileName: string;
  setProfileName: (val: string) => void;
  profileType: string;
  setProfileType: (val: string) => void;
  profileAccreditation: string;
  setProfileAccreditation: (val: string) => void;
  profileLocation: string;
  setProfileLocation: (val: string) => void;
  profilePhone: string;
  setProfilePhone: (val: string) => void;
  profileEmail: string;
  setProfileEmail: (val: string) => void;
  profileWebsite: string;
  setProfileWebsite: (val: string) => void;
  profileDescription: string;
  setProfileDescription: (val: string) => void;
  savingProfile: boolean;
  handleSaveProfile: (e: React.FormEvent) => void;
}

export default function SchoolProfileTab({
  profileLogoUrl,
  setProfileLogoUrl,
  handleLogoUpload,
  profileName,
  setProfileName,
  profileType,
  setProfileType,
  profileAccreditation,
  setProfileAccreditation,
  profileLocation,
  setProfileLocation,
  profilePhone,
  setProfilePhone,
  profileEmail,
  setProfileEmail,
  profileWebsite,
  setProfileWebsite,
  profileDescription,
  setProfileDescription,
  savingProfile,
  handleSaveProfile,
}: SchoolProfileTabProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-black text-slate-900">Profil & Identité de l&apos;Établissement</h2>
        <p className="text-xs text-slate-500">
          Gérez les informations officielles de votre école, votre logo professionnel et vos coordonnées de contact.
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
        {/* LOGO UPLOAD & PREVIEW */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
          <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
            1. Logo Officiel de l&apos;Établissement
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white border-2 border-[#ed952b] shrink-0 flex items-center justify-center shadow-sm">
              {profileLogoUrl ? (
                <img src={profileLogoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <span className="material-symbols-outlined text-4xl text-slate-400">domain</span>
              )}
            </div>

            <div className="flex-1 space-y-2 text-center sm:text-left">
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer transition-colors shadow-sm active:scale-95">
                  <span className="material-symbols-outlined text-sm">upload_file</span>
                  <span>Télécharger le logo (PNG/JPG)</span>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                </label>
                {profileLogoUrl && (
                  <button
                    type="button"
                    onClick={() => setProfileLogoUrl("")}
                    className="px-3 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-rose-600 text-xs font-bold transition-colors"
                  >
                    Supprimer
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500">
                Format recommandé : Carré 400x400 px, fond transparent ou uni, max 2 Mo.
              </p>
            </div>
          </div>
        </div>

        {/* BASIC INFO */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Nom Officiel de l&apos;École ou du Centre *
            </label>
            <input
              required
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              placeholder="Ex: École Supérieure des Technologies Innovantes"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Type d&apos;Établissement
            </label>
            <select
              value={profileType}
              onChange={(e) => setProfileType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            >
              <option value="Centre de Formation Professionnelle">Centre de Formation Professionnelle</option>
              <option value="École Privée d'Enseignement Supérieur">École Privée d&apos;Enseignement Supérieur</option>
              <option value="Institut Spécialisé de Technologie">Institut Spécialisé de Technologie</option>
              <option value="Business School & Management">Business School & Management</option>
              <option value="Université & Faculté">Université & Faculté</option>
              <option value="Académie de Langues & Soft Skills">Académie de Langues & Soft Skills</option>
            </select>
          </div>
        </div>

        {/* ACCREDITATION & WILAYA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Agrément Officiel / Numéro d&apos;Enregistrement
            </label>
            <input
              value={profileAccreditation}
              onChange={(e) => setProfileAccreditation(e.target.value)}
              placeholder="Ex: N° Agrément MFEP 2024/09..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Wilaya Principale
            </label>
            <select
              value={profileLocation}
              onChange={(e) => setProfileLocation(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            >
              {ALGERIA_WILAYAS.map((w) => (
                <option key={w.code} value={w.name}>
                  {w.code} - {w.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* CONTACT DETAILS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Téléphone Professionnel *
            </label>
            <input
              required
              value={profilePhone}
              onChange={(e) => setProfilePhone(e.target.value)}
              placeholder="Ex: 0550 12 34 56"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Email de Contact
            </label>
            <input
              required
              type="email"
              value={profileEmail}
              onChange={(e) => setProfileEmail(e.target.value)}
              placeholder="admissions@ecole.dz"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Site Internet / Lien Inscription
            </label>
            <input
              value={profileWebsite}
              onChange={(e) => setProfileWebsite(e.target.value)}
              placeholder="https://votre-ecole.dz"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* DESCRIPTION / BIO */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Présentation & Missions Pédagogiques
          </label>
          <textarea
            rows={4}
            value={profileDescription}
            onChange={(e) => setProfileDescription(e.target.value)}
            placeholder="Présentez les spécialités de votre établissement, vos enseignants et les certifications délivrées..."
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-blue-600 focus:outline-none leading-relaxed"
          />
        </div>

        {/* SUBMIT BUTTON */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            type="submit"
            disabled={savingProfile}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-[#ed952b] hover:brightness-105 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-base">save</span>
            <span>{savingProfile ? "Enregistrement..." : "Enregistrer les Modifications"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
