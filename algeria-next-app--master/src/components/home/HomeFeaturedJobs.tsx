"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { LiveJob } from "./types";

interface HomeFeaturedJobsProps {
  jobs: LiveJob[];
}

export function HomeFeaturedJobs({ jobs }: HomeFeaturedJobsProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({});

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookmarkedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Curated fallback matching defaultJobs IDs so clicking opens the exact job detail modal on /jobs
  const showcaseJobs: LiveJob[] = [
    {
      id: "sonatrach-lead-cloud-2026",
      title: "Lead Architecte Cloud AWS / Azure",
      companyName: "Sonatrach Tech Hub",
      location: "16 - Alger",
      contractType: "CDI",
      workMode: "Hybride",
      education: "Bac +5",
      salary: "240k – 320k DZD",
      category: "tech",
      posted: "Il y a 2h",
      badge: "À la une",
      monogram: "ST",
      monogramBg: "bg-[#e0f5fc] text-[#14648e]",
    },
    {
      id: "bnp-analyste-credit-2026",
      title: "Analyste Crédit & Risques Entreprises",
      companyName: "BNP Paribas El Djazaïr",
      location: "16 - Alger",
      contractType: "CDI",
      workMode: "Sur site",
      education: "Master Finance",
      salary: "135k – 180k DZD",
      category: "finance",
      posted: "Aujourd'hui",
      badge: "Vérifié",
      monogram: "BNP",
      monogramBg: "bg-[#fff7ed] text-[#ea580c]",
    },
    {
      id: "yassir-senior-backend-2026",
      title: "Senior Backend Engineer (Node.js / Go)",
      companyName: "Yassir Algérie",
      location: "Remote",
      contractType: "CDI",
      workMode: "Télétravail",
      education: "Ingénieur",
      salary: "210k – 290k DZD",
      category: "tech",
      posted: "Il y a 4h",
      badge: "Tech",
      monogram: "YAS",
      monogramBg: "bg-[#e0f5fc] text-[#14648e]",
    },
    {
      id: "cevital-directeur-supply-2026",
      title: "Directeur Supply Chain & Logistique",
      companyName: "Cevital Agro-Industrie",
      location: "06 - Béjaïa",
      contractType: "CDI",
      workMode: "Sur site",
      education: "Ingénieur",
      salary: "190k – 260k DZD",
      category: "industrie",
      posted: "Il y a 5h",
      badge: "Grand Groupe",
      monogram: "CEV",
      monogramBg: "bg-[#fff7ed] text-[#ea580c]",
    },
    {
      id: "slb-forage-engineer-2026",
      title: "Ingénieur Opérations Forage & Puits",
      companyName: "Schlumberger (SLB)",
      location: "30 - Ouargla",
      contractType: "CDI",
      workMode: "Rotation 4x4",
      education: "Génie Minier",
      salary: "260k – 360k DZD",
      category: "energie",
      posted: "Hier",
      badge: "Énergie",
      monogram: "SLB",
      monogramBg: "bg-[#e0f5fc] text-[#14648e]",
    },
    {
      id: "biopharm-qualite-2026",
      title: "Responsable Contrôle & Assurance Qualité",
      companyName: "Biopharm Laboratoires",
      location: "16 - Alger",
      contractType: "CDI",
      workMode: "Sur site",
      education: "Pharmacien",
      salary: "145k – 195k DZD",
      category: "sante",
      posted: "Hier",
      badge: "Pharma",
      monogram: "BIO",
      monogramBg: "bg-[#fff7ed] text-[#ea580c]",
    },
  ];

  const combinedJobs = jobs.length >= 6 ? jobs : [...jobs, ...showcaseJobs.slice(jobs.length)];

  const categoriesTabs = [
    { id: "all", label: "Toutes les offres" },
    { id: "tech", label: "Tech & Digital" },
    { id: "energie", label: "Énergie" },
    { id: "finance", label: "Finance" },
    { id: "industrie", label: "Industrie" },
    { id: "sante", label: "Santé" },
  ];

  const filteredJobs =
    selectedCategory === "all"
      ? combinedJobs
      : combinedJobs.filter((j) => {
          if (!j.category) return true;
          return j.category === selectedCategory;
        });

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
      {/* ── Section Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f97316]">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" />
            Opportunités récentes
          </span>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-1 text-balance">
            Dernières offres d&apos;emploi
          </h2>
        </div>

        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fff7ed] border border-[#fed7aa] text-xs sm:text-sm font-bold text-[#c2410c] hover:bg-[#f97316] hover:text-white transition-colors shrink-0 group"
        >
          <span>Voir toutes les offres</span>
          <span className="material-symbols-outlined text-base group-hover:translate-x-0.5 transition-transform">
            arrow_forward
          </span>
        </Link>
      </div>

      {/* ── Category Filter Tabs ── */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
        {categoriesTabs.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`relative px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                isActive
                  ? "text-white"
                  : "bg-white hover:bg-[#fff7ed] text-slate-600 hover:text-[#c2410c] border border-slate-200 hover:border-[#fed7aa]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="featured-jobs-tab-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2196c8] to-[#1a7bab] shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── Job Cards Grid (3 Columns) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredJobs.slice(0, 6).map((job, index) => {
          const isSaved = bookmarkedIds[job.id] || false;
          const jobUrl = `/jobs?job=${encodeURIComponent(job.id)}`;
          return (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative bg-white rounded-2xl p-5 border border-slate-200/90 hover:border-[#f97316]/60 shadow-2xs hover:shadow-[0_14px_30px_-10px_rgba(249,115,22,0.16)] transition-all flex flex-col justify-between overflow-hidden"
            >
              {/* Top subtle accent stripe on hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2196c8] to-[#f97316] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header: Monogram + Badge + Bookmark */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl ${
                      job.monogramBg || (index % 2 === 0 ? "bg-[#e0f5fc] text-[#14648e]" : "bg-[#fff7ed] text-[#ea580c]")
                    } flex items-center justify-center font-outfit font-black text-xs tracking-tight shrink-0 border border-slate-200/60`}
                  >
                    {job.monogram ||
                      (job.companyName ? job.companyName.substring(0, 3).toUpperCase() : "ENT")}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-[#c2410c] border border-[#fed7aa]">
                      {job.badge || "Offre Vérifiée"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(job.id, e)}
                      title="Sauvegarder l'offre"
                      aria-label="Sauvegarder l'offre"
                      className={`p-1 rounded-full hover:bg-[#fff7ed] transition-colors cursor-pointer ${
                        isSaved ? "text-[#f97316]" : "text-slate-400 hover:text-[#f97316]"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[18px]"
                        style={{ fontVariationSettings: isSaved ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        bookmark
                      </span>
                    </button>
                  </div>
                </div>

                {/* Company Name */}
                <span className="text-[11px] font-bold text-[#2196c8] block truncate">
                  {job.companyName || "Entreprise Partenaire"}
                </span>

                {/* Job Title */}
                <h3 className="font-outfit font-bold text-[#0f172a] group-hover:text-[#14648e] transition-colors text-base leading-snug mt-0.5 line-clamp-1">
                  <Link href={jobUrl} className="hover:underline">
                    {job.title}
                  </Link>
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1 text-slate-500 text-xs font-medium mt-1.5">
                  <span className="material-symbols-outlined text-[15px] text-[#f97316]">location_on</span>
                  <span>
                    {job.location || "Alger"} {job.workMode ? `• ${job.workMode}` : ""}
                  </span>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="px-2.5 py-0.5 bg-[#eef8fc] border border-[#b8e8f9] rounded-md text-[#14648e] text-[11px] font-bold">
                    {job.contractType || "CDI"}
                  </span>
                  {job.education && (
                    <span className="px-2.5 py-0.5 bg-slate-50 border border-slate-200 rounded-md text-slate-600 text-[11px] font-medium">
                      {job.education}
                    </span>
                  )}
                  {job.salary && (
                    <span className="px-2.5 py-0.5 bg-[#fff7ed] border border-[#fed7aa] text-[#c2410c] rounded-md text-[11px] font-bold">
                      {job.salary}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Card Bar: Date + Apply Link */}
              <div className="mt-4 pt-3 flex items-center justify-between border-t border-slate-100">
                <span className="text-[11px] text-slate-400 font-medium">
                  {job.createdAt
                    ? new Date(job.createdAt).toLocaleDateString("fr-FR")
                    : job.posted || "Récent"}
                </span>
                <Link
                  href={jobUrl}
                  className="px-3.5 py-1.5 rounded-lg bg-[#fff7ed] hover:bg-[#f97316] text-[#c2410c] hover:text-white border border-[#fed7aa] hover:border-[#f97316] text-xs font-extrabold inline-flex items-center gap-1 transition-all group/btn"
                >
                  <span>Postuler</span>
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-0.5 transition-transform">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
