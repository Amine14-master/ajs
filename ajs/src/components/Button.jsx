import React from 'react';
import { Link } from 'react-router-dom';
import { sanitizeUrl } from '../utils/sanitizeUrl';

export default function Button({ children, className = '', onClick, href, to, as: Component = 'button', variant = 'primary', ...props }) {
  
  const variantClasses = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 shadow-[0_15px_30px_rgba(249,115,22,0.2)] hover:shadow-[0_25px_50px_rgba(249,115,22,0.35)]',
    secondary: 'bg-secondary-500 text-text-main hover:bg-secondary-600 shadow-[0_15px_30px_rgba(250,204,21,0.2)]',
    outline: 'bg-transparent border border-white/20 text-white hover:bg-white/10 hover:border-white/40 shadow-none',
    outline_dark: 'bg-transparent border border-text-main/20 text-text-main hover:bg-black/5 hover:border-text-main/40 shadow-none'
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-3 
    px-8 py-4 
    rounded-full 
    font-extrabold text-base uppercase tracking-wide
    transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]
    hover:-translate-y-1 hover:scale-[1.02]
    active:scale-[0.98]
    relative overflow-hidden
    group
  `;

  const shimmerOverlay = (
    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out pointer-events-none" />
  );

  // If "as" is Link or has "to" prop
  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`} onClick={onClick} {...props}>
        {shimmerOverlay}
        <span className="relative z-10 flex items-center gap-3">{children}</span>
      </Link>
    );
  }

  if (href) {
    const safeHref = sanitizeUrl(href);
    return (
      <a href={safeHref} className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`} onClick={onClick} {...props}>
        {shimmerOverlay}
        <span className="relative z-10 flex items-center gap-3">{children}</span>
      </a>
    );
  }

  return (
    <Component onClick={onClick} className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`} {...props}>
      {shimmerOverlay}
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </Component>
  );
}
