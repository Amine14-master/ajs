"use client";

import React from "react";
import { TrainingCourse, TrainingRequest, TrainingAdvertisement } from "@/lib/db";
import { SchoolTab } from "./types";

interface SchoolOverviewTabProps {
  setActiveTab: (tab: SchoolTab) => void;
  courses: TrainingCourse[];
  requests: TrainingRequest[];
  advertisements: TrainingAdvertisement[];
  pendingRequestsCount: number;
  approvedAdsCount: number;
  pendingAdsCount: number;
  handleUpdateRequestStatus: (requestId: string, status: "pending" | "contacted" | "accepted" | "declined") => void;
  setSelectedCandidateRequest: (req: TrainingRequest) => void;
  setShowAdModal: (val: boolean) => void;
}

export default function SchoolOverviewTab({
  setActiveTab,
  courses,
  requests,
  advertisements,
  pendingRequestsCount,
  approvedAdsCount,
  pendingAdsCount,
  handleUpdateRequestStatus,
  setSelectedCandidateRequest,
  setShowAdModal,
}: SchoolOverviewTabProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* WELCOME HERO BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-6 sm:p-8 shadow-xl shadow-blue-600/10 border border-blue-500/30">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider backdrop-blur-sm border border-white/20 inline-block">
              Portail Partenaire Éducation & Compétences
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Bienvenue sur votre Espace d&apos;Administration
            </h2>
            <p className="text-sm text-blue-100 leading-relaxed">
              L&apos;Intelligence Artificielle du Sommet recommande directement vos formations aux candidats qui postulent à des offres nécessitant vos compétences. Gérez vos cursus, vos inscriptions et vos campagnes promotionnelles en direct.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setActiveTab("requests")}
              className="px-5 py-3 rounded-2xl bg-white text-blue-900 font-extrabold text-xs hover:bg-blue-50 transition-all shadow-md active:scale-95"
            >
              Voir les demandes ({pendingRequestsCount})
            </button>
            <button
              onClick={() => setActiveTab("profile")}
              className="px-5 py-3 rounded-2xl bg-blue-800/60 hover:bg-blue-800/80 text-white font-bold text-xs border border-blue-400/30 transition-all active:scale-95"
            >
              Modifier le Profil
            </button>
          </div>
        </div>
      </div>

      {/* STATS METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1 */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-blue-400 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">menu_book</span>
            </span>
            <span className="text-[11px] font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
              Catalogue
            </span>
          </div>
          <h4 className="text-3xl font-black text-slate-900">{courses.length}</h4>
          <p className="text-xs text-slate-500 font-semibold mt-1">Formations Actives</p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-amber-400 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">pending_actions</span>
            </span>
            <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
              À Traiter
            </span>
          </div>
          <h4 className="text-3xl font-black text-slate-900">{pendingRequestsCount}</h4>
          <p className="text-xs text-slate-500 font-semibold mt-1">Demandes d&apos;inscription en attente</p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">how_to_reg</span>
            </span>
            <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
              Inscrits
            </span>
          </div>
          <h4 className="text-3xl font-black text-slate-900">
            {requests.filter((r) => r.status === "accepted").length}
          </h4>
          <p className="text-xs text-slate-500 font-semibold mt-1">Inscriptions Validées</p>
        </div>

        {/* Metric 4 */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-purple-400 transition-all group">
          <div className="flex items-center justify-between mb-4">
            <span className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">campaign</span>
            </span>
            <span className="text-[11px] font-extrabold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
              Sponsoring
            </span>
          </div>
          <h4 className="text-3xl font-black text-slate-900">{approvedAdsCount}</h4>
          <p className="text-xs text-slate-500 font-semibold mt-1">
            Publicités actives ({pendingAdsCount} en attente)
          </p>
        </div>
      </div>

      {/* RECENT REQUESTS & HIGHLIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 2 Cols: Latest Requests */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900">Dernières Demandes des Candidats</h3>
              <p className="text-xs text-slate-500">Demandes d&apos;inscription générées via le matching IA</p>
            </div>
            <button
              onClick={() => setActiveTab("requests")}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold"
            >
              Tout afficher ({requests.length}) →
            </button>
          </div>

          {requests.length === 0 ? (
            <div className="text-center py-12 text-slate-400 space-y-2">
              <span className="material-symbols-outlined text-4xl text-slate-300">inbox</span>
              <p className="text-sm font-semibold text-slate-600">Aucune demande reçue pour le moment.</p>
              <p className="text-xs text-slate-400">
                Vos formations apparaîtront automatiquement aux candidats lors de leur candidature.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {requests.slice(0, 4).map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900">{req.candidateName}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          req.status === "accepted"
                            ? "bg-emerald-100 text-emerald-800"
                            : req.status === "contacted"
                            ? "bg-blue-100 text-blue-800"
                            : req.status === "declined"
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {req.status === "accepted"
                          ? "Inscrit"
                          : req.status === "contacted"
                          ? "Contacté"
                          : req.status === "declined"
                          ? "Refusé"
                          : "En attente"}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-blue-600">{req.courseTitle}</p>
                    <p className="text-[11px] text-slate-500">
                      Poste visé : {req.jobTitle || "Candidature Sommet"} • {req.candidateEmail}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {req.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleUpdateRequestStatus(req.id!, "accepted")}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                        >
                          Valider
                        </button>
                        <button
                          onClick={() => handleUpdateRequestStatus(req.id!, "declined")}
                          className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-all active:scale-95"
                        >
                          Refuser
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => setSelectedCandidateRequest(req)}
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 shadow-sm transition-all"
                      title="Voir détails"
                    >
                      Détails
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 1 Col: Quick Actions & Ad Status */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-6">
          <div>
            <h3 className="font-extrabold text-lg text-slate-900">Campagnes Sponsorisées</h3>
            <p className="text-xs text-slate-500">Visibilité ciblée auprès des talents</p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 space-y-3">
            <div className="flex items-center gap-2 text-amber-700">
              <span className="material-symbols-outlined text-xl">rocket_launch</span>
              <span className="font-black text-sm">Boostez vos sessions</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Diffusez une bannière publicitaire sur la page d&apos;accueil ou dans le flux d&apos;offres. La publicité est validée par l&apos;équipe AJS sous 24h.
            </p>
            <button
              onClick={() => setShowAdModal(true)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#ed952b] to-amber-600 text-white font-extrabold text-xs shadow-sm hover:brightness-105 transition-all"
            >
              Créer une campagne →
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Vos campagnes actives ({approvedAdsCount})
            </h4>
            {advertisements.length === 0 ? (
              <p className="text-xs text-slate-400 italic">Aucune publicité en cours.</p>
            ) : (
              advertisements.slice(0, 3).map((ad) => (
                <div
                  key={ad.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900 block truncate max-w-[150px]">{ad.title}</span>
                    <span className="text-[10px] text-slate-500">{ad.placement}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      ad.status === "approved"
                        ? "bg-emerald-100 text-emerald-800"
                        : ad.status === "rejected"
                        ? "bg-rose-100 text-rose-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {ad.status === "approved" ? "Active" : ad.status === "rejected" ? "Refusée" : "En validation"}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
