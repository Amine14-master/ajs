import React from 'react';

export default function Button({ children, className = '', onClick, href }) {
  // Matching the original btn-ws3 styles with Tailwind
  const baseClasses = `
    inline-flex items-center justify-center gap-3 
    w-full sm:w-auto px-8 py-5 
    rounded-full bg-primary-500 
    text-white font-extrabold text-lg uppercase tracking-wide
    transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
    shadow-[0_15px_30px_rgba(37,99,235,0.2)]
    hover:-translate-y-1 hover:bg-primary-600 hover:shadow-[0_25px_50px_rgba(37,99,235,0.35)]
  `;

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} ${className}`}>
      {children}
    </button>
  );
}
