import React from 'react';
import { Newspaper, Radio, GraduationCap, Mic, FileText, Calendar, TrendingUp, Camera, Globe, Shield } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function PressReviews() {
  const { t } = useTranslation();

  const pressItems = [
    { name: 'سبق برس', url: '#', title: 'التغطية الإعلامية لفعاليات الصالون', icon: Newspaper, color: 'from-indigo-500 to-purple-500' },
    { name: 'وكالة الأنباء الجزائرية', url: '#', title: 'تغطية وكالة الأنباء الجزائرية (APS)', icon: Radio, color: 'from-pink-500 to-rose-500' },
    { name: 'Université de Tizi-Ouzou', url: '#', title: 'Participation académique au Job Summit', icon: GraduationCap, color: 'from-orange-400 to-red-500' },
    { name: 'الإذاعة الجزائرية', url: '#', title: 'متابعة مباشرة من إذاعة سطيف الجهوية', icon: Mic, color: 'from-orange-400 to-amber-500' },
    { name: 'L\'Algérie aujourd\'hui', url: '#', title: 'Focus sur l\'employabilité en Algérie', icon: FileText, color: 'from-cyan-500 to-blue-600' },
    { name: 'DZ Event', url: '#', title: 'Le rendez-vous incontournable des RH', icon: Calendar, color: 'from-amber-300 to-orange-400' },
    { name: 'El Moudjahid', url: '#', title: 'L\'actualité économique du sommet national', icon: Newspaper, color: 'from-yellow-400 to-orange-500' },
    { name: 'Algeria Invest', url: '#', title: 'Analyse des investissements RH', icon: TrendingUp, color: 'from-rose-400 to-red-500' },
    { name: 'Instagram Coverage', url: '#', title: 'Behind the scenes - Job Summit', icon: Camera, color: 'from-purple-500 via-pink-500 to-orange-500' },
    { name: 'lesenjeuxeco.dz', url: '#', title: '19ᵉ édition du Salon à Sétif', icon: Globe, color: 'from-cyan-300 to-blue-400' },
    { name: 'El Watan', url: '#', title: 'Chiffres clés et exposants du salon', icon: Shield, color: 'from-fuchsia-400 to-purple-500' },
    { name: 'L\'Echo d\'Algérie', url: '#', title: 'Reportage complet sur l\'édition 2027', icon: Newspaper, color: 'from-slate-600 to-slate-800' },
    { name: 'La Nation Arabe', url: '#', title: 'المقاولاتية والتشغيل في الواجهة', icon: Radio, color: 'from-red-500 to-rose-700' },
    { name: 'الأوراس نيوز', url: '#', title: 'انطلاق الصالون الوطني بقصر المعارض', icon: Newspaper, color: 'from-sky-400 to-blue-600' },
    { name: 'الشروق أونلاين', url: '#', title: 'التكوين والتشغيل: الفرص الواعدة', icon: GraduationCap, color: 'from-orange-400 to-amber-600' },
  ];

  const row1 = pressItems.slice(0, 8);
  const row2 = pressItems.slice(8);

  const MarqueeRow = ({ items, reverse }) => (
    <div className="flex overflow-hidden group select-none mask-marquee py-6">
      <div className={`flex gap-6 min-w-full ${reverse ? 'animate-marquee-rtl' : 'animate-marquee-ltr'} group-hover:[animation-play-state:paused]`}>
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="w-[340px] flex-shrink-0 p-6 flex flex-col gap-5 rounded-3xl bg-white/70 backdrop-blur-md border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(249,115,22,0.08)] hover:-translate-y-2 hover:bg-white transition-all duration-300 relative overflow-hidden group/card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100 to-transparent rounded-bl-[100px] -z-10 group-hover/card:scale-125 transition-transform duration-500" />
              
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${item.color} shadow-lg shrink-0 group-hover/card:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-slate-800 leading-tight flex-1">{item.name}</h3>
              </div>
              <p className="text-slate-500 text-sm flex-1 leading-relaxed">{item.title}</p>
              
              <div className="pt-4 border-t border-slate-100 mt-auto flex justify-between items-center text-primary-500 font-bold text-xs uppercase tracking-wider group-hover/card:text-accent-orange transition-colors">
                <span>{t('home.press.btn')}</span>
                <Globe size={16} className="group-hover/card:rotate-45 transition-transform duration-300" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden" id="presse">
      {/* Decorative */}
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10 mb-16 md:mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-2 rounded-full bg-white border border-slate-200 text-primary-600 font-bold uppercase tracking-widest text-sm mb-6 shadow-sm"
        >
          {t('home.press.tag')}
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 mb-6 leading-[1.1]"
        >
          {t('home.press.title_1')} <span className="gradient-text-animated">{t('home.press.title_2')}</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          {t('home.press.desc')}
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
        className="flex flex-col gap-4 md:gap-8 relative z-10"
      >
        <MarqueeRow items={row1} reverse={true} />
        <MarqueeRow items={row2} reverse={false} />
      </motion.div>

      <style>{`
        .mask-marquee {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @keyframes marquee-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-ltr {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-rtl {
          animation: marquee-rtl 40s linear infinite;
        }
        .animate-marquee-ltr {
          animation: marquee-ltr 40s linear infinite;
        }
      `}</style>
    </section>
  );
}
