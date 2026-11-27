import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { ref, query, orderByChild, equalTo, get, update } from 'firebase/database';
import { Check, X, Building2 } from 'lucide-react';
import { cn } from '../components/Sidebar';
import GlassCard from '../components/GlassCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function ApprovalRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const [exhSnap, spoSnap, spkSnap] = await Promise.all([
        get(ref(db, 'exhibitors')), 
        get(ref(db, 'sponsors')),
        get(ref(db, 'speakers'))
      ]);
      
      const data = [];
      if (exhSnap.exists()) {
        exhSnap.forEach(child => {
          const val = child.val();
          if (val.status === 'pending') {
            data.push({ id: child.key, collection: 'exhibitors', ...val });
          }
        });
      }
      if (spoSnap.exists()) {
        spoSnap.forEach(child => {
          const val = child.val();
          if (val.status === 'pending') {
            data.push({ id: child.key, collection: 'sponsors', ...val });
          }
        });
      }
      if (spkSnap.exists()) {
        spkSnap.forEach(child => {
          const val = child.val();
          if (val.status === 'pending') {
            data.push({ 
              id: child.key, 
              collection: 'speakers', 
              ...val, 
              denomination: `${val.nom || ''} ${val.prenom || ''}`.trim() || 'Intervenant',
              companyName: `${val.nom || ''} ${val.prenom || ''}`.trim() || 'Intervenant',
              secteur_activite: val.thematique || val.format || 'Intervention'
            });
          }
        });
      }
      
      // Sort by date (newest first)
      data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      
      setRequests(data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  useGSAP(() => {
    if (loading || requests.length === 0) return;
    gsap.fromTo('.request-card', 
      { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
    );
  }, { scope: containerRef, dependencies: [loading, requests.length] });

  const handleAction = async (id, collectionName, newStatus) => {
    try {
      const docRef = ref(db, `${collectionName}/${id}`);
      await update(docRef, { status: newStatus });
      // Remove from list
      setRequests(prev => prev.filter(r => r.id !== id));
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Une erreur s'est produite lors de la mise à jour.");
    }
  };

  return (
    <div ref={containerRef} className="space-y-6 pb-12">
      <div>
        <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
          Demandes d'Inscription
        </h1>
        <p className="text-text-muted font-medium">Examinez et validez les nouvelles entreprises souhaitant participer.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full flex flex-col items-center justify-center min-h-[40vh] gap-4">
            <div className="w-10 h-10 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
            <div className="text-text-muted font-medium animate-pulse">Chargement des demandes...</div>
          </div>
        ) : requests.length === 0 ? (
          <div className="col-span-full p-12 text-center text-text-muted bg-white/70 backdrop-blur-md rounded-2xl border border-border-subtle shadow-sm">
            Aucune demande en attente.
          </div>
        ) : (
          requests.map(request => (
            <GlassCard key={request.id} noTilt className="request-card opacity-0 flex flex-col p-0 overflow-hidden border-border-subtle hover:border-primary-500/30 hover:scale-[1.02] hover:shadow-2xl transition-all duration-300">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                    request.collection === 'exhibitors' ? "bg-primary-500/10 text-primary-500 border border-primary-500/20" : "bg-accent-orange/10 text-accent-orange border border-accent-orange/20"
                  )}>
                    {request.collection === 'exhibitors' ? 'Exposant' : 'Sponsor'}
                  </span>
                  <span className="text-text-muted text-xs font-medium">
                    {request.createdAt?.toDate ? request.createdAt.toDate().toLocaleDateString('fr-FR') : new Date(request.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-black/5 rounded-xl flex items-center justify-center p-2 border border-border-subtle shrink-0">
                    {request.logo ? (
                      <img src={request.logo} alt="Logo" className="max-w-full max-h-full object-contain" />
                    ) : (
                      <Building2 className="text-text-muted" size={24} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-main line-clamp-1">{request.denomination || 'Non renseigné'}</h3>
                    <p className="text-text-muted text-sm line-clamp-1">{request.secteur_activite || request.industry || 'Secteur non défini'}</p>
                    <p className="text-xs text-text-muted mt-1">Pack : <strong className="text-primary-500">{request.pack || 'Non spécifié'}</strong></p>
                  </div>
                </div>
 
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-text-muted">Représentant:</span>
                    <span className="text-text-main font-semibold text-right">{request.nom} {request.prenom} <span className="text-xs text-text-muted font-normal">({request.fonction})</span></span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-text-muted">Email:</span>
                    <span className="text-text-main font-semibold text-right break-all">{request.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-text-muted">Téléphone:</span>
                    <span className="text-text-main font-semibold text-right">{request.phone} {request.telephone_2 && ` / ${request.telephone_2}`}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <span className="text-text-muted">Wilaya:</span>
                    <span className="text-text-main font-semibold text-right">{request.wilaya || 'Non renseigné'}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-text-muted block mb-1">Message:</span>
                    <p className="text-text-main text-xs bg-slate-50 p-2.5 rounded-xl border border-border-subtle h-20 overflow-y-auto leading-relaxed">
                      {request.message || 'Aucun message.'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex border-t border-border-subtle bg-slate-50/50">
                <button 
                  onClick={() => handleAction(request.id, request.collection, 'declined')}
                  className="flex-1 py-4 flex items-center justify-center gap-2 text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-colors font-bold text-sm"
                >
                  <X size={18} /> Refuser
                </button>
                <div className="w-px bg-border-subtle" />
                <button 
                  onClick={() => handleAction(request.id, request.collection, 'approved')}
                  className="flex-1 py-4 flex items-center justify-center gap-2 text-primary-500 hover:text-primary-600 hover:bg-primary-500/10 transition-colors font-bold text-sm"
                >
                  <Check size={18} /> Accepter
                </button>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
}
