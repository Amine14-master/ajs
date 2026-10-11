"use client";

import React from "react";
import { CompanyProfile } from "./types";

interface RecruiterProfileTabProps {
  company: CompanyProfile | null;
  onOpenEditModal: () => void;
}

export const RecruiterProfileTab: React.FC<RecruiterProfileTabProps> = ({
  company,
  onOpenEditModal,
}) => {
  if (!company) return null;

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-8">
      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-5">
          <div className="relative w-20 h-20 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shrink-0 shadow-md shadow-blue-500/15">
            <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center p-1.5">
              {company.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              ) : (
                <span className="text-2xl font-black text-blue-600">
                  {company.companyName.charAt(0)}
                </span>
              )}
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-xs" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
                {company.companyName}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                Entreprise Vérifiée
              </span>
            </div>
            <p className="text-xs font-semibold text-slate-500 mt-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-blue-500">domain</span>
              <span>{company.sector || "Secteur non spécifié"}</span>
              <span>•</span>
              <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
              <span>{company.location || "Algérie"}</span>
            </p>
            <p className="text-xs text-slate-600 mt-2 max-w-xl leading-relaxed">
              {company.description || "Présentation officielle de l'entreprise au Algeria Job Summit 2026."}
            </p>
          </div>
        </div>

        <button
          onClick={onOpenEditModal}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <span className="material-symbols-outlined text-base">edit</span>
          <span>Modifier Profil & Logo</span>
        </button>
      </div>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-blue-500">badge</span>
            Contact RH Référent
          </span>
          <p className="font-extrabold text-slate-900 text-sm mt-1">
            {company.contactName || "Non renseigné"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-indigo-500">call</span>
            Téléphone Direct
          </span>
          <p className="font-extrabold text-slate-900 text-sm mt-1">
            {company.phone || "Non spécifié"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 sm:col-span-2 lg:col-span-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <span className="material-symbols-outlined text-sm text-emerald-500">language</span>
            Site Web Officiel
          </span>
          {company.website ? (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-blue-600 text-sm mt-1 block truncate hover:underline"
            >
              {company.website}
            </a>
          ) : (
            <p className="font-semibold text-slate-400 text-sm mt-1">Non spécifié</p>
          )}
        </div>
      </div>

      {/* Compétences généralement recherchées */}
      <div className="pt-6 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h4 className="font-extrabold text-sm text-slate-900">
              Compétences & Profils Clés de votre Entreprise
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Ces compétences sont automatiquement suggérées lors de la rédaction de vos offres et utilisées pour le matching IA.
            </p>
          </div>
        </div>

        <div className="mt-3">
          {company.skills && company.skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {company.skills.map((sk) => (
                <span
                  key={sk}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-200/70 text-xs font-extrabold flex items-center gap-1.5 shadow-xs"
                >
                  <span className="material-symbols-outlined text-sm text-blue-500">bolt</span>
                  {sk}
                </span>
              ))}
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50/60 border border-dashed border-slate-200 text-center">
              <p className="text-xs text-slate-500 font-medium">
                Aucune compétence configurée. Cliquez sur &quot;Modifier Profil & Logo&quot; pour enrichir votre fiche entreprise.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
