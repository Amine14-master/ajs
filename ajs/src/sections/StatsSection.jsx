import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TikTokIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
  </svg>
);

export default function StatsSection() {
  const { t } = useTranslation();

  const eventStats = [
    {
      value: "3",
      label: "Days",
      sublabel: "of exhibition and conferences",
      color: "from-purple-500 to-indigo-500"
    },
    {
      value: "+80",
      label: "Partners",
      sublabel: "companies and organizations",
      color: "from-pink-500 to-rose-500"
    },
    {
      value: "+6000",
      label: "Professional visitors",
      sublabel: "expected over 3 days",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const communityStats = [
    {
      icon: InstagramIcon,
      value: "19 515",
      label: "Instagram followers",
      color: "text-pink-500"
    },
    {
      icon: FacebookIcon,
      value: "63 396",
      label: "Facebook followers",
      color: "text-blue-500"
    },
    {
      icon: Globe,
      value: "+60 000",
      label: "Website visitors",
      color: "text-emerald-500"
    },
    {
      icon: TikTokIcon,
      value: "6 548",
      label: "TikTok followers",
      color: "text-slate-900"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="stats">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Event Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {eventStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 text-center hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
            >
              <h3 className={`text-6xl md:text-7xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r ${stat.color} group-hover:scale-105 transition-transform`}>
                {stat.value}
              </h3>
              <p className="text-xl font-bold text-slate-900 mb-2">{stat.label}</p>
              <p className="text-slate-500 font-medium">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>

        {/* Community Stats */}
        <div className="text-center mb-12">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Our Online Community</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col items-center text-center hover:border-slate-300 hover:shadow-lg transition-all"
            >
              <div className={`w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <h4 className="text-3xl font-black text-slate-900 mb-1">{stat.value}</h4>
              <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
