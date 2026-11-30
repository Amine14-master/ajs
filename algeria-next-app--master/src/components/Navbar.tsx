"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLanguage, Language } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { BrandLogo } from "./BrandLogo";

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
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-slate-200 shadow-sm py-2.5"
          : "bg-white/95 backdrop-blur-md border-slate-200/80 py-3 sm:py-3.5"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8 flex justify-between items-center gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="group shrink-0">
          <div className="hidden sm:block">
            <BrandLogo subtitle={t("brandTagline")} />
          </div>
          <div className="sm:hidden">
            <BrandLogo />
          </div>
        </Link>

        {/* Center Main Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-50/90 p-1.5 rounded-full border border-slate-200/80">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#2196c8] text-white font-bold shadow-sm shadow-[#2196c8]/25"
                    : "text-slate-600 hover:text-[#0f172a] hover:bg-white"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[17px] ${
                    isActive ? "text-[#ffedd5]" : "text-[#f97316]"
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
          <div className="hidden sm:inline-flex items-center p-0.5 bg-slate-100 rounded-full border border-slate-200/80 shadow-2xs">
            {(["fr", "en", "ar"] as Language[]).map((lang) => {
              const isSelected = language === lang;
              const label = lang === "fr" ? "FR" : lang === "en" ? "EN" : "عربي";
              return (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#2196c8] text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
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
                className="flex items-center gap-1.5 px-3.5 py-1.5 sm:py-2 rounded-full border border-[#fed7aa] bg-[#fff7ed] hover:bg-[#ffedd5] text-[#c2410c] text-xs sm:text-sm font-bold transition-colors shadow-2xs"
              >
                <span className="material-symbols-outlined text-base sm:text-lg text-[#f97316]">dashboard</span>
                <span>{t("navDashboard")}</span>
              </Link>
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-500 hover:text-rose-700 transition-colors px-2 py-1.5 rounded-full hover:bg-rose-50 cursor-pointer"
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
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 flex items-center gap-1.5 text-slate-700 bg-slate-100 hover:bg-white hover:shadow-xs border border-slate-200/80 hover:border-[#2196c8]/40 hover:text-[#14648e]"
              >
                <span className="material-symbols-outlined text-[17px] text-[#2196c8]">
                  login
                </span>
                <span>{t("navLogin")}</span>
              </Link>

              {/* Déposer un CV / Register CTA Button (Vibrant AJS Orange) */}
              <Link
                href="/auth/register?role=candidate"
                className="px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 flex items-center gap-1.5 text-white bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:from-[#ea580c] hover:to-[#d48318] shadow-sm shadow-[#f97316]/25"
              >
                <span className="material-symbols-outlined text-[17px] text-white">
                  upload_file
                </span>
                <span>Déposer un CV</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 flex items-center justify-center transition-colors shadow-2xs ml-1 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* ── MOBILE COLLAPSIBLE DRAWER MENU ── */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden bg-white border-t border-slate-200 px-4 pt-4 pb-6 mt-2.5 shadow-lg flex flex-col gap-3"
          dir={isRtl ? "rtl" : "ltr"}
        >
          {/* Language Switcher in Mobile Drawer */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Langue / اللغة</span>
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-full border border-slate-200">
              {(["fr", "en", "ar"] as Language[]).map((lang) => {
                const isSelected = language === lang;
                const label = lang === "fr" ? "FR" : lang === "en" ? "EN" : "عربي";
                return (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors ${
                      isSelected
                        ? "bg-[#2196c8] text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-3 transition-colors ${
                    isActive
                      ? "bg-[#e0f5fc] text-[#14648e] font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className={`material-symbols-outlined text-lg ${isActive ? "text-[#2196c8]" : "text-[#f97316]"}`}>
                    {link.icon}
                  </span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Actions */}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href={getDashboardHref()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-[#2196c8] hover:bg-[#1a7bab] text-white font-bold text-sm text-center flex items-center justify-center gap-2 transition-colors"
                >
                  <span className="material-symbols-outlined text-lg">dashboard</span>
                  <span>{t("navDashboard")}</span>
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2 text-xs font-semibold text-rose-700 text-center"
                >
                  {t("navLogout")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/register?role=candidate"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white font-extrabold text-sm text-center shadow-sm transition-colors"
                >
                  Déposer un CV (Gratuit)
                </Link>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-800 font-bold text-sm text-center"
                >
                  {t("navLogin")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
