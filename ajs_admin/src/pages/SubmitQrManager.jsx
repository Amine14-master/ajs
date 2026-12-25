import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ref, onValue, remove } from 'firebase/database';
import {
  QrCode,
  KeyRound,
  Search,
  Building2,
  FileText,
  Copy,
  Check,
  Eye,
  EyeOff,
  Wand2,
  Loader2,
  Power,
  RefreshCw,
  ExternalLink,
  Download,
  DownloadCloud,
  Trash2,
  X,
  Plus,
} from 'lucide-react';
import { db } from '../firebase';
import GlassCard from '../components/GlassCard';
import SubmitQrPreviewModal from '../components/SubmitQrPreviewModal';
import SubmitCredentialsModal from '../components/SubmitCredentialsModal';
import AddStandaloneExposantModal from '../components/AddStandaloneExposantModal';
import {
  SUBMIT_BASE_URL,
  extractCompanyMeta,
  provisionExposantAccount,
  suggestUsername,
  generateStrongPassword,
  toggleExposantActive,
  buildCredentialsShareText,
  syncExposantProfileToSubmit,
  deleteCvFileOnServer,
} from '../utils/submitProvisioner';

const STATUS_LABEL = {
  new: 'Nouveau',
  reviewed: 'Consulté',
  shortlisted: 'Retenu',
  rejected: 'Écarté',
};

function csvEscape(value) {
  return `"${String(value ?? '').replace(/"/g, '""')}"`;
}

