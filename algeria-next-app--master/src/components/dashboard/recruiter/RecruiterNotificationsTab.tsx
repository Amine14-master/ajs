"use client";

import React from "react";

interface RecruiterNotification {
  id: string;
  title: string;
  message: string;
  createdAt: number;
  read?: boolean;
}

interface RecruiterNotificationsTabProps {
  notifications: RecruiterNotification[];
}

export const RecruiterNotificationsTab: React.FC<RecruiterNotificationsTabProps> = ({
  notifications,
}) => {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600">notifications_active</span>
              <span>Smart Alertes IA & Recommandations</span>
            </h3>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-black">
                {unreadCount} nouvelle{unreadCount > 1 ? "s" : ""}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Notifications en temps réel, recommandations de profils à fort matching et alertes de candidatures.
          </p>
        </div>
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4.5 rounded-2xl border transition-all ${
                n.read
                  ? "bg-slate-50/60 border-slate-200/60"
                  : "bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white border-blue-200/80 shadow-xs"
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    n.read
                      ? "bg-slate-200/60 text-slate-600"
                      : "bg-blue-600 text-white shadow-xs"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">
                    {n.read ? "mail" : "mark_email_unread"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-extrabold text-sm text-slate-900 truncate">{n.title}</h4>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                      {new Date(n.createdAt).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-white text-slate-300 flex items-center justify-center mx-auto mb-3 shadow-xs border border-slate-100">
            <span className="material-symbols-outlined text-2xl">notifications_none</span>
          </div>
          <h4 className="font-extrabold text-sm text-slate-700">Aucune alerte pour l&apos;instant</h4>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Les notifications importantes et les recommandations de profils IA apparaîtront ici.
          </p>
        </div>
      )}
    </div>
  );
};
