import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, Upload, Image as ImageIcon, Link as LinkIcon, Trash2, Building2, Loader2, Sparkles, CheckCircle2, Clock, XCircle, QrCode } from 'lucide-react';
import { uploadToCloudinary } from '../utils/cloudinary';

// Fallback image compression helper if offline
const compressImage = (file, maxWidth = 600, maxHeight = 600, quality = 0.85) => {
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
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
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

export default function EditCompanyModal({ company, initialCollection = 'Exposant', onClose, onSave }) {
  const isEditing = Boolean(company && !company.isNew);
  const [collection, setCollection] = useState(company?.collection || initialCollection || 'Exposant');
  
  const [formData, setFormData] = useState({
    denomination: company?.denomination || company?.companyName || '',
    secteur_activite: company?.secteur_activite || company?.industry || '',
    website: company?.website || '',
    logo: company?.logo || company?.logo_url || '',
    adress_exposant: company?.adress_exposant || '',
    wilaya: company?.wilaya || '',
    nom: company?.nom || '',
    prenom: company?.prenom || '',
    fonction: company?.fonction || '',
    email: company?.email || '',
    phone: company?.phone || '',
    telephone_2: company?.telephone_2 || '',
    fix: company?.fix || '',
    fax: company?.fax || '',
    pack: company?.pack || '',
    message: company?.message || '',
    status: company?.status === 'accepted' ? 'approved' : (company?.status || 'approved')
  });

  const [logoPreview, setLogoPreview] = useState(company?.logo || company?.logo_url || '');
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(Boolean(company?.logo && company.logo.includes('cloudinary')));
  const [uploadError, setUploadError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Automatically hide sidebar and prevent background scrolling while modal is open
  useEffect(() => {
    document.body.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('ajs:hide-sidebar'));

    return () => {
      document.body.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('ajs:restore-sidebar'));
    };
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogoUrlChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, logo: val, logo_url: val }));
    setLogoPreview(val);
    setUploadSuccess(val.includes('cloudinary'));
    setUploadError('');
  };

  // Upload file directly to Cloudinary
  const handleProcessAndUploadLogo = async (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner un fichier image valide (PNG, JPG, SVG, WebP).');
      return;
    }

    // Immediate local preview so admin sees their image instantly
    const localPreviewUrl = URL.createObjectURL(file);
    setLogoPreview(localPreviewUrl);
    setIsUploadingLogo(true);
    setUploadError('');
    setUploadSuccess(false);

    try {
      const folder = collection === 'Sponsor' ? 'ajs/sponsors' : 'ajs/exposants';
      const result = await uploadToCloudinary(file, folder);
      
      const secureUrl = result.secure_url || result.url;
      setFormData(prev => ({ ...prev, logo: secureUrl, logo_url: secureUrl }));
      setLogoPreview(secureUrl);
      setUploadSuccess(true);
      console.log('Logo uploaded to Cloudinary successfully:', secureUrl);
    } catch (err) {
      console.warn('Cloudinary direct upload failed, attempting fallback:', err);
      try {
        const compressedBase64 = await compressImage(file);
        setFormData(prev => ({ ...prev, logo: compressedBase64, logo_url: compressedBase64 }));
        setLogoPreview(compressedBase64);
        setUploadSuccess(true);
      } catch (fallbackErr) {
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
    // Reset input so user can choose the same file again if desired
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
    setFormData(prev => ({ ...prev, logo: '', logo_url: '' }));
    setLogoPreview('');
    setUploadSuccess(false);
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isUploadingLogo) {
      alert("Veuillez patienter pendant le téléversement du logo sur Cloudinary.");
      return;
    }

    setLoading(true);

    try {
      const finalLogo = formData.logo || formData.logo_url || '';

      const payload = {
        ...formData,
        logo: finalLogo,
        logo_url: finalLogo,
        companyName: formData.denomination,
        industry: formData.secteur_activite,
        status: formData.status || 'approved'
      };

      await onSave(isEditing ? company.id : null, collection, payload);
    } catch (error) {
      console.error("Error saving company:", error);
      alert("Une erreur s'est produite lors de l'enregistrement.");
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden border border-slate-200 my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 sm:p-6 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md ${
              collection === 'Exposant' ? 'bg-primary-500 shadow-primary-500/20' : 'bg-accent-orange shadow-orange-500/20'
            }`}>
              <Building2 size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 leading-snug">
                {isEditing 
                  ? `Modifier : ${company.denomination || company.companyName || 'Entreprise'}`
                  : `Ajouter un ${collection === 'Exposant' ? 'Exposant' : 'Sponsor'}`}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {isEditing ? 'Mettez à jour les informations et changez le logo de l\'entreprise' : 'Remplissez les détails et téléversez le logo officiel sur Cloudinary'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Toggle Type when adding or editing */}
            <div className="flex bg-slate-200/80 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setCollection('Exposant')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  collection === 'Exposant' ? 'bg-white text-primary-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Exposant
              </button>
              <button
                type="button"
                onClick={() => setCollection('Sponsor')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  collection === 'Sponsor' ? 'bg-white text-accent-orange shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sponsor
              </button>
            </div>

            <button 
              type="button"
              onClick={onClose} 
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
              title="Fermer"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        {/* Form Body */}
        <div className="overflow-y-auto p-5 sm:p-8 flex-1 custom-scrollbar">
          <form id="edit-company-form" onSubmit={handleSubmit} className="space-y-8">
            
            {/* Hidden native file input */}
            <input 
              id="company-logo-input"
              ref={fileInputRef}
              type="file" 
              accept="image/png, image/jpeg, image/jpg, image/webp, image/svg+xml"
              onChange={handleFileChange}
              className="hidden" 
            />

            {/* STATUT DE VALIDATION (ACCES RAPIDE) */}
            <div className="bg-slate-50/90 rounded-2xl p-5 border border-slate-200/90 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                  Statut de validation
                </h3>
                <span className="text-xs font-medium text-slate-500">
                  Détermine l'affichage public sur le site
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  {
                    value: 'approved',
                    label: 'Accepté',
                    sub: 'Publié sur le site',
                    icon: CheckCircle2,
                    activeClass: 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-500/20',
                    iconClass: 'text-emerald-600'
                  },
                  {
                    value: 'pending',
                    label: 'En attente',
                    sub: 'Pending / Masqué',
                    icon: Clock,
                    activeClass: 'bg-amber-50 border-amber-500 text-amber-700 ring-2 ring-amber-500/20',
                    iconClass: 'text-amber-600'
                  },
                  {
                    value: 'declined',
                    label: 'Refusé',
                    sub: 'Demande rejetée',
                    icon: XCircle,
                    activeClass: 'bg-red-50 border-red-500 text-red-700 ring-2 ring-red-500/20',
                    iconClass: 'text-red-600'
                  },
                  {
                    value: 'scanné',
                    label: 'Scanné',
                    sub: 'Présent sur place',
                    icon: QrCode,
                    activeClass: 'bg-purple-50 border-purple-500 text-purple-700 ring-2 ring-purple-500/20',
                    iconClass: 'text-purple-600'
                  }
                ].map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = formData.status === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, status: opt.value }))}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 ${
                        isSelected
                          ? opt.activeClass
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon size={18} className={`shrink-0 mt-0.5 ${isSelected ? opt.iconClass : 'text-slate-400'}`} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold leading-tight">{opt.label}</div>
                        <div className="text-[10px] opacity-80 mt-0.5 truncate">{opt.sub}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LOGO & IMAGE MANAGEMENT */}
            <div className="bg-slate-50/90 rounded-2xl p-5 border border-slate-200/90 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ImageIcon size={18} className="text-primary-500" />
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                    Logo Officiel (Cloudinary CDN)
                  </h3>
                </div>
                {logoPreview && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="text-xs text-red-600 hover:text-red-700 font-bold flex items-center gap-1 hover:underline"
                  >
                    <Trash2 size={13} /> Supprimer le logo
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                
                {/* Visual Preview Card */}
                <div className="md:col-span-4 flex flex-col items-center justify-center">
                  <div className="w-full h-36 rounded-2xl bg-white border-2 border-slate-200/80 flex flex-col items-center justify-center p-3 relative overflow-hidden group shadow-sm">
                    {logoPreview ? (
                      <img 
                        src={logoPreview} 
                        alt="Logo preview" 
                        className="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                      />
                    ) : (
                      <div className="text-center text-slate-400 flex flex-col items-center gap-1">
                        <ImageIcon size={32} className="opacity-40" />
                        <span className="text-xs font-semibold">Aucun logo sélectionné</span>
                      </div>
                    )}

                    {/* Loading overlay during Cloudinary upload */}
                    {isUploadingLogo && (
                      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20 gap-2">
                        <Loader2 size={24} className="animate-spin text-sky-400" />
                        <span className="text-[11px] font-bold tracking-wide">Upload Cloudinary...</span>
                      </div>
                    )}
                  </div>

                  {/* Badges / Feedback */}
                  {uploadSuccess && !isUploadingLogo && (
                    <span className="text-[11px] font-bold text-emerald-600 mt-2 flex items-center gap-1">
                      <CheckCircle2 size={13} /> Hébergé sur Cloudinary (Actif)
                    </span>
                  )}
                  {uploadError && (
                    <span className="text-[11px] font-bold text-red-600 mt-2">
                      {uploadError}
                    </span>
                  )}
                </div>

                {/* Upload & Dropzone Area */}
                <div className="md:col-span-8 flex flex-col gap-3">
                  <label
                    htmlFor="company-logo-input"
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all select-none ${
                      isDragging 
                        ? 'border-primary-500 bg-primary-500/10 scale-[1.01]' 
                        : 'border-slate-300 hover:border-primary-400 hover:bg-white bg-slate-100/60'
                    }`}
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-slate-200 flex items-center justify-center text-primary-500 mb-2 group-hover:scale-110 transition-transform">
                      {isUploadingLogo ? (
                        <Loader2 size={20} className="animate-spin text-primary-500" />
                      ) : (
                        <Upload size={20} />
                      )}
                    </div>
                    
                    <span className="text-xs font-extrabold text-slate-800 mb-1">
                      {logoPreview ? 'Changer le logo de l\'entreprise' : 'Téléverser le logo de l\'entreprise'}
                    </span>
                    
                    <p className="text-[11px] text-slate-500 max-w-sm">
                      Glissez et déposez l'image ici, ou <span className="text-primary-600 font-bold underline">parcourez vos fichiers</span>
                    </p>
                    
                    <div className="mt-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-[10px] font-black border border-sky-200/60">
                      <Sparkles size={11} className="text-sky-500" /> Sauvegarde automatique sur Cloudinary
                    </div>
                  </label>

                  {/* Manual URL / Path Input Option */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <LinkIcon size={14} />
                    </div>
                    <input
                      type="text"
                      name="logo"
                      value={formData.logo}
                      onChange={handleLogoUrlChange}
                      placeholder="Ou saisissez directement une URL (ex: https://res.cloudinary.com/...)"
                      className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white placeholder:text-slate-400"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* INFOS ENTREPRISE */}
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Informations Entreprise
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Raison sociale / Nom <span className="text-red-500">*</span>
                  </label>
                  <input 
                    required 
                    type="text" 
                    name="denomination" 
                    value={formData.denomination} 
                    onChange={handleChange} 
                    placeholder="Ex: Géant Electronics, Sonatrach, Yassir..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Secteur d'activité {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  <input 
                    required={!isEditing}
                    type="text" 
                    name="secteur_activite" 
                    value={formData.secteur_activite} 
                    onChange={handleChange} 
                    placeholder="Ex: Électronique, Télécoms, Industrie..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Site web officiel
                  </label>
                  <input 
                    type="text" 
                    name="website" 
                    value={formData.website} 
                    onChange={handleChange} 
                    placeholder="https://www.exemple.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Wilaya
                  </label>
                  <input 
                    type="text" 
                    name="wilaya" 
                    value={formData.wilaya} 
                    onChange={handleChange} 
                    placeholder="Ex: 19 - Sétif, 31 - Oran, 16 - Alger"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Adresse physique
                  </label>
                  <input 
                    type="text" 
                    name="adress_exposant" 
                    value={formData.adress_exposant} 
                    onChange={handleChange} 
                    placeholder="Ex: Zone Industrielle, Lot N° 12..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
              </div>
            </div>

            {/* CONTACT REPRESENTANT */}
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Représentant & Contact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nom
                  </label>
                  <input 
                    type="text" 
                    name="nom" 
                    value={formData.nom} 
                    onChange={handleChange} 
                    placeholder="Nom"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Prénom
                  </label>
                  <input 
                    type="text" 
                    name="prenom" 
                    value={formData.prenom} 
                    onChange={handleChange} 
                    placeholder="Prénom"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Fonction
                  </label>
                  <input 
                    type="text" 
                    name="fonction" 
                    value={formData.fonction} 
                    onChange={handleChange} 
                    placeholder="Ex: DG, Responsable RH..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Email de contact {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  <input 
                    required={!isEditing}
                    type={isEditing ? "text" : "email"} 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    placeholder="contact@entreprise.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Téléphone principal {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  <input 
                    required={!isEditing}
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    placeholder="05XX XX XX XX"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Téléphone secondaire
                  </label>
                  <input 
                    type="tel" 
                    name="telephone_2" 
                    value={formData.telephone_2} 
                    onChange={handleChange} 
                    placeholder="06XX XX XX XX"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
              </div>
            </div>

            {/* FORMULE */}
            <div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">
                Formule & Notes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pack / Formule
                  </label>
                  <input 
                    type="text" 
                    name="pack" 
                    value={formData.pack} 
                    onChange={handleChange} 
                    placeholder="Ex: Pack Connect, Pack Impact, Sponsor Gold..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Statut sélectionné
                  </label>
                  <select 
                    name="status" 
                    value={formData.status} 
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 bg-white font-semibold"
                  >
                    <option value="approved">Accepté / Approuvé (Publié)</option>
                    <option value="pending">En attente (Pending)</option>
                    <option value="declined">Refusé</option>
                    <option value="scanné">Scanné (Sur place)</option>
                  </select>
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
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-100 transition-colors"
          >
            Annuler
          </button>
          <button 
            type="submit" 
            form="edit-company-form"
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
                <span>Upload logo Cloudinary...</span>
              </>
            ) : (
              <>
                <Save size={16} />
                <span>{isEditing ? 'Enregistrer les modifications' : 'Ajouter l\'entreprise'}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
