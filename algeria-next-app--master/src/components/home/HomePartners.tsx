"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { PartnerItem } from "./types";

interface HomePartnersProps {
  partners: PartnerItem[];
}

export function HomePartners({ partners }: HomePartnersProps) {
  const topEmployers = [
    { name: "Sonatrach", tag: "Énergie", code: "SON" },
    { name: "Cevital Group", tag: "Industrie", code: "CEV" },
    { name: "Ooredoo", tag: "Télécom", code: "OOR" },
    { name: "Yassir", tag: "Tech & Digital", code: "YAS" },
    { name: "BNP Paribas", tag: "Banque", code: "BNP" },
    { name: "Sanofi", tag: "Santé", code: "SAN" },
  ];

  const list = partners.length > 0 ? partners : topEmployers;

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 py-10 w-full border-t border-slate-200/70">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f97316]">
            <span className="w-2 h-2 rounded-full bg-[#f97316]" />
            Entreprises Partenaires
          </span>
          <h3 className="font-outfit font-extrabold text-[#0f172a] text-lg sm:text-xl mt-0.5">
            Elles recrutent sur <span className="text-[#2196c8]">AJS Talents</span>
          </h3>
        </div>

        <Link
          href="/recruteur"
          className="text-xs font-bold text-[#2196c8] hover:text-[#f97316] transition-colors shrink-0 inline-flex items-center gap-1"
        >
          <span>Recruter avec nous</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {list.map((emp, idx) => {
          const isOrange = idx % 2 === 1;
          const code = emp.name.substring(0, 3).toUpperCase();
          return (
            <motion.div
              key={emp.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <Link
                href={`/jobs?q=${encodeURIComponent(emp.name.split(" ")[0])}`}
                className={`group p-4 bg-white rounded-2xl border shadow-2xs transition-all flex flex-col items-center text-center ${
                  isOrange
                    ? "border-slate-200/80 hover:border-[#f97316]/60 hover:shadow-[0_12px_26px_-8px_rgba(249,115,22,0.16)]"
                    : "border-slate-200/80 hover:border-[#2196c8]/60 hover:shadow-[0_12px_26px_-8px_rgba(33,150,200,0.16)]"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl font-outfit font-black text-xs flex items-center justify-center mb-2 border transition-colors ${
                    isOrange
                      ? "bg-[#fff7ed] text-[#ea580c] border-[#fed7aa] group-hover:bg-[#f97316] group-hover:text-white"
                      : "bg-[#e0f5fc] text-[#14648e] border-[#b8e8f9] group-hover:bg-[#2196c8] group-hover:text-white"
                  }`}
                >
                  {code}
                </div>
                <span className="font-outfit font-bold text-[#0f172a] text-xs truncate max-w-full">
                  {emp.name}
                </span>
                <span className="text-[10px] font-semibold text-[#c2410c] mt-0.5">{emp.tag}</span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
