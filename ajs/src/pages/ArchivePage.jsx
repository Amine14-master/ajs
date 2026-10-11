import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Video, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ArchivePage() {
  const { t } = useTranslation();
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mediaItems = [
    { type: 'video', src: '/images/WhatsApp Video 2026-10-04 at 09.38.34.mp4' },
    { type: 'video', src: '/assets/images/staf/++++ (2).mp4' },
    { type: 'video', src: '/assets/images/staf/++++ (3).mp4' },
    { type: 'image', src: '/assets/images/staf/IMG-20260327-WA0010++++ (1).jpg' },
    { type: 'image', src: '/assets/images/staf/IMG-20260327-WA0010++++ (2).jpg' },
    { type: 'image', src: '/assets/images/staf/IMG-20260327-WA0010++++ (3).jpg' },
    { type: 'image', src: '/assets/images/staf/IMG_7596.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_7620.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_7627.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_7630.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_7659.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_7854.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8254.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8259.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8262.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8274.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8275.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8281.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8318.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8420.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_8442.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_9621.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_9637.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_9723.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_9762.JPG' },
    { type: 'image', src: '/assets/images/staf/IMG_9765.JPG' },
    { type: 'image', src: '/images/WhatsApp Image 2026-09-30 at 09.18.31.jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03 (1).jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03 (2).jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03.jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (1).jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (2).jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (3).jpeg' },
    { type: 'image', src: '/assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04.jpeg' }
  ].map((m, i) => ({ id: i + 1, ...m, alt: `Archive Media ${i + 1}` }));

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedMedia(mediaItems[index]);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedMedia(null);
    document.body.style.overflow = 'auto';
  };

  useEffect(() => {
    if (selectedMedia) {
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowRight') {
          const newIndex = (currentIndex + 1) % mediaItems.length;
          setCurrentIndex(newIndex);
          setSelectedMedia(mediaItems[newIndex]);
        }
        if (e.key === 'ArrowLeft') {
          const newIndex = (currentIndex - 1 + mediaItems.length) % mediaItems.length;
          setCurrentIndex(newIndex);
          setSelectedMedia(mediaItems[newIndex]);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedMedia, currentIndex]);

  const nextMedia = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex + 1) % mediaItems.length;
    setCurrentIndex(newIndex);
    setSelectedMedia(mediaItems[newIndex]);
  };

  const prevMedia = (e) => {
    e.stopPropagation();
    const newIndex = (currentIndex - 1 + mediaItems.length) % mediaItems.length;
    setCurrentIndex(newIndex);
    setSelectedMedia(mediaItems[newIndex]);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-96 bg-primary-50 rounded-bl-[100px] -z-10" />
      <div className="absolute top-40 left-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16 pt-10"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <ImageIcon className="text-primary-600" size={32} />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-black text-text-main mb-6 tracking-tight">
            {t('archive_page.title_1')} <span className="text-primary-600">{t('archive_page.title_2')}</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            {t('archive_page.desc')}
          </p>
        </motion.div>

        {/* Masonry Gallery */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {mediaItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              className="relative group overflow-hidden rounded-3xl cursor-pointer break-inside-avoid shadow-sm hover:shadow-xl transition-all duration-500"
              onClick={() => openModal(idx)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              
              {item.type === 'video' ? (
                <video 
                  src={item.src} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <img loading="lazy" 
                  src={item.src} 
                  alt={item.alt} 
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              )}
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 pointer-events-none">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 mb-2">
                  {item.type === 'video' ? <Video size={18} className="text-white" /> : <ImageIcon size={18} className="text-white" />}
                </div>
                <h3 className="text-white font-bold text-lg">{t('archive_page.item_title')}</h3>
                <p className="text-white/70 text-sm">{t('archive_page.item_subtitle')}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex items-center justify-center"
            onClick={closeModal}
          >
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-12 sm:h-12 bg-slate-100/90 hover:bg-slate-200 active:scale-95 rounded-full flex items-center justify-center text-text-main/90 transition-all z-[110] shadow-md border border-slate-200"
              onClick={closeModal}
              aria-label="Fermer"
            >
              <X size={20} className="sm:hidden" />
              <X size={24} className="hidden sm:block" />
            </button>

            {/* Navigation Buttons */}
            <button 
              className="absolute left-2 sm:left-4 md:left-10 w-10 h-10 sm:w-14 sm:h-14 bg-slate-100/90 hover:bg-slate-200 active:scale-95 rounded-full flex items-center justify-center text-text-main/90 transition-all z-[110] shadow-md border border-slate-200"
              onClick={prevMedia}
              aria-label="Précédent"
            >
              <ChevronLeft size={22} className="sm:hidden" />
              <ChevronLeft size={32} className="hidden sm:block" />
            </button>
            <button 
              className="absolute right-2 sm:right-4 md:right-10 w-10 h-10 sm:w-14 sm:h-14 bg-slate-100/90 hover:bg-slate-200 active:scale-95 rounded-full flex items-center justify-center text-text-main/90 transition-all z-[110] shadow-md border border-slate-200"
              onClick={nextMedia}
              aria-label="Suivant"
            >
              <ChevronRight size={22} className="sm:hidden" />
              <ChevronRight size={32} className="hidden sm:block" />
            </button>

            {/* Media Container */}
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="relative max-w-6xl max-h-[85vh] w-full px-4 md:px-20 rounded-2xl overflow-hidden flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background blurred image to fill blank spaces */}
              <div className="absolute inset-0 z-0">
                {selectedMedia.type === 'video' ? (
                  <video src={selectedMedia.src} className="w-full h-full object-cover opacity-50 blur-3xl" autoPlay loop muted playsInline />
                ) : (
                  <img loading="lazy" src={selectedMedia.src} alt={selectedMedia.alt} className="w-full h-full object-cover opacity-50 blur-3xl" />
                )}
              </div>
              {selectedMedia.type === 'video' ? (
                <video 
                  src={selectedMedia.src} 
                  className="w-full h-full max-h-[80vh] object-contain rounded-xl shadow-2xl relative z-10"
                  autoPlay
                  controls
                  playsInline
                />
              ) : (
                <img loading="lazy" 
                  src={selectedMedia.src} 
                  alt={selectedMedia.alt} 
                  className="w-full h-full max-h-[80vh] object-contain rounded-xl shadow-2xl relative z-10"
                />
              )}
              <div className="absolute bottom-[-30px] left-0 w-full text-center text-white/50 text-sm">
                {currentIndex + 1} / {mediaItems.length}
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
