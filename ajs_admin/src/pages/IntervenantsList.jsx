import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { ref, get, update, remove, onValue } from 'firebase/database';
import { Search, Download, Check, X, Mic, ExternalLink, Loader2, Phone } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function IntervenantsList() {
  const [speakers, setSpeakers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [updating, setUpdating] = useState(null);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    const speakersRef = ref(db, 'speakers');
    const unsubscribe = onValue(speakersRef, (snapshot) => {
      try {
        const data = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            data.push({ id: childSnapshot.key, ...childSnapshot.val() });
          });
        }
        
        // Sort newest first
        data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setSpeakers(data);
      } catch (error) {
        console.error("Error processing speakers:", error);
      } finally {
        setLoading(false);
      }
    }, (error) => {
      console.error("Error fetching speakers listener:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    setUpdating(id);
    try {
      await update(ref(db, `speakers/${id}`), { status: newStatus });
      setSpeakers(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setUpdating(null);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette demande ?")) {
      setUpdating(id);
      try {
        await remove(ref(db, `speakers/${id}`));
        setSpeakers(prev => prev.filter(s => s.id !== id));
      } catch (error) {
        console.error("Error deleting speaker:", error);
      } finally {
        setUpdating(null);
      }
    }
  };

  const filteredSpeakers = speakers.filter(s => 
    `${s.nom || ''} ${s.prenom || ''}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.organisation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.thematique?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.titre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useGSAP(() => {
    if (loading || filteredSpeakers.length === 0) return;
    gsap.fromTo('tbody tr', 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.03, ease: 'power2.out' }
    );
  }, { scope: containerRef, dependencies: [loading, filteredSpeakers.length] });

  return (
    <div ref={containerRef} className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
            Demandes d'Intervenants
          </h1>
          <p className="text-text-muted font-medium">Consultez et gérez les candidatures des speakers.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher par nom, tél, email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 backdrop-blur-md border border-border-subtle rounded-xl pl-10 pr-4 py-2 text-text-main focus:border-primary-500 outline-none transition-all shadow-sm text-sm"
            />
          </div>
        </div>
      </div>

      <GlassCard noTilt className="p-0 overflow-hidden border-border-subtle hover:shadow-2xl transition-shadow duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-border-subtle">
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Intervenant</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Contact & Téléphone</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Organisation</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Format & Thématique</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Titre proposé</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Statut</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-text-muted">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
                      <span>Chargement...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredSpeakers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-text-muted bg-white/50">Aucune demande trouvée.</td>
                </tr>
              ) : (
                filteredSpeakers.map((speaker) => (
                  <tr key={speaker.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-pink-500/10 text-pink-600 flex items-center justify-center font-bold text-sm border border-pink-500/20">
                          <Mic size={16} />
                        </div>
                        <div>
                          <span className="font-bold text-text-main block">{speaker.nom} {speaker.prenom}</span>
                          <span className="text-xs text-text-muted">{speaker.poste}</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1.5">
                        <span className="text-sm font-medium break-all text-text-muted">{speaker.email}</span>
                        {speaker.phone ? (
                          <a 
                            href={`tel:${speaker.phone}`} 
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100 transition-all w-fit shadow-xs"
                            title="Appeler cet intervenant"
                          >
                            <Phone size={12} className="text-emerald-600 shrink-0" />
                            <span>{speaker.phone}</span>
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400 italic">Non renseigné</span>
                        )}
                        {speaker.linkedin && (
                          <a href={speaker.linkedin} target="_blank" rel="noreferrer" className="text-xs text-primary-500 hover:underline flex items-center gap-1 w-fit font-medium">
                            LinkedIn <ExternalLink size={10} />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-text-main font-semibold">
                      {speaker.organisation}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100 w-fit">
                          {speaker.format}
                        </span>
                        <span className="text-xs text-text-muted font-medium">{speaker.thematique}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-text-main font-medium max-w-[200px] truncate" title={speaker.titre}>
                        {speaker.titre}
                      </p>
                    </td>
                    <td className="p-4">
                      {speaker.status === 'accepted' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                          <Check size={12} /> Accepté
                        </span>
                      ) : speaker.status === 'rejected' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-200">
                          <X size={12} /> Refusé
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-600 border border-amber-200">
                          En attente
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => setSelectedSpeaker(speaker)}
                          className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-xs font-bold"
                          title="Voir détails"
                        >
                          Détails
                        </button>
                        {updating === speaker.id ? (
                          <Loader2 size={18} className="animate-spin text-slate-400" />
                        ) : (
                          <>
                            {speaker.status !== 'accepted' && (
                              <button 
                                onClick={() => handleUpdateStatus(speaker.id, 'accepted')}
                                className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                title="Accepter"
                              >
                                <Check size={18} />
                              </button>
                            )}
                            {speaker.status !== 'rejected' && (
                              <button 
                                onClick={() => handleUpdateStatus(speaker.id, 'rejected')}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Refuser"
                              >
                                <X size={18} />
                              </button>
                            )}
                            <button 
                                onClick={() => handleDelete(speaker.id)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Supprimer"
                              >
                                <X size={18} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Modal Détails Speaker */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
                <Mic size={20} className="text-pink-500" />
                Détails de l'intervention
              </h3>
              <button onClick={() => setSelectedSpeaker(null)} className="text-slate-400 hover:text-red-500 transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="flex gap-4 items-start">
                <div className="w-16 h-16 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center font-bold text-2xl border border-pink-100 shrink-0">
                  {selectedSpeaker.nom?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">{selectedSpeaker.prenom} {selectedSpeaker.nom}</h4>
                  <p className="text-primary-600 font-medium">{selectedSpeaker.poste} @ {selectedSpeaker.organisation}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2.5 text-sm">
                    <a href={`mailto:${selectedSpeaker.email}`} className="text-slate-600 hover:text-primary-600 hover:underline font-medium flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
                      <span>✉ {selectedSpeaker.email}</span>
                    </a>
                    {selectedSpeaker.phone && (
                      <a href={`tel:${selectedSpeaker.phone}`} className="hover:text-emerald-700 font-bold text-emerald-800 flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 px-3 py-1 rounded-lg border border-emerald-200 transition-colors shadow-xs">
                        <Phone size={14} className="text-emerald-600" />
                        <span>{selectedSpeaker.phone}</span>
                      </a>
                    )}
                    {selectedSpeaker.linkedin && (
                      <a href={selectedSpeaker.linkedin} target="_blank" rel="noreferrer" className="text-primary-600 hover:text-primary-700 hover:underline font-medium flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-lg border border-blue-200">
                        Profil LinkedIn <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-slate-900">Titre de l'intervention</h5>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700">
                      {selectedSpeaker.format} - {selectedSpeaker.thematique}
                    </span>
                  </div>
                  <p className="text-slate-700 font-medium">{selectedSpeaker.titre}</p>
                </div>
                
                <div>
                  <h5 className="font-bold text-slate-900 text-sm mb-1">Description</h5>
                  <p className="text-slate-600 text-sm leading-relaxed">{selectedSpeaker.description}</p>
                </div>
              </div>
              
              <div>
                <h5 className="font-bold text-slate-900 text-sm mb-2">Biographie</h5>
                <p className="text-slate-600 text-sm leading-relaxed p-4 bg-white border border-slate-200 rounded-xl">
                  {selectedSpeaker.biographie}
                </p>
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setSelectedSpeaker(null)}
                className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-200 bg-slate-100 rounded-xl transition-colors"
              >
                Fermer
              </button>
              {selectedSpeaker.status !== 'accepted' && (
                <button 
                  onClick={() => {
                    handleUpdateStatus(selectedSpeaker.id, 'accepted');
                    setSelectedSpeaker(null);
                  }}
                  className="px-4 py-2 font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-colors flex items-center gap-2"
                >
                  <Check size={16} /> Accepter
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
