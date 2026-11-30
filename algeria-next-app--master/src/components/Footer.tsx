"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";

export default function Footer() {
  const pathname = usePathname();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin")) {
    return null;
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  const socialLinks = [
    { material: "public", href: "https://www.facebook.com/CarrefourEmploiFormationDz", label: "Facebook" },
    { material: "work", href: "https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/", label: "LinkedIn" },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-[#f8fbfd] via-[#eef7fc] to-white text-[#0f172a] relative mt-auto border-t-4 border-[#2196c8] overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-[#2196c8] via-[#f97316] to-[#2196c8]" />

      {/* Main Footer Container */}
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand & Contact Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link href="/" className="w-fit">
              <BrandLogo subtitle="Emploi & Recrutement en Algérie" />
            </Link>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              Plateforme nationale de recrutement et de recherche d&apos;emploi. Connectez vos compétences aux entreprises qui recrutent à travers les 58 wilayas.
            </p>

            {/* Social & WhatsApp Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-white text-[#2196c8] hover:bg-[#2196c8] hover:text-white border border-slate-200 shadow-2xs flex items-center justify-center transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-base">{social.material}</span>
                </a>
              ))}
              <a
                href="https://wa.me/213560037022"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-2xs transition-colors"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Candidats (2 cols) */}
          <div className="lg:col-span-2">
            <h6 className="font-outfit text-xs font-black uppercase tracking-wider text-[#0f172a] mb-3.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f97316]" />
              <span>Candidats</span>
            </h6>
            <ul className="space-y-2.5">
              {[
                { label: "Offres d'emploi", href: "/jobs" },
                { label: "Déposer un CV", href: "/auth/register?role=candidate" },
                { label: "Espace Candidat", href: "/candidat" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-600 hover:text-[#2196c8] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Entreprises (2 cols) */}
          <div className="lg:col-span-2">
            <h6 className="font-outfit text-xs font-black uppercase tracking-wider text-[#0f172a] mb-3.5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2196c8]" />
              <span>Recruteurs</span>
            </h6>
            <ul className="space-y-2.5">
              {[
                { label: "Espace Recruteur", href: "/recruteur" },
                { label: "Publier une offre", href: "/auth/register?role=recruiter" },
                { label: "Formations & Écoles", href: "/espace-ecole" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-slate-600 hover:text-[#f97316] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Alertes Emploi (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h6 className="font-outfit text-xs font-black uppercase tracking-wider text-[#0f172a] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#f97316]" />
              <span>Alertes Emploi</span>
            </h6>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Recevez directement par email les nouvelles offres d&apos;emploi correspondant à votre profil.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center bg-white rounded-full p-1 border border-slate-200 shadow-2xs focus-within:border-[#2196c8] focus-within:ring-2 focus-within:ring-[#2196c8]/15 transition-colors"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Votre e-mail..."
                className="w-full bg-transparent px-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[#f97316] to-[#ea580c] hover:brightness-105 text-white px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer shrink-0 shadow-2xs"
              >
                OK
              </button>
            </form>
            {subscribed && (
              <span className="text-[11px] font-bold text-emerald-700" aria-live="polite">
                Alerte emploi activée !
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-sky-100 bg-white/80">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AJS Talents — Recrutement &amp; Carrières en Algérie.</p>
          <div className="flex items-center gap-3 font-medium">
            <Link href="/candidat" className="hover:text-[#2196c8] transition-colors">
              Candidats
            </Link>
            <span>•</span>
            <Link href="/jobs" className="hover:text-[#f97316] transition-colors">
              Offres d&apos;emploi
            </Link>
            <span>•</span>
            <a href="mailto:contact@ajstalents.dz" className="hover:text-[#2196c8] transition-colors">
              contact@ajstalents.dz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
