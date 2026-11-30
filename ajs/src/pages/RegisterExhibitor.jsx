import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createRateLimiter } from '../utils/validation';
import { sendRegistrationEmail } from '../utils/emailService';
import { trackMetaEvent } from '../utils/metaPixel';
import { db } from '../firebase';
import { ref as dbRef, push, set } from 'firebase/database';

import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import { Building2, UploadCloud, ArrowLeft, CheckCircle2, Download, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from "react-qr-code";
import { toPng } from 'html-to-image';
import { jsPDF } from "jspdf";

const wilayas = [
  "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna", "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
  "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou", "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
  "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine", "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
  "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès", "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
  "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma", "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
  "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt", "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa"
];

const exhibitorPacks = ['Pack Start', 'Pack Connect', 'Pack Impact', 'Pack Business', 'Pack Leadership', 'Pack Signature', 'Stand NU', 'Zone Incubateurs'];
const sponsorPacks = ['Sponsor Gold', 'Sponsor Silver', 'Sponsor Bronze'];

export default function RegisterExhibitor({ defaultType = 'exhibitor', defaultPack }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: defaultType,
    pack: defaultPack || '',
    denomination: '',
    adress_exposant: '',
    wilaya: '',
    phone: '',
    telephone_2: '',
    fix: '',
    fax: '',
    email: '',
    fonction: '',
    nom: '',
    prenom: '',
    secteur_activite: '',
    message: ''
  });
  
  useEffect(() => {
    setFormData(prev => ({ 
      ...prev, 
      type: defaultType, 
      pack: defaultPack || '' 
    }));
  }, [defaultType, defaultPack]);

  const [logoFile, setLogoFile] = useState(null);
  const [packError, setPackError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const badgeRef = useRef(null);
  const rateLimiter = useMemo(() => createRateLimiter(60000, 3), []);

  // Auto-download badge when success
  useEffect(() => {
    if (isSuccess && successData && badgeRef.current) {
      const generateAndDownloadBadge = async () => {
        let image = null;
        try {
          await new Promise(resolve => setTimeout(resolve, 800));
          
          const badgeNode = badgeRef.current;
          const rect = badgeNode.getBoundingClientRect();
          
          image = await toPng(badgeNode, {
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
          const prefix = successData.type === 'sponsor' ? 'Badge_Sponsor_AJS' : 'Badge_Exposant_AJS';
          pdf.save(`${prefix}_${successData.nom}_${successData.prenom}.pdf`);
        } catch (err) {
          console.error("Error generating badge:", err);
        }

        // Always send email notification (colloqueculturcom@gmail.com + chafaaamine9@gmail.com + user) even if badge image fails
        try {
          const result = await sendRegistrationEmail({
            id: successData.id,
            type: successData.type,
            email: successData.email,
            nom: successData.nom,
            prenom: successData.prenom,
            name: `${successData.prenom} ${successData.nom}`,
            company: successData.denomination,
            denomination: successData.denomination,
            pack: successData.pack,
            fonction: successData.fonction,
            phone: successData.phone,
            telephone_2: successData.telephone_2,
            fix: successData.fix,
            fax: successData.fax,
            wilaya: successData.wilaya,
            adress_exposant: successData.adress_exposant,
            secteur_activite: successData.secteur_activite,
            message: successData.message,
            logo: successData.logo,
            source: successData.source || 'Site Web',
            image_base64: image
          });
          console.log("Exposant/Sponsor email sending result:", result);
        } catch (err) {
          console.error('Failed to send exposant/sponsor email:', err);
        }
      };
      generateAndDownloadBadge();
    }
  }, [isSuccess, successData]);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setLogoFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rateLimiter.canAttempt()) {
      alert("Trop de tentatives. Veuillez reessayer plus tard.");
      return;
    }
    rateLimiter.recordAttempt();

    // Validate pack selection is required
    if (!formData.pack || formData.pack.trim() === '') {
      setPackError(true);
      const packEl = document.getElementById('pack-selection-section');
      if (packEl) {
        packEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    setPackError(false);

    setIsSubmitting(true);
    
    try {
      let logoUrl = '';
      if (logoFile) {
        const formDataUpload = new FormData();
        formDataUpload.append('file', logoFile);
        
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dbzkhhtwx';
        const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'algeriajs';
        formDataUpload.append('upload_preset', uploadPreset);
        
        const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
          method: 'POST',
          body: formDataUpload
        });
        
        const data = await response.json();
        if (data.secure_url) {
          logoUrl = data.secure_url;
        } else {
          console.error("Cloudinary upload error:", data);
          throw new Error("Erreur lors de l'upload de l'image.");
        }
      }

      const source = sessionStorage.getItem('ajs_source') || 'direct';
      
      const collectionName = formData.type === 'sponsor' ? 'sponsors' : 'exhibitors';
      const refPath = dbRef(db, collectionName);
      const newDocRef = push(refPath);
      
      // Guaranteed resilient write:
      // Try client SDK with a 1.5s timeout. If client SDK doesn't confirm in 1.5s (very common
      // in Facebook / Instagram In-App WebViews due to WebSocket blocks), fallback immediately
      // to our HTTPS serverless endpoint /api/register-lead which writes directly to Firebase RTDB.
      const generatedKey = newDocRef.key || `DOC${Date.now()}`;
      const uniqueId = `AJS-${formData.type === 'sponsor' ? 'SPO' : 'EXH'}-${generatedKey.replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase()}`;

      const payload = {
        ...formData,
        logo: logoUrl,
        status: 'pending',
        source: source,
        createdAt: Date.now()
      };

      let writeConfirmed = false;
      try {
        const clientWrite = set(newDocRef, payload).then(() => { writeConfirmed = true; });
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500));
        await Promise.race([clientWrite, timeoutPromise]);
      } catch (clientErr) {
        console.warn('Client RTDB write slow or blocked, triggering HTTPS REST fallback:', clientErr.message);
      }

      if (!writeConfirmed) {
        try {
          const srvRes = await fetch('/api/register-lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: formData.type,
              id: generatedKey,
              data: payload,
              source
            })
          });
          if (srvRes.ok) {
            writeConfirmed = true;
          }
        } catch (srvErr) {
          console.error('Resilient server lead registration failed:', srvErr);
        }
      }

      // Email sending is now handled in the useEffect after badge generation

      setSuccessData({
        id: uniqueId,
        firebaseKey: newDocRef.key,
        type: formData.type,
        nom: formData.nom,
        prenom: formData.prenom,
        fonction: formData.fonction,
        denomination: formData.denomination,
        pack: formData.pack,
        email: formData.email,
        phone: formData.phone,
        telephone_2: formData.telephone_2,
        fix: formData.fix,
        fax: formData.fax,
        wilaya: formData.wilaya,
        adress_exposant: formData.adress_exposant,
        secteur_activite: formData.secteur_activite,
        message: formData.message,
        logo: logoUrl,
        source: source
      });
      setIsSuccess(true);

      // Meta Pixel + CAPI Conversion Tracking (CompleteRegistration & Lead)
      try {
        const isSponsor = formData.type === 'sponsor';
        trackMetaEvent('CompleteRegistration', {
          content_name: isSponsor ? 'Sponsor Registration' : 'Exhibitor Registration',
          content_category: formData.pack || 'Exhibitor Pack',
          status: 'completed',
          currency: 'DZD',
          value: 0
        }, {
          email: formData.email,
          phone: formData.phone,
          firstName: formData.prenom,
          lastName: formData.nom,
          city: formData.wilaya
        }, {
          eventId: `reg_${uniqueId}`
        });

        trackMetaEvent('Lead', {
          content_name: isSponsor ? 'Sponsor Lead' : 'Exhibitor Lead',
          content_category: formData.denomination || formData.secteur_activite || 'Exhibitor'
        }, {
          email: formData.email,
          phone: formData.phone,
          firstName: formData.prenom,
          lastName: formData.nom,
          city: formData.wilaya
        }, {
          eventId: `lead_${uniqueId}`
        });
      } catch (metaErr) {
        console.warn('[Meta Tracking] Exhibitor tracking error:', metaErr);
      }
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Une erreur s'est produite lors de l'inscription.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== EXHIBITOR BADGE (Emerald / Teal Corporate) =====
  const ExhibitorBadge = () => (
    <div 
      ref={badgeRef}
      style={{ backgroundColor: '#ffffff', borderColor: '#d1fae5', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
      className="w-full rounded-[2rem] overflow-hidden relative border"
    >
      {/* Lanyard Top */}
      <div style={{ backgroundColor: '#ecfdf5', borderColor: '#a7f3d0' }} className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-10 rounded-b-2xl flex items-center justify-center z-20 border-b border-x">
        <div style={{ backgroundColor: '#6ee7b7' }} className="w-12 h-3 rounded-full" />
      </div>
      
      {/* Top Banner */}
      <div className="pt-10 pb-6 px-6 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 50%, #065f46 100%)' }}>
        <div className="absolute top-[-50px] right-[-50px] w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }} />
        <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 rounded-full blur-xl" style={{ backgroundColor: 'rgba(52, 211, 153, 0.4)' }} />
        {/* Hexagon pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(60deg, transparent, transparent 12px, rgba(255,255,255,0.1) 12px, rgba(255,255,255,0.1) 14px)' }} />
        <h2 className="text-2xl font-black uppercase tracking-tight relative z-10 text-white drop-shadow-md">Algeria&nbsp;Job&nbsp;Summit</h2>
        <p className="font-bold tracking-widest text-xs mt-2 uppercase relative z-10" style={{ color: '#6ee7b7' }}>Exposant Officiel</p>
      </div>
      
      {/* Body */}
      <div className="p-8 text-center flex flex-col items-center relative overflow-hidden" style={{ backgroundColor: '#ffffff' }}>
        <div className="absolute top-10 -left-10 w-40 h-40 bg-emerald-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-10 -right-10 w-40 h-40 bg-teal-50 rounded-full blur-3xl opacity-60" />

        {/* Company Name */}
        <div className="px-4 py-1.5 rounded-full mb-3 relative z-10" style={{ backgroundColor: '#ecfdf5', border: '1px solid #a7f3d0' }}>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#059669' }}>{successData?.denomination}</p>
        </div>

        <h3 className="text-3xl font-black uppercase mb-1 leading-tight text-text-main relative z-10">{successData?.nom} <span style={{ color: '#059669' }}>{successData?.prenom}</span></h3>
        <p className="text-sm font-bold mb-2 uppercase tracking-widest relative z-10" style={{ color: '#047857' }}>{successData?.fonction}</p>
        <p className="text-xs font-semibold mb-6 px-3 py-1 rounded-md relative z-10" style={{ backgroundColor: '#f0fdf4', color: '#065f46' }}>{successData?.pack}</p>
        
        {/* QR Code */}
        <div className="p-4 rounded-[2rem] border relative group mb-6 z-10" style={{ backgroundColor: 'rgba(255,255,255,0.8)', borderColor: 'rgba(5, 150, 105, 0.2)', boxShadow: '0 20px 40px -10px rgba(5, 150, 105, 0.15)' }}>
          <div className="absolute inset-0 rounded-[2rem] opacity-20" style={{ background: 'linear-gradient(135deg, #059669, #0d9488)' }} />
          <div className="bg-white p-3 rounded-[1.5rem] shadow-sm relative z-10">
            <QRCode value={successData?.firebaseKey || ''} size={150} level="H" fgColor="#064e3b" />
          </div>
        </div>
        
        <div className="font-mono font-bold text-xs tracking-[0.2em] px-5 py-2.5 rounded-full border relative z-10" style={{ backgroundColor: '#f0fdf4', color: '#065f46', borderColor: '#a7f3d0' }}>
          {successData?.id}
        </div>
      </div>
      
      {/* Footer */}
      <div className="py-4 text-center border-t relative overflow-hidden" style={{ backgroundColor: '#f0fdf4', borderColor: '#ecfdf5' }}>
        <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #059669, #0d9488, #059669)' }} />
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#047857' }}>Badge Exposant — Accès Stand</span>
      </div>
    </div>
  );

  // ===== SPONSOR BADGE (Gold / Amber Premium VIP) =====
  const SponsorBadge = () => (
    <div 
      ref={badgeRef}
      style={{ backgroundColor: '#fffbeb', borderColor: '#fcd34d', boxShadow: '0 25px 50px -12px rgba(180, 130, 0, 0.35)' }}
      className="w-full rounded-[2rem] overflow-hidden relative border-2"
    >
      {/* Lanyard Top - Gold */}
      <div style={{ backgroundColor: '#fef3c7', borderColor: '#fbbf24', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)' }} className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-11 rounded-b-2xl flex items-center justify-center z-20 border-b-2 border-x-2">
        <div style={{ background: 'linear-gradient(90deg, #f59e0b, #fbbf24, #f59e0b)' }} className="w-14 h-3 rounded-full" />
      </div>
      
      {/* Top Banner - Royal Gold */}
      <div className="pt-12 pb-7 px-6 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #92400e 0%, #b45309 30%, #d97706 60%, #b45309 100%)' }}>
        <div className="absolute top-[-60px] right-[-60px] w-40 h-40 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(251, 191, 36, 0.3)' }} />
        <div className="absolute bottom-[-30px] left-[-30px] w-32 h-32 rounded-full blur-2xl" style={{ backgroundColor: 'rgba(245, 158, 11, 0.4)' }} />
        {/* Diagonal gold stripes */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 10px)' }} />
        
        {/* VIP Star */}
        <div className="relative z-10 mb-2">
          <span className="text-3xl">★</span>
        </div>
        <h2 className="text-2xl font-black uppercase tracking-tight relative z-10 text-white drop-shadow-lg">Algeria&nbsp;Job&nbsp;Summit</h2>
        <p className="font-black tracking-widest text-sm mt-2 uppercase relative z-10" style={{ color: '#fcd34d', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>Sponsor VIP</p>
      </div>
      
      {/* Body */}
      <div className="p-8 text-center flex flex-col items-center relative overflow-hidden" style={{ backgroundColor: '#fffbeb' }}>
        <div className="absolute top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-10 -right-10 w-40 h-40 bg-yellow-100 rounded-full blur-3xl opacity-60" />

        {/* Company Name - Gold styled */}
        <div className="px-5 py-2 rounded-full mb-3 relative z-10" style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)', border: '2px solid #fbbf24', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.15)' }}>
          <p className="text-sm font-black uppercase tracking-widest" style={{ color: '#92400e' }}>{successData?.denomination}</p>
        </div>

        <h3 className="text-3xl font-black uppercase mb-1 leading-tight relative z-10" style={{ color: '#78350f' }}>{successData?.nom} <span style={{ color: '#b45309' }}>{successData?.prenom}</span></h3>
        <p className="text-sm font-bold mb-2 uppercase tracking-widest relative z-10" style={{ color: '#92400e' }}>{successData?.fonction}</p>
        <p className="text-xs font-black mb-6 px-4 py-1.5 rounded-full relative z-10" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#ffffff', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)' }}>{successData?.pack}</p>
        
        {/* QR Code - Gold framed */}
        <div className="p-4 rounded-[2rem] border-2 relative group mb-6 z-10" style={{ backgroundColor: 'rgba(255,255,255,0.9)', borderColor: '#fbbf24', boxShadow: '0 20px 40px -10px rgba(180, 130, 0, 0.2)' }}>
          <div className="absolute inset-0 rounded-[2rem] opacity-15" style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)' }} />
          <div className="bg-white p-3 rounded-[1.5rem] shadow-sm relative z-10">
            <QRCode value={successData?.firebaseKey || ''} size={150} level="H" fgColor="#78350f" />
          </div>
        </div>
        
        <div className="font-mono font-black text-xs tracking-[0.2em] px-5 py-2.5 rounded-full border-2 relative z-10" style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)', color: '#92400e', borderColor: '#fbbf24' }}>
          {successData?.id}
        </div>
      </div>
      
      {/* Footer - Gold */}
      <div className="py-4 text-center border-t-2 relative overflow-hidden" style={{ backgroundColor: '#fef3c7', borderColor: '#fbbf24' }}>
        <div className="absolute top-0 left-0 w-full h-1.5" style={{ background: 'linear-gradient(90deg, #92400e, #f59e0b, #fbbf24, #f59e0b, #92400e)' }} />
        <span className="text-xs font-black uppercase tracking-widest" style={{ color: '#92400e' }}>★ Badge Sponsor — Accès VIP ★</span>
      </div>
    </div>
  );

  if (isSuccess && successData) {
    const isSponsor = successData.type === 'sponsor';
    return (
      <div className="fixed inset-0 z-[100] p-3 sm:p-4 overflow-y-auto flex">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsSuccess(false)}
          className={`fixed inset-0 backdrop-blur-lg cursor-pointer ${isSponsor ? 'bg-amber-950/80' : 'bg-emerald-950/80'}`}
          aria-label="Fermer le badge"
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

          {isSponsor ? <SponsorBadge /> : <ExhibitorBadge />}

          <div className="mt-6 sm:mt-8 text-center w-full">
            <p className={`text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold shadow-xl inline-flex items-center justify-center gap-2 mb-6 sm:mb-8 border border-white/10 ${isSponsor ? 'bg-amber-800/80' : 'bg-emerald-800/80'}`}>
              <CheckCircle2 className="text-green-400" size={18} />
              Badge généré et téléchargé !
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
                  const prefix = isSponsor ? 'Badge_Sponsor_AJS' : 'Badge_Exposant_AJS';
                  pdf.save(`${prefix}_${successData.nom}_${successData.prenom}.pdf`);
                }}
                className="flex-1 bg-white text-text-main px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 text-sm sm:text-base border border-slate-100"
              >
                <Download size={18} /> Re-télécharger Badge
              </button>
              <button 
                onClick={() => navigate('/')}
                className={`flex-1 text-white px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl sm:rounded-2xl font-bold shadow-lg hover:-translate-y-0.5 transition-all text-sm sm:text-base ${isSponsor ? 'bg-gradient-to-r from-amber-600 to-amber-500 shadow-amber-500/20 hover:shadow-amber-500/40' : 'bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-emerald-500/20 hover:shadow-emerald-500/40'}`}
              >
                Terminer
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <GlassCard className="p-6 md:p-10 max-w-4xl mx-auto bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)] border border-slate-200/80" noTilt>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Tabs */}
          <div className="flex gap-2 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200/80 mb-2">
            <button 
              type="button"
              className={`flex-1 py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 ${formData.type === 'exhibitor' ? 'bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white shadow-md shadow-primary-500/25' : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'}`}
              onClick={() => {
                setFormData(prev => ({...prev, type: 'exhibitor', pack: ''}));
                setPackError(false);
              }}
            >
              {t('register_exhibitor.tab_exh', 'Je suis un Exposant')}
            </button>
            <button 
              type="button"
              className={`flex-1 py-3.5 rounded-xl font-extrabold text-sm transition-all duration-300 ${formData.type === 'sponsor' ? 'bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-white shadow-md shadow-amber-500/25' : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'}`}
              onClick={() => {
                setFormData(prev => ({...prev, type: 'sponsor', pack: ''}));
                setPackError(false);
              }}
            >
              {t('register_exhibitor.tab_sponsor', 'Je suis un Sponsor')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-4 gap-y-4">
            
            {/* Section 1: Responsable de la participation */}
            <div className="md:col-span-12">
              <h3 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-1 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-primary-100 text-primary-700 font-extrabold text-xs">1</span>
                {t('register_exhibitor.form.section1', 'Responsable de la participation')}
              </h3>
            </div>
            
            <div className="md:col-span-4">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.denomination', 'Dénomination de l\'entreprise')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder='Ex: SARL Algeria Job Summit' required value={formData.denomination} onChange={e => setFormData({...formData, denomination: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-4">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.adresse', 'Adresse de l\'entreprise')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Ex: 12 Rue de l'Emploi, Centre des Conventions, Oran" required value={formData.adress_exposant} onChange={e => setFormData({...formData, adress_exposant: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-4">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.wilaya', 'Wilaya')} <span className="text-red-500">*</span></label>
              <select required value={formData.wilaya} onChange={e => setFormData({...formData, wilaya: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm appearance-none">
                <option value="">{t('register_exhibitor.form.wilaya_ph', 'Sélectionnez votre wilaya')}</option>
                {wilayas.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
            
            <div className="md:col-span-3">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.phone', 'Téléphone')} <span className="text-red-500">*</span></label>
              <input type="tel" placeholder="Ex: 0555 12 34 56" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-3">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.email', 'Email professionnel')} <span className="text-red-500">*</span></label>
              <input type="email" placeholder='Ex: contact@entreprise.dz' required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.nom', 'Nom')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder='Ex: Dupont' required value={formData.nom} onChange={e => setFormData({...formData, nom: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.prenom', 'Prénom')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder='Ex: Jean' required value={formData.prenom} onChange={e => setFormData({...formData, prenom: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.fonction', 'Fonction')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder='Ex: DRH, CEO, Gérant...' required value={formData.fonction} onChange={e => setFormData({...formData, fonction: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>

            {/* Section 2: Informations sur l'entreprise */}
            <div className="md:col-span-12 mt-3">
              <h3 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-1 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-primary-100 text-primary-700 font-extrabold text-xs">2</span>
                {t('register_exhibitor.form.section2', 'Informations sur l\'entreprise')}
              </h3>
            </div>
            
            <div className="md:col-span-12">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">{t('register_exhibitor.form.secteur', 'Secteur d\'activité')} <span className="text-red-500">*</span></label>
              <input type="text" placeholder='Ex: Informatique, BTP, Santé...' required value={formData.secteur_activite} onChange={e => setFormData({...formData, secteur_activite: e.target.value})} className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm" />
            </div>

            {/* Section 3: Type de Partenariat / Choix du Pack (OBLIGATOIRE) */}
            <div id="pack-selection-section" className={`md:col-span-12 mt-3 p-4 sm:p-5 rounded-2xl transition-all duration-300 ${packError ? 'bg-red-50/90 border-2 border-red-500 ring-4 ring-red-500/20 shadow-lg' : 'bg-slate-50/50 border border-slate-200/60'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2.5 mb-3">
                <h3 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                  <span className={`inline-flex items-center justify-center w-5 h-5 rounded font-extrabold text-xs transition-colors ${packError ? 'bg-red-500 text-white animate-bounce' : 'bg-primary-100 text-primary-700'}`}>3</span>
                  {formData.type === 'sponsor' ? 'Type de Partenariat (Sponsoring)' : 'Choix du Pack Exposant'} <span className="text-red-500 font-black text-base leading-none">*</span>
                </h3>
                
                {packError ? (
                  <span className="text-xs font-black text-red-600 bg-red-100/90 px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse border border-red-300 shadow-xs">
                    ⚠ Veuillez obligatoirement sélectionner un pack ci-dessous
                  </span>
                ) : formData.pack ? (
                  <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full flex items-center gap-1.5 border border-emerald-200 shadow-xs">
                    ✓ Pack sélectionné : <span className="underline decoration-emerald-500 font-extrabold">{formData.pack}</span>
                  </span>
                ) : (
                  <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full flex items-center gap-1 border border-amber-200">
                    Sélection obligatoire *
                  </span>
                )}
              </div>
            
              <div className={`grid gap-2 ${formData.type === 'sponsor'
                  ? 'grid-cols-1 sm:grid-cols-3'
                  : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-8'
                }`}>
                {(formData.type === 'sponsor' ? sponsorPacks : exhibitorPacks).map((pack, packIndex, arr) => {
                  const packDetails = {
                    'Pack Start': '179 500 DZD HT · 9m² · 01 table + 03 chaises · Desk de réception · Signalétique & moquette · Corbeille + source électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Pack Connect': '236 500 DZD HT · 12m² · 01 table + 03 chaises · Desk de réception · Signalétique & moquette · Corbeille + source électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Pack Impact': '293 500 DZD HT · 15m² · 01 table + 03 chaises · Desk de réception · Signalétique & moquette · Corbeille + source électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Pack Business': '342 000 DZD HT · 18m² · 02 tables + 06 chaises · Desk de réception · Signalétique & moquette · Corbeille + source électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Pack Leadership': '456 000 DZD HT · 24m² · 03 tables + 09 chaises · Zone meeting / entretiens · 02 desks de réception · Signalétique & moquette · Corbeille + électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Pack Signature': '684 000 DZD HT · 36m² · 03 tables + 09 chaises · Zone meeting / entretiens · 02 desks de réception · Signalétique & moquette · Corbeille + électrique · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Stand NU': '17 000 DZD HT / m² (Min. 18m²) · Espace livré brut · Sans cloisons ni mobilier ni moquette · Surface modulable · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Zone Incubateurs': '145 000 DZD HT · 1 à 2 startups ou projets · Table + chaises + signalétique frontale + prise électrique · Mise en avant zone innovation · Visibilité web & réseaux · Accès conférences & ateliers.',
                    'Sponsor Gold': '1 785 000 DZD TTC · 36m² premium · 03 tables + 09 chaises + 02 desks de réception + 02 chauffeuses + table basse · Corbeille + source électrique · 06 repas traiteur/jour · Logo charte média · Animation conférence + panel · Insertion catalogue + emplacement conférence.',
                    'Sponsor Silver': '1 190 000 DZD TTC · 24m² premium · 03 tables + 09 chaises + 02 desks de réception · Corbeille + source électrique · 04 repas traiteur/jour · Logo charte média · Animation conférence + panel · Insertion catalogue + emplacement conférence.',
                    'Sponsor Bronze': '700 000 DZD TTC · 18m² stratégique · 02 tables + 06 chaises + 01 desk de réception · Corbeille + source électrique · 04 repas traiteur/jour · Logo charte média · Visibilité média et réseaux · Insertion catalogue + emplacement conférence.'
                  };

                  const isSelected = formData.pack === pack;
                  const total = arr.length;
                  const edgeZone = total <= 3 ? 1 : 2;
                  const isLeftEdge = packIndex < edgeZone;
                  const isRightEdge = packIndex >= total - edgeZone;
                  const tipPos = isLeftEdge
                    ? 'sm:left-0 sm:translate-x-0 left-1/2 -translate-x-1/2'
                    : isRightEdge
                    ? 'sm:right-0 sm:translate-x-0 left-1/2 -translate-x-1/2'
                    : 'left-1/2 -translate-x-1/2';
                  const arrowPos = isLeftEdge
                    ? 'sm:left-6 sm:translate-x-0 left-1/2 -translate-x-1/2'
                    : isRightEdge
                    ? 'sm:right-6 sm:translate-x-0 left-1/2 -translate-x-1/2'
                    : 'left-1/2 -translate-x-1/2';

                  const detailsText = packDetails[pack] || 'Détails du pack à venir...';
                  const segments = detailsText.split(' · ');

                  return (
                    <label key={pack} className={`relative z-[1] group cursor-pointer px-3 py-3 rounded-xl border text-center font-extrabold text-xs transition-all duration-200 group-hover:z-[60] ${isSelected ? 'border-primary-500 bg-primary-50/90 text-primary-700 ring-2 ring-primary-500/20 scale-[1.02] shadow-sm z-[2]' : 'border-slate-200 bg-slate-50/80 text-slate-700 hover:border-primary-300 hover:bg-white hover:text-slate-900'}`}>
                      <input 
                        type="radio" 
                        name="pack" 
                        value={pack} 
                        checked={isSelected} 
                        onChange={(e) => {
                          setFormData({...formData, pack: e.target.value});
                          setPackError(false);
                        }} 
                        className="hidden" 
                      />
                      {pack}

                      <div
                        className={`absolute bottom-full ${tipPos} mb-2 w-[min(18rem,calc(100vw-1.5rem))] sm:w-72 p-4 bg-slate-900/95 backdrop-blur-md text-white font-normal text-[11px] md:text-xs leading-relaxed rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-[9999] shadow-[0_22px_55px_-12px_rgba(15,23,42,0.7)] ring-1 ring-white/10 pointer-events-none text-left break-words hyphens-auto whitespace-normal overflow-wrap-anywhere`}
                      >
                        <span className="block mb-2 font-black tracking-tight text-primary-200 text-[10px] uppercase leading-tight">{pack}</span>
                        <div className="block text-slate-100/95 space-y-1">
                          {segments.map((seg, i) => (
                            <div key={i} className="flex items-start gap-1.5">
                              <span className={`shrink-0 mt-[1px] font-bold ${i === 0 ? 'text-transparent select-none pointer-events-none' : 'text-primary-300/80'}`}>·</span>
                              <span className={`flex-1 min-w-0 leading-snug ${i === 0 ? 'text-white font-semibold' : ''}`}>{seg}</span>
                            </div>
                          ))}
                        </div>
                        <div className={`absolute top-full ${arrowPos} border-4 border-transparent border-t-slate-900/95`}></div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
            
            {/* Section 4: Message & Objectifs */}
            <div className="md:col-span-12 mt-3">
              <h3 className="text-xs md:text-sm font-black text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-2 mb-1 flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-primary-100 text-primary-700 font-extrabold text-xs">4</span>
                {formData.type === 'sponsor' ? 'Message & Objectifs' : 'Message & Besoins spécifiques'}
              </h3>
            </div>

            <div className="md:col-span-12">
              <label className="block text-slate-800 font-bold text-xs mb-1.5">Message (optionnel)</label>
              <textarea 
                rows="3" 
                placeholder={formData.type === 'sponsor' ? 'Message (optionnel)' : 'Décrivez vos besoins particuliers, questions sur le stand, demandes de personnalisation…'} 
                value={formData.message} 
                onChange={e => setFormData({...formData, message: e.target.value})} 
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 font-medium focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 hover:border-slate-300 hover:bg-white outline-none transition-all shadow-sm resize-none"
              ></textarea>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 hover:from-primary-500 hover:to-primary-600 text-white font-black py-4 px-8 text-base uppercase tracking-wider transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/35 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0 flex items-center justify-center gap-3"
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? 'Envoi en cours...' : 'Soumettre ma demande'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            </button>
          </div>
        </form>
      </GlassCard>
    </motion.div>
  );
}
