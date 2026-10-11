import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, Briefcase, Video, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const features = [
  {
    num: '01',
    titleKey: 'home.features.exhibitors_title',
    textKey: 'home.features.exhibitors_text',
    icon: Building2,
    className: 'md:col-span-2 md:row-span-1 bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 text-white',
    iconBg: 'bg-white/10 text-white border border-white/10',
    titleClass: 'text-white',
    textClass: 'text-white/70',
    link: '/exposants',
    linkTextKey: 'home.features.exhibitors_btn',
    hoverGlow: 'group-hover:shadow-[0_0_80px_rgba(249,115,22,0.3)]'
  },
  {
    num: '02',
    titleKey: 'home.features.visitors_title',
    textKey: 'home.features.visitors_text',
    icon: Users,
    className: 'md:col-span-1 md:row-span-2 bg-white border border-slate-100/80',
    iconBg: 'bg-gradient-to-br from-primary-50 to-blue-50 text-primary-600',
    titleClass: 'text-slate-900',
    textClass: 'text-slate-500',
    link: '/register/visitor',
    linkTextKey: 'home.features.visitors_btn',
    hoverGlow: 'group-hover:shadow-[0_30px_60px_rgba(249,115,22,0.1)]'
  },
  {
    num: '03',
    titleKey: 'home.features.sponsors_title',
    textKey: 'home.features.sponsors_text',
    icon: Briefcase,
    className: 'md:col-span-1 md:row-span-1 bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 text-slate-900',
    iconBg: 'bg-white/30 text-slate-900 border border-white/20',
    titleClass: 'text-slate-900',
    textClass: 'text-slate-800/80',
    link: '/sponsors',
    linkTextKey: 'home.features.sponsors_btn',
    hoverGlow: 'group-hover:shadow-[0_30px_60px_rgba(245,158,11,0.2)]'
  },
  {
    num: '04',
    titleKey: 'home.features.media_title',
    textKey: 'home.features.media_text',
    icon: Video,
    className: 'md:col-span-1 md:row-span-1 bg-gradient-to-br from-white to-slate-50 border border-slate-100/80',
    iconBg: 'bg-gradient-to-br from-purple-50 to-primary-50 text-purple-600',
    titleClass: 'text-slate-900',
    textClass: 'text-slate-500',
    link: '/contact',
    linkTextKey: 'home.features.media_btn',
    hoverGlow: 'group-hover:shadow-[0_30px_60px_rgba(124,58,237,0.1)]'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 80, damping: 20 }
  }
};

export default function FeaturesGlobal() {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-32 relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white">
      
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[800px] bg-primary-100/30 rounded-[100%] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm"
          >
            <Sparkles size={16} className="text-primary-500 animate-pulse" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.features.tag')}</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-text-main leading-[1.1] mb-6"
          >
            {t('home.features.title_1')} <br />
            <span className="gradient-text-animated">{t('home.features.title_2')}</span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-auto md:auto-rows-[380px]"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className={`relative rounded-[28px] p-8 lg:p-10 flex flex-col overflow-hidden group transition-all duration-700 ${feature.className} ${feature.hoverGlow}`}
            >
              {/* Hover shimmer overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>

              {/* Decorative Number */}
              <div className="absolute -top-8 -right-4 text-[140px] font-black opacity-[0.04] select-none pointer-events-none leading-none">
                {feature.num}
              </div>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ${feature.iconBg}`}>
                <feature.icon size={28} />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className={`text-2xl font-black mb-4 ${feature.titleClass}`}>
                  {t(feature.titleKey)}
                </h3>
                <p className={`text-[15px] leading-relaxed ${feature.textClass}`}>
                  {t(feature.textKey)}
                </p>
              </div>

              {/* Link */}
              <div className="mt-8 flex items-center">
                <Link 
                  to={feature.link}
                  className={`inline-flex items-center gap-3 font-bold text-sm ${feature.titleClass} group/link`}
                >
                  <span className="group-hover/link:underline underline-offset-4">{t(feature.linkTextKey)}</span>
                  <div className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center group-hover/link:bg-black/10 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-all duration-300">
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              </div>

            </motion.div>
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}
