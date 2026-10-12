import React from 'react';
import { motion } from 'framer-motion';
import { Users, Megaphone, Handshake, Mic, FileBarChart, Headset, Download } from 'lucide-react';
import RegisterExhibitor from './RegisterExhibitor';
import Exhibitors from '../sections/Exhibitors';
import { useTranslation } from 'react-i18next';

export default function ExposantsPage() {
  const { t } = useTranslation();
  const [selectedPack, setSelectedPack] = React.useState('Stand 9m²');

  const handleSelectPack = (packName) => {
    setSelectedPack(packName);
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadBook = async (e) => {
    e.preventDefault();
    const pdfUrl = '/Book_EVENT_expsants-S9.pdf';
    const fileName = 'Book_EVENT_expsants-S9.pdf';
    try {
      const response = await fetch(pdfUrl);
      if (!response.ok) throw new Error('File download failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = pdfUrl;
      fallbackLink.download = fileName;
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    }
  };

  const packs = [
    {
      id: 'Pack Start',
      name: t('exhibitors_page.pack_start_name', 'Pack Start'),
      surface: '9 m²',
      price: t('exhibitors_page.pack_start_price', '179 500 DZD HT'),
      tagline: t('exhibitors_page.pack_start_tagline', 'L\'essentiel pour présenter votre entreprise & rencontrer vos futurs talents.'),
      furniture: t('exhibitors_page.pack_start_furn', '01 table + 03 chaises, Desk de réception, Signalétique frontale & moquette, Corbeille + prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers'),
        t('exhibitors_page.ben_badge', 'Frais de dossier, badges & attestation inclus')
      ],
      popular: false,
      badge: 'Incontournable',
      headerBg: 'from-amber-500 to-orange-500',
      accentColor: 'text-amber-600',
      borderColor: 'border-amber-200'
    },
    {
      id: 'Pack Connect',
      name: t('exhibitors_page.pack_connect_name', 'Pack Connect'),
      surface: '12 m²',
      price: t('exhibitors_page.pack_connect_price', '236 500 DZD HT'),
      tagline: t('exhibitors_page.pack_connect_tagline', 'Présence efficace pour capter les premiers contacts et maximiser l\'impact.'),
      furniture: t('exhibitors_page.pack_connect_furn', '01 table + 03 chaises, Desk de réception, Signalétique frontale & moquette, Corbeille + prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers'),
        t('exhibitors_page.ben_badge', 'Frais de dossier, badges & attestation inclus')
      ],
      popular: true,
      badge: 'Le plus populaire',
      headerBg: 'from-cyan-500 via-primary-500 to-primary-600',
      accentColor: 'text-primary-600',
      borderColor: 'border-primary-300'
    },
    {
      id: 'Pack Impact',
      name: t('exhibitors_page.pack_impact_name', 'Pack Impact'),
      surface: '15 m²',
      price: t('exhibitors_page.pack_impact_price', '293 500 DZD HT'),
      tagline: t('exhibitors_page.pack_impact_tagline', 'Plus d\'espace pour accueillir confortablement vos candidats.'),
      furniture: t('exhibitors_page.pack_impact_furn', '01 table + 03 chaises, Desk de réception, Signalétique frontale & moquette, Corbeille + prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers'),
        t('exhibitors_page.ben_badge', 'Frais de dossier, badges & attestation inclus')
      ],
      popular: false,
      badge: 'Performance',
      headerBg: 'from-emerald-500 to-teal-600',
      accentColor: 'text-emerald-600',
      borderColor: 'border-emerald-200'
    },
    {
      id: 'Pack Business',
      name: t('exhibitors_page.pack_business_name', 'Pack Business'),
      surface: '18 m²',
      price: t('exhibitors_page.pack_business_price', '342 000 DZD HT'),
      tagline: t('exhibitors_page.pack_business_tagline', 'Impact renforcé pour votre marque employeur et votre équipe.'),
      furniture: t('exhibitors_page.pack_business_furn', '02 tables + 06 chaises, Desk de réception, Signalétique frontale & moquette, Corbeille + prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers'),
        t('exhibitors_page.ben_badge', 'Frais de dossier, badges & attestation inclus')
      ],
      popular: false,
      badge: 'Marque Employeur',
      headerBg: 'from-blue-600 to-indigo-600',
      accentColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    },
    {
      id: 'Pack Leadership',
      name: t('exhibitors_page.pack_leadership_name', 'Pack Leadership'),
      surface: '24 m²',
      price: t('exhibitors_page.pack_leadership_price', '456 000 DZD HT'),
      tagline: t('exhibitors_page.pack_leadership_tagline', 'Présence forte avec zone d\'entretien dédiée pour vos recrutements.'),
      furniture: t('exhibitors_page.pack_leadership_furn', '03 tables + 09 chaises, 02 Desks de réception, Zone meeting / entretiens, Signalétique & moquette, Prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_meet', 'Zone meeting / entretiens dédiée'),
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers')
      ],
      popular: false,
      badge: 'Espace Réunion',
      headerBg: 'from-purple-600 to-indigo-700',
      accentColor: 'text-purple-600',
      borderColor: 'border-purple-200'
    },
    {
      id: 'Pack Signature',
      name: t('exhibitors_page.pack_signature_name', 'Pack Signature'),
      surface: '36 m²',
      price: t('exhibitors_page.pack_signature_price', '684 000 DZD HT'),
      tagline: t('exhibitors_page.pack_signature_tagline', 'Espace d\'exception à  forte visibilité pour affirmer votre leadership.'),
      furniture: t('exhibitors_page.pack_signature_furn', '03 tables + 09 chaises, 02 Desks de réception, Zone meeting / entretiens VIP, Signalétique & moquette, Prise électrique.'),
      benefits: [
        t('exhibitors_page.ben_vip', 'Emplacement VIP à  visibilité maximale'),
        t('exhibitors_page.ben_meet', 'Zone meeting / entretiens dédiée'),
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers')
      ],
      popular: false,
      badge: 'Prestige VIP',
      headerBg: 'from-rose-600 via-pink-600 to-amber-500',
      accentColor: 'text-rose-600',
      borderColor: 'border-rose-200'
    },
    {
      id: 'Stand NU',
      name: t('exhibitors_page.pack_nu_name', 'Stand NU'),
      surface: '≥ 18 m²',
      price: t('exhibitors_page.pack_nu_price', '17 000 DZD HT / m²'),
      tagline: t('exhibitors_page.pack_nu_tagline', 'Pour les entreprises souhaitant créer un stand 100% sur-mesure.'),
      furniture: t('exhibitors_page.pack_nu_furn', 'Espace livré brut (sans cloisons, mobilier ni moquette). Liberté totale d\'aménagement.'),
      benefits: [
        t('exhibitors_page.ben_custom', 'Surface modulable selon votre concept'),
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés'),
        t('exhibitors_page.ben_conf', 'Accès conférences, panels et ateliers')
      ],
      popular: false,
      badge: '100% Sur Mesure',
      headerBg: 'from-slate-700 to-slate-900',
      accentColor: 'text-slate-700',
      borderColor: 'border-slate-300'
    },
    {
      id: 'Zone Incubateurs',
      name: t('exhibitors_page.pack_incubateur_name', 'Zone Incubateurs'),
      surface: 'Espace Dédié',
      price: t('exhibitors_page.pack_incubateur_price', '145 000 DZD HT'),
      tagline: t('exhibitors_page.pack_incubateur_tagline', 'Formule dédiée aux incubateurs, écoles, centres de recherche et jeunes projets.'),
      furniture: t('exhibitors_page.pack_incubateur_furn', 'Table, chaises, signalétique frontale, prise électrique et comptoir d\'exposition.'),
      benefits: [
        t('exhibitors_page.ben_startup', '1 à  2 startups ou projets inclus par espace'),
        t('exhibitors_page.ben_inov', 'Mise en avant dans la zone innovation'),
        t('exhibitors_page.ben_vis', 'Visibilité web & réseaux sponsorisés')
      ],
      popular: false,
      badge: 'Innovation & Startups',
      headerBg: 'from-amber-400 via-orange-500 to-amber-500',
      accentColor: 'text-amber-600',
      borderColor: 'border-amber-300'
    }
  ];

  const benefits = [
    {
      icon: <Users className="w-8 h-8 text-primary-500" />,
      title: t('exhibitors_page.ben1_title', 'Accès à  un Large Vivier de Talents'),
      desc: t('exhibitors_page.ben1_desc', 'Rencontrez face-à -face plus de 5 000 candidats qualifiés : ingénieurs, étudiants, techniciens, cadres en reconversion — tous motivés et prêts à  postuler.')
    },
    {
      icon: <Megaphone className="w-8 h-8 text-secondary-500" />,
      title: t('exhibitors_page.ben2_title', 'Visibilité & Marque Employeur'),
      desc: t('exhibitors_page.ben2_desc', 'Renforcez votre image auprès des futurs talents grâce à  votre stand, votre présence dans le programme officiel et nos canaux digitaux partenaires.')
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary-500" />,
      title: t('exhibitors_page.ben3_title', 'Networking B2B & Institutionnel'),
      desc: t('exhibitors_page.ben3_desc', 'Rencontrez d\'autres entreprises, des institutions académiques, des fonds d\'investissement et des partenaires potentiels lors des soirées networking exclusives.')
    },
    {
      icon: <Mic className="w-8 h-8 text-secondary-500" />,
      title: t('exhibitors_page.ben4_title', 'Prise de Parole & Conférences'),
      desc: t('exhibitors_page.ben4_desc', 'Positionnez votre entreprise comme un leader de l\'emploi en animant une conférence ou un atelier devant un public ciblé et qualifié.')
    },
    {
      icon: <FileBarChart className="w-8 h-8 text-primary-500" />,
      title: t('exhibitors_page.ben5_title', 'Rapports & Données Candidats'),
      desc: t('exhibitors_page.ben5_desc', 'Recevez un rapport post-événement détaillé : profils des candidats rencontrés, statistiques de visite et mesure de l\'impact de votre stand.')
    },
    {
      icon: <Headset className="w-8 h-8 text-secondary-500" />,
      title: t('exhibitors_page.ben6_title', 'Accompagnement Dédié'),
      desc: t('exhibitors_page.ben6_desc', 'Un chargé de compte vous accompagne de la réservation à  l\'installation de votre stand, en passant par la logistique et la communication pré-événement.')
    }
  ];

  return (
    <div className="min-h-screen bg-bg-main pt-24 pb-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-20 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-700 font-semibold text-sm mb-6 border border-primary-200/80 shadow-xs"
        >
          <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
          {t('exhibitors_page.title_tag', 'Devenez Exposant ”“ Algeria Job Summit')}
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight"
        >
          {t('exhibitors_page.title_1', 'Exposez au')}{' '}
          <span className="bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
            {t('exhibitors_page.title_2', 'Algeria Job Summit')}
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 font-medium leading-relaxed"
        >
          {t('exhibitors_page.desc', 'Rencontrez des milliers de talents, renforcez votre marque employeur et développez votre réseau lors de l\'événement incontournable de l\'année.')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <a 
            href="/Book_EVENT_expsants-S9.pdf" 
            download="Book_EVENT_expsants-S9.pdf" 
            onClick={handleDownloadBook}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center text-center gap-2.5 sm:gap-3 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold text-sm sm:text-base py-3.5 sm:py-4 px-5 sm:px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_10px_25px_rgba(33,150,200,0.3)] max-w-full cursor-pointer"
          >
            <Download className="w-5 h-5 shrink-0" />
            <span className="truncate sm:overflow-visible">Télécharger le Book de l'Événement</span>
          </a>
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-4">{t('exhibitors_page.benefits_title', 'Pourquoi exposer au AJS ?')}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:border-primary-500/30 transition-all hover:shadow-xl hover:shadow-primary-500/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-bg-main flex items-center justify-center mb-6 shadow-sm border border-border-subtle group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-primary-600 via-sky-600 to-secondary-500 bg-clip-text text-transparent">
              {t('exhibitors_page.packs_title', 'Formules Exposants')}
            </span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">{t('exhibitors_page.packs_desc', 'Choisissez la taille et la configuration de stand adaptées aux besoins de votre entreprise.')}</p>
          <div className="inline-flex items-center gap-2 mt-4 px-4 py-1.5 rounded-full bg-primary-50/80 text-primary-700 text-xs font-bold border border-primary-200/80 shadow-xs">
            Frais d'inscription de 15 000 DZD HT inclus à  la réservation (Frais de dossier, catalogue officiel, badges & attestation)
          </div>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="relative">
          {/* Ambient background glows */}
          <div className="absolute top-1/3 left-10 w-[600px] h-[600px] bg-primary-300/15 rounded-full blur-3xl -translate-y-1/2 -z-10 pointer-events-none"></div>
          <div className="absolute bottom-1/3 right-10 w-[600px] h-[600px] bg-secondary-300/15 rounded-full blur-3xl translate-y-1/2 -z-10 pointer-events-none"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 z-10">
            {packs.map((pack, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className={`relative flex flex-col rounded-[2rem] bg-white border transition-all duration-400 overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 group ${
                  pack.popular 
                    ? 'border-primary-400 ring-2 ring-primary-500/20 lg:scale-[1.02] z-20' 
                    : 'border-slate-200/90 z-10'
                }`}
              >
                {/* Header Badge & Surface Banner */}
                <div className={`bg-gradient-to-r ${pack.headerBg} p-6 text-white relative flex flex-col justify-between min-h-[130px]`}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white">
                      {pack.badge}
                    </span>
                    <span className="text-xs font-black px-2.5 py-1 bg-black/25 backdrop-blur-md rounded-lg text-white tracking-wide">
                      {pack.surface}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-black text-white tracking-tight">{pack.name}</h3>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    {/* Price */}
                    <div className="mb-4 pb-4 border-b border-slate-100">
                      <div className="text-2xl font-black text-slate-900">{pack.price}</div>
                      <p className="text-xs text-slate-500 font-medium mt-1 leading-snug">{pack.tagline}</p>
                    </div>

                    {/* Furniture */}
                    <div className="mb-5">
                      <h4 className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-2">Aménagement Inclus</h4>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                        {pack.furniture}
                      </p>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6">
                      <h4 className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider mb-2">Services & Avantages</h4>
                      <ul className="flex flex-col gap-2">
                        {pack.benefits.map((b, bIdx) => (
                          <li key={bIdx} className="text-xs text-slate-700 flex items-start gap-2 font-medium leading-relaxed">
                            <span className={`mt-0.5 font-bold text-sm leading-none ${pack.accentColor}`}>✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Booking Button */}
                  <button 
                    onClick={() => handleSelectPack(pack.id)}
                    className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-xs transition-all duration-300 tracking-wider uppercase mt-auto flex items-center justify-center gap-2 ${
                      pack.popular 
                        ? 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-md shadow-primary-500/25 hover:shadow-lg hover:scale-[1.02]' 
                        : 'bg-slate-900 text-white hover:bg-primary-600 shadow-sm'
                    }`}
                  >
                    {t('exhibitors_page.btn_book', 'Réserver ce stand')}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="register" className="container mx-auto px-4 max-w-4xl mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-900 mb-4">{t('exhibitors_page.form_title', 'Réservez votre stand')}</h2>
          <p className="text-slate-600 font-medium text-lg">{t('exhibitors_page.form_desc', 'Remplissez le formulaire ci-dessous pour recevoir notre offre commerciale.')}</p>
        </div>
        <RegisterExhibitor defaultType="exhibitor" defaultPack={selectedPack} />
      </section>

      {/* Current Exhibitors */}
      <section>
        <Exhibitors />
      </section>
    </div>
  );
}
