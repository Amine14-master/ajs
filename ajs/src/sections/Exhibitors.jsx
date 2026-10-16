import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Briefcase, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, query, orderByChild, equalTo, get } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';

// Hardcoded sample exhibitors
const initialExhibitors = [];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9, filter: 'blur(4px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.05,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function Exhibitors({ limit }) {
  const { t } = useTranslation();
  const [exhibitors, setExhibitors] = useState(initialExhibitors);

  useEffect(() => {
    const fetchExhibitors = async () => {
      try {
        const snapshot = await get(ref(db, 'exhibitors'));
        
        const fetchedExhibitors = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            const val = childSnapshot.val();
            if (val.status === 'approved') {
              fetchedExhibitors.push(val);
            }
          });
        }

        if (fetchedExhibitors.length > 0) {
          const combined = [...fetchedExhibitors, ...initialExhibitors];
          const unique = Array.from(
            new Map(
              combined.map(ex => [ex.companyName || ex.denomination, ex])
            ).values()
          );
          setExhibitors(unique);
        }
      } catch (error) {
        console.error("Error fetching exhibitors:", error);
      }
    };

    fetchExhibitors();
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

        {/* Staggered Grid/Flex */}
        <motion.div 
          className={limit ? "grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 relative z-10" : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 relative z-10"}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {displayedExhibitors.map((ex, idx) => (
            <motion.div key={idx} custom={idx} variants={cardVariants} className={limit ? "w-full sm:w-44 md:w-52" : ""}>
              <div className="shimmer-card h-28 sm:h-32 md:h-36 flex flex-col items-center justify-center p-3 sm:p-5 group rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(249,115,22,0.1)] hover:border-primary-500/20 relative">
                
                {/* Hover gradient border bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-accent-orange opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {ex.website ? (
                  <a href={sanitizeUrl(ex.website)} target="_blank" rel="noopener noreferrer" className="w-full h-full flex items-center justify-center">
                    {ex.logo ? (
                      <img loading="lazy" src={ex.logo} alt={ex.denomination || ex.companyName} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="font-bold text-slate-500 text-center text-sm group-hover:text-primary-600 transition-colors duration-300">{ex.denomination || ex.companyName}</span>
                    )}
                  </a>
                ) : (
                  ex.logo ? (
                    <img loading="lazy" src={ex.logo} alt={ex.denomination || ex.companyName} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <span className="font-bold text-slate-500 text-center text-sm group-hover:text-primary-600 transition-colors duration-300">{ex.denomination || ex.companyName}</span>
                  )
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
