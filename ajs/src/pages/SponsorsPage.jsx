import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Crown, Network, Target, Handshake, CheckCircle, Download } from 'lucide-react';
import RegisterExhibitor from './RegisterExhibitor';
import Sponsors from '../sections/Sponsors';
import { useTranslation } from 'react-i18next';

export default function SponsorsPage() {
  const { t } = useTranslation();
  const [selectedPack, setSelectedPack] = React.useState('Sponsor Gold');

  const handleSelectPack = (packName) => {
    setSelectedPack(packName);
    const element = document.getElementById('register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadBook = async (e) => {
    e.preventDefault();
    const pdfUrl = '/Book_EVENT_Oran_2026.pdf';
    const fileName = 'Book_EVENT_Oran_2026.pdf';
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
      id: 'Sponsor Gold',
      name: t('sponsors_page.packs.0.name', 'Sponsor Gold'),
      surface: '36 m² VIP',
      price: t('sponsors_page.packs.0.price', '1 785 000 DZD TTC'),
      tagline: 'Visibilité maximale, animation de conférence & positionnement de premier plan.',
      furniture: '3 tables, 9 chaises, moquette, 02 desks de réception, 02 chauffeuses, 01 table basse, réserve, Corbeille + source électrique. 06 repas traiteur/jour.',
      popular: true,
      badge: 'Exclusif Gold',
      headerBg: 'from-amber-400 via-amber-500 to-yellow-600',
      accentColor: 'text-amber-600',
      borderColor: 'border-amber-300',
      features: [
        "Espace premium de 36 m² avec emplacement à forte visibilité",
        "Corbeille + source électrique",
        "Association du logo à toute la charte de communication (média, hors média & digital)",
        "Animation d'une conférence et participation à un panel",
        "Reel sponsorisé sur nos réseaux sociaux",
        "Annonce de présence & relais sur nos réseaux sponsorisés",
        "Profils recherchés postés sur nos réseaux sponsorisés",
        "Insertion de vos annonces de recrutement sur portails partenaires",
        "Participation active au plan média (conférence de presse, TV et radio)",
        "Emplacement dédié en salle de conférence pour vos supports publicitaires",
        "Insertion d'une page publicitaire dans le catalogue officiel",
        "06 repas traiteur inclus par jour"
      ]
    },
    {
      id: 'Sponsor Silver',
      name: t('sponsors_page.packs.1.name', 'Sponsor Silver'),
      surface: '24 m²',
      price: t('sponsors_page.packs.1.price', '1 190 000 DZD TTC'),
      tagline: 'Forte visibilité institutionnelle & animation de conférence.',
      furniture: '3 tables, 9 chaises, moquette, 02 desks de réception, réserve, Corbeille + source électrique. 04 repas traiteur/jour.',
      popular: false,
      badge: 'Incontournable',
      headerBg: 'from-slate-500 via-slate-600 to-slate-700',
      accentColor: 'text-slate-700',
      borderColor: 'border-slate-300',
      features: [
        "Espace premium de 24 m² avec emplacement à forte visibilité",
        "Corbeille + source électrique",
        "Association du logo à toute la charte de communication (média, hors média & digital)",
        "Animation de 01 conférence et participation à un panel",
        "Reel sponsorisé sur nos réseaux sociaux",
        "Annonce de présence sur nos réseaux sociaux",
        "Profils recherchés postés sur nos réseaux sponsorisés",
        "Insertion de vos annonces de recrutement sur portails partenaires",
        "Participation active au plan média (conférence de presse, TV et radio)",
        "Emplacement dédié en salle de conférence pour vos supports publicitaires",
        "Insertion d'une page publicitaire dans le catalogue officiel",
        "04 repas traiteur inclus par jour"
      ]
    },
    {
      id: 'Sponsor Bronze',
      name: t('sponsors_page.packs.2.name', 'Sponsor Bronze'),
      surface: '18 m²',
      price: t('sponsors_page.packs.2.price', '700 000 DZD TTC'),
      tagline: 'Présence stratégique & forte visibilité média et digitale.',
      furniture: '2 tables, 6 chaises, moquette, 01 desk de réception, Corbeille + source électrique. 04 repas traiteur/jour.',
      popular: false,
      badge: 'Stratégique',
      headerBg: 'from-amber-700 via-amber-800 to-yellow-900',
      accentColor: 'text-amber-700',
      borderColor: 'border-amber-400',
      features: [
        "Espace stratégique dédié Sponsor Bronze de 18 m²",
        "Corbeille + source électrique",
        "Association du logo à toute la charte de communication (média, hors média & digital)",
        "Annonce de votre présence sur nos réseaux sociaux",
        "Profils recherchés postés sur nos réseaux sponsorisés",
        "Insertion de vos annonces de recrutement sur portails partenaires",
        "Participation active au plan média (conférence de presse, TV et radio)",
        "Emplacement dédié en salle de conférence pour vos supports publicitaires",
        "Insertion d'une page publicitaire dans le catalogue du salon",
        "04 repas traiteur inclus par jour"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Eye className="w-8 h-8 text-primary-500" />,
      title: t('sponsors_page.benefits.0.title', 'Visibilité Maximale'),
      desc: t('sponsors_page.benefits.0.desc', 'Bénéficiez d\'une exposition premium avant, pendant et après l\'événement via nos campagnes TV, radio, presse et affichage urbain.')
    },
    {
      icon: <Crown className="w-8 h-8 text-secondary-500" />,
      title: t('sponsors_page.benefits.1.title', 'Positionnement Leader'),
      desc: t('sponsors_page.benefits.1.desc', 'Affirmez votre leadership dans votre secteur et marquez votre engagement en faveur de l\'employabilité des jeunes en Algérie.')
    },
    {
      icon: <Network className="w-8 h-8 text-primary-500" />,
      title: t('sponsors_page.benefits.2.title', 'Réseautage de Haut Niveau'),
      desc: t('sponsors_page.benefits.2.desc', 'Accédez en exclusivité aux espaces VIP et aux soirées de networking regroupant décideurs, officiels et chefs d\'entreprises.')
    },
    {
      icon: <Target className="w-8 h-8 text-secondary-500" />,
      title: t('sponsors_page.benefits.3.title', 'Ciblage Précis'),
      desc: t('sponsors_page.benefits.3.desc', 'Atteignez directement votre cible grâce à  nos outils de communication et nos bases de données qualifiées.')
    },
    {
      icon: <Handshake className="w-8 h-8 text-primary-500" />,
      title: t('sponsors_page.benefits.4.title', 'Partenariat Stratégique'),
      desc: t('sponsors_page.benefits.4.desc', 'Développez des partenariats durables avec les principaux acteurs économiques et institutionnels.')
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-secondary-500" />,
      title: t('sponsors_page.benefits.5.title', 'Retour sur Investissement'),
      desc: t('sponsors_page.benefits.5.desc', 'Générez des leads qualifiés et renforcez votre image de marque auprès d\'une audience attentive.')
    }
  ];

  return (
    <div className="min-h-screen bg-bg-main pt-24 pb-12">
      {/* Hero Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-20 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-50 text-secondary-700 font-semibold text-sm mb-6 border border-secondary-200 shadow-xs"
        >
          <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse"></span>
          {t('sponsors_page.tag', 'Sponsoring & Partenariats ”“ Algeria Job Summit')}
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight"
        >
          {t('sponsors_page.title_main_prefix', 'Sponsoriser la 21ᵉ édition du')}{' '}
          <span className="bg-gradient-to-r from-secondary-500 via-amber-500 to-primary-600 bg-clip-text text-transparent whitespace-nowrap inline-block">
            {t('sponsors_page.title_main_brand', 'Algeria Job Summit')}
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-600 max-w-3xl mx-auto mb-10 font-medium leading-relaxed"
        >
          {t('sponsors_page.desc_main', 'Associez votre image à  l\'événement de référence sur le marché de l\'emploi en Algérie. Maximisez votre impact institutionnel et soutenez le développement des talents.')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <a 
            href="/Book_EVENT_Oran_2026.pdf" 
            download="Book_EVENT_Oran_2026.pdf" 
            onClick={handleDownloadBook}
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center text-center gap-2.5 sm:gap-3 bg-gradient-to-r from-secondary-500 to-secondary-600 hover:from-secondary-600 hover:to-secondary-500 text-white font-bold text-sm sm:text-base py-3.5 sm:py-4 px-5 sm:px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_10px_25px_rgba(249,115,22,0.35)] max-w-full cursor-pointer"
          >
            <Download className="w-5 h-5 shrink-0" />
            <span className="truncate sm:overflow-visible">Télécharger le Book de l'Événement</span>
          </a>
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            {t('sponsors_page.sec_benefits_title', 'Pourquoi devenir Sponsor ?')}
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-amber-500 to-primary-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:border-amber-400/40 transition-all hover:shadow-xl hover:shadow-amber-500/5 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-bg-main flex items-center justify-center mb-6 shadow-sm border border-border-subtle group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-3">{benefit.title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Sponsoring Packages Section */}
      <section className="container mx-auto px-4 max-w-7xl mb-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">
            <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-primary-600 bg-clip-text text-transparent">
              {t('sponsors_page.sec_packs_title', 'Formules Sponsoring')}
            </span>
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">{t('sponsors_page.sec_packs_desc', 'Choisissez la formule de partenariat qui maximisera votre retour sur investissement et votre visibilité institutionnelle.')}</p>
          <div className="w-24 h-1.5 bg-gradient-to-r from-amber-500 to-primary-500 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="relative">
          {/* Ambient background glows to enhance glassmorphism */}
          <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-secondary-300/20 rounded-full blur-3xl -translate-y-1/2 -z-10 pointer-events-none"></div>
          <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-primary-300/20 rounded-full blur-3xl -translate-y-1/2 -z-10 pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 z-10">
            {packs.map((pack, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className={`relative flex flex-col rounded-3xl overflow-hidden bg-white border transition-all duration-500 shadow-xl hover:shadow-2xl ${
                  pack.popular 
                    ? 'border-amber-400 ring-4 ring-amber-400/20 lg:scale-105 z-20' 
                    : 'border-slate-200 hover:border-slate-300 z-10 hover:-translate-y-2'
                }`}
              >
                {/* Header Banner with Premium Gradient */}
                <div className={`p-8 bg-gradient-to-br ${pack.headerBg} text-white relative overflow-hidden shadow-md`}>
                  {/* Subtle decorative glow circle */}
                  <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-md text-white font-extrabold text-xs uppercase tracking-wider border border-white/20">
                      {pack.badge}
                    </span>
                    <span className="px-3.5 py-1 rounded-full bg-white/25 backdrop-blur-md text-white font-extrabold text-xs">
                      {pack.surface}
                    </span>
                  </div>

                  <h3 className={`text-3xl font-black mb-1 tracking-tight drop-shadow-md ${
                    pack.id === 'Sponsor Gold' ? 'text-amber-100' :
                    pack.id === 'Sponsor Silver' ? 'text-slate-100' :
                    'text-amber-200'
                  }`}>
                    {pack.name}
                  </h3>
                  <p className="text-white/95 text-sm font-semibold leading-tight mb-4">{pack.tagline}</p>
                  
                  <div className="text-3xl font-black tracking-tight drop-shadow-md text-white">{pack.price}</div>
                </div>

                {/* Body Content */}
                <div className="p-8 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    {/* Furniture / Stand specs */}
                    <div className="mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                        Équipement inclus
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {pack.furniture}
                      </p>
                    </div>

                    {/* Features checklist */}
                    <h4 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-widest border-b border-slate-100 pb-2">
                      {t('sponsors_page.included_services', 'Prestations incluses')}
                    </h4>

                    <ul className="flex flex-col gap-3 mb-8">
                      {(Array.isArray(pack.features) ? pack.features : []).map((feature, fIdx) => (
                        <li key={fIdx} className="text-xs md:text-sm text-slate-700 flex items-start gap-2.5 leading-snug">
                          <CheckCircle className={`w-4 h-4 mt-0.5 shrink-0 ${pack.accentColor}`} />
                          <span className="font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    onClick={() => handleSelectPack(pack.name)}
                    className={`w-full py-4 rounded-2xl font-black text-sm transition-all duration-300 tracking-wider uppercase mt-auto shadow-md hover:shadow-xl ${
                      pack.popular 
                        ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 text-white hover:scale-[1.02] shadow-amber-500/30' 
                        : 'bg-slate-900 text-white hover:bg-slate-800 hover:scale-[1.01]'
                    }`}
                  >
                    {t('sponsors_page.btn_become', { pack: pack.name, defaultValue: `Sélectionner ${pack.name}` })}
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
          <h2 className="text-3xl font-black text-slate-900 mb-4">{t('sponsors_page.sec_register_title', 'Devenir Sponsor')}</h2>
          <p className="text-slate-600 font-medium text-lg">{t('sponsors_page.sec_register_desc', 'Remplissez le formulaire ci-dessous pour recevoir notre dossier de sponsoring.')}</p>
        </div>
        <RegisterExhibitor defaultType="sponsor" defaultPack={selectedPack} />
      </section>

      {/* Current Sponsors */}
      <section>
        <Sponsors />
      </section>
    </div>
  );
}
