import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Play, Camera, Film, ZoomIn } from 'lucide-react';

const images = Array.from({ length: 13 }, (_, i) => ({
  id: i + 1,
  src: `/images/archive/setif-2026/setif-${i + 1}.jpeg`,
  alt: `Algeria Job Summit – Sétif 2026 – Photo ${i + 1}`,
}));

const video = {
  src: '/images/archive/setif-2026/setif-highlight.mp4',
  poster: '/images/archive/setif-2026/setif-3.jpeg',
};

/* ── 3D Tilt Card for Photos ── */
function TiltCard({ children, className = '', onClick, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 300, damping: 30 });
  const glareX = useTransform(x, [0, 1], ['-100%', '200%']);
  const glareY = useTransform(y, [0, 1], ['-100%', '200%']);

  const handleMouse = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`relative break-inside-avoid group cursor-pointer ${className}`}
    >
      {/* Glass border wrapper */}
      <div className="relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/20 shadow-lg shadow-black/5 hover:shadow-2xl hover:shadow-primary-500/10 transition-shadow duration-500">
        {children}
        {/* Glare overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.15) 0%, transparent 60%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function SetifGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const sectionContentRef = useRef(null);

  const openLightbox = useCallback((idx) => setLightboxIndex(idx), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, []);

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  return (
    <section className="mt-32 mb-12 relative" ref={sectionContentRef}>
      {/* Ambient background blurs */}
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-primary-500/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-secondary-500/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-400/6 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center mb-10 relative z-10"
      >
        {/* Glass pill badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 mb-7 rounded-full text-xs font-bold uppercase tracking-[0.15em] bg-white/60 backdrop-blur-xl border border-white/50 text-slate-600 shadow-lg shadow-black/[0.03]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-secondary-500 animate-pulse" />
          <Camera size={13} className="text-secondary-500" />
          Retour en images
        </motion.div>

        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-5 leading-[1.1]">
          Édition{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-primary-600 via-secondary-500 to-amber-500 bg-clip-text text-transparent">
              Sétif 2026
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-primary-600 via-secondary-500 to-amber-500 rounded-full origin-left"
            />
          </span>
        </h2>
        <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl mx-auto leading-relaxed mb-8">
          Revivez les moments forts de l'Algeria Job Summit à travers notre rétrospective officielle.
        </p>
      </motion.div>

      {/* ── Hero Video ── */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative max-w-5xl mx-auto mb-14 group px-4"
      >
        {/* Glass frame */}
        <div className="relative rounded-[2rem] overflow-hidden bg-white/10 backdrop-blur-sm border border-white/30 shadow-2xl shadow-slate-900/10">
          <div className="aspect-video relative overflow-hidden">
            {showVideo ? (
              <video
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  src={video.poster}
                  alt="Vidéo highlight – AJS Sétif 2026"
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                />
                {/* Cinematic gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

                {/* Play button */}
                <button
                  onClick={() => setShowVideo(true)}
                  aria-label="Lire la vidéo highlight"
                  className="absolute inset-0 flex items-center justify-center z-10"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.92 }}
                    className="relative"
                  >
                    {/* Ping ring */}
                    <div className="absolute inset-0 w-22 h-22 md:w-28 md:h-28 rounded-full bg-white/20 animate-ping" style={{ animationDuration: '2.5s' }} />
                    {/* Glass button */}
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/20 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-2xl shadow-black/20 relative z-10">
                      <Play size={32} className="text-white ml-1 drop-shadow-lg" fill="currentColor" />
                    </div>
                  </motion.div>
                </button>

                {/* Bottom glass label */}
                <div className="absolute bottom-5 left-5 z-10">
                  <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 text-white text-sm font-semibold shadow-lg">
                    <Film size={15} className="text-secondary-400" />
                    Highlight Vidéo Officiel
                  </div>
                </div>

                {/* Top-right glass badge */}
                <div className="absolute top-5 right-5 z-10">
                  <div className="px-3 py-1.5 bg-white/10 backdrop-blur-xl rounded-lg border border-white/20 text-white/80 text-xs font-bold tracking-wider uppercase">
                    Sétif 2026
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* ── Masonry Photo Gallery ── */}
      <motion.div
        layout
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto relative z-10 px-4"
      >
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 [column-fill:_balance] space-y-3 md:space-y-4">
          {images.map((img, idx) => (
            <TiltCard key={img.id} index={idx} onClick={() => openLightbox(idx)}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-end p-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur-md rounded-lg border border-white/20 text-white text-xs font-semibold translate-y-3 group-hover:translate-y-0 transition-transform duration-400">
                  <ZoomIn size={13} />
                  Agrandir
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </motion.div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-2xl flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Glass close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-5 right-5 z-20 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            {/* Glass counter pill */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 bg-white/10 backdrop-blur-xl rounded-full border border-white/10 text-white/80 text-sm font-semibold tabular-nums tracking-wide">
              {lightboxIndex + 1}
              <span className="text-white/30 mx-1.5">/</span>
              {images.length}
            </div>

            {/* Nav buttons */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              aria-label="Photo précédente"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
              aria-label="Photo suivante"
            >
              <ChevronRight size={22} />
            </button>

            {/* Image with glass frame */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.88, rotateY: -5 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.88, rotateY: 5 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
              onClick={(e) => e.stopPropagation()}
              style={{ perspective: 1000 }}
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-w-[90vw] max-h-[85vh] object-contain"
              />
            </motion.div>

            {/* Thumbnail strip */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-1.5 px-3 py-2 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 max-w-[90vw] overflow-x-auto scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(idx); }}
                  className={`w-12 h-9 rounded-lg overflow-hidden border-2 transition-all duration-200 shrink-0 ${
                    idx === lightboxIndex
                      ? 'border-white/80 scale-110 shadow-lg'
                      : 'border-transparent opacity-50 hover:opacity-80'
                  }`}
                >
                  <img src={img.src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
