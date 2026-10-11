import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Plus, Minus, MessageSquareText, HelpCircle, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(0);

  const faqData = [
    { q: t('home.faq.q1.q'), a: t('home.faq.q1.a') },
    { q: t('home.faq.q2.q'), a: t('home.faq.q2.a') },
    { q: t('home.faq.q3.q'), a: t('home.faq.q3.a') },
    { q: t('home.faq.q4.q'), a: t('home.faq.q4.a') }
  ];

  const itemVariants = {
    hidden: (i) => ({
      opacity: 0,
      x: i % 2 === 0 ? -40 : 40,
      y: 15,
      filter: 'blur(4px)'
    }),
    visible: (i) => ({
      opacity: 1,
      x: 0,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.1,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  };

  return (
    <section className="py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden" id="faq">
      {/* Decorative */}
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/3 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-orange/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm">
            <HelpCircle size={16} className="text-primary-500" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.faq.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-text-main mb-4 leading-[1.1]">
            {t('home.faq.title_1')} <span className="gradient-text-animated">{t('home.faq.title_2')}</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {t('home.faq.desc')}
          </p>
        </motion.div>

        {/* FAQ items */}
        <motion.div 
          className="flex flex-col gap-4 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div key={idx} custom={idx} variants={itemVariants}>
                <div className={`overflow-hidden transition-all duration-500 rounded-2xl bg-white/80 backdrop-blur-xl border shadow-[0_4px_20px_rgba(0,0,0,0.03)] ${isOpen ? 'border-primary-500/20 shadow-[0_15px_40px_rgba(249,115,22,0.08)]' : 'border-white/50 hover:border-primary-500/10'}`}>
                  <button 
                    className="w-full flex items-center justify-between p-6 text-left group"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className={`font-bold text-lg pr-8 transition-colors duration-300 ${isOpen ? 'text-primary-500' : 'text-text-main group-hover:text-primary-500'}`}>{item.q}</span>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 flex-shrink-0 ${isOpen ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rotate-180 scale-110 shadow-lg shadow-primary-500/30' : 'bg-primary-500/8 text-primary-500 group-hover:bg-primary-500/15'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-text-muted leading-relaxed border-t border-primary-500/10 pt-4">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-8 text-white shadow-[0_20px_60px_rgba(249,115,22,0.25)]">
            {/* Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" style={{ animation: 'shimmer-sweep 3s ease-in-out infinite' }} />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="text-2xl font-black mb-2">{t('home.faq.cta.title')}</h4>
                <p className="text-white/80">{t('home.faq.cta.desc')}</p>
              </div>
              <Button variant="primary" className="flex-shrink-0 flex items-center gap-2 !bg-white !text-primary-600 hover:!bg-white/90 shadow-xl hover:shadow-2xl rounded-xl">
                <MessageSquareText size={20} /> {t('home.faq.cta.btn')}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
