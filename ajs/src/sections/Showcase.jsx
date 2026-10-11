import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { useTranslation } from 'react-i18next';

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 1.05
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
    scale: 0.95
  })
};

const contentVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  visible: { 
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }
  },
  exit: { 
    opacity: 0, y: -20,
    transition: { duration: 0.3 }
  }
};

export default function Showcase() {
  const { t } = useTranslation();
  
  const slides = [
    {
      image: '/assets/images/staf/IMG_7596.JPG',
      title: t('home.showcase.slide1.title'),
      lead: t('home.showcase.slide1.lead'),
      buttons: [
        { text: t('home.showcase.slide1.btn1'), primary: true, link: "/sponsors" },
        { text: t('home.showcase.slide1.btn2'), primary: false, link: "/exhibitors" }
      ]
    },
    {
      image: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03.jpeg',
      title: t('home.showcase.slide2.title'),
      lead: t('home.showcase.slide2.lead'),
      buttons: [
        { text: t('home.showcase.slide2.btn1'), primary: true, link: "/sponsors" },
        { text: t('home.showcase.slide2.btn2'), primary: false, link: "/register/visitor" }
      ]
    },
    {
      image: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03 (1).jpeg',
      title: t('home.showcase.slide3.title'),
      lead: t('home.showcase.slide3.lead'),
      buttons: [
        { text: t('home.showcase.slide3.btn1'), primary: true, link: "/register/visitor" },
        { text: t('home.showcase.slide3.btn2'), primary: false, link: "/exposants" }
      ]
    }
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(c => (c + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setDirection(1);
    setCurrent(c => (c + 1) % slides.length);
  };
  const prev = () => {
    setDirection(-1);
    setCurrent(c => (c - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[80vh] min-h-[600px] w-full bg-bg-main overflow-hidden group">
      {/* Animated Slides with AnimatePresence */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div 
          key={current}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Image with Ken Burns effect */}
          <div className="absolute inset-0 bg-bg-main">
            <motion.img 
              src={slides[current].image} 
              alt={slides[current].title}
              className="w-full h-full object-cover opacity-60"
              initial={{ scale: 1 }}
              animate={{ scale: 1.08 }}
              transition={{ duration: 8, ease: 'linear' }}
            />
          </div>
          {/* Scrim Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="container mx-auto px-4 max-w-5xl text-center">
              <motion.div
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-xl">
                  {slides[current].title}
                </h2>
                <p className="text-xl md:text-2xl text-white/95 mb-10 font-medium drop-shadow-md">
                  {slides[current].lead}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  {slides[current].buttons.map((btn, bidx) => (
                    <motion.div
                      key={bidx}
                      className="inline-block"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + bidx * 0.1, duration: 0.5 }}
                    >
                      <Link 
                        to={btn.link}
                        className={`inline-block px-8 py-3 rounded-xl font-bold transition-all duration-300 shadow-lg magnetic-hover ${
                          btn.primary 
                            ? 'bg-primary-500 text-white hover:bg-primary-600 shadow-primary-500/30' 
                            : 'bg-white/15 backdrop-blur-md text-white border border-white/30 hover:bg-white/25'
                        }`}
                      >
                        {btn.text}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button 
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-border-subtle text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/25 hover:scale-110 transition-all duration-300"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/20 backdrop-blur-md border border-border-subtle text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white/25 hover:scale-110 transition-all duration-300"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots with progress indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > current ? 1 : -1);
              setCurrent(idx);
            }}
            className={`transition-all duration-500 rounded-full ${
              idx === current ? 'w-10 h-2.5 bg-primary-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Bottom shimmer line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent z-20" />
    </section>
  );
}
