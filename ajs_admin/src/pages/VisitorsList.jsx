import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { ref, get, update } from 'firebase/database';
import { Users, Search, Download, Camera, X, Check, QrCode } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Html5Qrcode } from 'html5-qrcode';
import QRCode from 'react-qr-code';
import { AnimatePresence, motion } from 'framer-motion';

const SortableResizableHeader = ({ label, sortKey, sortConfig, onSort, initialW = 150 }) => {
  return (
    <th 
      className="p-0 border-b border-border-subtle align-top bg-slate-50 relative resize-x overflow-hidden hover:bg-slate-100/50 transition-colors group"
      style={{ minWidth: '60px', width: initialW, maxWidth: '600px' }}
    >
      <div 
        onClick={() => onSort(sortKey)} 
        className="cursor-pointer select-none flex items-center justify-between font-bold text-text-muted text-sm uppercase tracking-wider p-4 h-full w-full min-w-0"
      >
        <span className="truncate mr-2" title={label}>{label}</span>
        <div className="flex items-center text-slate-400 shrink-0">
          {sortConfig.key === sortKey ? (
            <span className="text-primary-500 font-bold">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
          ) : (
            <span className="opacity-0 group-hover:opacity-50 transition-opacity">↕</span>
          )}
        </div>
      </div>
    </th>
  );
};

