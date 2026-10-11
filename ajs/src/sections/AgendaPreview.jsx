import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';

export default function AgendaPreview() {
  const { t } = useTranslation();

  return (
    <section className="py-24 md:py-32 relative overflow-hidden bg-slate-900 border-y border-white/5" id="agenda-preview">
      {/* Decorative Background */}
      <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[800px] h-full bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-primary-900/40 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Text / Info */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8 backdrop-blur-sm"
            >
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">{t('home.agenda_preview.tag')}</span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-[1.1]"
            >
              {t('home.agenda_preview.title_1')} <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-purple-400 to-yellow-400">{t('home.agenda_preview.title_2')}</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg md:text-xl text-white/70 mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              {t('home.agenda_preview.desc')}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 max-w-2xl mx-auto lg:mx-0"
            >
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 group hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 text-primary-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Calendar size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/50 uppercase font-bold tracking-wider mb-0.5">{t('home.agenda_preview.date_label')}</p>
                  <p className="text-white font-bold">{t('home.agenda_preview.date_value')}</p>
                </div>
              </div>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Centre+de+Conventions+d'Oran"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 group hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-yellow-400/20 text-yellow-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-white/50 uppercase font-bold tracking-wider mb-0.5">{t('home.agenda_preview.location_label')}</p>
                  <p className="text-white font-bold text-sm leading-tight group-hover:text-yellow-400 transition-colors">{t('home.agenda_preview.location_value')}</p>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right CTA Card */}
          <motion.div 
            initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-5/12"
          >
            <div className="glass-panel p-8 md:p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary-500/20 to-transparent rounded-bl-[100px] -z-10 transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-yellow-500" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20">
                  <Clock size={20} />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/20 -ml-4">
                  <Users size={20} />
                </div>
              </div>

              <h3 className="text-3xl font-black text-white mb-4 leading-tight">{t('home.agenda_preview.ready_title')}</h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                {t('home.agenda_preview.ready_desc')}
              </p>
              
              <div className="flex flex-col gap-4">
                <Button as={Link} to="/register/visitor" variant="primary" className="w-full justify-center py-4 text-base font-bold shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)] transition-all">
                  {t('home.agenda_preview.btn_register')}
                </Button>
                <Button as={Link} to="/exposants" variant="outline" className="w-full justify-center py-4 text-base font-bold group !bg-white/5 !border-white/20 hover:!bg-white/10 hover:!border-white/30 !text-white">
                  {t('home.agenda_preview.btn_all')}
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform text-yellow-400" />
                </Button>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
