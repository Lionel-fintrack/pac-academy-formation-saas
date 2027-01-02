import { ArrowRight, ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { learningSection, whySection } from '../data/content';
import { Icon3D, type Icon3DName } from './Icon3D';

const stageIcons: Icon3DName[] = ['target', 'code', 'cloud', 'store'];

const learningHighlights = [
  'Créer un SaaS de A à Z avec l’IA',
  'Déployer ton application sur Internet',
  'Mettre en place un système de paiement',
  'Commercialiser et attirer tes premiers clients',
];

export function OverviewSections() {
  return (
    <section id="pourquoi" className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bandeau 3 colonnes équilibré inspiré de la maquette de référence */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Colonne gauche : Pourquoi cette formation ? */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-7 w-1.5 rounded-full bg-[#2563EB]"
              />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-[1.65rem]">
                {whySection.title}
              </h2>
            </div>

            <div className="mt-5 space-y-3.5 text-sm leading-[1.72] text-[#3b4760] sm:text-[15px]">
              {whySection.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 3 ? 'font-semibold text-[#0B1F4B]' : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Colonne centrale : Photo bureau fournie par l'utilisateur (sans nom ni témoignage inventé) */}
          <div className="flex justify-center lg:col-span-4">
            <figure className="w-full max-w-[360px] overflow-hidden rounded-3xl border border-[#2563EB]/50 bg-white p-2 shadow-xl shadow-[#0B1F4B]/10">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#0B1F4B] sm:aspect-[5/4] lg:aspect-[4/4]">
                <img
                  src={siteConfig.media.officePortrait}
                  alt="Entrepreneur travaillant sur son ordinateur portable dans son bureau"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="px-3 py-2.5 text-center text-xs font-medium text-[#5c6880]">
                De l’idée au produit numérique fonctionnel
              </figcaption>
            </figure>
          </div>

          {/* Colonne droite : Ce que nous allons apprendre (synthèse claire + bouton) */}
          <div id="apprentissage" className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-7 w-1.5 rounded-full bg-[#2563EB]"
              />
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-[1.65rem]">
                {learningSection.title}
              </h2>
            </div>

            <ul className="mt-5 space-y-3.5">
              {learningHighlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Icon3D name="check" size="xs" tone="gold" />
                  <span className="text-sm font-medium leading-snug text-[#1f2c47] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#programme"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0B1F4B] px-6 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#0B1F4B]/15 transition-colors hover:bg-[#132c66]"
            >
              <span>Voir le programme complet</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Accordéon optionnel discret + les 4 grandes étapes aérées en dessous */}
        <div className="mt-14 border-t border-[#e2e8f0] pt-10">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningSection.stages.map((stage, idx) => (
              <div
                key={stage.step}
                className="flex flex-col rounded-xl border border-[#e2e8f0] bg-white p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/70 hover:shadow-md hover:shadow-[#0B1F4B]/6"
              >
                <div className="flex items-center justify-between gap-3">
                  <Icon3D
                    name={stageIcons[idx] ?? 'sparkle'}
                    size="sm"
                    tone={idx === 3 ? 'gold' : 'navy'}
                  />
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-figures">
                    0{stage.step}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F4B]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          {/* Détail éditorial complet dépliable pour garder la page aérée sans perdre un mot du cahier des charges */}
          <details className="group mt-6 rounded-2xl border border-[#dfe4ec] bg-white">
            <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-3.5 font-display text-sm font-bold text-[#0B1F4B] transition-colors hover:bg-[#f5f7fa]/70 [&::-webkit-details-marker]:hidden">
              <span>Lire la présentation détaillée de la méthode</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-[#2563EB] transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="space-y-3.5 border-t border-[#edf0f5] px-6 py-5 text-sm leading-[1.75] text-[#3b4760] sm:text-[15px]">
              {learningSection.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0 || idx === 3 || idx === 6
                      ? 'font-semibold text-[#0B1F4B]'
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
