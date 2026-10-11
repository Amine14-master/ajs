import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function GlassCard({ children, className = '', noTilt = false }) {
  const cardRef = useRef(null);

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
        rotationY: xPct * 10,
        rotationX: -yPct * 10,
        transformPerspective: 1000,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    const handleMouseLeave = () => {
      gsap.to(el, {
        duration: 0.7,
        rotationY: 0,
        rotationX: 0,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, { scope: cardRef, dependencies: [noTilt] });

  // Light Mode Glass styling
  return (
    <div 
      ref={cardRef} 
      className={`bg-bg-card border border-border-subtle rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.05)] overflow-hidden ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
}
