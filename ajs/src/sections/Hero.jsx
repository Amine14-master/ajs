import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Calendar, Users, Sparkles, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { t } = useTranslation();
  const containerRef = useRef(null);
  
  // Video Refs
  const mainVideoRef = useRef(null);
  const promoVideoRef = useRef(null);
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPromoMuted, setIsPromoMuted] = useState(true);
  const [isMainMuted, setIsMainMuted] = useState(true);
  
  const [isMainPlaying, setIsMainPlaying] = useState(true);
  const [isPromoPlaying, setIsPromoPlaying] = useState(true);
  
  const [isMainInView, setIsMainInView] = useState(false);
  const [isPromoInView, setIsPromoInView] = useState(false);

  const togglePromoMute = () => {
    setIsPromoMuted(!isPromoMuted);
    if (promoVideoRef.current) {
      promoVideoRef.current.muted = !isPromoMuted;
    }
  };

  const toggleMainMute = () => {
    setIsMainMuted(!isMainMuted);
    if (mainVideoRef.current) {
      mainVideoRef.current.muted = !isMainMuted;
    }
  };

  const toggleMainPlay = () => {
    if (mainVideoRef.current) {
      if (isMainPlaying) mainVideoRef.current.pause();
      else mainVideoRef.current.play();
      setIsMainPlaying(!isMainPlaying);
    }
  };

  const togglePromoPlay = () => {
    if (promoVideoRef.current) {
      if (isPromoPlaying) promoVideoRef.current.pause();
      else promoVideoRef.current.play();
      setIsPromoPlaying(!isPromoPlaying);
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Observers to track visibility
  useEffect(() => {
    const mainObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsMainInView(entry.isIntersecting));
      },
      { threshold: 0.3 }
    );

    const promoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setIsPromoInView(entry.isIntersecting));
      },
      { threshold: 0.3 }
    );

    if (mainVideoRef.current) mainObserver.observe(mainVideoRef.current);
    if (promoVideoRef.current) promoObserver.observe(promoVideoRef.current);

    return () => {
      mainObserver.disconnect();
      promoObserver.disconnect();
    };
  }, []);

  // Handle sound priority
  useEffect(() => {
    const mainVid = mainVideoRef.current;
    const promoVid = promoVideoRef.current;
    if (!mainVid || !promoVid) return;

    if (isPromoInView) {
      // Promo has priority
      mainVid.muted = true;
      setIsMainMuted(true);
      
      promoVid.muted = false;
      setIsPromoMuted(false);
      
      const playPromise = promoVid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          promoVid.muted = true;
          setIsPromoMuted(true);
          promoVid.play().catch(() => {});
        });
      }
    } else if (isMainInView) {
      // Main plays if promo is not in view
      promoVid.muted = true;
      setIsPromoMuted(true);
      
      mainVid.muted = false;
      setIsMainMuted(false);

      const playPromise = mainVid.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          mainVid.muted = true;
          setIsMainMuted(true);
          mainVid.play().catch(() => {});
        });
      }
    } else {
      // Neither in view
      mainVid.muted = true;
      setIsMainMuted(true);
      promoVid.muted = true;
      setIsPromoMuted(true);
    }
  }, [isMainInView, isPromoInView]);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.fromTo('.hero-badge',
      { y: -20, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }
    )
    .fromTo('.hero-title', 
      { y: 60, opacity: 0, filter: 'blur(12px)' }, 
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' },
      "-=0.3"
    )
    .fromTo('.hero-subtitle', 
      { y: 30, opacity: 0, filter: 'blur(4px)' }, 
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' }, 
      "-=0.7"
    )
    .fromTo('.hero-video-container', 
      { scale: 0.85, opacity: 0, clipPath: 'inset(15% 15% 15% 15% round 32px)' }, 
      { scale: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.4, ease: 'power3.inOut' }, 
      "-=0.5"
    )
    .fromTo('.hero-video',
      { scale: 1.25 },
      { scale: 1, duration: 1.4, ease: 'power3.inOut' },
      "<"
    )
    .fromTo('.hero-cta-card', 
      { x: 60, opacity: 0, filter: 'blur(6px)' }, 
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'power3.out' }, 
      "-=1"
    )
    .fromTo('.hero-info-item', 
      { y: 40, opacity: 0, scale: 0.95 }, 
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(1.4)' }, 
      "-=0.5"
    );

    // Scroll-linked marquee
    gsap.to('.hero-marquee', {
      xPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    });

    // CTA Image parallax
    gsap.to('.hero-cta-img', {
      yPercent: 25,
      scale: 1.15,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });

    // Floating particles
    gsap.utils.toArray('.hero-particle').forEach((p) => {
      gsap.to(p, {
        y: `random(-60, 60)`,
        x: `random(-40, 40)`,
        rotation: `random(-30, 30)`,
        duration: `random(4, 8)`,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-[100vh] bg-white overflow-hidden pb-20 font-sans noise-overlay">
      {/* Aurora animated background */}
      <div className="absolute inset-0 aurora-bg pointer-events-none" />
      <div className="bg-mesh absolute inset-0 z-0 pointer-events-none mix-blend-multiply opacity-20" />
      
      {/* Floating decorative particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="hero-particle absolute rounded-full"
            style={{
              width: `${8 + i * 4}px`,
              height: `${8 + i * 4}px`,
              top: `${15 + i * 14}%`,
              left: `${10 + i * 15}%`,
              background: i % 2 === 0 
                ? 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(124,58,237,0.1))' 
                : 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.08))',
              filter: 'blur(1px)'
            }}
          />
        ))}
      </div>
      
      {/* Massive Background Marquee Text */}
      <motion.div 
        animate={{ x: mousePos.x * 60, y: mousePos.y * 60 }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        className="absolute top-[10%] left-[-10%] w-[300vw] overflow-hidden pointer-events-none z-0 select-none flex"
      >
        <div 
          className="hero-marquee whitespace-nowrap text-[22vw] font-black uppercase leading-none tracking-tighter"
          style={{ WebkitTextStroke: '3px rgba(20, 100, 142, 0.3)', color: 'rgba(20, 100, 142, 0.05)' }}
        >
          ALGERIA JOB SUMMIT ORAN 2027 • ALGERIA JOB SUMMIT ORAN 2027 • ALGERIA JOB SUMMIT ORAN 2027
        </div>
      </motion.div>

      <motion.div 
        animate={{ x: mousePos.x * -20, y: mousePos.y * -20 }}
        transition={{ type: 'spring', stiffness: 75, damping: 15 }}
        className="relative z-10 text-center pt-24 md:pt-28 lg:pt-[140px] mb-8 lg:mb-[50px] px-4"
      >
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <div className="hero-badge inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-primary-500/8 border border-primary-500/15 mb-6 backdrop-blur-sm">
            <Sparkles size={16} className="text-primary-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-primary-600 uppercase tracking-wider">{t('hero.badge', '21ᵉ édition • Oran 2027')}</span>
          </div>
          <h1 className="hero-title text-3xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black uppercase tracking-tight leading-none mb-5 gradient-text-animated">
            <span className="sm:whitespace-nowrap">{t('hero.title1')}</span>
            <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            <span className="sm:whitespace-nowrap">{t('hero.title2')}</span>
          </h1>
          <p className="hero-subtitle text-base sm:text-xl md:text-2xl text-text-muted font-medium max-w-3xl mx-auto leading-relaxed px-2">
            {t('hero.subtitle')}
          </p>
        </div>
      </motion.div>

      <div className="relative z-10 w-full px-4 lg:px-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 bg-white/60 backdrop-blur-2xl border border-white/40 p-4 md:p-6 lg:p-8 lg:rounded-[40px] shadow-[0_24px_80px_rgba(0,0,0,0.04)] rounded-3xl">
          
          {/* LEFT: Video Card */}
          <div className="hero-video-container flex-[2] bg-gray-100 rounded-3xl overflow-hidden relative shadow-2xl aspect-[4/3] md:aspect-[16/10] lg:aspect-[4/3] max-h-[105vh]">
            <video 
              ref={mainVideoRef}
              autoPlay 
              muted={isMainMuted}
              loop 
              playsInline 
              className="hero-video w-full h-full object-cover absolute inset-0"
            >
              <source src="/images/WhatsApp Video 2026-10-04 at 09.38.34.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-slate-900/10 pointer-events-none" />
            
            {/* Audio & Play Controls for Main Video */}
            <div className="absolute bottom-6 right-6 flex gap-2 pointer-events-auto">
              <button 
                onClick={toggleMainMute}
                className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-lg transition-colors"
              >
                {!isMainMuted ? <Volume2 size={18} className="animate-pulse" /> : <VolumeX size={18} className="opacity-50" />}
              </button>
              <button 
                onClick={toggleMainPlay}
                className="w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-lg transition-colors"
              >
                {isMainPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
            </div>
            
            {/* Decorative corner badge on video */}
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/15 backdrop-blur-xl rounded-full border border-white/20 text-white font-bold text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              ORAN 2027
            </div>
          </div>

          {/* RIGHT: CTA Card */}
          <div className="hero-cta-card flex-[1] flex flex-col justify-between p-8 bg-gradient-to-br from-primary-50/80 via-white to-yellow-50/50 rounded-3xl shadow-[0_15px_35px_rgba(249,115,22,0.06)] border border-primary-100/50 transition-all duration-500 overflow-hidden relative group">
            {/* Decorative gradient orb */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary-400/20 to-purple-400/10 rounded-full blur-3xl pointer-events-none group-hover:scale-150 transition-transform duration-700" />
            
            <div className="relative z-10">
              <div className="w-full aspect-video rounded-2xl mb-6 shadow-xl overflow-hidden relative">
                <div 
                  className="hero-cta-img absolute inset-0 w-full h-full bg-center bg-cover bg-no-repeat origin-center scale-110"
                  style={{ backgroundImage: `url('/images/WhatsApp Image 2026-09-30 at 09.18.31.jpeg')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
              </div>
              <h2 className="text-3xl lg:text-[34px] font-black leading-[1.2] text-text-main mb-4 tracking-tight">
                {t('hero.ctaTitle')}
              </h2>
              <p className="text-lg text-text-muted leading-relaxed mb-8">
                {t('hero.ctaDesc')}
              </p>
            </div>
            
            <div className="relative z-10 mt-4 flex flex-col sm:flex-row gap-3">
              <Button as={Link} to="/register/visitor" className="flex-1 flex items-center justify-center gap-2 magnetic-hover bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)] border-0 py-4 text-base rounded-2xl">
                <span>{t('hero.ctaBtn')}</span>
                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button as={Link} to="/exposants" variant="outline" className="flex-1 flex items-center justify-center gap-2 py-4 text-base rounded-2xl bg-white/50 backdrop-blur-sm border-primary-200 text-primary-700 hover:bg-white">
                <span>Réserver un stand</span>
              </Button>
            </div>
          </div>

        </div>
      </div>

      {/* Promotional Video */}
      <div className="relative z-10 w-full px-4 lg:px-8 max-w-[1200px] mx-auto mt-8 lg:mt-12">
        <div className="hero-promo-video relative rounded-3xl lg:rounded-[40px] overflow-hidden shadow-2xl border border-white/40 bg-slate-900 group">
          
          <div className="relative w-full flex justify-center items-center bg-black/60 min-h-[300px] max-h-[75vh]">
            <video 
              ref={promoVideoRef}
              autoPlay 
              muted={isPromoMuted}
              loop 
              playsInline 
              loading="lazy"
              className="w-full h-full max-h-[75vh] object-contain transition-opacity duration-1000 opacity-90 group-hover:opacity-100"
            >
              <source src="/videos/promo-ajs-2027.mp4" type="video/mp4" />
            </video>
          </div>
          
          {/* Overlay text at the bottom */}
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col md:flex-row items-center justify-between gap-4 z-20 pointer-events-none">
            <div className="flex items-center gap-4">
              <button 
                onClick={togglePromoMute}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-lg pointer-events-auto hover:bg-white hover:text-primary-600 transition-colors"
              >
                {isPromoMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
              <button 
                onClick={togglePromoPlay}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white shadow-lg pointer-events-auto hover:bg-white hover:text-primary-600 transition-colors"
              >
                {isPromoPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <div>
                <h3 className="text-white font-black text-xl md:text-2xl drop-shadow-lg tracking-tight">Découvrez l'événement</h3>
                <p className="text-white/90 text-sm md:text-base font-medium drop-shadow-md">L'Algeria Job Summit en images</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Bar */}
      <div className="relative z-10 max-w-[1250px] mx-auto mt-12 px-4 hero-info-bar">
        <div className="flex flex-col md:flex-row justify-between items-stretch gap-0 bg-white/80 backdrop-blur-2xl p-2 rounded-3xl md:rounded-[40px] border border-white/60 shadow-[0_20px_80px_-15px_rgba(0,0,0,0.08)] relative overflow-hidden">
          
          {/* Item 1: Map/Venue (Link to Google Maps) */}
          <a href="https://maps.google.com/?q=Centre+des+Conventions+d'Oran" target="_blank" rel="noopener noreferrer" className="hero-info-item relative flex items-center gap-5 px-6 py-5 md:py-4 flex-1 group rounded-2xl md:rounded-full transition-all duration-300 hover:bg-white cursor-pointer overflow-hidden md:overflow-visible">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-primary-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/30 group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-500 ease-out">
                <MapPin size={24} strokeWidth={2} />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase text-slate-400 tracking-[2px] mb-1 group-hover:text-primary-500 transition-colors">{t('hero.venueLabel')}</span>
              <span className="text-[15px] xl:text-[17px] font-extrabold text-slate-800 leading-snug group-hover:text-primary-700 transition-colors">{t('hero.venueValue')}</span>
            </div>
          </a>

          {/* Divider */}
          <div className="hidden md:block w-px h-14 my-auto bg-gradient-to-b from-transparent via-slate-200 to-transparent shrink-0" />
          <div className="md:hidden w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent shrink-0" />

          {/* Item 2: Date */}
          <div className="hero-info-item relative flex items-center gap-5 px-6 py-5 md:py-4 flex-1 group rounded-2xl md:rounded-full transition-all duration-300 hover:bg-white overflow-hidden md:overflow-visible">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-slate-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center text-white shadow-lg shadow-slate-500/30 group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-500 ease-out">
                <Calendar size={24} strokeWidth={2} />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase text-slate-400 tracking-[2px] mb-1">{t('hero.dateLabel')}</span>
              <span className="text-[15px] xl:text-[17px] font-extrabold text-slate-800 leading-snug">{t('hero.dateValue')}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-14 my-auto bg-gradient-to-b from-transparent via-slate-200 to-transparent shrink-0" />
          <div className="md:hidden w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent shrink-0" />

          {/* Item 3: Status / Get Badge (Link to register visitor) */}
          <Link to="/register/visitor" className="hero-info-item relative flex items-center gap-5 px-6 py-5 md:py-4 flex-1 group rounded-2xl md:rounded-full transition-all duration-300 hover:bg-white cursor-pointer overflow-hidden md:overflow-visible">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-secondary-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
              <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-secondary-400 to-secondary-500 flex items-center justify-center text-white shadow-lg shadow-secondary-500/30 group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-500 ease-out">
                <Users size={24} strokeWidth={2} />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase text-slate-400 tracking-[2px] mb-1 group-hover:text-secondary-500 transition-colors">{t('hero.statusLabel')}</span>
              <span className="text-[15px] xl:text-[17px] font-extrabold text-slate-800 leading-snug group-hover:text-secondary-600 transition-colors flex items-center gap-2">
                {t('hero.statusValue')}
                <ArrowRight size={16} className="text-secondary-500 opacity-0 -ml-3 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
              </span>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}
