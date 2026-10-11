"use client";

import React, { useState } from "react";
import { TrainingRequest, TrainingCourse } from "@/lib/db";
import { CandidateFormationDetailModal } from "./CandidateFormationDetailModal";

interface CandidateTrainingsTabProps {
  requests: TrainingRequest[];
  courses: TrainingCourse[];
}

export function CandidateTrainingsTab({
  requests,
  courses,
}: CandidateTrainingsTabProps) {
  const [filter, setFilter] = useState<"all" | "accepted" | "pending" | "declined">("all");
  const [search, setSearch] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<TrainingRequest | null>(null);

  const acceptedCount = requests.filter((r) => r.status === "accepted").length;
  const pendingCount = requests.filter((r) => r.status === "pending" || r.status === "contacted").length;
  const declinedCount = requests.filter((r) => r.status === "declined").length;

  const filteredRequests = requests.filter((r) => {
    if (filter === "accepted" && r.status !== "accepted") return false;
    if (filter === "pending" && r.status !== "pending" && r.status !== "contacted") return false;
    if (filter === "declined" && r.status !== "declined") return false;

    if (search.trim()) {
      const q = search.toLowerCase();
      const matchTitle = (r.courseTitle || "").toLowerCase().includes(q);
      const matchCenter = (r.centerName || "").toLowerCase().includes(q);
      return matchTitle || matchCenter;
    }
    return true;
  });

  const getCourseDetails = (courseId: string) => {
    return courses.find((c) => c.id === courseId) || null;
  };

  return (
    <div className="space-y-6 animate-fade-in font-sora">
      {/* ── TOP KPI STATS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between group hover:border-emerald-500/50 transition-all">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              Formations Validées
            </span>
            <p className="text-3xl font-black text-slate-900 mt-1">{acceptedCount}</p>
            <span className="text-[11px] text-emerald-600 font-extrabold mt-0.5 inline-block">
              {acceptedCount > 0 ? "🎉 Inscription confirmée" : "Aucune pour l'instant"}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">verified</span>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between group hover:border-amber-500/50 transition-all">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              En Cours d&apos;Examen
            </span>
            <p className="text-3xl font-black text-slate-900 mt-1">{pendingCount}</p>
            <span className="text-[11px] text-amber-600 font-extrabold mt-0.5 inline-block">
              {pendingCount > 0 ? "⏳ Réponse de l'école sous peu" : "À jour"}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">hourglass_top</span>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 shadow-xs flex items-center justify-between group hover:border-indigo-500/50 transition-all">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
              Total des Demandes
            </span>
            <p className="text-3xl font-black text-slate-900 mt-1">{requests.length}</p>
            <span className="text-[11px] text-indigo-600 font-extrabold mt-0.5 inline-block">
              {requests.length > 0 ? "Programmes ciblés" : "Commencez dès maintenant"}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
        </div>
      </div>

      {/* ── FILTER & SEARCH TOOLBAR ── */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Status Filter Chips */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80 overflow-x-auto w-full sm:w-auto">
          <button
            onClick={() => setFilter("all")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              filter === "all"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Toutes ({requests.length})
          </button>
          <button
            onClick={() => setFilter("accepted")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              filter === "accepted"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Validées ({acceptedCount})
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
              filter === "pending"
                ? "bg-amber-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            En Attente ({pendingCount})
          </button>
          {declinedCount > 0 && (
            <button
              onClick={() => setFilter("declined")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                filter === "declined"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Non Retenues ({declinedCount})
            </button>
          )}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre ou école..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </div>

      {/* ── FORMATIONS LIST ── */}
      {filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredRequests.map((req) => {
            const course = getCourseDetails(req.courseId);
            const isAccepted = req.status === "accepted";
            const isDeclined = req.status === "declined";
            const isContacted = req.status === "contacted";

            return (
              <div
                key={req.id}
                className={`bg-white/95 backdrop-blur-xl rounded-3xl p-6 border transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between group ${
                  isAccepted
                    ? "border-emerald-300/80 hover:border-emerald-500 bg-gradient-to-br from-white via-white to-emerald-50/20"
                    : isDeclined
                    ? "border-slate-200/80 opacity-80"
                    : "border-slate-200/80 hover:border-indigo-400/80"
                }`}
              >
                <div className="space-y-4">
                  {/* Top Bar: Center & Status */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center font-bold text-xs shrink-0">
                        <span className="material-symbols-outlined text-sm">school</span>
                      </div>
                      <div>
                        <span className="font-extrabold text-xs text-slate-800 block truncate max-w-[200px]">
                          {req.centerName}
                        </span>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {req.createdAt ? new Date(req.createdAt).toLocaleDateString("fr-FR") : ""}
                        </span>
                      </div>
                    </div>

                    {/* Status Pill */}
                    {isAccepted ? (
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black border border-emerald-300 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">verified</span>
                        <span>Inscription Validée</span>
                      </span>
                    ) : isDeclined ? (
                      <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-black border border-rose-200 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">close</span>
                        <span>Non retenue</span>
                      </span>
                    ) : isContacted ? (
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-black border border-blue-200 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">phone_in_talk</span>
                        <span>Contacté par l&apos;école</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-black border border-amber-200 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">hourglass_empty</span>
                        <span>En cours d&apos;examen</span>
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="font-black text-base sm:text-lg text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                      {req.courseTitle}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      Catégorie : {course?.category || req.courseCategory || "Professionnelle & Technique"}
                    </p>
                  </div>

                  {/* Badges Info */}
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-slate-500">schedule</span>
                      {course?.duration || req.courseDuration || "Flexible"}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-slate-500">devices</span>
                      {course?.mode || req.courseMode || "Présentiel & En ligne"}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-black flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-emerald-600">payments</span>
                      {course?.price || req.coursePrice || "Sur devis"}
                    </span>
                  </div>

                  {/* Target Job connection if any */}
                  {req.jobTitle && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px] text-slate-600 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-indigo-500 shrink-0">
                        arrow_forward
                      </span>
                      <span className="truncate">
                        Demandée pour le poste : <strong className="text-slate-800">{req.jobTitle}</strong>
                      </span>
                    </div>
                  )}

                  {/* Skills tags */}
                  {((course?.skills && course.skills.length > 0) || (req.courseSkills && req.courseSkills.length > 0)) && (
                    <div className="flex flex-wrap gap-1">
                      {(course?.skills || req.courseSkills || []).slice(0, 4).map((sk, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[10px] font-bold border border-indigo-100"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-400 font-semibold">
                    {isAccepted ? (
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Accès ouvert
                      </span>
                    ) : (
                      <span>Dossier actif</span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedRequest(req)}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Voir les détails</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-12 text-center border border-slate-200/80 shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto border border-indigo-200">
            <span className="material-symbols-outlined text-3xl">school</span>
          </div>
          <div className="max-w-md mx-auto">
            <h4 className="font-black text-base text-slate-900">
              {filter === "all"
                ? "Aucune formation demandée pour le moment"
                : "Aucune formation dans cette catégorie"}
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Consultez les offres d&apos;emploi et cliquez sur le module IA pour identifier vos lacunes et demander une inscription automatique auprès d&apos;un centre partenaire agréé.
            </p>
          </div>
        </div>
      )}

      {/* ── MODAL DETAILS ── */}
      <CandidateFormationDetailModal
        request={selectedRequest}
        courseDetails={selectedRequest ? getCourseDetails(selectedRequest.courseId) : null}
        onClose={() => setSelectedRequest(null)}
      />
    </div>
  );
}
