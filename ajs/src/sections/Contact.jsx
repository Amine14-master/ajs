import React, { useState, useMemo } from 'react';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Mail, Phone, MapPin, Clock, Send, ShieldCheck, CheckCircle2, Navigation } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { createRateLimiter } from '../utils/validation';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase';
import { ref, push, serverTimestamp } from 'firebase/database';
import { trackMetaEvent } from '../utils/metaPixel';

export default function Contact() {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);
  const rateLimiter = useMemo(() => createRateLimiter(60000, 3), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    const formData = new FormData(e.target);
    if (!rateLimiter.canAttempt()) { const waitSec = Math.ceil(rateLimiter.getTimeUntilReset() / 1000); setError(`Trop de tentatives. Veuillez reessayer dans ${waitSec} secondes.`); setIsSubmitting(false); return; } rateLimiter.recordAttempt(); const messageData = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone') || '',
      subject: formData.get('subject'),
      message: formData.get('message'),
      createdAt: serverTimestamp(),
      read: false
    };

    try {
      const messagesRef = ref(db, 'messages');
      await Promise.race([
        push(messagesRef, messageData),
        new Promise(resolve => setTimeout(resolve, 4000))
      ]);
      
      setIsSuccess(true);

      // Meta Pixel + CAPI Conversion Tracking (Contact)
      try {
        const nameParts = (messageData.name || '').trim().split(' ');
        const firstName = nameParts[0] || '';
        const lastName = nameParts.slice(1).join(' ') || '';
        
        trackMetaEvent('Contact', {
          content_name: 'Contact Form Message',
          content_category: messageData.subject || 'General Inquiry',
          status: 'sent'
        }, {
          email: messageData.email,
          phone: messageData.phone,
          firstName,
          lastName
        });
      } catch (metaErr) {
        console.warn('[Meta Tracking] Contact tracking error:', metaErr);
      }
      e.target.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error("Error saving message: ", err);
      setError("An error occurred while sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 md:py-32 bg-slate-900 relative overflow-hidden" id="contact">
      {/* Decorative Aurora Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent-orange/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 noise-overlay opacity-30" />
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <motion.div 
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6 backdrop-blur-sm">
            <Navigation size={16} className="text-orange-400" />
            <span className="text-orange-400 font-bold text-sm uppercase tracking-wider">{t('home.contact.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
            {t('home.contact.title_1')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-purple-400 to-yellow-400">{t('home.contact.title_2')}</span>
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            {t('home.contact.desc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Contact Info */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 shadow-2xl h-full p-8 md:p-10 rounded-3xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-500/10 rounded-full blur-[80px] pointer-events-none transition-all duration-700 group-hover:bg-primary-500/20" />
              
              <div className="relative z-10 mb-10">
                <p className="text-orange-400 font-bold mb-3 flex items-center gap-2 uppercase tracking-wider text-sm">
                  <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" /> {t('home.contact.info.tag', 'Informations')}
                </p>
                <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">{t('home.contact.info.title')}</h3>
                <p className="text-white/70 leading-relaxed text-sm md:text-base">{t('home.contact.info.desc')}</p>
              </div>

              <div className="flex flex-col gap-8 relative z-10">
                <div className="flex items-start gap-5 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover/item:bg-orange-400/10 group-hover/item:border-orange-400/20 group-hover/item:scale-110">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">{t('home.contact.info.email')}</h4>
                    <div className="font-medium text-white/90">
                      <a href="mailto:contact@algeriajobsummit.com" className="block hover:text-orange-400 transition-colors py-1">contact@algeriajobsummit.com</a>
                      <a href="mailto:carrefouremploi03@gmail.com" className="block hover:text-orange-400 transition-colors py-1">carrefouremploi03@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-5 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover/item:bg-orange-400/10 group-hover/item:border-orange-400/20 group-hover/item:scale-110">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">{t('home.contact.info.phone')}</h4>
                    <div className="font-medium text-white/90">
                      <a href="tel:+2130560037022" className="block hover:text-orange-400 transition-colors py-1">0560 03 70 22</a>
                      <a href="tel:+213549170389" className="block hover:text-orange-400 transition-colors py-1">0549 17 03 89</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-5 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover/item:bg-orange-400/10 group-hover/item:border-orange-400/20 group-hover/item:scale-110">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">{t('home.contact.info.address')}</h4>
                    <p className="font-medium text-white/90 leading-relaxed">
                      {t('home.contact.info.address_value_1')}<br />{t('home.contact.info.address_value_2')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group/item">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-orange-400 flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover/item:bg-orange-400/10 group-hover/item:border-orange-400/20 group-hover/item:scale-110">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">{t('home.contact.info.hours')}</h4>
                    <p className="font-medium text-white/90 mb-2">{t('home.contact.info.days')}</p>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                      {t('home.contact.info.time')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 shadow-2xl h-full p-8 md:p-10 rounded-3xl relative">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 flex items-center gap-3">
                <Send className="text-orange-400" size={28} />
                {t('home.contact.form.title')}
              </h3>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 font-medium mb-2 pl-1">{t('home.contact.form.name')}</label>
                  <input type="text" name="name" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-orange-500 focus:bg-white/20 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/60 backdrop-blur-md" placeholder={t('home.contact.form.name_ph')} />
                </div>
                
                <div>
                  <label className="block text-white/80 font-medium mb-2 pl-1">{t('home.contact.form.email')}</label>
                  <input type="email" name="email" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-orange-500 focus:bg-white/20 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/60 backdrop-blur-md" placeholder={t('home.contact.form.email_ph')} />
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2 pl-1">{t('home.contact.form.phone')} <span className="text-white/40 text-sm">({t('home.contact.form.optional')})</span></label>
                  <input type="tel" name="phone" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-orange-500 focus:bg-white/20 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/60 backdrop-blur-md" placeholder="+213 5XX XXX XXX" />
                </div>

                <div>
                  <label className="block text-white/80 font-medium mb-2 pl-1">{t('home.contact.form.subject')}</label>
                  <div className="relative">
                    <select name="subject" required className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-orange-500 focus:bg-white/20 focus:ring-1 focus:ring-orange-500/50 transition-all appearance-none backdrop-blur-md [&>option]:bg-slate-800" defaultValue="">
                      <option value="" disabled className="text-white/30">{t('home.contact.form.subject_ph')}</option>
                      <option value="General">{t('home.contact.form.subject_opt1')}</option>
                      <option value="Registration">{t('home.contact.form.subject_opt2')}</option>
                      <option value="Sponsor">{t('home.contact.form.subject_opt3')}</option>
                      <option value="Speaker">{t('home.contact.form.subject_opt4')}</option>
                      <option value="Media">{t('home.contact.form.subject_opt5')}</option>
                      <option value="Other">{t('home.contact.form.subject_opt6')}</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white/80 font-medium mb-2 pl-1">{t('home.contact.form.msg')}</label>
                  <textarea name="message" required rows="5" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-orange-500 focus:bg-white/20 focus:ring-1 focus:ring-orange-500/50 transition-all placeholder:text-white/60 resize-none backdrop-blur-md" placeholder={t('home.contact.form.msg_ph')}></textarea>
                </div>

                <div className="md:col-span-2">
                  <label className="flex items-start gap-4 cursor-pointer group p-2">
                    <div className="relative flex items-center justify-center mt-1">
                      <input type="checkbox" required className="w-5 h-5 appearance-none border border-white/30 rounded bg-white/10 checked:bg-orange-500 checked:border-orange-500 transition-colors peer cursor-pointer" />
                      <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-sm text-white/60 group-hover:text-white/90 transition-colors leading-relaxed">
                      {t('home.contact.form.agree_1')} <a href="#" className="text-orange-400 hover:text-orange-300 hover:underline">{t('home.contact.form.agree_2')}</a> {t('home.contact.form.agree_3')}
                    </span>
                  </label>
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row items-center gap-6 mt-4">
                  <button type="submit" disabled={isSubmitting} className="w-full sm:w-auto relative group overflow-hidden rounded-full bg-gradient-to-r from-orange-600 to-orange-500 px-8 py-3.5 text-white font-bold tracking-wide transition-all hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100">
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <span className="relative flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {t('home.contact.form.sending')}</>
                      ) : (
                        <>{t('home.contact.form.submit')} <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </span>
                  </button>
                  <span className="flex items-center gap-2 text-sm text-white/40 sm:ml-auto">
                    <ShieldCheck size={16} className="text-primary-500/70" />
                    {t('home.contact.form.privacy')}
                  </span>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsSuccess(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-slate-800 border border-white/10 p-8 rounded-3xl shadow-2xl relative z-10 max-w-md w-full text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Message Envoyé !</h3>
              <p className="text-white/70 mb-8">{t('home.contact.form.success') || "Merci pour votre message. Nous vous contacterons bientôt."}</p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Fermer
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

