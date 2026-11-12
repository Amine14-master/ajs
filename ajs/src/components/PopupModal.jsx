import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Ticket, 
  Building2, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PopupModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('ajs_has_seen_popup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 600);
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm cursor-pointer"
            aria-label="Fermer la fenêtre modale"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
            className="relative w-full max-w-3xl z-10 my-auto"
          >
            <div className="relative bg-white rounded-3xl sm:rounded-[2rem] shadow-[0_25px_70px_rgba(0,0,0,0.35)] overflow-hidden border border-slate-100 flex flex-col">
              
              {/* TOP HEADER */}
              <div className="relative px-5 py-3.5 sm:px-6 sm:py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-600 to-orange-500 p-[2px] shadow-xs shrink-0">
                    <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-primary-600" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-tight">
                      Algeria Job Summit 2027
                    </h2>
                    <p className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5 mt-0.5">
                      <span>10 – 12 Janvier 2027</span>
                      <span>•</span>
                      <span className="text-slate-700 font-semibold">Centre des Conventions (CCO) Oran</span>
                    </p>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white hover:bg-slate-200 active:scale-90 text-slate-600 transition-all shadow-xs border border-slate-200/60 cursor-pointer shrink-0"
                  aria-label="Fermer la fenêtre"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* TITLE PROMPT */}
              <div className="pt-4 pb-1 px-5 sm:px-8 text-center">
                <h3 className="text-base sm:text-xl font-black text-slate-900 tracking-tight">
                  Choisissez votre profil
                </h3>
              </div>

              {/* TWO CARDS (BLUE VS ORANGE) */}
              <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 relative">
                
                {/* ══════════════════════════════════════════════════════ */}
                {/* 1. VISITEUR (BLUE)                                     */}
                {/* ══════════════════════════════════════════════════════ */}
                <div className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 bg-gradient-to-b from-blue-50/90 via-sky-50/40 to-white border-2 border-blue-500/40 hover:border-blue-500 transition-all flex flex-col justify-between shadow-xs hover:shadow-md group">
                  <div>
                    {/* Header Tag */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-600 text-white shadow-xs">
                        <Ticket className="w-3.5 h-3.5" />
                        Visiteur
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                        100% Gratuit
                      </span>
                    </div>

                    {/* Title & Who is it for */}
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mb-1">
                      Candidats & Visiteurs
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium mb-4 leading-relaxed">
                      Trouvez un emploi ou stage et rencontrez directement +100 recruteurs.
                    </p>

                    {/* Quick highlights */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Accès libre 3 jours
                      </span>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Entretiens directs
                      </span>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Ateliers CV
                      </span>
                    </div>
                  </div>

                  {/* Button */}
                  <Link
                    to="/register/visitor"
                    onClick={handleClose}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 via-primary-600 to-sky-600 hover:from-blue-700 hover:to-sky-700 shadow-md shadow-blue-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <span>Obtenir mon Badge Visiteur</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* ══════════════════════════════════════════════════════ */}
                {/* 2. EXPOSANT (ORANGE)                                   */}
                {/* ══════════════════════════════════════════════════════ */}
                <div className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-6 bg-gradient-to-b from-orange-50/90 via-amber-50/40 to-white border-2 border-orange-500/40 hover:border-orange-500 transition-all flex flex-col justify-between shadow-xs hover:shadow-md group">
                  <div>
                    {/* Header Tag */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-orange-500 text-white shadow-xs">
                        <Building2 className="w-3.5 h-3.5" />
                        Exposant
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
                        Stand & B2B
                      </span>
                    </div>

                    {/* Title & Who is it for */}
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mb-1">
                      Entreprises & Exposants
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium mb-4 leading-relaxed">
                      Réservez votre stand d'exposition au CCO et recrutez +10 000 talents qualifiés.
                    </p>

                    {/* Quick highlights */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      <span className="text-[11px] font-bold text-orange-800 bg-orange-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Stand réservé au CCO
                      </span>
                      <span className="text-[11px] font-bold text-orange-800 bg-orange-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Recrutement direct
                      </span>
                      <span className="text-[11px] font-bold text-orange-800 bg-orange-100/70 px-2.5 py-1 rounded-lg">
                        ✓ Espace VIP B2B
                      </span>
                    </div>
                  </div>

                  {/* Button */}
                  <Link
                    to="/register/exhibitor"
                    onClick={handleClose}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-black text-sm sm:text-base text-white bg-gradient-to-r from-orange-500 via-secondary-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 shadow-md shadow-orange-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <span>Réserver un Stand Exposant</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </div>

              {/* FOOTER */}
              <div className="px-5 py-2.5 bg-slate-50 border-t border-slate-100 text-center">
                <p className="text-[11px] text-slate-500 font-medium">
                  📍 CCO Oran — 10, 11 et 12 Janvier 2027
                </p>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PopupModal;
