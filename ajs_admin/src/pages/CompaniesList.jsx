import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { db } from '../firebase';
import { ref, get, update, remove, push, set, onValue } from 'firebase/database';
import { Building2, Search, Download, Trash2, Edit, Plus, QrCode } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import EditCompanyModal from '../components/EditCompanyModal';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { Html5Qrcode } from 'html5-qrcode';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, X, Check, Camera as CameraIcon } from 'lucide-react';

export default function CompaniesList() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('Exposant');
  const [editingCompany, setEditingCompany] = useState(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let exhibitorsData = [];
    let sponsorsData = [];

    const updateCombined = () => {
      const data = [...exhibitorsData, ...sponsorsData];
      data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      setCompanies(data);
      setLoading(false);
    };

    const unsubExhibitors = onValue(ref(db, 'exhibitors'), (snap) => {
      const list = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key, collection: 'Exposant', ...child.val() });
        });
      }
      exhibitorsData = list;
      updateCombined();
    }, (err) => {
      console.error("Error fetching exhibitors:", err);
      setLoading(false);
    });

    const unsubSponsors = onValue(ref(db, 'sponsors'), (snap) => {
      const list = [];
      if (snap.exists()) {
        snap.forEach((child) => {
          list.push({ id: child.key, collection: 'Sponsor', ...child.val() });
        });
      }
      sponsorsData = list;
      updateCombined();
    }, (err) => {
      console.error("Error fetching sponsors:", err);
      setLoading(false);
    });

    return () => {
      unsubExhibitors();
      unsubSponsors();
    };
  }, []);

  const filteredCompanies = companies.filter(c => 
    c.collection === activeTab &&
    ((c.denomination || c.companyName || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
    (c.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (c.secteur_activite || c.industry || '').toLowerCase().includes(searchTerm.toLowerCase()))
  );

  useEffect(() => {
    let html5QrCode;
    if (scannerOpen) {
      html5QrCode = new Html5Qrcode("reader");
      const config = { fps: 10, qrbox: { width: 250, height: 250 } };
      
      const handleScan = async (decodedText) => {
        setScanResult(decodedText);
        try { await html5QrCode.stop(); } catch (e) { console.error("Stop failed", e); }
        
        let targetId = decodedText;
        if (decodedText.startsWith('AJS-SPO-') || decodedText.startsWith('AJS-EXH-')) {
           const found = companies.find(c => {
             const cType = c.collection === 'Sponsor' ? 'SPO' : 'EXH';
             const cId = `AJS-${cType}-${c.id.substring(1, 9).toUpperCase()}`;
             return cId === decodedText;
           });
           if (found) targetId = found.id;
           else console.error("Entreprise non trouvée pour cet ID:", decodedText);
        }

        try {
          const targetCompany = companies.find(c => c.id === targetId);
          if (targetCompany) {
            const dbCollection = targetCompany.collection === 'Exposant' ? 'exhibitors' : 'sponsors';
            await update(ref(db, `${dbCollection}/${targetId}`), { status: 'scanné' });
            setCompanies(prev => prev.map(c => c.id === targetId ? { ...c, status: 'scanné' } : c));
          }
          setTimeout(() => { setScannerOpen(false); setScanResult(null); }, 3000);
        } catch (error) { console.error("Error updating status:", error); }
      };

      html5QrCode.start(
        { facingMode: { exact: "environment" } }, config, handleScan, () => {}
      ).catch((err) => {
        console.warn("Exact environment failed, falling back...");
        html5QrCode.start({ facingMode: "environment" }, config, handleScan, () => {}).catch(e => console.error(e));
      });
    }
    
    return () => {
      if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().then(() => html5QrCode.clear()).catch(e => console.error(e));
      }
    };
  }, [scannerOpen]);

  const handleDelete = async (id, collection) => {
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer ce ${collection.toLowerCase()} ?`)) return;
    
    try {
      const dbCollection = collection === 'Exposant' ? 'exhibitors' : 'sponsors';
      await remove(ref(db, `${dbCollection}/${id}`));
      setCompanies(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      alert("Une erreur s'est produite lors de la suppression.");
    }
  };

  const handleStatusChange = async (id, collection, newStatus) => {
    try {
      const dbCollection = collection === 'Exposant' ? 'exhibitors' : 'sponsors';
      await update(ref(db, `${dbCollection}/${id}`), { status: newStatus });
      setCompanies(prev => prev.map(c => 
        c.id === id ? { ...c, status: newStatus } : c
      ));
    } catch (error) {
      console.error("Erreur lors du changement de statut:", error);
      alert("Une erreur s'est produite lors de la mise à jour.");
    }
  };

  const handleSaveEdit = async (id, collection, updatedData) => {
    try {
      const targetCollection = collection || (activeTab === 'Sponsor' ? 'Sponsor' : 'Exposant');
      const dbCollection = targetCollection === 'Exposant' ? 'exhibitors' : 'sponsors';
      
      if (id) {
        const previousCollection = editingCompany?.collection;
        if (previousCollection && previousCollection !== targetCollection) {
          const oldDbCollection = previousCollection === 'Exposant' ? 'exhibitors' : 'sponsors';
          const { id: _id, collection: _col, isNew: _isNew, ...existingFields } = editingCompany;
          const mergedData = { ...existingFields, ...updatedData };
          await set(ref(db, `${dbCollection}/${id}`), mergedData);
          await remove(ref(db, `${oldDbCollection}/${id}`));
          setCompanies(prev => prev.map(c =>
            c.id === id ? { ...c, ...mergedData, collection: targetCollection } : c
          ));
        } else {
          await update(ref(db, `${dbCollection}/${id}`), updatedData);
          setCompanies(prev => prev.map(c => 
            c.id === id ? { ...c, ...updatedData, collection: targetCollection } : c
          ));
        }
      } else {
        const newRef = push(ref(db, dbCollection));
        const newData = { ...updatedData, createdAt: Date.now() };
        await set(newRef, newData);
        setCompanies(prev => [{ id: newRef.key, collection: targetCollection, ...newData }, ...prev].sort((a, b) => b.createdAt - a.createdAt));
      }
      
      setEditingCompany(null);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      alert("Une erreur s'est produite lors de la sauvegarde.");
    }
  };

  useGSAP(() => {
    if (loading || filteredCompanies.length === 0) return;
    gsap.fromTo('tbody tr', 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power2.out' }
    );
  }, { scope: containerRef, dependencies: [loading, filteredCompanies.length, activeTab] });

  return (
    <div ref={containerRef} className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
            Entreprises
          </h1>
          <p className="text-text-muted font-medium">Gerez et consultez la liste des entreprises approuvees.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          <div className="flex bg-white/50 backdrop-blur-md p-1 rounded-xl border border-border-subtle w-full md:w-auto">
            <button 
              onClick={() => setActiveTab('Exposant')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'Exposant' ? 'bg-white shadow-sm text-primary-500' : 'text-text-muted hover:text-text-main'}`}
            >
              Exposants
            </button>
            <button 
              onClick={() => setActiveTab('Sponsor')}
              className={`flex-1 md:flex-none px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'Sponsor' ? 'bg-white shadow-sm text-accent-orange' : 'text-text-muted hover:text-text-main'}`}
            >
              Sponsors
            </button>
            <Link
              to="/partenaires"
              className="flex-1 md:flex-none px-5 py-2 rounded-lg font-bold text-sm text-center text-text-muted hover:text-primary-500 transition-all"
            >
              Partenaires
            </Link>
          </div>
          <div className="relative flex-1 w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 backdrop-blur-md border border-border-subtle rounded-xl pl-10 pr-4 py-2 text-text-main focus:border-primary-500 outline-none transition-all shadow-sm"
            />
          </div>
          <Link
            to="/submit"
            className="bg-gradient-to-r from-[#123f78] to-[#0c58cb] hover:opacity-95 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105 font-bold"
          >
            <QrCode size={18} /> Submit QR
          </Link>
          <button onClick={() => setEditingCompany({ isNew: true, collection: activeTab })} className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105">
            <Plus size={18} /> Ajouter
          </button>
          <button onClick={() => setScannerOpen(true)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105">
            <CameraIcon size={18} /> Scanner
          </button>
          <button className="bg-white/60 backdrop-blur-md border border-border-subtle hover:bg-black/5 text-text-main px-4 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      <AnimatePresence>
        {scannerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <Camera size={20} className="text-primary-500" />
                  Scanner un badge
                </h3>
                <button onClick={() => setScannerOpen(false)} className="text-slate-400 hover:text-red-500 transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-6 flex-1 flex flex-col items-center justify-center min-h-[300px]">
                {scanResult ? (
                  <div className="text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check size={40} />
                    </div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">Badge Scanné !</h4>
                    <p className="text-slate-500 font-medium">L'ID {scanResult} a été marqué comme présent.</p>
                  </div>
                ) : (
                  <div id="reader" className="w-full min-h-[250px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <GlassCard noTilt className="p-0 overflow-hidden hover:shadow-2xl transition-shadow duration-500 border-none shadow-none">
        <div className="overflow-x-auto min-h-[75vh] custom-scrollbar">
          <table className="w-full text-left border-collapse relative">
            <thead className="sticky top-0 bg-slate-50/80 backdrop-blur-md z-10">
              <tr>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Entreprise</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Type</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Secteur</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Representant</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Email</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Téléphone</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Date</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Status</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="p-8 text-center text-text-muted">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
                      <span>Chargement...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredCompanies.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-12 text-center text-text-muted bg-white/50">Aucune entreprise trouvee.</td>
                </tr>
              ) : (
                filteredCompanies.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center border border-border-subtle overflow-hidden shrink-0">
                          {company.logo ? (
                            <img src={company.logo} alt={company.denomination} className="w-full h-full object-cover" />
                          ) : (
                            <Building2 className="text-text-muted" size={18} />
                          )}
                        </div>
                        <span className="font-bold text-text-main">{company.denomination || company.companyName}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        company.collection === 'Exposant' ? 'bg-primary-500/10 text-primary-500 border border-primary-500/20' : 'bg-accent-orange/10 text-accent-orange border border-accent-orange/20'
                      }`}>
                        {company.collection}
                      </span>
                    </td>
                    <td className="p-4 text-text-muted font-medium">{company.secteur_activite || company.industry}</td>
                    <td className="p-4 text-text-main">
                      <div className="flex flex-col">
                        <span className="font-semibold">{company.nom} {company.prenom}</span>
                        <span className="text-xs text-text-muted font-medium">{company.fonction}</span>
                      </div>
                    </td>
                    <td className="p-4 text-text-muted font-medium text-sm">
                      <span className="break-all">{company.email}</span>
                    </td>
                    <td className="p-4 text-text-muted font-medium text-sm whitespace-nowrap">
                      {company.phone || '-'}
                    </td>
                    <td className="p-4 text-text-muted font-medium text-sm whitespace-nowrap">
                      {company.createdAt ? new Date(company.createdAt).toLocaleDateString('fr-FR') : '-'}
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        company.status === 'approved' || company.status === 'accepted' ? 'bg-green-500/10 text-green-600 border border-green-500/20' :
                        company.status === 'scanné' ? 'bg-purple-500/10 text-purple-600 border border-purple-500/20' :
                        company.status === 'pending' ? 'bg-yellow-500/10 text-yellow-600 border border-yellow-500/20' :
                        company.status === 'declined' ? 'bg-red-500/10 text-red-600 border border-red-500/20' :
                        'bg-slate-500/10 text-slate-600 border border-slate-500/20'
                      }`}>
                        {company.status === 'approved' || company.status === 'accepted' ? 'Accepté' :
                         company.status === 'pending' ? 'En attente' :
                         company.status === 'declined' ? 'Refusé' :
                         company.status === 'scanné' ? 'Scanné' :
                         (company.status || 'Inconnu')}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        {company.status === 'pending' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(company.id, company.collection, 'approved')}
                              className="p-2 text-green-600 hover:bg-green-500/10 rounded-lg transition-colors"
                              title="Accepter"
                            >
                              <Check size={18} />
                            </button>
                            <button
                              onClick={() => handleStatusChange(company.id, company.collection, 'declined')}
                              className="p-2 text-red-600 hover:bg-red-500/10 rounded-lg transition-colors"
                              title="Refuser"
                            >
                              <X size={18} />
                            </button>
                          </>
                        )}
                        <Link
                          to={`/submit?exposant=${encodeURIComponent(company.id)}`}
                          className="p-2 text-[#123f78] hover:bg-[#123f78]/10 rounded-lg transition-colors"
                          title="Gérer Code QR & Accès Submit"
                        >
                          <QrCode size={18} />
                        </Link>
                        <button 
                          onClick={() => setEditingCompany(company)}
                          className="p-2 text-primary-500 hover:bg-primary-500/10 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(company.id, company.collection)}
                          className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {editingCompany && (
        <EditCompanyModal 
          company={editingCompany} 
          initialCollection={editingCompany.collection || activeTab}
          onClose={() => setEditingCompany(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}
