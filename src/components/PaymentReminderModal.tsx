import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import { buildWhatsAppContactUrl, siteConfig } from '../config/siteConfig';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { Icon3D } from './Icon3D';

export interface SelectedPaymentOffer {
  label: string;
  promoPrice: string;
  normalPrice: string;
  chariowUrl: string;
  showPromoFirst: boolean;
}

interface PaymentReminderModalProps {
  offer: SelectedPaymentOffer | null;
  onClose: () => void;
}

export function PaymentReminderModal({
  offer,
  onClose,
}: PaymentReminderModalProps) {
  const [copiedAmount, setCopiedAmount] = useState(false);
  const { promoActive, trackClick } = useSiteSettings();

  useEffect(() => {
    if (!offer) return;
    setCopiedAmount(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [offer, onClose]);

  if (!offer) return null;

  const activeAmount = offer.showPromoFirst
    ? offer.promoPrice
    : offer.normalPrice;
  const numericAmount = activeAmount.replace(/[^\d]/g, '');

  const whatsappConfirmUrl = buildWhatsAppContactUrl(
    `Bonjour PROJECT ACHIEVEMENT CONSULTING ACADEMY, voici ma confirmation de paiement Chariow pour : ${offer.label} (montant : ${activeAmount}).`
  );

  const handleCopyAmount = async () => {
    try {
      await navigator.clipboard.writeText(numericAmount);
      setCopiedAmount(true);
      window.setTimeout(() => setCopiedAmount(false), 2000);
    } catch {
      setCopiedAmount(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071433]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#C6A45C]/50 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête bleu marine sobre */}
        <div className="flex items-start justify-between gap-4 bg-[#0B1F4B] px-6 py-5 text-white">
          <div className="flex items-center gap-3.5">
            <Icon3D name="card" size="md" tone="gold" />
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#C6A45C]">
                Paiement sécurisé via Chariow
              </p>
              <h3
                id="payment-modal-title"
                className="mt-0.5 font-display text-lg font-extrabold leading-snug text-white"
              >
                {offer.label}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre de paiement"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Contenu : montant exact à renseigner + 2 étapes obligatoires */}
        <div className="space-y-5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C6A45C]/45 bg-[#fbf8f1] p-4">
            <div>
              <p className="text-xs font-semibold text-[#5c6880]">
                {offer.showPromoFirst
                  ? 'Montant promo à saisir (10 premiers) :'
                  : 'Montant à saisir sur Chariow :'}
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-[#0B1F4B] tabular-figures">
                {activeAmount}
              </p>
              {promoActive && offer.promoPrice !== offer.normalPrice && (
                <p className="mt-0.5 text-xs text-[#5c6880] tabular-figures">
                  {offer.showPromoFirst
                    ? `Tarif normal : ${offer.normalPrice}`
                    : `Tarif promo (10 premiers) : ${offer.promoPrice}`}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleCopyAmount}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#0B1F4B]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B]"
            >
              {copiedAmount ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                  <span>Copié ({numericAmount})</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copier {numericAmount}</span>
                </>
              )}
            </button>
          </div>

          <ol className="space-y-3 text-sm leading-relaxed text-[#3b4760]">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B1F4B] font-display text-xs font-extrabold text-[#C6A45C] tabular-figures">
                1
              </span>
              <span>
                Sur la page Chariow,{' '}
                <strong className="text-[#0B1F4B]">
                  renseigne toi-même le montant exact
                </strong>{' '}
                de la formule choisie ({activeAmount}) puis valide ton paiement.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6A45C] font-display text-xs font-extrabold text-[#0B1F4B] tabular-figures">
                2
              </span>
              <span>
                Une fois payé,{' '}
                <strong className="text-[#0B1F4B]">
                  envoie ta confirmation du paiement par WhatsApp
                </strong>{' '}
                au{' '}
                <strong className="whitespace-nowrap text-[#0B1F4B]">
                  {siteConfig.whatsapp.contactNumberDisplay}
                </strong>{' '}
                pour valider ton inscription.
              </span>
            </li>
          </ol>

          <div className="flex flex-col gap-2.5 pt-1">
            <a
              href={offer.chariowUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('click_chariow_checkout')}
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#C6A45C] px-6 py-3 text-sm font-extrabold text-[#0B1F4B] shadow-md shadow-[#C6A45C]/30 transition-colors hover:bg-[#d8ba78]"
            >
              <span>Continuer vers Chariow</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={whatsappConfirmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('click_whatsapp_contact')}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#0B1F4B]/20 bg-[#f8fafc] px-6 py-2.5 text-sm font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B] hover:bg-white"
            >
              <Icon3D name="whatsapp" size="xs" tone="light" />
              <span>Envoyer ma confirmation sur WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
