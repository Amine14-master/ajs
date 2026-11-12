import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  QrCode, 
  Ticket, 
  ArrowRight, 
  CalendarDays, 
  MapPin, 
  Sparkles, 
  Building2, 
  Users, 
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PopupModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileFilter, setMobileFilter] = useState('all'); // 'all' | 'visitor' | 'exhibitor'

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('ajs_has_seen_popup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, []);

  // Lock body scroll when modal is open and handle Escape key
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          handleClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('ajs_has_seen_popup', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4 md:p-6 lg:p-8 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md cursor-pointer"
            aria-label="Fermer la fenêtre modale"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            className="relative w-full max-w-5xl z-10 my-auto"
          >
            {/* The Ticket Frame */}
            <div className="relative bg-white rounded-3xl sm:rounded-[2rem] shadow-[0_25px_80px_rgba(0,0,0,0.38)] overflow-hidden max-h-[92dvh] sm:max-h-[90vh] flex flex-col border border-slate-100">
              
              {/* TOP HEADER */}
              <div className="relative px-4 py-3.5 sm:px-7 sm:py-4 border-b border-slate-100 flex items-center justify-between bg-white z-20 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-primary-600 via-sky-500 to-orange-500 p-[2px] shadow-sm shrink-0">
                    <div className="w-full h-full bg-white rounded-[10px] sm:rounded-[14px] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm sm:text-base font-black tracking-tight text-slate-900 leading-tight">
                        Algeria Job Summit <span className="text-primary-600">2027</span>
                      </h2>
                      <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-primary-50 text-primary-700 border border-primary-200">
                        Édition Officielle
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium flex items-center gap-2 mt-0.5">
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <CalendarDays className="w-3.5 h-3.5 text-primary-600 shrink-0" /> 10 – 12 Janvier 2027
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" /> CCO Oran
                      </span>
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 active:scale-90 text-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer shadow-xs shrink-0"
                  aria-label="Fermer la fenêtre"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* MOBILE SEGMENTED CONTROL (< md) */}
              <div className="md:hidden px-3 pt-2.5 pb-2 bg-slate-50/90 border-b border-slate-100 flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileFilter('all')}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all text-center cursor-pointer ${
                    mobileFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100'
                  }`}
                >
                  Les 2 Profils
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilter('visitor')}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
                    mobileFilter === 'visitor'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white text-blue-700 border border-blue-200/80 hover:bg-blue-50'
                  }`}
                >
                  <Ticket className="w-3.5 h-3.5" />
                  Visiteur (Gratuit)
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFilter('exhibitor')}
                  className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition-all text-center flex items-center justify-center gap-1 cursor-pointer ${
                    mobileFilter === 'exhibitor'
                      ? 'bg-orange-500 text-white shadow-xs'
                      : 'bg-white text-orange-700 border border-orange-200/80 hover:bg-orange-50'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  Exposant (Stand)
                </button>
              </div>

              {/* MAIN BODY: SPLIT VIEW (BLUE / ORANGE) */}
              <div className="flex-1 overflow-y-auto">
                <div className="flex flex-col md:flex-row w-full min-h-full">
                  
                  {/* ══════════════════════════════════════════════════════ */}
                  {/* BLUE SIDE: VISITEUR / CANDIDAT                        */}
                  {/* ══════════════════════════════════════════════════════ */}
                  {(mobileFilter === 'all' || mobileFilter === 'visitor') && (
                    <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-9 bg-gradient-to-b from-blue-50/60 via-sky-50/30 to-white flex flex-col justify-between relative overflow-hidden border-b md:border-b-0 md:border-r border-blue-100/60">
                      
                      {/* Subtle Blue Glow in background */}
                      <div className="absolute -top-24 -left-24 w-60 h-60 bg-primary-200/40 rounded-full blur-3xl pointer-events-none" />
                      
                      <div className="relative z-10">
                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-600 text-white shadow-xs">
                            <Users className="w-3.5 h-3.5" />
                            Candidat & Visiteur
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                            100% Gratuit
                          </span>
                        </div>

                        {/* Title & Headline */}
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight mb-1.5 leading-snug">
                          Pass Visiteur Gratuit
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium mb-4 sm:mb-5 leading-relaxed">
                          Trouvez votre prochain emploi, stage ou opportunité professionnelle parmi +100 recruteurs réunis au CCO d'Oran.
                        </p>

                        {/* Ticket Preview Card */}
                        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-blue-200/80 shadow-sm mb-4 relative overflow-hidden group">
                          {/* Laser Scanner Effect */}
                          <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-500 shadow-[0_0_8px_rgba(33,150,200,0.8)] z-20 animate-[scan_2s_linear_infinite]" />
                          
                          <div className="flex items-center gap-3 sm:gap-4">
                            <div className="bg-blue-50/80 p-2 sm:p-2.5 rounded-xl border border-blue-100 shrink-0">
                              <QrCode className="w-12 h-12 sm:w-14 sm:h-14 text-primary-700" strokeWidth={1.5} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-primary-600">
                                Badge Numérique Officiel
                              </p>
                              <p className="text-xs sm:text-sm font-black text-slate-900 truncate">
                                Valide pour 1 Personne
                              </p>
                              <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                                Accès libre aux 3 jours du salon
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Checklist Benefits */}
                        <ul className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                            <span>Badge nominatif généré immédiatement</span>
                          </li>
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                            <span>Entretiens directs avec les directeurs RH</span>
                          </li>
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                            <span>Accès libre aux ateliers CV & conférences</span>
                          </li>
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="relative z-10 pt-2">
                        <Link
                          to="/register/visitor"
                          onClick={handleClose}
                          className="group relative w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 sm:py-4 sm:px-6 rounded-xl sm:rounded-2xl font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 via-primary-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                        >
                          <Ticket className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:rotate-12 transition-transform" />
                          <span>Obtenir mon Badge Visiteur</span>
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <p className="text-center text-[11px] text-slate-500 mt-2 font-medium">
                          Inscription gratuite en 1 minute
                        </p>
                      </div>

                    </div>
                  )}

                  {/* ══════════════════════════════════════════════════════ */}
                  {/* TICKET DIVIDER (DESKTOP & MOBILE "OU" PILL)            */}
                  {/* ══════════════════════════════════════════════════════ */}
                  {mobileFilter === 'all' && (
                    <>
                      {/* Desktop Vertical Perforation */}
                      <div className="hidden md:flex flex-col items-center justify-between w-8 relative z-20 bg-white">
                        <div className="w-7 h-7 rounded-full bg-slate-950/75 absolute -top-3.5 shadow-inner" />
                        <div className="w-[2px] h-full border-l-[2px] border-dashed border-slate-300 my-6 relative flex items-center justify-center">
                          <span className="w-8 h-8 rounded-full bg-slate-900 text-white text-[11px] font-black flex items-center justify-center shadow-md border-2 border-white absolute">
                            OU
                          </span>
                        </div>
                        <div className="w-7 h-7 rounded-full bg-slate-950/75 absolute -bottom-3.5 shadow-inner" />
                      </div>

                      {/* Mobile Horizontal Perforation */}
                      <div className="md:hidden flex w-full items-center justify-between h-8 relative z-20 bg-white overflow-hidden">
                        <div className="w-6 h-6 rounded-full bg-slate-950/75 absolute -left-3 shadow-inner" />
                        <div className="w-full h-[2px] border-t-[2px] border-dashed border-slate-300 mx-5 relative flex items-center justify-center">
                          <span className="w-7 h-7 rounded-full bg-slate-900 text-white text-[10px] font-black flex items-center justify-center shadow-md border-2 border-white absolute">
                            OU
                          </span>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-slate-950/75 absolute -right-3 shadow-inner" />
                      </div>
                    </>
                  )}

                  {/* ══════════════════════════════════════════════════════ */}
                  {/* ORANGE SIDE: EXPOSANT / ENTREPRISE                    */}
                  {/* ══════════════════════════════════════════════════════ */}
                  {(mobileFilter === 'all' || mobileFilter === 'exhibitor') && (
                    <div className="flex-1 p-4 sm:p-6 md:p-8 lg:p-9 bg-gradient-to-b from-orange-50/60 via-amber-50/30 to-white flex flex-col justify-between relative overflow-hidden">
                      
                      {/* Subtle Orange Glow in background */}
                      <div className="absolute -top-24 -right-24 w-60 h-60 bg-orange-200/40 rounded-full blur-3xl pointer-events-none" />
                      
                      <div className="relative z-10">
                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-orange-500 text-white shadow-xs">
                            <Building2 className="w-3.5 h-3.5" />
                            Entreprise & Recruteur
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-300">
                            Stand & B2B VIP
                          </span>
                        </div>

                        {/* Title & Headline */}
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 tracking-tight mb-1.5 leading-snug">
                          Espace Exposant & Stand
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium mb-4 sm:mb-5 leading-relaxed">
                          Réservez votre stand d'exposition au CCO Oran, valorisez votre marque employeur et recrutez vos futurs talents.
                        </p>

                        {/* Stand Pass Preview Card */}
                        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-orange-200/80 shadow-sm mb-4 relative overflow-hidden group">
                          {/* Laser Scanner Effect */}
                          <div className="absolute top-0 left-0 w-full h-[2px] bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)] z-20 animate-[scan_2s_linear_infinite]" />
                          
                          <div className="flex items-center gap-3 sm:gap-4">
                            <div className="bg-orange-50/90 p-2 sm:p-2.5 rounded-xl border border-orange-200 shrink-0">
                              <Building2 className="w-12 h-12 sm:w-14 sm:h-14 text-orange-600" strokeWidth={1.5} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-orange-600">
                                Stand Aménagé • CCO Oran
                              </p>
                              <p className="text-xs sm:text-sm font-black text-slate-900 truncate">
                                +10 000 Candidats Qualifiés
                              </p>
                              <p className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                                Visibilité B2B, Partenariats & VIP
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Checklist Benefits */}
                        <ul className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6">
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                            <span>Emplacement de stand personnalisé au CCO</span>
                          </li>
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                            <span>Accès direct aux meilleurs talents & CVthèque</span>
                          </li>
                          <li className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-700 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                            <span>Mise en avant sponsor & espace networking VIP</span>
                          </li>
                        </ul>
                      </div>

                      {/* CTA Button */}
                      <div className="relative z-10 pt-2">
                        <Link
                          to="/register/exhibitor"
                          onClick={handleClose}
                          className="group relative w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 sm:py-4 sm:px-6 rounded-xl sm:rounded-2xl font-extrabold text-sm sm:text-base text-white bg-gradient-to-r from-orange-500 via-secondary-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                        >
                          <Building2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:rotate-6 transition-transform" />
                          <span>Réserver un Stand Exposant</span>
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <p className="text-center text-[11px] text-slate-500 mt-2 font-medium">
                          Catalogue des packs & stands disponibles
                        </p>
                      </div>

                    </div>
                  )}

                </div>
              </div>

              {/* FOOTER BAR: Event venue & quick maps link */}
              <div className="px-4 py-2.5 sm:px-7 sm:py-3 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left z-20 shrink-0">
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                  📍 <strong className="text-slate-800">Centre des Conventions d'Oran (CCO)</strong> — 10, 11 et 12 Janvier 2027
                </p>
                <a
                  href="https://maps.google.com/?q=Centre+des+Conventions+d'Oran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] sm:text-xs font-bold text-primary-600 hover:text-primary-700 hover:underline inline-flex items-center gap-1"
                >
                  <span>Voir sur Google Maps</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PopupModal;
