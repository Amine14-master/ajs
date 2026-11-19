import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Handshake, ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { sanitizeUrl } from '../utils/sanitizeUrl';

gsap.registerPlugin(ScrollTrigger);

const patrons = [
  {
    shortName: "CREA",
    name: "CREA - Conseil du Renouveau Économique Algérien",
    tag: "Partenaire Stratégique",
    logo: "/assets/images/partenaires/crea.jpg",
    website: "https://crea.dz"
  },
  {
    shortName: "AHK Algérie",
    name: "AHK Algérie - Chambre Algéro-Allemande d'Industrie et de Commerce",
    tag: "Chambre Internationale",
    logo: "/assets/images/partenaires/ahk.jpg",
    website: "https://algerien.ahk.de"
  },
  {
    shortName: "EmploiPartner",
    name: "EmploiPartner - Solutions RH & Recrutement",
    tag: "Partenaire Emploi & RH",
    logo: "/assets/images/partenaires/emploipartner.jpg",
    website: "https://www.emploipartner.com"
  }
];

export default function Patronage() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const logoElements = sectionRef.current.querySelectorAll('.patron-logo');
    if (logoElements && logoElements.length > 0) {
      gsap.from(logoElements, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        scale: 0.9,
        filter: 'blur(6px)',
        duration: 1,
        stagger: 0.25,
        ease: 'power3.out'
      });
    }
    
    const lineElement = sectionRef.current.querySelector('.patronage-line');
    if (lineElement) {
      gsap.from(lineElement, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        width: 0,
        duration: 1.5,
        ease: 'power3.inOut'
      });
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-20 md:py-24 relative bg-gradient-to-b from-white to-slate-50 overflow-hidden" id="partenaires">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-50/50 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-15 pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm">
            <Handshake size={16} className="text-primary-500" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">
              {t('home.patronage.tag', 'Partenaires Officiels')}
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-800 uppercase tracking-wider leading-tight max-w-3xl">
            {t('home.patronage.title_1', 'Partenaires institutionnels de l’édition 2027')}
          </h2>
          <div className="patronage-line h-px bg-gradient-to-r from-transparent via-primary-300 to-transparent mt-8 w-full max-w-md mx-auto" />
        </motion.div>

        {/* Partenaires Logos Grid */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-7 md:gap-8 flex-wrap max-w-6xl mx-auto">
          {patrons.map((patron, idx) => {
            const CardBody = (
              <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-white via-white/98 to-slate-50/90 p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,1)]">
                {/* Top Glowing Neon Accent Bar */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 group-hover:w-3/5 h-1 rounded-b-full bg-gradient-to-r from-primary-500 via-sky-400 to-amber-500 transition-all duration-500 opacity-60 group-hover:opacity-100 shadow-xs shadow-primary-500/40" />

                {/* Glossy top lighting reflection */}
                <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/90 via-white/30 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Top Bar: Partner Badge + Action Icon */}
                <div className="relative z-10 w-full flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 group-hover:bg-primary-50 border border-slate-200/70 group-hover:border-primary-200/80 transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 group-hover:text-primary-700 transition-colors duration-300">
                      {patron.tag}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-slate-100/90 group-hover:bg-primary-600 text-slate-400 group-hover:text-white border border-slate-200/70 group-hover:border-primary-600 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110">
                    <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>

                {/* Middle: Prominent Logo Centerpiece */}
                <div className="relative z-10 flex-1 w-full min-h-[100px] sm:min-h-[115px] flex items-center justify-center py-2 px-3 my-1">
                  <img 
                    loading="lazy" 
                    src={patron.logo} 
                    alt={patron.name} 
                    className="max-h-24 sm:max-h-28 md:max-h-32 w-auto max-w-[88%] object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] group-hover:scale-110 group-hover:drop-shadow-[0_8px_20px_rgba(14,165,233,0.18)] transition-all duration-500 ease-out" 
                  />
                </div>

                {/* Bottom Bar: Title & Visit Link */}
                <div className="relative z-10 w-full pt-2.5 border-t border-slate-100/90 flex items-center justify-between gap-2">
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 tracking-tight truncate group-hover:text-primary-600 transition-colors duration-300">
                    {patron.shortName}
                  </span>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-primary-600 flex items-center gap-0.5 shrink-0 transition-colors duration-300">
                    Site officiel <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            );

            return (
              <div key={idx} className="patron-logo w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm h-52 sm:h-56 md:h-60 group relative cursor-pointer">
                {/* Backlight Ambient Glow */}
                <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r from-primary-500/25 via-sky-400/20 to-amber-500/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

                {/* Outer Double-Border Shell */}
                <div className="h-full w-full p-[1.5px] rounded-[2rem] bg-gradient-to-b from-slate-200/90 via-slate-100 to-slate-200/60 group-hover:from-primary-500 group-hover:via-sky-400 group-hover:to-amber-400 transition-all duration-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-[0_22px_45px_-10px_rgba(14,165,233,0.25)] group-hover:-translate-y-2">
                  {patron.website ? (
                    <a 
                      href={sanitizeUrl(patron.website)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="block w-full h-full"
                      title={`${patron.name} – Visiter le site officiel`}
                    >
                      {CardBody}
                    </a>
                  ) : (
                    <div className="w-full h-full">
                      {CardBody}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
