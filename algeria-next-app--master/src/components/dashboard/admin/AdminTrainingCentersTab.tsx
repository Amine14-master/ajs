"use client";

import React from "react";
import { TrainingCenterProfile, TrainingCourse } from "@/lib/db";

interface AdminTrainingCentersTabProps {
  trainingCenters: TrainingCenterProfile[];
  centerCourses: TrainingCourse[];
  centerSearch: string;
  setCenterSearch: (search: string) => void;
  centerFilter: "all" | "approved" | "pending";
  setCenterFilter: (filter: "all" | "approved" | "pending") => void;
  onSelectCenterForCourses: (center: TrainingCenterProfile) => void;
  onToggleCenterStatus: (center: TrainingCenterProfile) => void;
}

export const AdminTrainingCentersTab: React.FC<AdminTrainingCentersTabProps> = ({
  trainingCenters,
  centerCourses,
  centerSearch,
  setCenterSearch,
  centerFilter,
  setCenterFilter,
  onSelectCenterForCourses,
  onToggleCenterStatus,
}) => {
  const filtered = trainingCenters
    .filter((c) => {
      if (centerFilter === "approved") return c.status === "approved";
      if (centerFilter === "pending") return c.status === "pending";
      return true;
    })
    .filter((c) => {
      if (!centerSearch) return true;
      const q = centerSearch.toLowerCase();
      return (
        c.name?.toLowerCase().includes(q) ||
        c.location?.toLowerCase().includes(q) ||
        c.type?.toLowerCase().includes(q) ||
        c.accreditation?.toLowerCase().includes(q)
      );
    });

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs space-y-0">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-50/50">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-indigo-600 text-2xl">school</span>
            <h3 className="font-extrabold text-lg text-slate-900">
              Gestion des Écoles & Centres de Formation
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Supervisez les établissements de formation accrédités, leurs agréments étatiques et leurs programmes d&apos;apprentissage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Search input */}
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              placeholder="Rechercher école, wilaya..."
              value={centerSearch}
              onChange={(e) => setCenterSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
            />
          </div>

          {/* Filter chips */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setCenterFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                centerFilter === "all"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tous ({trainingCenters.length})
            </button>
            <button
              onClick={() => setCenterFilter("approved")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                centerFilter === "approved"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Agréés ({trainingCenters.filter((c) => c.status === "approved").length})
            </button>
            <button
              onClick={() => setCenterFilter("pending")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                centerFilter === "pending"
                  ? "bg-amber-500 text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              En attente ({trainingCenters.filter((c) => c.status === "pending").length})
            </button>
          </div>
        </div>
      </div>

      {/* Centres Grid */}
      {filtered.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {filtered.map((center) => {
            const coursesForThisCenter = centerCourses.filter(
              (co) => co.centerId === center.uid
            );
            const isApproved = center.status === "approved";

            return (
              <div
                key={center.uid}
                className="p-6 hover:bg-slate-50/60 transition-colors flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4 flex-1">
                  {/* Logo */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-amber-500 p-0.5 shrink-0 shadow-xs">
                    <div className="w-full h-full bg-white rounded-[14px] overflow-hidden flex items-center justify-center">
                      {center.logoUrl ? (
                        <img
                          src={center.logoUrl}
                          alt={center.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="material-symbols-outlined text-2xl text-indigo-600">
                          domain
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-black text-slate-900 text-base">
                        {center.name}
                      </h4>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isApproved
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {isApproved ? "✔ Agréé Officiel" : "⏳ En Attente Validation"}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold border border-indigo-200">
                        {center.type || "Centre de Formation"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1 font-medium">
                        <span className="material-symbols-outlined text-xs text-indigo-600">
                          location_on
                        </span>
                        {center.location}
                      </span>
                      {center.email && (
                        <a
                          href={`mailto:${center.email}`}
                          className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
                        >
                          <span className="material-symbols-outlined text-xs text-indigo-600">
                            mail
                          </span>
                          {center.email}
                        </a>
                      )}
                      {center.phone && (
                        <a
                          href={`tel:${center.phone}`}
                          className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
                        >
                          <span className="material-symbols-outlined text-xs text-indigo-600">
                            call
                          </span>
                          {center.phone}
                        </a>
                      )}
                      {center.website && (
                        <a
                          href={center.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-indigo-600 hover:underline"
                        >
                          <span className="material-symbols-outlined text-xs">
                            open_in_new
                          </span>
                          Site web
                        </a>
                      )}
                    </div>

                    {center.accreditation && (
                      <p className="text-[11px] text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/60 inline-block">
                        <strong>Agrément :</strong> {center.accreditation}
                      </p>
                    )}

                    {center.description && (
                      <p className="text-xs text-slate-600 line-clamp-2 max-w-3xl leading-relaxed">
                        {center.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end shrink-0">
                  <button
                    onClick={() => onSelectCenterForCourses(center)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">menu_book</span>
                    <span>
                      Formations ({coursesForThisCenter.length})
                    </span>
                  </button>

                  <button
                    onClick={() => onToggleCenterStatus(center)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer ${
                      isApproved
                        ? "bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white"
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">
                      {isApproved ? "undo" : "verified"}
                    </span>
                    <span>
                      {isApproved ? "Mettre en attente" : "Valider l'Agrément"}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center text-slate-400 space-y-2">
          <span className="material-symbols-outlined text-5xl text-slate-300 block">
            school
          </span>
          <h4 className="font-bold text-base text-slate-700">
            Aucun établissement de formation trouvé
          </h4>
          <p className="text-xs text-slate-400">
            Les centres enregistrés lors de la création de compte apparaîtront ici.
          </p>
        </div>
      )}
    </div>
  );
};
