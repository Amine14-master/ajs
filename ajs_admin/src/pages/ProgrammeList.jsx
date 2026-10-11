import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { ref, onValue, push, set, update, remove } from 'firebase/database';
import { Calendar, Clock, MapPin, User, Plus, Edit, Trash2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import EditDayModal from '../components/EditDayModal';
import EditEventModal from '../components/EditEventModal';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProgrammeList() {
  const [days, setDays] = useState([]);
  const [activeDayId, setActiveDayId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [editingDay, setEditingDay] = useState(null);
  const [isDayModalOpen, setIsDayModalOpen] = useState(false);
  
  const [editingEvent, setEditingEvent] = useState(null);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);

  useEffect(() => {
    const programmeRef = ref(db, 'programme');
    const unsubscribe = onValue(programmeRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const parsedDays = Object.keys(data).map(key => ({
          id: key,
          ...data[key],
          events: data[key].events ? Object.keys(data[key].events).map(eKey => ({
            id: eKey,
            ...data[key].events[eKey]
          })).sort((a, b) => a.order - b.order) : []
        })).sort((a, b) => a.order - b.order);
        
        setDays(parsedDays);
        if (!activeDayId && parsedDays.length > 0) {
          setActiveDayId(parsedDays[0].id);
        } else if (activeDayId && !parsedDays.find(d => d.id === activeDayId) && parsedDays.length > 0) {
          setActiveDayId(parsedDays[0].id);
        }
      } else {
        setDays([]);
        setActiveDayId(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [activeDayId]);

  // Day Handlers
  const handleSaveDay = async (id, data) => {
    try {
      if (id) {
        await update(ref(db, `programme/${id}`), data);
      } else {
        const newDayRef = push(ref(db, 'programme'));
        await set(newDayRef, data);
        setActiveDayId(newDayRef.key);
      }
      setIsDayModalOpen(false);
      setEditingDay(null);
    } catch (error) {
      console.error("Erreur save day:", error);
      alert("Erreur lors de l'enregistrement de la journée.");
    }
  };

  const handleDeleteDay = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette journée et tous ses événements ?")) return;
    try {
      await remove(ref(db, `programme/${id}`));
    } catch (error) {
      console.error("Erreur delete day:", error);
    }
  };

  // Event Handlers
  const handleSaveEvent = async (dayId, eventId, data) => {
    try {
      if (eventId) {
        await update(ref(db, `programme/${dayId}/events/${eventId}`), data);
      } else {
        const newEventRef = push(ref(db, `programme/${dayId}/events`));
        await set(newEventRef, data);
      }
      setIsEventModalOpen(false);
      setEditingEvent(null);
    } catch (error) {
      console.error("Erreur save event:", error);
      alert("Erreur lors de l'enregistrement de l'événement.");
    }
  };

  const handleDeleteEvent = async (dayId, eventId) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet événement ?")) return;
    try {
      await remove(ref(db, `programme/${dayId}/events/${eventId}`));
    } catch (error) {
      console.error("Erreur delete event:", error);
    }
  };

  const activeDay = days.find(d => d.id === activeDayId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">Gestion du Programme</h1>
          <p className="text-slate-500 mt-1">Configurez les journées et les événements du sommet.</p>
        </div>
        <button 
          onClick={() => { setEditingDay(null); setIsDayModalOpen(true); }}
          className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/20"
        >
          <Plus size={20} />
          Ajouter une journée
        </button>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : days.length === 0 ? (
        <GlassCard className="p-12 text-center flex flex-col items-center">
          <Calendar size={48} className="text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-slate-700 mb-2">Aucune journée configurée</h3>
          <p className="text-slate-500 mb-6">Commencez par ajouter une journée au programme.</p>
          <button 
            onClick={() => { setEditingDay(null); setIsDayModalOpen(true); }}
            className="flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/20"
          >
            <Plus size={20} />
            Ajouter une journée
          </button>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Days Sidebar */}
          <div className="lg:col-span-1 space-y-3">
            {days.map(day => (
              <div 
                key={day.id}
                className={`group flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                  activeDayId === day.id 
                    ? 'bg-primary-500 text-white border-primary-500 shadow-lg shadow-primary-500/20' 
                    : 'bg-white/80 border-slate-200 hover:border-primary-500/30'
                }`}
                onClick={() => setActiveDayId(day.id)}
              >
                <div>
                  <h3 className="font-bold">{day.name}</h3>
                  <p className={`text-sm ${activeDayId === day.id ? 'text-primary-100' : 'text-slate-500'}`}>{day.date}</p>
                </div>
                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setEditingDay(day); setIsDayModalOpen(true); }}
                    className={`p-1.5 rounded-lg ${activeDayId === day.id ? 'hover:bg-white/20' : 'hover:bg-primary-50 text-primary-500'}`}
                  >
                    <Edit size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDeleteDay(day.id); }}
                    className={`p-1.5 rounded-lg ${activeDayId === day.id ? 'hover:bg-white/20 text-red-200 hover:text-red-100' : 'hover:bg-red-50 text-red-500'}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Events List */}
          <div className="lg:col-span-3">
            <GlassCard className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-2xl font-black text-slate-800">Événements : {activeDay?.name}</h2>
                  <p className="text-slate-500">{activeDay?.date}</p>
                </div>
                <button 
                  onClick={() => { setEditingEvent(null); setIsEventModalOpen(true); }}
                  className="flex items-center gap-2 bg-accent-orange hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-orange-500/20"
                >
                  <Plus size={20} />
                  Ajouter un événement
                </button>
              </div>

              <div className="space-y-6">
                <AnimatePresence mode="popLayout">
                  {activeDay?.events?.length > 0 ? (
                    activeDay.events.map((event, idx) => (
                      <motion.div 
                        key={event.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col md:flex-row gap-6 bg-slate-50 border border-slate-100 rounded-2xl p-6 group hover:bg-white hover:shadow-lg hover:border-primary-500/20 transition-all relative overflow-hidden"
                      >
                        <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-500" />
                        
                        <div className="md:w-[120px] shrink-0 text-primary-500 font-bold flex items-center gap-2">
                          <Clock size={18} />
                          <span>{event.time}</span>
                        </div>

                        <div className="flex-1">
                          <div className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-xs font-bold uppercase tracking-wider rounded-lg mb-2">
                            {event.type}
                          </div>
                          <h3 className="text-xl font-bold text-slate-800 mb-2">{event.title}</h3>
                          <p className="text-slate-500 mb-4">{event.desc}</p>
                          
                          <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-500">
                            {event.speaker && (
                              <div className="flex items-center gap-1.5">
                                <User size={16} className="text-primary-500" />
                                {event.speaker}
                              </div>
                            )}
                            {event.location && (
                              <div className="flex items-center gap-1.5">
                                <MapPin size={16} className="text-accent-orange" />
                                {event.location}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex md:flex-col gap-2 shrink-0 md:border-l border-slate-100 md:pl-6 justify-center">
                          <button 
                            onClick={() => { setEditingEvent(event); setIsEventModalOpen(true); }}
                            className="p-2 text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                            title="Modifier"
                          >
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteEvent(activeDay.id, event.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="py-12 text-center text-slate-500 border-2 border-dashed border-slate-200 rounded-2xl">
                      Aucun événement programmé pour cette journée.
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {isDayModalOpen && (
        <EditDayModal 
          day={editingDay} 
          onClose={() => setIsDayModalOpen(false)} 
          onSave={handleSaveDay} 
        />
      )}

      {isEventModalOpen && activeDayId && (
        <EditEventModal 
          event={editingEvent} 
          dayId={activeDayId}
          onClose={() => setIsEventModalOpen(false)} 
          onSave={handleSaveEvent} 
        />
      )}
    </div>
  );
}
