import { useState } from 'react';
import { ArrowRight, LayoutGrid, List } from 'lucide-react';
import {
  courseModules,
  modulePhases,
  type ModulePhase,
} from '../data/content';
import { Icon3D, type Icon3DName } from './Icon3D';

const moduleIcons: Record<number, Icon3DName> = {
  1: 'search',
  2: 'settings',
  3: 'design',
  4: 'code',
  5: 'database',
  6: 'check',
  7: 'cloud',
  8: 'cart',
  9: 'megaphone',
  10: 'chart',
};

export function ProgrammeSection() {
  const [activePhase, setActivePhase] = useState<ModulePhase>('all');
  const [viewMode, setViewMode] = useState<'compact' | 'detailed'>('compact');
  const [selectedNumber, setSelectedNumber] = useState<number>(1);

  const visibleModules =
    activePhase === 'all'
      ? courseModules
      : courseModules.filter((m) => m.phase === activePhase);

  const selectedModule =
    visibleModules.find((m) => m.number === selectedNumber) ??
    visibleModules[0] ??
    courseModules[0];

  const handlePhaseChange = (phase: ModulePhase) => {
    setActivePhase(phase);
    const nextList =
      phase === 'all'
        ? courseModules
        : courseModules.filter((m) => m.phase === phase);
    if (nextList.length > 0 && !nextList.some((m) => m.number === selectedNumber)) {
      setSelectedNumber(nextList[0].number);
    }
  };

  return (
    <section
      id="programme"
      className="border-t border-[#dfe4ec] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* En-tête centré avec filets dorés élégants inspirés de l'image 2 */}
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
            Programme structuré · 10 modules pratiques
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-[#2563EB]/60 sm:block lg:w-28"
            />
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-tight tracking-tight text-[#0B1F4B]">
              Programme de la formation : 10 modules pratiques
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-px w-16 bg-[#2563EB]/60 sm:block lg:w-28"
            />
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5c6880] sm:text-base">
            Clique sur un module pour découvrir son contenu détaillé, ou passe en vue complète pour tout parcourir d’un coup d’œil.
          </p>
        </div>

        {/* Barre de filtres + bascule compact/détaillé */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div
            role="tablist"
            aria-label="Filtrer les modules par étape"
            className="flex flex-wrap justify-center gap-1.5 rounded-full border border-[#dfe4ec] bg-[#f5f7fa] p-1"
          >
            {modulePhases.map((phase) => {
              const isActive = activePhase === phase.id;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePhaseChange(phase.id)}
                  className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm ${
                    isActive
                      ? 'bg-[#0B1F4B] text-white shadow-sm'
                      : 'text-[#3b4760] hover:bg-white hover:text-[#0B1F4B]'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Mode d'affichage du programme"
            className="inline-flex shrink-0 rounded-full border border-[#dfe4ec] bg-[#f5f7fa] p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('compact')}
              aria-pressed={viewMode === 'compact'}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'compact'
                  ? 'bg-white text-[#0B1F4B] shadow-sm'
                  : 'text-[#5c6880] hover:text-[#0B1F4B]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Vue compacte</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('detailed')}
              aria-pressed={viewMode === 'detailed'}
              className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'detailed'
                  ? 'bg-white text-[#0B1F4B] shadow-sm'
                  : 'text-[#5c6880] hover:text-[#0B1F4B]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Tout afficher</span>
            </button>
          </div>
        </div>

        {/* Vue compacte : Grille 5×2 iconique inspirée de l'image 2 + panneau de détail interactif */}
        {viewMode === 'compact' ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {visibleModules.map((mod) => {
                const isSelected = selectedModule.number === mod.number;
                return (
                  <button
                    key={mod.number}
                    type="button"
                    onClick={() => setSelectedNumber(mod.number)}
                    aria-pressed={isSelected}
                    className={`group relative flex flex-col items-center rounded-xl border p-4 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-5 ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#EEF4FF] shadow-md shadow-[#2563EB]/12 ring-2 ring-[#2563EB]/20'
                        : 'border-[#e2e8f0] bg-white hover:-translate-y-0.5 hover:border-[#2563EB]/55 hover:bg-[#f4f7fb]'
                    }`}
                  >
                    <span
                      className={`absolute left-3 top-3 inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold tabular-figures shadow-sm ${
                        isSelected
                          ? 'bg-[#0B1F4B] text-[#38BDF8]'
                          : 'bg-[#2563EB] text-white'
                      }`}
                    >
                      {String(mod.number).padStart(2, '0')}
                    </span>

                    <div className="mt-4">
                      <Icon3D
                        name={moduleIcons[mod.number] ?? 'sparkle'}
                        size="md"
                        tone={isSelected ? 'gold' : 'navy'}
                      />
                    </div>

                    <h3 className="mt-3.5 font-display text-xs font-bold leading-snug text-[#0B1F4B] sm:text-[13px]">
                      {mod.title}
                    </h3>
                    <span className="mt-1.5 text-[11px] font-medium text-[#5c6880]">
                      {mod.phaseLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Panneau de détail complet du module sélectionné */}
            <article
              aria-live="polite"
              className="mt-6 rounded-2xl border border-[#2563EB]/50 bg-[#f8fafc] p-6 shadow-sm sm:p-8"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
                <div className="flex shrink-0 items-center gap-4 lg:w-72 lg:flex-col lg:items-start">
                  <Icon3D
                    name={moduleIcons[selectedModule.number] ?? 'sparkle'}
                    size="lg"
                    tone="navy"
                  />
                  <div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.06em] text-[#2563EB] tabular-figures">
                      Module {selectedModule.number} · {selectedModule.phaseLabel}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-extrabold leading-snug text-[#0B1F4B]">
                      {selectedModule.title}
                    </h3>
                  </div>
                </div>

                <div className="flex-1 border-t border-[#dfe4ec] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <ul className="grid gap-3 text-sm leading-relaxed text-[#3b4760] sm:grid-cols-2 sm:text-[15px]">
                    {selectedModule.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#2563EB]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {selectedModule.note && (
                    <p className="mt-5 rounded-xl border border-[#dfe4ec] bg-white px-4 py-3 text-xs leading-relaxed text-[#5c6880] sm:text-sm">
                      {selectedModule.note}
                    </p>
                  )}
                </div>
              </div>
            </article>
          </>
        ) : (
          /* Vue complète : Tous les modules détaillés */
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {visibleModules.map((mod) => (
              <article
                key={mod.number}
                className="flex flex-col rounded-2xl border border-[#dfe4ec] bg-[#f8fafc] p-6 transition-colors duration-150 hover:border-[#2563EB]/70 hover:bg-white sm:p-7"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#e5eaf2] pb-4">
                  <div className="flex items-center gap-3">
                    <Icon3D
                      name={moduleIcons[mod.number] ?? 'sparkle'}
                      size="sm"
                      tone="navy"
                    />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#2563EB] tabular-figures">
                      Module {String(mod.number).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#5c6880]">
                    {mod.phaseLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[#0B1F4B]">
                  {mod.title}
                </h3>

                <ul className="mt-4 flex-1 space-y-2.5 text-sm leading-relaxed text-[#3b4760]">
                  {mod.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {mod.note && (
                  <p className="mt-5 border-t border-[#e5eaf2] pt-4 text-xs leading-relaxed text-[#5c6880] sm:text-sm">
                    {mod.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}

        {/* Bannière Projet pratique final */}
        <div className="mt-10 rounded-2xl bg-[#0B1F4B] p-6 text-white shadow-lg shadow-[#0B1F4B]/10 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="flex items-start gap-4">
            <Icon3D name="rocket" size="lg" tone="gold" />
            <div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Projet pratique final
              </h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-white/85 sm:text-base">
                Chaque participant travaille sur son propre SaaS, de l’idée à la mise en ligne, avec les bases nécessaires pour commencer sa commercialisation.
              </p>
            </div>
          </div>
          <a
            href="#tarifs"
            className="mt-6 inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8] lg:mt-0"
          >
            <span>Voir les formules</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
