import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, FileText, CheckCircle2, Mic, Calendar, MapPin, Loader2, Sparkles, Award, Send } from 'lucide-react';
import { ref, push, serverTimestamp, set } from 'firebase/database';
import { db as database } from '../firebase';
import GlassCard from '../components/GlassCard';
import { useTranslation } from 'react-i18next';
import { sendRegistrationEmail } from '../utils/emailService';
import { trackMetaEvent } from '../utils/metaPixel';

export default function BecomeSpeaker() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    phone: '',
    organisation: '',
    poste: '',
    format: '',
    thematique: '',
    titre: '',
    description: '',
    biographie: '',
    linkedin: '',
    consentement: false
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!formData.consentement) {
        throw new Error('Vous devez accepter les conditions de traitement des données.');
      }

      const speakersRef = ref(database, 'speakers');
      const newSpeakerRef = push(speakersRef);
      const generatedKey = newSpeakerRef.key || `SPK${Date.now()}`;
      const speakerPayload = {
        ...formData,
        createdAt: Date.now(),
        status: 'pending',
        source: sessionStorage.getItem('ajs_source') || 'Site Web'
      };

      let writeConfirmed = false;
      try {
        const clientWrite = set(newSpeakerRef, speakerPayload).then(() => { writeConfirmed = true; });
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1500));
        await Promise.race([clientWrite, timeoutPromise]);
      } catch (clientErr) {
        console.warn("Client RTDB write slow or blocked, triggering HTTPS REST fallback:", clientErr.message);
      }

      if (!writeConfirmed) {
        try {
          const srvRes = await fetch('/api/register-lead', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'speaker',
              id: generatedKey,
              data: speakerPayload,
              source: sessionStorage.getItem('ajs_source') || 'Site Web'
            })
          });
          if (srvRes.ok) {
            writeConfirmed = true;
          }
        } catch (srvErr) {
          console.error("Resilient server speaker registration failed:", srvErr);
        }
      }

      const uniqueId = `AJS-SPK-${generatedKey.replace(/[^a-zA-Z0-9]/g, '').slice(-8).toUpperCase()}`;

      // Envoi automatique de l'email de notification à colloqueculturcom@gmail.com
      // et de confirmation au candidat
      try {
        await sendRegistrationEmail({
          id: uniqueId,
          type: 'intervenant',
          email: formData.email,
          nom: formData.nom,
          prenom: formData.prenom,
          phone: formData.phone,
          organisation: formData.organisation,
          poste: formData.poste,
          format: formData.format,
          thematique: formData.thematique,
          titre: formData.titre,
          description: formData.description,
          biographie: formData.biographie,
          linkedin: formData.linkedin,
          source: sessionStorage.getItem('ajs_source') || 'Site Web'
        });
      } catch (emailErr) {
        console.error('Erreur lors de l\'envoi de l\'email intervenant:', emailErr);
      }

      setSuccess(true);

      // Meta Pixel + CAPI Conversion Tracking (Lead)
      try {
        trackMetaEvent('Lead', {
          content_name: 'Speaker Candidature Application',
          content_category: formData.thematique || 'Intervenant / Speaker',
          status: 'completed'
        }, {
          email: formData.email,
          phone: formData.phone,
          firstName: formData.prenom,
          lastName: formData.nom
        }, {
          eventId: `speaker_${uniqueId}`
        });
      } catch (metaErr) {
        console.warn('[Meta Tracking] Speaker tracking error:', metaErr);
      }
      setFormData({
        prenom: '', nom: '', email: '', phone: '', organisation: '', poste: '',
        format: '', thematique: '', titre: '', description: '',
        biographie: '', linkedin: '', consentement: false
      });
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de l\'envoi de votre candidature.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      
      {/* Hero Section (White-Blue Brand Gradient) */}
      <div className="bg-gradient-to-b from-sky-100/90 via-sky-50/60 to-slate-50 text-slate-900 py-16 md:py-20 relative overflow-hidden border-b border-sky-100">
        <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-secondary-400/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-50 text-secondary-700 font-extrabold text-xs uppercase tracking-wider mb-6 border border-secondary-200/80 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-secondary-500 animate-pulse" />
            {t('speaker_page.tag', 'APPEL À CANDIDATURES OUVERT')}
          </span>

          <h1 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tight text-slate-900 leading-tight">
            Devenez Speaker à l'
            <span className="bg-gradient-to-r from-secondary-500 via-amber-500 to-primary-600 bg-clip-text text-transparent">
              Algeria Job Summit
            </span>
            {' '}Oran 2027
          </h1>

          <p className="text-base md:text-lg text-slate-600 font-medium mb-8 max-w-3xl mx-auto leading-relaxed">
            Partagez votre expertise avec les visiteurs, décideurs, responsables RH, entrepreneurs et professionnels de la formation en Algérie. Soumettez votre candidature et rejoignez les speakers de la 21ᵉ édition de l'Algeria Job Summit.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs md:text-sm font-bold text-slate-700">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl border border-sky-200/80 shadow-xs">
              <Calendar className="w-4 h-4 text-primary-600" />
              10–12 Janvier 2027
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl border border-sky-200/80 shadow-xs">
              <MapPin className="w-4 h-4 text-secondary-500" />
              Centre des Conventions d'Oran — CCO
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-12">
            
            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-500"></span>
                Pourquoi intervenir ?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center shrink-0 shadow-xs">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 mb-1 text-base">Une audience professionnelle & engagée</h3>
                    <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">Partagez votre expertise avec une audience composée de décideurs, recruteurs, responsables RH, entrepreneurs, formateurs et professionnels qualifiés.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0 shadow-xs">
                    <Sparkles className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 mb-1 text-base">Visibilité nationale & internationale</h3>
                    <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">Votre profil sera mis en avant sur le site internet, les réseaux sociaux sponsorisés et les supports média de l’événement.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 shadow-xs">
                    <Mic className="w-6 h-6 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 mb-1 text-base">Des formats d'intervention variés</h3>
                    <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">Keynote, conférence, panel ou atelier : choisissez le format qui valorise le mieux votre message et vos travaux.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 shadow-xs">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 mb-1 text-base">Un réseau de haut niveau</h3>
                    <p className="text-slate-600 text-xs md:text-sm font-medium leading-relaxed">Rejoignez des speakers de premier plan et échangez avec les leaders d’opinion de votre secteur d'activité.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-4 uppercase tracking-tight flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-500"></span>
                Formats disponibles
              </h2>
              <p className="text-slate-600 text-sm font-medium mb-6">Choisissez le format adapté à votre sujet et à votre pédagogie.</p>
              
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:border-primary-300 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-black text-slate-900 uppercase text-sm">Conférence Débat</h3>
                    <span className="text-xs font-extrabold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">15 – 45 min</span>
                  </div>
                  <p className="text-slate-600 text-xs font-medium leading-relaxed">Présentation approfondie suivie d'un échange avec l'auditoire. Idéal pour partager un retour d'expérience ou une étude de cas.</p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:border-primary-300 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-black text-slate-900 uppercase text-sm">Panel d'Experts</h3>
                    <span className="text-xs font-extrabold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">60 – 90 min</span>
                  </div>
                  <p className="text-slate-600 text-xs font-medium leading-relaxed">Table ronde réunissant 3 à 5 intervenants autour d'un modérateur. Espace privilégié de débat et de croisement des visions.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm hover:border-primary-300 transition-all">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-black text-slate-900 uppercase text-sm">Atelier Pratique</h3>
                    <span className="text-xs font-extrabold px-3 py-1 bg-slate-100 text-slate-700 rounded-full">90 – 120 min</span>
                  </div>
                  <p className="text-slate-600 text-xs font-medium leading-relaxed">Session interactive en petit groupe (30 personnes max) pour transmettre des outils, méthodes et compétences concrètes.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary-500"></span>
                Comment ça marche ?
              </h2>
              <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200">
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-secondary-500 text-white flex items-center justify-center text-xs font-black shadow-xs">01</div>
                  <h3 className="font-extrabold text-slate-900 mb-1 uppercase text-sm">Soumettez votre candidature</h3>
                  <p className="text-slate-600 text-xs font-medium">Remplissez le formulaire avec vos coordonnées, la thématique et le format d'intervention souhaité.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-black shadow-xs">02</div>
                  <h3 className="font-extrabold text-slate-900 mb-1 uppercase text-sm">Étude par le comité</h3>
                  <p className="text-slate-600 text-xs font-medium">Le comité de programmation étudie chaque proposition sous 15 jours ouvrables.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-xs font-black">03</div>
                  <h3 className="font-extrabold text-slate-900 mb-1 uppercase text-sm">Confirmation & Briefing</h3>
                  <p className="text-slate-600 text-xs font-medium">Une fois sélectionné(e), vous recevez le programme validé et le dossier logistique.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-xs font-black">04</div>
                  <h3 className="font-extrabold text-slate-900 mb-1 uppercase text-sm">Intervention au Salon</h3>
                  <p className="text-slate-600 text-xs font-medium">Prenez la parole du 10 au 12 janvier 2027 au CCO Oran devant les professionnels de l'emploi.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <GlassCard className="bg-white/95 rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-200/90" noTilt>
              <div className="mb-8 border-b border-slate-100 pb-6">
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">Soumettre ma candidature</h2>
                <p className="text-slate-500 font-medium text-xs md:text-sm">Tous les champs accompagnés d’un astérisque (<span className="text-red-500">*</span>) sont obligatoires.</p>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-800 rounded-xl text-xs font-bold border border-amber-200">
                  <Calendar size={16} className="text-amber-600" /> Appel à candidatures ouvert pour l'édition Oran 2027
                </div>
              </div>

              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 text-emerald-900 p-8 rounded-2xl text-center border border-emerald-200"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-black mb-2">Candidature envoyée avec succès !</h3>
                  <p className="text-emerald-800 text-sm font-medium mb-6">
                    Merci pour votre intérêt. Notre comité de programmation étudiera votre proposition et reviendra vers vous sous 15 jours ouvrables.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-extrabold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-colors shadow-md"
                  >
                    Soumettre une autre proposition
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl text-xs font-bold border border-red-200">
                      {error}
                    </div>
                  )}

                  {/* Vos informations */}
                  <div>
                    <h3 className="text-sm font-black text-slate-900 mb-4 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-primary-100 text-primary-700 font-extrabold text-xs">1</span>
                      Vos Informations Personnelles
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">PRÉNOM <span className="text-red-500">*</span></label>
                        <input required type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Ex: Amina" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">NOM <span className="text-red-500">*</span></label>
                        <input required type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Ex: Benali" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">ADRESSE E-MAIL PROFESSIONNELLE <span className="text-red-500">*</span></label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Ex: amina@organisation.dz" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">NUMÉRO DE TÉLÉPHONE <span className="text-red-500">*</span></label>
                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ex: 0555 12 34 56" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">ORGANISATION <span className="text-red-500">*</span></label>
                        <input required type="text" name="organisation" value={formData.organisation} onChange={handleChange} placeholder="Ex: SARL / Université / Entreprise" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">POSTE / FONCTION <span className="text-red-500">*</span></label>
                        <input required type="text" name="poste" value={formData.poste} onChange={handleChange} placeholder="Ex: Directeur RH, CEO, Formateur..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Proposition */}
                  <div>
                    <h3 className="text-sm font-black text-slate-900 mb-4 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-primary-100 text-primary-700 font-extrabold text-xs">2</span>
                      Votre Proposition d'Intervention
                    </h3>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">FORMAT SOUHAITÉ <span className="text-red-500">*</span></label>
                          <select required name="format" value={formData.format} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm">
                            <option value="">Sélectionnez un format</option>
                            <option value="Conférence">Conférence — 15 à 45 minutes</option>
                            <option value="Panel">Panel d'Experts — 60 à 90 minutes</option>
                            <option value="Atelier">Atelier Pratique — 90 à 120 minutes</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-800">THÉMATIQUE <span className="text-red-500">*</span></label>
                          <select required name="thematique" value={formData.thematique} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm">
                            <option value="">Sélectionnez une thématique</option>
                            <option value="Emploi">Emploi & Marque Employeur</option>
                            <option value="Formation continue">Formation & Développement RH</option>
                            <option value="Entrepreneuriat">Entrepreneuriat & Innovation</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">TITRE DE L'INTERVENTION <span className="text-red-500">*</span></label>
                        <input required type="text" name="titre" value={formData.titre} onChange={handleChange} placeholder="Ex: L'intelligence artificielle comme levier de recrutement" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800 flex justify-between">
                          <span>DESCRIPTION DE L'INTERVENTION <span className="text-red-500">*</span></span>
                          <span className="text-slate-400 font-normal normal-case">200 mots max</span>
                        </label>
                        <textarea required name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Décrivez le contenu, les objectifs et les enseignements clés..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm resize-none"></textarea>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800 flex justify-between">
                          <span>COURTE BIOGRAPHIE <span className="text-red-500">*</span></span>
                          <span className="text-slate-400 font-normal normal-case">100 mots max</span>
                        </label>
                        <textarea required name="biographie" value={formData.biographie} onChange={handleChange} rows="3" placeholder="Présentez votre parcours professionnel et votre expertise..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm resize-none"></textarea>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-800">LIEN PROFIL LINKEDIN <span className="text-red-500">*</span></label>
                        <input required type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/votre-profil" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-900 placeholder:text-slate-400 font-medium focus:bg-white focus:border-primary-500 focus:ring-4 focus:ring-primary-500/15 outline-none transition-all text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Consentement */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-800 mb-2 uppercase tracking-wider">Consentement & Protection des données</h3>
                    <div className="bg-slate-50 p-3.5 rounded-xl text-xs text-slate-600 space-y-1 border border-slate-200/80 mb-4">
                      <p className="font-medium">Conformément à la réglementation applicable en Algérie, vos données personnelles transmises via ce formulaire sont réservées à l'évaluation par le comité de programmation de l'Algeria Job Summit.</p>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        name="consentement"
                        checked={formData.consentement}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 cursor-pointer mt-0.5"
                      />
                      <span className="text-xs text-slate-700 font-semibold group-hover:text-slate-900 transition-colors leading-relaxed">
                        J'accepte le traitement de mes données personnelles dans le cadre de ma candidature speaker pour l'Algeria Job Summit Oran 2027. *
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <><Loader2 className="animate-spin" size={18} /> Envoi en cours...</>
                    ) : (
                      <><Send size={18} /> Soumettre Ma Candidature</>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
            
            {/* Speakers existants */}
            <div className="mt-8 text-center bg-slate-900 text-white rounded-3xl p-8 flex flex-col items-center justify-center shadow-xl border border-slate-800">
              <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tight">Découvrez le programme et les intervenants</h3>
              <p className="text-slate-400 text-xs font-medium max-w-md mb-6">Consultez les sessions prévues et le calendrier des présentations de l'Algeria Job Summit.</p>
              <Link to="/#programme" className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-secondary-500 via-secondary-600 to-amber-500 text-white font-extrabold rounded-xl hover:scale-105 shadow-md transition-all text-xs uppercase tracking-wider">
                Voir Le Programme
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
