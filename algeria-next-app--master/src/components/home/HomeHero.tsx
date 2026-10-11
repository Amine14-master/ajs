"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { StatItem } from "./types";

interface HomeHeroProps {
  stats: StatItem[];
}

export function HomeHero({ stats }: HomeHeroProps) {
  const { t, isRtl, language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-[#e8f4fc] via-[#f2f9fe] to-white text-slate-900 pt-12 sm:pt-16 pb-16 sm:pb-20 z-30 overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      {/* Luminous Light Aurora & Soft Mesh Orbs (White-Blue Theme) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-orb absolute -top-10 left-1/2 -translate-x-1/2 w-[750px] h-[380px] bg-[#2196c8]/15 rounded-full blur-[140px] animate-blob" />
        <div className="hero-orb absolute top-20 right-5 sm:right-20 w-[450px] h-[450px] bg-[#38bdf8]/15 rounded-full blur-[130px] animate-blob animation-delay-2000" />
        <div className="hero-orb absolute -bottom-10 left-10 w-[420px] h-[420px] bg-[#E8961E]/10 rounded-full blur-[120px] animate-blob animation-delay-4000" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(33,150,200,0.06)_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      </div>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-40 flex flex-col items-center text-center">
        {/* Summit Official Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky-200/90 text-xs font-bold tracking-wide text-[#14648e] mb-5 backdrop-blur-md shadow-xs"
        >
          <span className="w-2 h-2 rounded-full bg-[#E8961E] animate-ping" />
          <span className="font-outfit uppercase tracking-wider text-[11px] font-bold text-[#14648e]">
            {t("summitBadge")}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-outfit text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.14] tracking-tight max-w-5xl mb-4 text-slate-900"
        >
          {t("heroTitle1")}{" "}
          <span className="bg-gradient-to-r from-[#14648e] via-[#2196c8] to-[#E8961E] bg-clip-text text-transparent drop-shadow-xs">
            {t("heroTitle2")}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 max-w-3xl mb-8 leading-relaxed font-normal"
        >
          {t("heroDesc")}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12 w-full sm:w-auto"
        >
          <Link
            href="/jobs"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] hover:from-[#f58220] hover:to-[#E8961E] text-white font-extrabold text-sm sm:text-base py-3.5 px-8 rounded-full shadow-lg shadow-orange-500/25 hover:scale-[1.03] transition-all"
          >
            <span className="material-symbols-outlined text-xl">work</span>
            <span>{t("btnExploreJobs")}</span>
          </Link>

          <Link
            href="/recruteur"
            className="inline-flex items-center justify-center gap-2 bg-[#2196c8] hover:bg-[#14648e] text-white font-bold text-sm sm:text-base py-3.5 px-7 rounded-full shadow-md shadow-cyan-600/20 hover:scale-[1.03] transition-all"
          >
            <span className="material-symbols-outlined text-xl">domain</span>
            <span>{t("btnRecruiterPortal")}</span>
          </Link>

          <Link
            href="/candidat"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/90 font-bold text-sm sm:text-base py-3.5 px-6 rounded-full shadow-xs hover:border-[#2196c8]/40 transition-all hover:text-[#2196c8]"
          >
            <span className="material-symbols-outlined text-lg">person_add</span>
            <span>{t("btnCandidatePortal")}</span>
          </Link>
        </motion.div>

        {/* ── TWO-COLUMN MEDIA & SUMMIT SHOWCASE (Luminous White-Blue Styling) ── */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="w-full max-w-[1280px] bg-white/85 backdrop-blur-xl border border-sky-100 p-4 sm:p-6 lg:p-7 rounded-3xl shadow-[0_20px_50px_rgba(33,150,200,0.08)] text-left grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Column: Summit Video / Live Atmosphere Card (7 cols) */}
          <div className="lg:col-span-7 bg-slate-900 rounded-2xl overflow-hidden relative shadow-md flex flex-col justify-end min-h-[320px] sm:min-h-[400px] border border-slate-200 group">
            <video
              ref={videoRef}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 group-hover:scale-105"
            >
              <source src="/images/WhatsApp Video 2026-10-04 at 09.38.34.mp4" type="video/mp4" />
            </video>

            {/* Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-slate-950/20 pointer-events-none" />

            {/* Top Corner Live Badge */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span>AJS EN IMAGES • SOMMET PHYSIQUE</span>
            </div>

            {/* Video Controls (Mute / Play) */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-md transition-all cursor-pointer"
                title={isMuted ? "Activer le son" : "Couper le son"}
              >
                <span className="material-symbols-outlined text-lg">
                  {isMuted ? "volume_off" : "volume_up"}
                </span>
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-md transition-all cursor-pointer"
                title={isPlaying ? "Pause" : "Lecture"}
              >
                <span className="material-symbols-outlined text-lg">
                  {isPlaying ? "pause" : "play_arrow"}
                </span>
              </button>
            </div>

            {/* Bottom Video Text Overlay */}
            <div className="relative z-20 p-5 sm:p-6 text-white">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block mb-1">
                Revivez l&apos;ambiance du salon
              </span>
              <h3 className="font-outfit text-xl sm:text-2xl font-extrabold leading-snug">
                Plus de 50 000 rencontres professionnelles et entretiens directs
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2 font-normal">
                Des stands d&apos;entreprises dynamiques, des conférences d&apos;orientation et des sessions de job dating animées par les plus grands DRH d&apos;Algérie.
              </p>
            </div>
          </div>

          {/* Right Column: CTA Showcase Card with Real Summit Crowd Photo (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-white via-sky-50/50 to-blue-50/40 text-slate-900 rounded-2xl p-6 sm:p-7 shadow-xs border border-sky-100 flex flex-col justify-between relative overflow-hidden group">
            {/* Top Photo */}
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-5 relative shadow-sm border border-slate-100">
              <img
                src="/images/WhatsApp Image 2026-09-30 at 09.18.31.jpeg"
                alt="Affluence Algeria Job Summit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 text-white text-xs font-bold flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm text-amber-300">verified</span>
                <span>Affluence & Job Dating</span>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#2196c8]/10 text-[#14648e] text-[11px] font-bold uppercase tracking-wider mb-2">
                <span>Le Sommet & La Plateforme</span>
              </div>
              <h3 className="font-outfit text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug mb-2">
                Le Plus Grand Rassemblement Pro d&apos;Algérie
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                Que vous soyez candidat à la recherche d&apos;un poste ou recruteur en quête de compétences clés, l&apos;AJS vous donne un accès direct au marché national de l&apos;emploi.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                href="/auth/register?role=candidate"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#E8961E] to-[#ea580c] text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold shadow-md shadow-orange-500/25 hover:scale-[1.02] transition-all text-center"
              >
                <span>Obtenir mon badge</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link
                href="/recruteur"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#14648e] hover:bg-[#0e4d70] text-white py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all text-center shadow-xs"
              >
                <span>Réserver un stand</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* ── SIGNATURE AJS INFO BAR (Luminous White-Blue Design) ── */}
        <div className="w-full max-w-[1280px] mx-auto mt-7 sm:mt-9">
          <div className="flex flex-col md:flex-row justify-between items-stretch gap-2 bg-white/95 backdrop-blur-xl p-2.5 rounded-2xl md:rounded-full border border-sky-100 shadow-[0_15px_40px_rgba(33,150,200,0.06)] text-slate-900">
            {/* Item 1: Venue / Wilayas */}
            <div className="flex items-center gap-4 px-6 py-3.5 flex-1 rounded-xl md:rounded-full hover:bg-sky-50/50 transition-all text-left">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2196c8] to-[#14648e] flex items-center justify-center text-white shadow-xs shrink-0">
                <span className="material-symbols-outlined text-xl">location_on</span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
                  {t("venueCoverage")}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug truncate block">
                  {t("venueText")}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-10 my-auto bg-slate-200/80 shrink-0" />

            {/* Item 2: Format & Dates */}
            <div className="flex items-center gap-4 px-6 py-3.5 flex-1 rounded-xl md:rounded-full hover:bg-sky-50/50 transition-all text-left">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#E8961E] to-[#ea580c] flex items-center justify-center text-white shadow-xs shrink-0">
                <span className="material-symbols-outlined text-xl">calendar_today</span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
                  {t("eventFormat")}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug truncate block">
                  {t("eventFormatText")}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-10 my-auto bg-slate-200/80 shrink-0" />

            {/* Item 3: Access / Badge */}
            <Link
              href="/auth/register"
              className="flex items-center gap-4 px-6 py-3.5 flex-1 rounded-xl md:rounded-full hover:bg-sky-50/50 transition-all text-left group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14648e] to-[#2196c8] flex items-center justify-center text-white shadow-xs shrink-0 group-hover:scale-105 transition-transform">
                <span className="material-symbols-outlined text-xl">group</span>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block">
                  {t("participation")}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug flex items-center gap-1 group-hover:text-[#2196c8] transition-colors">
                  <span>{t("freeCandidateBadge")}</span>
                  <span className={`material-symbols-outlined text-sm ${isRtl ? "rotate-180" : ""}`}>arrow_forward</span>
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* ── LIVE STATS STRIP (Luminous White-Blue) ── */}
        <div className="w-full max-w-[1280px] mx-auto mt-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_15px_35px_rgba(33,150,200,0.06)] border border-sky-100 p-5 sm:p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-slate-900"
          >
            {stats.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="flex items-center gap-3.5 sm:gap-4 border-r-0 sm:border-r last:border-r-0 border-slate-100 pr-2 sm:pr-4"
              >
                <div
                  className={`w-11 h-11 rounded-xl sm:rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 shadow-2xs`}
                >
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <div className="min-w-0 text-left">
                  <h3 className="font-outfit text-xl sm:text-2xl font-black text-slate-900 truncate tracking-tight">
                    {item.value}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 truncate">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
