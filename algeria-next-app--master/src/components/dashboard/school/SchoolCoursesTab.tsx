"use client";

import React from "react";
import { TrainingCourse, TrainingRequest } from "@/lib/db";

interface SchoolCoursesTabProps {
  filteredCourses: TrainingCourse[];
  courseSearch: string;
  setCourseSearch: (val: string) => void;
  requests: TrainingRequest[];
  handleOpenCourseModal: (course?: TrainingCourse) => void;
  handleDeleteCourse: (id: string) => void;
  setCourseCandidatesModalCourse: (c: TrainingCourse) => void;
}

export default function SchoolCoursesTab({
  filteredCourses,
  courseSearch,
  setCourseSearch,
  requests,
  handleOpenCourseModal,
  handleDeleteCourse,
  setCourseCandidatesModalCourse,
}: SchoolCoursesTabProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Gestion de vos Formations</h2>
          <p className="text-xs text-slate-500">
            Publiez, modifiez ou retirez vos cursus. L&apos;IA du Sommet utilise ces compétences pour matcher avec les offres d&apos;emploi.
          </p>
        </div>
        <button
          onClick={() => handleOpenCourseModal()}
          className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-blue-500/20 flex items-center gap-2 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined text-base">add_circle</span>
          <span>Ajouter une Formation</span>
        </button>
      </div>

      {/* Course Search */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200/90 shadow-sm">
        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-200 focus-within:border-blue-500 focus-within:bg-white">
          <span className="material-symbols-outlined text-slate-400">search</span>
          <input
            type="text"
            value={courseSearch}
            onChange={(e) => setCourseSearch(e.target.value)}
            placeholder="Filtrer vos formations par intitulé, domaine ou compétence..."
            className="w-full text-sm font-medium focus:outline-none bg-transparent text-slate-800 placeholder-slate-400"
          />
          {courseSearch && (
            <button onClick={() => setCourseSearch("")} className="text-xs text-slate-400 hover:text-slate-600">
              Effacer
            </button>
          )}
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-400 space-y-4">
          <span className="material-symbols-outlined text-5xl text-slate-300">school</span>
          <h4 className="text-base font-bold text-slate-700">Aucune formation répertoriée</h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Commencez par ajouter votre premier programme pour permettre aux candidats du Sommet de vous contacter.
          </p>
          <button
            onClick={() => handleOpenCourseModal()}
            className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs"
          >
            Publier ma première formation
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((c) => {
            const courseReqs = requests.filter(
              (r) => r.courseId === c.id || r.courseTitle === c.title
            );
            const cPending = courseReqs.filter((r) => r.status === "pending").length;
            const cAccepted = courseReqs.filter((r) => r.status === "accepted").length;

            return (
              <div
                key={c.id}
                className="bg-white rounded-3xl border border-slate-200/90 hover:border-blue-400 p-6 shadow-sm hover:shadow-md flex flex-col justify-between space-y-4 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100">
                      {c.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                      {c.mode}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {c.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {c.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {(c.skills || []).map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-semibold"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Course Registered Candidates Banner & Action Button */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-slate-50 to-indigo-50/60 border border-blue-100 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-sm shadow-blue-500/20">
                      {courseReqs.length}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-black text-slate-900 block truncate">
                        {courseReqs.length} Candidat{courseReqs.length > 1 ? "s" : ""}
                      </span>
                      <span className="text-[10px] text-slate-500 font-semibold block truncate">
                        {cPending > 0 ? (
                          <span className="text-amber-600 font-bold">{cPending} en attente • </span>
                        ) : null}
                        <span className="text-emerald-600 font-bold">{cAccepted} validé(s)</span>
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setCourseCandidatesModalCourse(c)}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 shrink-0 active:scale-95 hover:shadow-md"
                    title="Gérer les candidats pour cette formation"
                  >
                    <span className="material-symbols-outlined text-sm">groups</span>
                    <span>Gérer ({courseReqs.length})</span>
                  </button>
                </div>

                {/* Card Bottom Details & Actions */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-500 flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm text-slate-400">schedule</span>
                      {c.duration}
                    </span>
                    <span className="text-[#ed952b]">{c.price || "Tarif sur demande"}</span>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      onClick={() => handleOpenCourseModal(c)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                      <span>Modifier</span>
                    </button>
                    <button
                      onClick={() => handleDeleteCourse(c.id!)}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition-colors flex items-center gap-1 border border-rose-200"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
