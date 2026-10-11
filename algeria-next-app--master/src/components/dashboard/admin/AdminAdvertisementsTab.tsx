"use client";

import React from "react";
import { TrainingAdvertisement } from "@/lib/db";

interface AdminAdvertisementsTabProps {
  advertisements: TrainingAdvertisement[];
  adFilter: "all" | "pending" | "approved" | "rejected";
  setAdFilter: (filter: "all" | "pending" | "approved" | "rejected") => void;
  onApproveAd: (adId: string, title: string) => void;
  onOpenRejectModal: (ad: TrainingAdvertisement) => void;
  onDeleteAd: (adId: string) => void;
}

export const AdminAdvertisementsTab: React.FC<AdminAdvertisementsTabProps> = ({
  advertisements,
  adFilter,
  setAdFilter,
  onApproveAd,
  onOpenRejectModal,
  onDeleteAd,
}) => {
  const filteredAds = advertisements.filter(
    (a) => adFilter === "all" || a.status === adFilter
  );

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs space-y-0">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-50/50">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-orange-600 text-2xl">campaign</span>
            <h3 className="font-extrabold text-lg text-slate-900">
              Modération & Approbation des Publicités Écoles
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Examinez et validez les bannières publicitaires et campagnes sponsorisées soumises par les écoles partenaires.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => setAdFilter("pending")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              adFilter === "pending"
                ? "bg-orange-500 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            En attente ({advertisements.filter((a) => a.status === "pending").length})
          </button>
          <button
            onClick={() => setAdFilter("approved")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              adFilter === "approved"
                ? "bg-emerald-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Validées ({advertisements.filter((a) => a.status === "approved").length})
          </button>
          <button
            onClick={() => setAdFilter("rejected")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              adFilter === "rejected"
                ? "bg-rose-600 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Refusées ({advertisements.filter((a) => a.status === "rejected").length})
          </button>
          <button
            onClick={() => setAdFilter("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              adFilter === "all"
                ? "bg-slate-900 text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Toutes ({advertisements.length})
          </button>
        </div>
      </div>

      {/* Advertisements List */}
      {filteredAds.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {filteredAds.map((ad) => {
            const isApproved = ad.status === "approved";
            const isRejected = ad.status === "rejected";

            return (
              <div
                key={ad.id}
                className="p-6 hover:bg-slate-50/60 transition-colors flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-slate-900 text-base">
                      {ad.centerName || "Centre Partenaire"}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider ${
                        isApproved
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : isRejected
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200 animate-pulse"
                      }`}
                    >
                      {isApproved
                        ? "✅ Active en Ligne"
                        : isRejected
                        ? "⛔ Refusée"
                        : "⏳ En Attente Validation"}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200">
                      {ad.placement}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold border border-purple-200">
                      Cible : {ad.targetAudience}
                    </span>
                  </div>

                  <h4 className="font-black text-slate-900 text-lg">{ad.title}</h4>
                  {ad.description && (
                    <p className="text-xs text-slate-600 max-w-3xl leading-relaxed">
                      {ad.description}
                    </p>
                  )}

                  {/* Banner Visual Display */}
                  {ad.bannerUrl && (
                    <div className="mt-2 w-full max-w-md h-36 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
                      <img
                        src={ad.bannerUrl}
                        alt={ad.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {ad.linkUrl && (
                    <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold">
                      <span className="material-symbols-outlined text-sm">link</span>
                      <a
                        href={ad.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline truncate max-w-sm"
                      >
                        {ad.linkUrl}
                      </a>
                    </div>
                  )}

                  {ad.adminNotes && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      <strong>Motif de refus :</strong> {ad.adminNotes}
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-slate-400 font-medium">
                    <span>
                      Durée : <strong className="text-slate-700">{ad.durationDays || 15} jours</strong>
                    </span>
                    <span>
                      Budget indicatif : <strong className="text-slate-700">{ad.budget || "Non défini"}</strong>
                    </span>
                    {ad.createdAt && (
                      <span>Soumis le : {new Date(ad.createdAt).toLocaleDateString("fr-FR")}</span>
                    )}
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto justify-end">
                  {!isApproved && (
                    <button
                      onClick={() => onApproveAd(ad.id!, ad.title)}
                      className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">check_circle</span>
                      <span>Approuver & Diffuser</span>
                    </button>
                  )}

                  {!isRejected && (
                    <button
                      onClick={() => onOpenRejectModal(ad)}
                      className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base">block</span>
                      <span>Refuser</span>
                    </button>
                  )}

                  <button
                    onClick={() => onDeleteAd(ad.id!)}
                    className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition-all cursor-pointer"
                    title="Supprimer la publicité"
                  >
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center text-slate-400 space-y-2">
          <span className="material-symbols-outlined text-5xl text-slate-300 block">campaign</span>
          <h4 className="font-bold text-base text-slate-700">Aucune publicité dans cette vue</h4>
          <p className="text-xs text-slate-400">
            Les nouvelles campagnes soumises par les écoles apparaîtront ici pour validation.
          </p>
        </div>
      )}
    </div>
  );
};
