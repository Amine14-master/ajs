import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Ticket, 
  Building2, 
  ArrowRight, 
  CalendarDays, 
  MapPin, 
  Sparkles, 
  Users, 
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PopupModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('ajs_has_seen_popup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 800);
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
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
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", duration: 0.55, bounce: 0.2 }}
            className="relative w-full max-w-4xl lg:max-w-5xl z-10 my-auto py-2"
          >
            {/* The Main Container */}
            <div className="relative bg-white rounded-3xl sm:rounded-[2.25rem] shadow-[0_25px_80px_rgba(0,0,0,0.4)] overflow-hidden max-h-[92dvh] sm:max-h-[90vh] md:max-h-none flex flex-col border border-slate-200/80">
              
              {/* Close Button - Fixed at top-right */}
              <button
                onClick={handleClose}
                className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-50 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/30 active:scale-95 text-white backdrop-blur-md transition-all shadow-xs border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
                aria-label="Fermer la fenêtre"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              {/* Top Banner with Event Info */}
              <div className="bg-slate-950 text-white px-5 sm:px-8 py-3 sm:py-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-pulse" />
                  <span className="font-black text-xs sm:text-sm tracking-wide uppercase text-white">
                    Algeria Job Summit 2027
                  </span>
                  <span className="hidden sm:inline text-white/30">|</span>
                  <span className="hidden sm:inline text-xs text-white/70 font-medium">
                    21ᵉ Édition Nationale
                  </span>
                </div>

                <div className="flex items-center gap-4 text-[11px] sm:text-xs text-white/70 pr-8 sm:pr-10">
                  <span className="flex items-center gap-1.5 font-semibold text-white/90">
                    <CalendarDays className="w-3.5 h-3.5 text-orange-400" />
                    10 – 12 Janvier 2027
                  </span>
                  <span className="hidden md:flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                    Centre des Conventions (CCO) Oran
                  </span>
                </div>
              </div>

              {/* Scrollable Body on Mobile */}
              <div className="overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8">
                
                {/* Intro prompt */}
                <div className="text-center mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                    Comment souhaitez-vous participer ?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                    Sélectionnez votre profil pour accéder directement au bon formulaire
                  </p>
                </div>

                {/* THE DUAL SPLIT CARDS (Orange vs Blue) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 relative">
                  
                  {/* ========================================================
                      ORANGE SIDE: VISITEUR & CANDIDAT
                      ======================================================== */}
                  <div className="group relative rounded-2xl sm:rounded-[1.75rem] p-5 sm:p-6 lg:p-7 bg-gradient-to-b from-orange-50/90 via-white to-orange-50/40 border-2 border-orange-200/90 hover:border-orange-400 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 flex flex-col justify-between overflow-hidden">
                    
                    {/* Decorative Ambient Background Glow */}
                    <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-orange-200/50 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-amber-100/60 rounded-full blur-2xl pointer-events-none" />

                    <div className="relative z-10">
                      {/* Badge / Tag */}
                      <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider shadow-xs shadow-orange-500/20">
                          <Users className="w-3.5 h-3.5" />
                          Visiteur · Candidat
                        </span>
                        <span className="text-[11px] sm:text-xs font-black text-orange-600 bg-orange-100/80 px-2.5 py-0.5 rounded-full border border-orange-200">
                          100% GRATUIT
                        </span>
                      </div>

                      {/* Card Title */}
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-2">
                        Vous cherchez un emploi ou une formation ?
                      </h3>

                      {/* Punchy Benefits */}
                      <ul className="space-y-2 sm:space-y-2.5 my-4 sm:my-5 text-xs sm:text-sm text-slate-600 font-medium">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>Rencontrez <strong className="text-slate-900 font-bold">80+ entreprises</strong> leaders qui recrutent</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>Accès aux conférences, ateliers RH et coaching CV</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>Générez votre <strong className="text-slate-900 font-bold">Badge QR officiel</strong> instantanément</span>
                        </li>
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <div className="relative z-10 mt-2 pt-3 border-t border-orange-100">
                      <Link
                        to="/register/visitor"
                        onClick={handleClose}
                        className="group/btn relative w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-600 hover:to-amber-700 rounded-xl sm:rounded-2xl shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Ticket className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover/btn:rotate-12 transition-transform duration-300" />
                        <span>Obtenir mon Badge Visiteur</span>
                        <ArrowRight className="w-4 h-4 shrink-0 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </Link>
                      <p className="text-[10px] sm:text-[11px] text-center text-slate-400 font-semibold mt-2">
                        Accès libre aux 3 jours du salon
                      </p>
                    </div>

                  </div>

                  {/* ========================================================
                      BLUE SIDE: EXPOSANT & RECRUTEUR
                      ======================================================== */}
                  <div className="group relative rounded-2xl sm:rounded-[1.75rem] p-5 sm:p-6 lg:p-7 bg-gradient-to-b from-sky-50/90 via-white to-sky-50/40 border-2 border-primary-200/90 hover:border-primary-500 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10 flex flex-col justify-between overflow-hidden">
                    
                    {/* Decorative Ambient Background Glow */}
                    <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-primary-200/50 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-blue-100/60 rounded-full blur-2xl pointer-events-none" />

                    <div className="relative z-10">
                      {/* Badge / Tag */}
                      <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-600 text-white font-extrabold text-[10px] sm:text-[11px] uppercase tracking-wider shadow-xs shadow-primary-600/20">
                          <Building2 className="w-3.5 h-3.5" />
                          Entreprise · Recruteur
                        </span>
                        <span className="text-[11px] sm:text-xs font-black text-primary-700 bg-primary-100/80 px-2.5 py-0.5 rounded-full border border-primary-200">
                          ESPACE PRO
                        </span>
                      </div>

                      {/* Card Title */}
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight mb-2">
                        Vous êtes une entreprise ou organisme ?
                      </h3>

                      {/* Punchy Benefits */}
                      <ul className="space-y-2 sm:space-y-2.5 my-4 sm:my-5 text-xs sm:text-sm text-slate-600 font-medium">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>Réservez votre <strong className="text-slate-900 font-bold">Stand d'exposition</strong> personnalisé</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>Recrutez parmi plus de <strong className="text-slate-900 font-bold">15 000 profils qualifiés</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                          <span>Développez votre marque employeur & networking B2B</span>
                        </li>
                      </ul>
                    </div>

                    {/* CTA Button */}
                    <div className="relative z-10 mt-2 pt-3 border-t border-primary-100">
                      <Link
                        to="/register/exhibitor"
                        onClick={handleClose}
                        className="group/btn relative w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-primary-600 via-primary-700 to-sky-700 hover:from-primary-700 hover:to-sky-800 rounded-xl sm:rounded-2xl shadow-md shadow-primary-500/25 hover:shadow-lg hover:shadow-primary-500/35 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <Building2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 group-hover/btn:scale-110 transition-transform duration-300" />
                        <span>Réserver un Stand Exposant</span>
                        <ArrowRight className="w-4 h-4 shrink-0 group-hover/btn:translate-x-1 transition-transform duration-300" />
                      </Link>
                      <p className="text-[10px] sm:text-[11px] text-center text-slate-400 font-semibold mt-2">
                        Stands d'exposition & Packs Sponsoring
                      </p>
                    </div>

                  </div>

                </div>

                {/* Bottom Helper note */}
                <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-500">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                    <span>Vous souhaitez animer une conférence ?</span>
                    <Link 
                      to="/become-speaker" 
                      onClick={handleClose}
                      className="font-bold text-primary-600 hover:text-primary-700 underline underline-offset-2 ml-1"
                    >
                      Devenir Speaker
                    </Link>
                  </div>
                  <button 
                    onClick={handleClose}
                    className="text-slate-400 hover:text-slate-600 font-medium ml-auto cursor-pointer"
                  >
                    Continuer vers le site →
                  </button>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PopupModal;
