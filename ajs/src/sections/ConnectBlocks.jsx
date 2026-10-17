import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { useTranslation } from 'react-i18next';

export default function ConnectBlocks() {
  const { t } = useTranslation();
  const containerRef = useRef(null);

  const blocks = [
    {
      id: '01',
      eyebrow: t('home.connect_blocks.block1.eyebrow'),
      title: t('home.connect_blocks.block1.title', { returnObjects: true }),
      hl: t('home.connect_blocks.block1.hl'),
      subtitle: t('home.connect_blocks.block1.subtitle'),
      desc: t('home.connect_blocks.block1.desc'),
      image: '/assets/images/staf/IMG_7596.JPG',
      alignRight: false,
      gradient: 'from-primary-500 via-blue-500 to-purple-500'
    },
    {
      id: '02',
      eyebrow: t('home.connect_blocks.block2.eyebrow'),
      title: t('home.connect_blocks.block2.title', { returnObjects: true }),
      hl: t('home.connect_blocks.block2.hl'),
      subtitle: t('home.connect_blocks.block2.subtitle'),
      desc: t('home.connect_blocks.block2.desc'),
      image: '/assets/images/staf/IMG_8262.JPG',
      alignRight: true,
      gradient: 'from-accent-orange via-yellow-500 to-red-500'
    },
    {
      id: '03',
      eyebrow: t('home.connect_blocks.block3.eyebrow'),
      title: t('home.connect_blocks.block3.title', { returnObjects: true }),
      hl: t('home.connect_blocks.block3.hl'),
      subtitle: t('home.connect_blocks.block3.subtitle'),
      desc: t('home.connect_blocks.block3.desc'),
      image: '/assets/images/staf/IMG_9723.JPG',
      alignRight: false,
      gradient: 'from-orange-500 via-amber-500 to-primary-500'
    }
  ];

  useGSAP(() => {
    const sections = gsap.utils.toArray('.connect-block');
    
    sections.forEach((sec, i) => {
      const isRight = blocks[i].alignRight;
      
      // Content slides in from alternating sides
      const contentWrapper = sec.querySelector('.content-wrapper');
      if (contentWrapper) {
        gsap.from(contentWrapper, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 60%',
          },
          x: isRight ? 120 : -120,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out'
        });
      }

      // Accent line grows
      const accentBar = sec.querySelector('.accent-bar');
      if (accentBar) {
        gsap.from(accentBar, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 65%',
          },
          scaleY: 0,
          duration: 1,
          ease: 'power3.out'
        });
      }

      // Eyebrow fades in from opposite side
      const eyebrowText = sec.querySelector('.eyebrow-text');
      if (eyebrowText) {
        gsap.from(eyebrowText, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 70%',
          },
          x: isRight ? -30 : 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      }

      // Title words stagger in
      const titleWords = sec.querySelectorAll('.title-word');
      if (titleWords && titleWords.length > 0) {
        gsap.from(titleWords, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 60%',
          },
          y: 50,
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out'
        });
      }

      // Highlight word shimmers in
      const hlWord = sec.querySelector('.hl-word');
      if (hlWord) {
        gsap.from(hlWord, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 55%',
          },
          scale: 0.7,
          opacity: 0,
          filter: 'blur(12px)',
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.3
        });
      }

      // Description paragraphs slide up
      const descs = sec.querySelectorAll('.desc-text');
      if (descs && descs.length > 0) {
        gsap.from(descs, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 50%',
          },
          y: 30,
          opacity: 0,
          filter: 'blur(4px)',
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          delay: 0.4
        });
      }
      
      // Ghost number floats up
      const ghostNumber = sec.querySelector('.ghost-number');
      if (ghostNumber) {
        gsap.from(ghostNumber, {
          scrollTrigger: {
            trigger: sec,
            start: 'top 80%',
          },
          y: 100,
          opacity: 0,
          scale: 0.7,
          duration: 1.8,
          ease: 'power2.out'
        });
      }

      // Background image parallax + zoom
      const parallaxImg = sec.querySelector('.parallax-img');
      if (parallaxImg) {
        gsap.fromTo(parallaxImg, 
          { scale: 1.2, y: 40 },
          {
            scrollTrigger: {
              trigger: sec,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2
            },
            scale: 1.05,
            y: -40,
            ease: 'none'
          }
        );
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="bg-bg-main text-text-main">
      {/* Top Title Bar with shimmer */}
      <div className="w-full bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 py-5 text-center text-white font-bold tracking-[0.25em] uppercase text-sm relative overflow-hidden">
        <span className="relative z-10">{t('home.connect_blocks.tag')}</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" style={{ animation: 'shimmer-sweep 4s ease-in-out infinite' }} />
      </div>

      {blocks.map((block, idx) => (
        <section key={block.id} className="relative min-h-[90vh] flex items-center py-16 md:py-24 connect-block overflow-hidden">
          {/* Background Image with parallax */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img loading="lazy" 
              src={block.image} 
              alt={block.hl} 
              className="parallax-img w-full h-full object-cover"
              style={{ opacity: 0.85 }}
            />
            {/* Premium multi-layer gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/75 to-bg-main/20" />
            <div className={`absolute inset-0 bg-gradient-to-${block.alignRight ? 'l' : 'r'} from-bg-main/60 via-transparent to-transparent`} />
          </div>

          <div className="container mx-auto px-4 max-w-7xl relative z-10">
            <div className={`flex flex-col ${block.alignRight ? 'items-end text-right' : 'items-start text-left'}`}>
              
              <div className="content-wrapper max-w-2xl relative">
                {/* Animated accent bar */}
                <div className={`accent-bar absolute ${block.alignRight ? 'right-0' : 'left-0'} -top-4 w-1 h-20 bg-gradient-to-b ${block.gradient} rounded-full origin-top`} />
                
                <div className={`eyebrow-text inline-flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-sm font-bold mb-8 tracking-widest uppercase text-sm ${
                  idx === 1 
                    ? 'text-accent-orange bg-accent-orange/10 border-accent-orange/20' 
                    : idx === 2 
                      ? 'text-orange-500 bg-orange-500/10 border-orange-500/20'
                      : 'text-primary-500 bg-primary-500/10 border-primary-500/20'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                  {block.eyebrow}
                </div>
                
                <h2 className="text-4xl md:text-6xl lg:text-8xl font-black leading-[0.9] mb-8">
                  {(Array.isArray(block.title) ? block.title : [block.title]).map((line, i) => (
                    <React.Fragment key={i}>
                      <span className="title-word text-text-main/90 block">{line}</span>
                    </React.Fragment>
                  ))}
                  <em className={`hl-word text-transparent bg-clip-text bg-gradient-to-r ${block.gradient} not-italic block mt-2`}>
                    {block.hl}
                  </em>
                </h2>
                
                <p className="desc-text text-xl md:text-2xl text-text-main/90 font-medium mb-6 leading-relaxed">
                  {block.subtitle}
                </p>
                
                <p className="desc-text text-lg text-text-main/60 leading-relaxed max-w-xl">
                  {block.desc}
                </p>
              </div>

            </div>
          </div>

          {/* Ghost Number with gradient */}
          <div className={`ghost-number absolute bottom-0 ${block.alignRight ? 'left-0' : 'right-0'} text-[25vw] font-black leading-none pointer-events-none select-none z-0`}>
            <span className={`text-transparent bg-clip-text bg-gradient-to-b ${block.gradient} opacity-[0.04]`}>
              {block.id}
            </span>
          </div>
          
          {/* Scroll Indicator (only first block) */}
          {idx === 0 && (
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40 animate-bounce z-10">
              <div className="w-px h-16 bg-gradient-to-b from-transparent to-text-main/50" />
              <span className="text-xs uppercase tracking-widest font-bold text-text-main/60">{t('home.connect_blocks.scroll')}</span>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
