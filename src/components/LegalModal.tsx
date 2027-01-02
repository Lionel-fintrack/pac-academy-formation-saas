import { useEffect } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export type LegalDocType = 'mentions' | 'confidentialite' | null;

interface LegalModalProps {
  activeDoc: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isMentions = activeDoc === 'mentions';
  const title = isMentions
    ? 'Mentions légales'
    : 'Politique de confidentialité';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071433]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#dfe4ec] pb-4">
          <h2
            id="legal-modal-title"
            className="font-display text-xl font-bold text-[#0B1F4B]"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#dfe4ec] text-[#3b4760] transition-colors hover:bg-[#f5f7fa] hover:text-[#0B1F4B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {isMentions ? (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#3b4760]">
            <p>
              <strong className="text-[#0B1F4B]">Éditeur :</strong>{' '}
              {siteConfig.legal.organizationName} ({siteConfig.brand.signature})
            </p>
            <p>
              <strong className="text-[#0B1F4B]">Entité de rattachement :</strong>{' '}
              {siteConfig.legal.parentEntity}
            </p>
            <p>
              <strong className="text-[#0B1F4B]">Contact WhatsApp :</strong>{' '}
              <a
                href={siteConfig.whatsapp.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0B1F4B] underline decoration-[#2563EB] underline-offset-4"
              >
                {siteConfig.whatsapp.contactNumberDisplay}
              </a>
            </p>
            <p>
              <strong className="text-[#0B1F4B]">Adresse :</strong>{' '}
              <span className="italic text-[#5c6880]">
                {siteConfig.legal.addressPlaceholder}
              </span>
            </p>
            <p>
              <strong className="text-[#0B1F4B]">Email de contact :</strong>{' '}
              <span className="italic text-[#5c6880]">
                {siteConfig.legal.emailPlaceholder}
              </span>
            </p>
            <p>
              <strong className="text-[#0B1F4B]">
                Responsable de publication :
              </strong>{' '}
              <span className="italic text-[#5c6880]">
                {siteConfig.legal.publicationDirectorPlaceholder}
              </span>
            </p>
            <p>
              <strong className="text-[#0B1F4B]">Immatriculation :</strong>{' '}
              <span className="italic text-[#5c6880]">
                {siteConfig.legal.registrationPlaceholder}
              </span>
            </p>
            <p className="border-t border-[#edf0f5] pt-4 text-xs text-[#5c6880]">
              Cette page constitue une présentation et une information sur la formation. Les liens de paiement externes et les mentions complètes seront finalisés avant la mise en ligne définitive.
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#3b4760]">
            <p>
              Cette landing page ne collecte aucune donnée personnelle via un formulaire ou un serveur tiers. Elle fonctionne de manière statique dans votre navigateur.
            </p>
            <p>
              Lorsque vous cliquez sur un bouton WhatsApp ou sur un lien de paiement Chariow (lorsqu’il sera activé), vous êtes redirigé vers un service externe soumis à sa propre politique de confidentialité.
            </p>
            <p>
              Les informations éventuellement transmises volontairement lors de votre échange avec {siteConfig.brand.name} (nom, coordonnées, preuve de paiement) sont utilisées uniquement pour organiser votre inscription et le suivi de la formation.
            </p>
            <p>
              Pour toute demande relative à vos données : contactez l’académie via WhatsApp au{' '}
              <a
                href={siteConfig.whatsapp.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0B1F4B] underline decoration-[#2563EB] underline-offset-4"
              >
                {siteConfig.whatsapp.contactNumberDisplay}
              </a>
              .
            </p>
            <p className="border-t border-[#edf0f5] pt-4 text-xs italic text-[#5c6880]">
              Emplacement à compléter avec l’adresse et l’email officiels du responsable du traitement avant publication définitive.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end border-t border-[#edf0f5] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg bg-[#0B1F4B] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#132c66]"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
