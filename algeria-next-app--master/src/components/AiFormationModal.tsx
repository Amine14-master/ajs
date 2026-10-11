"use client";

import { useState } from "react";
import { TrainingCourse } from "@/lib/db";
import { submitTrainingRequest } from "@/lib/db";

interface AiFormationModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: {
    id: string;
    title: string;
    companyName?: string;
    requiredSkills?: string[];
    skills?: string[];
    location?: string;
  };
  candidate: {
    uid: string;
    name: string;
    email: string;
    phone?: string;
    skills?: string[];
    location?: string;
    title?: string;
  };
  missingSkills: string[];
  recommendedFormations: TrainingCourse[];
  onConfirmApply: (withFormationRequest?: TrainingCourse) => void;
  isApplying?: boolean;
}

export default function AiFormationModal({
  isOpen,
  onClose,
  job,
  candidate,
  missingSkills,
  recommendedFormations,
  onConfirmApply,
  isApplying = false,
}: AiFormationModalProps) {
  const [requestedCourseIds, setRequestedCourseIds] = useState<Record<string, boolean>>({});
  const [submittingCourseId, setSubmittingCourseId] = useState<string | null>(null);
  const [selectedCourseForApply, setSelectedCourseForApply] = useState<TrainingCourse | null>(
    recommendedFormations[0] || null
  );
  const [requestToast, setRequestToast] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSendFormationRequest = async (course: TrainingCourse) => {
    if (!course.id || requestedCourseIds[course.id]) return;
    setSubmittingCourseId(course.id);
    try {
      await submitTrainingRequest({
        courseId: course.id,
        courseTitle: course.title,
        courseCategory: course.category,
        courseDuration: course.duration,
        coursePrice: course.price,
        courseMode: course.mode,
        courseLocation: course.location,
        courseDescription: course.description,
        courseSkills: course.skills || [],
        centerId: course.centerId,
        centerName: course.centerName,
        candidateId: candidate.uid,
        candidateName: candidate.name,
        candidateEmail: candidate.email,
        candidatePhone: candidate.phone || "",
        candidateWilaya: candidate.location || "",
        candidateSkills: candidate.skills || [],
        candidateTitle: candidate.title || "",
        jobId: job.id,
        jobTitle: job.title,
        companyName: job.companyName || "",
        message: `Demande spontanée liée à l'offre : ${job.title} (${job.companyName || "Entreprise"}). Compétences visées : ${missingSkills.join(", ")}`,
      });

      setRequestedCourseIds((prev) => ({ ...prev, [course.id!]: true }));
      setSelectedCourseForApply(course);
      setRequestToast(`Demande d'inscription transmise à ${course.centerName} !`);
      setTimeout(() => setRequestToast(null), 4000);
    } catch {
      setRequestToast("Erreur lors de la transmission de la demande.");
      setTimeout(() => setRequestToast(null), 3000);
    } finally {
      setSubmittingCourseId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-md overflow-y-auto animate-fade-in">
      {/* Background ambient decorative glow */}
      <div className="fixed top-1/4 left-1/3 w-96 h-96 bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/3 w-96 h-96 bg-[#ed952b]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Pure White Elegant Modal Box */}
      <div className="relative w-full max-w-5xl bg-white rounded-3xl border border-slate-200/90 shadow-[0_25px_70px_rgba(0,0,0,0.18)] overflow-hidden my-auto text-slate-900">
        {/* Glow Header Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-[#ed952b] to-purple-600" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 pb-4 flex items-start justify-between gap-4 border-b border-slate-100 bg-white">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/90 text-amber-800 text-xs font-bold mb-2 shadow-xs">
              <span className="material-symbols-outlined text-sm text-[#ed952b]">auto_awesome</span>
              <span>Orientation IA & Opportunités de Formation ({recommendedFormations.slice(0, 6).length} Suggérées)</span>
            </div>
            <h3 className="font-sora text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              Optimisez votre profil avant de postuler !
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Pour le poste de <span className="font-bold text-slate-900">{job.title}</span> chez{" "}
              <span className="font-bold text-blue-600">{job.companyName || "l'entreprise"}</span>, l&apos;IA vous suggère 6 formations certifiantes adaptées pour maximiser vos chances de sélection.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all shrink-0 cursor-pointer"
            title="Fermer"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 pt-4 space-y-4 max-h-[70vh] overflow-y-auto bg-white">
          {/* Missing Skills Warning Pill Group */}
          {missingSkills.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50/90 to-orange-50/80 border border-amber-200 shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold text-amber-900">
                <span className="material-symbols-outlined text-base text-[#ed952b]">warning</span>
                <span>Compétences ou certifications recommandées pour cette offre :</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {missingSkills.map((sk) => (
                  <span
                    key={sk}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-white border border-amber-300 text-amber-900 text-xs font-bold shadow-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span>{sk}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Toast Notification in Modal */}
          {requestToast && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-fade-in shadow-xs">
              <span className="material-symbols-outlined text-emerald-600 text-base">check_circle</span>
              <span>{requestToast}</span>
            </div>
          )}

          {/* 6 Formations Recommended */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
              <h4 className="font-sora text-xs sm:text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-600 text-base">school</span>
                <span>{recommendedFormations.slice(0, 6).length} Formations ciblées sélectionnées par l&apos;IA en Algérie</span>
              </h4>
              <span className="text-[11px] font-semibold text-slate-500">
                Cliquez pour choisir une formation et la lier à votre candidature
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {recommendedFormations.slice(0, 6).map((course) => {
                const isRequested = course.id ? requestedCourseIds[course.id] : false;
                const isSelected = selectedCourseForApply?.id === course.id;

                return (
                  <div
                    key={course.id || course.title}
                    onClick={() => setSelectedCourseForApply(course)}
                    className={`relative rounded-2xl p-3.5 border-2 transition-all duration-200 flex flex-col justify-between cursor-pointer group ${
                      isSelected
                        ? "bg-blue-50/70 border-blue-600 shadow-sm ring-2 ring-blue-600/20"
                        : "bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50/50"
                    }`}
                  >
                    <div>
                      {/* Header: Avatar + School + Location + Badge + Radio */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shrink-0 shadow-xs">
                            <span className="material-symbols-outlined text-sm">school</span>
                          </div>
                          <div className="min-w-0">
                            <span className="font-bold text-[11px] text-slate-900 block leading-tight truncate" title={course.centerName}>
                              {course.centerName}
                            </span>
                            <span className="text-[10px] text-slate-500 flex items-center gap-0.5 mt-0.5 truncate font-medium">
                              <span className="material-symbols-outlined text-[11px] text-slate-400">location_on</span>
                              <span className="truncate">{course.centerLocation || course.location}</span>
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {course.badge && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                              {course.badge}
                            </span>
                          )}
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all ${
                            isSelected ? "bg-blue-600 border-blue-600 text-white" : "border-slate-300 bg-white"
                          }`}>
                            {isSelected && <span className="material-symbols-outlined text-[11px]">check</span>}
                          </div>
                        </div>
                      </div>

                      {/* Course Title */}
                      <h5 className="font-sora font-extrabold text-xs text-slate-900 leading-snug line-clamp-2 my-1.5 min-h-[2rem]">
                        {course.title}
                      </h5>

                      {/* Description */}
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed mb-2 font-normal">
                        {course.description}
                      </p>

                      {/* Key Attributes Pills (Rich Data!) */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-2 text-[10px] font-semibold text-slate-700">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 flex items-center gap-1 border border-slate-200/60">
                          <span className="material-symbols-outlined text-[11px] text-slate-500">schedule</span>
                          <span>{course.duration}</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 flex items-center gap-1 border border-blue-100">
                          <span className="material-symbols-outlined text-[11px] text-blue-600">videocam</span>
                          <span>{course.mode}</span>
                        </span>
                        {course.level && (
                          <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-semibold border border-purple-100">
                            {course.level}
                          </span>
                        )}
                        {course.price && (
                          <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold">
                            {course.price}
                          </span>
                        )}
                      </div>

                      {/* Acquired Skills */}
                      <div className="flex flex-wrap gap-1 mb-2.5">
                        {course.skills?.slice(0, 4).map((sk) => (
                          <span
                            key={sk}
                            className="px-1.5 py-0.5 rounded bg-slate-50 text-slate-700 text-[9px] font-semibold border border-slate-200"
                          >
                            ✓ {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Single Course Action Button */}
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold flex items-center gap-1">
                        {isSelected ? (
                          <span className="text-blue-600 font-extrabold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                            Sélectionnée
                          </span>
                        ) : (
                          <span className="text-slate-400 font-medium group-hover:text-blue-600 transition-colors">
                            Choisir
                          </span>
                        )}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSendFormationRequest(course);
                        }}
                        disabled={isRequested || submittingCourseId === course.id}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all shadow-xs flex items-center gap-1 cursor-pointer ${
                          isRequested
                            ? "bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-default"
                            : "bg-slate-900 hover:bg-[#ed952b] text-white"
                        }`}
                      >
                        <span className="material-symbols-outlined text-xs">
                          {isRequested ? "check" : "send"}
                        </span>
                        <span>
                          {submittingCourseId === course.id
                            ? "Envoi..."
                            : isRequested
                            ? "Demande envoyée"
                            : "Demander"}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 sm:p-8 pt-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onConfirmApply()}
            disabled={isApplying}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold transition-all order-2 sm:order-1 shadow-xs cursor-pointer"
          >
            Postuler directement sans formation
          </button>

          <button
            type="button"
            onClick={() => onConfirmApply(selectedCourseForApply || recommendedFormations[0])}
            disabled={isApplying}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-[#ed952b] hover:from-blue-700 hover:to-orange-500 text-white text-xs sm:text-sm font-extrabold shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 order-1 sm:order-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">verified</span>
            <span>
              {isApplying
                ? "Transmission en cours..."
                : selectedCourseForApply
                ? `Demander la formation & Postuler`
                : "Postuler avec engagement formation"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
