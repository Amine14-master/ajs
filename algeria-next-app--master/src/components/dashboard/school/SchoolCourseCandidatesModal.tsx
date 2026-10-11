"use client";

import React from "react";
import { TrainingCourse, TrainingRequest } from "@/lib/db";

interface SchoolCourseCandidatesModalProps {
  course: TrainingCourse | null;
  onClose: () => void;
  requests: TrainingRequest[];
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
  onSelectCandidate: (req: TrainingRequest) => void;
  onFilterByCourseInRequestsTab: (courseId: string) => void;
}

export default function SchoolCourseCandidatesModal({
  course,
  onClose,
  requests,
  getCandidateInfo,
  handleUpdateRequestStatus,
  onSelectCandidate,
  onFilterByCourseInRequestsTab,
}: SchoolCourseCandidatesModalProps) {
  if (!course) return null;

  const courseReqs = requests.filter(
    (r) => r.courseId === course.id || r.courseTitle === course.title
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-start justify-between gap-4 bg-gradient-to-r from-blue-50/50 to-slate-50">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] uppercase tracking-wider">
                Gestion des Inscriptions
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                {course.category} • {course.duration}
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-900 leading-snug">
              {course.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Validez ou refusez les candidats inscrits à cette session de formation ({course.price || "Tarif standard"}).
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-all shrink-0"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Modal Body / Candidate List */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {courseReqs.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-3">
              <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-500 flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-3xl">school</span>
              </div>
              <h4 className="text-base font-bold text-slate-800">
                Aucun candidat inscrit pour le moment
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Cette formation apparaîtra automatiquement recommandée aux candidats postulant aux offres tech requérant ces compétences.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 text-xs font-bold text-slate-500">
                <span>{courseReqs.length} candidat(s) répertorié(s) pour cette formation</span>
                <button
                  onClick={() => onFilterByCourseInRequestsTab(course.id!)}
                  className="text-blue-600 hover:underline flex items-center gap-1 font-bold"
                >
                  <span>Ouvrir dans l&apos;onglet Inscriptions</span>
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </button>
              </div>

              {courseReqs.map((req) => {
                const candInfo = getCandidateInfo(req);
                return (
                  <div
                    key={req.id}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-start gap-3.5 flex-1 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0">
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
                          <span className="font-extrabold text-sm text-slate-900 truncate">
                            {req.candidateName}
                          </span>
                          {candInfo.wilaya && (
                            <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[10px] font-bold flex items-center gap-0.5">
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

                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span>{req.candidateEmail}</span>
                          {candInfo.phone && <span>• {candInfo.phone}</span>}
                          {req.createdAt && (
                            <span>• {new Date(req.createdAt).toLocaleDateString("fr-FR")}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions in Course Modal */}
                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      {req.status !== "accepted" && (
                        <button
                          onClick={() => handleUpdateRequestStatus(req.id!, "accepted")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1 active:scale-95"
                          title="Accepter l'inscription"
                        >
                          <span className="material-symbols-outlined text-sm">check</span>
                          <span>Accepter</span>
                        </button>
                      )}

                      {req.status !== "declined" && (
                        <button
                          onClick={() => handleUpdateRequestStatus(req.id!, "declined")}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200 transition-all flex items-center gap-1 active:scale-95"
                          title="Refuser l'inscription"
                        >
                          <span className="material-symbols-outlined text-sm">close</span>
                          <span>Refuser</span>
                        </button>
                      )}

                      <button
                        onClick={() => onSelectCandidate(req)}
                        className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-all flex items-center gap-1"
                        title="Voir la fiche détaillée du candidat"
                      >
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        <span>Détails</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-bold shadow-sm transition-all"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
