"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLanguage, Language } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { user, role, signOut } = useAuth();
  const { language, setLanguage, t, isRtl } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t("navHome"), icon: "home" },
    { href: "/jobs", label: t("navJobs"), icon: "work" },
    { href: "/candidat", label: t("navCandidate"), icon: "person" },
    { href: "/recruteur", label: t("navRecruiter"), icon: "corporate_fare" },
    { href: "/espace-ecole", label: t("navSchool"), icon: "school" },
  ];

  const getDashboardHref = () => {
    if (role === "admin" || user?.email?.toLowerCase() === "joe@gmail.com") return "/dashboard/admin";
    if (role === "recruiter") return "/dashboard/recruiter";
    if (role === "training_center" || role === "school") return "/dashboard/school";
    return "/dashboard/candidate";
  };

  if (pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(10,22,40,0.08)] py-2.5"
          : "bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] py-3 sm:py-3.5"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8 flex justify-between items-center gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700/70 shadow-sm flex items-center justify-center shrink-0 group-hover:bg-slate-800 group-hover:border-[#2196c8]/60 group-hover:shadow-[0_0_15px_rgba(33,150,200,0.25)] transition-all duration-300">
            <img src="/logo.png" alt="Algeria Job Summit" className="h-7 sm:h-8 w-auto object-contain" />
          </div>
          <div className="hidden xl:flex flex-col">
            <span className="font-outfit font-extrabold text-sm tracking-tight text-slate-900 group-hover:text-[#2196c8] transition-colors leading-tight">
              Algeria Job Summit
            </span>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide">
              {t("brandTagline")}
            </span>
          </div>
        </Link>

        {/* Center Main Navigation Links (Pill Style) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/70 p-1.5 rounded-full border border-slate-200/70 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "text-white bg-[#2196c8] shadow-sm shadow-cyan-600/30 font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[17px] ${
                    isActive ? "text-white" : "text-slate-400"
                  }`}
                >
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Actions: Language Switcher, Connexion, Register or Dashboard */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switcher Pill (FR | EN | AR) */}
          <div className="hidden sm:inline-flex items-center p-0.5 bg-slate-100/90 rounded-full border border-slate-200/90 shadow-2xs">
            {(["fr", "en", "ar"] as Language[]).map((lang) => {
              const isSelected = language === lang;
              const label = lang === "fr" ? "FR" : lang === "en" ? "EN" : "عربي";
              return (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#14648e] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
                  }`}
                  title={lang === "fr" ? "Français" : lang === "en" ? "English" : "العربية"}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href={getDashboardHref()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold transition-all shadow-xs hover:border-[#2196c8]/40 hover:text-[#2196c8]"
              >
                <span className="material-symbols-outlined text-base sm:text-lg text-[#2196c8]">dashboard</span>
                <span>{t("navDashboard")}</span>
              </Link>
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-500 hover:text-rose-600 transition-colors px-2 py-1.5 rounded-full hover:bg-rose-50 cursor-pointer"
                title={t("navLogout")}
              >
                <span className="material-symbols-outlined text-base">logout</span>
                <span className="hidden md:inline">{t("navLogout")}</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Connexion Button */}
              <Link
                href="/auth/login"
                className="relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 text-slate-700 bg-slate-100/80 hover:bg-white hover:shadow-xs border border-slate-200/80 hover:text-slate-900"
              >
                <span className="material-symbols-outlined text-[17px] text-slate-500">
                  login
                </span>
                <span>{t("navLogin")}</span>
              </Link>

              {/* S'inscrire / Register Button */}
              <Link
                href="/auth/register"
                className="relative px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-1.5 text-white bg-gradient-to-r from-[#E8961E] via-[#f58220] to-[#ea580c] shadow-sm shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02]"
              >
                <span className="material-symbols-outlined text-[17px] text-white">
                  person_add
                </span>
                <span>{t("navRegister")}</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center transition-colors shadow-2xs ml-1 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-slate-200/90 shadow-2xl px-4 py-4 flex flex-col gap-2 overflow-hidden"
          >
            {/* Mobile Language Switcher Bar */}
            <div className="flex items-center justify-between p-2.5 bg-slate-50/90 rounded-2xl border border-slate-200/80 mb-2">
              <span className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-[#2196c8]">translate</span>
                <span>Langue / Language / اللغة</span>
              </span>
              <div className="inline-flex items-center p-0.5 bg-white rounded-full border border-slate-200 shadow-2xs">
                {(["fr", "en", "ar"] as Language[]).map((lang) => {
                  const isSelected = language === lang;
                  const label = lang === "fr" ? "FR" : lang === "en" ? "EN" : "عربي";
                  return (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#14648e] text-white shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 pt-1">
              Navigation
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-semibold transition-all duration-200 p-2.5 rounded-xl flex items-center gap-2.5 ${
                    isActive
                      ? "bg-[#2196c8]/10 text-[#2196c8] font-bold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className={`material-symbols-outlined text-lg ${isActive ? "text-[#2196c8]" : "text-slate-400"}`}>
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </Link>
              );
            })}

            {!user ? (
              <div className="flex flex-col gap-2 pt-3 border-t border-slate-100 mt-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
                  Espaces & Accès
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all"
                  >
                    <span className="material-symbols-outlined text-base">login</span>
                    <span>Connexion</span>
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-gradient-to-r from-[#E8961E] to-[#ea580c] text-white flex items-center justify-center gap-2 text-sm font-bold py-2.5 px-4 rounded-xl transition-all shadow-md shadow-orange-500/25"
                  >
                    <span className="material-symbols-outlined text-base">person_add</span>
                    <span>S&apos;inscrire</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pt-3 border-t border-slate-100 mt-2">
                <Link
                  href={getDashboardHref()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#2196c8] text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-cyan-600/20"
                >
                  <span className="material-symbols-outlined text-base">dashboard</span>
                  <span>Accéder à mon espace</span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut();
                  }}
                  className="flex items-center justify-center gap-2 border border-rose-200 bg-rose-50 text-rose-700 text-sm font-bold px-4 py-2.5 rounded-xl transition-all w-full"
                >
                  <span className="material-symbols-outlined text-base">logout</span>
                  <span>Déconnexion</span>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
