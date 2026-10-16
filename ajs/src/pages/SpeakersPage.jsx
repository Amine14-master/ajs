import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Users, FileText, CheckCircle2, Mic, Calendar, MapPin, Loader2 } from 'lucide-react';
import { ref, push, serverTimestamp } from 'firebase/database';
import { database } from '../firebase';

export default function SpeakersPage() {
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
      await push(speakersRef, {
        ...formData,
        createdAt: serverTimestamp(),
        status: 'pending' // pending, accepted, rejected
      });

      setSuccess(true);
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
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      {/* Hero Section */}
      <div className="bg-navy-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-300 font-semibold text-sm mb-6 border border-blue-500/30">
            APPEL À CANDIDATURES OUVERT
          </span>
          <h1 className="text-4xl md:text-5xl font-black mb-6 uppercase">
            Devenez Speaker à l'Algeria Job Summit Oran 2027
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Partagez votre expertise avec les visiteurs, décideurs, responsables RH, entrepreneurs et professionnels de la formation en Algérie. Soumettez votre candidature et rejoignez les speakers de la 21ᵉ édition de l'Algeria Job Summit.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              10–12 Janvier 2027
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-pink-400" />
              Centre de Conventions d'Oran — CCO
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-12">
            
            <section>
              <h2 className="text-2xl font-black text-text-main mb-6 uppercase">Pourquoi intervenir ?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-main mb-1">Une audience professionnelle et engagée</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">Partagez votre expertise avec une audience composée de décideurs, recruteurs, responsables RH, entrepreneurs, formateurs, étudiants et professionnels.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-main mb-1">Visibilité nationale et internationale</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">Votre profil sera mis en avant sur le site internet, les réseaux sociaux et les différents supports de communication de l’événement.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center shrink-0">
                    <Mic className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-text-main mb-1">Des formats variés</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">Keynote, conférence, panel ou atelier : choisissez le format qui correspond le mieux à votre message.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black text-text-main mb-6 uppercase">Formats disponibles</h2>
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-text-main">Conférence Débat</h3>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">15-30-45 min</span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">Une présentation approfondie consacrée à une thématique, suivie d’une séance de questions-réponses. Un format idéal pour partager une expérience ou présenter une étude de cas.</p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-text-main">Panel</h3>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">90-120 min</span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">Une table ronde réunissant trois à cinq intervenants, animée par un modérateur. Un espace d’échange, de débat et de confrontation des perspectives.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-text-main">Atelier</h3>
                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded">90-120 min</span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">Une session pratique organisée en petit groupe de 30 personnes maximum. Un format idéal pour transmettre des méthodes, des compétences et des outils concrets.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black text-text-main mb-6 uppercase">Comment ça marche ?</h2>
              <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold">1</div>
                  <h3 className="font-bold text-text-main mb-1">Soumettez votre candidature</h3>
                  <p className="text-slate-600 text-sm">Remplissez le formulaire avec vos informations, le sujet proposé et le format souhaité.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">2</div>
                  <h3 className="font-bold text-text-main mb-1">Étude par le comité</h3>
                  <p className="text-slate-600 text-sm">Le comité de programmation étudie chaque candidature dans un délai indicatif de 15 jours ouvrables.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">3</div>
                  <h3 className="font-bold text-text-main mb-1">Confirmation et Brief</h3>
                  <p className="text-slate-600 text-sm">Si votre candidature est sélectionnée, vous recevrez une confirmation ainsi qu’un brief complet de l’événement.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">4</div>
                  <h3 className="font-bold text-text-main mb-1">Votre intervention à l'AJS</h3>
                  <p className="text-slate-600 text-sm">Prenez la parole devant le public de l’Algeria Job Summit, du 10 au 12 janvier 2027.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
              <div className="mb-8 border-b border-slate-100 pb-8">
                <h2 className="text-3xl font-black text-text-main mb-2 uppercase">Soumettre ma candidature</h2>
                <p className="text-slate-500">Tous les champs accompagnés d’un astérisque (*) sont obligatoires.</p>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-lg text-sm font-medium">
                  <Calendar size={16} /> Date limite : À confirmer
                </div>
              </div>

              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 text-emerald-800 p-8 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Candidature envoyée avec succès !</h3>
                  <p className="text-emerald-700/80 mb-6">
                    Merci pour votre intérêt. Notre comité de programmation étudiera votre proposition et reviendra vers vous sous 15 jours ouvrables.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors"
                  >
                    Soumettre une autre proposition
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {error && (
                    <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
                      {error}
                    </div>
                  )}

                  {/* Vos informations */}
                  <div>
                    <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
                      <Users size={20} className="text-blue-500" />
                      1. Vos Informations
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Prénom *</label>
                        <input required type="text" name="prenom" value={formData.prenom} onChange={handleChange} placeholder="Exemple : Amina" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Nom *</label>
                        <input required type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder="Exemple : Benali" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Adresse e-mail professionnelle *</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Exemple : amina@organisation.dz" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Numéro de téléphone *</label>
                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ex: 0555 12 34 56" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Organisation *</label>
                        <input required type="text" name="organisation" value={formData.organisation} onChange={handleChange} placeholder="Exemple : Nom de votre organisation" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Poste / Fonction *</label>
                        <input required type="text" name="poste" value={formData.poste} onChange={handleChange} placeholder="Ex: Responsable des ressources humaines" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Proposition */}
                  <div>
                    <h3 className="text-lg font-bold text-text-main mb-4 flex items-center gap-2">
                      <FileText size={20} className="text-pink-500" />
                      2. Votre proposition d'intervention
                    </h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-sm font-semibold text-slate-700">Format souhaité *</label>
                          <select required name="format" value={formData.format} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                            <option value="">Sélectionnez un format</option>
                            <option value="Conférence">Conférence — 45 à 60 minutes</option>
                            <option value="Panel">Panel — 60 à 90 minutes</option>
                            <option value="Atelier">Atelier — 90 à 120 minutes</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-sm font-semibold text-slate-700">Thématique *</label>
                          <select required name="thematique" value={formData.thematique} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                            <option value="">Sélectionnez une thématique</option>
                            <option value="Emploi">Emploi</option>
                            <option value="Formation continue">Formation continue</option>
                            <option value="Entrepreneuriat">Entrepreneuriat</option>
                          </select>
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Titre de l'intervention *</label>
                        <input required type="text" name="titre" value={formData.titre} onChange={handleChange} placeholder="Ex: L'IA comme levier de transformation..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      
                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700 flex justify-between">
                          Description de l'intervention *
                          <span className="text-slate-400 font-normal">200 mots max</span>
                        </label>
                        <textarea required name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Décrivez le contenu, les objectifs et les points essentiels..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"></textarea>
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700 flex justify-between">
                          Courte biographie *
                          <span className="text-slate-400 font-normal">100 mots max</span>
                        </label>
                        <textarea required name="biographie" value={formData.biographie} onChange={handleChange} rows="3" placeholder="Présentez brièvement votre parcours et votre expertise..." className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"></textarea>
                      </div>

                      <div className="space-y-1">
                        <label className="text-sm font-semibold text-slate-700">Lien LinkedIn *</label>
                        <input required type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/votre-profil" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Consentement */}
                  <div>
                    <h3 className="text-sm font-bold text-text-main mb-3 uppercase">Traitement des données personnelles</h3>
                    <div className="bg-slate-50 p-4 rounded-xl text-xs text-slate-600 mb-4 space-y-2">
                      <p>Conformément à la réglementation algérienne applicable à la protection des personnes dans le traitement des données à caractère personnel, l’Algeria Job Summit vous informe que vos données sont collectées dans le cadre de votre candidature en qualité de speaker.</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li>Vos données sont traitées de manière confidentielle et sécurisée.</li>
                        <li>Elles ne sont pas communiquées à des tiers sans votre consentement explicite.</li>
                        <li>Elles seront supprimées après l’événement, sauf accord contraire.</li>
                        <li>Vous disposez d’un droit d’accès, de rectification et de retrait de votre consentement.</li>
                      </ul>
                      <p>Pour exercer vos droits : contact@algeriajobsummit.com</p>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center pt-1">
                        <input 
                          type="checkbox" 
                          name="consentement"
                          checked={formData.consentement}
                          onChange={handleChange}
                          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                        />
                      </div>
                      <span className="text-sm text-slate-700 font-medium group-hover:text-text-main transition-colors">
                        Je déclare avoir lu et compris les conditions relatives au traitement de mes données personnelles et j'y consens en toute connaissance de cause. *
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <><Loader2 className="animate-spin" size={20} /> Envoi en cours...</>
                    ) : (
                      'Soumettre ma candidature'
                    )}
                  </button>
                </form>
              )}
            </div>
            
            {/* Speakers existants */}
            <div className="mt-8 text-center bg-navy-900 rounded-3xl p-8 flex flex-col items-center justify-center border border-navy-800">
              <h3 className="text-xl font-bold text-white mb-4">Découvrez les speakers déjà confirmés pour l'édition 2027</h3>
              <Link to="/#programme" className="inline-block px-8 py-3 bg-white text-text-main font-bold rounded-xl hover:bg-slate-100 transition-colors">
                VOIR LES SPEAKERS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
