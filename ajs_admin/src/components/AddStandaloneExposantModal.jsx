import React, { useState, useRef } from 'react';
import {
  X,
  Upload,
  Building2,
  QrCode,
  Download,
  FileDown,
  Loader2,
  Check,
  AlertCircle,
  Link as LinkIcon,
  KeyRound,
  RefreshCw,
} from 'lucide-react';
import { uploadToCloudinary } from '../utils/cloudinary';
import {
  SUBMIT_BASE_URL,
  provisionExposantAccount,
  slugifyCompany,
  suggestUsername,
  generateStrongPassword,
  normalizeUsername,
  buildCredentialsShareText,
} from '../utils/submitProvisioner';
import { generateQrCardDataUrl, downloadQrPng, downloadQrPdf } from '../utils/qrCardGenerator';

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AddStandaloneExposantModal({ onClose }) {
  const fileInputRef = useRef(null);
  const [mode, setMode] = useState('static'); // 'static' | 'account'
  const [companyName, setCompanyName] = useState('');
  const [sector, setSector] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [slug, setSlug] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(generateStrongPassword(10));

  const [showCenterLogo, setShowCenterLogo] = useState(true);
  const [format, setFormat] = useState('poster');
  const [previewUrl, setPreviewUrl] = useState('');
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedVault, setSavedVault] = useState(null);

  const resolvedSlug = slugifyCompany(slug || companyName || 'exposant');
  const targetQrUrl = customUrl.trim() || `${SUBMIT_BASE_URL}/scan/${resolvedSlug}`;

  const handleNameChange = (val) => {
    setCompanyName(val);
    if (!slug) {
      // Keep slug synced visually via resolvedSlug
    }
    if (!username && val.trim().length >= 3) {
      setUsername(suggestUsername(val));
    }
  };

  const handleLogoFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Veuillez sélectionner une image (PNG, JPG, WEBP...).');
      return;
    }
    setError('');
    setUploadingLogo(true);
    try {
      const uploaded = await uploadToCloudinary(file, 'ajs/exposants');
      setLogoUrl(typeof uploaded === 'string' ? uploaded : uploaded?.secure_url || uploaded?.url || '');
    } catch {
      try {
        const dataUrl = await fileToDataUrl(file);
        setLogoUrl(dataUrl);
      } catch {
        setError("Impossible de charger l'image du logo.");
      }
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleGenerateStaticPreview = async () => {
    if (!companyName.trim()) {
      setError("Veuillez saisir le nom de l'exposant.");
      return;
    }
    setError('');
    setGenerating(true);
    try {
      const dataUrl = await generateQrCardDataUrl({
        qrUrl: targetQrUrl,
        companyName: companyName.trim(),
        logoUrl,
        slug: resolvedSlug,
        format,
        showCenterLogo,
      });
      setPreviewUrl(dataUrl);
    } catch (err) {
      console.error(err);
      setError('Erreur lors de la génération du code QR.');
    } finally {
      setGenerating(false);
    }
  };

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    if (!companyName.trim()) {
      setError("Veuillez saisir le nom de l'exposant.");
      return;
    }
    setError('');
    setSaving(true);
    try {
      const customId = `manual_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const record = await provisionExposantAccount(
        {
          id: customId,
          collection: 'Exposant',
          denomination: companyName.trim(),
          secteur_activite: sector.trim(),
          logo: logoUrl,
          website: customUrl.trim(),
        },
        {
          username: normalizeUsername(username || suggestUsername(companyName, customId)),
          password: password.trim(),
          slug: resolvedSlug,
          active: true,
        }
      );
      setSavedVault(record);
      const dataUrl = await generateQrCardDataUrl({
        qrUrl: record.qrUrl,
        companyName: record.companyName,
        logoUrl: record.logo,
        slug: record.slug,
        format,
        showCenterLogo,
      });
      setPreviewUrl(dataUrl);
    } catch (err) {
      console.error(err);
      setError(err.message || "Erreur lors de la création de l'accès exposant.");
    } finally {
      setSaving(false);
    }
  };

  const qrOptions = {
    qrUrl: savedVault?.qrUrl || targetQrUrl,
    companyName: savedVault?.companyName || companyName.trim() || 'Exposant',
    logoUrl: savedVault?.logo || logoUrl,
    slug: savedVault?.slug || resolvedSlug,
    format,
    showCenterLogo,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-ajs-navy/10 text-ajs-navy flex items-center justify-center shrink-0">
              <QrCode size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-slate-900 truncate">
                Ajouter un Exposant &amp; Générer Code QR
              </h3>
              <p className="text-xs font-medium text-slate-500 truncate">
                Importez un nouveau logo pour un exposant absent de la liste principale.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Form */}
          <div className="space-y-4">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl w-full">
              <button
                type="button"
                onClick={() => {
                  setMode('static');
                  setError('');
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-extrabold transition-all ${
                  mode === 'static' ? 'bg-white text-ajs-navy shadow-xs' : 'text-slate-600'
                }`}
              >
                Code QR Statique (rapide)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('account');
                  setError('');
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-extrabold transition-all ${
                  mode === 'account' ? 'bg-white text-ajs-navy shadow-xs' : 'text-slate-600'
                }`}
              >
                Avec compte Submit (CV)
              </button>
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-xs font-semibold">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Logo Uploader */}
            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                Logo de l&apos;exposant
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => handleLogoFile(e.target.files?.[0])}
              />
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-200 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                  {logoUrl ? (
                    <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <Building2 size={24} className="text-slate-400" />
                  )}
                </div>
                <div className="flex-1 space-y-1.5">
                  <button
                    type="button"
                    disabled={uploadingLogo}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors"
                  >
                    {uploadingLogo ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
                    {uploadingLogo ? 'Import du logo...' : 'Importer un logo (PNG / JPG)'}
                  </button>
                  <input
                    type="url"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="Ou coller une URL de logo..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                Nom de l&apos;exposant *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Ex. Sonatrach, Mobilis, Startup X..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Secteur (optionnel)
                </label>
                <input
                  type="text"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  placeholder="Ex. Énergie, Télécom..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Slug QR
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                  placeholder={resolvedSlug}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                />
              </div>
            </div>

            {mode === 'static' ? (
              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1.5">
                  <LinkIcon size={13} />
                  URL cible du Code QR (optionnel)
                </label>
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder={`${SUBMIT_BASE_URL}/scan/${resolvedSlug}`}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Laissez vide pour pointer vers la page de dépôt CV de cet exposant.
                </p>
              </div>
            ) : (
              <div className="space-y-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
                <p className="text-xs font-extrabold text-ajs-navy flex items-center gap-1.5">
                  <KeyRound size={14} />
                  Identifiants de connexion exposant
                </p>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(normalizeUsername(e.target.value))}
                  placeholder="Nom d'utilisateur (ex: startup.x)"
                  className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-mono font-bold"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de passe (min 6 car.)"
                    className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-sm font-mono font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setPassword(generateStrongPassword(10))}
                    className="px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold inline-flex items-center gap-1"
                  >
                    <RefreshCw size={13} />
                    Générer
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFormat('poster')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    format === 'poster' ? 'bg-white text-ajs-navy shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Affiche
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('square')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    format === 'square' ? 'bg-white text-ajs-navy shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Carré
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showCenterLogo}
                  onChange={(e) => setShowCenterLogo(e.target.checked)}
                  className="w-4 h-4 accent-ajs-navy"
                />
                Logo au centre du QR
              </label>
            </div>

            {mode === 'static' ? (
              <button
                type="button"
                disabled={generating || uploadingLogo}
                onClick={handleGenerateStaticPreview}
                className="w-full inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-extrabold py-3 rounded-xl text-sm shadow-sm disabled:opacity-60"
              >
                {generating ? <Loader2 size={17} className="animate-spin" /> : <QrCode size={17} />}
                Générer l&apos;aperçu QR
              </button>
            ) : (
              <button
                type="button"
                disabled={saving || uploadingLogo}
                onClick={handleCreateAccount}
                className="w-full inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-extrabold py-3 rounded-xl text-sm shadow-sm disabled:opacity-60"
              >
                {saving ? <Loader2 size={17} className="animate-spin" /> : <KeyRound size={17} />}
                {savedVault ? 'Mettre à jour & Régénérer' : 'Enregistrer & Générer Code QR'}
              </button>
            )}

            {savedVault && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-800 space-y-2">
                <p className="font-bold flex items-center gap-1.5">
                  <Check size={15} />
                  Exposant ajouté dans Submit avec succès !
                </p>
                <pre className="bg-white/80 rounded-lg p-2 font-mono text-[11px] whitespace-pre-wrap">
                  {buildCredentialsShareText(savedVault)}
                </pre>
              </div>
            )}
          </div>

          {/* Right: Preview & Download */}
          <div className="flex flex-col gap-3">
            <div className="flex-1 bg-slate-100 rounded-2xl border border-slate-200/80 p-4 flex items-center justify-center min-h-[340px]">
              {generating || saving ? (
                <div className="flex flex-col items-center gap-2 text-slate-500">
                  <Loader2 size={28} className="animate-spin text-ajs-navy" />
                  <span className="text-xs font-bold">Génération haute résolution...</span>
                </div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Aperçu QR"
                  className="max-h-[420px] w-auto rounded-xl shadow-lg object-contain"
                />
              ) : (
                <div className="text-center text-slate-400 space-y-2 px-4">
                  <QrCode size={42} className="mx-auto opacity-40" />
                  <p className="text-xs font-bold">
                    Importez le logo, saisissez le nom puis cliquez sur &quot;Générer l&apos;aperçu QR&quot;.
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={!companyName.trim() || uploadingLogo}
                onClick={() => downloadQrPng(qrOptions)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm disabled:opacity-50"
              >
                <Download size={16} />
                PNG (HD)
              </button>
              <button
                type="button"
                disabled={!companyName.trim() || uploadingLogo}
                onClick={() => downloadQrPdf(qrOptions)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-teal hover:bg-ajs-teal-dark text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm disabled:opacity-50"
              >
                <FileDown size={16} />
                PDF (A4)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
