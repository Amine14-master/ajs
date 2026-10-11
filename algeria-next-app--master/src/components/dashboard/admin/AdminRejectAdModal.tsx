"use client";

import React from "react";
import { TrainingAdvertisement } from "@/lib/db";

interface AdminRejectAdModalProps {
  ad: TrainingAdvertisement | null;
  rejectReason: string;
  setRejectReason: (reason: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function AdminRejectAdModal({
  ad,
  rejectReason,
  setRejectReason,
  onConfirm,
  onClose,
}: AdminRejectAdModalProps) {
  if (!ad) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 animate-scale-up">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-rose-600 text-2xl">block</span>
            <h3 className="font-extrabold text-slate-900 text-lg">Refuser la Publicité</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-slate-600">
            Vous êtes sur le point de refuser la publicité :{" "}
            <strong className="text-slate-900">{ad.title}</strong> de l&apos;école{" "}
            <strong className="text-slate-900">{ad.centerName}</strong>.
          </p>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mt-3">
            Motif du refus (visible par l&apos;école)
          </label>
          <textarea
            rows={3}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Ex: Qualité d'image insuffisante, texte non conforme à la charte, lien brisé..."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:bg-white focus:outline-none leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-sm"
          >
            Confirmer le Refus
          </button>
        </div>
      </div>
    </div>
  );
}
