import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { androidSection } from '../data/content';
import { Icon3D } from './Icon3D';

export function AndroidSection() {
  return (
    <section
      id="android"
      className="border-t border-[#dfe4ec] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Grande carte vitrine bleu marine inspirée de l'image 2 mais aérée et lisible */}
        <div className="overflow-hidden rounded-3xl bg-[#0B1F4B] text-white shadow-xl shadow-[#0B1F4B]/12">
          <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Colonne gauche : promesse Android + 3 piliers + texte intégral */}
            <div className="lg:col-span-7">
              <p className="font-display text-xs font-semibold tracking-[0.06em] text-[#C6A45C]">
                Accessibilité mobile-first
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.65rem,2.9vw,2.3rem)] font-extrabold leading-tight tracking-tight text-white">
                {androidSection.title}
              </h2>

              <div className="mt-6 space-y-4">
                {androidSection.pillars.map((pillar) => (
                  <div key={pillar.title} className="flex items-start gap-3.5">
                    <Icon3D name="check" size="xs" tone="gold" className="mt-0.5" />
                    <div>
                      <p className="font-display text-sm font-bold text-white sm:text-base">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/75">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comparatif clair : formation principale sur Android vs bonus natif sur ordinateur */}
              <div className="mt-8 grid gap-4 border-t border-white/12 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Icon3D name="android" size="sm" tone="gold" />
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      Formation principale
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                      Ton téléphone Android suffit pour créer et mettre en ligne ton SaaS.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon3D name="laptop" size="sm" tone="navy" />
                  <div>
                    <p className="font-display text-sm font-bold text-[#d8ba78]">
                      Bonus natif Android
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                      Ordinateur requis uniquement pour Capacitor et Android Studio.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne droite : Photo entrepreneur bleu marine + ordinateur (fond blanc encadré proprement) */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="w-full max-w-[340px] overflow-hidden rounded-3xl border-2 border-[#C6A45C]/55 bg-white pt-5 shadow-2xl shadow-black/35">
                <img
                  src={siteConfig.media.blueSuitLaptop}
                  alt="Entrepreneur en costume bleu tenant un ordinateur portable pour la partie bonus Android native"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-72 w-auto object-contain object-bottom sm:h-80"
                />
                <div className="border-t border-[#edf0f5] bg-[#f8fafc] px-4 py-3 text-center">
                  <p className="font-display text-xs font-bold text-[#0B1F4B]">
                    Android suffisant · Ordinateur pour le bonus natif
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Texte éditorial intégral dépliable pour conserver 100 % du cahier des charges sans alourdir la section */}
          <details className="group border-t border-white/12 bg-[#081739]">
            <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-3.5 font-display text-sm font-semibold text-[#d8ba78] transition-colors hover:bg-white/[0.03] sm:px-10 [&::-webkit-details-marker]:hidden">
              <span>Lire tout sur le fonctionnement pratique depuis ton téléphone Android</span>
              <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="space-y-3.5 border-t border-white/10 px-6 py-6 text-sm leading-[1.75] text-white/85 sm:px-10 sm:text-[15px]">
              {androidSection.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 2 || index === 7
                      ? 'font-semibold text-[#f4deaa]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
