import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import { Trophy, ArrowRight, ArrowUpRight, ChevronRight, Award, Building2, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { sanitizeUrl } from '../utils/sanitizeUrl';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';

const initialSponsors = [];

const tierConfig = {
  Platinum: { 
    label: 'Sponsor Platinum',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500', 
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    dotColor: 'bg-indigo-500',
    glow: 'from-indigo-500/25 via-purple-400/20 to-pink-500/25',
    hoverBorder: 'group-hover:from-indigo-500 group-hover:via-purple-400 group-hover:to-pink-500',
    accentText: 'text-indigo-600'
  },
  Gold: { 
    label: 'Sponsor Gold',
    gradient: 'from-amber-400 via-yellow-400 to-orange-400', 
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200/80',
    dotColor: 'bg-amber-500',
    glow: 'from-amber-500/25 via-yellow-400/20 to-orange-500/25',
    hoverBorder: 'group-hover:from-amber-500 group-hover:via-yellow-400 group-hover:to-orange-500',
    accentText: 'text-amber-600'
  },
  Silver: { 
    label: 'Sponsor Silver',
    gradient: 'from-slate-400 via-gray-400 to-slate-500', 
    badgeBg: 'bg-slate-100 text-slate-700 border-slate-200/80',
    dotColor: 'bg-slate-400',
    glow: 'from-slate-400/25 via-gray-300/20 to-slate-500/25',
    hoverBorder: 'group-hover:from-slate-400 group-hover:via-gray-400 group-hover:to-slate-600',
    accentText: 'text-slate-600'
  }
};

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
        <span className="font-extrabold text-slate-800 text-center text-xs sm:text-sm line-clamp-2 leading-tight group-hover:text-amber-600 transition-colors duration-300">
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
        className="max-h-20 sm:max-h-24 md:max-h-28 w-auto max-w-[88%] object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] group-hover:scale-110 group-hover:drop-shadow-[0_8px_20px_rgba(245,158,11,0.2)] transition-all duration-500 ease-out"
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
              ['partner', 'patronage', 'parrainage'].includes(val.type)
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
    <section className="py-28 md:py-32 bg-gradient-to-b from-white via-slate-50 to-white relative overflow-hidden" id="sponsors">
      <div className="absolute inset-0 dot-pattern opacity-25 pointer-events-none" />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6 backdrop-blur-sm shadow-xs">
            <Award size={16} className="text-amber-600" />
            <span className="text-amber-700 font-extrabold text-sm uppercase tracking-wider">{t('home.sponsors.tag', 'Sponsors Officiels')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-4 tracking-tight">
            {t('home.sponsors.title_1', 'Nos')} <span className="gradient-text-animated">{t('home.sponsors.title_2', 'Sponsors')}</span>
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            {t('home.sponsors.desc', 'Des organisations engagées aux côtés d’AJS pour rapprocher les talents, les compétences et les opportunités.')}
          </p>
        </motion.div>

        {displayedSponsors.length > 0 ? (
          /* Staggered sponsor cards in 4-column responsive grid */
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-7 max-w-7xl mx-auto relative z-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {displayedSponsors.map((sponsor, idx) => {
              const tier = tierConfig[sponsor.tier] || tierConfig.Gold;
              const name = sponsor.denomination || sponsor.companyName;
              const CardContent = (
                <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-white via-white/98 to-slate-50/90 p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,1)]">
                  {/* Top Glowing Neon Accent Bar */}
                  <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-12 group-hover:w-3/5 h-1 rounded-b-full bg-gradient-to-r ${tier.gradient} transition-all duration-500 opacity-60 group-hover:opacity-100 shadow-xs shadow-amber-500/40`} />

                  {/* Glossy top lighting reflection */}
                  <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/90 via-white/30 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Top Bar: Tier Badge + Arrow */}
                  <div className="relative z-10 w-full flex items-center justify-between gap-2">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors duration-300 ${tier.badgeBg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${tier.dotColor} animate-pulse`} />
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider truncate max-w-[125px]">
                        {sponsor.pack || tier.label}
                      </span>
                    </div>

                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100/90 group-hover:bg-amber-600 text-slate-400 group-hover:text-white border border-slate-200/70 group-hover:border-amber-600 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110">
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Middle: Prominent Logo Centerpiece */}
                  <div className="relative z-10 flex-1 w-full min-h-[96px] sm:min-h-[105px] md:min-h-[115px] flex items-center justify-center py-2 px-3 my-1">
                    <SponsorLogo sponsor={sponsor} />
                  </div>

                  {/* Bottom Bar: Brand Name & Action */}
                  <div className="relative z-10 w-full pt-2.5 border-t border-slate-100/90 flex items-center justify-between gap-2">
                    <span className="font-extrabold text-xs sm:text-sm text-slate-800 tracking-tight truncate group-hover:text-amber-600 transition-colors duration-300">
                      {name}
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-amber-600 flex items-center gap-0.5 shrink-0 transition-colors duration-300">
                      Visiter <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                    </span>
                  </div>
                </div>
              );

              return (
                <motion.div 
                  key={sponsor.id || idx} 
                  custom={idx} 
                  variants={cardVariants} 
                  className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.35rem)] h-48 sm:h-52 md:h-56 group relative cursor-pointer"
                >
                  {/* Backlight Ambient Glow */}
                  <div className={`absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r ${tier.glow} blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none`} />

                  {/* Outer Double-Border Shell */}
                  <div className={`h-full w-full p-[1.5px] rounded-[2rem] bg-gradient-to-b from-slate-200/90 via-slate-100 to-slate-200/60 ${tier.hoverBorder} transition-all duration-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-[0_20px_45px_-10px_rgba(245,158,11,0.25)] group-hover:-translate-y-2`}>
                    {sponsor.website ? (
                      <a 
                        href={sanitizeUrl(sponsor.website)} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="block w-full h-full"
                        title={`${name} – Visiter le site officiel`}
                      >
                        {CardContent}
                      </a>
                    ) : (
                      <Link 
                        to="/sponsors"
                        className="block w-full h-full"
                        title={`${name} – Découvrir le sponsor`}
                      >
                        {CardContent}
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
            className="max-w-3xl mx-auto p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-white via-amber-50/40 to-orange-50/50 border border-amber-200/80 shadow-[0_16px_45px_rgba(245,158,11,0.12)] text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-400/20 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-gradient-to-tr from-orange-400/15 to-transparent rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-amber-500 via-amber-600 to-orange-500 text-white flex items-center justify-center shadow-xl shadow-orange-500/25">
              <Sparkles size={36} />
            </div>
            
            <h3 className="relative z-10 text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
              Annonce officielle des sponsors prochainement
            </h3>
            
            <p className="relative z-10 text-slate-600 text-base sm:text-lg mb-8 max-w-xl mx-auto leading-relaxed font-medium">
              Associez votre marque au premier sommet national de l'emploi et de l'innovation en Algérie. Bénéficiez d'une visibilité média et digitale exclusive.
            </p>
            
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button as={Link} to="/sponsors" variant="primary" className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-base px-8 py-4 shadow-xl shadow-orange-500/25 magnetic-hover">
                Devenir Sponsor Officiel <ArrowRight size={18} />
              </Button>
            </div>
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
