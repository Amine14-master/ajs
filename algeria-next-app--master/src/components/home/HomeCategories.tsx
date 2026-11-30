"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CategoryItem } from "./types";

interface HomeCategoriesProps {
  categories: CategoryItem[];
}

export function HomeCategories({ categories }: HomeCategoriesProps) {
  const topWilayas = [
    { name: "Alger (16)", count: "4 210", query: "Alger" },
    { name: "Oran (31)", count: "2 340", query: "Oran" },
    { name: "Constantine (25)", count: "1 180", query: "Constantine" },
    { name: "Ouargla / Hassi M. (30)", count: "920", query: "Ouargla" },
    { name: "Sétif (19)", count: "890", query: "Sétif" },
    { name: "Blida (09)", count: "670", query: "Blida" },
    { name: "Béjaïa (06)", count: "540", query: "Béjaïa" },
    { name: "Annaba (23)", count: "390", query: "Annaba" },
  ];

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
      {/* ── Section Title ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f97316]">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" />
            Secteurs d&apos;activité
          </span>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-1">
            Explorez par métier &amp; par wilaya
          </h2>
        </div>

        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2196c8] hover:text-[#f97316] transition-colors shrink-0 group"
        >
          <span>Toutes les catégories</span>
          <span className="material-symbols-outlined text-base group-hover:translate-x-0.5 transition-transform">
            arrow_forward
          </span>
        </Link>
      </div>

      {/* ── 8 Clean Sector Cards (Alternating AJS Blue & Orange Icon Badges) ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {categories.map((cat, idx) => {
          const isOrange = idx % 2 === 1;
          return (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
            >
              <Link
                href={`/jobs?q=${encodeURIComponent(cat.label.split("&")[0].trim())}`}
                className={`bg-white rounded-2xl p-4 border shadow-2xs transition-all flex items-center gap-3 group ${
                  isOrange
                    ? "border-slate-200/90 hover:border-[#f97316]/60 hover:shadow-[0_10px_25px_-8px_rgba(249,115,22,0.18)]"
                    : "border-slate-200/90 hover:border-[#2196c8]/60 hover:shadow-[0_10px_25px_-8px_rgba(33,150,200,0.18)]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 ${
                    isOrange
                      ? "bg-[#fff7ed] text-[#f97316] border border-[#fed7aa] group-hover:bg-[#f97316] group-hover:text-white"
                      : "bg-[#e0f5fc] text-[#2196c8] border border-[#b8e8f9] group-hover:bg-[#2196c8] group-hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-outfit font-bold text-[#0f172a] group-hover:text-[#14648e] transition-colors text-xs sm:text-sm truncate">
                    {cat.label}
                  </h3>
                  <span
                    className={`text-[11px] font-bold block mt-0.5 ${
                      isOrange ? "text-[#ea580c]" : "text-[#2196c8]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* ── Compact Wilayas Quick-Chips Row ── */}
      <div className="p-4 sm:p-5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <span className="material-symbols-outlined text-[#f97316] text-lg">location_on</span>
          <span className="text-xs font-extrabold text-[#0f172a]">Offres par wilaya :</span>
        </div>
        <div className="flex flex-wrap gap-1.5 w-full">
          {topWilayas.map((wilaya, idx) => (
            <Link
              key={idx}
              href={`/jobs?wilaya=${encodeURIComponent(wilaya.query)}`}
              className="px-3 py-1.5 rounded-full bg-slate-50 hover:bg-[#fff7ed] hover:text-[#c2410c] border border-slate-200/80 hover:border-[#f97316]/50 text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <span>{wilaya.name}</span>
              <span className="text-[10px] text-[#f97316] font-bold">({wilaya.count})</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