export default function VisitorsList() {
  const [visitors, setVisitors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'createdAt', direction: 'desc' });
  const [displayCount, setDisplayCount] = useState(20);
  const containerRef = useRef(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const fetchVisitors = async () => {
      try {
        const snapshot = await get(ref(db, 'visitors'));
        const data = [];
        if (snapshot.exists()) {
          snapshot.forEach((childSnapshot) => {
            data.push({ id: childSnapshot.key, ...childSnapshot.val() });
          });
        }
        
        // Sort newest first
        data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        
        setVisitors(data);
      } catch (error) {
        console.error("Error fetching visitors:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVisitors();
  }, []);

  useEffect(() => {
    let html5QrCode;
    if (scannerOpen) {
      html5QrCode = new Html5Qrcode("reader");
      
      const config = { fps: 10, qrbox: { width: 250, height: 250 } };
      
        const handleScan = async (decodedText) => {
          setScanResult(decodedText);
          try {
            await html5QrCode.stop();
          } catch (e) {
            console.error("Stop failed", e);
          }
          
          let targetId = decodedText;
          if (decodedText.startsWith('AJS-VIS-')) {
             // Backward compatibility: resolve AJS-VIS ID to Firebase Key
             const found = visitors.find(v => {
               const vId = `AJS-VIS-${v.id.substring(1, 9).toUpperCase()}`;
               return vId === decodedText;
             });
             if (found) {
               targetId = found.id;
             } else {
               console.error("Visiteur non trouvé pour cet ID:", decodedText);
               // Keep going, maybe it's valid somehow, or it will fail at DB update
             }
          }

          try {
            await update(ref(db, `visitors/${targetId}`), { status: 'scanné' });
            setVisitors(prev => prev.map(v => 
              v.id === targetId ? { ...v, status: 'scanné' } : v
            ));
            setTimeout(() => {
              setScannerOpen(false);
              setScanResult(null);
            }, 3000);
          } catch (error) {
            console.error("Error updating status:", error);
          }
        };

        html5QrCode.start(
          { facingMode: { exact: "environment" } },
          config,
          handleScan,
          (error) => {}
        ).catch((err) => {
          console.warn("Failed with exact environment, falling back...", err);
          html5QrCode.start(
            { facingMode: "environment" },
            config,
            handleScan,
            () => {}
          ).catch(fallbackErr => {
            console.error("Scanner failed completely:", fallbackErr);
          });
        });
    }
    
    return () => {
      if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().then(() => {
          html5QrCode.clear();
        }).catch(e => console.error("Failed to clear scanner", e));
      }
    };
  }, [scannerOpen]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredVisitors = React.useMemo(() => {
    let result = visitors.filter(v => 
      `${v.nom} ${v.prenom}`.toLowerCase().includes(searchTerm.toLowerCase()) || 
      v.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.fonction?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    result.sort((a, b) => {
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      if (sortConfig.key === 'nom') {
        aVal = `${a.nom} ${a.prenom}`.toLowerCase();
        bVal = `${b.nom} ${b.prenom}`.toLowerCase();
      } else if (sortConfig.key === 'createdAt') {
        aVal = aVal || 0;
        bVal = bVal || 0;
      } else if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal || '').toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [visitors, searchTerm, sortConfig]);

  return (
    <div ref={containerRef} className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
            Visiteurs Inscrits
          </h1>
          <p className="text-text-muted font-medium">Gerez et consultez la liste des visiteurs ayant demande un badge.</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto">
          <div
            className="bg-white/70 backdrop-blur-md border border-border-subtle rounded-xl px-4 py-2 shadow-sm flex items-center gap-3 w-full md:w-auto"
            title="Nombre exact de fiches présentes dans la collection Firebase visitors."
          >
            <div className="w-9 h-9 rounded-lg bg-primary-500/10 text-primary-600 flex items-center justify-center">
              <Users size={19} />
            </div>
            <div className="leading-tight">
              <p className="text-[11px] uppercase tracking-wider font-bold text-text-muted">Visiteurs inscrits</p>
              <p className="text-xl font-black text-text-main tabular-nums">
                {loading ? '…' : visitors.length.toLocaleString('fr-FR')}
              </p>
            </div>
          </div>
          <button 
            onClick={() => setScannerOpen(true)}
            className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all hover:-translate-y-0.5 w-full md:w-auto justify-center"
          >
            <Camera size={18} /> Scanner QR
          </button>
          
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
          <button className="bg-white/60 backdrop-blur-md border border-border-subtle hover:bg-black/5 text-text-main px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105 w-full md:w-auto justify-center">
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
                    <h4 className="text-xl font-bold text-slate-800 mb-2">Visiteur Scanné !</h4>
                    <p className="text-slate-500 font-medium">L'ID {scanResult} a été marqué comme présent.</p>
                  </div>
                ) : (
                  <div id="reader" className="w-full min-h-[250px] bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center">
                     {/* The video stream will be attached here by html5-qrcode */}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <GlassCard noTilt className="p-0 overflow-hidden border-border-subtle hover:shadow-2xl transition-shadow duration-500">
        <div 
          className="overflow-auto max-h-[75vh]"
          onScroll={(e) => {
            const { scrollTop, scrollHeight, clientHeight } = e.target;
            if (scrollHeight - scrollTop <= clientHeight + 100) {
              if (displayCount < filteredVisitors.length) {
                setDisplayCount(prev => prev + 20);
              }
            }
          }}
        >
          <table className="w-full min-w-max text-left border-collapse table-fixed">
            <thead className="sticky top-0 z-10 bg-slate-50 shadow-sm">
              <tr className="border-b border-border-subtle">
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider w-20 min-w-[80px] text-center bg-slate-50 border-b border-border-subtle">Badge</th>
                <SortableResizableHeader label="Nom complet" sortKey="nom" sortConfig={sortConfig} onSort={handleSort} initialW={180} />
                <SortableResizableHeader label="Email" sortKey="email" sortConfig={sortConfig} onSort={handleSort} initialW={220} />
                <SortableResizableHeader label="Telephone" sortKey="tel" sortConfig={sortConfig} onSort={handleSort} initialW={144} />
                <SortableResizableHeader label="Profession" sortKey="fonction" sortConfig={sortConfig} onSort={handleSort} initialW={160} />
                <SortableResizableHeader label="Wilaya" sortKey="wilaya" sortConfig={sortConfig} onSort={handleSort} initialW={128} />
                <SortableResizableHeader label="Date d'inscription" sortKey="createdAt" sortConfig={sortConfig} onSort={handleSort} initialW={160} />
                <SortableResizableHeader label="Source" sortKey="source" sortConfig={sortConfig} onSort={handleSort} initialW={96} />
                <SortableResizableHeader label="Statut" sortKey="status" sortConfig={sortConfig} onSort={handleSort} initialW={128} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="9" className="p-8 text-center text-text-muted">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
                      <span>Chargement...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-12 text-center text-text-muted bg-white/50">Aucun visiteur trouve.</td>
                </tr>
              ) : (
                filteredVisitors.slice(0, displayCount).map((visitor) => (
                  <tr key={visitor.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4">
                      <div className="flex justify-center">
                        {visitor.badgeUrl ? (
                          <a href={visitor.badgeUrl} target="_blank" rel="noreferrer" className="block w-10 h-10 overflow-hidden rounded-lg border border-slate-200 hover:scale-150 origin-center transition-transform shadow-sm">
                            <img src={visitor.badgeUrl} alt="Badge" className="w-full h-full object-cover" />
                          </a>
                        ) : (
                          <div className="w-10 h-10 bg-white p-1 rounded-lg flex items-center justify-center border border-slate-200 hover:scale-150 origin-center transition-transform shadow-sm">
                            <QRCode value={visitor.id} size={32} level="M" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-4 truncate max-w-[1px]" title={`${visitor.nom} ${visitor.prenom}`}>
                      <div className="flex items-center gap-3 w-full">
                        <div className="w-8 h-8 shrink-0 rounded-full bg-primary-500/10 text-primary-500 flex items-center justify-center font-bold text-sm border border-primary-500/20">
                          {visitor.nom ? visitor.nom.charAt(0).toUpperCase() : '?'}
                        </div>
                        <span className="font-bold text-text-main truncate">{visitor.nom} {visitor.prenom}</span>
                      </div>
                    </td>
                    <td className="p-4 text-text-muted font-medium truncate max-w-[1px]" title={visitor.email}>{visitor.email}</td>
                    <td className="p-4 text-text-muted font-medium truncate max-w-[1px]" title={visitor.phone}>{visitor.phone}</td>
                    <td className="p-4 text-text-main font-semibold truncate max-w-[1px]" title={visitor.fonction || visitor.profession}>{visitor.fonction || visitor.profession}</td>
                    <td className="p-4 text-text-muted truncate max-w-[1px]">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-text-muted border border-slate-200 truncate max-w-full" title={visitor.wilaya || 'N/A'}>
                        {visitor.wilaya || 'N/A'}
                      </span>
                    </td>
                    <td className="p-4 text-text-muted font-medium truncate max-w-[1px]">
                      {visitor.createdAt ? new Date(visitor.createdAt).toLocaleDateString('fr-FR', {
                        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      }) : 'N/A'}
                    </td>
                    <td className="p-4 text-text-muted truncate max-w-[1px]">
                      {visitor.source ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold capitalize bg-blue-50 text-blue-600 border border-blue-200 truncate max-w-full" title={visitor.source}>
                          {visitor.source}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">N/A</span>
                      )}
                    </td>
                    <td className="p-4 text-text-muted">
                      {visitor.status === 'scanné' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-green-600 border border-green-200">
                          <Check size={12} /> Présent
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-50 text-orange-600 border border-orange-200">
                          En attente
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