export default function SubmitQrManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const focusExposantId = searchParams.get('exposant') || '';

  const [companies, setCompanies] = useState([]);
  const [vaultMap, setVaultMap] = useState({});
  const [cvMap, setCvMap] = useState({});
  const [loading, setLoading] = useState(true);

  const [activeView, setActiveView] = useState('qr'); // 'qr' | 'cvs'
  const [collectionFilter, setCollectionFilter] = useState('Tous');
  const [qrStatusFilter, setQrStatusFilter] = useState('home');
  const [cvStatusFilter, setCvStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cvExposantFilter, setCvExposantFilter] = useState('all');
  const [revealedIds, setRevealedIds] = useState({});
  const [copiedId, setCopiedId] = useState('');

  const [credentialsTarget, setCredentialsTarget] = useState(null);
  const [qrTarget, setQrTarget] = useState(null);
  const [previewCv, setPreviewCv] = useState(null);
  const [bulkProgress, setBulkProgress] = useState(null);
  const [standaloneModalOpen, setStandaloneModalOpen] = useState(false);

  useEffect(() => {
    let exhList = [];
    let spoList = [];
    const combine = () => {
      const merged = [...exhList, ...spoList].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setCompanies(merged);
      setLoading(false);
    };

    const u1 = onValue(ref(db, 'exhibitors'), (snap) => {
      const list = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key, collection: 'Exposant', ...child.val() });
        });
      }
      exhList = list;
      combine();
    });

    const u2 = onValue(ref(db, 'sponsors'), (snap) => {
      const list = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key, collection: 'Sponsor', ...child.val() });
        });
      }
      spoList = list;
      combine();
    });

    const u3 = onValue(ref(db, 'submit_admin_vault'), (snap) => {
      setVaultMap(snap.exists() ? snap.val() : {});
    });

    const u4 = onValue(ref(db, 'submit_cvs'), (snap) => {
      setCvMap(snap.exists() ? snap.val() : {});
    });

    return () => {
      u1();
      u2();
      u3();
      u4();
    };
  }, []);

  useEffect(() => {
    if (!focusExposantId || companies.length === 0) return;
    const match = companies.find((c) => c.id === focusExposantId);
    if (match) {
      setCollectionFilter(match.collection);
      setSearchTerm(match.denomination || match.companyName || '');
    }
  }, [focusExposantId, companies]);

  const flatCvs = useMemo(() => {
    const rows = [];
    Object.entries(cvMap).forEach(([expId, items]) => {
      if (!items || typeof items !== 'object') return;
      Object.entries(items).forEach(([cvId, val]) => {
        if (val) rows.push({ id: cvId, exposantId: expId, ...val });
      });
    });
    rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return rows;
  }, [cvMap]);

  const cvCountByExposant = useMemo(() => {
    const counts = {};
    Object.entries(cvMap).forEach(([expId, items]) => {
      counts[expId] = items && typeof items === 'object' ? Object.keys(items).length : 0;
    });
    return counts;
  }, [cvMap]);

  const isOnHomePage = (c) => {
    const isApproved = c.status === 'approved' || c.status === 'accepted';
    const hasLogo = Boolean(String(c.logo || c.logo_url || '').trim());
    return isApproved && hasLogo;
  };

  const approvedMissing = useMemo(
    () =>
      companies.filter(
        (c) =>
          (c.collection === 'Exposant' || c.collection === 'Sponsor') &&
          isOnHomePage(c) &&
          !vaultMap[c.id]
      ),
    [companies, vaultMap]
  );

  const activeQrCount = useMemo(
    () => Object.values(vaultMap).filter((v) => v && v.active !== false).length,
    [vaultMap]
  );

  const filteredCompanies = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const existingIds = new Set(companies.map((c) => c.id));
    const standalone = Object.values(vaultMap)
      .filter((v) => v && v.exposantId && !existingIds.has(v.exposantId))
      .map((v) => ({
        id: v.exposantId,
        collection: v.collection || 'Exposant',
        denomination: v.companyName,
        secteur_activite: v.sector || '',
        logo: v.logo || '',
        website: v.website || '',
        status: 'approved',
        createdAt: v.createdAt || 0,
      }));
    const allList = [...standalone, ...companies];
    return allList.filter((c) => {
      const meta = extractCompanyMeta(c);
      const vault = vaultMap[c.id];
      const matchCol = collectionFilter === 'Tous' || c.collection === collectionFilter;
      const matchQrStatus =
        qrStatusFilter === 'all' ||
        (qrStatusFilter === 'home' && (Boolean(vault) || isOnHomePage(c))) ||
        (qrStatusFilter === 'approved' && (c.status === 'approved' || c.status === 'accepted')) ||
        (qrStatusFilter === 'configured' && Boolean(vault)) ||
        (qrStatusFilter === 'missing' && !vault);
      const matchSearch =
        !q ||
        meta.companyName.toLowerCase().includes(q) ||
        meta.sector.toLowerCase().includes(q) ||
        (vault?.username || '').toLowerCase().includes(q);
      return matchCol && matchQrStatus && matchSearch;
    });
  }, [companies, vaultMap, collectionFilter, qrStatusFilter, searchTerm]);

  const filteredCvs = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return flatCvs.filter((cv) => {
      const matchExp = cvExposantFilter === 'all' || cv.exposantId === cvExposantFilter;
      const matchStatus = cvStatusFilter === 'all' || (cv.status || 'new') === cvStatusFilter;
      const matchSearch =
        !q ||
        String(cv.visitorName || '').toLowerCase().includes(q) ||
        String(cv.visitorEmail || '').toLowerCase().includes(q) ||
        String(cv.companyName || '').toLowerCase().includes(q) ||
        String(cv.specialty || '').toLowerCase().includes(q);
      return matchExp && matchStatus && matchSearch;
    });
  }, [flatCvs, cvExposantFilter, cvStatusFilter, searchTerm]);

  const handleExportCsv = () => {
    const headers = [
      'Exposant',
      'Candidat',
      'Email',
      'Téléphone',
      'Spécialité',
      'Expérience',
      'Statut',
      'Date',
      'Lien PDF',
    ];
    const rows = filteredCvs.map((cv) => [
      csvEscape(cv.companyName || vaultMap[cv.exposantId]?.companyName || cv.exposantId),
      csvEscape(cv.visitorName),
      csvEscape(cv.visitorEmail),
      csvEscape(cv.visitorPhone),
      csvEscape(cv.specialty),
      csvEscape(cv.experienceLevel),
      csvEscape(STATUS_LABEL[cv.status || 'new'] || 'Nouveau'),
      csvEscape(cv.createdAt ? new Date(cv.createdAt).toLocaleString('fr-FR') : ''),
      csvEscape(cv.cvUrl),
    ]);
    const csv = '\uFEFF' + [headers.map(csvEscape).join(';'), ...rows.map((r) => r.join(';'))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'AJS_Submit_CVs.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBulkGenerate = async () => {
    if (approvedMissing.length === 0) return;
    if (
      !window.confirm(
        `Créer les identifiants (username/mot de passe) et les codes QR pour ${approvedMissing.length} exposant(s) accepté(s) ?`
      )
    ) {
      return;
    }

    setBulkProgress({ done: 0, total: approvedMissing.length });
    const existingUsernames = new Set(Object.values(vaultMap).map((v) => v?.username));
    let done = 0;

    for (const company of approvedMissing) {
      try {
        const meta = extractCompanyMeta(company);
        let username = suggestUsername(meta.companyName, company.id);
        if (existingUsernames.has(username)) {
          username = `${username.slice(0, 18)}.${String(company.id).slice(-4).toLowerCase()}`;
        }
        existingUsernames.add(username);
        await provisionExposantAccount(company, {
          username,
          password: generateStrongPassword(10),
          active: true,
        });
      } catch (err) {
        console.error('Bulk provision error:', company.id, err);
      } finally {
        done += 1;
        setBulkProgress({ done, total: approvedMissing.length });
      }
    }

    setTimeout(() => setBulkProgress(null), 2000);
  };

  const handleCopyCredentials = async (vault) => {
    try {
      await navigator.clipboard.writeText(buildCredentialsShareText(vault));
      setCopiedId(vault.exposantId);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // ignore
    }
  };

  const handleDeleteCv = async (cv) => {
    if (!window.confirm(`Supprimer le CV de "${cv.visitorName}" ?`)) return;
    try {
      await remove(ref(db, `submit_cvs/${cv.exposantId}/${cv.id}`));
      await deleteCvFileOnServer(cv.fileName);
    } catch (err) {
      console.error('Delete CV failed:', err);
      alert('Erreur lors de la suppression.');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-[#123f78] via-primary-500 to-accent-orange w-fit">
            Submit — Codes QR &amp; CV Exposants
          </h1>
          <p className="text-text-muted font-medium">
            Créez les identifiants (username &amp; mot de passe) et téléchargez les codes QR avec logo pour chaque exposant.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setStandaloneModalOpen(true)}
            className="bg-ajs-navy hover:bg-ajs-navy-dark text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm"
          >
            <Plus size={17} />
            Nouveau logo / QR statique
          </button>
          {approvedMissing.length > 0 && (
            <button
              onClick={handleBulkGenerate}
              disabled={Boolean(bulkProgress)}
              className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm disabled:opacity-60"
            >
              {bulkProgress ? <Loader2 size={17} className="animate-spin" /> : <Wand2 size={17} />}
              {bulkProgress
                ? `${bulkProgress.done}/${bulkProgress.total}...`
                : `Générer QR accueil (${approvedMissing.length})`}
            </button>
          )}
          <a
            href={SUBMIT_BASE_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-white border border-border-subtle hover:bg-slate-50 text-text-main px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm"
          >
            <ExternalLink size={16} className="text-ajs-teal-dark" />
            Ouvrir submit.ajs
          </a>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard noTilt className="p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-text-muted">Entreprises</p>
          <p className="text-3xl font-black text-ajs-navy mt-1">{companies.length}</p>
        </GlassCard>
        <GlassCard noTilt className="p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-text-muted">QR Actifs</p>
          <p className="text-3xl font-black text-ajs-teal-dark mt-1">{activeQrCount}</p>
        </GlassCard>
        <GlassCard noTilt className="p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-text-muted">CVs reçus</p>
          <p className="text-3xl font-black text-primary-500 mt-1">{flatCvs.length}</p>
        </GlassCard>
        <GlassCard noTilt className="p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-text-muted">Sans accès QR</p>
          <p className="text-3xl font-black text-accent-orange mt-1">
            {companies.filter((c) => c.collection === 'Exposant' && !vaultMap[c.id]).length}
          </p>
        </GlassCard>
      </div>

      {/* View Switch & Search */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex bg-white p-1 rounded-xl border border-border-subtle">
            <button
              onClick={() => setActiveView('qr')}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-all ${activeView === 'qr' ? 'bg-ajs-navy text-white shadow-sm' : 'text-text-muted hover:text-text-main'
                }`}
            >
              <QrCode size={16} />
              Codes QR &amp; Accès
            </button>
            <button
              onClick={() => setActiveView('cvs')}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 transition-all ${activeView === 'cvs' ? 'bg-ajs-navy text-white shadow-sm' : 'text-text-muted hover:text-text-main'
                }`}
            >
              <FileText size={16} />
              CVs reçus ({flatCvs.length})
            </button>
          </div>

          {activeView === 'qr' && (
            <>
              <div className="inline-flex bg-white/70 p-1 rounded-xl border border-border-subtle">
                {['Exposant', 'Sponsor', 'Tous'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setCollectionFilter(tab);
                      if (focusExposantId) setSearchParams({});
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all ${collectionFilter === tab ? 'bg-slate-900 text-white' : 'text-text-muted'
                      }`}
                  >
                    {tab === 'Tous' ? 'Tous' : `${tab}s`}
                  </button>
                ))}
              </div>
              <select
                value={qrStatusFilter}
                onChange={(e) => setQrStatusFilter(e.target.value)}
                className="bg-white border border-border-subtle rounded-xl px-3.5 py-2 text-xs font-bold text-text-main"
              >
                <option value="home">Page d&apos;accueil (avec logo)</option>
                <option value="all">Tous statuts</option>
                <option value="approved">Acceptés uniquement</option>
                <option value="configured">Compte QR créé</option>
                <option value="missing">Sans compte QR</option>
              </select>
            </>
          )}

          {activeView === 'cvs' && (
            <>
              <select
                value={cvExposantFilter}
                onChange={(e) => setCvExposantFilter(e.target.value)}
                className="bg-white border border-border-subtle rounded-xl px-3.5 py-2 text-xs font-bold text-text-main"
              >
                <option value="all">Tous les exposants</option>
                {Object.values(vaultMap).map((v) => (
                  <option key={v.exposantId} value={v.exposantId}>
                    {v.companyName}
                  </option>
                ))}
              </select>
              <select
                value={cvStatusFilter}
                onChange={(e) => setCvStatusFilter(e.target.value)}
                className="bg-white border border-border-subtle rounded-xl px-3.5 py-2 text-xs font-bold text-text-main"
              >
                <option value="all">Tous statuts</option>
                <option value="new">Nouveau</option>
                <option value="reviewed">Consulté</option>
                <option value="shortlisted">Retenu</option>
                <option value="rejected">Écarté</option>
              </select>
              <button
                onClick={handleExportCsv}
                disabled={filteredCvs.length === 0}
                className="inline-flex items-center gap-1.5 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-bold px-3.5 py-2 rounded-xl text-xs disabled:opacity-50"
              >
                <DownloadCloud size={15} />
                Exporter CSV
              </button>
            </>
          )}
        </div>

        <div className="relative w-full md:w-72">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher..."
            className="w-full bg-white border border-border-subtle rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium outline-none focus:border-primary-500"
          />
        </div>
      </div>

      {/* Main Content */}
      <GlassCard noTilt className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          {activeView === 'qr' ? (
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200/70">
                <tr>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Entreprise</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Statut QR</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Identifiants (Exposant)</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted text-center">CVs</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-text-muted">
                      <Loader2 size={24} className="animate-spin mx-auto text-primary-500 mb-2" />
                      Chargement...
                    </td>
                  </tr>
                ) : filteredCompanies.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-text-muted">
                      Aucune entreprise trouvée.
                    </td>
                  </tr>
                ) : (
                  filteredCompanies.map((company) => {
                    const meta = extractCompanyMeta(company);
                    const vault = vaultMap[company.id];
                    const cvCount = cvCountByExposant[company.id] || 0;
                    const revealed = Boolean(revealedIds[company.id]);
                    const isActive = vault ? vault.active !== false : false;

                    return (
                      <tr
                        key={company.id}
                        className={`hover:bg-slate-50/80 transition-colors ${focusExposantId === company.id ? 'bg-sky-50/70' : ''
                          }`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                              {meta.logo ? (
                                <img src={meta.logo} alt={meta.companyName} className="w-full h-full object-contain" />
                              ) : (
                                <Building2 size={18} className="text-slate-400" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-bold text-text-main truncate max-w-[230px]">
                                {meta.companyName}
                              </p>
                              <p className="text-xs text-text-muted truncate max-w-[230px]">
                                {meta.sector || company.collection}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          {vault ? (
                            <span
                              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold border ${isActive
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border-rose-200'
                                }`}
                            >
                              {isActive ? 'QR Actif' : 'Désactivé'}
                            </span>
                          ) : (
                            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500">
                              Non créé
                            </span>
                          )}
                        </td>
                        <td className="p-4">
                          {vault ? (
                            <div className="space-y-1 text-xs">
                              <div className="flex items-center gap-1.5">
                                <span className="text-slate-400 font-semibold">User:</span>
                                <code className="font-mono font-bold text-ajs-navy bg-slate-100 px-1.5 py-0.5 rounded">
                                  {vault.username}
                                </code>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-slate-400 font-semibold">Pass:</span>
                                <code className="font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                                  {revealed ? vault.passwordDisplay : '••••••••'}
                                </code>
                                <button
                                  onClick={() =>
                                    setRevealedIds((prev) => ({
                                      ...prev,
                                      [company.id]: !prev[company.id],
                                    }))
                                  }
                                  className="text-slate-400 hover:text-slate-700"
                                >
                                  {revealed ? <EyeOff size={13} /> : <Eye size={13} />}
                                </button>
                                <button
                                  onClick={() => handleCopyCredentials(vault)}
                                  className="text-slate-400 hover:text-ajs-navy"
                                  title="Copier le message complet"
                                >
                                  {copiedId === company.id ? (
                                    <Check size={13} className="text-emerald-600" />
                                  ) : (
                                    <Copy size={13} />
                                  )}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setCredentialsTarget({ company, vault: null })}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-500 text-xs font-bold hover:bg-primary-500/20"
                            >
                              <KeyRound size={14} />
                              Créer accès &amp; QR
                            </button>
                          )}
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => {
                              setCvExposantFilter(company.id);
                              setActiveView('cvs');
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold border ${cvCount > 0
                              ? 'bg-sky-50 text-sky-700 border-sky-200'
                              : 'bg-slate-50 text-slate-400 border-slate-200'
                              }`}
                          >
                            <FileText size={12} />
                            {cvCount}
                          </button>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-end gap-1.5">
                            {vault ? (
                              <>
                                <button
                                  onClick={() => setQrTarget(vault)}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ajs-navy text-white text-xs font-bold hover:bg-ajs-navy-dark"
                                >
                                  <QrCode size={14} />
                                  Code QR
                                </button>
                                <button
                                  onClick={() => setCredentialsTarget({ company, vault })}
                                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700"
                                  title="Modifier identifiants"
                                >
                                  <KeyRound size={15} />
                                </button>
                                <button
                                  onClick={() => syncExposantProfileToSubmit(company, vault)}
                                  className="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-slate-600"
                                  title="Resynchroniser logo"
                                >
                                  <RefreshCw size={15} />
                                </button>
                                <button
                                  onClick={() => toggleExposantActive(vault, !isActive)}
                                  className={`p-2 rounded-xl ${isActive
                                    ? 'bg-emerald-50 text-emerald-600 hover:bg-rose-50 hover:text-rose-600'
                                    : 'bg-rose-50 text-rose-600 hover:bg-emerald-50 hover:text-emerald-600'
                                    }`}
                                  title={isActive ? 'Désactiver' : 'Activer'}
                                >
                                  <Power size={15} />
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => setCredentialsTarget({ company, vault: null })}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-ajs-teal text-white text-xs font-bold hover:bg-ajs-teal-dark"
                              >
                                <QrCode size={14} />
                                Configurer
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200/70">
                <tr>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Candidat</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Exposant</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Contact</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Date</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted">Statut</th>
                  <th className="p-4 text-xs font-extrabold uppercase tracking-wider text-text-muted text-right">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCvs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-text-muted">
                      Aucun CV trouvé.
                    </td>
                  </tr>
                ) : (
                  filteredCvs.map((cv) => (
                    <tr key={`${cv.exposantId}_${cv.id}`} className="hover:bg-slate-50/70">
                      <td className="p-4">
                        <p className="font-bold text-text-main">{cv.visitorName}</p>
                        <p className="text-xs text-text-muted">{cv.specialty || cv.experienceLevel || '—'}</p>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-ajs-navy text-xs font-bold">
                          {cv.companyName || vaultMap[cv.exposantId]?.companyName || cv.exposantId}
                        </span>
                      </td>
                      <td className="p-4 text-xs">
                        <p className="font-semibold text-slate-800">{cv.visitorEmail}</p>
                        <p className="text-slate-500">{cv.visitorPhone}</p>
                      </td>
                      <td className="p-4 text-xs text-slate-500 whitespace-nowrap">
                        {cv.createdAt
                          ? new Date(cv.createdAt).toLocaleString('fr-FR', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })
                          : '—'}
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                          {STATUS_LABEL[cv.status || 'new'] || 'Nouveau'}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setPreviewCv(cv)}
                            className="p-2 rounded-xl bg-ajs-navy/10 text-ajs-navy hover:bg-ajs-navy hover:text-white"
                          >
                            <Eye size={15} />
                          </button>
                          <a
                            href={cv.cvUrl}
                            target="_blank"
                            rel="noreferrer"
                            download
                            className="p-2 rounded-xl bg-ajs-teal/15 text-ajs-teal-dark hover:bg-ajs-teal hover:text-white"
                          >
                            <Download size={15} />
                          </a>
                          <button
                            onClick={() => handleDeleteCv(cv)}
                            className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </GlassCard>

      {credentialsTarget && (
        <SubmitCredentialsModal
          company={credentialsTarget.company}
          existingVault={credentialsTarget.vault}
          onClose={() => setCredentialsTarget(null)}
        />
      )}

      {qrTarget && <SubmitQrPreviewModal item={qrTarget} onClose={() => setQrTarget(null)} />}

      {standaloneModalOpen && (
        <AddStandaloneExposantModal onClose={() => setStandaloneModalOpen(false)} />
      )}

      {previewCv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/75 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-4xl h-[90dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="min-w-0">
                <h3 className="font-extrabold text-slate-900 truncate">{previewCv.visitorName}</h3>
                <p className="text-xs text-slate-500 truncate">
                  {previewCv.companyName} • {previewCv.visitorEmail}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewCv.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="inline-flex items-center gap-1.5 bg-ajs-navy text-white text-xs font-bold px-3.5 py-2 rounded-xl"
                >
                  <Download size={14} />
                  Télécharger
                </a>
                <button
                  onClick={() => setPreviewCv(null)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-200/70"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <iframe
              src={previewCv.cvUrl}
              title={`CV ${previewCv.visitorName}`}
              className="flex-1 w-full border-0 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
