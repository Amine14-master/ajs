"use client";

import React from "react";
import { Application } from "./types";
import { CandidateInvitation } from "@/lib/db";

interface CandidateApplicationsTabProps {
  invitations: CandidateInvitation[];
  applications: Application[];
  handleRespondToInvitation: (invitationId: string, status: "approved" | "rejected") => void;
  getStatusBadge: (status: string) => React.ReactNode;
}

export default function CandidateApplicationsTab({
  invitations,
  applications,
  handleRespondToInvitation,
  getStatusBadge,
}: CandidateApplicationsTabProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* SECTION 1: INVITATIONS REÇUES */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-50/80 via-white to-indigo-50/50">
          <span className="text-xs font-black uppercase tracking-wider text-blue-600 block mb-1">
            Opportunités Directes
          </span>
          <h3 className="font-black text-xl text-slate-900">
            📬 Invitations & Offres Reçues des Recruteurs
          </h3>
          <p className="text-xs text-slate-500">
            Les entreprises intéressées par votre profil sur la CVthèque vous contactent directement ici.
          </p>
        </div>

        {invitations.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {invitations.map((inv) => (
              <div
                key={inv.id}
                className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 hover:bg-slate-50/70 transition-colors"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-base">
                      {inv.companyName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                      Invitation Recruteur
                    </span>
                  </div>
                  <p className="font-extrabold text-sm text-blue-600">
                    {inv.jobTitle || "Invitation d'entretien générale"}
                  </p>
                  {inv.message && (
                    <p className="text-xs text-slate-600 bg-slate-50/80 p-3 rounded-xl border border-slate-200/80 italic">
                      &ldquo;{inv.message}&rdquo;
                    </p>
                  )}
                  {inv.createdAt && (
                    <p className="text-[11px] text-slate-400 font-semibold">
                      Reçu le {new Date(inv.createdAt).toLocaleDateString("fr-FR")}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {inv.status === "pending" ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleRespondToInvitation(inv.id!, "approved")}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-black transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
                      >
                        <span className="material-symbols-outlined text-sm">check</span>
                        Accepter
                      </button>
                      <button
                        onClick={() => handleRespondToInvitation(inv.id!, "rejected")}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-4 py-2 rounded-xl text-xs font-bold transition-all"
                      >
                        Décliner
                      </button>
                    </div>
                  ) : inv.status === "approved" ? (
                    <span className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-black flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm">verified</span>
                      ✅ Acceptée — Rendez-vous au Sommet
                    </span>
                  ) : (
                    <span className="px-4 py-2 rounded-xl bg-rose-100 text-rose-800 border border-rose-300 text-xs font-bold">
                      ❌ Déclinée
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2 block">
              forward_to_inbox
            </span>
            <p className="font-extrabold text-sm text-slate-700">
              Aucune invitation reçue pour l&apos;instant
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Les recruteurs parcourent la CVthèque pour vous contacter directement.
            </p>
          </div>
        )}
      </div>

      {/* SECTION 2: CANDIDATURES TRANSMISES */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50/80 via-white to-blue-50/30">
          <h3 className="font-black text-xl text-slate-900">
            Mes Candidatures Transmises
          </h3>
          <p className="text-xs text-slate-500">
            Suivi en temps réel des étapes et retours des entreprises du Sommet.
          </p>
        </div>

        {applications.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {applications.map((app) => (
              <div
                key={app.id}
                className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-extrabold text-slate-900 text-base">{app.jobTitle}</h4>
                  </div>
                  <p className="text-xs text-blue-600 font-bold">{app.companyName}</p>
                  <p className="text-[11px] text-slate-400 font-semibold">
                    Postulé le {new Date(app.appliedAt || Date.now()).toLocaleDateString("fr-FR")}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1.5">
                  {getStatusBadge(app.status)}
                  <span className="text-[11px] text-slate-500 italic">
                    {app.status === "reviewing"
                      ? "Le recruteur examine actuellement votre CV"
                      : app.status === "interview"
                      ? "Le recruteur souhaite vous rencontrer en entretien"
                      : app.status === "selected" || app.status === "accepted"
                      ? "Félicitations ! Vous êtes retenu(e) pour le poste"
                      : app.status === "rejected"
                      ? "Candidature clôturée par l'entreprise"
                      : "Candidature bien reçue par l'entreprise"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-16 text-center">
            <span className="material-symbols-outlined text-5xl text-slate-300 mb-3 block">
              folder_open
            </span>
            <h4 className="font-bold text-base text-slate-800 mb-1">
              Aucune candidature transmise pour l&apos;instant
            </h4>
            <p className="text-xs text-slate-500 mb-4">
              Explorez les offres de matching et postulez en 1 clic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
