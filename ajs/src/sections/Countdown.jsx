import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Timer, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Countdown() {
  const { t } = useTranslation();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const targetDate = new Date('2027-01-10T09:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000)
        });
      } else {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sectionRef.current) return;
      const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width - 0.5) * 2;
      const y = ((e.clientY - top) / height - 0.5) * 2;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const timeUnits = [
    { label: t('home.countdown.days', 'Jours'), value: timeLeft.days, color: 'from-primary-600 to-primary-500', textColor: 'text-primary-600' },
    { label: t('home.countdown.hours', 'Heures'), value: timeLeft.hours, color: 'from-primary-500 to-sky-500', textColor: 'text-sky-600' },
    { label: t('home.countdown.minutes', 'Minutes'), value: timeLeft.minutes, color: 'from-secondary-500 to-amber-500', textColor: 'text-amber-600' },
    { label: t('home.countdown.seconds', 'Secondes'), value: timeLeft.seconds, color: 'from-amber-500 to-orange-600', textColor: 'text-orange-600' }
  ];

  return (
    <section ref={sectionRef} className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-sky-50/60 via-white to-slate-50 border-y border-sky-100">
      {/* Animated subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ x: mousePos.x * 40, y: mousePos.y * 40 }}
          transition={{ type: 'spring', stiffness: 30, damping: 20 }}
          className="absolute top-0 left-[15%] w-[500px] h-[500px] bg-primary-400/10 rounded-full blur-[120px]"
        />
        <motion.div 
          animate={{ x: mousePos.x * -40, y: mousePos.y * -40 }}
          transition={{ type: 'spring', stiffness: 30, damping: 20 }}
          className="absolute bottom-0 right-[15%] w-[500px] h-[500px] bg-secondary-400/10 rounded-full blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
        
        {/* Category Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary-50 border border-secondary-200/80 rounded-full mb-6 shadow-xs"
        >
          <Timer size={16} className="text-secondary-500" />
          <span className="text-xs font-extrabold text-secondary-700 uppercase tracking-wider">{t('home.countdown.tag', 'Compte à Rebours Officiel')}</span>
        </motion.div>

        {/* Section Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-slate-900 mb-14 tracking-tight leading-tight"
        >
          {t('home.countdown.title_prefix', 'Oran se prépare à accueillir la')}{' '}
          <span className="bg-gradient-to-r from-secondary-500 via-amber-500 to-primary-600 bg-clip-text text-transparent">
            {t('home.countdown.title_highlight', '21ᵉ édition')}
          </span>
        </motion.h2>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 mb-10 sm:mb-14">
          {timeUnits.map((unit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="relative"
            >
              <div className="relative p-4 sm:p-7 flex flex-col items-center justify-center h-full bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md sm:shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
                {/* Gradient top bar indicator */}
                <div className={`absolute top-0 left-0 right-0 h-1 sm:h-1.5 bg-gradient-to-r ${unit.color}`} />
                
                {/* Number Display */}
                <div className="relative z-10">
                  <AnimatePresence mode="popLayout">
                    <motion.span 
                      key={unit.value}
                      initial={{ y: -15, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 15, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`text-4xl sm:text-5xl md:text-6xl font-black font-mono tracking-tight bg-gradient-to-br ${unit.color} bg-clip-text text-transparent block`}
                    >
                      {String(unit.value).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                
                <span className="text-slate-500 font-extrabold uppercase tracking-widest text-[11px] sm:text-xs mt-2 sm:mt-3">
                  {unit.label}
                </span>
                
                {/* Subtle Watermark */}
                <div className="absolute -bottom-3 -right-2 text-[50px] sm:text-[70px] font-black text-slate-100/80 leading-none pointer-events-none select-none z-0">
                  {String(unit.value).padStart(2, '0')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Event Date Line */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-sm sm:text-base md:text-lg font-extrabold text-slate-800 mb-8 sm:mb-12 flex items-center justify-center gap-2 sm:gap-3"
        >
          <span className="w-8 sm:w-12 h-0.5 bg-gradient-to-r from-transparent to-slate-300 hidden sm:block" />
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-xs sm:text-sm">
            <Zap size={16} className="text-secondary-500" />
            <span>10, 11 et 12 janvier 2027 · 09:00</span>
          </span>
          <span className="w-8 sm:w-12 h-0.5 bg-gradient-to-l from-transparent to-slate-300 hidden sm:block" />
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 max-w-xl mx-auto"
        >
          <Link 
            to="/sponsors" 
            className="w-full sm:w-auto bg-gradient-to-r from-secondary-500 via-secondary-600 to-amber-500 text-white font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs md:text-sm uppercase tracking-wider shadow-lg shadow-secondary-500/30 hover:shadow-xl hover:scale-105 transition-all text-center"
          >
            {t('home.countdown.btn_sponsor', 'Devenir Sponsor')}
          </Link>
          <Link 
            to="/exposants" 
            className="w-full sm:w-auto bg-slate-900 text-white font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs md:text-sm uppercase tracking-wider shadow-md hover:bg-slate-800 hover:scale-105 transition-all text-center"
          >
            {t('home.countdown.btn_exhibitor', 'Devenir Exposant')}
          </Link>
          <Link 
            to="/register/visitor" 
            className="w-full sm:w-auto bg-white border-2 border-primary-500 text-primary-600 hover:bg-primary-50 font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-xs md:text-sm uppercase tracking-wider shadow-xs hover:scale-105 transition-all text-center"
          >
            {t('home.countdown.btn_visitor', 'Badge Visiteur')}
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
