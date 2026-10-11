import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { Star, StarHalf, Quote, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const directions = ['left', 'up', 'right', 'left', 'up', 'right'];

const cardVariants = {
  hidden: (i) => {
    const dir = directions[i % directions.length];
    return {
      opacity: 0,
      x: dir === 'left' ? -60 : dir === 'right' ? 60 : 0,
      y: dir === 'up' ? 50 : 0,
      scale: 0.9,
      filter: 'blur(6px)'
    };
  },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function Testimonials() {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: 'Amira Benali',
      role: t('home.testimonials.t1.role'),
      company: 'TechDZ Solutions',
      text: t('home.testimonials.t1.text'),
      stars: 5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Amira&backgroundColor=b6e3f4',
      accent: 'from-primary-500 to-blue-600'
    },
    {
      name: 'Karim Hadj',
      role: t('home.testimonials.t2.role'),
      company: 'Groupe Cevital',
      text: t('home.testimonials.t2.text'),
      stars: 5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Karim&backgroundColor=c0aede',
      accent: 'from-purple-500 to-primary-500'
    },
    {
      name: 'Yasmine Cherif',
      role: t('home.testimonials.t3.role'),
      company: "Université d'Alger",
      text: t('home.testimonials.t3.text'),
      stars: 4.5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Yasmine&backgroundColor=ffd5dc',
      accent: 'from-pink-500 to-rose-400'
    },
    {
      name: 'Mehdi Ould Ali',
      role: t('home.testimonials.t4.role'),
      company: 'Startup Algérie',
      text: t('home.testimonials.t4.text'),
      stars: 5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Mehdi&backgroundColor=d1f0c2',
      accent: 'from-orange-500 to-amber-400'
    },
    {
      name: 'Amine Sahraoui',
      role: t('home.testimonials.t5.role'),
      company: 'Mobilis Digital',
      text: t('home.testimonials.t5.text'),
      stars: 5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Amine&backgroundColor=ffd5aa',
      accent: 'from-accent-orange to-yellow-500'
    },
    {
      name: 'Nadia Messaoud',
      role: t('home.testimonials.t6.role'),
      company: 'El Watan Économie',
      text: t('home.testimonials.t6.text'),
      stars: 5,
      avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=Nadia&backgroundColor=aef0e4',
      accent: 'from-teal-500 to-cyan-400'
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<Star key={i} className="fill-yellow-400 text-yellow-400" size={15} />);
      } else if (rating >= i - 0.5) {
        stars.push(<StarHalf key={i} className="fill-yellow-400 text-yellow-400" size={15} />);
      } else {
        stars.push(<Star key={i} className="text-gray-200" size={15} />);
      }
    }
    return stars;
  };

  return (
    <section className="py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden" id="temoignages">
      {/* Decorative floating orbs */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-primary-500/5 rounded-full blur-[100px] pointer-events-none morph-blob" />
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-accent-orange/5 rounded-full blur-[80px] pointer-events-none morph-blob" style={{ animationDelay: '3s' }} />
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Animated Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/8 border border-primary-500/15 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles size={16} className="text-primary-500 animate-pulse" />
            <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{t('home.testimonials.tag')}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-main mb-4 leading-[1.1]">
            <span className="gradient-text-animated">{t('home.testimonials.title')}</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">{t('home.testimonials.desc')}</p>
        </motion.div>

        {/* Staggered cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div key={idx} custom={idx} variants={cardVariants}>
              <GlassCard className="shimmer-card p-7 flex flex-col justify-between h-full hover:-translate-y-3 transition-all duration-500 group" noTilt>
                {/* Gradient accent top */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex gap-1">
                      {renderStars(testimonial.stars)}
                    </div>
                    <Quote size={24} className="text-primary-500/10 group-hover:text-primary-500/25 transition-colors duration-500" />
                  </div>
                  <p className="text-text-muted italic leading-relaxed mb-8 text-[15px]">
                    "{testimonial.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img loading="lazy" src={testimonial.avatar} alt={testimonial.name} className="w-13 h-13 rounded-full bg-white shadow-sm ring-2 ring-white group-hover:ring-primary-500/20 transition-all duration-500 group-hover:scale-105" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-orange-400 border-2 border-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-main group-hover:text-primary-500 transition-colors duration-300 text-[15px]">{testimonial.name}</h4>
                    <p className="text-sm text-text-muted">{testimonial.role}</p>
                    <p className="text-xs text-primary-500 font-medium mt-0.5">{testimonial.company}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
