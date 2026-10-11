"use client";

import React from "react";

interface RecruiterCvModalProps {
  viewingCv: { name: string; url: string } | null;
  onClose: () => void;
  onDownload: (url: string, name: string) => void;
}

export const RecruiterCvModal: React.FC<RecruiterCvModalProps> = ({
  viewingCv,
  onClose,
  onDownload,
}) => {
  if (!viewingCv) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 shrink-0">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#3662e3]">
              Consultation du CV
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
              CV de {viewingCv.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-slate-50/80 rounded-2xl p-4 border border-slate-200 flex items-center justify-center min-h-[50vh]">
          {viewingCv.url.startsWith("data:image/") ? (
            <img
              src={viewingCv.url}
              alt="CV Candidat"
              className="max-h-[65vh] max-w-full object-contain rounded-xl shadow-md bg-white"
            />
          ) : (
            <iframe
              src={viewingCv.url}
              className="w-full h-[65vh] rounded-xl border border-slate-200 bg-white"
              title="CV Candidat"
            />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-4 border-t border-slate-100 shrink-0">
          <p className="text-xs text-slate-500">
            Vous pouvez prévisualiser ou télécharger directement le fichier sur votre appareil.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors cursor-pointer"
            >
              Fermer
            </button>
            <button
              type="button"
              onClick={() => onDownload(viewingCv.url, viewingCv.name)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">download</span>
              Télécharger le CV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
