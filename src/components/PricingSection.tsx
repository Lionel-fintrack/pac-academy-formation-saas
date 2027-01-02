import { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { getFormulaAction, siteConfig } from '../config/siteConfig';
import { useSiteSettings } from '../context/SiteSettingsContext';
import type { ClickEventKey } from '../firebase/analyticsAndSettings';
import { CountdownTimer } from './CountdownTimer';
import { Icon3D } from './Icon3D';
import {
  PaymentReminderModal,
  type SelectedPaymentOffer,
} from './PaymentReminderModal';
import {
  optionsAndBonus,
  premiumComparison,
  pricingFormulas,
  promoSection,
  saasDeveloperPremium,
} from '../data/content';

const formulaSummaryBoxes: Record<string, string> = {
  formule1: '3 JOURS EN DIRECT + 2 SEMAINES DE SUIVI COLLECTIF',
  formule2: '3 JOURS EN DIRECT + 4 SEMAINES D’ACCOMPAGNEMENT',
  formule3: '3 JOURS EN PRÉSENTIEL + 2 SEMAINES DE SUIVI COLLECTIF',
  formule4: '2 À 3 JOURS INDIVIDUEL + 2 SEMAINES DE SUIVI COLLECTIF',
};

export function PricingSection() {
  const { promoActive, chariowUrl, settings, trackClick } = useSiteSettings();
  const [showPromoView, setShowPromoView] = useState(promoActive);
  const [selectedOffer, setSelectedOffer] =
    useState<SelectedPaymentOffer | null>(null);

  useEffect(() => {
    setShowPromoView(promoActive);
  }, [promoActive]);

  const effectivePromo = promoActive && showPromoView;

  const premiumAction = getFormulaAction(
    saasDeveloperPremium.id,
    `${saasDeveloperPremium.name} (${saasDeveloperPremium.promoPrice} promo / ${saasDeveloperPremium.normalPrice} normal)`
  );
  const effectiveChariowUrl = premiumAction.isChariowConfigured
    ? chariowUrl
    : premiumAction.url;

  const openPremiumModal = (forcePromo?: boolean) => {
    trackClick('click_saas_developer_premium');
    setSelectedOffer({
      label: saasDeveloperPremium.name,
      promoPrice: saasDeveloperPremium.promoPrice,
      normalPrice: saasDeveloperPremium.normalPrice,
      chariowUrl: effectiveChariowUrl,
      showPromoFirst: promoActive ? (forcePromo ?? effectivePromo) : false,
    });
  };

  const formulaClickKeyMap: Record<string, ClickEventKey> = {
    formule1: 'click_formule1',
    formule2: 'click_formule2',
    formule3: 'click_formule3',
    formule4: 'click_formule4',
  };

  return (
    <section
      id="tarifs"
      className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* En-tête formules + sélecteur d'affichage */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              Formules &amp; tarifs officiels
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3.1vw,2.5rem)] font-bold leading-tight tracking-tight text-[#0B1F4B]">
              Choisis ta formule de formation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3b4760]">
              {promoActive
                ? 'Tous les prix sont exprimés en FCFA. Les 10 premiers inscrits ayant effectivement payé bénéficient immédiatement des tarifs promotionnels.'
                : 'Tous les prix sont exprimés en FCFA. Choisis la formule adaptée à ton rythme et à ton objectif.'}
            </p>
          </div>

          {promoActive && (
            <div
              role="group"
              aria-label="Affichage des tarifs"
              className="inline-flex self-start rounded-xl border border-[#dfe4ec] bg-white p-1.5 shadow-sm lg:self-auto"
            >
              <button
                type="button"
                onClick={() => setShowPromoView(true)}
                aria-pressed={effectivePromo}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors duration-150 sm:text-sm ${
                  effectivePromo
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#3b4760] hover:text-[#0B1F4B]'
                }`}
              >
                Promo 10 premiers
              </button>
              <button
                type="button"
                onClick={() => setShowPromoView(false)}
                aria-pressed={!effectivePromo}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-bold transition-colors duration-150 sm:text-sm ${
                  !effectivePromo
                    ? 'bg-[#0B1F4B] text-white'
                    : 'text-[#3b4760] hover:text-[#0B1F4B]'
                }`}
              >
                Tarifs normaux
              </button>
            </div>
          )}
        </div>

        {/* Rappel important de paiement Chariow + confirmation WhatsApp */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#2563EB]/60 bg-[#EEF4FF] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-start gap-3.5">
            <Icon3D name="info" size="sm" tone="gold" className="mt-0.5" />
            <p className="text-sm leading-relaxed text-[#0B1F4B]">
              <strong>Important avant de payer :</strong> lorsque tu cliques sur
              le lien Chariow,{' '}
              <strong>renseigne toi-même le montant exact de la formule choisie</strong>,
              puis{' '}
              <strong>envoie ta confirmation de paiement par WhatsApp</strong> au{' '}
              <a
                href={siteConfig.whatsapp.contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick('click_whatsapp_contact')}
                className="whitespace-nowrap font-extrabold underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB]"
              >
                {siteConfig.whatsapp.contactNumberDisplay}
              </a>
              .
            </p>
          </div>
          {premiumAction.isChariowConfigured && (
            <a
              href={effectiveChariowUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('click_chariow_direct')}
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#0B1F4B]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B]"
            >
              <span>Lien Chariow direct</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Les 4 formules principales */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {pricingFormulas.map((formula) => {
            const action = getFormulaAction(
              formula.id,
              `${formula.number} — ${formula.name}`
            );
            const activePrice = effectivePromo
              ? formula.promoPrice
              : formula.normalPrice;
            const secondaryPrice = effectivePromo
              ? formula.normalPrice
              : formula.promoPrice;
            const targetUrl = action.isChariowConfigured
              ? chariowUrl
              : action.url;

            const isIndividual = formula.id === 'formule4';

            return (
              <article
                key={formula.id}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-5 text-white transition-all duration-150 sm:p-7 ${
                  formula.highlighted
                    ? 'border-2 border-[#2563EB] bg-[#0B1F4B] shadow-2xl shadow-[#2563EB]/20 ring-4 ring-[#2563EB]/15 md:-translate-y-1.5'
                    : isIndividual
                    ? 'border border-[#38BDF8]/55 bg-[#071433] shadow-xl shadow-[#0B1F4B]/18 hover:border-[#38BDF8]'
                    : 'border border-white/15 bg-[#071433] shadow-lg shadow-[#0B1F4B]/14 hover:border-[#38BDF8]/55'
                }`}
              >
                {/* Bandeau supérieur distinctif pour la formule recommandée */}
                {formula.highlighted && (
                  <div className="-mx-5 -mt-5 mb-5 bg-[#2563EB] px-4 py-2 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:-mx-7 sm:-mt-7">
                    Formule recommandée
                  </div>
                )}

                {/* Visuel flyer officiel encadré */}
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#040B1F] p-2">
                  <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#040B1F]">
                    <img
                      src={siteConfig.media.officialFlyer}
                      alt={`${formula.name} — Project Achievement Consulting Academy`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* Badge centré */}
                <div className="mt-6 flex flex-col items-center text-center">
                  <span
                    className={`inline-flex items-center rounded-full border px-4 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                      formula.highlighted
                        ? 'border-[#38BDF8]/60 bg-[#2563EB]/30 text-white'
                        : isIndividual
                        ? 'border-[#38BDF8]/50 bg-[#38BDF8]/12 text-[#38BDF8]'
                        : 'border-white/20 bg-white/6 text-[#38BDF8]'
                    }`}
                  >
                    {formula.number}
                    {isIndividual ? ' · Sur mesure' : ''}
                  </span>

                  {/* Grand prix promo mis en avant + prix normal barré */}
                  <div className="mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1">
                    <p
                      className={`font-display text-[clamp(2.2rem,4.2vw,2.85rem)] font-extrabold leading-none tracking-tight tabular-figures ${
                        formula.highlighted ? 'text-white' : 'text-[#38BDF8]'
                      }`}
                    >
                      {activePrice}
                    </p>
                    {promoActive && (
                      <span
                        className={`font-mono text-sm font-medium tabular-figures sm:text-base ${
                          effectivePromo
                            ? 'text-white/50 line-through'
                            : 'text-[#38BDF8]'
                        }`}
                      >
                        {effectivePromo
                          ? secondaryPrice
                          : `Promo : ${secondaryPrice}`}
                      </span>
                    )}
                  </div>

                  {effectivePromo && (
                    <p className="mt-1.5 text-xs font-semibold text-[#38BDF8] tabular-figures">
                      −{formula.discount} · Tarif 10 premiers inscrits payés
                    </p>
                  )}

                  {/* Titre & description courte centrés */}
                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-white">
                    {formula.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                    {formula.format}
                  </p>
                </div>

                {/* Séparateur fin */}
                <hr className="my-6 border-white/12" />

                {/* Encadré récapitulatif */}
                <div className="rounded-xl border border-[#38BDF8]/25 bg-white/[0.04] px-4 py-3 text-center">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.06em] text-[#38BDF8] sm:text-[13px]">
                    {formulaSummaryBoxes[formula.id] ?? formula.format}
                  </p>
                </div>

                {/* Liste à puces avec coches bleu ciel */}
                <ul className="mt-6 flex-1 space-y-3 text-sm leading-relaxed text-white/85">
                  {formula.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                        strokeWidth={2.75}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Bouton Chariow bleu vif */}
                <button
                  type="button"
                  onClick={() => {
                    const key = formulaClickKeyMap[formula.id];
                    if (key) trackClick(key);
                    setSelectedOffer({
                      label: `${formula.number} — ${formula.name}`,
                      promoPrice: formula.promoPrice,
                      normalPrice: formula.normalPrice,
                      chariowUrl: targetUrl,
                      showPromoFirst: effectivePromo,
                    });
                  }}
                  className={`mt-7 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-extrabold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    formula.highlighted
                      ? 'bg-[#2563EB] text-white shadow-lg shadow-[#2563EB]/30 hover:bg-[#1D4ED8]'
                      : 'bg-[#2563EB]/90 text-white hover:bg-[#2563EB]'
                  }`}
                >
                  <span>
                    {action.isChariowConfigured
                      ? 'Payer via Chariow'
                      : 'Choisir cette formule'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Offre phare supérieure : SAAS DEVELOPER PREMIUM */}
        <article
          id="saas-developer-premium"
          className="mt-14 overflow-hidden rounded-3xl border border-[#2563EB]/70 border-t-4 border-t-[#38BDF8] bg-[#071433] p-6 text-white shadow-2xl shadow-[#0B1F4B]/24 sm:p-8 lg:p-10"
        >
          {/* En-tête : flyer officiel + positionnement, tarif & CTA */}
          <div className="grid items-center gap-8 border-b border-white/12 pb-8 lg:grid-cols-12">
            <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-[#2563EB]/45 bg-[#0B1F4B] p-2">
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#040B1F]">
                  <img
                    src={siteConfig.media.officialFlyer}
                    alt="SAAS DEVELOPER PREMIUM — Project Achievement Consulting Academy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full border border-[#2563EB]/70 bg-[#2563EB]/15 px-4 py-1 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#38BDF8]">
                  {saasDeveloperPremium.badge}
                </span>
                <div className="inline-flex items-center gap-2">
                  <Icon3D name="code" size="xs" tone="navy" />
                  <span className="text-xs font-bold text-[#38BDF8]">+</span>
                  <Icon3D name="android" size="xs" tone="gold" />
                  <span className="text-xs font-semibold text-white/80">
                    Double parcours SaaS &amp; Android natif
                  </span>
                </div>
              </div>

              <h3 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold uppercase leading-[1.08] tracking-tight text-white">
                {saasDeveloperPremium.name}
              </h3>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {saasDeveloperPremium.tagline}
              </p>

              {/* Prix normal barré + tarif promotionnel mis en évidence */}
              <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                <p className="font-display text-[clamp(2.2rem,4.5vw,3rem)] font-extrabold leading-none tracking-tight text-[#38BDF8] tabular-figures">
                  {effectivePromo
                    ? saasDeveloperPremium.promoPrice
                    : saasDeveloperPremium.normalPrice}
                </p>
                {promoActive && (
                  <span
                    className={`text-base font-medium tabular-figures sm:text-lg ${
                      effectivePromo
                        ? 'text-white/60 line-through'
                        : 'text-[#38BDF8]'
                    }`}
                  >
                    {effectivePromo
                      ? `Prix normal : ${saasDeveloperPremium.normalPrice}`
                      : `Promo 10 premiers : ${saasDeveloperPremium.promoPrice}`}
                  </span>
                )}
              </div>
              {promoActive && (
                <p className="mt-1.5 text-xs font-semibold text-[#38BDF8] tabular-figures sm:text-sm">
                  −{saasDeveloperPremium.discount} · Tarif promotionnel réservé aux 10 premiers inscrits ayant effectivement payé
                </p>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => openPremiumModal()}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#2563EB] px-8 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>
                    {premiumAction.isChariowConfigured
                      ? 'Payer SaaS Developer Premium via Chariow'
                      : 'Choisir SaaS Developer Premium'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <a
                  href={siteConfig.whatsapp.contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackClick('click_whatsapp_contact')}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#2563EB]/70 hover:bg-white/10"
                >
                  <Icon3D name="whatsapp" size="xs" tone="light" />
                  <span>Poser une question sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Double parcours : Partie 1 (SaaS) & Partie 2 (Android natif) */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* PARTIE 1 */}
            <div className="rounded-2xl border border-[#2563EB]/30 bg-[#0B1F4B]/80 p-5 sm:p-6">
              <div className="flex items-center gap-3 border-b border-white/12 pb-4">
                <Icon3D name="globe" size="md" tone="navy" />
                <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.04em] text-[#38BDF8] sm:text-base">
                  {saasDeveloperPremium.part1.title}
                </h4>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/85">
                {saasDeveloperPremium.part1.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                      strokeWidth={2.75}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PARTIE 2 */}
            <div className="rounded-2xl border border-[#2563EB]/45 bg-[#0B1F4B]/90 p-5 sm:p-6">
              <div className="flex items-center gap-3 border-b border-white/12 pb-4">
                <Icon3D name="android" size="md" tone="gold" />
                <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.04em] text-[#38BDF8] sm:text-base">
                  {saasDeveloperPremium.part2.title}
                </h4>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white/85">
                {saasDeveloperPremium.part2.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                      strokeWidth={2.75}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Précisions matérielles & périmètre */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#2563EB]/30 bg-[#040B1F]/70 p-5 text-xs leading-relaxed text-white/80 sm:flex-row sm:items-start sm:gap-6 sm:text-sm">
            <Icon3D name="laptop" size="sm" tone="gold" className="shrink-0" />
            <div className="space-y-1.5">
              <p>
                <strong className="text-[#38BDF8]">Matériel requis :</strong>{' '}
                {saasDeveloperPremium.computerNote}
              </p>
              <p>
                <strong className="text-[#38BDF8]">Frais externes :</strong>{' '}
                {saasDeveloperPremium.playStoreNote}
              </p>
              <p className="text-white/70">
                {saasDeveloperPremium.modalityNote}
              </p>
            </div>
          </div>
        </article>

        {/* Différenciation claire : Présentiel individuel Premium vs SAAS DEVELOPER PREMIUM */}
        <div className="mt-12">
          <div className="text-center">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#2563EB]">
              Comparer les deux offres supérieures
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold tracking-tight text-[#0B1F4B]">
              Présentiel individuel Premium ou SaaS Developer Premium ?
            </h3>
          </div>

          <div className="mx-auto mt-7 grid max-w-5xl gap-6 md:grid-cols-2">
            {premiumComparison.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col rounded-2xl border p-6 sm:p-7 ${
                  item.featured
                    ? 'border-[#2563EB] bg-[#0B1F4B] text-white shadow-lg shadow-[#0B1F4B]/15'
                    : 'border-[#dfe4ec] bg-white text-[#0B1F4B] shadow-sm'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-display text-xs font-bold uppercase tracking-[0.06em] ${
                      item.featured ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                    }`}
                  >
                    {item.focus}
                  </span>
                  <div className="flex items-baseline gap-2 tabular-figures">
                    <span className="font-display text-lg font-extrabold">
                      {promoActive ? item.promoPrice : item.normalPrice}
                    </span>
                    {promoActive && (
                      <span
                        className={`text-xs line-through ${
                          item.featured ? 'text-white/55' : 'text-[#8a94a8]'
                        }`}
                      >
                        {item.normalPrice}
                      </span>
                    )}
                  </div>
                </div>

                <h4 className="mt-2 font-display text-lg font-extrabold sm:text-xl">
                  {item.name}
                </h4>

                <ul
                  className={`mt-4 flex-1 space-y-2.5 text-sm leading-relaxed ${
                    item.featured ? 'text-white/85' : 'text-[#3b4760]'
                  }`}
                >
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check
                        aria-hidden="true"
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          item.featured ? 'text-[#38BDF8]' : 'text-[#2563EB]'
                        }`}
                        strokeWidth={2.75}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Section promotionnelle des 10 premiers inscrits (masquée si promo désactivée en Admin) */}
        {promoActive && (
        <div
          id="promotion"
          className="mt-16 overflow-hidden rounded-3xl bg-[#0B1F4B] text-white shadow-xl shadow-[#0B1F4B]/15"
        >
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                <Icon3D name="gift" size="lg" tone="gold" />
                <div className="max-w-2xl">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#38BDF8]">
                    Promotion de lancement
                  </p>
                  <h3 className="mt-1.5 font-display text-[clamp(1.25rem,2.3vw,1.8rem)] font-extrabold leading-snug tracking-tight text-white">
                    {promoSection.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#38BDF8] sm:text-base">
                    SAAS DEVELOPER PREMIUM :{' '}
                    <span className="font-display font-extrabold tabular-figures">
                      150 000 FCFA
                    </span>{' '}
                    <span className="font-normal text-white/70 line-through tabular-figures">
                      au lieu de 180 000 FCFA
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openPremiumModal(true)}
                className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2563EB] px-7 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Réserver ma place</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            {settings.countdownEnabled && settings.countdownEndAt.trim() && (
              <CountdownTimer
                endAt={settings.countdownEndAt}
                label={settings.countdownLabel}
                variant="banner"
              />
            )}

            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/15">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/15 bg-white/5 text-xs font-semibold text-white/80">
                    <th scope="col" className="px-5 py-3.5">
                      Offre
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-right">
                      Tarif normal
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-right">
                      Prix promo
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-right">
                      Réduction
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {promoSection.rows.map((row) => (
                    <tr
                      key={row.id}
                      className={
                        row.id === 'saasDeveloperPremium'
                          ? 'bg-[#2563EB]/10 transition-colors hover:bg-[#2563EB]/15'
                          : 'transition-colors hover:bg-white/[0.04]'
                      }
                    >
                      <td className="px-5 py-4 font-semibold text-white">
                        {row.offer}
                      </td>
                      <td className="px-5 py-4 text-right text-white/70 line-through tabular-figures">
                        {row.normalPrice}
                      </td>
                      <td className="px-5 py-4 text-right font-display text-base font-bold text-[#38BDF8] tabular-figures">
                        {row.promoPrice}
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-white tabular-figures">
                        {row.discount}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
              {promoSection.rules.map((rule) => (
                <div key={rule} className="flex items-start gap-2.5">
                  <Icon3D name="info" size="xs" tone="navy" className="mt-0.5" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        )}

        {/* Options complémentaires */}
        <div id="options" className="mt-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
              En complément
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-tight text-[#0B1F4B]">
              {optionsAndBonus.title}
            </h3>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {optionsAndBonus.items.map((opt, idx) => (
              <article
                key={opt.title}
                className="flex flex-col rounded-2xl border border-[#dfe4ec] bg-white p-6 shadow-sm sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon3D
                    name={idx === 0 ? 'clock' : 'android'}
                    size="md"
                    tone={idx === 0 ? 'navy' : 'gold'}
                  />
                  <p className="font-display text-2xl font-extrabold text-[#0B1F4B] tabular-figures">
                    {opt.price}
                  </p>
                </div>
                <h4 className="mt-4 font-display text-lg font-bold leading-snug text-[#0B1F4B]">
                  {opt.title}
                </h4>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#3b4760]">
                  {opt.description}
                </p>
                {premiumAction.isChariowConfigured && (
                  <button
                    type="button"
                    onClick={() => {
                      trackClick(
                        idx === 0
                          ? 'click_option_coaching'
                          : 'click_option_android'
                      );
                      setSelectedOffer({
                        label: opt.title,
                        promoPrice: opt.price,
                        normalPrice: opt.price,
                        chariowUrl: effectiveChariowUrl,
                        showPromoFirst: false,
                      });
                    }}
                    className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#0B1F4B]/20 bg-[#f8fafc] px-4 py-2 text-xs font-bold text-[#0B1F4B] transition-colors hover:border-[#0B1F4B] hover:bg-white sm:text-sm"
                  >
                    <span>Régler cette option via Chariow</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      <PaymentReminderModal
        offer={selectedOffer}
        onClose={() => setSelectedOffer(null)}
      />
    </section>
  );
}
