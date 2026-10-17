import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Official WhatsApp SVG Icon with authentic silhouette
 */
function WhatsAppRealLogo({ className = "w-7 h-7 text-white" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.507 14.307l-.009.075c-.238.25-1.002.875-1.327.994-.325.12-.65.176-.975.059-.325-.12-.894-.326-1.714-.84-1.272-.796-2.13-2.008-2.316-2.28-.186-.271-.02-.418.117-.555.123-.122.274-.32.411-.479.137-.159.183-.272.274-.452.091-.181.046-.34-.023-.479-.069-.138-.617-1.488-.846-2.039-.222-.537-.449-.464-.617-.472-.159-.008-.342-.01-.525-.01-.183 0-.48.069-.731.343-.252.274-.96 0.938-.96 2.287 0 1.35.983 2.653 1.12 2.836.137.183 1.936 2.955 4.69 4.145.656.284 1.168.453 1.567.58.658.209 1.258.179 1.733.109.529-.079 1.626-.665 1.854-1.307.228-.642.228-1.192.16-1.307-.068-.115-.251-.183-.526-.32zM12.04 2C6.545 2 2.08 6.465 2.08 11.96c0 1.76.46 3.48 1.332 5l-1.412 5.158 5.28-1.385a9.92 9.92 0 0 0 4.76 1.218h.004c5.492 0 9.957-4.465 9.958-9.96A9.914 9.914 0 0 0 18.995 4.92 9.904 9.904 0 0 0 12.04 2zm0 18.21c-1.52 0-3.012-.408-4.316-1.182l-.31-.184-3.208.841.856-3.128-.202-.321a8.217 8.217 0 0 1-1.258-4.398c0-4.544 3.697-8.24 8.243-8.24 2.2 0 4.269.858 5.824 2.414a8.208 8.208 0 0 1 2.413 5.827c-.001 4.545-3.699 8.242-8.242 8.242z" />
    </svg>
  );
}

export default function FloatingSocialBar() {
  const [isHovered, setIsHovered] = useState(false);
  const whatsappUrl = "https://wa.me/21356003702?text=Bonjour,%20je%20souhaite%20avoir%20des%20informations%20sur%20Algeria%20Job%20Summit.";

  return (
    <aside
      aria-label="Contact WhatsApp"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-7 z-50 flex items-center pointer-events-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          type: 'spring',
          stiffness: 350,
          damping: 22,
          delay: 0.2,
        }}
        className="relative flex items-center group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated Badge / Tooltip */}
        <div
          role="tooltip"
          className="mr-3 px-3.5 py-2 rounded-2xl bg-slate-950/90 text-white backdrop-blur-md shadow-2xl border border-white/10 hidden sm:flex items-center gap-2.5 transition-all duration-300 pointer-events-none group-hover:scale-105"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
          </span>
          <div className="flex flex-col text-left leading-tight">
            <span className="text-[11px] font-medium text-slate-400">Besoin d'aide ?</span>
            <span className="text-xs font-bold text-white tracking-wide flex items-center gap-1">
              Discutez sur WhatsApp
            </span>
          </div>
        </div>

        {/* Outer glowing pulse waves for high visibility */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/40 blur-md animate-pulse pointer-events-none -z-10" />
        <span className="absolute -inset-2.5 rounded-full bg-[#25D366]/20 blur-lg animate-ping opacity-60 pointer-events-none -z-10" />

        {/* WhatsApp Main Button */}
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter sur WhatsApp"
          whileHover={{ scale: 1.12, rotate: 3 }}
          whileTap={{ scale: 0.92 }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-[#128C7E] via-[#20ba5a] to-[#25D366] shadow-[0_10px_25px_-3px_rgba(37,211,102,0.55),0_6px_14px_rgba(18,140,126,0.35)] flex items-center justify-center transition-all duration-300 border-2 border-white/30 hover:border-white/70"
        >
          {/* Real Green/White WhatsApp Logo */}
          <WhatsAppRealLogo className="w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]" />

          {/* Micro Notification Dot on button */}
          <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-white rounded-full flex items-center justify-center shadow-md">
            <span className="w-2.5 h-2.5 bg-[#25D366] rounded-full animate-pulse" />
          </span>
        </motion.a>
      </motion.div>
    </aside>
  );
}
