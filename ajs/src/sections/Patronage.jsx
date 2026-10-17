import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Award, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { sanitizeUrl } from '../utils/sanitizeUrl';

gsap.registerPlugin(ScrollTrigger);

const patrons = [];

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
        stagger: 0.3,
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
    <section ref={sectionRef} className="py-24 relative bg-gradient-to-b from-white to-slate-50 overflow-hidden">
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
            <Award size={16} className="text-primary-500" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.patronage.tag', 'Patronage')}</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-slate-700 uppercase tracking-wider leading-tight">
            {t('home.patronage.title_1', 'Sous le haut patronage de')}
          </h2>
          <div className="patronage-line h-px bg-gradient-to-r from-transparent via-primary-300 to-transparent mt-8 w-full max-w-md mx-auto" />
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24">
          {patrons.map((patron, idx) => (
            <div key={idx} className="patron-logo group relative">
              {patron.website ? (
                <a href={sanitizeUrl(patron.website)} target="_blank" rel="noopener noreferrer" className="block">
                  <div className="relative w-64 md:w-80 h-44 flex items-center justify-center p-4 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)] transition-all duration-500 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] group-hover:-translate-y-2">
                    {/* Gradient top accent */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-3xl" />
                    <img loading="lazy" 
                      src={patron.logo} 
                      alt={patron.name} 
                      className="max-h-full max-w-full object-contain filter drop-shadow-sm group-hover:drop-shadow-xl transition-all duration-500 group-hover:scale-105" 
                    />
                  </div>
                </a>
              ) : (
                <div className="relative w-64 md:w-80 h-44 flex items-center justify-center p-4 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
                  <img loading="lazy" 
                    src={patron.logo} 
                    alt={patron.name} 
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm transition-all duration-500" 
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
