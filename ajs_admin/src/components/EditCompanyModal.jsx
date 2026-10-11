import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

// Assuming you have a Button component available, otherwise we use standard button styles
// Let's use a standard button for safety, but check if there's a Button component
import Button from './Button';

export default function EditCompanyModal({ company, onClose, onSave }) {
  const [formData, setFormData] = useState({
    denomination: company?.denomination || company?.companyName || '',
    secteur_activite: company?.secteur_activite || company?.industry || '',
    adress_exposant: company?.adress_exposant || '',
    wilaya: company?.wilaya || '',
    nom: company?.nom || '',
    prenom: company?.prenom || '',
    fonction: company?.fonction || '',
    email: company?.email || '',
    phone: company?.phone || '',
    telephone_2: company?.telephone_2 || '',
    fix: company?.fix || '',
    fax: company?.fax || '',
    pack: company?.pack || '',
    message: company?.message || '',
    status: company?.status || 'approved'
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(company ? company.id : null, company ? company.collection : null, formData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-6 border-b border-border-subtle bg-slate-50">
          <h2 className="text-xl font-bold text-text-main">
            {company ? `Modifier ${company.collection === 'Exposant' ? "l'exposant" : "le sponsor"} : ${company.denomination || company.companyName}` : "Ajouter une entreprise"}
          </h2>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto p-6 flex-1 custom-scrollbar">
          <form id="edit-company-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Infos entreprise */}
            <div className="md:col-span-2">
              <h3 className="text-lg font-bold text-primary-500 mb-3 border-b border-border-subtle pb-2">Entreprise</h3>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Raison sociale</label>
              <input required type="text" name="denomination" value={formData.denomination} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Secteur d'activité</label>
              <input type="text" name="secteur_activite" value={formData.secteur_activite} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-text-main mb-1">Adresse</label>
              <input type="text" name="adress_exposant" value={formData.adress_exposant} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Wilaya</label>
              <input type="text" name="wilaya" value={formData.wilaya} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Pack sélectionné</label>
              <input type="text" name="pack" value={formData.pack} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>

            {/* Représentant */}
            <div className="md:col-span-2 mt-4">
              <h3 className="text-lg font-bold text-primary-500 mb-3 border-b border-border-subtle pb-2">Représentant</h3>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Nom</label>
              <input type="text" name="nom" value={formData.nom} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Prénom</label>
              <input type="text" name="prenom" value={formData.prenom} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Fonction</label>
              <input type="text" name="fonction" value={formData.fonction} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>

            {/* Contact */}
            <div className="md:col-span-2 mt-4">
              <h3 className="text-lg font-bold text-primary-500 mb-3 border-b border-border-subtle pb-2">Contact</h3>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Téléphone principal</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Téléphone 2 (Optionnel)</label>
              <input type="text" name="telephone_2" value={formData.telephone_2} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Fixe (Optionnel)</label>
              <input type="text" name="fix" value={formData.fix} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            <div>
              <label className="block text-sm font-bold text-text-main mb-1">Fax (Optionnel)</label>
              <input type="text" name="fax" value={formData.fax} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white" />
            </div>
            
            {/* Autres */}
            <div className="md:col-span-2 mt-4">
              <label className="block text-sm font-bold text-text-main mb-1">Message / Notes</label>
              <textarea name="message" rows="3" value={formData.message} onChange={handleChange} className="w-full px-3 py-2 border border-border-subtle rounded-lg focus:outline-none focus:border-primary-500 bg-white"></textarea>
            </div>
            
          </form>
        </div>
        
        <div className="p-6 border-t border-border-subtle bg-slate-50 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-6 py-2 rounded-lg font-bold text-text-muted hover:text-text-main hover:bg-black/5 transition-colors">
            Annuler
          </button>
          {Button ? (
            <Button form="edit-company-form" type="submit" variant="primary" disabled={loading} className="flex items-center gap-2">
              <Save size={18} />
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          ) : (
            <button form="edit-company-form" type="submit" disabled={loading} className="px-6 py-2 rounded-lg font-bold bg-primary-500 text-white hover:bg-primary-600 transition-colors flex items-center gap-2">
              <Save size={18} />
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
