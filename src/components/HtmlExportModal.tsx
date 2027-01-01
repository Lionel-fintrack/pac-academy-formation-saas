import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';

interface HtmlExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function HtmlExportModal({ open, onClose }: HtmlExportModalProps) {
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || htmlContent) return;
    setLoading(true);
    setError(null);
    fetch('./export-google-stitch.html')
      .then((res) => {
        if (!res.ok) throw new Error('Fichier introuvable');
        return res.text();
      })
      .then((text) => setHtmlContent(text))
      .catch(() =>
        setError(
          'Impossible de charger le fichier HTML automatiquement. Réessaie après actualisation.'
        )
      )
      .finally(() => setLoading(false));
  }, [open, htmlContent]);

  if (!open) return null;

  const handleDownload = () => {
    if (!htmlContent) return;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pac-academy-google-stitch.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleCopy = async () => {
    if (!htmlContent) return;
    try {
      await navigator.clipboard.writeText(htmlContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.getElementById(
        'stitch-html-textarea'
      ) as HTMLTextAreaElement | null;
      if (textarea) {
        textarea.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071433]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="html-export-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#dfe4ec] pb-4">
          <div>
            <h2
              id="html-export-title"
              className="font-display text-xl font-bold text-[#0B1F4B]"
            >
              Export HTML pour Google Stitch
            </h2>
            <p className="mt-1 text-sm text-[#5c6880]">
              Télécharge le fichier complet ou copie le code directement pour le coller dans Google Stitch.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dfe4ec] text-[#3b4760] transition-colors hover:bg-[#f5f7fa] hover:text-[#0B1F4B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleDownload}
            disabled={!htmlContent || loading}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B1F4B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#132c66] disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>Télécharger le fichier .html</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            disabled={!htmlContent || loading}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#C6A45C] px-5 py-2.5 text-sm font-bold text-[#0B1F4B] transition-colors hover:bg-[#d8ba78] disabled:opacity-50"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Code HTML copié !' : 'Copier tout le code HTML'}</span>
          </button>
        </div>

        <div className="mt-5 min-h-0 flex-1">
          {loading ? (
            <p className="py-8 text-center text-sm text-[#5c6880]">
              Chargement du fichier HTML…
            </p>
          ) : error ? (
            <p className="py-6 text-sm text-red-700">{error}</p>
          ) : (
            <textarea
              id="stitch-html-textarea"
              readOnly
              value={htmlContent}
              aria-label="Code HTML autonome pour Google Stitch"
              className="h-72 w-full resize-none rounded-xl border border-[#dfe4ec] bg-[#f5f7fa] p-4 font-mono text-xs leading-relaxed text-[#0f1b33] focus:outline-2 focus:outline-[#C6A45C] sm:h-80"
            />
          )}
        </div>

        <div className="mt-4 flex justify-end border-t border-[#edf0f5] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[#dfe4ec] px-4 py-2 text-sm font-medium text-[#3b4760] hover:bg-[#f5f7fa]"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
