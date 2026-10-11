"use client";

import React from "react";
import { CandidateInfo } from "./types";

interface RecruiterCvthequeTabProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedSkillFilter: string;
  setSelectedSkillFilter: (skill: string) => void;
  filteredCandidates: CandidateInfo[];
  sentInvitations: Array<{ candidateId: string; status: "pending" | "approved" | "rejected"; [key: string]: any }>;
  onViewCv: (candidate: { name: string; url: string }) => void;
  onOpenInviteModal: (candidate: CandidateInfo) => void;
}

export const RecruiterCvthequeTab: React.FC<RecruiterCvthequeTabProps> = ({
  searchQuery,
  setSearchQuery,
  selectedSkillFilter,
  setSelectedSkillFilter,
  filteredCandidates,
  sentInvitations,
  onViewCv,
  onOpenInviteModal,
}) => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-[#101b33] to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold mb-3 backdrop-blur-sm">
            <span className="material-symbols-outlined text-sm">manage_search</span>
            <span>Cvthèque Nationale • Algeria Job Summit 2026</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Moteur de Recherche & Sourcing des Talents
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">
            Explorez directement les profils certifiés, analysez leurs compétences et proposez-leur des entretiens ou des offres en un clic.
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm shrink-0">
          <span className="material-symbols-outlined text-blue-400 text-lg">groups</span>
          <span className="text-xs font-bold text-white">
            {filteredCandidates.length} profil{filteredCandidates.length > 1 ? "s" : ""} trouvé{filteredCandidates.length > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row items-center gap-3">
        <div className="flex-1 flex items-center gap-3 w-full pl-2">
          <span className="material-symbols-outlined text-slate-400 text-xl">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, métier, compétence, wilaya..."
            className="w-full text-xs font-semibold text-slate-800 focus:outline-none placeholder:text-slate-400 bg-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          )}
        </div>

        <div className="w-full sm:w-auto shrink-0">
          <select
            value={selectedSkillFilter}
            onChange={(e) => setSelectedSkillFilter(e.target.value)}
            className="w-full sm:w-56 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-xs font-bold focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="">Toutes les compétences</option>
            <option value="React">React (Frontend)</option>
            <option value="Node.js">Node.js (Backend)</option>
            <option value="TypeScript">TypeScript</option>
            <option value="Python">Python / Data / IA</option>
            <option value="SQL">SQL / Base de données</option>
            <option value="UI/UX Design">UI/UX Design / Figma</option>
            <option value="Gestion de Projet">Gestion de Projet / PMP</option>
            <option value="Marketing Digital">Marketing Digital / E-com</option>
            <option value="Finance & Audit">Finance & Audit / Compta</option>
            <option value="QHSE">QHSE / Sécurité Industrielle</option>
            <option value="Oil & Gas">Oil & Gas / Énergie</option>
            <option value="AutoCAD">AutoCAD / BTP / Dessin</option>
            <option value="SAP">SAP / ERP d'Entreprise</option>
            <option value="Ressources Humaines">Ressources Humaines / Recrutement</option>
            <option value="Logistique">Logistique / Supply Chain</option>
            <option value="Anglais Pro">Anglais Professionnel</option>
          </select>
        </div>
      </div>

      {/* Candidate Cards Grid */}
      {filteredCandidates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCandidates.map((cand) => (
            <div
              key={cand.uid}
              className="bg-white/90 backdrop-blur-md rounded-3xl p-6 border border-slate-200/80 hover:border-blue-400 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] shrink-0 shadow-md shadow-blue-500/15">
                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-white flex items-center justify-center">
                      {cand.photoUrl ? (
                        <img
                          src={cand.photoUrl}
                          alt={cand.firstName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-xl font-black text-blue-600">
                          {cand.firstName ? cand.firstName[0].toUpperCase() : "C"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-slate-900 text-base group-hover:text-blue-600 transition-colors truncate">
                      {cand.firstName} {cand.lastName}
                    </h3>
                    <p className="text-xs text-blue-600 font-bold truncate mt-0.5">
                      {cand.title || "Talent Certifié Sommet"}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                      <span className="material-symbols-outlined text-[13px] text-slate-400">
                        location_on
                      </span>
                      <span>{cand.location || "Algérie"}</span>
                    </p>
                  </div>
                </div>

                {cand.bio && (
                  <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {cand.bio}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cand.skills?.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-xl bg-slate-100/90 text-slate-700 text-[11px] font-bold border border-slate-200/60"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 gap-2">
                {cand.cvUrl ? (
                  <button
                    onClick={() =>
                      onViewCv({
                        name: `${cand.firstName} ${cand.lastName}`,
                        url: cand.cvUrl!,
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">description</span>
                    <span>Voir le CV</span>
                  </button>
                ) : (
                  <span className="text-xs text-slate-400 font-medium">CV non fourni</span>
                )}

                {(() => {
                  const existingInvite = sentInvitations.find((inv) => inv.candidateId === cand.uid);
                  if (existingInvite) {
                    const statusColors: Record<string, string> = {
                      pending: "bg-amber-50 text-amber-800 border-amber-200/80",
                      approved: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
                      rejected: "bg-rose-50 text-rose-800 border-rose-200/80",
                    };
                    const statusLabels: Record<string, string> = {
                      pending: "📬 Invitation envoyée",
                      approved: "✅ Acceptée par le candidat",
                      rejected: "❌ Déclinée",
                    };
                    return (
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                            statusColors[existingInvite.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {statusLabels[existingInvite.status] || existingInvite.status}
                        </span>
                        <button
                          onClick={() => onOpenInviteModal(cand)}
                          className="text-[11px] font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                        >
                          Relancer
                        </button>
                      </div>
                    );
                  }
                  return (
                    <button
                      onClick={() => onOpenInviteModal(cand)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 active:scale-95 flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <span className="material-symbols-outlined text-sm">send</span>
                      <span>Contacter & Proposer offre</span>
                    </button>
                  );
                })()}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
          <div className="w-14 h-14 rounded-2xl bg-white text-slate-300 flex items-center justify-center mx-auto mb-3 shadow-xs border border-slate-100">
            <span className="material-symbols-outlined text-3xl">person_search</span>
          </div>
          <h4 className="font-extrabold text-base text-slate-700">Aucun candidat correspondant</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Essayez de modifier votre mot-clé ou de réinitialiser le filtre de compétence pour explorer la base de talents.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedSkillFilter("");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
};
