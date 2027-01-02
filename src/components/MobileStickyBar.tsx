import { ArrowRight } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { Icon3D } from './Icon3D';

interface MobileStickyBarProps {
  onOpenRegistration: () => void;
}

/**
 * Barre d'action fixe discrète sur mobile (≤ 15 % de la hauteur d'écran)
 * pour faciliter la conversion depuis un téléphone Android.
 */
export function MobileStickyBar({ onOpenRegistration }: MobileStickyBarProps) {
  const { promoActive } = useSiteSettings();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#2563EB]/35 bg-[#0B1F4B]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold text-[#38BDF8] tabular-figures">
            {promoActive ? 'Dès 25 000 FCFA' : 'Dès 35 000 FCFA'}
          </p>
          <p className="truncate text-[11px] text-white/75">
            {promoActive ? 'Promo 10 premiers inscrits' : 'Formation SaaS & IA'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenRegistration}
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <Icon3D name="whatsapp" size="xs" tone="light" className="h-5 w-5" />
          <span>Rejoindre</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
