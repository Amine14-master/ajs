"use client";

import React from "react";

export interface CandidateNotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: number;
  read: boolean;
  type?: string;
  status?: string;
  courseTitle?: string;
  centerName?: string;
}

interface CandidateNotificationsTabProps {
  notifications: CandidateNotificationItem[];
  onNavigateToTrainings?: () => void;
}

export default function CandidateNotificationsTab({
  notifications,
  onNavigateToTrainings,
}: CandidateNotificationsTabProps) {
  return (
    <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 animate-fade-in font-sora">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-black text-xl text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">notifications_active</span>
            Smart Alertes IA & Notifications Formations
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Mises à jour en direct de vos inscriptions aux écoles et retours recruteurs.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">
          {notifications.length} Alerte{notifications.length > 1 ? "s" : ""}
        </span>
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-4">
          {notifications.map((n) => {
            const isTraining = n.type === "training_status";
            const isAccepted = n.status === "accepted";
            const isDeclined = n.status === "declined";

            return (
              <div
                key={n.id}
                className={`p-5 rounded-3xl border transition-all duration-300 ${
                  isAccepted
                    ? "bg-emerald-50/70 border-emerald-300 shadow-xs"
                    : isDeclined
                    ? "bg-rose-50/60 border-rose-200/80 shadow-xs"
                    : isTraining
                    ? "bg-indigo-50/70 border-indigo-200/80 shadow-xs"
                    : n.read
                    ? "bg-slate-50/80 border-slate-200/60"
                    : "bg-blue-50/80 border-blue-200/80 shadow-xs"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center text-lg shrink-0 ${
                        isAccepted
                          ? "bg-emerald-100 text-emerald-700"
                          : isDeclined
                          ? "bg-rose-100 text-rose-700"
                          : isTraining
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      <span className="material-symbols-outlined text-xl">
                        {isAccepted
                          ? "verified"
                          : isDeclined
                          ? "cancel"
                          : isTraining
                          ? "school"
                          : "notifications"}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-black text-sm text-slate-900 leading-snug">
                        {n.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                        {new Date(n.createdAt).toLocaleString("fr-FR")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isAccepted && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider">
                        Admission Validée
                      </span>
                    )}
                    {isDeclined && (
                      <span className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black uppercase tracking-wider">
                        Non Retenue
                      </span>
                    )}
                    {!n.read && !isAccepted && !isDeclined && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[9px] font-black uppercase">
                        Nouveau
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-600 pl-11.5 leading-relaxed font-medium">
                  {n.message}
                </p>

                {/* Training notification action button */}
                {isTraining && onNavigateToTrainings && (
                  <div className="pl-11.5 pt-3 mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={onNavigateToTrainings}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
                        isAccepted
                          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                          : "bg-slate-900 hover:bg-indigo-600 text-white"
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">school</span>
                      <span>Voir dans &quot;Mes Formations&quot;</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center text-slate-400 space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-300">
            <span className="material-symbols-outlined text-3xl">notifications_none</span>
          </div>
          <p className="text-sm font-bold text-slate-600">Aucune notification pour le moment.</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Les réponses des écoles de formation et des recruteurs apparaîtront ici automatiquement dès validation.
          </p>
        </div>
      )}
    </div>
  );
}
