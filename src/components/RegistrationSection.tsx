import { ArrowRight, ChevronRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { registrationSteps } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { Icon3D, type Icon3DName } from './Icon3D';

const stepIcons: Icon3DName[] = [
  'whatsapp',
  'calendar',
  'check',
  'card',
  'thumbsup',
];

interface RegistrationSectionProps {
  onOpenRegistration: () => void;
}

export function RegistrationSection({
  onOpenRegistration,
}: RegistrationSectionProps) {
  const { chariowUrl, trackClick } = useSiteSettings();

  return (
    <section
      id="inscription"
      className="border-t border-[#dfe4ec] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-7 w-1.5 rounded-full bg-[#2563EB]"
              />
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold leading-tight tracking-tight text-[#0B1F4B]">
                Comment s’inscrire ?
              </h2>
            </div>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5c6880] sm:text-base">
              Un parcours simple en 5 étapes pour recevoir les dates, choisir ta formule et confirmer ta participation.
            </p>
          </div>
          <p className="text-xs font-medium text-[#3b4760] sm:text-sm">
            Contact direct :{' '}
            <a
              href={siteConfig.whatsapp.contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('click_whatsapp_contact')}
              className="font-bold text-[#0B1F4B] underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB]"
            >
              {siteConfig.whatsapp.contactNumberDisplay}
            </a>
          </p>
        </div>

        {/* Parcours horizontal 1 → 2 → 3 → 4 → 5 inspiré de l'image 2 */}
        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5 lg:gap-3">
          {registrationSteps.map((step, index) => (
            <li key={step.number} className="relative flex flex-col">
              <div className="flex h-full flex-col rounded-xl border border-[#e2e8f0] bg-[#f4f7fb] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/70 hover:bg-white hover:shadow-md hover:shadow-[#0B1F4B]/6">
                <div className="flex items-center justify-between gap-2">
                  <Icon3D
                    name={stepIcons[index] ?? 'check'}
                    size="md"
                    tone={index === 4 ? 'gold' : 'navy'}
                  />
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-figures">
                    Étape {step.number}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold leading-snug text-[#0B1F4B]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {step.description}
                </p>
              </div>

              {index < registrationSteps.length - 1 && (
                <ChevronRight
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-[#2563EB] lg:block"
                />
              )}
            </li>
          ))}
        </ol>

        {/* Rappel de paiement Chariow + confirmation WhatsApp */}
        <div className="mt-8 rounded-2xl border border-[#2563EB]/55 bg-[#EEF4FF] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-6">
          <div className="flex items-start gap-3.5">
            <Icon3D name="card" size="sm" tone="gold" className="mt-0.5" />
            <div className="text-sm leading-relaxed text-[#3b4760]">
              <p className="font-display font-bold text-[#0B1F4B]">
                Paiement via Chariow : renseigne toi-même le montant choisi
              </p>
              <p className="mt-0.5">
                Après avoir cliqué sur le lien de paiement, saisis le montant exact de ta formule puis envoie ta confirmation de paiement par WhatsApp au{' '}
                <a
                  href={siteConfig.whatsapp.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick('click_whatsapp_contact')}
                  className="whitespace-nowrap font-bold text-[#0B1F4B] underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB]"
                >
                  {siteConfig.whatsapp.contactNumberDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <a
            href={chariowUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick('click_chariow_direct')}
            className="mt-4 inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0B1F4B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#132c66] sm:mt-0 sm:w-auto sm:text-sm"
          >
            <span>Payer via Chariow</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Bandeau de passage à l'action sobre et direct */}
        <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#2563EB]/50 bg-[#0B1F4B] p-6 text-white sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-4">
            <Icon3D name="whatsapp" size="md" tone="light" />
            <div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Prêt à recevoir les dates et modalités ?
              </h3>
              <p className="mt-0.5 text-sm text-white/75">
                Rejoins le groupe WhatsApp officiel de PROJECT ACHIEVEMENT CONSULTING ACADEMY.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenRegistration}
            className="inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#2563EB] px-7 py-3 text-sm font-extrabold text-white shadow-md shadow-black/20 transition-colors hover:bg-[#1D4ED8] sm:w-auto"
          >
            <span>REJOINDRE LE GROUPE WHATSAPP</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
