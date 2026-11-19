import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Trophy, ArrowRight, Award, ExternalLink, Building2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';

const initialSponsors = [];

const tierConfig = {
  Platinum: { gradient: 'from-indigo-500 via-purple-500 to-pink-500', bg: 'bg-gradient-to-br from-indigo-50 to-purple-50', shadow: 'shadow-indigo-500/10' },
  Gold: { gradient: 'from-amber-400 via-yellow-400 to-orange-400', bg: 'bg-gradient-to-br from-amber-50 to-orange-50', shadow: 'shadow-amber-500/10' },
  Silver: { gradient: 'from-slate-400 via-gray-400 to-slate-500', bg: 'bg-gradient-to-br from-slate-50 to-gray-50', shadow: 'shadow-slate-500/10' }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.92, filter: 'blur(4px)' },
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

function SponsorLogo({ sponsor }) {
  const [imgFailed, setImgFailed] = useState(false);
  const name = sponsor.denomination || sponsor.companyName;
  const rawLogo = sponsor.logo || sponsor.logo_url;
  const logoUrl = rawLogo ? getOptimizedCloudinaryUrl(rawLogo, { width: 500, quality: 'auto' }) : '';

  if (!logoUrl || imgFailed) {
    const initials = (name || 'SP')
      .split(' ')
      .map(w => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="flex flex-col items-center justify-center p-3 text-center w-full h-full">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-base mb-2 shadow-xs">
          {initials || <Building2 size={22} />}
        </div>
        <span className="font-extrabold text-slate-800 text-center text-xs sm:text-sm line-clamp-2 leading-tight group-hover:text-accent-orange transition-colors duration-300">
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

export default function Sponsors({ limit }) {
  const { t } = useTranslation();
  const [sponsors, setSponsors] = useState(initialSponsors);

  useEffect(() => {
    const sponsorsRef = ref(db, 'sponsors');
    const unsubscribe = onValue(sponsorsRef, (snapshot) => {
      try {
        const fetchedSponsors = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            const val = childSnapshot.val();
            // Strictly exclude institutional partners from sponsors section
            const isPartner = ['crea', 'ahk', 'emploipartner'].some(p => 
              (val.companyName || val.denomination || '').toLowerCase().includes(p) ||
              val.type === 'partner'
            );
            if (val.status === 'approved' && !isPartner) {
              fetchedSponsors.push({ id: childSnapshot.key, ...val });
            }
          });
        }

        if (fetchedSponsors.length > 0) {
          fetchedSponsors.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          const combined = [...fetchedSponsors, ...initialSponsors];
          const unique = Array.from(
            new Map(
              combined.map(sp => [sp.companyName || sp.denomination, sp])
            ).values()
          );
          setSponsors(unique);
        } else {
          setSponsors([]);
        }
      } catch (error) {
        console.error("Error fetching sponsors:", error);
      }
    }, (error) => {
      console.error("Error in sponsors listener:", error);
    });

    return () => unsubscribe();
  }, []);

  const displayedSponsors = limit ? sponsors.slice(0, limit) : sponsors;

  return (
    <section className="py-28 md:py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden" id="sponsors">
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-orange/8 border border-accent-orange/15 rounded-full mb-6 backdrop-blur-sm">
            <Award size={16} className="text-accent-orange" />
            <span className="text-accent-orange font-bold text-sm uppercase tracking-wider">{t('home.sponsors.tag', 'Partenaires & Sponsors')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-[1.1] mb-4">
            {t('home.sponsors.title_1', 'Nos')} <span className="gradient-text-animated">{t('home.sponsors.title_2', 'Sponsors')}</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-lg leading-relaxed">
            {t('home.sponsors.desc', 'Des organisations engagées aux côtés d’AJS pour rapprocher les talents, les compétences et les opportunités.')}
          </p>
        </motion.div>

        {displayedSponsors.length > 0 ? (
          /* Staggered sponsor cards */
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto relative z-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {displayedSponsors.map((sponsor, idx) => {
              const tier = tierConfig[sponsor.tier] || tierConfig.Gold;
              const name = sponsor.denomination || sponsor.companyName;
              return (
                <motion.div 
                  key={sponsor.id || idx} 
                  custom={idx} 
                  variants={cardVariants} 
                  className="w-[calc(50%-0.6rem)] sm:w-56 md:w-64 lg:w-72"
                >
                  <div className="h-36 sm:h-44 md:h-48 w-full flex flex-col items-center justify-center relative group rounded-[1.75rem] bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_6px_25px_rgba(0,0,0,0.04)] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(245,158,11,0.18)] hover:border-amber-400/60">
                    {/* Gradient accent top */}
                    <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${tier.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    {sponsor.website ? (
                      <a 
                        href={sanitizeUrl(sponsor.website)} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-full h-full flex items-center justify-center relative cursor-pointer"
                        title={`${name} – Visiter le site officiel`}
                      >
                        <SponsorLogo sponsor={sponsor} />
                        <span className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 text-slate-400 group-hover:text-amber-600 group-hover:bg-amber-50 border border-slate-200/60 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                          <ExternalLink size={14} />
                        </span>
                        <div className="absolute bottom-2.5 inset-x-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 pointer-events-none">
                          <span className="inline-block px-2.5 py-0.5 text-[11px] font-bold text-slate-700 bg-white/95 rounded-full border border-slate-200/80 shadow-xs truncate max-w-full">
                            {name}
                          </span>
                        </div>
                      </a>
                    ) : (
                      <Link 
                        to="/sponsors"
                        className="w-full h-full flex items-center justify-center relative cursor-pointer"
                        title={`${name} – Découvrir le sponsor`}
                      >
                        <SponsorLogo sponsor={sponsor} />
                        <span className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 text-slate-400 group-hover:text-amber-600 group-hover:bg-amber-50 border border-slate-200/60 shadow-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
                          <ArrowRight size={14} />
                        </span>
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
        ) : (
          /* Prestigious CTA & Announcement banner when sponsors are being finalized */
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto p-8 sm:p-12 rounded-[2rem] bg-gradient-to-br from-white via-amber-50/30 to-orange-50/40 border border-amber-200/60 shadow-[0_12px_40px_rgba(245,158,11,0.08)] text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/25">
              <Sparkles size={30} />
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-800 mb-3 tracking-tight">
              Annonce officielle des sponsors prochainement
            </h3>
            <p className="text-slate-600 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Associez votre entreprise au premier événement de recrutement et d'employabilité en Algérie. Bénéficiez d'une visibilité nationale exceptionnelle.
            </p>
            <Button as={Link} to="/sponsors" variant="primary" className="inline-flex items-center gap-2.5 text-base px-7 py-3.5 shadow-lg shadow-orange-500/20 magnetic-hover">
              Devenir Sponsor Officiel <ArrowRight size={18} />
            </Button>
          </motion.div>
        )}

        {limit && displayedSponsors.length > 0 && (
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Button as={Link} to="/sponsors" variant="primary" className="inline-flex items-center gap-2 magnetic-hover shadow-[0_10px_30px_rgba(249,115,22,0.2)]">
              {t('home.sponsors.btn', 'Voir tous les sponsors')} <ArrowRight size={20} />
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
