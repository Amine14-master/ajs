import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Handshake, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { sanitizeUrl } from '../utils/sanitizeUrl';

gsap.registerPlugin(ScrollTrigger);

const patrons = [
  {
    name: "CREA - Conseil du Renouveau Économique Algérien",
    logo: "/assets/images/partenaires/crea.jpg",
    website: "https://crea.dz"
  },
  {
    name: "AHK Algérie - Chambre Algéro-Allemande d'Industrie et de Commerce",
    logo: "/assets/images/partenaires/ahk.jpg",
    website: "https://algerien.ahk.de"
  },
  {
    name: "EmploiPartner",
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
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-10 flex-wrap">
          {patrons.map((patron, idx) => (
            <div key={idx} className="patron-logo group relative w-full sm:w-auto">
              {patron.website ? (
                <a 
                  href={sanitizeUrl(patron.website)} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block cursor-pointer"
                  title={`${patron.name} – Visiter le site officiel`}
                >
                  <div className="relative w-full sm:w-80 md:w-88 h-40 sm:h-44 md:h-48 flex items-center justify-center p-6 bg-white/95 backdrop-blur-xl rounded-[1.75rem] border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 group-hover:shadow-[0_22px_50px_rgba(14,165,233,0.15)] group-hover:-translate-y-2 group-hover:border-primary-400 overflow-hidden">
                    {/* Gradient top accent on hover */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-500 via-secondary-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <img 
                      loading="lazy" 
                      src={patron.logo} 
                      alt={patron.name} 
                      className="max-h-[88%] max-w-[88%] object-contain filter drop-shadow-xs group-hover:scale-108 transition-all duration-500" 
                    />
                    
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100/90 text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 border border-slate-200/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 shadow-xs">
                      <ExternalLink size={14} />
                    </span>
                  </div>
                </a>
              ) : (
                <div className="relative w-full sm:w-80 md:w-88 h-40 sm:h-44 md:h-48 flex items-center justify-center p-6 bg-white/95 backdrop-blur-xl rounded-[1.75rem] border border-slate-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
                  <img 
                    loading="lazy" 
                    src={patron.logo} 
                    alt={patron.name} 
                    className="max-h-[88%] max-w-[88%] object-contain filter drop-shadow-xs transition-all duration-500" 
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
