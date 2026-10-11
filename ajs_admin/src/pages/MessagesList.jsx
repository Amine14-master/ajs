import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase';
import { ref, get, remove, update } from 'firebase/database';
import { Search, Download, MessageSquare, Trash2, Mail, CheckCircle2, Circle } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function MessagesList() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const snapshot = await get(ref(db, 'messages'));
      const data = [];
      if (snapshot.exists()) {
        snapshot.forEach((childSnapshot) => {
          data.push({ id: childSnapshot.key, ...childSnapshot.val() });
        });
      }
      
      // Sort newest first
      data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      
      setMessages(data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleReadStatus = async (id, currentStatus) => {
    try {
      await update(ref(db, `messages/${id}`), { read: !currentStatus });
      setMessages(messages.map(m => m.id === id ? { ...m, read: !currentStatus } : m));
    } catch (error) {
      console.error("Error updating message status:", error);
    }
  };

  const deleteMessage = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce message ?")) {
      try {
        await remove(ref(db, `messages/${id}`));
        setMessages(messages.filter(m => m.id !== id));
      } catch (error) {
        console.error("Error deleting message:", error);
      }
    }
  };

  const filteredMessages = messages.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.message?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useGSAP(() => {
    if (loading || filteredMessages.length === 0) return;
    gsap.fromTo('tbody tr', 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.03, ease: 'power2.out' }
    );
  }, { scope: containerRef, dependencies: [loading, filteredMessages.length] });

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp);
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div ref={containerRef} className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-text-main tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-accent-orange w-fit">
            Messages & Contact
          </h1>
          <p className="text-text-muted font-medium">Gérez les messages reçus depuis le formulaire de contact.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/50 backdrop-blur-md border border-border-subtle rounded-xl pl-10 pr-4 py-2 text-text-main focus:border-primary-500 outline-none transition-all shadow-sm"
            />
          </div>
          <button onClick={fetchMessages} className="bg-white/60 backdrop-blur-md border border-border-subtle hover:bg-black/5 text-text-main px-4 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap shadow-sm hover:scale-105">
            Actualiser
          </button>
        </div>
      </div>

      <GlassCard noTilt className="p-0 overflow-hidden border-border-subtle hover:shadow-2xl transition-shadow duration-500">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-border-subtle">
                <th className="p-4 w-12 text-center"></th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Expéditeur</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Sujet</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider">Date</th>
                <th className="p-4 font-bold text-text-muted text-sm uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-text-muted">
                    <div className="flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 rounded-full border-4 border-primary-500/20 border-t-primary-500 animate-spin" />
                      <span>Chargement...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredMessages.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-12 text-center text-text-muted bg-white/50">Aucun message trouvé.</td>
                </tr>
              ) : (
                filteredMessages.map((msg) => (
                  <React.Fragment key={msg.id}>
                    <tr 
                      className={`transition-colors cursor-pointer ${msg.read ? 'bg-transparent hover:bg-slate-50/80' : 'bg-primary-500/5 hover:bg-primary-500/10'}`}
                      onClick={() => setExpandedId(expandedId === msg.id ? null : msg.id)}
                    >
                      <td className="p-4 text-center">
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleReadStatus(msg.id, msg.read); }}
                          className="text-text-muted hover:text-primary-500 transition-colors"
                          title={msg.read ? "Marquer comme non lu" : "Marquer comme lu"}
                        >
                          {msg.read ? <CheckCircle2 size={20} className="text-slate-300" /> : <Circle size={20} className="text-primary-500 fill-primary-500/20" />}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className={`text-text-main ${msg.read ? 'font-medium' : 'font-bold'}`}>{msg.name}</span>
                          <div className="flex items-center gap-2 text-text-muted text-sm mt-0.5">
                            <Mail size={12} /> {msg.email}
                            {msg.phone && <span className="ml-2 bg-slate-100 px-1.5 py-0.5 rounded text-xs">{msg.phone}</span>}
                          </div>
                        </div>
                      </td>
                      <td className={`p-4 text-text-main ${msg.read ? 'font-medium' : 'font-bold'}`}>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-text-muted border border-slate-200 mr-2">
                          {msg.subject || 'Autre'}
                        </span>
                      </td>
                      <td className="p-4 text-text-muted text-sm font-medium whitespace-nowrap">
                        {formatDate(msg.createdAt)}
                      </td>
                      <td className="p-4 text-right">
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                          className="p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors inline-flex"
                          title="Supprimer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Message Modal */}
      {expandedId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setExpandedId(null)} />
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden relative z-10 animate-in zoom-in-95 duration-200">
            {messages.filter(m => m.id === expandedId).map(msg => (
              <div key={msg.id} className="flex flex-col max-h-[85vh]">
                <div className="px-6 py-4 border-b border-border-subtle flex justify-between items-center bg-slate-50">
                  <h3 className="font-bold text-lg text-text-main flex items-center gap-2">
                    <MessageSquare size={20} className="text-primary-500" />
                    Lecture du message
                  </h3>
                  <button onClick={() => setExpandedId(null)} className="text-text-muted hover:text-text-main p-1 rounded-lg hover:bg-slate-200 transition-colors">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                </div>
                <div className="p-6 md:p-8 overflow-y-auto">
                  <div className="mb-6 pb-6 border-b border-border-subtle">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">De</h4>
                        <div className="text-text-main font-bold text-lg">{msg.name}</div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">
                          <a href={`mailto:${msg.email}`} className="text-primary-500 hover:underline flex items-center gap-1 text-sm font-medium"><Mail size={14} /> {msg.email}</a>
                          {msg.phone && <span className="text-text-muted text-sm font-medium">{msg.phone}</span>}
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">Date</h4>
                        <div className="text-text-main font-medium">{formatDate(msg.createdAt)}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-text-muted uppercase tracking-wider mb-3">Sujet : {msg.subject || 'Autre'}</h4>
                    <div className="bg-slate-50 p-5 rounded-2xl border border-border-subtle whitespace-pre-wrap text-text-main font-medium leading-relaxed text-base">
                      {msg.message}
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border-subtle bg-slate-50 flex justify-end gap-3">
                  <button 
                    onClick={() => setExpandedId(null)}
                    className="px-5 py-2 rounded-xl font-bold text-text-muted hover:bg-slate-200 transition-colors"
                  >
                    Fermer
                  </button>
                  <a 
                    href={`mailto:${msg.email}?subject=RE: ${msg.subject || 'Contact AJS'}`}
                    className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2 rounded-xl font-bold transition-all shadow-[0_4px_12px_rgba(12,88,203,0.2)] hover:shadow-[0_6px_16px_rgba(12,88,203,0.3)] hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <Mail size={18} /> Répondre par email
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
