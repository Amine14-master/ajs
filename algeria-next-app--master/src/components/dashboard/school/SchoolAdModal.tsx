"use client";

import React from "react";

interface SchoolAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  adTitle: string;
  setAdTitle: (val: string) => void;
  adDescription: string;
  setAdDescription: (val: string) => void;
  adBannerUrl: string;
  handleAdBannerUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  adPlacement: "Homepage Hero" | "Jobs Feed" | "Formation Spotlight";
  setAdPlacement: (val: "Homepage Hero" | "Jobs Feed" | "Formation Spotlight") => void;
  adAudience: "Tous" | "Candidats" | "Recruteurs";
  setAdAudience: (val: "Tous" | "Candidats" | "Recruteurs") => void;
  adDurationDays: number;
  setAdDurationDays: (val: number) => void;
  adLinkUrl: string;
  setAdLinkUrl: (val: string) => void;
  submittingAd: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export default function SchoolAdModal({
  isOpen,
  onClose,
  adTitle,
  setAdTitle,
  adDescription,
  setAdDescription,
  adBannerUrl,
  handleAdBannerUpload,
  adPlacement,
  setAdPlacement,
  adAudience,
  setAdAudience,
  adDurationDays,
  setAdDurationDays,
  adLinkUrl,
  setAdLinkUrl,
  submittingAd,
  onSubmit,
}: SchoolAdModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase text-[#ed952b] tracking-wider">
              Campagne Sponsoring
            </span>
            <h3 className="text-xl font-extrabold text-slate-900">Créer une Demande de Publicité</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Titre de la Campagne *
            </label>
            <input
              required
              value={adTitle}
              onChange={(e) => setAdTitle(e.target.value)}
              placeholder="Ex: Masterclass IA & Data 2026 - Inscriptions Ouvertes"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Message Publicitaire Court
            </label>
            <textarea
              rows={2}
              value={adDescription}
              onChange={(e) => setAdDescription(e.target.value)}
              placeholder="Ex: Obtenez votre certification internationale et boostez vos opportunités d'embauche au Sommet."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* BANNER VISUAL UPLOAD */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Bannière Visuelle (Image PNG/JPG)
            </label>
            <div className="flex items-center gap-3">
              <label className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold cursor-pointer transition-colors border border-amber-200">
                <span className="material-symbols-outlined text-sm inline-block mr-1 align-middle">add_photo_alternate</span>
                <span>Choisir une image</span>
                <input type="file" accept="image/*" onChange={handleAdBannerUpload} className="hidden" />
              </label>
              {adBannerUrl && (
                <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Bannière chargée
                </span>
              )}
            </div>
            {adBannerUrl && (
              <div className="mt-2 w-full h-28 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                <img src={adBannerUrl} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Emplacement Souhaité
              </label>
              <select
                value={adPlacement}
                onChange={(e) => setAdPlacement(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
              >
                <option value="Homepage Hero">Bannière Accueil (Homepage Hero)</option>
                <option value="Jobs Feed">Encart dans le Fil des Offres</option>
                <option value="Formation Spotlight">Spotlight Formations Recommandées</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Audience Cible
              </label>
              <select
                value={adAudience}
                onChange={(e) => setAdAudience(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
              >
                <option value="Candidats">Candidats uniquement</option>
                <option value="Tous">Tous les visiteurs</option>
                <option value="Recruteurs">Recruteurs & DRH</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Durée de la Campagne
              </label>
              <select
                value={adDurationDays}
                onChange={(e) => setAdDurationDays(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
              >
                <option value={7}>7 jours</option>
                <option value={15}>15 jours</option>
                <option value={30}>30 jours</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Lien de Redirection (URL)
              </label>
              <input
                value={adLinkUrl}
                onChange={(e) => setAdLinkUrl(e.target.value)}
                placeholder="https://votre-ecole.dz/inscription"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium focus:bg-white focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={submittingAd}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#ed952b] to-amber-600 text-white text-xs font-black shadow-md shadow-amber-500/20 hover:brightness-105 transition-all"
            >
              {submittingAd ? "Envoi en cours..." : "Soumettre pour Validation AJS"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
