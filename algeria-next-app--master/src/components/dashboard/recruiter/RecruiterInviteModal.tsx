"use client";

import React from "react";
import { CandidateInfo, JobPosting } from "./types";

interface RecruiterInviteModalProps {
  candidate: CandidateInfo | null;
  jobs: JobPosting[];
  inviteJobId: string;
  setInviteJobId: (id: string) => void;
  inviteMessage: string;
  setInviteMessage: (msg: string) => void;
  sendingInvite: boolean;
  onSend: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const RecruiterInviteModal: React.FC<RecruiterInviteModalProps> = ({
  candidate,
  jobs,
  inviteJobId,
  setInviteJobId,
  inviteMessage,
  setInviteMessage,
  sendingInvite,
  onSend,
  onClose,
}) => {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#3662e3]">
              Invitation au Sommet
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
              Proposer une offre à {candidate.firstName} {candidate.lastName}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={onSend} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              1. Offre d&apos;emploi proposée (Optionnel)
            </label>
            <select
              value={inviteJobId}
              onChange={(e) => setInviteJobId(e.target.value)}
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#3662e3] focus:outline-none bg-white cursor-pointer"
            >
              <option value="">-- Invitation d&apos;entretien générale au Sommet --</option>
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} ({job.contractType} - {job.location})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              2. Message d&apos;accompagnement
            </label>
            <textarea
              required
              rows={4}
              value={inviteMessage}
              onChange={(e) => setInviteMessage(e.target.value)}
              placeholder="Présentez votre entreprise et pourquoi son profil vous intéresse..."
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm font-medium focus:border-[#3662e3] focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 text-xs font-bold cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={sendingInvite}
              className="bg-[#3662e3] hover:bg-[#254cc0] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {sendingInvite ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  Envoi...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">send</span>
                  Envoyer l&apos;invitation
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
