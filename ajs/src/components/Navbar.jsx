import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ChevronDown, Mic, Sparkles, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';

/* ─── CSS Variables ────────────────────────────────────────────────── */
const CSS_VARS = {
  '--nav-height': '72px',
  '--nav-height-mobile': '64px',
  '--nav-max-w': '1680px',
  '--nav-px': '22px',
  '--nav-radius': '42px',
  '--nav-border': '1px solid rgba(52,68,92,0.10)',
  '--nav-shadow': '0 8px 30px rgba(20,60,50,0.06)',
  '--nav-shadow-scrolled': '0 12px 40px rgba(20,60,50,0.10)',
};

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const langRef = useRef(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  /* ── Languages ─────────────────────────────────────────────────── */
  const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'ar', label: 'العربية', flag: '🇩🇿' },
  ];

  /* ── Nav links ─────────────────────────────────────────────────── */
  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.events_agenda'), href: '/agenda' },
    { name: t('nav.programme'), href: '/#programme' },
    { name: t('nav.exhibitors'), href: '/exposants' },
    { name: t('nav.sponsors'), href: '/sponsors' },
    { name: t('nav.visitors'), href: '/register/visitor' },
    { name: t('nav.contact'), href: '/#contact' },
    { name: t('nav.about'), href: '/#about' },
  ];

  /* ── Active-link logic ─────────────────────────────────────────── */
  const isLinkActive = useCallback((href) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      return location.pathname === (path || '/') && location.hash === `#${hash}`;
    }
    if (href === '/') return location.pathname === '/' && !location.hash;
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  }, [location]);

  /* ── RTL ────────────────────────────────────────────────────────── */
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
  }, [i18n.language]);

  /* ── Scroll-to-hash ────────────────────────────────────────────── */
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  /* ── Scroll listener ───────────────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close lang dropdown on outside click ──────────────────────── */
  useEffect(() => {
    const handler = (e) => { if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const changeLanguage = (code) => { i18n.changeLanguage(code); setLangOpen(false); };

  /* ═══════════════════════════════════════════════════════════════ */
  /*  RENDER                                                        */
  /* ═══════════════════════════════════════════════════════════════ */
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 sm:px-5 lg:px-6 pt-4 sm:pt-5"
      style={CSS_VARS}
    >
      <header
        className={classNames(
          'relative w-full transition-all duration-500 ease-out flex flex-col',
          'rounded-[var(--nav-radius)]',
          isScrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-[var(--nav-shadow-scrolled)]'
            : 'bg-white shadow-[var(--nav-shadow)]',
        )}
        style={{
          maxWidth: 'var(--nav-max-w)',
          border: 'var(--nav-border)',
        }}
      >
        {/* ── Scroll Progress Bar ───────────────────────────────── */}
        <div
          className="absolute bottom-0 left-0 h-[2px] rounded-full transition-[width] duration-75 ease-out pointer-events-none"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #1a7bab, #2196c8, #38b0e0)',
          }}
        />

        {/* ── Main Row ──────────────────────────────────────────── */}
        <div
          className={classNames(
            'relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 lg:gap-3 transition-all duration-500',
            'px-4 sm:px-5 lg:px-[var(--nav-px)]',
            'h-[var(--nav-height-mobile)] lg:h-[var(--nav-height)]',
          )}
        >
          {/* ════════════ LOGO ════════════ */}
          <Link
            to="/"
            className="shrink-0 flex items-center rounded-full overflow-hidden transition-transform duration-300 hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            style={{
              background: 'linear-gradient(135deg, #0f172a, #1e293b)',
              padding: '6px 10px',
              boxShadow: '0 4px 16px rgba(15,23,42,0.30)',
            }}
          >
            <img
              loading="lazy"
              src="/logo.png"
              alt="Algeria Job Summit"
              className="h-6 lg:h-7 w-auto"
              style={{ maxWidth: '158px' }}
            />
          </Link>

          {/* ════════════ DESKTOP NAVIGATION ════════════ */}
          <nav
            className="hidden lg:flex items-center justify-start xl:justify-center min-w-0 overflow-hidden ps-2 xl:ps-0"
            aria-label="Main navigation"
          >
            <ul className="flex items-center justify-start xl:justify-center gap-0.5 xl:gap-1.5 2xl:gap-2.5 min-w-0">
              {navLinks.map((link, idx) => {
                const active = isLinkActive(link.href);
                return (
                  <li key={idx}>
                    <Link
                      to={link.href}
                      className={classNames(
                        'relative block px-1.5 xl:px-2.5 2xl:px-3 py-[7px] rounded-[14px] text-[10.5px] xl:text-[11.5px] 2xl:text-[12px] font-semibold tracking-[0.01em] whitespace-nowrap transition-all duration-200',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500',
                        active
                          ? 'text-primary-600 font-bold bg-primary-50 border border-primary-200/60'
                          : 'text-slate-700 hover:text-primary-600 hover:bg-slate-100/60 border border-transparent',
                      )}
                    >
                      {link.name}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-primary-500"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ════════════ RIGHT ACTIONS ════════════ */}
          <div className="hidden lg:flex items-center shrink-0 gap-1.5 xl:gap-2">

            {/* ── Language Dropdown ─────────────────────────────── */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label="Change language"
                className={classNames(
                  'flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] transition-all duration-200 border cursor-pointer',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500',
                  langOpen
                    ? 'text-primary-600 bg-primary-50 border-primary-200'
                    : 'text-slate-700 hover:text-primary-600 hover:bg-slate-100/60 border-slate-200/60 hover:border-primary-200/60',
                )}
              >
                <Globe size={15} />
                <span className="uppercase font-bold tracking-[0.08em]">{i18n.language}</span>
                <ChevronDown
                  size={13}
                  className={classNames('transition-transform duration-300', langOpen && 'rotate-180')}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-full mt-2 right-0 min-w-[170px] z-50 p-1.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl"
                    role="listbox"
                  >
                    <ul className="flex flex-col gap-0.5">
                      {languages.map((lang) => (
                        <li key={lang.code} role="option" aria-selected={i18n.language === lang.code}>
                          <button
                            onClick={() => changeLanguage(lang.code)}
                            className={classNames(
                              'w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-3',
                              i18n.language === lang.code
                                ? 'text-primary-600 bg-primary-50 shadow-sm font-bold'
                                : 'text-slate-700 hover:text-primary-600 hover:bg-slate-100/60',
                            )}
                          >
                            <span className="text-lg">{lang.flag}</span>
                            <span className="flex-1">{lang.label}</span>
                            {i18n.language === lang.code && (
                              <span className="w-2 h-2 rounded-full bg-primary-500" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ── Devenir Intervenant (secondary) ──────────────── */}
            <Link
              to="/become-speaker"
              className={classNames(
                'group inline-flex items-center gap-1.5 rounded-[20px] px-3 xl:px-3.5 h-[40px] text-[11px] xl:text-[12px] font-semibold whitespace-nowrap transition-all duration-200',
                'border border-slate-200 hover:border-primary-400 bg-white hover:bg-primary-50/60 text-slate-800 hover:text-primary-600',
                'hover:-translate-y-[1px] active:translate-y-0',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500',
              )}
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            >
              <Mic size={15} className="text-primary-500 group-hover:text-primary-600 transition-colors shrink-0" />
              <span className="hidden 2xl:inline">Devenir Intervenant</span>
              <span className="inline 2xl:hidden">Intervenant</span>
            </Link>

            {/* ── Obtenir Mon Badge (primary CTA) ─────────────── */}
            <Link
              to="/register/visitor"
              className={classNames(
                'group inline-flex items-center gap-1.5 rounded-[22px] px-3.5 xl:px-4 h-[40px] text-[11px] xl:text-[12px] font-bold text-white whitespace-nowrap transition-all duration-200',
                'hover:-translate-y-[1px] active:translate-y-0',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500',
              )}
              style={{
                background: 'linear-gradient(135deg, #2196c8, #14648e)',
                boxShadow: '0 6px 18px rgba(33,150,200,0.25)',
              }}
            >
              <Sparkles size={15} className="text-yellow-200/90 shrink-0 group-hover:rotate-12 transition-transform duration-300" />
              <span className="hidden 2xl:inline">{t('nav.visitorBadge')}</span>
              <span className="inline 2xl:hidden">Mon badge</span>
              <ArrowRight size={15} className="shrink-0 group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
          </div>

          {/* ════════════ MOBILE TOGGLE ════════════ */}
          <button
            className={classNames(
              'lg:hidden relative z-20 p-2.5 rounded-full transition-all duration-200',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
              mobileOpen ? 'bg-brand-50 text-brand-600' : 'text-navy-700 hover:bg-navy-50',
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <motion.div
              initial={false}
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {mobileOpen
                ? <X size={24} strokeWidth={2.5} />
                : <Menu size={24} strokeWidth={2.2} />}
            </motion.div>
          </button>
        </div>

        {/* ════════════════════════════════════════════════════════ */}
        {/*  MOBILE MENU                                            */}
        {/* ════════════════════════════════════════════════════════ */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-navy-100/60"
            >
              <div className="px-4 py-4">
                {/* Nav Links */}
                <ul className="flex flex-col gap-1 mb-5">
                  {navLinks.map((link, idx) => {
                    const active = isLinkActive(link.href);
                    return (
                      <motion.li
                        key={idx}
                        initial={{ x: -16, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.04 + idx * 0.035, ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
                      >
                        <Link
                          to={link.href}
                          className={classNames(
                            'flex items-center justify-between px-4 py-3.5 rounded-2xl text-[15px] font-semibold transition-all duration-200',
                            active
                              ? 'text-primary-600 font-bold bg-primary-50'
                              : 'text-slate-800 hover:text-primary-600 hover:bg-slate-100/60',
                          )}
                          onClick={() => setMobileOpen(false)}
                        >
                          {link.name}
                          <ArrowRight size={16} className="text-slate-400" />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* Language */}
                <motion.div
                  className="mb-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/60"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.28, duration: 0.35 }}
                >
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.12em] mb-2 flex items-center gap-1.5">
                    <Globe size={12} className="text-primary-500" />
                    {t('nav.changeLanguage')}
                  </span>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => { changeLanguage(lang.code); setMobileOpen(false); }}
                        className={classNames(
                          'py-2.5 rounded-xl text-[12px] font-bold transition-all duration-200 flex flex-col items-center gap-1',
                          i18n.language === lang.code
                            ? 'text-white bg-primary-600 shadow-md'
                            : 'text-slate-700 bg-white border border-slate-200 hover:border-primary-300 hover:text-primary-600',
                        )}
                      >
                        <span className="text-lg leading-none">{lang.flag}</span>
                        <span>{lang.code.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  className="flex flex-col gap-3"
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.32, duration: 0.35 }}
                >
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to="/become-speaker"
                      className="inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[13px] font-semibold bg-white border border-slate-200 text-slate-800 hover:bg-primary-50 hover:border-primary-300 transition-all"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Mic size={16} className="text-primary-500" />
                      Intervenant
                    </Link>
                    <Link
                      to="/exposants"
                      className="inline-flex items-center justify-center py-3.5 rounded-2xl text-[13px] font-semibold bg-white border border-slate-200 text-slate-800 hover:bg-primary-50 hover:border-primary-300 transition-all"
                      onClick={() => setMobileOpen(false)}
                    >
                      {t('nav.exhibitorSpace')}
                    </Link>
                  </div>
                  <Link
                    to="/register/visitor"
                    className="inline-flex items-center justify-center gap-2 py-4 rounded-2xl text-[14px] font-bold text-white transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0"
                    style={{
                      background: 'linear-gradient(135deg, #2196c8, #14648e)',
                      boxShadow: '0 8px 24px rgba(33,150,200,0.30)',
                    }}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Sparkles size={16} className="text-yellow-200/90" />
                    {t('nav.visitorBadge')}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </motion.div>
  );
}
