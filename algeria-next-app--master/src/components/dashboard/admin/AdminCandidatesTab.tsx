"use client";

import React, { useState, useMemo } from "react";
import { AdminCandidate } from "./types";

interface AdminCandidatesTabProps {
  realCandidates: AdminCandidate[];
  onViewCv: (candidate: { name: string; url: string }) => void;
}

export const AdminCandidatesTab: React.FC<AdminCandidatesTabProps> = ({
  realCandidates,
  onViewCv,
}) => {
  const [search, setSearch] = useState("");

  const filteredCandidates = useMemo(() => {
    if (!search.trim()) return realCandidates;
    const q = search.toLowerCase();
    return realCandidates.filter((cand) => {
      const fullName = `${cand.firstName || ""} ${cand.lastName || ""}`.toLowerCase();
      const title = (cand.title || "").toLowerCase();
      const location = (cand.location || "").toLowerCase();
      const skills = (cand.skills || []).map((s) => s.toLowerCase()).join(" ");
      return (
        fullName.includes(q) ||
        title.includes(q) ||
        location.includes(q) ||
        skills.includes(q)
      );
    });
  }, [realCandidates, search]);

  return (
    <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-slate-900">Cvthèque & Talents Inscrits</h3>
          <p className="text-xs text-slate-500">
            Liste complète des profils candidats inscrits dans la base de données.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nom, métier, compétence..."
              className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shrink-0">
            {filteredCandidates.length} / {realCandidates.length} Candidat{realCandidates.length > 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {filteredCandidates.length > 0 ? (
        <div className="divide-y divide-slate-100">
          {filteredCandidates.map((cand) => (
            <div
              key={cand.uid}
              className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-base shrink-0 border border-emerald-200">
                  {(cand.firstName || "C").charAt(0)}{(cand.lastName || "").charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {(cand.firstName || "Candidat") + " " + (cand.lastName || "")}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {cand.title || "Profil en cours de complétion"} • {cand.location || "Algérie"}
                  </p>
                  {cand.skills && cand.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {cand.skills.slice(0, 5).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {cand.cvUrl ? (
                  <button
                    onClick={() =>
                      onViewCv({
                        name: `${cand.firstName || ""} ${cand.lastName || ""}`.trim() || "Candidat",
                        url: cand.cvUrl!,
                      })
                    }
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">description</span>
                    Voir CV
                  </button>
                ) : (
                  <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-medium border border-slate-200">
                    CV non fourni
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-16 text-center">
          <span className="material-symbols-outlined text-6xl text-slate-300 mb-3 block">
            folder_off
          </span>
          <h4 className="font-bold text-lg text-slate-800 mb-1">
            {search ? "Aucun candidat ne correspond à votre recherche" : "Aucun candidat inscrit"}
          </h4>
          <p className="text-xs text-slate-400">
            {search ? "Essayez d'autres mots-clés ou compétences." : "Les candidats qui créent un compte apparaîtront automatiquement ici en temps réel."}
          </p>
        </div>
      )}
    </div>
  );
};
