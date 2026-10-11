import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, FileSpreadsheet, FileArchive, Search, Download, Database } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { useTranslation } from 'react-i18next';

export default function DocumentsPage() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState(t('docs_page.filter_all', 'Tous'));
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const documentsData = [
  {
    title: t('docs_page.doc1_title', 'Programme Officiel 2027'),
    filename: "programme-algeria-job-summit-2027.pdf",
    type: "pdf",
    size: "3.2 MB",
    date: t('docs_page.doc1_date', 'Mai 2027'),
    description: t('docs_page.doc1_desc', 'Planning complet des 3 jours : conférences, ateliers, tables rondes et horaires détaillés.'),
    category: t('docs_page.cat_prog', 'Programme'),
    featured: true
  },
  {
    title: t('docs_page.doc2_title', 'Brochure de l\'Événement 2027'),
    filename: "brochure-algeria-job-summit.pdf",
    type: "pdf",
    size: "8.7 MB",
    date: t('docs_page.doc2_date', 'Mai 2027'),
    description: t('docs_page.doc2_desc', 'Présentation générale de l\'événement, chiffres clés, sponsors et objectifs.'),
    category: t('docs_page.cat_comm', 'Communication'),
    featured: false
  },
  {
    title: t('docs_page.doc3_title', 'Guide des Exposants 2027'),
    filename: "guide-exposants-2027.pdf",
    type: "pdf",
    size: "1.8 MB",
    date: t('docs_page.doc3_date', 'Mai 2027'),
    description: t('docs_page.doc3_desc', 'Tout ce que les entreprises exposantes doivent savoir : installation, badges, règlement.'),
    category: t('docs_page.cat_exh', 'Exposants'),
    featured: false
  },
  {
    title: t('docs_page.doc4_title', 'Formulaire d\'Inscription Exposant'),
    filename: "formulaire-inscription-exposant.docx",
    type: "docx",
    size: "450 KB",
    date: t('docs_page.doc4_date', 'Avril 2027'),
    description: t('docs_page.doc4_desc', 'Formulaire Word à compléter et à envoyer pour réserver votre espace exposant.'),
    category: t('docs_page.cat_exh', 'Exposants'),
    featured: false
  },
  {
    title: t('docs_page.doc5_title', 'Liste des Speakers 2027'),
    filename: "speakers-algeria-job-summit-2027.pdf",
    type: "pdf",
    size: "2.1 MB",
    date: t('docs_page.doc5_date', 'Mai 2027'),
    description: t('docs_page.doc5_desc', 'Biographies et photos des 40+ conférenciers nationaux et internationaux attendus.'),
    category: t('docs_page.cat_prog', 'Programme'),
    featured: false
  },
  {
    title: t('docs_page.doc6_title', 'Plan du Palais des Expositions'),
    filename: "plan-safex-2027.pdf",
    type: "pdf",
    size: "1.2 MB",
    date: t('docs_page.doc6_date', 'Mai 2027'),
    description: t('docs_page.doc6_desc', 'Carte interactive du Palais SAFEX : halls, stands, salles de conférence et accès.'),
    category: t('docs_page.cat_logistics', 'Logistique'),
    featured: false
  },
  {
    title: t('docs_page.doc7_title', 'Charte Graphique AJS'),
    filename: "charte-graphique-ajs.zip",
    type: "zip",
    size: "24.5 MB",
    date: t('docs_page.doc7_date', 'Juil 2025'),
    description: t('docs_page.doc7_desc', 'Logos, couleurs officielles, templates visuels pour les partenaires et médias.'),
    category: t('docs_page.cat_comm', 'Communication'),
    featured: false
  },
  {
    title: t('docs_page.doc8_title', 'Rapport Annuel 2025'),
    filename: "rapport-annuel-2025.pdf",
    type: "pdf",
    size: "5.4 MB",
    date: t('docs_page.doc8_date', 'Janv 2027'),
    description: t('docs_page.doc8_desc', 'Bilan de l\'édition précédente : chiffres de fréquentation, retombées et témoignages.'),
    category: t('docs_page.cat_reports', 'Rapports'),
    featured: false
  },
  {
    title: t('docs_page.doc9_title', 'Tableau de Bord Partenaires'),
    filename: "tableau-partenaires-2027.xlsx",
    type: "xlsx",
    size: "890 KB",
    date: t('docs_page.doc9_date', 'Mai 2027'),
    description: t('docs_page.doc9_desc', 'Données consolidées des partenaires confirmés, niveaux de sponsoring et avantages.'),
    category: t('docs_page.cat_exh', 'Exposants'),
    featured: false
  },
  {
    title: t('docs_page.doc10_title', 'Présentation Institutionnelle'),
    filename: "presentation-institutionnelle-ajs.pptx",
    type: "pptx",
    size: "12.3 MB",
    date: t('docs_page.doc10_date', 'Avril 2027'),
    description: t('docs_page.doc10_desc', 'Support de présentation pour les réunions officielles et démarches institutionnelles.'),
    category: t('docs_page.cat_comm', 'Communication'),
    featured: false
  },
  {
    title: t('docs_page.doc11_title', 'FAQ Visiteurs 2027'),
    filename: "faq-visiteurs-2027.pdf",
    type: "pdf",
    size: "680 KB",
    date: t('docs_page.doc11_date', 'Mai 2027'),
    description: t('docs_page.doc11_desc', 'Réponses aux questions les plus fréquentes : accès, parking, badges, programme.'),
    category: t('docs_page.cat_logistics', 'Logistique'),
    featured: false
  },
  {
    title: t('docs_page.doc12_title', 'Kit Presse Média 2027'),
    filename: "kit-presse-ajs-2027.zip",
    type: "zip",
    size: "18.2 MB",
    date: t('docs_page.doc12_date', 'Mai 2027'),
    description: t('docs_page.doc12_desc', 'Dossier de presse, photos haute résolution, communiqués pour les journalistes.'),
    category: t('docs_page.cat_comm', 'Communication'),
    featured: false
  }
];

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = [t('docs_page.filter_all', 'Tous')];
    documentsData.forEach(doc => {
      if (doc.category && !cats.includes(doc.category)) {
        cats.push(doc.category);
      }
    });
    return cats;
  }, []);

  // Filter & Search logic
  const filteredDocs = useMemo(() => {
    return documentsData.filter(doc => {
      const matchesFilter = activeFilter === t('docs_page.filter_all', 'Tous') || doc.category === activeFilter;
      const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery, documentsData, t]);

  // Icon selector based on file type
  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'docx':
      case 'pptx':
        return <FileText className="w-8 h-8 text-blue-500" />;
      case 'xlsx':
        return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
      case 'zip':
        return <FileArchive className="w-8 h-8 text-purple-500" />;
      default:
        return <FileText className="w-8 h-8 text-gray-500" />;
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case 'pdf': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'docx': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'xlsx': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      case 'pptx': return 'bg-orange-500/10 text-orange-500 border border-orange-500/20';
      case 'zip': return 'bg-purple-500/10 text-purple-500 border border-purple-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border border-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-bg-main pt-28 pb-20 font-sans">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-500 font-medium mb-6 border border-primary-500/20"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></span>
            {t('docs_page.tag', 'Ressources officielles')}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl md:text-6xl font-black text-text-main mb-6 tracking-tight"
          >
            {t('docs_page.title_1', 'Documents à')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">{t('docs_page.title_2', 'télécharger')}</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-text-main/70 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            {t('docs_page.desc', 'Retrouvez tous les documents officiels d\'Algeria\u00A0Job\u00A0Summit 2027 : programme, brochure, guide des exposants et bien plus.')}
          </motion.p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto rounded-full"></div>
        </div>

        {/* Stats Section */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          <div className="flex items-center gap-3 bg-bg-card border border-border-subtle px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-primary-500/10 text-primary-500 rounded-xl flex items-center justify-center font-bold">
              {documentsData.length}
            </div>
            <div>
              <div className="text-sm text-text-muted">{t('docs_page.stat_total', 'Total Documents')}</div>
              <div className="font-bold text-text-main text-lg">{t('docs_page.stat_avail', 'Disponibles')}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-bg-card border border-border-subtle px-6 py-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-secondary-500/10 text-secondary-500 rounded-xl flex items-center justify-center font-bold text-lg">
              📥
            </div>
            <div>
              <div className="text-sm text-text-muted">{t('docs_page.stat_update', 'Mise à jour')}</div>
              <div className="font-bold text-text-main text-lg">{t('docs_page.doc1_date', 'Mai 2027')}</div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="max-w-4xl mx-auto mb-12">
          {/* Search bar */}
          <div className="relative mb-8">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
              <Search size={20} />
            </span>
            <input
              type="text"
              placeholder={t('docs_page.search_placeholder', 'Rechercher un document (ex: Programme, Guide)...')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg-card/50 border border-border-subtle rounded-2xl pl-12 pr-6 py-4 text-text-main placeholder:text-text-muted focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/25 transition-all text-lg shadow-sm"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 ${
                  activeFilter === cat 
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 border-transparent' 
                    : 'bg-bg-card border border-border-subtle text-text-muted hover:text-text-main hover:border-primary-500/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredDocs.map((doc, index) => (
              <motion.div
                key={doc.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
              >
                <GlassCard 
                  className={`p-6 h-full flex flex-col justify-between relative overflow-hidden transition-all duration-500 border ${
                    doc.featured 
                      ? 'border-primary-500/50 bg-primary-500/[0.02] shadow-[0_15px_30px_rgba(249,115,22,0.1)]' 
                      : 'hover:border-primary-500/30'
                  }`}
                  noTilt
                >
                  {doc.featured && (
                    <div className="absolute top-0 right-0 bg-primary-500 text-white font-bold text-[10px] uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                      {t('docs_page.badge_popular', 'Populaire')}
                    </div>
                  )}

                  <div>
                    {/* Top Row: Icon and extension badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-14 h-14 bg-bg-card rounded-2xl flex items-center justify-center shadow-sm border border-border-subtle">
                        {getFileIcon(doc.type)}
                      </div>
                      <span className={`text-xs font-extrabold uppercase px-3 py-1 rounded-full ${getBadgeColor(doc.type)}`}>
                        {doc.type}
                      </span>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-text-main mb-2 leading-tight hover:text-primary-500 transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-6">
                      {doc.description}
                    </p>
                  </div>

                  {/* Footer metadata & Download button */}
                  <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-xs text-text-muted">{t('docs_page.lbl_size', 'Taille:')} <strong className="text-text-main font-semibold">{doc.size}</strong></span>
                      <span className="text-[10px] text-text-muted mt-0.5">{doc.date}</span>
                    </div>
                    <a
                      href={`/uploads/documents/${doc.filename}`}
                      download
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold px-4 py-3 rounded-full hover:shadow-lg hover:shadow-primary-500/20 transition-all hover:scale-105 active:scale-95"
                    >
                      <Download size={14} />
                      <span>{t('docs_page.btn_download', 'Télécharger')}</span>
                    </a>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredDocs.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-bg-card rounded-3xl border border-border-subtle border-dashed max-w-xl mx-auto"
          >
            <Database size={48} className="mx-auto text-text-muted mb-4 opacity-40" />
            <h3 className="text-xl font-bold text-text-main mb-2">{t('docs_page.empty_title', 'Aucun document trouvé')}</h3>
            <p className="text-text-muted text-sm">{t('docs_page.empty_desc', 'Essayez d\'ajuster vos termes de recherche ou de changer de filtre.')}</p>
          </motion.div>
        )}

      </div>
    </div>
  );
}
