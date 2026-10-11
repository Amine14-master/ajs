import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Eye, UserPlus, Lightbulb, Target } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
        toggleActions: 'play none none none'
      }
    });

    // Images slide in with mask reveal
    tl.fromTo('.about-img-1', 
      { x: -80, opacity: 0, scale: 0.95, filter: 'blur(8px)', clipPath: 'inset(0 100% 0 0)' },
      { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)', clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power3.out' }
    )
    .fromTo('.about-img-2',
      { x: -60, opacity: 0, scale: 0.95, clipPath: 'inset(0 100% 0 0)' },
      { x: 0, opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.out' },
      "-=0.8"
    )
    // Decorative line grows
    .fromTo('.about-accent-line',
      { scaleX: 0 },
      { scaleX: 1, duration: 0.8, ease: 'power3.out' },
      "-=0.6"
    )
    // Content slides in
    .fromTo('.about-content-block',
      { x: 80, opacity: 0, filter: 'blur(6px)' },
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out' },
      "-=0.9"
    )
    // Feature cards stagger up
    .fromTo('.feature-item',
      { y: 50, opacity: 0, scale: 0.9, filter: 'blur(4px)' },
      { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, stagger: 0.1, ease: 'back.out(1.4)' },
      "-=0.5"
    );

    // Parallax on images during scroll
    gsap.to('.about-img-1', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -30,
      ease: 'none'
    });

    gsap.to('.about-img-2', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      },
      y: -15,
      ease: 'none'
    });

    // Counter animation for stats
    gsap.utils.toArray('.stat-number').forEach(el => {
      const target = parseInt(el.dataset.target);
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
        },
        textContent: 0,
        duration: 2,
        ease: 'power2.out',
        snap: { textContent: 1 },
        onUpdate: function() {
          el.textContent = Math.ceil(gsap.getProperty(el, 'textContent'));
        }
      });
    });
  }, { scope: containerRef });

  const features = [
    {
      icon: <Eye className="text-primary-500" size={24} />,
      title: t('about.feat1Title'),
      desc: t('about.feat1Desc'),
      color: 'from-primary-500/10 to-blue-500/5'
    },
    {
      icon: <UserPlus className="text-purple-500" size={24} />,
      title: t('about.feat2Title'),
      desc: t('about.feat2Desc'),
      color: 'from-purple-500/10 to-primary-500/5'
    },
    {
      icon: <Lightbulb className="text-yellow-500" size={24} />,
      title: t('about.feat3Title'),
      desc: t('about.feat3Desc'),
      color: 'from-yellow-500/10 to-orange-500/5'
    },
    {
      icon: <Target className="text-accent-orange" size={24} />,
      title: t('about.feat4Title'),
      desc: t('about.feat4Desc'),
      color: 'from-accent-orange/10 to-red-500/5'
    }
  ];

  return (
    <section id="about" ref={containerRef} className="py-16 md:py-32 bg-bg-main relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/3 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-yellow-500/3 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Dot pattern background */}
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Images with parallax */}
          <div className="flex flex-col gap-6 relative">
            {/* Decorative accent */}
            <div className="about-accent-line absolute -left-4 top-8 w-1 h-24 bg-gradient-to-b from-primary-500 to-purple-500 rounded-full origin-top" />
            
            <div 
              className="about-img-1 w-full aspect-[4/3] rounded-[32px] bg-cover bg-center shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.15)] transition-all duration-700 relative overflow-hidden group"
              style={{ backgroundImage: `url('/assets/images/staf/IMG_8254.JPG')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div 
              className="about-img-2 w-full aspect-[16/7] rounded-[32px] bg-cover bg-center shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:shadow-[0_30px_80px_rgba(0,0,0,0.15)] transition-all duration-700 relative overflow-hidden group"
              style={{ backgroundImage: `url('/assets/images/staf/IMG_8420.JPG')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Floating stats card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute right-2 sm:-right-4 lg:-right-8 bottom-8 sm:bottom-16 bg-white/90 backdrop-blur-xl rounded-2xl p-3.5 sm:p-5 shadow-[0_15px_40px_rgba(0,0,0,0.08)] border border-white/50 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-primary-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-black text-base sm:text-lg">
                  20
                </div>
                <div>
                  <p className="font-black text-text-main text-base sm:text-lg">{t('about.editions', 'Éditions')}</p>
                  <p className="text-xs sm:text-sm text-text-muted">{t('about.editions_desc', "d'excellence")}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Content */}
          <div className="about-content-block">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('about.tag', 'À propos')}</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 leading-[1.1]">
              {t('about.title')}
            </h2>
            <p className="text-xl text-text-muted mb-12 leading-relaxed">
              {t('about.subtitle')}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((item, idx) => (
                <GlassCard key={idx} className={`feature-item shimmer-card p-6 !rounded-2xl transition-all duration-500 hover:scale-[1.03] group`} glowColor={idx % 2 === 0 ? 'primary' : 'orange'}>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-500`}>
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-text-main mb-2 group-hover:text-primary-500 transition-colors duration-300">{item.title}</h4>
                  <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
                </GlassCard>
              ))}
            </div>

            <div className="mt-10 feature-item">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary-500 text-white rounded-xl font-bold shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)] transition-all hover:-translate-y-1">
                Recevoir le dossier exposant
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
