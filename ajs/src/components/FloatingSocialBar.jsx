import React from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, AtSign, Briefcase, Camera, MessageCircle } from 'lucide-react';

const socialButtons = [
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1TWX3sDvTP/?mibextid=wwXIfr',
    icon: ThumbsUp,
    badge: 'Facebook',
    color: 'text-sky-600',
    hoverBorder: 'hover:border-sky-400',
    glowColor: 'bg-sky-500/15',
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    href: 'https://twitter.com/algeriajobsummit',
    icon: AtSign,
    badge: 'Twitter / X',
    color: 'text-sky-600',
    hoverBorder: 'hover:border-sky-400',
    glowColor: 'bg-sky-500/15',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/',
    icon: Briefcase,
    badge: 'LinkedIn',
    color: 'text-sky-600',
    hoverBorder: 'hover:border-sky-400',
    glowColor: 'bg-sky-500/15',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/algeriajobsummit?igsh=MTRzNjdmNmpuZ296Mg%3D%3D&utm_source=qr',
    icon: Camera,
    badge: 'Instagram',
    color: 'text-sky-600',
    hoverBorder: 'hover:border-sky-400',
    glowColor: 'bg-sky-500/15',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/21356003702',
    icon: MessageCircle,
    badge: 'WhatsApp',
    color: 'text-emerald-600',
    hoverBorder: 'hover:border-emerald-400',
    glowColor: 'bg-emerald-500/15',
  },
];

export default function FloatingSocialBar() {
  return (
    <aside
      aria-label="R\u00e9seaux sociaux"
      className="fixed bottom-6 right-4 sm:bottom-8 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3 pointer-events-auto"
    >
      {socialButtons.map((btn, index) => {
        const IconComponent = btn.icon;
        return (
          <motion.div
            key={btn.id}
            initial={{ opacity: 0, x: 25, scale: 0.85 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 24,
              delay: 0.35 + index * 0.08,
            }}
            className="relative flex items-center group"
          >
            {/* Tooltip on the left */}
            <span
              role="tooltip"
              className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold tracking-wide shadow-xl whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all duration-200 border border-white/10 flex items-center gap-1.5 select-none"
            >
              <span>{btn.label}</span>
              <span className={`w-1.5 h-1.5 rounded-full ${btn.id === 'whatsapp' ? 'bg-emerald-400' : 'bg-sky-400'} animate-pulse`} />
            </span>

            {/* Squircle Action Button */}
            <motion.a
              href={btn.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={btn.label}
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.94 }}
              className={`relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 ${btn.hoverBorder} shadow-[0_8px_20px_-4px_rgba(2,132,199,0.16),0_2px_6px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_-2px_rgba(2,132,199,0.25),0_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center transition-colors duration-300 active:shadow-inner`}
            >
              {/* Subtle background glow on hover */}
              <div
                className={`absolute inset-0 rounded-2xl ${btn.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10`}
              />

              <IconComponent
                size={22}
                strokeWidth={2.2}
                className={`${btn.color} transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_1px_2px_rgba(2,132,199,0.15)]`}
              />
            </motion.a>
          </motion.div>
        );
      })}
    </aside>
  );
}
