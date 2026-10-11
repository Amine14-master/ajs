"use client";

import React from "react";
import { TrainingCourse, TrainingRequest } from "@/lib/db";
import { ALGERIA_WILAYAS } from "@/lib/searchUtils";

interface SchoolRequestsTabProps {
  requests: TrainingRequest[];
  filteredRequests: TrainingRequest[];
  courses: TrainingCourse[];
  pendingRequestsCount: number;
  requestSearch: string;
  setRequestSearch: (val: string) => void;
  requestCourseFilter: string;
  setRequestCourseFilter: (val: string) => void;
  requestWilayaFilter: string;
  setRequestWilayaFilter: (val: string) => void;
  requestFilter: "all" | "pending" | "contacted" | "accepted" | "declined";
  setRequestFilter: (val: "all" | "pending" | "contacted" | "accepted" | "declined") => void;
  getCandidateInfo: (req: TrainingRequest) => {
    wilaya: string;
    phone: string;
    title: string;
    skills: string[];
    photoUrl: string;
    bio: string;
    cvUrl: string;
  };
  handleUpdateRequestStatus: (requestId: string, status: "pending" | "contacted" | "accepted" | "declined") => void;
  setSelectedCandidateRequest: (req: TrainingRequest) => void;
}

export default function SchoolRequestsTab({
  requests,
  filteredRequests,
  courses,
  pendingRequestsCount,
  requestSearch,
  setRequestSearch,
  requestCourseFilter,
  setRequestCourseFilter,
  requestWilayaFilter,
  setRequestWilayaFilter,
  requestFilter,
  setRequestFilter,
  getCandidateInfo,
  handleUpdateRequestStatus,
  setSelectedCandidateRequest,
}: SchoolRequestsTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Gestion des Candidats & Inscriptions</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Consultez, filtrez et validez les candidatures reçues par formation, wilaya et statut.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-xs font-black">
            {filteredRequests.length} candidat(s) affiché(s) / {requests.length} au total
          </span>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">groups</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">Total Demandes</span>
            <span className="text-2xl font-black text-slate-900">{requests.length}</span>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">hourglass_top</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">En Attente</span>
            <span className="text-2xl font-black text-amber-600">{pendingRequestsCount}</span>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">verified</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">Validées / Inscrites</span>
            <span className="text-2xl font-black text-emerald-600">
              {requests.filter((r) => r.status === "accepted").length}
            </span>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-sm flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">cancel</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-bold block">Refusées</span>
            <span className="text-2xl font-black text-rose-600">
              {requests.filter((r) => r.status === "declined").length}
            </span>
          </div>
        </div>
      </div>

      {/* Comprehensive Filter Control Center */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
        {/* Search & Dropdown Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Bar */}
          <div className="md:col-span-6 flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
            <span className="material-symbols-outlined text-slate-400">search</span>
            <input
              type="text"
              value={requestSearch}
              onChange={(e) => setRequestSearch(e.target.value)}
              placeholder="Rechercher par nom, email, téléphone, compétence..."
              className="w-full text-xs sm:text-sm font-medium focus:outline-none bg-transparent text-slate-800 placeholder-slate-400"
            />
            {requestSearch && (
              <button onClick={() => setRequestSearch("")} className="text-xs text-slate-400 hover:text-slate-600">
                Effacer
              </button>
            )}
          </div>

          {/* Filter by Formation */}
          <div className="md:col-span-3 relative">
            <select
              value={requestCourseFilter}
              onChange={(e) => setRequestCourseFilter(e.target.value)}
              className="w-full pl-3.5 pr-8 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:bg-white focus:border-blue-500 outline-none appearance-none cursor-pointer"
            >
              <option value="all">Toutes les formations ({courses.length})</option>
              {courses.map((c) => {
                const count = requests.filter(
                  (r) => r.courseId === c.id || r.courseTitle === c.title
                ).length;
                return (
                  <option key={c.id} value={c.id}>
                    {c.title} ({count})
                  </option>
                );
              })}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">
              expand_more
            </span>
          </div>

          {/* Filter by Wilaya (58 wilayas) */}
          <div className="md:col-span-3 relative">
            <select
              value={requestWilayaFilter}
              onChange={(e) => setRequestWilayaFilter(e.target.value)}
              className="w-full pl-3.5 pr-8 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:bg-white focus:border-blue-500 outline-none appearance-none cursor-pointer"
            >
              <option value="all">Toutes les wilayas (58)</option>
              {ALGERIA_WILAYAS.map((w) => (
                <option key={w.code} value={w.name}>
                  {w.code} - {w.name}
                </option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">
              expand_more
            </span>
          </div>
        </div>

        {/* Status Pills & Active Filter Tags */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {(["all", "pending", "accepted", "contacted", "declined"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setRequestFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  requestFilter === st
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                }`}
              >
                {st === "all"
                  ? `Tous (${requests.length})`
                  : st === "pending"
                  ? `En attente (${pendingRequestsCount})`
                  : st === "accepted"
                  ? `Validés (${requests.filter((r) => r.status === "accepted").length})`
                  : st === "contacted"
                  ? `Contactés (${requests.filter((r) => r.status === "contacted").length})`
                  : `Refusés (${requests.filter((r) => r.status === "declined").length})`}
              </button>
            ))}
          </div>

          {(requestFilter !== "all" ||
            requestCourseFilter !== "all" ||
            requestWilayaFilter !== "all" ||
            requestSearch) && (
            <button
              onClick={() => {
                setRequestFilter("all");
                setRequestCourseFilter("all");
                setRequestWilayaFilter("all");
                setRequestSearch("");
              }}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">filter_alt_off</span>
              <span>Réinitialiser les filtres</span>
            </button>
          )}
        </div>
      </div>

      {/* Candidate Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-400 space-y-3 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
            <span className="material-symbols-outlined text-3xl">search_off</span>
          </div>
          <h4 className="text-base font-bold text-slate-800">Aucun candidat correspondant</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Aucune demande ne correspond à vos critères de recherche ou de filtre actuels.
          </p>
          {(requestFilter !== "all" ||
            requestCourseFilter !== "all" ||
            requestWilayaFilter !== "all" ||
            requestSearch) && (
            <button
              onClick={() => {
                setRequestFilter("all");
                setRequestCourseFilter("all");
                setRequestWilayaFilter("all");
                setRequestSearch("");
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-sm hover:bg-blue-700 transition-colors"
            >
              Effacer tous les filtres
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => {
            const candInfo = getCandidateInfo(req);
            return (
              <div
                key={req.id}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:border-slate-300 hover:shadow-md transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
              >
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-[#ed952b] text-white flex items-center justify-center font-black text-lg shrink-0 shadow-md">
                    {candInfo.photoUrl ? (
                      <img
                        src={candInfo.photoUrl}
                        alt={req.candidateName}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    ) : (
                      req.candidateName.slice(0, 2).toUpperCase()
                    )}
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-base text-slate-900 leading-tight">
                        {req.candidateName}
                      </h4>
                      {candInfo.wilaya && (
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs text-[#ed952b]">
                            location_on
                          </span>
                          <span>{candInfo.wilaya}</span>
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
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

                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="font-bold text-xs text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">
                        {req.courseTitle}
                      </span>
                      {req.jobTitle && (
                        <span className="text-xs text-slate-500">
                          Pour l&apos;offre : <strong className="text-slate-700">{req.jobTitle}</strong>
                        </span>
                      )}
                    </div>

                    {/* Contact & Skills info */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                      <span className="flex items-center gap-1 truncate">
                        <span className="material-symbols-outlined text-xs text-slate-400">mail</span>
                        {req.candidateEmail}
                      </span>
                      {candInfo.phone && (
                        <span className="flex items-center gap-1 font-medium">
                          <span className="material-symbols-outlined text-xs text-slate-400">call</span>
                          {candInfo.phone}
                        </span>
                      )}
                      {req.createdAt && (
                        <span className="text-[11px] text-slate-400">
                          • Reçue le {new Date(req.createdAt).toLocaleDateString("fr-FR")}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons: Accept / Refuse / Popup Dossier */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 justify-end">
                  {req.status !== "accepted" ? (
                    <button
                      onClick={() => handleUpdateRequestStatus(req.id!, "accepted")}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
                      title="Valider l'inscription du candidat"
                    >
                      <span className="material-symbols-outlined text-base">check_circle</span>
                      <span>Accepter</span>
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      <span>Inscrit</span>
                    </span>
                  )}

                  {req.status !== "declined" && (
                    <button
                      onClick={() => handleUpdateRequestStatus(req.id!, "declined")}
                      className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-all flex items-center gap-1.5 active:scale-95"
                      title="Refuser cette demande"
                    >
                      <span className="material-symbols-outlined text-base">cancel</span>
                      <span>Refuser</span>
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedCandidateRequest(req)}
                    className="px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 transition-all flex items-center gap-1.5 hover:scale-[1.02]"
                  >
                    <span className="material-symbols-outlined text-base">visibility</span>
                    <span>Voir Détails</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
