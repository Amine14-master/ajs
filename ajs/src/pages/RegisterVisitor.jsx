import React, { useState, useRef, useEffect, useMemo } from 'react';
import { db } from '../firebase';
import { ref, push, set, update, get, query, orderByChild, equalTo } from 'firebase/database';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, UserPlus, ShieldCheck, Briefcase, Presentation, Users, FileText, Lightbulb, Award, Phone, Mail, MessageCircle, ChevronDown, Download, ChevronRight, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from "react-qr-code";
import { toPng } from 'html-to-image';
import { jsPDF } from "jspdf";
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

export default function RegisterVisitor() {
  const { t } = useTranslation();
  const navigate = useNavigate();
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
  const [openFaq, setOpenFaq] = useState(null);
  const badgeRef = useRef(null);
  const rateLimiter = useMemo(() => createRateLimiter(60000, 3), []);

  // Auto-download badge and dispatch email when successful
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
        // Wait briefly for badge rendering in DOM
        await new Promise(resolve => setTimeout(resolve, 600));
        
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
            console.warn("Badge image generation warning:", imgErr);
          }

          // 1. Generate and auto-download as PDF if image captured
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
              console.warn("PDF auto-download warning:", pdfErr);
            }

            // 2. Upload to Cloudinary (optional)
            try {
              const formData = new FormData();
              formData.append('file', image);
              formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'algeriajs');

              const cloudinaryResponse = await fetch(
                `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dbzkhhtwx'}/image/upload`,
                { method: 'POST', body: formData }
              );
              if (cloudinaryResponse.ok) {
                const cloudinaryData = await cloudinaryResponse.json();
                badgeUrl = cloudinaryData.secure_url;
                if (badgeUrl && successData.firebaseKey) {
                  update(ref(db, `visitors/${successData.firebaseKey}`), { badgeUrl }).catch(() => {});
                }
              }
            } catch (uploadErr) {
              console.warn("Cloudinary upload warning:", uploadErr);
            }
          }
        }
      } catch (badgeErr) {
        console.warn("Badge processing warning:", badgeErr);
      }

      // 3. Send email via resilient emailService (dcm.z.marketing@gmail.com + chafaaamine9@gmail.com + user)
      if (!isCancelled && successData.email) {
        try {
          const result = await sendRegistrationEmail({
            ...initialEmailData,
            badgeUrl: badgeUrl || undefined,
            image_base64: image || undefined
          });
          if (result?.success) trackRegistrationEvent('visitor_badge_email_sent', { registrationStage: 'email', registrationId: successData.id });
          else trackRegistrationEvent('visitor_badge_email_failed', { registrationStage: 'email', registrationId: successData.id, eventStatus: 'failed' });
          console.log("[AJS] Visitor registration email dispatched:", result);
        } catch (emailErr) {
          console.error("Error sending visitor registration email:", emailErr);
        }
      }
    };

    processBadgeAndEmail();

    return () => {
      isCancelled = true;
    };
  }, [isSuccess, successData]);

  const faqs = [
    {
      q: t("register_visitor.faq.0.q", "L'événement est-il vraiment gratuit ?"),
      a: t("register_visitor.faq.0.a", "Oui, l'accès au salon est 100% gratuit pour tous les visiteurs inscrits. Vous aurez accès aux stands, conférences et ateliers sans aucun frais.")
    },
    {
      q: t("register_visitor.faq.1.q", "Dois-je imprimer mon badge ?"),
      a: t("register_visitor.faq.1.a", "Non, l'e-mail de confirmation contenant votre QR code suffit. Vous pourrez le présenter directement sur votre smartphone à l'entrée.")
    },
    {
      q: t("register_visitor.faq.2.q", "Quels documents dois-je apporter ?"),
      a: t("register_visitor.faq.2.a", "Nous vous recommandons fortement d'apporter plusieurs copies de votre CV à jour pour les distribuer aux recruteurs. Un carnet pour prendre des notes lors des conférences est aussi conseillé.")
    },
    {
      q: t("register_visitor.faq.3.q", "Y a-t-il un code vestimentaire ?"),
      a: t("register_visitor.faq.3.a", "Une tenue professionnelle (business casual ou formelle) est recommandée. N'oubliez pas que vous rencontrerez vos futurs employeurs potentiels.")
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    setFieldErrors({});
    
    // Client-side rate limiting
    if (!rateLimiter.canAttempt()) {
      const waitSec = Math.ceil(rateLimiter.getTimeUntilReset() / 1000);
      setError(t('register_visitor.form.rate_limit', `Trop de tentatives. Réessayez dans ${waitSec} secondes.`));
      setIsSubmitting(false);
      return;
    }
    
    // Validate all fields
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
        .map(k => (fieldLabels[k] || k).replace('*', '').trim())
        .join(', ');
      setError(`${t('register_visitor.form.validation_error', 'Veuillez corriger le(s) champ(s) ci-dessous')} : ${failedFields}`);
      setIsSubmitting(false);

      const firstErrorKey = Object.keys(validation.errors)[0];
      const errorElement = document.querySelector(`[name="${firstErrorKey}"]`) || document.getElementById(`field-${firstErrorKey}`);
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
      
      // Fast check if email exists with a strict 1.2s timeout (never hangs if unauthenticated)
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
      } catch (checkErr) {
        // Expected for unauthenticated public clients when rules require auth to read visitors list
      }

      const source = sessionStorage.getItem('ajs_source') || 'direct';
      
      // Synchronously generate key
      const newVisitorRef = push(visitorsRef);
      const generatedKey = newVisitorRef.key || `VIS${Date.now()}`;
      const uniqueId = `AJS-VIS-${generatedKey.replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase()}`;

      // Guaranteed resilient write:
      let writeConfirmed = false;
      const visitorPayload = {
        ...validation.sanitized,
        source: source,
        createdAt: Date.now()
      };

      try {
        const clientWrite = set(newVisitorRef, visitorPayload).then(() => { writeConfirmed = true; });
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500));
        await Promise.race([clientWrite, timeoutPromise]);
      } catch (writeErr) {
        console.warn("Client RTDB write slow or blocked, triggering HTTPS REST fallback:", writeErr.message);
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
          console.error("Resilient server visitor registration failed:", srvErr);
        }
      }

      if (!writeConfirmed) throw new Error('Registration was not confirmed by the backend');

      setSuccessData({
        id: uniqueId,
        firebaseKey: generatedKey,
        nom: formData.nom,
        prenom: formData.prenom,
        phone: formData.phone,
        wilaya: formData.wilaya,
        fonction: formData.fonction,
        email: validation.sanitized.email,
        source: source
      });
      setIsSuccess(true);
      trackRegistrationEvent('visitor_registration_success', { registrationStage: 'registration', registrationId: uniqueId, attemptId });

      // Meta Pixel + CAPI Conversion Tracking (CompleteRegistration & Lead)
      try {
        trackMetaEvent('CompleteRegistration', {
          content_name: 'Visitor Registration',
          status: 'completed',
          currency: 'DZD',
          value: 0
        }, {
          email: validation.sanitized.email,
          phone: formData.phone,
          firstName: formData.prenom,
          lastName: formData.nom,
          city: formData.wilaya
        }, {
          eventId: `reg_${uniqueId}`
        });

        trackMetaEvent('Lead', {
          content_name: 'Visitor Lead',
          content_category: formData.fonction || 'Visitor'
        }, {
          email: validation.sanitized.email,
          phone: formData.phone,
          firstName: formData.prenom,
          lastName: formData.nom,
          city: formData.wilaya
        }, {
          eventId: `lead_${uniqueId}`
        });
      } catch (metaErr) {
        console.warn('[Meta Tracking] Visitor tracking error:', metaErr);
      }
    } catch (error) {
      trackRegistrationEvent('visitor_registration_failure', { registrationStage: 'registration', eventStatus: 'failed', attemptId, metadata: { errorCategory: 'backend_error' } });
      console.error("Error adding visitor document: ", error);
      setError(t('register_visitor.form.error', "Une erreur s'est produite lors de l'inscription."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-main selection:bg-orange-500/30 font-sans overflow-hidden relative">
      {/* Premium Apple-style background blur orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-gradient-to-br from-primary-100/60 to-orange-100/60 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[900px] h-[900px] bg-gradient-to-tr from-blue-100/60 to-purple-100/60 rounded-full blur-[120px] opacity-60 mix-blend-multiply" />
        <div className="absolute top-[40%] left-[20%] w-[600px] h-[600px] bg-gradient-to-tr from-orange-100/40 to-pink-100/40 rounded-full blur-[100px] opacity-60 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Navbar area */}
        <nav className="pt-8 pb-4">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-text-main transition-colors group font-semibold px-5 py-2.5 rounded-full hover:bg-slate-100/80 backdrop-blur-sm">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> {t('register_visitor.btn_home', 'Retour à l\'accueil')}
          </Link>
        </nav>

        {/* Hero Section */}
        <div className="pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-md shadow-sm border border-slate-200/50 rounded-full mb-10"
          >
            <Sparkles size={16} className="text-orange-500" />
            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent font-bold text-sm tracking-wide uppercase">{t('register_visitor.tag_free', 'Entrée Gratuite & Ouverte à Tous')}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-8xl lg:text-[7rem] font-black text-text-main leading-[1.05] tracking-tighter mb-8"
          >
             {t('register_visitor.hero_title_1', 'Espace')} <br className="md:hidden" />
            <span className="relative inline-block">
              <span className="relative z-10 text-primary-500 pr-2">{t('register_visitor.hero_title_2', 'Visiteurs')}</span>
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "anticipate" }}
                className="absolute bottom-3 left-0 w-full h-4 md:h-6 bg-orange-200/50 -z-10 rounded-full origin-left"
              />
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed mb-14"
          >
            {t('register_visitor.hero_desc', 'Obtenez votre badge gratuit et vivez une expérience unique : rencontrez les meilleurs recruteurs, assistez aux conférences et boostez votre carrière.')}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <button 
              onClick={() => document.getElementById('inscription-form').scrollIntoView({ behavior: 'smooth' })}
              className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-500 text-white px-10 py-5 rounded-full font-bold text-lg overflow-hidden transition-all shadow-[0_10px_30px_rgba(249,115,22,0.35)] hover:shadow-[0_15px_40px_rgba(249,115,22,0.5)] hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">Obtenir mon Badge Gratuit <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" /></span>
            </button>
          </motion.div>
        </div>

        {/* Why Visit Section */}
        <div className="py-24 border-t border-slate-200/50">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight">
              {t('register_visitor.why_title', 'Pourquoi participer au')} <span className="bg-gradient-to-r from-orange-500 to-primary-600 bg-clip-text text-transparent">AJS 2027</span> ?
            </h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">
              {t('register_visitor.why_desc', 'Trois jours dédiés aux opportunités, aux rencontres professionnelles et à la formation continue.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Briefcase, title: t("register_visitor.benefits.0.title", "Rencontres Directes"), desc: t("register_visitor.benefits.0.desc", "Rencontrez face-à-face les DRH et responsables recrutement de +80 entreprises."), color: "text-blue-600", bg: "bg-blue-50", border: "hover:border-blue-200", shadow: "hover:shadow-blue-500/10" },
              { icon: Presentation, title: t("register_visitor.benefits.1.title", "Conférences Gratuites"), desc: t("register_visitor.benefits.1.desc", "Assistez à des sessions animées par des experts : IA, entrepreneuriat et tendances."), color: "text-orange-600", bg: "bg-orange-50", border: "hover:border-orange-200", shadow: "hover:shadow-orange-500/10" },
              { icon: Users, title: t("register_visitor.benefits.2.title", "Networking"), desc: t("register_visitor.benefits.2.desc", "Construisez votre réseau, rencontrez des professionnels de votre secteur."), color: "text-purple-600", bg: "bg-purple-50", border: "hover:border-purple-200", shadow: "hover:shadow-purple-500/10" },
              { icon: FileText, title: t("register_visitor.benefits.3.title", "Coaching CV"), desc: t("register_visitor.benefits.3.desc", "Bénéficiez d'un retour personnalisé sur votre CV et préparez vos entretiens."), color: "text-green-600", bg: "bg-green-50", border: "hover:border-green-200", shadow: "hover:shadow-green-500/10" },
              { icon: Lightbulb, title: t("register_visitor.benefits.4.title", "Espace Startup"), desc: t("register_visitor.benefits.4.desc", "Découvrez les startups innovantes et explorez les nouvelles tendances."), color: "text-yellow-600", bg: "bg-yellow-50", border: "hover:border-yellow-200", shadow: "hover:shadow-yellow-500/10" },
              { icon: Award, title: t("register_visitor.benefits.5.title", "Attestations"), desc: t("register_visitor.benefits.5.desc", "Obtenez une attestation officielle pour valoriser votre démarche sur LinkedIn."), color: "text-pink-600", bg: "bg-pink-50", border: "hover:border-pink-200", shadow: "hover:shadow-pink-500/10" },
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative bg-white/60 backdrop-blur-xl border border-slate-200/60 p-10 rounded-[2.5rem] transition-all duration-500 hover:-translate-y-2 hover:bg-white ${benefit.border} hover:shadow-2xl ${benefit.shadow}`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${benefit.bg}`}>
                  <benefit.icon className={benefit.color} size={32} strokeWidth={1.5} />
                </div>
                <h4 className="text-2xl font-bold text-text-main mb-4 tracking-tight">{benefit.title}</h4>
                <p className="text-slate-600 text-lg leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Registration Section */}
        <div id="inscription-form" className="py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white/90 backdrop-blur-2xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-[3rem] overflow-hidden relative"
          >
            {/* Inner glow */}
            <div className="absolute inset-0 rounded-[3rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.5)] pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left Column: Visual/Info */}
              <div className="lg:col-span-2 bg-gradient-to-br from-[#083752] via-[#0e4d70] to-[#083752] p-12 text-white relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/20 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-500/20 rounded-full blur-[80px]" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center mb-10">
                    <UserPlus size={32} className="text-white" />
                  </div>
                  <h3 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight leading-tight">{t('register_visitor.join_title_line1', 'Rejoignez')}<br/>{t('register_visitor.join_title_line2', "l'aventure.")}</h3>
                  <p className="text-slate-300 text-lg leading-relaxed mb-10">
                    {t('register_visitor.join_desc', 'Créez votre badge numérique en quelques secondes. Il vous donnera accès à l\'ensemble du salon, aux conférences et à l\'espace networking.')}
                  </p>
                  
                  <ul className="space-y-5">
                    <li className="flex items-center gap-4 text-slate-200 font-medium">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-green-400" size={18} />
                      </div>
                      <span>{t('register_visitor.join_bullets.0', 'Accès 100% gratuit')}</span>
                    </li>
                    <li className="flex items-center gap-4 text-slate-200 font-medium">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-green-400" size={18} />
                      </div>
                      <span>{t('register_visitor.join_bullets.1', 'Badge numérique instantané')}</span>
                    </li>
                    <li className="flex items-center gap-4 text-slate-200 font-medium">
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="text-green-400" size={18} />
                      </div>
                      <span>{t('register_visitor.join_bullets.2', 'Envoi automatique par email')}</span>
                    </li>
                  </ul>
                </div>
                
                <div className="relative z-10 mt-16 pt-12 border-t border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-navy-800 border-2 border-navy-900 flex items-center justify-center text-xs font-bold shadow-lg">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-400 font-medium">{t('register_visitor.join_stats_line1', 'Rejoignez +10,000')}<br/>{t('register_visitor.join_stats_line2', 'participants inscrits')}</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-3 p-12 lg:p-16 relative bg-white/50">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-6 py-4 rounded-2xl mb-8 font-medium flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} onFocus={() => trackRegistrationEvent('visitor_form_start', { registrationStage: 'form' }, { once: true })} className="flex flex-col gap-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="field-nom" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.nom', 'Nom *')}</label>
                      <input 
                        id="field-nom"
                        name="nom"
                        type="text" required value={formData.nom} 
                        onChange={e => {
                          setFormData({...formData, nom: e.target.value});
                          if (fieldErrors.nom) setFieldErrors(prev => ({...prev, nom: null}));
                        }} 
                        maxLength={80}
                        className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400 font-medium text-lg ${fieldErrors.nom ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`}
                        placeholder={t('register_visitor.form.nom_ph', 'Votre nom')}
                      />
                      {fieldErrors.nom && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.nom}</p>}
                    </div>
                    
                    <div className="space-y-3">
                      <label htmlFor="field-prenom" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.prenom', 'Prénom *')}</label>
                      <input 
                        id="field-prenom"
                        name="prenom"
                        type="text" required value={formData.prenom} 
                        onChange={e => {
                          setFormData({...formData, prenom: e.target.value});
                          if (fieldErrors.prenom) setFieldErrors(prev => ({...prev, prenom: null}));
                        }} 
                        maxLength={80}
                        className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400 font-medium text-lg ${fieldErrors.prenom ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`}
                        placeholder={t('register_visitor.form.prenom_ph', 'Votre prénom')}
                      />
                      {fieldErrors.prenom && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.prenom}</p>}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="field-email" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.email', 'Adresse Email *')}</label>
                    <input 
                      id="field-email"
                      name="email"
                      type="email" required value={formData.email} 
                      onChange={e => {
                        setFormData({...formData, email: e.target.value});
                        if (fieldErrors.email) setFieldErrors(prev => ({...prev, email: null}));
                      }}
                      className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400 font-medium text-lg ${fieldErrors.email ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`} 
                      placeholder="votre@email.com"
                    />
                    {fieldErrors.email && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.email}</p>}
                  </div>

                  <div className="space-y-3">
                    <label htmlFor="field-phone" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.phone', 'Téléphone *')}</label>
                    <input 
                      id="field-phone"
                      name="phone"
                      type="tel" required value={formData.phone} 
                      onChange={e => {
                        setFormData({...formData, phone: e.target.value});
                        if (fieldErrors.phone) setFieldErrors(prev => ({...prev, phone: null}));
                      }}
                      className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400 font-medium text-lg ${fieldErrors.phone ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`} 
                      placeholder="+213 5XX XX XX XX ou +44..."
                    />
                    {fieldErrors.phone && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label htmlFor="field-wilaya" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.wilaya', 'Wilaya *')}</label>
                      <div className="relative">
                        <select 
                          id="field-wilaya"
                          name="wilaya"
                          required value={formData.wilaya} 
                          onChange={e => {
                            setFormData({...formData, wilaya: e.target.value});
                            if (fieldErrors.wilaya) setFieldErrors(prev => ({...prev, wilaya: null}));
                          }}
                          className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all appearance-none font-medium text-lg ${fieldErrors.wilaya ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`} 
                        >
                          <option value="" disabled>{t('register_visitor.form.wilaya_ph', 'Sélectionnez votre wilaya')}</option>
                          {WILAYAS.map((w, i) => (
                            <option key={i} value={w}>{i + 1} - {w}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                      </div>
                      {fieldErrors.wilaya && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.wilaya}</p>}
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="field-fonction" className="block text-slate-800 font-bold text-sm tracking-wide">{t('register_visitor.form.fonction', 'Fonction *')}</label>
                      <input 
                        id="field-fonction"
                        name="fonction"
                        type="text" required value={formData.fonction} 
                        onChange={e => {
                          setFormData({...formData, fonction: e.target.value});
                          if (fieldErrors.fonction) setFieldErrors(prev => ({...prev, fonction: null}));
                        }}
                        placeholder={t('register_visitor.form.fonction_ph', 'Ex: Développeur, Manager, RH...')}
                        className={`w-full bg-slate-50 border rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/10 transition-all placeholder:text-slate-400 font-medium text-lg ${fieldErrors.fonction ? 'border-red-400 bg-red-50/20 ring-2 ring-red-400/20' : 'border-slate-200'}`} 
                      />
                      {fieldErrors.fonction && <p className="text-red-500 text-sm font-medium flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />{fieldErrors.fonction}</p>}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <button type="submit" disabled={isSubmitting} className="w-full relative group overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 to-orange-500 px-10 py-5 text-white font-bold tracking-wide transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/40 hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0">
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                      <span className="relative flex items-center justify-center gap-3 text-lg">
                        {isSubmitting ? (
                          <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> {t('register_visitor.btn_submitting', 'Création en cours...')}</>
                        ) : (
                          <>{t('register_visitor.btn_submit', 'Obtenir mon Badge Gratuit')} <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-1 transition-transform" /></>
                        )}
                      </span>
                    </button>
                    <div className="flex items-center justify-center gap-2 text-sm text-slate-500 font-medium mt-6">
                      <ShieldCheck size={18} className="text-green-500" />
                      {t('register_visitor.form.secure', 'Vos données sont sécurisées et strictement confidentielles')}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-100">
              <Phone className="text-blue-600" size={28} />
            </div>
            <div className="text-slate-500 font-semibold mb-2">Appelez-nous</div>
            <a href="tel:+2130560037022" className="text-text-main text-xl font-black hover:text-blue-600 transition-colors">0560 03 70 22</a>
          </div>
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-orange-100">
              <Mail className="text-orange-600" size={28} />
            </div>
            <div className="text-slate-500 font-semibold mb-2">Écrivez-nous</div>
            <a href="mailto:contact@algeriajobsummit.com" className="text-text-main text-xl font-black hover:text-orange-600 transition-colors">contact@ajs.com</a>
          </div>
          <div className="bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2rem] p-8 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-green-100">
              <MessageCircle className="text-green-600" size={28} />
            </div>
            <div className="text-slate-500 font-semibold mb-2">WhatsApp</div>
            <a href="https://wa.me/213549170389" className="text-text-main text-xl font-black hover:text-green-600 transition-colors">0549 17 03 89</a>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="py-24"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-text-main mb-6 tracking-tight">
              Questions <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">Fréquentes</span>
            </h2>
            <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
              Tout ce que vous devez savoir avant de participer à l'événement.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`bg-white/80 backdrop-blur-md border transition-all duration-300 rounded-[2rem] overflow-hidden ${openFaq === idx ? 'border-orange-200 shadow-xl shadow-orange-500/10' : 'border-slate-200/60 shadow-sm hover:shadow-md'}`}
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-10 py-8 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className={`font-bold text-xl pr-4 transition-colors ${openFaq === idx ? 'text-orange-600' : 'text-text-main group-hover:text-orange-600'}`}>
                    {faq.q}
                  </span>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${openFaq === idx ? 'bg-orange-100' : 'bg-slate-100 group-hover:bg-orange-50'}`}>
                    <ChevronDown 
                      className={`transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-orange-600' : 'text-slate-400 group-hover:text-orange-500'}`} 
                      size={24} 
                    />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-10 pb-8 text-slate-600 text-lg leading-relaxed font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Success Modal with Badge Generator */}
      <AnimatePresence>
        {isSuccess && successData && (
          <div className="fixed inset-0 z-[100] p-3 sm:p-4 overflow-y-auto flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSuccess(false)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-lg cursor-pointer"
              aria-label="Fermer"
            />
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative z-10 max-w-sm w-full flex flex-col items-center m-auto pt-4 sm:pt-8 pb-6 sm:pb-8"
            >
              {/* Close Button on mobile & desktop */}
              <button
                onClick={() => setIsSuccess(false)}
                className="absolute top-1 right-1 sm:-top-3 sm:-right-3 z-50 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-900/60 hover:bg-slate-900 active:scale-95 text-white backdrop-blur-md transition-all shadow-lg border border-white/20"
                aria-label="Fermer le badge"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Virtual Badge */}
              <div 
                ref={badgeRef}
                style={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
                className="w-full rounded-[2rem] overflow-hidden relative border"
              >
                {/* Lanyard Top / Hole Punch Effect */}
                <div style={{ backgroundColor: '#f1f5f9', borderColor: '#e2e8f0', boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)' }} className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-10 rounded-b-2xl flex items-center justify-center z-20 border-b border-x">
                  <div style={{ backgroundColor: '#cbd5e1', boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)' }} className="w-12 h-3 rounded-full" />
                </div>
                
                {/* Top Banner of Badge */}
                <div className="pt-10 pb-6 px-6 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #2196c8 0%, #16658a 100%)' }}>
                   <div className="absolute top-[-50px] right-[-50px] w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }} />
                   <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 rounded-full blur-xl" style={{ backgroundColor: 'rgba(232, 150, 30, 0.4)' }} />
                   <h2 className="text-2xl font-black uppercase tracking-tight relative z-10 text-white drop-shadow-md">Algeria&nbsp;Job&nbsp;Summit</h2>
                   <p className="font-bold tracking-widest text-xs mt-2 uppercase relative z-10" style={{ color: '#E8961E' }}>{t('register_visitor.success.badge_role', 'Visiteur Officiel')}</p>
                </div>
                
                {/* Body of Badge */}
                <div className="p-6 sm:p-8 text-center flex flex-col items-center relative overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
                  {/* Subtle Background Elements */}
                  <div className="absolute top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl opacity-60" />
                  <div className="absolute bottom-10 -right-10 w-40 h-40 bg-orange-50 rounded-full blur-3xl opacity-60" />

                  <h3 className="text-2xl sm:text-3xl font-black uppercase mb-1 leading-tight text-text-main relative z-10">{successData.nom} <span style={{ color: '#2196c8' }}>{successData.prenom}</span></h3>
                  <p className="text-xs sm:text-sm font-bold mb-6 sm:mb-8 uppercase tracking-widest relative z-10" style={{ color: '#E8961E' }}>{successData.fonction}</p>
                  
                  {/* QR Code Container */}
                  <div className="p-3 sm:p-4 rounded-[2rem] border relative group mb-5 sm:mb-6 z-10" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: 'rgba(33, 150, 200, 0.2)', boxShadow: '0 20px 40px -10px rgba(33, 150, 200, 0.15)', backdropFilter: 'blur(10px)' }}>
                    <div className="absolute inset-0 rounded-[2rem] opacity-20 transition-opacity" style={{ background: 'linear-gradient(135deg, #2196c8, #E8961E)' }} />
                    <div className="bg-white p-2.5 sm:p-3 rounded-[1.5rem] shadow-sm relative z-10">
                      <QRCode value={successData.firebaseKey} size={140} level="H" fgColor="#0f172a" />
                    </div>
                  </div>
                  
                  <div className="font-mono font-bold text-xs tracking-[0.2em] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border relative z-10" style={{ backgroundColor: '#f8fafc', color: '#475569', borderColor: '#e2e8f0', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
                    {successData.id}
                  </div>
                </div>
                
                {/* Footer Banner */}
                <div className="py-3 sm:py-4 text-center border-t relative overflow-hidden" style={{ backgroundColor: '#f8fafc', borderColor: '#f1f5f9' }}>
                  <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #2196c8, #E8961E)' }} />
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest" style={{ color: '#64748b' }}>{t('register_visitor.success.qr_hint', 'Présentez ce QR Code à l\'entrée')}</span>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 text-center w-full">
                <p className="text-white bg-slate-900/80 backdrop-blur-md px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold shadow-xl inline-flex items-center justify-center gap-2 mb-6 sm:mb-8 border border-white/10">
                  <CheckCircle2 className="text-green-400" size={18} />
                  {t('register_visitor.success.badge_ready', 'Badge généré et prêt')}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full">
                   <button 
                     onClick={async () => {
                        const badgeNode = badgeRef.current;
                        const rect = badgeNode.getBoundingClientRect();
                        const image = await toPng(badgeNode, { pixelRatio: 3 });
                        
                        const pdf = new jsPDF({
                          orientation: 'portrait',
                          unit: 'px',
                          format: [rect.width, rect.height]
                        });
                        pdf.addImage(image, 'PNG', 0, 0, rect.width, rect.height);
                        pdf.save(`Badge_AJS_${successData.nom}_${successData.prenom}.pdf`);
                     }}
                     className="flex-1 bg-white text-text-main px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-sm sm:text-base border border-slate-100"
                   >
                     <Download size={18} /> {t('register_visitor.success.dl_img', 'Télécharger Image')}
                   </button>
                   <button 
                     onClick={() => navigate('/')}
                     className="flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all text-sm sm:text-base"
                   >
                     {t('register_visitor.success.btn_home', 'Terminer')}
                   </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
