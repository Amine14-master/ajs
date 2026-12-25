import React, { useState, useEffect, useMemo } from 'react';
import { db } from '../firebase';
import { ref, onValue, set, update, remove, push } from 'firebase/database';
import {
  Handshake,
  Award,
  Search,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  Building2,
  RotateCcw
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import EditPartenaireModal from '../components/EditPartenaireModal';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';

const DEFAULT_PARRAINAGES = [
  {
    id: 'mfep',
    shortName: 'MFEP',
    name: "Ministère de la Formation et de l'Enseignement Professionnels",
    arabicName: 'وزارة التكوين والتعليم المهنيين',
    tag: 'Haut Patronage',
    logo: 'https://res.cloudinary.com/dbzkhhtwx/image/upload/v1796579833/ajs/parrainage/a6o30pqn8ukutm4flli6.jpg',
    fallbackLogo: '/assets/images/partenaires/mfep-parrainage.jpg',
    website: 'https://www.mfep.gov.dz',
    status: 'approved',
    type: 'parrainage',
    order: 1
  }
];

const DEFAULT_PARTENAIRES = [
  {
    id: 'crea',
    shortName: 'CREA',
    name: 'CREA - Conseil du Renouveau Économique Algérien',
    tag: 'Partenaire Stratégique',
    logo: '/assets/images/partenaires/crea.jpg',
    fallbackLogo: '/assets/images/partenaires/crea.jpg',
    website: 'https://crea.dz',
    status: 'approved',
    type: 'partenaire',
    order: 1
  },
  {
    id: 'ahk',
    shortName: 'AHK Algérie',
    name: "AHK Algérie - Chambre Algéro-Allemande d'Industrie et de Commerce",
    tag: 'Chambre Internationale',
    logo: '/assets/images/partenaires/ahk.jpg',
    fallbackLogo: '/assets/images/partenaires/ahk.jpg',
    website: 'https://algerien.ahk.de',
    status: 'approved',
    type: 'partenaire',
    order: 2
  },
  {
    id: 'emploipartner',
    shortName: 'EmploiPartner',
    name: 'EmploiPartner - Solutions RH & Recrutement',
    tag: 'Partenaire Emploi & RH',
    logo: '/assets/images/partenaires/emploipartner.jpg',
    fallbackLogo: '/assets/images/partenaires/emploipartner.jpg',
    website: 'https://www.emploipartner.com',
    status: 'approved',
    type: 'partenaire',
    order: 3
  },
  {
    id: 'kas',
    shortName: 'Konrad-Adenauer-Stiftung',
    name: 'Konrad-Adenauer-Stiftung (KAS)',
    tag: 'Partenaire Institutionnel',
    logo: '/assets/images/partenaires/kas.png',
    fallbackLogo: '/assets/images/partenaires/kas.png',
    website: 'https://www.kas.de',
    status: 'approved',
    type: 'partenaire',
    order: 4
  }
];

function PartnerCardLogo({ item }) {
  const [useFallback, setUseFallback] = useState(false);
  const [failed, setFailed] = useState(false);

  const primarySrc = item.logo
    ? getOptimizedCloudinaryUrl(item.logo, { width: 500, quality: 'auto' })
    : '';
  const fallbackSrc = item.fallbackLogo || '';
  const activeSrc = !useFallback && primarySrc ? primarySrc : fallbackSrc;

  useEffect(() => {
    setUseFallback(false);
    setFailed(false);
  }, [item.logo, item.fallbackLogo]);

  if (!activeSrc || failed) {
    const initials = (item.shortName || item.name || 'PT')
      .split(/[\s-]+/)
      .map((w) => w[0])
      .filter(Boolean)
      .slice(0, 2)
      .join('')
      .toUpperCase();

    return (
      <div className="w-14 h-14 rounded-2xl bg-primary-500/10 text-primary-600 flex items-center justify-center font-black text-base">
        {initials || <Building2 size={22} />}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={item.shortName || item.name}
      onError={() => {
        if (!useFallback && fallbackSrc && fallbackSrc !== activeSrc) {
          setUseFallback(true);
        } else {
          setFailed(true);
        }
      }}
      className="max-h-20 max-w-[85%] w-auto object-contain"
    />
  );
}

export default function PartenairesList() {
  const [partenaires, setPartenaires] = useState(DEFAULT_PARTENAIRES);
  const [parrainages, setParrainages] = useState(DEFAULT_PARRAINAGES);
  const [dbInitialized, setDbInitialized] = useState({
    partenaires: false,
    parrainages: false
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('partenaires');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    let loadedPartenaires = false;
    let loadedParrainages = false;

    const checkLoaded = () => {
      if (loadedPartenaires && loadedParrainages) {
        setLoading(false);
      }
    };

    const unsubPartenaires = onValue(
      ref(db, 'settings/partenaires'),
      (snapshot) => {
        if (snapshot.exists()) {
          const hasMeta = snapshot.hasChild('_meta');
          const list = [];
          snapshot.forEach((child) => {
            if (child.key.startsWith('_')) return;
            const val = child.val();
            if (val) list.push({ id: child.key, ...val });
          });
          list.sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
          if (hasMeta || list.length > 0) {
            setPartenaires(list);
            setDbInitialized((prev) => ({ ...prev, partenaires: true }));
          } else {
            setPartenaires(DEFAULT_PARTENAIRES);
            setDbInitialized((prev) => ({ ...prev, partenaires: false }));
          }
        } else {
          setPartenaires(DEFAULT_PARTENAIRES);
          setDbInitialized((prev) => ({ ...prev, partenaires: false }));
        }
        loadedPartenaires = true;
        checkLoaded();
      },
      (err) => {
        console.error('Error fetching partenaires:', err);
        loadedPartenaires = true;
        checkLoaded();
      }
    );

    const unsubParrainages = onValue(
      ref(db, 'settings/parrainages'),
      (snapshot) => {
        if (snapshot.exists()) {
          const hasMeta = snapshot.hasChild('_meta');
          const list = [];
          snapshot.forEach((child) => {
            if (child.key.startsWith('_')) return;
            const val = child.val();
            if (val) list.push({ id: child.key, ...val });
          });
          list.sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
          if (hasMeta || list.length > 0) {
            setParrainages(list);
            setDbInitialized((prev) => ({ ...prev, parrainages: true }));
          } else {
            setParrainages(DEFAULT_PARRAINAGES);
            setDbInitialized((prev) => ({ ...prev, parrainages: false }));
          }
        } else {
          setParrainages(DEFAULT_PARRAINAGES);
          setDbInitialized((prev) => ({ ...prev, parrainages: false }));
        }
        loadedParrainages = true;
        checkLoaded();
      },
      (err) => {
        console.error('Error fetching parrainages:', err);
        loadedParrainages = true;
        checkLoaded();
      }
    );

    return () => {
      unsubPartenaires();
      unsubParrainages();
    };
  }, []);

  // Ensures default items are written into Firebase RTDB before mutating if not yet persisted
  const ensureSeededInDb = async (category) => {
    if (dbInitialized[category]) return;
    const defaults =
      category === 'parrainages' ? DEFAULT_PARRAINAGES : DEFAULT_PARTENAIRES;
    const seedPayload = {
      _meta: { initialized: true, updatedAt: Date.now() }
    };
    defaults.forEach((item) => {
      seedPayload[item.id] = { ...item, createdAt: Date.now() };
    });
    await set(ref(db, `settings/${category}`), seedPayload);
  };

  const handleSave = async (id, targetCategory, payload) => {
    const previousCategory = editingItem?.category;

    await ensureSeededInDb(targetCategory);
    if (previousCategory && previousCategory !== targetCategory) {
      await ensureSeededInDb(previousCategory);
    }

    if (id) {
      if (previousCategory && previousCategory !== targetCategory) {
        await set(ref(db, `settings/${targetCategory}/${id}`), {
          id,
          ...payload,
          createdAt: editingItem?.createdAt || Date.now()
        });
        await update(ref(db, `settings/${targetCategory}/_meta`), {
          initialized: true,
          updatedAt: Date.now()
        });
        await remove(ref(db, `settings/${previousCategory}/${id}`));
      } else {
        await update(ref(db, `settings/${targetCategory}/${id}`), payload);
        await update(ref(db, `settings/${targetCategory}/_meta`), {
          initialized: true,
          updatedAt: Date.now()
        });
      }
      setToast('Partenaire mis à jour avec succès.');
    } else {
      const newRef = push(ref(db, `settings/${targetCategory}`));
      await set(newRef, {
        id: newRef.key,
        ...payload,
        createdAt: Date.now()
      });
      await update(ref(db, `settings/${targetCategory}/_meta`), {
        initialized: true,
        updatedAt: Date.now()
      });
      setToast('Nouveau partenaire ajouté avec succès.');
    }

    setActiveTab(targetCategory);
    setEditingItem(null);
  };

  const handleToggleVisibility = async (item, category) => {
    try {
      await ensureSeededInDb(category);
      const nextStatus = item.status === 'pending' ? 'approved' : 'pending';
      await update(ref(db, `settings/${category}/${item.id}`), {
        status: nextStatus,
        updatedAt: Date.now()
      });
      await update(ref(db, `settings/${category}/_meta`), {
        initialized: true,
        updatedAt: Date.now()
      });
      setToast(
        nextStatus === 'approved'
          ? `${item.shortName || item.name} est maintenant publié.`
          : `${item.shortName || item.name} a été masqué sur le site.`
      );
    } catch (error) {
      console.error('Error toggling visibility:', error);
      alert("Impossible de modifier la visibilité.");
    }
  };

  const handleMoveOrder = async (index, direction, list, category) => {
    const swapIndex = index + direction;
    if (swapIndex < 0 || swapIndex >= list.length) return;

    try {
      await ensureSeededInDb(category);
      const ordered = [...list];
      const [moved] = ordered.splice(index, 1);
      ordered.splice(swapIndex, 0, moved);

      const updates = {
        '_meta/initialized': true,
        '_meta/updatedAt': Date.now()
      };
      ordered.forEach((entry, idx) => {
        updates[`${entry.id}/order`] = idx + 1;
      });
      await update(ref(db, `settings/${category}`), updates);
      setToast("Ordre d'affichage mis à jour.");
    } catch (error) {
      console.error('Error reordering items:', error);
      alert("Impossible de réorganiser l'ordre.");
    }
  };

  const handleDelete = async (item, category) => {
    const label = item.shortName || item.name || 'ce partenaire';
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer "${label}" ?`)) return;

    try {
      await ensureSeededInDb(category);
      await update(ref(db, `settings/${category}/_meta`), {
        initialized: true,
        updatedAt: Date.now()
      });
      await remove(ref(db, `settings/${category}/${item.id}`));
      setToast(`${label} a été supprimé.`);
    } catch (error) {
      console.error('Error deleting partenaire:', error);
      alert('Une erreur est survenue lors de la suppression.');
    }
  };

  const handleRestoreDefaults = async (category) => {
    const label =
      category === 'parrainages' ? 'le Haut Patronage' : 'les Partenaires Officiels';
    if (
      !window.confirm(
        `Restaurer la liste par défaut pour ${label} ?`
      )
    ) {
      return;
    }

    try {
      const defaults =
        category === 'parrainages' ? DEFAULT_PARRAINAGES : DEFAULT_PARTENAIRES;
      const seedPayload = {
        _meta: { initialized: true, updatedAt: Date.now() }
      };
      defaults.forEach((item) => {
        seedPayload[item.id] = { ...item, createdAt: Date.now() };
      });
      await set(ref(db, `settings/${category}`), seedPayload);
      setToast('Liste par défaut restaurée.');
    } catch (error) {
      console.error('Error restoring defaults:', error);
      alert('Impossible de restaurer les partenaires par défaut.');
    }
  };

  const activeList = activeTab === 'parrainages' ? parrainages : partenaires;

  const filteredList = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return activeList;
    return activeList.filter(
      (item) =>
        (item.shortName || '').toLowerCase().includes(q) ||
        (item.name || '').toLowerCase().includes(q) ||
        (item.arabicName || '').toLowerCase().includes(q) ||
        (item.tag || '').toLowerCase().includes(q) ||
        (item.website || '').toLowerCase().includes(q)
    );
  }, [activeList, searchTerm]);

  const publishedPartenairesCount = partenaires.filter(
    (p) => !p.status || p.status === 'approved'
  ).length;
  const publishedParrainagesCount = parrainages.filter(
    (p) => !p.status || p.status === 'approved'
  ).length;

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 text-sm font-bold animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
            Gestion des Partenaires
          </h1>
          <p className="text-text-muted font-medium">
            Ajoutez, modifiez, réorganisez ou masquez les logos des partenaires institutionnels et du haut patronage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              size={18}
            />
            <input
              type="text"
              placeholder="Rechercher un partenaire..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/70 backdrop-blur-md border border-border-subtle rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-main focus:border-primary-500 outline-none transition-all shadow-xs"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setEditingItem({
                isNew: true,
                category: activeTab
              })
            }
            className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all whitespace-nowrap shadow-md shadow-primary-500/20 hover:scale-[1.02] cursor-pointer"
          >
            <Plus size={18} />
            {activeTab === 'parrainages' ? 'Ajouter un parrainage' : 'Ajouter un partenaire'}
          </button>
        </div>
      </div>

      {/* Summary Stats & Category Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard noTilt className="p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
              Partenaires Officiels
            </p>
            <p className="text-2xl font-black text-text-main mt-1">
              {publishedPartenairesCount}{' '}
              <span className="text-xs font-semibold text-text-muted">
                / {partenaires.length} publiés
              </span>
            </p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-primary-500/10 text-primary-500 flex items-center justify-center">
            <Handshake size={22} />
          </div>
        </GlassCard>

        <GlassCard noTilt className="p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
              Haut Patronage
            </p>
            <p className="text-2xl font-black text-text-main mt-1">
              {publishedParrainagesCount}{' '}
              <span className="text-xs font-semibold text-text-muted">
                / {parrainages.length} publiés
              </span>
            </p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
            <Award size={22} />
          </div>
        </GlassCard>

        <GlassCard noTilt className="p-4 sm:p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
              Synchronisation Live
            </p>
            <p className="text-sm font-extrabold text-emerald-600 mt-1.5 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Section #partenaires active
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleRestoreDefaults(activeTab)}
            title="Restaurer la configuration par défaut"
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <RotateCcw size={18} />
          </button>
        </GlassCard>
      </div>

      {/* Category Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-white/70 backdrop-blur-md p-1.5 rounded-2xl border border-border-subtle shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab('partenaires')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'partenaires'
                ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            <Handshake size={17} />
            <span>Partenaires Officiels</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                activeTab === 'partenaires'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {partenaires.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('parrainages')}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'parrainages'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            <Award size={17} />
            <span>Haut Patronage</span>
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                activeTab === 'parrainages'
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {parrainages.length}
            </span>
          </button>
        </div>
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3 text-text-muted">
          <div className="w-10 h-10 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
          <span className="font-medium">Chargement des partenaires...</span>
        </div>
      ) : filteredList.length === 0 ? (
        <GlassCard noTilt className="p-12 text-center flex flex-col items-center">
          <Handshake size={44} className="text-slate-300 mb-3" />
          <h3 className="text-lg font-extrabold text-slate-800 mb-1">
            {searchTerm ? 'Aucun résultat pour cette recherche' : 'Aucun partenaire enregistré'}
          </h3>
          <p className="text-sm text-text-muted mb-6 max-w-md">
            {searchTerm
              ? 'Essayez un autre mot-clé ou effacez le filtre de recherche.'
              : 'Ajoutez un nouveau logo partenaire ou restaurez les partenaires institutionnels par défaut.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setEditingItem({ isNew: true, category: activeTab })}
              className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-md shadow-primary-500/20 cursor-pointer"
            >
              <Plus size={18} />
              Ajouter maintenant
            </button>
            {!searchTerm && (
              <button
                type="button"
                onClick={() => handleRestoreDefaults(activeTab)}
                className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw size={16} />
                Restaurer par défaut
              </button>
            )}
          </div>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filteredList.map((item) => {
            const isPublished = !item.status || item.status === 'approved';
            const fullIndex = activeList.findIndex((entry) => entry.id === item.id);

            return (
              <GlassCard
                key={item.id}
                noTilt
                className={`p-0 overflow-hidden flex flex-col justify-between border transition-all duration-300 hover:shadow-xl ${
                  isPublished
                    ? 'border-slate-200/80 bg-white/95'
                    : 'border-amber-200/90 bg-amber-50/30 opacity-85'
                }`}
              >
                {/* Card Top Metadata */}
                <div className="p-4 pb-3 flex items-center justify-between gap-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 font-black text-xs shrink-0">
                      #{item.order || fullIndex + 1}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-500/10 text-primary-600 font-bold text-[11px] uppercase tracking-wider truncate">
                      {item.tag || 'Partenaire'}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0 ${
                      isPublished
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isPublished ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    {isPublished ? 'Publié' : 'Masqué'}
                  </span>
                </div>

                {/* Center Logo Showcase */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="w-full h-32 rounded-2xl bg-white border border-slate-100 shadow-2xs flex items-center justify-center p-4 mb-4">
                    <PartnerCardLogo item={item} />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-black text-base text-slate-900 leading-snug truncate">
                      {item.shortName || item.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium line-clamp-2 min-h-[2rem]">
                      {item.name}
                    </p>
                    {item.arabicName && (
                      <p className="text-xs font-bold text-slate-700 pt-0.5" dir="rtl">
                        {item.arabicName}
                      </p>
                    )}
                    {item.website ? (
                      <a
                        href={item.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-primary-500 hover:underline pt-1 max-w-full truncate"
                      >
                        <ExternalLink size={12} className="shrink-0" />
                        <span className="truncate">
                          {item.website.replace(/^https?:\/\/(www\.)?/, '')}
                        </span>
                      </a>
                    ) : (
                      <span className="inline-block text-xs text-slate-400 italic pt-1">
                        Aucun site web associé
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="px-4 py-3 bg-slate-50/90 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={fullIndex <= 0}
                      onClick={() => handleMoveOrder(fullIndex, -1, activeList, activeTab)}
                      title="Monter dans l'ordre"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      type="button"
                      disabled={fullIndex < 0 || fullIndex >= activeList.length - 1}
                      onClick={() => handleMoveOrder(fullIndex, 1, activeList, activeTab)}
                      title="Descendre dans l'ordre"
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleVisibility(item, activeTab)}
                      title={isPublished ? 'Masquer sur le site' : 'Publier sur le site'}
                      className={`p-2 rounded-xl transition-colors cursor-pointer ${
                        isPublished
                          ? 'text-slate-500 hover:text-amber-600 hover:bg-amber-50'
                          : 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100'
                      }`}
                    >
                      {isPublished ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingItem({ ...item, category: activeTab })}
                      title="Modifier"
                      className="p-2 rounded-xl text-primary-500 hover:bg-primary-500/10 transition-colors cursor-pointer"
                    >
                      <Edit size={16} />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item, activeTab)}
                      title="Supprimer"
                      className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {editingItem && (
        <EditPartenaireModal
          partenaire={editingItem}
          initialCategory={editingItem.category || activeTab}
          nextOrder={
            (editingItem.category || activeTab) === 'parrainages'
              ? parrainages.length + 1
              : partenaires.length + 1
          }
          onClose={() => setEditingItem(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
