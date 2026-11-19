import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Briefcase, ArrowRight, ArrowUpRight, ChevronRight, Building2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';
import exhibitorsData from '../data/exhibitorsData';

const initialExhibitors = exhibitorsData;

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.94, filter: 'blur(4px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.05,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

const getShortSector = (ex) => {
  const name = (ex.companyName || ex.denomination || '').toLowerCase();
  if (name.includes('djezzy')) return 'Télécom';
  if (name.includes('techno')) return 'Papeterie';
  if (name.includes('géant') || name.includes('geant')) return 'Électronique';
  if (name.includes('sophal')) return 'Pharmacie';
  if (name.includes('kids') || name.includes('mailyss')) return 'Petite Enfance';
  if (name.includes('come')) return 'Services';
  if (name.includes('ifact') || name.includes('itact')) return 'Formation';
  return 'Exposant';
};

function ExhibitorLogo({ ex }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = ex.denomination || ex.companyName;
  const rawLogo = ex.logo || ex.logo_url;
  const logoUrl = rawLogo ? getOptimizedCloudinaryUrl(rawLogo, { width: 500, quality: 'auto' }) : '';

  if (!logoUrl || imgFailed) {
    const initials = (name || 'EX')
      .split(' ')
      .map(w => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="flex flex-col items-center justify-center p-3 text-center w-full h-full">
        <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center font-black text-base mb-2 shadow-xs">
          {initials || <Building2 size={22} />}
        </div>
        <span className="font-extrabold text-slate-800 text-center text-xs sm:text-sm line-clamp-2 leading-tight group-hover:text-primary-600 transition-colors duration-300">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <img
        loading="lazy"
        src={logoUrl}
        alt={name}
        className="max-h-20 sm:max-h-24 md:max-h-28 w-auto max-w-[88%] object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] group-hover:scale-110 group-hover:drop-shadow-[0_8px_20px_rgba(14,165,233,0.18)] transition-all duration-500 ease-out"
        onError={() => setImgFailed(true)}
      />
    </div>
  );
}

export default function Exhibitors({ limit }) {
  const { t } = useTranslation();
  const [exhibitors, setExhibitors] = useState(initialExhibitors);

  useEffect(() => {
    const exhibitorsRef = ref(db, 'exhibitors');
    const unsubscribe = onValue(exhibitorsRef, (snapshot) => {
      try {
        const fetchedExhibitors = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            const val = childSnapshot.val();
            if (val.status === 'approved') {
              fetchedExhibitors.push({ id: childSnapshot.key, ...val });
            }
          });
        }

        if (fetchedExhibitors.length > 0) {
          fetchedExhibitors.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

          const map = new Map();
          initialExhibitors.forEach(ex => {
            const key = (ex.companyName || ex.denomination || '').toLowerCase().trim();
            if (key) map.set(key, ex);
          });

          fetchedExhibitors.forEach(ex => {
            const key = (ex.companyName || ex.denomination || '').toLowerCase().trim();
            if (key) {
              const existing = map.get(key) || {};
              const merged = { ...existing, ...ex };
              merged.logo = ex.logo || ex.logo_url || existing.logo;
              merged.logo_url = ex.logo_url || ex.logo || existing.logo_url;
              map.set(key, merged);
            }
          });

          const dynamicNew = fetchedExhibitors.filter(ex => {
            const key = (ex.companyName || ex.denomination || '').toLowerCase().trim();
            return !initialExhibitors.some(init => (init.companyName || init.denomination || '').toLowerCase().trim() === key);
          });
          
          const existingMerged = Array.from(map.values()).filter(ex => !dynamicNew.some(dn => (dn.companyName || dn.denomination || '').toLowerCase().trim() === (ex.companyName || ex.denomination || '').toLowerCase().trim()));
          
          setExhibitors([...dynamicNew, ...existingMerged]);
        }
      } catch (error) {
        console.error("Error processing exhibitors:", error);
      }
    }, (error) => {
      console.error("Error fetching exhibitors:", error);
    });

    return () => unsubscribe();
  }, []);

  const displayedExhibitors = limit ? exhibitors.slice(0, limit) : exhibitors;

  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden" id="exhibitors">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-sky-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Animated Header */}
        <motion.div 
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/20 rounded-full mb-6 backdrop-blur-sm shadow-xs">
            <Briefcase size={16} className="text-primary-600 float-subtle" />
            <span className="text-primary-700 font-extrabold text-sm uppercase tracking-wider">{t('home.exhibitors.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight">
            {t('home.exhibitors.title_1')} <span className="gradient-text-animated">{t('home.exhibitors.title_2')}</span>
          </h2>
          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-medium">
            {t('home.exhibitors.desc')}
          </p>
        </motion.div>

        {/* 4-Column Grid with Luxury Double-Border Exhibitor Cards */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-7 max-w-7xl mx-auto relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {displayedExhibitors.map((ex, idx) => {
            const name = ex.denomination || ex.companyName;
            const sector = getShortSector(ex);
            const CardContent = (
              <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-white via-white/98 to-slate-50/90 p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,1)]">
                {/* Top Glowing Neon Accent Bar */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 group-hover:w-3/5 h-1 rounded-b-full bg-gradient-to-r from-primary-500 via-sky-400 to-amber-500 transition-all duration-500 opacity-60 group-hover:opacity-100 shadow-xs shadow-primary-500/40" />

                {/* Glossy top lighting reflection */}
                <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/90 via-white/30 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Top Bar: Sector Tag + Action Arrow */}
                <div className="relative z-10 w-full flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100/90 group-hover:bg-primary-50 border border-slate-200/70 group-hover:border-primary-200/80 transition-colors duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-600 group-hover:text-primary-700 transition-colors duration-300">
                      {sector}
                    </span>
                  </div>

                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 group-hover:bg-primary-600 text-slate-400 group-hover:text-white border border-slate-200/70 group-hover:border-primary-600 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110">
                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>

                {/* Middle: Prominent Logo Centerpiece */}
                <div className="relative z-10 flex-1 w-full min-h-[96px] sm:min-h-[105px] md:min-h-[115px] flex items-center justify-center py-2 px-3 my-1">
                  <ExhibitorLogo ex={ex} />
                </div>

                {/* Bottom Bar: Brand Name & Action */}
                <div className="relative z-10 w-full pt-2.5 border-t border-slate-100/90 flex items-center justify-between gap-2">
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 tracking-tight truncate group-hover:text-primary-600 transition-colors duration-300">
                    {name}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 group-hover:text-primary-600 flex items-center gap-0.5 shrink-0 transition-colors duration-300">
                    Visiter <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            );

            return (
              <motion.div 
                key={ex.id || idx} 
                custom={idx} 
                variants={cardVariants} 
                className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.35rem)] h-48 sm:h-52 md:h-56 group relative cursor-pointer"
              >
                {/* Backlight Ambient Glow */}
                <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r from-primary-500/25 via-sky-400/20 to-amber-500/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

                {/* Outer Double-Border Shell */}
                <div className="h-full w-full p-[1.5px] rounded-[2rem] bg-gradient-to-b from-slate-200/90 via-slate-100 to-slate-200/60 group-hover:from-primary-500 group-hover:via-sky-400 group-hover:to-amber-400 transition-all duration-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-[0_20px_45px_-10px_rgba(14,165,233,0.25)] group-hover:-translate-y-2">
                  {ex.website ? (
                    <a 
                      href={sanitizeUrl(ex.website)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="block w-full h-full"
                      title={`${name} – Visiter le site officiel`}
                    >
                      {CardContent}
                    </a>
                  ) : (
                    <Link 
                      to="/exposants"
                      className="block w-full h-full"
                      title={`${name} – Découvrir l'exposant`}
                    >
                      {CardContent}
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {limit && (
          <motion.div 
            className="text-center mt-16 md:mt-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Button as={Link} to="/exposants" variant="primary" className="inline-flex items-center gap-2 magnetic-hover shadow-[0_10px_30px_rgba(249,115,22,0.25)] text-base px-8 py-4">
              {t('home.exhibitors.btn')} <ArrowRight size={20} />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
