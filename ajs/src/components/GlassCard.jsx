import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function GlassCard({ children, className = '', innerClassName = '', noTilt = false, glowColor = 'primary' }) {
  const cardRef = useRef(null);

  const glowColors = {
    primary: 'rgba(4, 120, 87, 0.15)',
    orange: 'rgba(245, 158, 11, 0.15)',
    purple: 'rgba(124, 58, 237, 0.15)',
    yellow: 'rgba(245, 158, 11, 0.15)'
  };

  useGSAP(() => {
    if (noTilt || !cardRef.current) return;

    const el = cardRef.current;
    
    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPct = x / rect.width - 0.5;
      const yPct = y / rect.height - 0.5;
      
      gsap.to(el, {
        duration: 0.5,
        rotationY: xPct * 12,
        rotationX: -yPct * 12,
        transformPerspective: 800,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      // Move inner glow indicator
      const glowEl = el.querySelector('.card-glow');
      if (glowEl) {
        gsap.to(glowEl, {
          duration: 0.3,
          x: xPct * 80,
          y: yPct * 80,
          opacity: 0.8,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }

      // Update CSS custom properties for gradient border effect
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        duration: 0.7,
        rotationY: 0,
        rotationX: 0,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto'
      });
      const glowEl = el.querySelector('.card-glow');
      if (glowEl) {
        gsap.to(glowEl, {
          duration: 0.5,
          opacity: 0,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, { scope: cardRef, dependencies: [noTilt] });

  return (
    <div 
      ref={cardRef} 
      className={`relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.04)] ${noTilt ? 'overflow-visible' : 'overflow-hidden'} transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.08)] ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Inner glow that follows mouse */}
      {!noTilt && (
        <div 
          className="card-glow absolute w-40 h-40 rounded-full blur-[50px] pointer-events-none opacity-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" 
          style={{ background: glowColors[glowColor] || glowColors.primary }}
        />
      )}
      {/* Subtle top highlight line */}
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/80 to-transparent z-10 pointer-events-none" />
      <div className={`relative z-10 ${innerClassName}`}>
        {children}
      </div>
    </div>
  );
}

