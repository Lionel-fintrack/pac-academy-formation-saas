import { ArrowRight, ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { finalCtaContent, navLinks } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { BrandLogo } from './BrandLogo';
import { Icon3D } from './Icon3D';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  onOpenHtmlExport: () => void;
  onOpenRegistration: () => void;
}

export function Footer({
  onOpenLegal,
  onOpenHtmlExport,
  onOpenRegistration,
}: FooterProps) {
  const { trackClick } = useSiteSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 10. Appel à l'action final */}
      <section className="relative overflow-hidden bg-[#0B1F4B] py-14 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="hero-grid-pattern pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full bg-[#C6A45C]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex items-start gap-5">
              <Icon3D name="rocket" size="lg" tone="gold" />
              <div className="max-w-2xl">
                <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.3rem)] font-extrabold leading-tight tracking-tight text-white">
                  {finalCtaContent.headline}
                </h2>
                <div className="mt-4 space-y-2.5 text-sm leading-[1.7] text-white/85 sm:text-base">
                  {finalCtaContent.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className={
                        index === 2 ? 'font-semibold text-[#f4deaa]' : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenRegistration}
              className="inline-flex min-h-[54px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C6A45C] px-7 py-3 text-sm font-extrabold tracking-[0.02em] text-[#0B1F4B] shadow-lg shadow-black/25 transition-colors hover:bg-[#d8ba78] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <Icon3D name="whatsapp" size="xs" tone="light" />
              <span>{finalCtaContent.cta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. Pied de page */}
      <footer className="border-t border-white/10 bg-[#071433] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 md:pb-12 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Identité avec logo officiel */}
            <div className="md:col-span-5">
              <div className="flex items-start gap-3.5">
                <BrandLogo variant="dark" size="lg" />
                <div>
                  <p className="font-display text-sm font-bold tracking-[0.04em] text-white sm:text-base">
                    {siteConfig.brand.name}
                  </p>
                  <p className="mt-1 text-sm italic text-white/70">
                    {siteConfig.brand.signature}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
                Formation pratique à la création et à la commercialisation de SaaS grâce à l’intelligence artificielle, accessible même sans savoir programmer.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="font-display text-xs font-semibold tracking-[0.06em] text-[#C6A45C]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & légal */}
            <div className="md:col-span-4">
              <p className="font-display text-xs font-semibold tracking-[0.06em] text-[#C6A45C]">
                Contact &amp; informations
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <button
                    type="button"
                    onClick={onOpenRegistration}
                    className="text-left transition-colors hover:text-white"
                  >
                    Groupe WhatsApp de la formation
                  </button>
                </li>
                <li>
                  <a
                    href={siteConfig.whatsapp.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackClick('click_whatsapp_contact')}
                    className="transition-colors hover:text-white"
                  >
                    Contact WhatsApp : {siteConfig.whatsapp.contactNumberDisplay}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('mentions')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Mentions légales
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('confidentialite')}
                    className="text-left transition-colors hover:text-white"
                  >
                    Politique de confidentialité
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenHtmlExport}
                    className="text-left text-[#d8ba78] transition-colors hover:text-white"
                  >
                    Exporter la version HTML (Google Stitch)
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.brand.name}. Tous droits réservés.
            </p>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p>{siteConfig.brand.signature}</p>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Revenir en haut de la page"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#d8ba78] transition-colors hover:border-[#C6A45C] hover:bg-[#C6A45C] hover:text-[#0B1F4B]"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
