import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Ticket,
  ArrowRight,
  CalendarDays,
  MapPin,
  CheckCircle2,
  Download,
  AlertCircle,
  Loader2,
  Building2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import QRCode from 'react-qr-code';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { db } from '../firebase';
import { ref, push, set, update, get, query, orderByChild, equalTo } from 'firebase/database';
import { validateVisitorForm, createRateLimiter } from '../utils/validation';
import { sendRegistrationEmail } from '../utils/emailService';
import { trackMetaEvent } from '../utils/metaPixel';
import { trackRegistrationEvent } from '../utils/registrationAnalytics';

const WILAYAS = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar", "Blida", "Bouira",
  "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda",
  "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla",
  "Oran", "El Bayadh", "Illizi", "Bordj Bou Arreridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela",
  "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "El M'Ghair", "El Meniaa",
  "Ouled Djellal", "Bordj Baji Mokhtar", "Béni Abbès", "Timimoun", "Touggourt", "Djanet", "In Salah", "In Guezzam"
];

export default function PopupModal() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    phone: '',
    wilaya: '',
    fonction: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const badgeRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const rateLimiter = useMemo(() => createRateLimiter(60000, 3), []);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('ajs_has_seen_popup');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        trackRegistrationEvent('registration_popup_view', { registrationStage: 'popup' }, { once: true });
      }, 800);
      return () => clearTimeout(timer);
    }
  }, []);

  // Lock background page scroll cleanly (Android Chrome + iOS Safari) and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const originalOverflow = document.body.style.overflow;
    const originalPosition = document.body.style.position;
    const originalTop = document.body.style.top;
    const originalWidth = document.body.style.width;

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.position = originalPosition;
      document.body.style.top = originalTop;
      document.body.style.width = originalWidth;
      window.scrollTo(0, scrollY);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Auto-download badge and dispatch email on success (same flow as RegisterVisitor)
  useEffect(() => {
    if (!isSuccess || !successData) return;

    let isCancelled = false;

    const initialEmailData = {
      id: successData.id,
      type: 'visitor',
      email: successData.email,
      nom: successData.nom,
      prenom: successData.prenom,
      phone: successData.phone,
      wilaya: successData.wilaya,
      fonction: successData.fonction,
      source: successData.source || 'Site Web'
    };

    const processBadgeAndEmail = async () => {
      let image = null;
      let badgeUrl = null;

      try {
        await new Promise((resolve) => setTimeout(resolve, 600));

        if (!isCancelled && badgeRef.current) {
          const badgeNode = badgeRef.current;
          const rect = badgeNode.getBoundingClientRect();

          try {
            image = await toPng(badgeNode, {
              pixelRatio: 2,
              backgroundColor: null,
              skipFonts: false
            });
          } catch (imgErr) {
            console.warn('Badge image generation warning:', imgErr);
          }

          if (image) {
            trackRegistrationEvent('visitor_badge_generated', { registrationStage: 'badge', registrationId: successData.id });
            try {
              const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'px',
                format: [rect.width, rect.height]
              });
              pdf.addImage(image, 'PNG', 0, 0, rect.width, rect.height);
              pdf.save(`Badge_AJS_${successData.nom}_${successData.prenom}.pdf`);
            } catch (pdfErr) {
              console.warn('PDF auto-download warning:', pdfErr);
            }

            try {
              const fd = new FormData();
              fd.append('file', image);
              fd.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'algeriajs');

              const cloudinaryResponse = await fetch(
                `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dbzkhhtwx'}/image/upload`,
                { method: 'POST', body: fd }
              );
              if (cloudinaryResponse.ok) {
                const cloudinaryData = await cloudinaryResponse.json();
                badgeUrl = cloudinaryData.secure_url;
                if (badgeUrl && successData.firebaseKey) {
                  update(ref(db, `visitors/${successData.firebaseKey}`), { badgeUrl }).catch(() => {});
                }
              }
            } catch (uploadErr) {
              console.warn('Cloudinary upload warning:', uploadErr);
            }
          }
        }
      } catch (badgeErr) {
        console.warn('Badge processing warning:', badgeErr);
      }

      if (!isCancelled && successData.email) {
        try {
          const emailResult = await sendRegistrationEmail({
            ...initialEmailData,
            badgeUrl: badgeUrl || undefined,
            image_base64: image || undefined
          });
          if (emailResult?.success) trackRegistrationEvent('visitor_badge_email_sent', { registrationStage: 'email', registrationId: successData.id });
          else trackRegistrationEvent('visitor_badge_email_failed', { registrationStage: 'email', registrationId: successData.id, eventStatus: 'failed' });
        } catch (emailErr) {
          console.error('Error sending visitor registration email:', emailErr);
        }
      }
    };

    processBadgeAndEmail();

    return () => {
      isCancelled = true;
    };
  }, [isSuccess, successData]);

  const handleClose = () => {
    if (isOpen && !isSuccess) trackRegistrationEvent('registration_popup_close', { registrationStage: 'popup' });
    setIsOpen(false);
    sessionStorage.setItem('ajs_has_seen_popup', 'true');
  };

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (value.trim()) trackRegistrationEvent('visitor_form_field_completed', { registrationStage: name, metadata: { field: name } }, { dedupeKey: `popup-field:${name}` });
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (error) setError(null);
  };

  const handleFieldFocus = (e) => {
    // Ensure focused input stays visible above mobile virtual keyboard
    const target = e.target;
    setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 250);
  };

  const handleDownloadBadgeManual = async () => {
    if (!badgeRef.current || !successData) return;
    try {
      const rect = badgeRef.current.getBoundingClientRect();
      const image = await toPng(badgeRef.current, {
        pixelRatio: 2,
        backgroundColor: null,
        skipFonts: false
      });
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [rect.width, rect.height]
      });
      pdf.addImage(image, 'PNG', 0, 0, rect.width, rect.height);
      pdf.save(`Badge_AJS_${successData.nom}_${successData.prenom}.pdf`);
    } catch (err) {
      console.error('Manual badge download error:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setIsSubmitting(true);

    if (!rateLimiter.canAttempt()) {
      const waitSec = Math.ceil(rateLimiter.getTimeUntilReset() / 1000);
      setError(t('register_visitor.form.rate_limit', `Trop de tentatives. Réessayez dans ${waitSec} secondes.`));
      setIsSubmitting(false);
      return;
    }

    const validation = validateVisitorForm(formData);
    if (!validation.valid) {
      trackRegistrationEvent('visitor_form_validation_error', { registrationStage: 'validation', eventStatus: 'failed', metadata: { fields: Object.keys(validation.errors) } });
      setFieldErrors(validation.errors);
      const fieldLabels = {
        nom: t('register_visitor.form.nom', 'Nom'),
        prenom: t('register_visitor.form.prenom', 'Prénom'),
        email: t('register_visitor.form.email', 'Adresse Email'),
        phone: t('register_visitor.form.phone', 'Téléphone'),
        wilaya: t('register_visitor.form.wilaya', 'Wilaya'),
        fonction: t('register_visitor.form.fonction', 'Fonction')
      };
      const failedFields = Object.keys(validation.errors)
        .map((k) => (fieldLabels[k] || k).replace('*', '').trim())
        .join(', ');
      setError(`${t('register_visitor.form.validation_error', 'Veuillez corriger')} : ${failedFields}`);
      setIsSubmitting(false);

      const firstErrorKey = Object.keys(validation.errors)[0];
      const errorElement = document.getElementById(`popup-field-${firstErrorKey}`);
      if (errorElement) {
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorElement.focus();
      }
      return;
    }

    rateLimiter.recordAttempt();
    trackRegistrationEvent('visitor_form_step_completed', { registrationStage: 'form_validation' });
    const attemptId = `attempt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    trackRegistrationEvent('visitor_form_submit', { registrationStage: 'submission_attempt', eventStatus: 'attempted', attemptId });

    try {
      const visitorsRef = ref(db, 'visitors');

      try {
        const emailQuery = query(visitorsRef, orderByChild('email'), equalTo(validation.sanitized.email));
        const checkPromise = get(emailQuery);
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1200));
        const snapshot = await Promise.race([checkPromise, timeoutPromise]);
        if (snapshot && typeof snapshot.exists === 'function' && snapshot.exists()) {
          trackRegistrationEvent('visitor_registration_failure', { registrationStage: 'registration', eventStatus: 'rejected', attemptId, metadata: { errorCategory: 'duplicate_registration' } });
          setError(t('register_visitor.form.email_exists', 'Cette adresse email est déjà inscrite.'));
          setIsSubmitting(false);
          return;
        }
      } catch {
        // Expected for unauthenticated public clients when rules require auth to read visitors list
      }

      const source = sessionStorage.getItem('ajs_source') || 'popup';
      const newVisitorRef = push(visitorsRef);
      const generatedKey = newVisitorRef.key || `VIS${Date.now()}`;
      const uniqueId = `AJS-VIS-${generatedKey.replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase()}`;

      let writeConfirmed = false;
      const visitorPayload = {
        ...validation.sanitized,
        source,
        createdAt: Date.now()
      };

      try {
        const clientWrite = set(newVisitorRef, visitorPayload).then(() => {
          writeConfirmed = true;
        });
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500));
        await Promise.race([clientWrite, timeoutPromise]);
      } catch (writeErr) {
        console.warn('Client RTDB write slow or blocked, triggering HTTPS REST fallback:', writeErr.message);
      }

      if (!writeConfirmed) {
        try {
          const srvRes = await fetch('/api/register-lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'visitor',
              id: generatedKey,
              data: visitorPayload,
              source
            })
          });
          if (srvRes.ok) {
            writeConfirmed = true;
          }
        } catch (srvErr) {
          console.error('Resilient server visitor registration failed:', srvErr);
        }
      }

      if (!writeConfirmed) throw new Error('Registration was not confirmed by the backend');

      setSuccessData({
        id: uniqueId,
        firebaseKey: generatedKey,
        ...validation.sanitized,
        source
      });
      setIsSuccess(true);
      trackRegistrationEvent('visitor_registration_success', { registrationStage: 'registration', registrationId: uniqueId, attemptId });

      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }

      try {
        trackMetaEvent('CompleteRegistration', {
          content_name: 'Visitor Registration Popup',
          content_category: 'Visitor Badge',
          value: 0,
          currency: 'DZD'
        });
      } catch {
        // ignore analytics error
      }
    } catch (err) {
      trackRegistrationEvent('visitor_registration_failure', { registrationStage: 'registration', eventStatus: 'failed', attemptId, metadata: { errorCategory: 'backend_error' } });
      console.error('Visitor popup registration error:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    'w-full min-h-[48px] px-3.5 py-2.5 text-[16px] leading-snug bg-white border rounded-xl text-[#123F78] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#20B6B2]/40 focus:border-[#20B6B2]';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? false : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#123F78]/55 backdrop-blur-xs cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Shell: Full-screen on mobile (320-639px), ~85% on tablet, ~560px on desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-full sm:w-[92vw] sm:max-w-[600px] md:w-[85vw] md:max-w-[640px] lg:w-full lg:max-w-[560px] h-[100dvh] sm:h-auto sm:max-h-[92dvh] bg-white sm:rounded-3xl shadow-[0_24px_70px_rgba(18,63,120,0.28)] flex flex-col overflow-hidden border-0 sm:border sm:border-slate-200"
            style={{
              paddingTop: 'env(safe-area-inset-top)',
              paddingBottom: 'env(safe-area-inset-bottom)'
            }}
          >
            {/* Compact Header */}
            <header className="shrink-0 bg-[#123F78] text-white px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-sm font-black tracking-tight uppercase text-white truncate">
                    Algeria Job Summit
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider bg-[#20B6B2] text-white shrink-0">
                    Inscription Gratuite
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] sm:text-xs text-white/85 font-medium mt-1">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-[#F5A126] shrink-0" />
                    10 – 12 Janvier 2027
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#20B6B2] shrink-0" />
                    CCO Oran
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="h-11 w-11 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#F5A126] shrink-0 cursor-pointer"
                aria-label="Fermer la fenêtre d'inscription"
              >
                <X className="w-5 h-5" />
              </button>
            </header>

            {/* Independently Scrollable Body */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 sm:px-6 py-4 sm:py-5"
            >
              {!isSuccess ? (
                <form onSubmit={handleSubmit} onFocus={() => trackRegistrationEvent('visitor_form_start', { registrationStage: 'form' }, { once: true })} noValidate className="space-y-4">
                  {/* Compact Title */}
                  <div>
                    <h2
                      id="popup-modal-title"
                      className="text-lg sm:text-xl font-black text-[#123F78] leading-snug"
                    >
                      {t('popup.title', 'Obtenez votre Badge Visiteur Gratuit')}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      {t('popup.subtitle', 'Accès gratuit aux 150+ stands recruteurs, conférences et ateliers.')}
                    </p>
                  </div>

                  {/* Global Error Banner */}
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-medium"
                    >
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Name Row: 1 col on mobile, 2 cols on tablet/desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="popup-field-nom"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Nom <span className="text-[#F5A126]">*</span>
                      </label>
                      <input
                        id="popup-field-nom"
                        name="nom"
                        type="text"
                        autoComplete="family-name"
                        required
                        value={formData.nom}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        placeholder="Votre nom"
                        aria-invalid={Boolean(fieldErrors.nom)}
                        className={`${inputBaseClass} ${
                          fieldErrors.nom ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {fieldErrors.nom && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.nom}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-field-prenom"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Prénom <span className="text-[#F5A126]">*</span>
                      </label>
                      <input
                        id="popup-field-prenom"
                        name="prenom"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={formData.prenom}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        placeholder="Votre prénom"
                        aria-invalid={Boolean(fieldErrors.prenom)}
                        className={`${inputBaseClass} ${
                          fieldErrors.prenom ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {fieldErrors.prenom && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.prenom}</p>
                      )}
                    </div>
                  </div>

                  {/* Contact Row: 1 col on mobile, 2 cols on tablet/desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="popup-field-email"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Adresse Email <span className="text-[#F5A126]">*</span>
                      </label>
                      <input
                        id="popup-field-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        placeholder="exemple@email.com"
                        aria-invalid={Boolean(fieldErrors.email)}
                        className={`${inputBaseClass} ${
                          fieldErrors.email ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-field-phone"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Téléphone <span className="text-[#F5A126]">*</span>
                      </label>
                      <input
                        id="popup-field-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={formData.phone}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        placeholder="05XX XX XX XX"
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className={`${inputBaseClass} ${
                          fieldErrors.phone ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Wilaya & Fonction Row: 1 col on mobile, 2 cols on tablet/desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="popup-field-wilaya"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Wilaya <span className="text-[#F5A126]">*</span>
                      </label>
                      <select
                        id="popup-field-wilaya"
                        name="wilaya"
                        required
                        value={formData.wilaya}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        aria-invalid={Boolean(fieldErrors.wilaya)}
                        className={`${inputBaseClass} ${
                          fieldErrors.wilaya ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      >
                        <option value="">Sélectionnez votre wilaya</option>
                        {WILAYAS.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.wilaya && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.wilaya}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="popup-field-fonction"
                        className="block text-xs font-bold text-[#123F78] mb-1.5"
                      >
                        Profil / Fonction <span className="text-[#F5A126]">*</span>
                      </label>
                      <input
                        id="popup-field-fonction"
                        name="fonction"
                        type="text"
                        autoComplete="organization-title"
                        required
                        value={formData.fonction}
                        onChange={handleFieldChange}
                        onFocus={handleFieldFocus}
                        placeholder="Ex: Étudiant, Ingénieur, RH..."
                        aria-invalid={Boolean(fieldErrors.fonction)}
                        className={`${inputBaseClass} ${
                          fieldErrors.fonction ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                        }`}
                      />
                      {fieldErrors.fonction && (
                        <p className="text-xs text-red-600 font-medium mt-1">{fieldErrors.fonction}</p>
                      )}
                    </div>
                  </div>

                  {/* Primary Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-[#F5A126] hover:bg-[#e59318] active:bg-[#d6850e] disabled:opacity-60 text-white font-black text-base flex items-center justify-center gap-2 shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-[#123F78] cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Inscription en cours...</span>
                        </>
                      ) : (
                        <>
                          <Ticket className="w-5 h-5 shrink-0" />
                          <span>Obtenir mon Badge Gratuit</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Secondary Actions Below Main Button */}
                  <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
                    <Link
                      to="/exposants"
                      onClick={handleClose}
                      className="inline-flex items-center gap-1.5 font-bold text-[#123F78] hover:text-[#20B6B2] transition-colors py-1.5"
                    >
                      <Building2 className="w-4 h-4 text-[#20B6B2]" />
                      <span>Vous êtes une entreprise ? Devenir Exposant</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="text-slate-500 hover:text-[#123F78] font-semibold py-1.5 cursor-pointer"
                    >
                      Plus tard
                    </button>
                  </div>
                </form>
              ) : (
                /* Success State & Visitor Badge */
                <div className="space-y-5 text-center py-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#20B6B2]/15 text-[#123F78] font-extrabold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-[#20B6B2]" />
                    <span>Inscription confirmée avec succès</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-[#123F78]">
                      Bienvenue, {successData?.prenom} {successData?.nom} !
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Votre badge officiel a été généré et envoyé à{' '}
                      <strong className="text-[#123F78]">{successData?.email}</strong>.
                    </p>
                  </div>

                  {/* Visitor Badge Card for QR & PDF */}
                  <div className="flex justify-center">
                    <div
                      ref={badgeRef}
                      className="w-full max-w-[300px] rounded-2xl overflow-hidden border-2 border-[#123F78] bg-white shadow-lg text-left"
                    >
                      <div className="bg-[#123F78] text-white px-4 py-3 text-center">
                        <p className="text-xs font-black uppercase tracking-wider">Algeria Job Summit</p>
                        <p className="text-[10px] text-[#20B6B2] font-bold uppercase tracking-widest mt-0.5">
                          Badge Visiteur Officiel · 2027
                        </p>
                      </div>
                      <div className="p-4 flex flex-col items-center text-center gap-2.5 bg-white">
                        <div className="p-2 bg-white border border-slate-200 rounded-xl">
                          <QRCode value={successData?.id || 'AJS-VIS'} size={112} fgColor="#123F78" />
                        </div>
                        <div>
                          <p className="text-base font-black text-[#123F78]">
                            {successData?.prenom} {successData?.nom}
                          </p>
                          <p className="text-xs font-semibold text-slate-600">{successData?.fonction}</p>
                          <p className="text-[11px] font-bold text-[#20B6B2] mt-0.5">
                            {successData?.wilaya}
                          </p>
                        </div>
                        <div className="w-full pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono font-bold text-slate-500">
                          <span>ID: {successData?.id}</span>
                          <span className="text-[#F5A126]">10-12 JAN 2027</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Badge Actions */}
                  <div className="flex flex-col gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleDownloadBadgeManual}
                      className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#123F78] hover:bg-[#0e3260] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Télécharger mon Badge (PDF)</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#123F78] font-bold text-sm transition-colors cursor-pointer"
                    >
                      Fermer
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
