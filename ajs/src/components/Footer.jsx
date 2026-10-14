import React from 'react';
import { ThumbsUp, AtSign, Briefcase, Camera, Mail, Phone, MapPin, Calendar, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-gradient-to-b from-slate-50 via-sky-50/50 to-white text-slate-900 pt-20 pb-10 border-t border-sky-100 relative overflow-hidden">
      {/* Decorative gradient glowing bars */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-0.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-36 bg-primary-400/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Summary */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="font-black text-2xl md:text-3xl tracking-tight text-slate-900">
              ALGERIA<span className="text-secondary-500">JOB</span><span className="text-primary-600">SUMMIT</span>
            </Link>
            
            <p className="text-slate-600 font-medium text-sm leading-relaxed">
              {t('footer.desc', 'Le rendez-vous incontournable de l\'emploi, de la formation et de l\'entrepreneuriat en Algérie. Connectons les talents de demain.')}
            </p>
            
            {/* Editions Info Card */}
            <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-sky-200/80 shadow-[0_4px_20px_-4px_rgba(33,150,200,0.12)] flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 shrink-0 mt-0.5">
                <Calendar size={18} />
              </div>
              <p className="text-slate-700 text-xs font-bold leading-relaxed">
                {t('footer.editions_info', 'Oran : 10–12 janvier 2027 · CCO | Alger : juin 2027 · Informations prochainement')}
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-1">
              <a href="https://www.facebook.com/share/1TWX3sDvTP/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:border-primary-500 hover:text-white hover:shadow-md hover:scale-105 transition-all duration-300">
                <ThumbsUp size={18} />
              </a>
              <a href="https://twitter.com/algeriajobsummit" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:border-primary-500 hover:text-white hover:shadow-md hover:scale-105 transition-all duration-300">
                <AtSign size={18} />
              </a>
              <a href="https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:border-primary-500 hover:text-white hover:shadow-md hover:scale-105 transition-all duration-300">
                <Briefcase size={18} />
              </a>
              <a href="https://www.instagram.com/algeriajobsummit?igsh=MTRzNjdmNmpuZ296Mg%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:border-primary-500 hover:text-white hover:shadow-md hover:scale-105 transition-all duration-300">
                <Camera size={18} />
              </a>
              <a href="https://wa.me/21356003702" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center text-emerald-600 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white hover:shadow-md hover:scale-105 transition-all duration-300">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-900 font-extrabold text-base uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-500"></span>
              {t('footer.links', 'Liens Rapides')}
            </h4>
            <ul className="flex flex-col gap-3 text-slate-600 font-semibold text-sm">
              <li><Link to="/#about" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.about', 'À propos')}</Link></li>
              <li><Link to="/#programme" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.programme', 'Programme')}</Link></li>
              <li><Link to="/exposants" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.exhibitors', 'Exposants')}</Link></li>
              <li><Link to="/sponsors" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.sponsors', 'Sponsors & Partenaires')}</Link></li>
              <li><Link to="/#faq" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.faq', 'FAQ')}</Link></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-slate-900 font-extrabold text-base uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-500"></span>
              {t('footer.legal', 'Légal')}
            </h4>
            <ul className="flex flex-col gap-3 text-slate-600 font-semibold text-sm">
              <li><a href="#" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.legal_notice', 'Mentions Légales')}</a></li>
              <li><a href="#" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.privacy', 'Politique de Confidentialité')}</a></li>
              <li><a href="#" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.cgu', 'CGU / CGV')}</a></li>
              <li><a href="#" className="hover:text-primary-600 hover:translate-x-1 inline-block transition-all">{t('footer.sitemap', 'Plan du site')}</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-slate-900 font-extrabold text-base uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-secondary-500"></span>
              {t('footer.contact', 'Contact')}
            </h4>
            <ul className="flex flex-col gap-4 text-slate-700 text-sm font-medium">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-600 mt-1 shrink-0" />
                <span className="leading-relaxed">{t('home.contact.info.address_value_1')}, {t('home.contact.info.address_value_2')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-600 shrink-0" />
                <span className="font-bold text-slate-800">0560 03 70 22 / 0549 17 03 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-600 shrink-0" />
                <a href="mailto:contact@algeriajobsummit.com" className="font-bold text-primary-600 hover:underline">contact@algeriajobsummit.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 border-t border-sky-100 text-slate-500 text-xs font-semibold flex flex-col md:flex-row items-center justify-between gap-4">
          <p>{t('footer.rights', '© 2026 Algeria Job Summit. Tous droits réservés.')}</p>
        </div>
      </div>
    </footer>
  );
}
