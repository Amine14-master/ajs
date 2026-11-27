import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditEventModal({ event, dayId, onClose, onSave }) {
  const [formData, setFormData] = useState({
    time: '',
    type: '',
    title: '',
    desc: '',
    speaker: '',
    location: '',
    order: 0
  });

  useEffect(() => {
    document.body.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('ajs:hide-sidebar'));
    return () => {
      document.body.classList.remove('modal-open');
      window.dispatchEvent(new CustomEvent('ajs:restore-sidebar'));
    };
  }, []);

  useEffect(() => {
    if (event) {
      setFormData({
        time: event.time || '',
        type: event.type || '',
        title: event.title || '',
        desc: event.desc || '',
        speaker: event.speaker || '',
        location: event.location || '',
        order: event.order || 0
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'order' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(dayId, event ? event.id : null, formData);
  };

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-orange/10 flex items-center justify-center">
                <Clock className="text-accent-orange" size={20} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">
                {event ? 'Modifier l\'événement' : 'Ajouter un événement'}
              </h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-6 overflow-y-auto">
            <form id="event-form" onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Heure</label>
                  <input 
                    type="text"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    placeholder="Ex: 08:00 - 09:00"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Type d'événement</label>
                  <input 
                    type="text"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Accueil / Conférence / Panel"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Titre</label>
                <input 
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="Titre de l'événement"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Description</label>
                <textarea 
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder="Courte description..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Intervenant (Optionnel)</label>
                  <input 
                    type="text"
                    name="speaker"
                    value={formData.speaker}
                    onChange={handleChange}
                    placeholder="Nom de l'intervenant"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Lieu (Optionnel)</label>
                  <input 
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Ex: Salle principale"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Ordre d'affichage</label>
                <input 
                  type="number"
                  name="order"
                  value={formData.order}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                />
              </div>

            </form>
          </div>

          <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Annuler
            </button>
            <button 
              type="submit"
              form="event-form"
              className="px-6 py-2.5 rounded-xl font-bold text-white bg-accent-orange hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
            >
              Enregistrer
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
