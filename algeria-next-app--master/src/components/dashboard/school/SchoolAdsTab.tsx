"use client";

import React from "react";
import { TrainingAdvertisement } from "@/lib/db";

interface SchoolAdsTabProps {
  advertisements: TrainingAdvertisement[];
  setShowAdModal: (val: boolean) => void;
  handleDeleteAd: (id: string) => void;
}

export default function SchoolAdsTab({
  advertisements,
  setShowAdModal,
  handleDeleteAd,
}: SchoolAdsTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Publicités & Campagnes Sponsorisées</h2>
          <p className="text-xs text-slate-500">
            Diffusez vos bannières sur la plateforme AJS Talents. Les publicités sont soumises à la validation de l&apos;équipe d&apos;administration.
          </p>
        </div>
        <button
          onClick={() => setShowAdModal(true)}
          className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#ed952b] to-amber-600 hover:brightness-105 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-amber-500/20 flex items-center gap-2 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-base">add_photo_alternate</span>
          <span>Nouvelle Campagne Publicitaire</span>
        </button>
      </div>

      {/* Info banner */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">verified_user</span>
          </div>
          <div>
            <h4 className="font-extrabold text-sm sm:text-base text-slate-900">
              Processus de validation par l&apos;Administration AJS
            </h4>
            <p className="text-xs text-slate-600 max-w-2xl mt-0.5">
              Chaque publicité soumise est vérifiée par nos administrateurs afin de garantir la qualité des contenus. Dès approbation, la bannière est automatiquement diffusée en live sur l&apos;emplacement choisi.
            </p>
          </div>
        </div>
        <div className="text-xs text-slate-700 font-bold bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 shrink-0">
          ⚡ Délai moyen de validation : &lt; 24 heures
        </div>
      </div>

      {/* Advertisements List */}
      {advertisements.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-400 space-y-4">
          <span className="material-symbols-outlined text-5xl text-slate-300">campaign</span>
          <h4 className="text-base font-bold text-slate-700">Aucune campagne publicitaire</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Créez votre première annonce pour promouvoir une session intensive, des bourses d&apos;études ou vos portes ouvertes.
          </p>
          <button
            onClick={() => setShowAdModal(true)}
            className="px-6 py-2.5 rounded-xl bg-[#ed952b] text-white font-bold text-xs shadow-sm hover:brightness-105 transition-all"
          >
            Lancer une publicité
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {advertisements.map((ad) => (
            <div
              key={ad.id}
              className="bg-white rounded-3xl border border-slate-200/90 hover:border-slate-300 p-6 shadow-sm flex flex-col justify-between space-y-4 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-xl bg-purple-50 text-purple-700 text-xs font-bold border border-purple-100">
                    {ad.placement}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      ad.status === "approved"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : ad.status === "rejected"
                        ? "bg-rose-50 text-rose-700 border border-rose-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {ad.status === "approved"
                      ? "Validée & Active"
                      : ad.status === "rejected"
                      ? "Refusée par l'admin"
                      : "En attente validation AJS"}
                  </span>
                </div>

                {/* Banner Image Preview */}
                {ad.bannerUrl && (
                  <div className="w-full h-36 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img src={ad.bannerUrl} alt={ad.title} className="w-full h-full object-cover" />
                  </div>
                )}

                <h3 className="font-extrabold text-base text-slate-900">{ad.title}</h3>
                {ad.description && (
                  <p className="text-xs text-slate-600 line-clamp-2">{ad.description}</p>
                )}

                {ad.adminNotes && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    <strong>Remarque Admin :</strong> {ad.adminNotes}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                  <div>Audience : <strong className="text-slate-800">{ad.targetAudience}</strong></div>
                  <div>Durée : <strong className="text-slate-800">{ad.durationDays || 15} jours</strong></div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-black text-[#ed952b]">
                  {ad.budget || "Budget défini"}
                </span>
                <button
                  onClick={() => handleDeleteAd(ad.id!)}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  <span>Retirer</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
