import React, { useState } from 'react';
import {
  X,
  KeyRound,
  RefreshCw,
  Eye,
  EyeOff,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  Save,
  Building2,
  QrCode,
} from 'lucide-react';
import {
  provisionExposantAccount,
  suggestUsername,
  generateStrongPassword,
  extractCompanyMeta,
  slugifyCompany,
  buildCredentialsShareText,
  normalizeUsername,
} from '../utils/submitProvisioner';

export default function CredentialsModal({ company, existingVault, onClose, onSaved }) {
  const meta = extractCompanyMeta(company);
  const [username, setUsername] = useState(
    existingVault?.username || suggestUsername(meta.companyName, company.id)
  );
  const [password, setPassword] = useState(
    existingVault?.passwordDisplay || generateStrongPassword(10)
  );
  const [slug, setSlug] = useState(existingVault?.slug || slugifyCompany(meta.companyName));
  const [active, setActive] = useState(existingVault ? existingVault.active !== false : true);
  const [showPassword, setShowPassword] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedRecord, setSavedRecord] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const record = await provisionExposantAccount(company, {
        username: normalizeUsername(username),
        password: password.trim(),
        slug: slug.trim(),
        active,
      });
      setSavedRecord(record);
      if (typeof onSaved === 'function') onSaved(record);
    } catch (err) {
      console.error('Provisioning failed:', err);
      setError(err.message || "Erreur lors de l'enregistrement des identifiants.");
    } finally {
      setSaving(false);
    }
  };

  const handleCopyShare = async (record) => {
    try {
      await navigator.clipboard.writeText(buildCredentialsShareText(record));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[92dvh] overflow-y-auto shadow-2xl border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-3xl">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-ajs-navy/10 text-ajs-navy flex items-center justify-center shrink-0">
              <KeyRound size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-slate-900 truncate">
                {existingVault ? 'Modifier les accès Submit' : 'Créer accès & Code QR'}
              </h3>
              <p className="text-xs font-medium text-slate-500 truncate">{meta.companyName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
              {meta.logo ? (
                <img src={meta.logo} alt={meta.companyName} className="w-full h-full object-contain" />
              ) : (
                <Building2 size={22} className="text-slate-400" />
              )}
            </div>
            <div className="min-w-0">
              <p className="font-extrabold text-slate-900 truncate">{meta.companyName}</p>
              <p className="text-xs font-medium text-slate-500 truncate">
                {meta.sector || meta.collection}
              </p>
            </div>
          </div>

          {savedRecord ? (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-emerald-800 text-sm font-bold flex items-center gap-2">
                <Check size={18} className="shrink-0" />
                Compte exposant et Code QR enregistrés avec succès !
              </div>

              <pre className="bg-slate-900 text-slate-100 rounded-2xl p-4 text-xs font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {buildCredentialsShareText(savedRecord)}
              </pre>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => handleCopyShare(savedRecord)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-bold py-3 px-4 rounded-xl text-sm"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Message copié !' : 'Copier pour WhatsApp / Email'}
                </button>
                <button
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 px-5 rounded-xl text-sm"
                >
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              {error && (
                <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm font-semibold">
                  <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Nom d'utilisateur (connexion exposant)
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(normalizeUsername(e.target.value))}
                  placeholder="ex: djezzy"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                />
                <p className="text-[11px] text-slate-400 font-medium mt-1">
                  Minuscules, chiffres, point, tiret ou underscore (min. 3 caractères).
                </p>
              </div>

              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Mot de passe exposant
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 pr-10 text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPassword(generateStrongPassword(10))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold shrink-0"
                    title="Générer un nouveau mot de passe"
                  >
                    <RefreshCw size={14} />
                    Générer
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-1.5">
                  <QrCode size={14} />
                  Slug du lien QR (/scan/...)
                </label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-ajs-teal/40"
                />
                <p className="text-[11px] text-slate-400 font-medium mt-1 truncate">
                  https://cvsubmit.algeriajobsummit.com/scan/{slugifyCompany(slug)}
                </p>
              </div>

              <label className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 cursor-pointer">
                <div>
                  <p className="text-sm font-bold text-slate-800">Compte &amp; QR Code actifs</p>
                  <p className="text-xs text-slate-500">
                    Autorise la réception de CV et la connexion exposant.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-5 h-5 accent-ajs-navy"
                />
              </label>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-bold py-3 px-4 rounded-xl text-sm shadow-sm disabled:opacity-60"
                >
                  {saving ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
                  {saving ? 'Enregistrement...' : 'Enregistrer & Générer QR'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
