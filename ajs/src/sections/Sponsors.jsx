import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Trophy, ArrowRight, Sparkles, Award } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, query, orderByChild, equalTo, get } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';

// Hardcoded sample sponsors
const initialSponsors = [];

const tierConfig = {
  Platinum: { gradient: 'from-indigo-500 via-purple-500 to-pink-500', bg: 'bg-gradient-to-br from-indigo-50 to-purple-50', shadow: 'shadow-indigo-500/10' },
  Gold: { gradient: 'from-yellow-400 via-amber-400 to-orange-400', bg: 'bg-gradient-to-br from-yellow-50 to-amber-50', shadow: 'shadow-yellow-500/10' },
  Silver: { gradient: 'from-slate-400 via-gray-400 to-slate-500', bg: 'bg-gradient-to-br from-slate-50 to-gray-50', shadow: 'shadow-slate-500/10' }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9, filter: 'blur(4px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.07,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function Sponsors({ limit }) {
  const { t } = useTranslation();
  const [sponsors, setSponsors] = useState(initialSponsors);

  useEffect(() => {
    const fetchSponsors = async () => {
      try {
        const snapshot = await get(ref(db, 'sponsors'));
        
        const fetchedSponsors = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            const val = childSnapshot.val();
            if (val.status === 'approved') {
              fetchedSponsors.push(val);
            }
          });
        }

        if (fetchedSponsors.length > 0) {
          const combined = [...fetchedSponsors, ...initialSponsors];
          const unique = Array.from(
            new Map(
              combined.map(sp => [sp.companyName || sp.denomination, sp])
            ).values()
          );
          setSponsors(unique);
        }
      } catch (error) {
        console.error("Error fetching sponsors:", error);
      }
    };

    fetchSponsors();
  }, []);

  const displayedSponsors = limit ? sponsors.slice(0, limit) : sponsors;

  return (
    <section className="py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden" id="sponsors">
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-orange/8 border border-accent-orange/15 rounded-full mb-6 backdrop-blur-sm">
            <Award size={16} className="text-accent-orange" />
            <span className="text-accent-orange font-bold text-sm uppercase tracking-wider">{t('home.sponsors.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-main leading-[1.1] mb-4">
            {t('home.sponsors.title_1')} <span className="gradient-text-animated">{t('home.sponsors.title_2')}</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            {t('home.sponsors.desc')}
          </p>
        </motion.div>

        {/* Staggered sponsor cards */}
        <motion.div 
          className="flex flex-wrap justify-center gap-3 sm:gap-5 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {displayedSponsors.map((sponsor, idx) => {
            const tier = tierConfig[sponsor.tier] || tierConfig.Silver;
            return (
              <motion.div key={idx} custom={idx} variants={cardVariants} className="w-[calc(50%-0.4rem)] sm:w-52">
                <div className={`shimmer-card w-full h-32 sm:h-40 flex flex-col items-center justify-center p-3 sm:p-5 relative group rounded-2xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)]`}>
                  {/* Gradient accent top */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {sponsor.website ? (
                    <a href={sanitizeUrl(sponsor.website)} target="_blank" rel="noopener noreferrer" className="w-full h-full flex items-center justify-center p-2">
                      {sponsor.logo ? (
                        <img loading="lazy" src={sponsor.logo} alt={sponsor.denomination || sponsor.companyName} className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <span className="font-bold text-text-muted text-center group-hover:text-accent-orange transition-colors duration-300">{sponsor.denomination || sponsor.companyName}</span>
                      )}
                    </a>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2">
                      {sponsor.logo ? (
                        <img loading="lazy" src={sponsor.logo} alt={sponsor.denomination || sponsor.companyName} className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <span className="font-bold text-text-muted text-center group-hover:text-accent-orange transition-colors duration-300">{sponsor.denomination || sponsor.companyName}</span>
                      )}
                    </div>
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
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Button as={Link} to="/exposants" variant="primary" className="inline-flex items-center gap-2 magnetic-hover shadow-[0_10px_30px_rgba(249,115,22,0.2)]">
              {t('home.sponsors.btn')} <ArrowRight size={20} />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
