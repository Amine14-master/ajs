"use client";

import React from "react";
import { TrainingCenterProfile, TrainingCourse } from "@/lib/db";

interface AdminCenterCoursesModalProps {
  selectedCenter: TrainingCenterProfile | null;
  centerCourses: TrainingCourse[];
  onClose: () => void;
}

export function AdminCenterCoursesModal({
  selectedCenter,
  centerCourses,
  onClose,
}: AdminCenterCoursesModalProps) {
  if (!selectedCenter) return null;

  const filteredCourses = centerCourses.filter((c) => c.centerId === selectedCenter.uid);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto animate-scale-up">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">school</span>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">
                {selectedCenter.name}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Catalogue des formations publiées • {selectedCenter.location}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="space-y-4">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/80 space-y-2 hover:border-indigo-400 transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-extrabold text-slate-900 text-sm">
                    {course.title}
                  </h4>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-black text-[11px]">
                    {course.price || "Sur devis"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold">
                    {course.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold">
                    {course.mode}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold">
                    {course.duration}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-semibold">
                    {course.location}
                  </span>
                </div>
                {course.description && (
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                )}
                {course.skills && course.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {course.skills.map((s, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="p-10 text-center text-slate-400 space-y-2">
            <span className="material-symbols-outlined text-4xl text-slate-300 block">
              menu_book
            </span>
            <p className="text-xs text-slate-600 font-bold">
              Aucune formation enregistrée pour cet établissement pour le moment.
            </p>
          </div>
        )}

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
