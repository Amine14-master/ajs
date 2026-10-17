"use client";

import React from "react";
import { CandidateProfile, JobOffer, Application } from "./types";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

interface CandidateOffersTabProps {
  profile: CandidateProfile;
  processedOffers: Array<{
    job: JobOffer;
    score: number;
    matchedSkills: string[];
    missingSkills: string[];
  }>;
  applications: Application[];
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  filterContract: string;
  setFilterContract: (val: string) => void;
  filterLocation: string;
  setFilterLocation: (val: string) => void;
  sortBy: "matchScore" | "recent";
  setSortBy: (val: "matchScore" | "recent") => void;
  aiScores: Record<string, { score: number; reason: string }>;
  handleGetAiMatchScore: (job: JobOffer) => void;
  loadingAiScore: Record<string, boolean>;
  handleInitiateApply: (job: JobOffer, missingSkills: string[], score: number) => void;
  applyingId: string | null;
}

export default function CandidateOffersTab({
  profile,
  processedOffers,
  applications,
  searchQuery,
  setSearchQuery,
  filterContract,
  setFilterContract,
  filterLocation,
  setFilterLocation,
  sortBy,
  setSortBy,
  aiScores,
  handleGetAiMatchScore,
  loadingAiScore,
  handleInitiateApply,
  applyingId,
}: CandidateOffersTabProps) {
  const filteredOffers = processedOffers.filter((item) => {
    const job = item.job;
    const matchSearch =
      !searchQuery ||
      (job.title && job.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.companyName && job.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.location && job.location.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.requiredSkills &&
        job.requiredSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchContract =
      filterContract === "all" ||
      (job.contractType && job.contractType.toLowerCase() === filterContract.toLowerCase());
    const matchLocation =
      filterLocation === "all" ||
      (job.location && job.location.toLowerCase().includes(filterLocation.toLowerCase()));

    return matchSearch && matchContract && matchLocation;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* HERO WELCOME & MATCHING STATS BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-6 sm:p-8 shadow-xl shadow-blue-600/15 border border-white/20 backdrop-blur-xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-black uppercase tracking-wider backdrop-blur-md border border-white/25 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                Algorithme de Matching IA Actif
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-[10px] font-bold border border-emerald-400/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                58 Wilayas Connectées
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Bonjour {profile.firstName || "Candidat"}, explorez vos opportunités ciblées
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Notre système compare vos compétences et votre profil aux exigences de chaque poste et ordonne les opportunités du plus haut score de compatibilité au plus bas.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[105px]">
              <span className="text-2xl font-black block text-white">{processedOffers.length}</span>
              <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">Offres Publiées</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center min-w-[105px]">
              <span className="text-2xl font-black block text-amber-300">
                {processedOffers.filter((o) => o.score >= 70).length}
              </span>
              <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider">Top Matchs (&ge;70%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* GLASSMORPHIC FILTER & SORT BAR */}
      <div className="bg-white/85 backdrop-blur-xl rounded-3xl p-5 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="flex-1 flex items-center gap-3 bg-slate-50/90 px-4 py-2.5 rounded-2xl border border-slate-200/80 focus-within:border-blue-500 focus-within:bg-white transition-all shadow-inner">
          <span className="material-symbols-outlined text-slate-400">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par poste, entreprise, compétences ou ville..."
            className="w-full text-sm font-medium focus:outline-none bg-transparent text-slate-800 placeholder-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              Effacer
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={filterContract}
            onChange={(e) => setFilterContract(e.target.value)}
            className="bg-slate-50/90 border border-slate-200/80 text-slate-700 text-xs font-bold rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer transition-all"
          >
            <option value="all">Tous Contrats</option>
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="Stage">Stage</option>
            <option value="Freelance">Freelance</option>
            <option value="Apprentissage">Apprentissage</option>
          </select>

          {/* 58-WILAYA SELECT DROPDOWN */}
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            className="bg-slate-50/90 border border-slate-200/80 text-slate-700 text-xs font-bold rounded-2xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer transition-all"
          >
            <option value="all">Toutes Wilayas (58)</option>
            {ALGERIA_WILAYAS.map((w) => (
              <option key={w.code} value={w.name}>
                {w.code} - {w.name}
              </option>
            ))}
          </select>

          {/* SORT SELECTOR: MATCHSCORE BY DEFAULT */}
          <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70 rounded-2xl px-3 py-1.5 shadow-xs">
            <span className="material-symbols-outlined text-blue-600 text-base">swap_vert</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "matchScore" | "recent")}
              className="bg-transparent text-blue-900 text-xs font-extrabold focus:outline-none cursor-pointer"
            >
              <option value="matchScore">⚡ Tri : Plus grand Match IA</option>
              <option value="recent">📅 Tri : Plus récentes d&apos;abord</option>
            </select>
          </div>
        </div>
      </div>

      {/* LIVE SORT INFO BANNER */}
      <div className="flex items-center justify-between px-2 text-xs">
        <div className="flex items-center gap-2 text-slate-600 font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            {sortBy === "matchScore"
              ? "Offres classées par score de compatibilité IA décroissant (le meilleur match en premier)"
              : "Offres classées par date de publication"}
          </span>
        </div>
        <span className="text-slate-400 font-bold">
          {processedOffers.length} opportunités disponibles
        </span>
      </div>

      {/* GRID OF OFFERS */}
      {filteredOffers.length === 0 ? (
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 text-center border border-slate-200/90 shadow-sm max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 border border-blue-100">
            <span className="material-symbols-outlined text-3xl">
              {processedOffers.length === 0 ? "work_outline" : "search_off"}
            </span>
          </div>
          <h4 className="font-black text-lg text-slate-900 mb-1.5 font-outfit">
            {processedOffers.length === 0
              ? "Aucune offre disponible actuellement"
              : "Aucune offre ne correspond aux filtres"}
          </h4>
          <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
            {processedOffers.length === 0
              ? "Les entreprises partenaires publieront leurs offres au fur et à mesure. Vos candidatures et votre profil restent visibles sur la CVthèque du salon."
              : "Essayez de modifier votre recherche ou de réinitialiser les critères de contrat et de wilaya."}
          </p>
          {processedOffers.length > 0 && (
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterContract("all");
                setFilterLocation("all");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/20 cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOffers.map((item) => {
            const { job, score, matchedSkills, missingSkills } = item;
            const alreadyApplied = applications.some((a) => a.jobId === job.id);

            // Match score badge color and icon
            const isHighMatch = score >= 80;
            const isMedMatch = score >= 65;
            const badgeBg = isHighMatch
              ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/25"
              : isMedMatch
              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25"
              : "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-amber-500/25";

            return (
              <div
                key={job.id}
                className="group relative bg-white/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-200/80 hover:border-blue-500/50 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_36px_rgba(54,98,227,0.12)] transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  {/* CARD HEADER: Contract & Prominent AI Match Score */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-xs font-black border border-slate-200/80">
                        {job.contractType}
                      </span>
                      <span className="text-xs text-slate-500 font-bold flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-xl border border-slate-100">
                        <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                        {job.location}
                      </span>
                    </div>

                    {/* PROMINENT MATCHSCORE BADGE */}
                    <div
                      className={`px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-md ${badgeBg} transition-transform group-hover:scale-105`}
                    >
                      <span className="material-symbols-outlined text-sm">
                        {isHighMatch ? "bolt" : isMedMatch ? "auto_awesome" : "adjust"}
                      </span>
                      <span>{score}% Match IA</span>
                    </div>
                  </div>

                  <h3 className="font-black text-slate-900 text-lg sm:text-xl group-hover:text-blue-600 transition-colors leading-snug mb-1">
                    {job.title}
                  </h3>
                  <div className="flex items-center gap-2.5 mb-3">
                    {job.logoUrl ? (
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-2xs p-1 flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={job.logoUrl}
                          alt={job.companyName || "Entreprise"}
                          className="w-full h-full object-contain rounded-lg"
                        />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-black flex items-center justify-center text-xs shadow-xs shrink-0">
                        {(job.companyName || "ENT").substring(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-black text-slate-800 flex items-center gap-1.5 capitalize">
                        <span>{job.companyName || "Entreprise Partenaire"}</span>
                        <span className="material-symbols-outlined text-[15px] text-[#E8961E]">verified</span>
                      </p>
                    </div>
                  </div>

                  {/* JOB DESCRIPTION PREVIEW */}
                  <div className="text-xs text-slate-600 leading-relaxed mb-4 max-h-24 overflow-y-auto pr-2 whitespace-pre-wrap [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
                    {job.description ? job.description.replace(/\*\*/g, "") : ""}
                  </div>

                  {/* SKILLS BREAKDOWN (MATCHED VS MISSING) */}
                  <div className="space-y-2 mb-4 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {matchedSkills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-800 text-[11px] font-bold border border-emerald-200 flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[12px] text-emerald-600">check</span>
                          <span>{sk}</span>
                        </span>
                      ))}

                      {missingSkills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-1 rounded-xl bg-amber-50 text-amber-800 text-[11px] font-bold border border-amber-200/80 flex items-center gap-1"
                          title="Formation recommandée disponible !"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          <span>{sk}</span>
                        </span>
                      ))}

                      {missingSkills.length > 0 && (
                        <span className="text-[10px] text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/50">
                          💡 Formations recommandées à l&apos;envoi
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* CARD FOOTER */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-slate-100 gap-3">
                  <span className="text-xs font-black text-slate-800 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60">
                    {job.salary || "Salaire négociable"}
                  </span>

                  <div className="w-full sm:w-auto space-y-2">
                    {aiScores[job.id] && (
                      <div className="bg-indigo-50/80 border border-indigo-100 p-2.5 rounded-xl text-left">
                        <div className="text-[11px] font-bold text-indigo-900 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">auto_awesome</span>
                          Analyse IA : {aiScores[job.id].score}%
                        </div>
                        <p className="text-[10px] text-indigo-800 italic leading-tight mt-0.5">
                          &ldquo;{aiScores[job.id].reason}&rdquo;
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 w-full justify-end">
                      {!aiScores[job.id] && (
                        <button
                          onClick={() => handleGetAiMatchScore(job)}
                          disabled={loadingAiScore[job.id]}
                          className="text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50 flex items-center gap-1 border border-blue-200/60"
                        >
                          {loadingAiScore[job.id] ? "Analyse..." : "Détails IA"}
                        </button>
                      )}

                      {alreadyApplied ? (
                        <span className="px-4 py-2.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200 flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                          Transmise
                        </span>
                      ) : (
                        <button
                          onClick={() => handleInitiateApply(job, missingSkills, score)}
                          disabled={applyingId === job.id}
                          className="bg-slate-900 hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 text-white px-6 py-2.5 rounded-xl text-xs font-black transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-1.5 active:scale-95"
                        >
                          {applyingId === job.id ? (
                            <>
                              <span className="animate-spin w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full" />
                              <span>Envoi...</span>
                            </>
                          ) : (
                            <>
                              <span>Postuler</span>
                              <span className="material-symbols-outlined text-sm">send</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
