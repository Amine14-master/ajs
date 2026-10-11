import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, User, ArrowRight, AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';

export default function Programme() {
  const { t } = useTranslation();

  const [activeDay, setActiveDay] = useState('day1');

  const scheduleData = [
    {
      id: 'day1',
      name: t('home.programme.day1.name', 'Jour 1'),
      date: t('home.programme.day1.date', 'Dimanche 10 janvier 2027'),
      events: [
        {
          id: 'e1',
          type: 'Cérémonie',
          title: t('home.programme.day1.events.0.title', 'Ouverture'),
          desc: t('home.programme.day1.events.0.desc', 'Ouverture officielle, rencontres entreprises-talents et conférences sur l’évolution du marché du travail.'),
          time: '09:00 - 18:00',
          location: 'CCO'
        }
      ]
    },
    {
      id: 'day2',
      name: t('home.programme.day2.name', 'Jour 2'),
      date: t('home.programme.day2.date', 'Lundi 11 janvier 2027'),
      events: [
        {
          id: 'e2',
          type: 'Atelier',
          title: t('home.programme.day2.events.0.title', 'Ateliers & Formations'),
          desc: t('home.programme.day2.events.0.desc', 'Ateliers carrière, recrutement, formation, entrepreneuriat et nouvelles compétences.'),
          time: '09:00 - 18:00',
          location: 'CCO'
        }
      ]
    },
    {
      id: 'day3',
      name: t('home.programme.day3.name', 'Jour 3'),
      date: t('home.programme.day3.date', 'Mardi 12 janvier 2027'),
      events: [
        {
          id: 'e3',
          type: 'Networking',
          title: t('home.programme.day3.events.0.title', 'Networking'),
          desc: t('home.programme.day3.events.0.desc', 'Networking, rencontres professionnelles et clôture de l’édition.'),
          time: '09:00 - 18:00',
          location: 'CCO'
        }
      ]
    }
  ];

  const loading = false;

  return (
    <section id="programme" className="py-16 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div 
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm">
            <Calendar size={16} className="text-primary-500" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.programme.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 leading-[1.1]">
            {t('home.programme.title_1')} <span className="gradient-text-animated">{t('home.programme.title_2')}</span>
          </h2>
          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t('home.programme.desc')}
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          className="grid grid-cols-3 gap-2 sm:flex sm:justify-center sm:gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {scheduleData.map((day) => (
            <button
              key={day.id}
              onClick={() => setActiveDay(day.id)}
              className={`group flex flex-col items-center px-2 py-3 sm:px-6 md:px-8 md:py-4 rounded-xl md:rounded-2xl border transition-all duration-500 relative overflow-hidden ${
                activeDay === day.id
                  ? 'bg-primary-600 border-primary-500 text-white shadow-[0_15px_30px_rgba(249,115,22,0.3)] scale-105'
                  : 'bg-white/80 backdrop-blur-md border-slate-200 text-slate-600 hover:border-primary-500/50 hover:bg-white hover:-translate-y-1'
              }`}
            >
              {activeDay === day.id && (
                <motion.div layoutId="activeTab" className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500" />
              )}
              <span className="relative z-10 font-black text-sm sm:text-xl mb-1 text-center">{day.name}</span>
              <span className={`relative z-10 text-[10px] sm:text-sm font-medium text-center ${activeDay === day.id ? 'text-white/90' : 'text-slate-400 group-hover:text-primary-500/70'}`}>
                {day.date}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-3xl p-5 md:p-10 shadow-[0_30px_60px_rgba(0,0,0,0.04)] relative z-10 min-h-[300px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mb-4"></div>
              <p className="text-slate-500">Chargement du programme...</p>
            </div>
          ) : scheduleData.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <AlertCircle size={48} className="text-slate-300 mb-4" />
              <h3 className="text-xl font-bold text-slate-700 mb-2">Programme bientôt disponible</h3>
              <p className="text-slate-500">Le programme détaillé sera annoncé prochainement.</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {scheduleData.map((day) => (
                activeDay === day.id && (
                  <motion.div
                    key={day.id}
                    initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(4px)' }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col gap-8"
                  >
                    {day.events?.length > 0 ? (
                      day.events.map((event, idx) => (
                        <motion.div 
                          key={event.id || idx} 
                          className="flex flex-col md:flex-row gap-6 md:gap-10 group relative"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                          {/* Timeline Line (Desktop) */}
                          {idx !== day.events.length - 1 && (
                            <div className="hidden md:block absolute left-[150px] top-10 bottom-[-2rem] w-px bg-slate-200 group-hover:bg-primary-200 transition-colors duration-500" />
                          )}
                          
                          {/* Time */}
                          <div className="md:w-[120px] shrink-0 pt-2 flex items-start gap-2 text-primary-500 font-bold">
                            <Clock size={18} className="mt-0.5 shrink-0" />
                            <span className="text-lg">{event.time?.split(' - ')[0]}</span>
                          </div>

                          {/* Marker */}
                          <div className="hidden md:flex flex-col items-center z-10 pt-2.5">
                            <div className="w-5 h-5 rounded-full bg-white border-4 border-slate-200 group-hover:border-primary-500 group-hover:bg-primary-50 transition-all duration-300 shadow-[0_0_0_4px_rgba(255,255,255,1)]" />
                          </div>

                          {/* Content Card */}
                          <div className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl p-5 md:p-6 group-hover:bg-white group-hover:border-primary-500/20 group-hover:shadow-[0_20px_40px_rgba(249,115,22,0.06)] group-hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary-500 to-accent-orange transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out" />
                            
                            <div className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-bold uppercase tracking-wider rounded-lg mb-4 border border-primary-100">
                              {event.type}
                            </div>
                            
                            <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">
                              {event.title}
                            </h3>
                            
                            <p className="text-slate-500 mb-5 leading-relaxed">{event.desc}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-500">
                              {event.speaker && (
                                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                                  <User size={14} className="text-primary-500" />
                                  {event.speaker}
                                </div>
                              )}
                              {event.location && (
                                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                                  <MapPin size={14} className="text-accent-orange" />
                                  {event.location}
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center text-slate-500 py-8">
                        Aucun événement pour cette journée pour le moment.
                      </div>
                    )}
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          )}
        </div>

      </div>
    </section>
  );
}
