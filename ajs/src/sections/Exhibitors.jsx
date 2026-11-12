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
  const logoUrl = rawLogo ? getOptimizedCloudinaryUrl(rawLogo, { width: 360, quality: 'auto' }) : '';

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
        <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-black text-sm mb-1.5 shadow-xs">
          {initials || <Building2 size={18} />}
        </div>
        <span className="font-extrabold text-slate-700 text-center text-xs line-clamp-2 leading-tight group-hover:text-primary-600 transition-colors duration-300">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-3 md:p-4">
      <img
        loading="lazy"
        src={logoUrl}
        alt={name}
        className="max-h-[80%] max-w-[85%] object-contain drop-shadow-xs transition-all duration-500 ease-out group-hover:scale-110 group-hover:drop-shadow-md"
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
          // Sort so recently updated/added exhibitors appear first
          fetchedExhibitors.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

          const map = new Map();
          // 1. Initial base catalog
          initialExhibitors.forEach(ex => {
            const key = (ex.companyName || ex.denomination || '').toLowerCase().trim();
            if (key) map.set(key, ex);
          });

          // 2. Overwrite with live database data (Cloudinary URLs, websites, updates)
          fetchedExhibitors.forEach(ex => {
            const key = (ex.companyName || ex.denomination || '').toLowerCase().trim();
            if (key) {
              const existing = map.get(key) || {};
              const merged = { ...existing, ...ex };
              // Ensure logo is picked up
              merged.logo = ex.logo || ex.logo_url || existing.logo;
              merged.logo_url = ex.logo_url || ex.logo || existing.logo_url;
              map.set(key, merged);
            }
          });

          // 3. Dynamic new exhibitors that were added through admin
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

        {/* Staggered Grid with High-End Glass Cards */}
        <motion.div 
          className={limit ? "grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 md:gap-5 relative z-10" : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-5 relative z-10"}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {displayedExhibitors.map((ex, idx) => (
            <motion.div key={ex.id || idx} custom={idx} variants={cardVariants} className={limit ? "w-full sm:w-44 md:w-52" : ""}>
              <div className="h-32 sm:h-36 md:h-40 flex flex-col items-center justify-center p-3 sm:p-4 group rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(14,165,233,0.12)] hover:border-primary-500/30 relative">
                
                {/* Subtle light sheen */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Hover gradient border bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {ex.website ? (
                  <a 
                    href={sanitizeUrl(ex.website)} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full h-full flex items-center justify-center relative cursor-pointer"
                    title={`${ex.denomination || ex.companyName} – Visiter le site officiel`}
                  >
                    <ExhibitorLogo ex={ex} />
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-100/90 text-slate-500 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                      <ExternalLink size={12} />
                    </span>
                  </a>
                ) : (
                  <Link 
                    to="/exposants"
                    className="w-full h-full flex items-center justify-center relative cursor-pointer"
                    title={`${ex.denomination || ex.companyName} – Découvrir l'exposant`}
                  >
                    <ExhibitorLogo ex={ex} />
                    <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-slate-100/90 text-slate-500 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                      <ArrowRight size={12} />
                    </span>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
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
