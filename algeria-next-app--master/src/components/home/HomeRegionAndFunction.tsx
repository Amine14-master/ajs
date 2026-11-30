"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function HomeRegionAndFunction() {
  const { isRtl } = useLanguage();
  const [showAllWilayas, setShowAllWilayas] = useState(false);
  const [showAllSectors, setShowAllSectors] = useState(false);

  const initialWilayas = [
    { name: "Alger (16)", count: "4 210", query: "Alger" },
    { name: "Oran (31)", count: "2 340", query: "Oran" },
    { name: "Constantine (25)", count: "1 180", query: "Constantine" },
    { name: "Ouargla / Hassi Messaoud (30)", count: "920", query: "Ouargla" },
    { name: "Sétif (19)", count: "890", query: "Sétif" },
    { name: "Blida (09)", count: "670", query: "Blida" },
    { name: "Béjaïa (06)", count: "540", query: "Béjaïa" },
    { name: "Tlemcen (13)", count: "420", query: "Tlemcen" },
    { name: "Annaba (23)", count: "390", query: "Annaba" },
    { name: "Boumerdès (35)", count: "310", query: "Boumerdès" },
    { name: "Ghardaïa (47)", count: "180", query: "Ghardaïa" },
  ];

  const extraWilayas = [
    { name: "Batna (05)", count: "165", query: "Batna" },
    { name: "Tizi Ouzou (15)", count: "150", query: "Tizi Ouzou" },
    { name: "Biskra (07)", count: "140", query: "Biskra" },
    { name: "Mostaganem (27)", count: "135", query: "Mostaganem" },
    { name: "Bordj Bou Arreridj (34)", count: "125", query: "Bordj Bou Arreridj" },
    { name: "Tipaza (42)", count: "115", query: "Tipaza" },
    { name: "Mascara (29)", count: "95", query: "Mascara" },
    { name: "Chlef (02)", count: "90", query: "Chlef" },
    { name: "Sidi Bel Abbès (22)", count: "85", query: "Sidi Bel Abbès" },
  ];

  const initialSectors = [
    { name: "IT & Télécoms", count: "2 940", icon: "computer", query: "IT" },
    { name: "Industrie & Production", count: "2 410", icon: "precision_manufacturing", query: "Industrie" },
    { name: "Pétrole, Gaz & Mines", count: "1 860", icon: "propane", query: "Énergie" },
    { name: "Commercial & Vente", count: "1 750", icon: "point_of_sale", query: "Commercial" },
    { name: "Comptabilité & Finance", count: "1 240", icon: "account_balance", query: "Finance" },
    { name: "Transport & Logistique", count: "1 100", icon: "local_shipping", query: "Logistique" },
    { name: "Santé & Pharmacie", count: "890", icon: "medication", query: "Santé" },
    { name: "BTP & Génie Civil", count: "780", icon: "architecture", query: "BTP" },
  ];

  const extraSectors = [
    { name: "Ressources Humaines & Recrutement", count: "540", icon: "groups", query: "RH" },
    { name: "Marketing & Communication Digitale", count: "480", icon: "campaign", query: "Marketing" },
    { name: "Service Client & Support", count: "390", icon: "support_agent", query: "Support" },
    { name: "Juridique & Fiscalité", count: "210", icon: "gavel", query: "Juridique" },
  ];

  const displayedWilayas = showAllWilayas ? [...initialWilayas, ...extraWilayas] : initialWilayas;
  const displayedSectors = showAllSectors ? [...initialSectors, ...extraSectors] : initialSectors;

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full" dir={isRtl ? "rtl" : "ltr"}>
      {/* ── Title Header ── */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-black uppercase text-[#f97316] tracking-widest block mb-2">
          Cartographie des Emplois
        </span>
        <h2 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
          Explorez par Wilaya &amp; par Secteur
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
          Accédez aux offres d&apos;emploi disponibles partout en Algérie selon vos critères géographiques et sectoriels.
        </p>
      </div>

      {/* ── Dual Side-by-Side Hub ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Wilayas (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:border-[#2196c8]/50 transition-all">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#f97316] text-2xl">map</span>
              <h3 className="font-outfit text-xl font-extrabold text-[#0f172a]">Offres par Wilaya</h3>
            </div>
            <span className="text-xs font-bold text-[#2196c8]">58 Wilayas couvertes</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {displayedWilayas.map((wilaya, idx) => (
              <Link
                key={idx}
                href={`/jobs?wilaya=${encodeURIComponent(wilaya.query)}`}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-[#f97316] hover:text-white transition-all text-slate-800 text-xs font-semibold group cursor-pointer"
              >
                <span>{wilaya.name}</span>
                <span className="px-2 py-0.5 bg-white group-hover:bg-[#ea580c] group-hover:text-white rounded-full text-[11px] font-bold text-[#c2410c] shadow-2xs">
                  {wilaya.count}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={() => setShowAllWilayas(!showAllWilayas)}
              className="w-full py-2.5 bg-[#fff7ed] hover:bg-[#ffedd5] rounded-xl text-[#c2410c] text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{showAllWilayas ? "Réduire la liste" : "Afficher plus de Wilayas"}</span>
              <span
                className={`material-symbols-outlined text-base transition-transform ${
                  showAllWilayas ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>
          </div>
        </div>

        {/* Right: Sectors (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.03)] hover:border-[#f97316]/50 transition-all">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[#2196c8] text-2xl">category</span>
              <h3 className="font-outfit text-xl font-extrabold text-[#0f172a]">Offres par Secteur</h3>
            </div>
            <span className="text-xs font-bold text-[#f97316]">18 Domaines d&apos;activité</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {displayedSectors.map((sec, idx) => (
              <Link
                key={idx}
                href={`/jobs?category=${encodeURIComponent(sec.query)}`}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-[#2196c8] hover:text-white transition-all text-slate-800 text-xs font-semibold group cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px] text-[#f97316] group-hover:text-white">
                  {sec.icon}
                </span>
                <span>{sec.name}</span>
                <span className="px-2 py-0.5 bg-white group-hover:bg-[#14648e] group-hover:text-white rounded-full text-[11px] font-bold text-[#14648e] shadow-2xs">
                  {sec.count}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={() => setShowAllSectors(!showAllSectors)}
              className="w-full py-2.5 bg-[#e0f5fc] hover:bg-[#b8e8f9]/60 rounded-xl text-[#14648e] text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{showAllSectors ? "Réduire la liste" : "Découvrir tous les secteurs"}</span>
              <span
                className={`material-symbols-outlined text-base transition-transform ${
                  showAllSectors ? "rotate-180" : ""
                }`}
              >
                expand_more
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
