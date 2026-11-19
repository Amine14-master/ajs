import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Briefcase, ArrowRight, ExternalLink, Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';
import exhibitorsData from '../data/exhibitorsData';

const initialExhibitors = exhibitorsData;

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92, filter: 'blur(4px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.04,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  })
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
    <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-4">
      <img
        loading="lazy"
        src={logoUrl}
        alt={name}
        className="w-auto h-auto max-h-[90%] max-w-[92%] object-contain filter drop-shadow-xs transition-all duration-500 ease-out group-hover:scale-110 group-hover:drop-shadow-md"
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
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden" id="exhibitors">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/5 via-primary-500/0 to-transparent rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Animated Header */}
        <motion.div 
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm">
            <Briefcase size={16} className="text-primary-500 float-subtle" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.exhibitors.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-[1.1] mb-6">
            {t('home.exhibitors.title_1')} <span className="gradient-text-animated">{t('home.exhibitors.title_2')}</span>
          </h2>
          <p className="text-slate-500 mt-6 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            {t('home.exhibitors.desc')}
          </p>
        </motion.div>

        {/* Large, Beautiful Exhibitor Cards */}
        <motion.div 
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {displayedExhibitors.map((ex, idx) => {
            const name = ex.denomination || ex.companyName;
            return (
              <motion.div 
                key={ex.id || idx} 
                custom={idx} 
                variants={cardVariants} 
                className="w-[calc(50%-0.6rem)] sm:w-56 md:w-64 lg:w-72"
              >
                <div className="h-36 sm:h-44 md:h-48 w-full flex flex-col items-center justify-center relative group rounded-[1.75rem] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_6px_25px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(14,165,233,0.16)] hover:border-primary-400">
                  
                  {/* Subtle light sheen on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Gradient accent top line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary-500 via-sky-400 to-secondary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {ex.website ? (
                    <a 
                      href={sanitizeUrl(ex.website)} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-full h-full flex items-center justify-center relative cursor-pointer"
                      title={`${name} – Visiter le site officiel`}
                    >
                      <ExhibitorLogo ex={ex} />
                      <span className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 border border-slate-200/60 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                        <ExternalLink size={14} />
                      </span>
                      {/* Name tooltip / tag on hover */}
                      <div className="absolute bottom-2.5 inset-x-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 pointer-events-none">
                        <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold text-slate-700 bg-white/95 rounded-full border border-slate-200/80 shadow-xs truncate max-w-full">
                          {name}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <Link 
                      to="/exposants"
                      className="w-full h-full flex items-center justify-center relative cursor-pointer"
                      title={`${name} – Découvrir l'exposant`}
                    >
                      <ExhibitorLogo ex={ex} />
                      <span className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 border border-slate-200/60 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                        <ArrowRight size={14} />
                      </span>
                      {/* Name tooltip / tag on hover */}
                      <div className="absolute bottom-2.5 inset-x-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 pointer-events-none">
                        <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold text-slate-700 bg-white/95 rounded-full border border-slate-200/80 shadow-xs truncate max-w-full">
                          {name}
                        </span>
                      </div>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {limit && (
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Button as={Link} to="/exposants" variant="primary" className="inline-flex items-center gap-2 magnetic-hover shadow-[0_10px_30px_rgba(249,115,22,0.2)]">
              {t('home.exhibitors.btn')} <ArrowRight size={20} />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
