import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue } from 'firebase/database';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SetifGallery from '../components/SetifGallery';

export default function AgendaPage() {
  const { t } = useTranslation();

  const [programmeDays, setProgrammeDays] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const programmeRef = ref(db, 'programme');
    const unsubscribe = onValue(programmeRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const parsedDays = Object.keys(data).map(key => ({
          id: key,
          ...data[key],
          events: data[key].events ? Object.keys(data[key].events).map(eKey => ({
            id: eKey,
            ...data[key].events[eKey]
          })).sort((a, b) => a.order - b.order) : []
        })).sort((a, b) => a.order - b.order);
        setProgrammeDays(parsedDays);
      } else {
        setProgrammeDays([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const upcomingEvent = {
    title: t('agenda_page.event_oran_title', 'Algeria Job Summit â€“ Ã‰dition Oran'),
    date: t('agenda_page.event_oran_date', '10â€“12 janvier 2027'),
    time: t('agenda_page.event_oran_time', '09:00 â€“ 18:00'),
    location: t('agenda_page.event_oran_loc', 'Centre des Conventions d\'Oran â€“ CCO'),
    description: t('agenda_page.event_oran_desc', 'Rejoignez-nous pour la prochaine Ã©dition majeure de l\'Algeria Job Summit Ã  Oran. Un carrefour incontournable pour les opportunitÃ©s professionnelles, l\'entrepreneuriat et l\'innovation dans l\'Ouest algÃ©rien.'),
    highlights: [
      t('agenda_page.event_oran_h1', 'Espace d\'exposition avec plus de 100 entreprises et institutions'),
      t('agenda_page.event_oran_h2', 'Cycle de confÃ©rences et panels animÃ©s par des experts'),
      t('agenda_page.event_oran_h3', 'Ateliers de coaching CV et prÃ©paration aux entretiens'),
      t('agenda_page.event_oran_h4', 'Espace networking VIP pour dÃ©cideurs et recruteurs')
    ]
  };

  const pastEvents = [
    {
      title: t('agenda_page.event_past1_title', 'Algeria Job Summit â€“ Ã‰dition Alger'),
      date: t('agenda_page.event_past1_date', '12 â€“ 14 Mai 2024'),
      location: t('agenda_page.event_past1_loc', 'Safex, Alger'),
      status: t('agenda_page.status_done', 'TerminÃ©')
    },
    {
      title: t('agenda_page.event_past2_title', 'AJS Tech & Innovation'),
      date: t('agenda_page.event_past2_date', 'Octobre 2023'),
      location: t('agenda_page.event_past2_loc', 'Oran, AlgÃ©rie'),
      status: t('agenda_page.status_done', 'TerminÃ©')
    }
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50 relative overflow-hidden">
      
      {/* Light White-Blue Header Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-[520px] bg-gradient-to-b from-sky-100/80 via-sky-50/60 to-slate-50 -z-10" />
      <div className="absolute top-10 right-10 w-[600px] h-[600px] bg-secondary-400/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 pt-8"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring" }}
            className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 border border-sky-200/80 shadow-md text-secondary-500"
          >
            <Calendar size={32} />
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tight">
            {t('agenda_page.title_1', 'Notre')} <span className="bg-gradient-to-r from-secondary-500 via-amber-500 to-primary-600 bg-clip-text text-transparent">{t('agenda_page.title_2', 'Agenda')}</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            {t('agenda_page.desc', 'DÃ©couvrez nos prochains Ã©vÃ©nements et prÃ©parez-vous Ã  transformer votre avenir professionnel avec l\'Algeria Job Summit.')}
          </p>
        </motion.div>

        {/* Upcoming Event Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-white rounded-[2.5rem] shadow-xl border border-slate-200/80 overflow-hidden mb-24"
        >
          <div className="grid lg:grid-cols-12 gap-0">
            {/* Left Info Column */}
            <div className="lg:col-span-7 p-8 md:p-12 lg:p-14 relative z-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary-50 text-secondary-700 font-bold rounded-full text-xs uppercase tracking-wider mb-6 border border-secondary-200/80 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse" />
                  {t('agenda_page.tag', 'Prochain Ã‰vÃ©nement')}
                </div>
                
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight leading-tight">
                  {upcomingEvent.title}
                </h2>
                
                <p className="text-base text-slate-600 font-medium mb-8 leading-relaxed">
                  {upcomingEvent.description}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">{t('agenda_page.lbl_date', 'Date')}</p>
                      <p className="font-bold text-slate-900 text-sm">{upcomingEvent.date}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">{t('agenda_page.lbl_time', 'Heure')}</p>
                      <p className="font-bold text-slate-900 text-sm">{upcomingEvent.time}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 sm:col-span-2">
                    <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">{t('agenda_page.lbl_loc', 'Lieu')}</p>
                      <p className="font-bold text-slate-900 text-sm">{upcomingEvent.location}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-100">
                <Link 
                  to="/register/visitor" 
                  className="bg-gradient-to-r from-secondary-500 via-secondary-600 to-amber-500 text-white font-extrabold px-7 py-3.5 rounded-2xl shadow-lg shadow-secondary-500/25 hover:shadow-xl hover:scale-105 transition-all text-sm uppercase tracking-wider"
                >
                  {t('agenda_page.btn_register', 'S\'inscrire maintenant')}
                </Link>
                <Link 
                  to="/exposants" 
                  className="bg-white border-2 border-slate-200 text-slate-700 hover:border-primary-500 hover:text-primary-600 font-bold px-7 py-3.5 rounded-2xl shadow-xs hover:shadow-md transition-all text-sm uppercase tracking-wider"
                >
                  {t('agenda_page.btn_exhibit', 'Devenir Exposant')}
                </Link>
              </div>
            </div>
            
            {/* Right Schedule Column (Sleek Dark Slate Box) */}
            <div className="lg:col-span-5 bg-slate-900 p-8 md:p-12 text-white relative overflow-hidden flex flex-col justify-between">
              {/* Decorative subtle glows */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-2 border-b border-slate-800 pb-4">
                  <Sparkles className="text-secondary-400" size={20} />
                  {t('agenda_page.program_title', 'Programme des Sessions')}
                </h3>
                
                {programmeDays.length > 0 ? (
                  <div className="space-y-6 overflow-y-auto custom-scrollbar max-h-[420px] pr-2">
                    {programmeDays.map((day) => (
                      <div key={day.id} className="space-y-3">
                        <h4 className="text-base font-bold text-amber-400 border-b border-slate-800 pb-2 flex items-center justify-between">
                          <span>{day.title}</span>
                          <span className="text-slate-400 text-xs font-medium">{day.date}</span>
                        </h4>
                        <ul className="space-y-4">
                          {day.events.map((event) => (
                            <li key={event.id} className="flex items-start gap-3 bg-slate-800/80 p-3.5 rounded-2xl border border-slate-700/60">
                              <div className="bg-primary-500/20 px-2.5 py-1 rounded-lg text-xs font-black text-primary-300 shrink-0 border border-primary-500/30">
                                {event.time}
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-white font-bold text-sm block leading-snug">{event.title}</span>
                                {event.speaker && <span className="text-slate-300 text-xs font-medium block mt-1">ðŸ—£ï¸ {event.speaker}</span>}
                                {event.location && <span className="text-slate-400 text-xs font-medium block mt-0.5">ðŸ“ {event.location}</span>}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {upcomingEvent.highlights.map((highlight, idx) => (
                      <motion.li 
                        key={idx}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.08, duration: 0.4 }}
                        className="flex items-start gap-3 bg-slate-800/70 p-3.5 rounded-2xl border border-slate-700/50"
                      >
                        <CheckCircle2 size={18} className="text-secondary-400 shrink-0 mt-0.5" />
                        <span className="text-slate-200 text-sm font-medium leading-snug">{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline / Past Events */}
        <div className="max-w-4xl mx-auto">
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-black text-slate-900 mb-12 text-center tracking-tight"
          >
            {t('agenda_page.past_title', 'Ã‰vÃ©nements PrÃ©cÃ©dents')}
          </motion.h3>
          
          <div className="relative border-l-4 border-sky-200 ml-6 md:ml-12 space-y-8 pb-8">
            {pastEvents.map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Timeline dot */}
                <div className="absolute -left-[15px] top-4 w-7 h-7 rounded-full bg-sky-100 border-4 border-white shadow-md flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-600"></div>
                </div>
                
                <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200/90 hover:shadow-md transition-shadow">
                  <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 font-extrabold text-xs rounded-full uppercase tracking-wider mb-3">
                    {event.status}
                  </div>
                  <h4 className="text-2xl font-black text-slate-900 mb-3">{event.title}</h4>
                  <div className="flex flex-wrap items-center gap-6 text-slate-600 font-medium text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-primary-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-primary-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/archive" 
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-8 rounded-full shadow-md hover:scale-105 transition-all text-sm uppercase tracking-wider"
            >
              {t('agenda_page.btn_archive', 'Explorer les Galeries Photos')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        {/* Sétif 2026 Gallery */}
        <SetifGallery />

      </div>
    </div>
  );
}
