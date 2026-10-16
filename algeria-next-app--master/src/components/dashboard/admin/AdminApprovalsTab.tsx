"use client";

import React from "react";
import { PendingRecruiter } from "./types";

interface AdminApprovalsTabProps {
  allRecruiters: PendingRecruiter[];
  filteredRecruiters: PendingRecruiter[];
  recruiterFilter: "pending" | "approved" | "rejected" | "all";
  setRecruiterFilter: (filter: "pending" | "approved" | "rejected" | "all") => void;
  onSetStatus: (
    uid: string,
    companyName: string,
    status: "pending" | "approved" | "rejected"
  ) => void;
  processing: string | null;
}

export const AdminApprovalsTab: React.FC<AdminApprovalsTabProps> = ({
  allRecruiters,
  filteredRecruiters,
  recruiterFilter,
  setRecruiterFilter,
  onSetStatus,
  processing,
}) => {
  const [search, setSearch] = React.useState("");

  const displayedRecruiters = React.useMemo(() => {
    if (!search.trim()) return filteredRecruiters;
    const q = search.toLowerCase();
    return filteredRecruiters.filter((r) => {
      const name = (r.companyName || "").toLowerCase();
      const email = (r.email || "").toLowerCase();
      const loc = (r.location || "").toLowerCase();
      const sector = (r.sector || "").toLowerCase();
      return name.includes(q) || email.includes(q) || loc.includes(q) || sector.includes(q);
    });
  }, [filteredRecruiters, search]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900">
            Gestion des Entreprises & Approbations
          </h3>
          <p className="text-xs text-slate-500">
            Gérez et validez l&apos;accès des recruteurs inscrits au Algeria Job Summit.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full xl:w-auto">
          {/* Search Bar */}
          <div className="relative flex-1 sm:w-56">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Entreprise, email, wilaya..."
              className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#3662e3]"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200 flex-wrap">
            <button
              onClick={() => setRecruiterFilter("pending")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                recruiterFilter === "pending"
                  ? "bg-[#3662e3] text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>En attente</span>
              <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px]">
                {allRecruiters.filter((r) => (r.status || "pending") === "pending").length}
              </span>
            </button>
            <button
              onClick={() => setRecruiterFilter("approved")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                recruiterFilter === "approved"
                  ? "bg-[#3662e3] text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Approuvés ({allRecruiters.filter((r) => r.status === "approved").length})
            </button>
            <button
              onClick={() => setRecruiterFilter("rejected")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                recruiterFilter === "rejected"
                  ? "bg-[#3662e3] text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Refusés ({allRecruiters.filter((r) => r.status === "rejected").length})
            </button>
            <button
              onClick={() => setRecruiterFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                recruiterFilter === "all"
                  ? "bg-[#3662e3] text-white shadow"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tous ({allRecruiters.length})
            </button>
          </div>
        </div>
      </div>

      {displayedRecruiters.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {displayedRecruiters.map((recruiter) => {
            const status = recruiter.status || "pending";
            return (
              <div
                key={recruiter.uid}
                className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#3662e3]/10 border border-[#3662e3]/20 flex items-center justify-center text-[#3662e3] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-2xl">business</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-base">{recruiter.companyName}</h4>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          status === "approved"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : status === "rejected"
                            ? "bg-rose-50 text-rose-700 border-rose-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {status === "approved"
                          ? "✅ Approuvé"
                          : status === "rejected"
                          ? "⛔ Refusé"
                          : "⏳ En attente"}
                      </span>
                      {recruiter.sector && (
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold border border-blue-200">
                          {recruiter.sector}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1.5 text-xs text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs text-[#3662e3]">mail</span>
                        {recruiter.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs text-[#3662e3]">location_on</span>
                        {recruiter.location}
                      </span>
                    </div>
                    {recruiter.description && (
                      <p className="text-xs text-slate-600 mt-2.5 max-w-2xl line-clamp-2 leading-relaxed">
                        {recruiter.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 w-full md:w-auto justify-end flex-wrap">
                  {status !== "approved" && (
                    <button
                      onClick={() => onSetStatus(recruiter.uid, recruiter.companyName, "approved")}
                      disabled={processing === recruiter.uid}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-base">check_circle</span>
                      <span>Approuver</span>
                    </button>
                  )}
                  {status !== "rejected" && (
                    <button
                      onClick={() => onSetStatus(recruiter.uid, recruiter.companyName, "rejected")}
                      disabled={processing === recruiter.uid}
                      className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-base">cancel</span>
                      <span>Refuser</span>
                    </button>
                  )}
                  {status !== "pending" && (
                    <button
                      onClick={() => onSetStatus(recruiter.uid, recruiter.companyName, "pending")}
                      disabled={processing === recruiter.uid}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-base">hourglass_top</span>
                      <span>Mettre en attente</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center">
          <span className="material-symbols-outlined text-6xl text-slate-300 mb-3 block">
            folder_open
          </span>
          <h4 className="font-bold text-lg text-slate-800 mb-1">
            Aucun recruteur dans cette catégorie
          </h4>
          <p className="text-xs text-slate-400">
            Modifiez le filtre ci-dessus pour afficher d&apos;autres entreprises.
          </p>
        </div>
      )}
    </div>
  );
};
