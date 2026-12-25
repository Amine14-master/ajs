import React, { useEffect, useState } from 'react';
import { X, Download, FileDown, Copy, Check, QrCode, Loader2, ExternalLink } from 'lucide-react';
import { generateQrCardDataUrl, downloadQrPng, downloadQrPdf } from '../utils/qrCardGenerator';
import { SUBMIT_BASE_URL } from '../utils/submitProvisioner';

export default function QrPreviewModal({ item, onClose }) {
  const [format, setFormat] = useState('poster');
  const [showCenterLogo, setShowCenterLogo] = useState(true);
  const [previewUrl, setPreviewUrl] = useState('');
  const [generating, setGenerating] = useState(true);
  const [copied, setCopied] = useState(false);

  const qrUrl = `${SUBMIT_BASE_URL}/scan/${item.slug}`;

  useEffect(() => {
    let active = true;
    setGenerating(true);

    generateQrCardDataUrl({
      qrUrl,
      companyName: item.companyName,
      logoUrl: item.logo,
      slug: item.slug,
      format,
      showCenterLogo,
    })
      .then((url) => {
        if (active) setPreviewUrl(url);
      })
      .catch((err) => console.error('QR generation failed:', err))
      .finally(() => {
        if (active) setGenerating(false);
      });

    return () => {
      active = false;
    };
  }, [qrUrl, item.companyName, item.logo, item.slug, format, showCenterLogo]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(qrUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-sm">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-100">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-ajs-navy/10 text-ajs-navy flex items-center justify-center shrink-0">
              <QrCode size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-slate-900 truncate">Code QR — {item.companyName}</h3>
              <p className="text-xs text-slate-500 font-medium truncate">
                Logo exposant &amp; Code QR centré haute résolution
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setFormat('poster')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  format === 'poster' ? 'bg-white text-ajs-navy shadow-sm' : 'text-slate-600'
                }`}
              >
                Affiche Stand (1200×1500)
              </button>
              <button
                onClick={() => setFormat('square')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  format === 'square' ? 'bg-white text-ajs-navy shadow-sm' : 'text-slate-600'
                }`}
              >
                Carré (1080×1080)
              </button>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showCenterLogo}
                onChange={(e) => setShowCenterLogo(e.target.checked)}
                className="w-4 h-4 accent-ajs-navy rounded"
              />
              Logo au centre du QR
            </label>
          </div>

          <div className="bg-slate-100 rounded-2xl p-4 flex items-center justify-center min-h-[320px] border border-slate-200/70">
            {generating ? (
              <div className="flex flex-col items-center gap-2 text-slate-500">
                <Loader2 size={28} className="animate-spin text-ajs-navy" />
                <span className="text-xs font-bold">Génération de l'image QR...</span>
              </div>
            ) : (
              <img
                src={previewUrl}
                alt={`Code QR ${item.companyName}`}
                className="max-h-[430px] w-auto rounded-xl shadow-lg object-contain"
              />
            )}
          </div>

          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
            <span className="text-xs font-mono text-slate-600 truncate flex-1">{qrUrl}</span>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 shrink-0"
            >
              {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              {copied ? 'Copié' : 'Copier'}
            </button>
            <a
              href={qrUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-ajs-navy shrink-0"
              title="Ouvrir la page de scan"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row gap-2.5">
          <button
            disabled={generating}
            onClick={() =>
              downloadQrPng({
                qrUrl,
                companyName: item.companyName,
                logoUrl: item.logo,
                slug: item.slug,
                format,
                showCenterLogo,
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-navy hover:bg-ajs-navy-dark text-white font-bold py-3 px-4 rounded-xl text-sm transition-all disabled:opacity-50"
          >
            <Download size={17} />
            Télécharger PNG (HD)
          </button>
          <button
            disabled={generating}
            onClick={() =>
              downloadQrPdf({
                qrUrl,
                companyName: item.companyName,
                logoUrl: item.logo,
                slug: item.slug,
                showCenterLogo,
              })
            }
            className="flex-1 inline-flex items-center justify-center gap-2 bg-ajs-teal hover:bg-ajs-teal-dark text-white font-bold py-3 px-4 rounded-xl text-sm transition-all disabled:opacity-50"
          >
            <FileDown size={17} />
            Télécharger PDF (A4)
          </button>
        </div>
      </div>
    </div>
  );
}
