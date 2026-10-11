"use client";

import React from "react";
import { TrainingRequest, TrainingCourse } from "@/lib/db";

interface CandidateFormationDetailModalProps {
  request: TrainingRequest | null;
  courseDetails?: TrainingCourse | null;
  onClose: () => void;
}

export function CandidateFormationDetailModal({
  request,
  courseDetails,
  onClose,
}: CandidateFormationDetailModalProps) {
  if (!request) return null;

  const title = courseDetails?.title || request.courseTitle;
  const centerName = courseDetails?.centerName || request.centerName;
  const category = courseDetails?.category || request.courseCategory || "Formation Professionnelle Certifiante";
  const duration = courseDetails?.duration || request.courseDuration || "Durée flexible";
  const price = courseDetails?.price || request.coursePrice || "Sur devis / Prise en charge";
  const mode = courseDetails?.mode || request.courseMode || "Présentiel & Hybride";
  const location = courseDetails?.location || request.courseLocation || request.candidateWilaya || "Algérie";
  const description = courseDetails?.description || request.courseDescription || request.message || "Programme professionnalisant conçu en partenariat avec les recruteurs du sommet.";
  const skills = courseDetails?.skills || request.courseSkills || request.candidateSkills || [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "accepted":
        return {
          label: "Inscription Validée & Acceptée",
          bg: "bg-emerald-50 border-emerald-300 text-emerald-800",
          icon: "verified",
          desc: "Félicitations ! L'établissement a approuvé votre dossier. Vous êtes admis(e) à cette formation.",
        };
      case "declined":
        return {
          label: "Demande Non Retenue",
          bg: "bg-rose-50 border-rose-300 text-rose-800",
          icon: "cancel",
          desc: "La session est complète ou les prérequis n'ont pas été validés pour cette session.",
        };
      case "contacted":
        return {
          label: "Contact Établi par l'École",
          bg: "bg-blue-50 border-blue-300 text-blue-800",
          icon: "call",
          desc: "L'école vous a contacté ou examine les dates de votre prochaine session.",
        };
      default:
        return {
          label: "En Attente d'Examen",
          bg: "bg-amber-50 border-amber-300 text-amber-800",
          icon: "schedule",
          desc: "Votre demande d'inscription est entre les mains de la direction pédagogique du centre.",
        };
    }
  };

  const statusInfo = getStatusBadge(request.status);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fade-in font-sora">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200/90 text-slate-800 max-h-[92vh] flex flex-col overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 shrink-0">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-extrabold flex items-center justify-center text-xl shrink-0 shadow-md">
              <span className="material-symbols-outlined text-2xl">school</span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-wider border border-indigo-200">
                  {category}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  {request.createdAt ? new Date(request.createdAt).toLocaleDateString("fr-FR") : ""}
                </span>
              </div>
              <h3 className="font-black text-lg sm:text-xl text-slate-900 mt-1 leading-snug">
                {title}
              </h3>
              <p className="text-xs font-bold text-slate-600 mt-0.5 flex items-center gap-1">
                <span>{centerName}</span>
                <span className="text-emerald-600 font-black">✓ Centre Agréé</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto py-5 space-y-6 pr-1">
          {/* Status Alert Banner */}
          <div className={`p-4 rounded-2xl border ${statusInfo.bg} flex items-start gap-3`}>
            <span className="material-symbols-outlined text-2xl shrink-0 mt-0.5">
              {statusInfo.icon}
            </span>
            <div className="text-xs">
              <div className="font-extrabold uppercase tracking-wide text-[11px]">
                {statusInfo.label}
              </div>
              <p className="mt-0.5 font-medium opacity-90 leading-relaxed">
                {statusInfo.desc}
              </p>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                Modalité
              </span>
              <span className="text-xs font-black text-slate-900 flex items-center gap-1 truncate">
                <span className="material-symbols-outlined text-xs text-indigo-500">devices</span>
                {mode}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                Durée
              </span>
              <span className="text-xs font-black text-slate-900 flex items-center gap-1 truncate">
                <span className="material-symbols-outlined text-xs text-amber-500">timelapse</span>
                {duration}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                Investissement
              </span>
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1 truncate">
                <span className="material-symbols-outlined text-xs text-emerald-500">payments</span>
                {price}
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/70 text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">
                Lieu / Wilaya
              </span>
              <span className="text-xs font-black text-slate-900 flex items-center gap-1 truncate">
                <span className="material-symbols-outlined text-xs text-rose-500">location_on</span>
                {location}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base text-indigo-600">description</span>
              Présentation & Programme de la Formation
            </h4>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 leading-relaxed whitespace-pre-line">
              {description}
            </div>
          </div>

          {/* Target Job relation */}
          {request.jobTitle && (
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <span className="material-symbols-outlined text-base text-blue-600">work</span>
                <span>Formation liée à une candidature :</span>
              </div>
              <p className="text-slate-700">
                Poste ciblé : <strong className="text-slate-900">{request.jobTitle}</strong> chez{" "}
                <strong className="text-slate-900">{request.companyName || "Entreprise"}</strong>.
              </p>
            </div>
          )}

          {/* Skills Covered */}
          {skills && skills.length > 0 && (
            <div>
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-emerald-600">auto_awesome</span>
                Compétences Certifiées & Savoir-faire Visés
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-indigo-50 text-indigo-800 text-xs font-bold border border-indigo-200 flex items-center gap-1"
                  >
                    <span>✓</span>
                    <span>{sk}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Center Contact & Support */}
          <div className="p-4 rounded-2xl bg-slate-100/70 border border-slate-200 text-xs space-y-2">
            <h5 className="font-extrabold text-slate-900 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base text-slate-600">support_agent</span>
              Assistance & Secrétariat de l&apos;Établissement
            </h5>
            <p className="text-slate-600">
              Pour toute question administrative ou aménagement d&apos;horaires, contactez directement l&apos;école{" "}
              <strong className="text-slate-900">{centerName}</strong> via la messagerie du sommet ou auprès de leur stand au salon.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
