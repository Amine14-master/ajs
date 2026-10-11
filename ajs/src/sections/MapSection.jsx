import React from 'react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { MapPin, Navigation } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function MapSection() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="carte">
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div 
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-orange to-yellow-500 text-white flex items-center justify-center shadow-lg shadow-accent-orange/20">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-black text-2xl text-slate-800 leading-tight mb-1">{t('home.map.title')}</h3>
              <p className="text-slate-500 font-medium">{t('home.map.address')}</p>
            </div>
          </div>
          <Button 
            href="https://maps.app.goo.gl/P2rJgZ7T3b5X7L4K7" 
            target="_blank" 
            variant="outline"
            className="flex items-center gap-2 group !border-slate-200 hover:!border-primary-500/50 hover:!bg-white"
          >
            <Navigation size={18} className="text-primary-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            {t('home.map.btn')}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard className="w-full h-[500px] p-2 relative overflow-hidden border-slate-200 shadow-xl shadow-slate-200/50" innerClassName="h-full" noTilt>
            <div className="absolute top-6 right-6 z-10 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 font-bold text-slate-800">
                <div className="w-2 h-2 rounded-full bg-accent-orange animate-pulse" />
                {t('home.map.tag')}
              </div>
            </div>
            <iframe
              title="Centre des Conventions d'Oran"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.204561877478!2d-0.584382123531121!3d35.745802126270634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7e62a129035f29%3A0xc3f605cbab29b26b!2sCentre%20Des%20Conventions%20d&#39;Oran!5e0!3m2!1sfr!2sdz!4v1717616645601!5m2!1sfr!2sdz"
              className="w-full h-full rounded-[14px] border-0 filter grayscale-[20%] contrast-[1.05]"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
