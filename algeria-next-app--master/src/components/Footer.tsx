"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin")) {
    return null;
  }

  const socialLinks = [
    { icon: "fa-facebook", material: "public", href: "https://www.facebook.com/CarrefourEmploiFormationDz", label: "Facebook" },
    { icon: "fa-x", material: "close", href: "https://www.algeriajobsummit.com", label: "X" },
    { icon: "fa-linkedin", material: "work", href: "https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/", label: "LinkedIn" },
    { icon: "fa-instagram", material: "photo_camera", href: "https://www.algeriajobsummit.com", label: "Instagram" },
    { icon: "fa-tiktok", material: "music_note", href: "https://www.algeriajobsummit.com", label: "TikTok" },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#f0f7fc] via-[#f6fbfe] to-[#e8f3fa] text-slate-800 relative mt-auto border-t border-sky-200/80 overflow-hidden">
      {/* Top Gradient Accent Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#2196c8] via-[#E8961E] to-[#f58220]" />

      {/* Floating Social Sidebar on Right (hidden on mobile to prevent overlay) */}
      <div className="hidden sm:flex absolute right-4 sm:right-6 bottom-6 sm:bottom-12 flex-col items-center gap-2.5 z-20">
        {socialLinks.map((social, idx) => (
          <a
            key={idx}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className="w-9 h-9 rounded-xl bg-white text-slate-700 hover:bg-[#2196c8] hover:text-white shadow-xs border border-sky-100 flex items-center justify-center transition-all duration-200 hover:scale-110 font-bold text-xs"
          >
            <span className="material-symbols-outlined text-base">
              {social.material}
            </span>
          </a>
        ))}
        {/* WhatsApp Green Button matching photo */}
        <a
          href="https://wa.me/213560037022"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 mt-1"
        >
          <span className="material-symbols-outlined text-2xl">chat</span>
        </a>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pr-0 sm:pr-14">
          
          {/* Column 1: Brand & Contact Info (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 group mb-4">
                <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/70 shadow-sm flex items-center justify-center group-hover:bg-slate-800 transition-all">
                  <img src="/logo.png" alt="Algeria Job Summit" className="h-9 w-auto object-contain group-hover:scale-105 transition-transform duration-300" />
                </div>
              </Link>

              <p className="text-sm text-slate-600 leading-relaxed max-w-md font-normal">
                Connecter les chercheurs d&apos;emploi, les universités et les employeurs à travers les 58 wilayas d&apos;Algérie. Créateur d&apos;opportunités d&apos;envergure nationale depuis 2007.
              </p>
            </div>

            {/* CONTACTEZ-NOUS */}
            <div className="pt-2">
              <h6 className="font-outfit text-xs font-extrabold uppercase tracking-widest text-slate-900 mb-5 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-[#E8961E]">
                CONTACTEZ-NOUS
              </h6>
              <ul className="space-y-3.5">
                <li className="flex items-center gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-sky-100/80 border border-sky-200/80 flex items-center justify-center shrink-0 shadow-2xs">
                    <span className="material-symbols-outlined text-lg text-[#14648e]">
                      mail
                    </span>
                  </div>
                  <a
                    href="mailto:contact@algeriajobsummit.com"
                    className="text-sm text-slate-700 hover:text-[#2196c8] transition-colors font-medium"
                  >
                    contact@algeriajobsummit.com
                  </a>
                </li>

                <li className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-orange-100/70 border border-orange-200/70 flex items-center justify-center shrink-0 shadow-2xs">
                    <span className="material-symbols-outlined text-lg text-[#E8961E]">
                      phone
                    </span>
                  </div>
                  <span className="text-sm text-slate-700 font-medium">
                    0560 03 70 22 / 0549 17 03 89
                  </span>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/70 border border-emerald-200/70 flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    <span className="material-symbols-outlined text-lg text-emerald-700">
                      location_on
                    </span>
                  </div>
                  <span className="text-sm text-slate-600 leading-relaxed max-w-sm">
                    Bureau organisateur : SARL Culture Communication, Résidence El Moustakbel Ain Allah, Delly Brahim, Alger
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 2: LIENS RAPIDES (3 cols) */}
          <div className="lg:col-span-3">
            <h6 className="font-outfit text-xs font-extrabold uppercase tracking-widest text-slate-900 mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-[#E8961E]">
              LIENS RAPIDES
            </h6>
            <ul className="space-y-3">
              {[
                { label: "Accueil", href: "/" },
                { label: "Offres d'emploi", href: "/jobs" },
                { label: "Espace Candidat", href: "/candidat" },
                { label: "Espace Recruteur", href: "/recruteur" },
                { label: "Espace Écoles & Centres", href: "/espace-ecole" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-[#2196c8] font-medium transition-all duration-200 inline-block hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: ACCÈS & SERVICES (3 cols) */}
          <div className="lg:col-span-3">
            <h6 className="font-outfit text-xs font-extrabold uppercase tracking-widest text-slate-900 mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-[#E8961E]">
              ACCÈS & SERVICES
            </h6>
            <ul className="space-y-3">
              {[
                { label: "Se Connecter", href: "/auth/login" },
                { label: "Créer un Compte", href: "/auth/register" },
                { label: "Publier une Offre", href: "/recruteur" },
                { label: "Référencer un Centre", href: "/espace-ecole" },
                { label: "Assistance & Contact", href: "mailto:contact@algeriajobsummit.com" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-[#2196c8] font-medium transition-all duration-200 inline-block hover:translate-x-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200/80" />

      {/* Bottom Bar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex sm:hidden items-center gap-3 mb-2">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-xl bg-white text-slate-700 hover:bg-[#2196c8] hover:text-white shadow-2xs border border-sky-100 flex items-center justify-center transition-all duration-200"
              >
                <span className="material-symbols-outlined text-base">
                  {social.material}
                </span>
              </a>
            ))}
          </div>
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} <strong className="text-slate-800 font-bold">Algeria Job Summit</strong>. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
