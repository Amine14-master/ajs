import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Save,
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  Trash2,
  Handshake,
  Award,
  Loader2,
  Sparkles,
  CheckCircle2,
  EyeOff,
  Globe
} from 'lucide-react';
import { uploadToCloudinary } from '../utils/cloudinary';

const compressImage = (file, maxWidth = 800, maxHeight = 800, quality = 0.88) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mimeType, quality));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

const PARTNER_TAG_PRESETS = [
  'Partenaire Institutionnel',
  'Partenaire Stratégique',
  'Chambre Internationale',
  'Partenaire Emploi & RH',
  'Fondation Internationale',
  'Partenaire Média',
  'Partenaire Académique'
];

const PATRONAGE_TAG_PRESETS = [
  'Haut Patronage',
  'Parrainage Officiel',
  'Partenaire Gouvernemental'
];

export default function EditPartenaireModal({
  partenaire,
  initialCategory = 'partenaires',
  nextOrder = 1,
  onClose,
  onSave
}) {
  const isEditing = Boolean(partenaire && !partenaire.isNew);
  const [category, setCategory] = useState(
    partenaire?.category || initialCategory || 'partenaires'
  );

  const [formData, setFormData] = useState({
    shortName: partenaire?.shortName || '',
    name: partenaire?.name || '',
    arabicName: partenaire?.arabicName || '',
    tag:
      partenaire?.tag ||
      ((partenaire?.category || initialCategory) === 'parrainages'
        ? 'Haut Patronage'
        : 'Partenaire Institutionnel'),
    website: partenaire?.website || '',
    logo: partenaire?.logo || partenaire?.fallbackLogo || '',
    fallbackLogo: partenaire?.fallbackLogo || '',
    order: partenaire?.order ?? nextOrder,
    status: partenaire?.status === 'pending' ? 'pending' : 'approved'
  });

  const [logoPreview, setLogoPreview] = useState(
    partenaire?.logo || partenaire?.fallbackLogo || ''
  );
  const [previewError, setPreviewError] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(
    Boolean(partenaire?.logo && partenaire.logo.includes('cloudinary'))
  );
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.body.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('ajs:hide-sidebar'));

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isUploadingLogo && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('ajs:restore-sidebar'));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, isUploadingLogo, loading]);

  const handleCategorySwitch = (newCategory) => {
    setCategory(newCategory);
    if (!isEditing) {
      setFormData((prev) => ({
        ...prev,
        tag:
          newCategory === 'parrainages'
            ? 'Haut Patronage'
            : prev.tag === 'Haut Patronage'
              ? 'Partenaire Institutionnel'
              : prev.tag
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'order' ? (value === '' ? '' : Number(value)) : value
    }));
  };

  const handleLogoUrlChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({ ...prev, logo: val }));
    setLogoPreview(val);
    setPreviewError(false);
    setUploadSuccess(val.includes('cloudinary'));
    setUploadError('');
  };

  const handleProcessAndUploadLogo = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Veuillez sélectionner un fichier image valide (PNG, JPG, SVG, WebP).');
      return;
    }

    const localPreviewUrl = URL.createObjectURL(file);
    setLogoPreview(localPreviewUrl);
    setPreviewError(false);
    setIsUploadingLogo(true);
    setUploadError('');
    setUploadSuccess(false);

    try {
      const folder = category === 'parrainages' ? 'ajs/parrainage' : 'ajs/partenaires';
      const result = await uploadToCloudinary(file, folder);
      const secureUrl = result.secure_url || result.url;
      setFormData((prev) => ({ ...prev, logo: secureUrl }));
      setLogoPreview(secureUrl);
      setUploadSuccess(true);
    } catch (err) {
      console.warn('Cloudinary direct upload failed, attempting compressed fallback:', err);
      try {
        const compressedBase64 = await compressImage(file);
        setFormData((prev) => ({ ...prev, logo: compressedBase64 }));
        setLogoPreview(compressedBase64);
        setUploadSuccess(true);
      } catch {
        setUploadError("Erreur lors de l'envoi de l'image. Veuillez réessayer.");
      }
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      handleProcessAndUploadLogo(file);
    }
    if (e.target) e.target.value = '';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleProcessAndUploadLogo(file);
    }
  };

  const handleRemoveLogo = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFormData((prev) => ({ ...prev, logo: '', fallbackLogo: '' }));
    setLogoPreview('');
    setPreviewError(false);
    setUploadSuccess(false);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isUploadingLogo) return;

    const trimmedShort = formData.shortName.trim();
    const trimmedName = formData.name.trim();
    if (!trimmedShort && !trimmedName) {
      setUploadError('Veuillez renseigner le nom du partenaire.');
      return;
    }

    let normalizedWebsite = formData.website.trim();
    if (normalizedWebsite && !/^https?:\/\//i.test(normalizedWebsite)) {
      normalizedWebsite = `https://${normalizedWebsite}`;
    }

    setLoading(true);
    try {
      const payload = {
        shortName: trimmedShort || trimmedName,
        name: trimmedName || trimmedShort,
        arabicName: formData.arabicName.trim(),
        tag:
          formData.tag.trim() ||
          (category === 'parrainages' ? 'Haut Patronage' : 'Partenaire Officiel'),
        website: normalizedWebsite,
        logo: formData.logo.trim(),
        fallbackLogo: formData.fallbackLogo || (formData.logo.startsWith('/assets/') ? formData.logo.trim() : ''),
        order: Number(formData.order) || nextOrder,
        status: formData.status || 'approved',
        type: category === 'parrainages' ? 'parrainage' : 'partenaire',
        updatedAt: Date.now()
      };

      await onSave(isEditing ? partenaire.id : null, category, payload);
    } catch (error) {
      console.error('Error saving partenaire:', error);
      setUploadError("Une erreur s'est produite lors de l'enregistrement.");
    } finally {
      setLoading(false);
    }
  };

  const tagPresets =
    category === 'parrainages' ? PATRONAGE_TAG_PRESETS : PARTNER_TAG_PRESETS;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="partenaire-modal-title"
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-3 p-5 sm:p-6 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md ${
                category === 'parrainages'
                  ? 'bg-emerald-600 shadow-emerald-600/20'
                  : 'bg-primary-500 shadow-primary-500/20'
              }`}
            >
              {category === 'parrainages' ? <Award size={22} /> : <Handshake size={22} />}
            </div>
            <div>
              <h2 id="partenaire-modal-title" className="text-xl font-black text-slate-900 leading-snug">
                {isEditing
                  ? `Modifier : ${partenaire.shortName || partenaire.name}`
                  : category === 'parrainages'
                    ? 'Ajouter un Haut Patronage'
                    : 'Ajouter un Partenaire Officiel'}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Configurez le logo, le badge, le site officiel et la visibilité publique
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex bg-slate-200/80 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => handleCategorySwitch('partenaires')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  category === 'partenaires'
                    ? 'bg-white text-primary-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Partenaire
              </button>
              <button
                type="button"
                onClick={() => handleCategorySwitch('parrainages')}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  category === 'parrainages'
                    ? 'bg-white text-emerald-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Haut Patronage
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="overflow-y-auto p-5 sm:p-7 flex-1 custom-scrollbar">
          <form id="edit-partenaire-form" onSubmit={handleSubmit} className="space-y-6">
            <input
              id="partenaire-logo-input"
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Visibility Status */}
            <div className="bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/90">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Visibilité sur le site
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Section #partenaires (Accueil)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, status: 'approved' }))}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    formData.status === 'approved'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-800 ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <CheckCircle2
                    size={20}
                    className={formData.status === 'approved' ? 'text-emerald-600 shrink-0' : 'text-slate-400 shrink-0'}
                  />
                  <div>
                    <div className="text-xs font-extrabold">Publié sur le site</div>
                    <div className="text-[11px] opacity-80">Visible immédiatement dans Partenaires</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, status: 'pending' }))}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                    formData.status === 'pending'
                      ? 'bg-amber-50 border-amber-500 text-amber-800 ring-2 ring-amber-500/20'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <EyeOff
                    size={20}
                    className={formData.status === 'pending' ? 'text-amber-600 shrink-0' : 'text-slate-400 shrink-0'}
                  />
                  <div>
                    <div className="text-xs font-extrabold">Masqué / Brouillon</div>
                    <div className="text-[11px] opacity-80">Conservé dans l'admin sans affichage public</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Logo Upload & Preview */}
            <div className="bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-200/90">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ImageIcon size={18} className="text-primary-500" />
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">
                    Logo du Partenaire
                  </h3>
                </div>
                {logoPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="text-xs text-red-600 hover:text-red-700 font-bold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <Trash2 size={13} /> Supprimer le logo
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <div className="w-full h-36 rounded-2xl bg-white border-2 border-slate-200/80 flex flex-col items-center justify-center p-4 relative overflow-hidden group shadow-xs">
                    {logoPreview && !previewError ? (
                      <img
                        src={logoPreview}
                        alt="Aperçu du logo"
                        onError={() => {
                          if (
                            partenaire?.fallbackLogo &&
                            logoPreview !== partenaire.fallbackLogo
                          ) {
                            setLogoPreview(partenaire.fallbackLogo);
                          } else {
                            setPreviewError(true);
                          }
                        }}
                        className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-center text-slate-400 flex flex-col items-center gap-1.5">
                        <ImageIcon size={30} className="opacity-40" />
                        <span className="text-xs font-semibold">
                          {previewError ? 'Aperçu indisponible' : 'Aucun logo sélectionné'}
                        </span>
                      </div>
                    )}

                    {isUploadingLogo && (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20 gap-2">
                        <Loader2 size={24} className="animate-spin text-sky-400" />
                        <span className="text-[11px] font-bold tracking-wide">
                          Téléversement Cloudinary...
                        </span>
                      </div>
                    )}
                  </div>

                  {uploadSuccess && !isUploadingLogo && (
                    <span className="text-[11px] font-bold text-emerald-600 mt-2 flex items-center gap-1">
                      <CheckCircle2 size={13} /> Logo prêt (Cloudinary CDN)
                    </span>
                  )}
                  {uploadError && (
                    <span className="text-[11px] font-bold text-red-600 mt-2 text-center">
                      {uploadError}
                    </span>
                  )}
                </div>

                <div className="md:col-span-7 flex flex-col gap-3">
                  <label
                    htmlFor="partenaire-logo-input"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all select-none ${
                      isDragging
                        ? 'border-primary-500 bg-primary-500/10 scale-[1.01]'
                        : 'border-slate-300 hover:border-primary-400 hover:bg-white bg-slate-100/60'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center text-primary-500 mb-2">
                      {isUploadingLogo ? (
                        <Loader2 size={18} className="animate-spin text-primary-500" />
                      ) : (
                        <Upload size={18} />
                      )}
                    </div>
                    <span className="text-xs font-extrabold text-slate-800 mb-0.5">
                      {logoPreview ? 'Remplacer le logo' : 'Téléverser un logo officiel'}
                    </span>
                    <p className="text-[11px] text-slate-500">
                      Glissez-déposez un fichier PNG/JPG/SVG/WebP ou{' '}
                      <span className="text-primary-600 font-bold underline">parcourez</span>
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 text-[10px] font-black border border-sky-200/60">
                      <Sparkles size={10} className="text-sky-500" /> Hébergement CDN automatique
                    </div>
                  </label>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <LinkIcon size={14} />
                    </div>
                    <input
                      type="text"
                      name="logo"
                      value={formData.logo}
                      onChange={handleLogoUrlChange}
                      placeholder="URL ou chemin du logo (ex: /assets/images/partenaires/kas.png)"
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Partner Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
                Informations Officielles
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label htmlFor="partenaire-shortName" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nom court (affiché sur la carte) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="partenaire-shortName"
                    required
                    type="text"
                    name="shortName"
                    value={formData.shortName}
                    onChange={handleChange}
                    placeholder="Ex: Konrad-Adenauer-Stiftung, CREA, AHK Algérie..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="partenaire-order" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Ordre d'affichage
                  </label>
                  <input
                    id="partenaire-order"
                    type="number"
                    min="1"
                    name="order"
                    value={formData.order}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                  />
                </div>

                <div className="sm:col-span-12">
                  <label htmlFor="partenaire-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Intitulé complet de l'organisation <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="partenaire-name"
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ex: Konrad-Adenauer-Stiftung (KAS)"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                  />
                </div>

                {category === 'parrainages' && (
                  <div className="sm:col-span-12">
                    <label htmlFor="partenaire-arabicName" className="block text-xs font-bold text-slate-700 mb-1.5">
                      Intitulé officiel en arabe (optionnel)
                    </label>
                    <input
                      id="partenaire-arabicName"
                      type="text"
                      dir="rtl"
                      name="arabicName"
                      value={formData.arabicName}
                      onChange={handleChange}
                      placeholder="مثال: وزارة التكوين والتعليم المهنيين"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                    />
                  </div>
                )}

                <div className="sm:col-span-12">
                  <label htmlFor="partenaire-tag" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Badge / Titre de partenariat
                  </label>
                  <input
                    id="partenaire-tag"
                    type="text"
                    name="tag"
                    value={formData.tag}
                    onChange={handleChange}
                    placeholder="Ex: Partenaire Institutionnel"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {tagPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, tag: preset }))}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          formData.tag === preset
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-600'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-12">
                  <label htmlFor="partenaire-website" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Site web officiel
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Globe size={16} />
                    </div>
                    <input
                      id="partenaire-website"
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      placeholder="https://www.kas.de"
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50/80 flex justify-end gap-3 items-center">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="submit"
            form="edit-partenaire-form"
            disabled={loading || isUploadingLogo}
            className="px-6 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-primary-500/25 transition-all hover:scale-[1.02] cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Enregistrement...</span>
              </>
            ) : isUploadingLogo ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Upload du logo...</span>
              </>
            ) : (
              <>
                <Save size={16} />
                <span>{isEditing ? 'Enregistrer' : 'Ajouter'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
