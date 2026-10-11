import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, QrCode, Ticket, ArrowRight, CalendarDays, MapPin, Sparkles } from 'lucide-react';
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
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-md cursor-pointer"
            aria-label="Fermer la fenêtre modale"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", duration: 0.6, bounce: 0.25 }}
            className="relative w-full max-w-4xl z-10 my-auto py-2"
          >
            {/* The Ticket Container */}
            <div className="relative bg-white rounded-2xl sm:rounded-[2rem] shadow-[0_20px_70px_rgba(0,0,0,0.35)] overflow-hidden max-h-[90dvh] sm:max-h-[88vh] md:max-h-none flex flex-col md:flex-row border border-slate-100">
              
              {/* Close Button - Pinned at top-right inside the ticket so it is ALWAYS visible and clickable on any screen */}
              <button
                onClick={handleClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-50 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-slate-900/10 hover:bg-slate-900/20 active:scale-90 text-slate-800 backdrop-blur-md transition-all shadow-sm border border-slate-200/60 focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Fermer la fenêtre"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              {/* Decorative Glow inside ticket */}
              <div className="absolute inset-0 pointer-events-none opacity-30 overflow-hidden">
                <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-[80px] animate-blob"></div>
                <div className="absolute top-32 -right-32 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-32 left-1/2 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-[80px] animate-blob animation-delay-4000"></div>
              </div>

              {/* Scrollable container on mobile */}
              <div className="flex flex-col md:flex-row w-full overflow-y-auto md:overflow-visible">
                
                {/* LEFT SIDE: Content & CTA */}
                <div className="flex-[1.6] p-5 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-between relative z-10">
                  <div>
                    {/* Event Tag */}
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <span className="h-[2px] w-6 bg-primary-600 rounded-full"></span>
                      <span className="text-primary-700 font-extrabold tracking-[0.2em] uppercase text-[11px] sm:text-xs flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-primary-500 animate-pulse" />
                        Événement Officiel
                      </span>
                    </div>
                    
                    {/* Title */}
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1] mb-2 sm:mb-3">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-yellow-500">
                        Algeria Job Summit
                      </span>
                    </h2>
                    
                    {/* Description */}
                    <p className="text-sm sm:text-base md:text-lg text-slate-600 font-medium max-w-lg leading-relaxed mb-5 sm:mb-6">
                      Le plus grand carrefour professionnel d'Algérie.<br className="hidden sm:block" />
                      <strong className="text-slate-900 font-bold">Boostez votre carrière</strong> et rencontrez directement les meilleurs recruteurs.
                    </p>
                  </div>

                  {/* CTA Button */}
                  <div className="my-2">
                    <Link
                      to="/register/visitor"
                      onClick={handleClose}
                      className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white bg-slate-950 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_10px_30px_rgba(33,150,200,0.35)] shadow-md"
                    >
                      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary-600 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      <Ticket className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform shrink-0" />
                      <span className="relative z-10 text-center font-extrabold">Obtenir mon Badge Gratuit</span>
                      <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform shrink-0" />
                    </Link>
                  </div>

                  {/* Event Meta Details */}
                  <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:gap-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                        <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">10 – 12 Janvier 2027</p>
                        <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Oran, Algérie</p>
                      </div>
                    </div>

                    <a 
                      href="https://maps.google.com/?q=Centre+des+Conventions+d'Oran"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group hover:bg-slate-50 p-1.5 sm:p-2 rounded-xl transition-colors -ml-1.5"
                      title="Voir sur Google Maps"
                    >
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-yellow-100 transition-all shadow-xs">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-primary-600 transition-colors leading-tight">Centre des Conventions (CCO)</p>
                        <p className="text-[11px] sm:text-xs text-slate-500 font-medium flex items-center gap-1">
                          Oran <span className="text-[9px] sm:text-[10px] text-primary-600 bg-primary-50 px-1.5 py-0.5 rounded-full font-bold">Voir carte</span>
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* TICKET DIVIDER (Desktop Perforated Line) */}
                <div className="hidden md:flex flex-col items-center justify-between w-6 relative z-10 bg-white">
                  <div className="w-6 h-6 rounded-full bg-slate-950/70 absolute -top-3 shadow-inner blur-[0.5px]"></div>
                  <div className="w-[2px] h-full border-l-[2px] border-dashed border-slate-200 my-4"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-950/70 absolute -bottom-3 shadow-inner blur-[0.5px]"></div>
                </div>
                
                {/* TICKET DIVIDER (Mobile Perforated Line) */}
                <div className="md:hidden flex w-full items-center justify-between h-6 relative z-10 bg-white overflow-hidden my-0">
                  <div className="w-6 h-6 rounded-full bg-slate-950/70 absolute -left-3 shadow-inner blur-[0.5px]"></div>
                  <div className="w-full h-[2px] border-t-[2px] border-dashed border-slate-200 mx-5"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-950/70 absolute -right-3 shadow-inner blur-[0.5px]"></div>
                </div>

                {/* RIGHT SIDE: The Pass Preview */}
                <div className="flex-[1] bg-gradient-to-b from-slate-50 via-slate-100/80 to-slate-100 p-5 sm:p-6 md:p-8 flex flex-col items-center justify-center relative z-10 text-center border-t md:border-t-0 md:border-l border-slate-100">
                  {/* Subtle watermark */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden select-none">
                    <span className="text-8xl font-black md:rotate-90 text-slate-900">VIP</span>
                  </div>

                  <div className="bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 mb-3 sm:mb-4 relative group overflow-hidden">
                    <QrCode className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-slate-900 relative z-10" strokeWidth={1.3} />
                    {/* Scanning laser animation */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-primary-500 shadow-[0_0_8px_rgba(33,150,200,0.8)] z-20 animate-[scan_2s_linear_infinite]"></div>
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-black text-primary-700 tracking-wider mb-0.5 uppercase">
                    Pass Visiteur
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-500 tracking-[0.18em] mb-4 sm:mb-5">
                    ACCÈS GRATUIT
                  </p>
                  
                  <div className="w-full max-w-[200px] px-4 py-2.5 sm:py-3 bg-slate-950 rounded-xl text-white shadow-sm">
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Valide pour</p>
                    <p className="font-extrabold text-sm sm:text-base text-white">1 Personne</p>
                  </div>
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
