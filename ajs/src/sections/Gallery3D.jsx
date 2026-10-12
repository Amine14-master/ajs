import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X, Play, Image as ImageIcon, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const HIGHLIGHTS = [
  { id: 1, type: 'video', src: '/images/WhatsApp Video 2026-10-04 at 09.38.34.mp4', title: 'Les moments forts', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-2' },
  { id: 2, type: 'image', src: '/assets/images/staf/IMG_7596.JPG', title: 'Networking & Échanges', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 3, type: 'image', src: '/assets/images/staf/IMG_8254.JPG', title: 'Conférences & Ateliers', colSpan: 'col-span-1', rowSpan: 'row-span-1' },
  { id: 4, type: 'image', src: '/assets/images/staf/IMG_9723.JPG', title: 'Espace Exposition', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 5, type: 'video', src: '/assets/images/staf/staff-video-2.mp4', title: 'L\'ambiance AJS', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' },
  { id: 6, type: 'image', src: '/assets/images/staf/IMG_8318.JPG', title: 'Rencontres B2B', colSpan: 'col-span-1 md:col-span-2', rowSpan: 'row-span-1' }
];

export default function Gallery3D() {
  const { t } = useTranslation();
  const [selectedMedia, setSelectedMedia] = useState(null);

  const openModal = (media) => {
    setSelectedMedia(media);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedMedia(null);
    document.body.style.overflow = 'auto';
  };

  React.useEffect(() => {
    if (selectedMedia) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedMedia]);

  return (
    <section className="py-32 relative overflow-hidden bg-slate-50 border-y border-slate-200">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-100/50 via-slate-50/80 to-white pointer-events-none" />
      
      {/* Decorative orbiting particle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-primary-400 blur-sm" style={{ animation: 'orbit 12s linear infinite' }} />
        <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-secondary-400 blur-sm" style={{ animation: 'orbit 18s linear infinite reverse' }} />
      </div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-14 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 border border-slate-200 shadow-sm rounded-full mb-6 backdrop-blur-sm"
            >
              <Sparkles size={16} className="text-primary-500 animate-pulse" />
              <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.gallery.tag')}</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 max-w-2xl leading-[1.1]"
            >
              {t('home.gallery.title_1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-orange whitespace-nowrap">{t('home.gallery.title_2')}</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/archive" className="group inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-full transition-all duration-300 border border-slate-200 shadow-sm hover:shadow-md hover:border-primary-200">
              {t('nav.events_archives')}
              <ArrowRight size={18} className="text-primary-500 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[250px] gap-4 md:gap-5">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => openModal(item)}
              className={`relative rounded-3xl overflow-hidden cursor-pointer group ${item.colSpan} ${item.rowSpan} border-[4px] border-white shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-500`}
            >
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent z-10" />
              
              {item.type === 'video' ? (
                <video 
                  src={item.src} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  autoPlay loop muted playsInline
                />
              ) : (
                <img loading="lazy" 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              )}

              <div className="absolute bottom-6 left-6 z-20 flex items-center gap-4 group-hover:translate-y-[-8px] transition-transform duration-500">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 text-white group-hover:bg-primary-500 group-hover:border-primary-400 group-hover:scale-110 shadow-lg transition-all duration-300">
                  {item.type === 'video' ? <Play size={20} className="ml-1" /> : <ImageIcon size={20} />}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg md:text-xl drop-shadow-md whitespace-nowrap">{item.title}</h3>
                  <p className="text-white/80 text-sm font-medium uppercase tracking-wider drop-shadow-sm">{item.type === 'image' ? t('home.gallery.item_image') : t('home.gallery.item_video')}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {createPortal(
        <AnimatePresence>
          {selectedMedia && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed top-0 left-0 w-screen h-[100dvh] z-[100] bg-white/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-12"
              onClick={closeModal}
            >
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[110] w-10 h-10 sm:w-12 sm:h-12 bg-slate-100/90 backdrop-blur-xl rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-200 active:scale-95 transition-all duration-300 border border-slate-200 shadow-md"
                aria-label="Fermer"
              >
                <X size={20} className="sm:hidden" />
                <X size={24} className="hidden sm:block" />
              </button>
              <motion.div 
                initial={{ scale: 0.85, y: 30, filter: 'blur(10px)' }}
                animate={{ scale: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ scale: 0.85, y: 30, filter: 'blur(10px)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Background blurred image to fill blank spaces */}
                <div className="absolute inset-0 z-0">
                  {selectedMedia.type === 'video' ? (
                    <video src={selectedMedia.src} className="w-full h-full object-cover opacity-50 blur-3xl" autoPlay loop muted playsInline />
                  ) : (
                    <img loading="lazy" src={selectedMedia.src} alt={selectedMedia.title} className="w-full h-full object-cover opacity-50 blur-3xl" />
                  )}
                </div>
                {selectedMedia.type === 'video' ? (
                  <video src={selectedMedia.src} className="w-full h-auto max-h-[85vh] object-contain relative z-10" autoPlay controls playsInline />
                ) : (
                  <img loading="lazy" src={selectedMedia.src} alt={selectedMedia.title} className="w-full h-auto max-h-[85vh] object-contain relative z-10" />
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
