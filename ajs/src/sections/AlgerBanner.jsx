import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';

export default function AlgerBanner() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full overflow-hidden bg-slate-900 text-white py-16 lg:py-24 font-sans">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/30 via-slate-900 to-purple-600/30" />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex-1 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6 backdrop-blur-md"
            >
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-sm font-bold tracking-widest uppercase text-white/90">
                {t('alger_banner.badge', 'Annonce Officielle')}
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.1] mb-6"
            >
              <span className="sm:whitespace-nowrap">ALGERIA&nbsp;JOB&nbsp;SUMMIT</span> <span className="text-primary-500 sm:whitespace-nowrap">ALGER 2027</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl md:text-2xl text-slate-300 font-medium leading-relaxed mb-8 border-l-4 border-primary-500 pl-4 sm:pl-6"
            >
              {t('alger_banner.subtitle', 'Des talents. Des rencontres. Des opportunités qui changent l\'avenir.')}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 text-slate-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Calendar size={24} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    {t('alger_banner.date_label', 'Dates')}
                  </p>
                  <p className="font-semibold">
                    {t('alger_banner.date_value', 'Juin 2027')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin size={24} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                    {t('alger_banner.loc_label', 'Lieu')}
                  </p>
                  <p className="font-semibold">
                    {t('alger_banner.loc_value', 'Alger (annoncé prochainement)')}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex-shrink-0 w-full lg:w-auto"
          >
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10 text-center max-w-md mx-auto">
              <h3 className="text-2xl font-bold mb-4">
                {t('alger_banner.cta_title', 'Rejoignez l\'édition d\'Alger')}
              </h3>
              <p className="text-slate-400 mb-8">
                {t('alger_banner.cta_desc', 'Ne manquez pas l\'événement recrutement et formation de la capitale. Restez informé de l\'ouverture des inscriptions.')}
              </p>
              <Button as={Link} to="/#contact" variant="primary" className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-lg font-bold shadow-[0_10px_30px_rgba(249,115,22,0.2)]">
                <span>{t('alger_banner.cta_btn', 'Être informé(e)')}</span>
                <ArrowRight size={20} />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
