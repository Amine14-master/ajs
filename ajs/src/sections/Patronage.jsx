import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from 'react-i18next';
import { Award, Handshake, ArrowUpRight, ChevronRight, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { sanitizeUrl } from '../utils/sanitizeUrl';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';

gsap.registerPlugin(ScrollTrigger);

const defaultParrainages = [
  {
    id: 'mfep',
    shortName: 'MFEP',
    name: "Ministère de la Formation et de l'Enseignement Professionnels",
    arabicName: 'وزارة التكوين والتعليم المهنيين',
    tag: 'Haut Patronage',
    logo: 'https://res.cloudinary.com/dbzkhhtwx/image/upload/v1796579833/ajs/parrainage/a6o30pqn8ukutm4flli6.jpg',
    fallbackLogo: '/assets/images/partenaires/mfep-parrainage.jpg',
    website: 'https://www.mfep.gov.dz',
    status: 'approved',
    order: 1
  }
];

const defaultPartenaires = [
  {
    id: 'crea',
    shortName: 'CREA',
    name: 'CREA - Conseil du Renouveau Économique Algérien',
    tag: 'Partenaire Stratégique',
    logo: '/assets/images/partenaires/crea.jpg',
    fallbackLogo: '/assets/images/partenaires/crea.jpg',
    website: 'https://crea.dz',
    status: 'approved',
    order: 1
  },
  {
    id: 'ahk',
    shortName: 'AHK Algérie',
    name: "AHK Algérie - Chambre Algéro-Allemande d'Industrie et de Commerce",
    tag: 'Chambre Internationale',
    logo: '/assets/images/partenaires/ahk.jpg',
    fallbackLogo: '/assets/images/partenaires/ahk.jpg',
    website: 'https://algerien.ahk.de',
    status: 'approved',
    order: 2
  },
  {
    id: 'emploipartner',
    shortName: 'EmploiPartner',
    name: 'EmploiPartner - Solutions RH & Recrutement',
    tag: 'Partenaire Emploi & RH',
    logo: '/assets/images/partenaires/emploipartner.jpg',
    fallbackLogo: '/assets/images/partenaires/emploipartner.jpg',
    website: 'https://www.emploipartner.com',
    status: 'approved',
    order: 3
  },
  {
    id: 'kas',
    shortName: 'Konrad-Adenauer-Stiftung',
    name: 'Konrad-Adenauer-Stiftung (KAS)',
    tag: 'Partenaire Institutionnel',
    logo: '/assets/images/partenaires/kas.png',
    fallbackLogo: '/assets/images/partenaires/kas.png',
    website: 'https://www.kas.de',
    status: 'approved',
    order: 4
  }
];

function PartnerLogoImage({ item, maxHeightClass }) {
  const [useFallback, setUseFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  const primarySrc = item.logo
    ? getOptimizedCloudinaryUrl(item.logo, { width: 600, quality: 'auto' })
    : '';
  const fallbackSrc = item.fallbackLogo || '';
  const activeSrc = !useFallback && primarySrc ? primarySrc : fallbackSrc;

  useEffect(() => {
    setUseFallback(false);
    setFailed(false);
  }, [item.logo, item.fallbackLogo]);

  if (!activeSrc || failed) {
    const initials = (item.shortName || item.name || 'PT')
      .split(/[\s-]+/)
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="flex flex-col items-center justify-center p-3 text-center">
        <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center font-black text-base mb-1.5 shadow-xs">
          {initials || <Building2 size={22} />}
        </div>
        <span className="font-extrabold text-slate-700 text-xs line-clamp-2 leading-tight">
          {item.shortName || item.name}
        </span>
      </div>
    );
  }

  return (
    <img
      loading="lazy"
      src={activeSrc}
      alt={item.name || item.shortName}
      onError={() => {
        if (!useFallback && fallbackSrc && fallbackSrc !== activeSrc) {
          setUseFallback(true);
        } else {
          setFailed(true);
        }
      }}
      className={`${maxHeightClass} w-auto max-w-[90%] object-contain filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.04)] group-hover:scale-105 group-hover:drop-shadow-[0_8px_20px_rgba(14,165,233,0.18)] transition-all duration-500 ease-out`}
    />
  );
}

export default function Patronage() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const [parrainages, setParrainages] = useState(defaultParrainages);
  const [partenaires, setPartenaires] = useState(defaultPartenaires);

  useEffect(() => {
    const parrainagesRef = ref(db, 'settings/parrainages');
    const unsubParrainages = onValue(
      parrainagesRef,
      (snapshot) => {
        try {
          if (snapshot.exists()) {
            const hasMeta = snapshot.hasChild('_meta');
            const list = [];
            snapshot.forEach((child) => {
              if (child.key.startsWith('_')) return;
              const val = child.val();
              if (val && (!val.status || val.status === 'approved')) {
                list.push({ id: child.key, ...val });
              }
            });
            list.sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
            if (hasMeta || list.length > 0) {
              setParrainages(list);
              return;
            }
          }
          setParrainages(defaultParrainages);
        } catch (err) {
          console.error('Error loading parrainages:', err);
        }
      },
      (err) => {
        console.error('Parrainages listener error:', err);
      }
    );

    const partenairesRef = ref(db, 'settings/partenaires');
    const unsubPartenaires = onValue(
      partenairesRef,
      (snapshot) => {
        try {
          if (snapshot.exists()) {
            const hasMeta = snapshot.hasChild('_meta');
            const list = [];
            snapshot.forEach((child) => {
              if (child.key.startsWith('_')) return;
              const val = child.val();
              if (val && (!val.status || val.status === 'approved')) {
                list.push({ id: child.key, ...val });
              }
            });
            list.sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
            if (hasMeta || list.length > 0) {
              setPartenaires(list);
              return;
            }
          }
          setPartenaires(defaultPartenaires);
        } catch (err) {
          console.error('Error loading partenaires:', err);
        }
      },
      (err) => {
        console.error('Partenaires listener error:', err);
      }
    );

    return () => {
      unsubParrainages();
      unsubPartenaires();
    };
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const lineElements = sectionRef.current.querySelectorAll('.patronage-line');
    if (lineElements && lineElements.length > 0) {
      gsap.from(lineElements, {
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

  const partnerWidthClass =
    partenaires.length >= 4
      ? 'w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(25%-1.25rem)] max-w-sm'
      : 'w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-sm';

  return (
    <section ref={sectionRef} className="py-20 md:py-24 relative bg-gradient-to-b from-white to-slate-50 overflow-hidden" id="partenaires">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-50/50 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute inset-0 dot-pattern opacity-15 pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">

        {/* ── HAUT PATRONAGE / PARRAINAGE INSTITUTIONNEL (FROM DB) ── */}
        {parrainages.length > 0 && (
          <div className="mb-20">
            <motion.div
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center mb-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-5 backdrop-blur-sm">
                <Award size={16} className="text-emerald-600" />
                <span className="text-emerald-700 font-extrabold text-xs sm:text-sm uppercase tracking-wider">
                  {t('home.patronage.patronage_tag', 'Parrainage Officiel')}
                </span>
              </div>
              <h2 className="text-2xl md:text-4xl font-black text-slate-800 uppercase tracking-wider leading-tight max-w-3xl">
                {t('home.patronage.patronage_title', 'Sous le haut patronage de')}
              </h2>
              <div className="patronage-line h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent mt-6 w-full max-w-md mx-auto" />
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              {parrainages.map((item, idx) => {
                const InnerCard = (
                  <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-white via-white/98 to-emerald-50/35 p-6 sm:p-7 flex flex-col items-center justify-between text-center overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,1)]">
                    {/* Top Glowing Institutional Accent Bar */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 group-hover:w-2/3 h-1 rounded-b-full bg-gradient-to-r from-emerald-600 via-amber-500 to-red-600 transition-all duration-500 opacity-75 group-hover:opacity-100" />

                    <div className="relative z-10 w-full flex items-center justify-between gap-2 mb-2">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        <span className="text-[11px] font-extrabold uppercase tracking-wider">
                          {item.tag || 'Haut Patronage'}
                        </span>
                      </div>
                      {item.website && (
                        <div className="w-8 h-8 rounded-full bg-slate-100/90 group-hover:bg-emerald-600 text-slate-400 group-hover:text-white border border-slate-200/70 group-hover:border-emerald-600 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110">
                          <ArrowUpRight size={15} />
                        </div>
                      )}
                    </div>

                    {/* Prominent Emblem */}
                    <div className="relative z-10 flex-1 w-full min-h-[135px] sm:min-h-[155px] flex items-center justify-center py-2 px-4">
                      <PartnerLogoImage
                        item={item}
                        maxHeightClass="max-h-32 sm:max-h-36 md:max-h-40"
                      />
                    </div>

                    <div className="relative z-10 w-full pt-3 border-t border-slate-100 flex flex-col items-center gap-1">
                      {item.arabicName && (
                        <span className="font-bold text-sm sm:text-base text-slate-800" dir="rtl">
                          {item.arabicName}
                        </span>
                      )}
                      <span className="font-extrabold text-xs sm:text-sm text-slate-600 group-hover:text-emerald-700 transition-colors leading-snug">
                        {item.name}
                      </span>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={item.id || idx}
                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.65, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full max-w-md group relative cursor-pointer"
                  >
                    <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r from-emerald-500/20 via-amber-400/20 to-red-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />
                    <div className="w-full p-[1.5px] rounded-[2rem] bg-gradient-to-b from-emerald-200/80 via-slate-200 to-amber-200/70 group-hover:from-emerald-500 group-hover:via-amber-500 group-hover:to-red-500 transition-all duration-500 shadow-[0_8px_30px_-6px_rgba(16,185,129,0.12)] group-hover:shadow-[0_22px_45px_-10px_rgba(16,185,129,0.22)] group-hover:-translate-y-1.5">
                      {item.website ? (
                        <a
                          href={sanitizeUrl(item.website)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full h-full"
                          title={item.name}
                        >
                          {InnerCard}
                        </a>
                      ) : (
                        InnerCard
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
        
        {partenaires.length > 0 && (
          <>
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6 flex-wrap max-w-7xl mx-auto">
              {partenaires.map((patron, idx) => {
                const CardBody = (
                  <div className="relative w-full h-full rounded-[calc(2rem-1.5px)] bg-gradient-to-b from-white via-white/98 to-slate-50/90 p-4 sm:p-5 flex flex-col justify-between overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02),inset_0_1px_1px_rgba(255,255,255,1)]">
                    {/* Top Glowing Neon Accent Bar */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 group-hover:w-3/5 h-1 rounded-b-full bg-gradient-to-r from-primary-500 via-sky-400 to-amber-500 transition-all duration-500 opacity-60 group-hover:opacity-100 shadow-xs shadow-primary-500/40" />

                    {/* Glossy top lighting reflection */}
                    <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-white/90 via-white/30 to-transparent pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Top Bar: Partner Badge + Action Icon */}
                    <div className="relative z-10 w-full flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100/90 group-hover:bg-primary-50 border border-slate-200/70 group-hover:border-primary-200/80 transition-colors duration-300 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse shrink-0" />
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-600 group-hover:text-primary-700 transition-colors duration-300 truncate">
                          {patron.tag || 'Partenaire Officiel'}
                        </span>
                      </div>

                      {patron.website && (
                        <div className="w-8 h-8 shrink-0 rounded-full bg-slate-100/90 group-hover:bg-primary-600 text-slate-400 group-hover:text-white border border-slate-200/70 group-hover:border-primary-600 flex items-center justify-center transition-all duration-300 shadow-xs group-hover:scale-110">
                          <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                        </div>
                      )}
                    </div>

                    {/* Middle: Prominent Logo Centerpiece */}
                    <div className="relative z-10 flex-1 w-full min-h-[100px] sm:min-h-[115px] flex items-center justify-center py-2 px-2 my-1">
                      <PartnerLogoImage
                        item={patron}
                        maxHeightClass="max-h-24 sm:max-h-28"
                      />
                    </div>

                    {/* Bottom Bar: Title & Visit Link */}
                    <div className="relative z-10 w-full pt-2.5 border-t border-slate-100/90 flex items-center justify-between gap-2">
                      <span className="font-extrabold text-xs sm:text-sm text-slate-800 tracking-tight truncate group-hover:text-primary-600 transition-colors duration-300">
                        {patron.shortName || patron.name}
                      </span>
                      {patron.website && (
                        <span className="text-xs font-bold text-slate-400 group-hover:text-primary-600 flex items-center gap-0.5 shrink-0 transition-colors duration-300">
                          Site officiel <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                        </span>
                      )}
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={patron.id || idx}
                    initial={{ opacity: 0, y: 30, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className={`${partnerWidthClass} h-52 sm:h-56 md:h-60 group relative ${patron.website ? 'cursor-pointer' : ''}`}
                  >
                    {/* Backlight Ambient Glow */}
                    <div className="absolute -inset-1 rounded-[2.2rem] bg-gradient-to-r from-primary-500/25 via-sky-400/20 to-amber-500/25 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 pointer-events-none" />

                    {/* Outer Double-Border Shell */}
                    <div className="h-full w-full p-[1.5px] rounded-[2rem] bg-gradient-to-b from-slate-200/90 via-slate-100 to-slate-200/60 group-hover:from-primary-500 group-hover:via-sky-400 group-hover:to-amber-400 transition-all duration-500 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] group-hover:shadow-[0_22px_45px_-10px_rgba(14,165,233,0.25)] group-hover:-translate-y-2">
                      {patron.website ? (
                        <a 
                          href={sanitizeUrl(patron.website)} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="block w-full h-full"
                          title={`${patron.name || patron.shortName} – Visiter le site officiel`}
                        >
                          {CardBody}
                        </a>
                      ) : (
                        <div className="w-full h-full">
                          {CardBody}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </>
        )}
        
      </div>
    </section>
  );
}
