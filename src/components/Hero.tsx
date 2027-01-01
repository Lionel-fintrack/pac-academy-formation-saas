import { ArrowDown, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { heroContent } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { BrandLogo } from './BrandLogo';
import { Icon3D, type Icon3DName } from './Icon3D';

interface HeroProps {
  onOpenRegistration: () => void;
}

export function Hero({ onOpenRegistration }: HeroProps) {
  const highlightIcons: Icon3DName[] = ['layers', 'hammer', 'android', 'sparkle'];
  const { promoActive, settings } = useSiteSettings();
  const nextSessionDate = settings.nextSessionDate.trim();

  return (
    <section
      id="accueil"
      className="relative overflow-hidden border-b border-[#edf0f5] bg-white text-[#0B1F4B]"
    >
      {/* Courbe architecturale discrète bleu marine & doré sur la droite */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[42%] lg:block"
      >
        <path
          d="M280 600C420 510 560 390 800 220V600H280Z"
          fill="#0B1F4B"
          fillOpacity="0.96"
        />
        <path
          d="M245 600C395 502 545 375 800 198V220C560 390 420 510 280 600H245Z"
          fill="#C6A45C"
        />
      </svg>

      {/* Halo très doux derrière la colonne de gauche pour aérer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#f5f7fa] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Colonne gauche : Logo officiel + PROJECT ACHIEVEMENT CONSULTING ACADEMY en gros caractères */}
          <div className="lg:col-span-7">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
              <BrandLogo variant="light" size="xl" />
              <div className="min-w-0">
                <h1 className="font-display text-[clamp(2rem,4.1vw,3.35rem)] font-extrabold uppercase leading-[1.06] tracking-tight text-[#0B1F4B]">
                  Project Achievement{' '}
                  <span className="text-[#b88f38]">Consulting Academy</span>
                </h1>
                <p className="mt-2.5 text-sm italic text-[#3b4760] sm:text-base">
                  {siteConfig.brand.signature}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#3b4760] sm:text-lg">
              {heroContent.subheadline}
            </p>

            {/* Tarif affiché dynamiquement selon l'activation de la promotion */}
            <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-4 border-[#C6A45C] pl-4">
              {promoActive ? (
                <>
                  <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5c6880]">
                    Tarif lancement (10 premiers) :
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#0B1F4B] tabular-figures sm:text-2xl">
                    Dès 25 000 FCFA
                  </span>
                  <span className="text-sm text-[#8a94a8] line-through tabular-figures">
                    35 000 FCFA
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#5c6880]">
                    Formules à partir de :
                  </span>
                  <span className="font-display text-xl font-extrabold text-[#0B1F4B] tabular-figures sm:text-2xl">
                    Dès 35 000 FCFA
                  </span>
                </>
              )}
              {nextSessionDate && (
                <span className="w-full text-xs font-semibold text-[#a8863d]">
                  Prochaine session : {nextSessionDate}
                </span>
              )}
            </div>

            {/* Deux boutons clairs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#C6A45C] px-7 py-3 text-center text-xs font-extrabold tracking-[0.03em] text-[#0B1F4B] shadow-md shadow-[#C6A45C]/30 transition-all duration-150 hover:bg-[#d8ba78] focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm"
              >
                <Icon3D name="whatsapp" size="xs" tone="light" />
                <span>{heroContent.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>

              <a
                href="#pourquoi"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-7 py-3 text-center text-xs font-bold tracking-[0.03em] text-white shadow-md shadow-[#0B1F4B]/15 transition-colors duration-150 hover:bg-[#132c66] sm:text-sm"
              >
                <span>{heroContent.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Colonne droite : Flyer officiel PAC Academy */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <figure className="w-full max-w-[420px] overflow-hidden rounded-3xl border-2 border-[#C6A45C]/65 bg-[#081739] p-2.5 shadow-2xl shadow-[#0B1F4B]/25">
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-[#0B1F4B]">
                <img
                  src={siteConfig.media.officialFlyer}
                  alt="Flyer officiel Project Achievement Consulting Academy — Crée ton propre SaaS avec l'intelligence artificielle"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
                <span className="font-display text-xs font-bold text-white/90">
                  Formation SaaS &amp; IA · PAC Academy
                </span>
                <a
                  href="#tarifs"
                  className="shrink-0 whitespace-nowrap font-display text-xs font-bold text-[#d8ba78] transition-colors hover:text-white"
                >
                  Voir les packs →
                </a>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Phrase d'accroche déplacée en bas du Hero comme demandé */}
        <div className="relative mt-10 rounded-2xl border border-[#C6A45C]/45 bg-[#fbf8f1] px-6 py-6 text-center shadow-sm sm:px-10 sm:py-8">
          <p className="mx-auto max-w-4xl font-display text-[clamp(1.2rem,2.45vw,1.85rem)] font-bold leading-[1.35] tracking-tight text-[#0B1F4B]">
            Et si tu pouvais{' '}
            <span className="text-[#b88f38]">créer ton propre SaaS</span>,
            simplement avec ton téléphone Android, grâce à l&apos;intelligence
            artificielle, même sans savoir{' '}
            <span className="text-[#b88f38]">programmer</span> et{' '}
            <span className="text-[#b88f38]">
              sans payer d&apos;abonnements coûteux
            </span>{' '}
            ?
          </p>
        </div>

        {/* Rangée épurée 4 repères avec icônes 3D */}
        <div className="relative mt-6 grid grid-cols-1 gap-6 border-t border-[#edf0f5] bg-white/95 pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:rounded-2xl lg:border lg:border-[#dfe4ec] lg:px-6 lg:py-5 lg:shadow-sm">
          {heroContent.highlights.map((item, idx) => (
            <div key={item.value} className="flex items-start gap-3.5">
              <Icon3D
                name={highlightIcons[idx] ?? 'sparkle'}
                size="md"
                tone={idx === 2 ? 'gold' : 'navy'}
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-extrabold text-[#0B1F4B] sm:text-base">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[#5c6880] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
