import { toolsSection } from '../data/content';
import { Icon3D, type Icon3DName } from './Icon3D';

const toolIcons: Record<string, Icon3DName> = {
  assistants: 'sparkle',
  aistudio: 'code',
  supabase: 'database',
  github: 'git',
  stitch: 'design',
  hosting: 'cloud',
  android: 'android',
};

export function ToolsSection() {
  return (
    <section
      id="outils"
      className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-7 w-1.5 rounded-full bg-[#2563EB]"
              />
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold leading-tight tracking-tight text-[#0B1F4B]">
                {toolsSection.title}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3b4760] sm:text-base">
              {toolsSection.subtitle}
            </p>
          </div>
          <p className="text-xs font-medium text-[#5c6880] sm:text-sm">
            Versions gratuites privilégiées lorsque c’est possible
          </p>
        </div>

        {/* Grille aérée d'outils avec icônes 3D (zéro surcharge) */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {toolsSection.tools.map((tool) => {
            const iconName = toolIcons[tool.id] ?? 'code';
            const isBonus = tool.id === 'android';
            return (
              <article
                key={tool.id}
                className={`flex flex-col rounded-xl border p-5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#0B1F4B]/6 ${
                  isBonus
                    ? 'border-[#2563EB]/70 bg-[#EEF4FF] sm:col-span-2'
                    : 'border-[#e2e8f0] bg-white hover:border-[#2563EB]/65'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon3D
                    name={iconName}
                    size="md"
                    tone={isBonus ? 'gold' : 'navy'}
                  />
                  {tool.statusNote && (
                    <span className="text-right text-[11px] font-bold text-[#2563EB]">
                      {tool.statusNote}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-[#0B1F4B]">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5c6880]">
                  {tool.role}
                </p>
              </article>
            );
          })}
        </div>

        {/* Note éditoriale sobre */}
        <div className="mt-8 rounded-2xl border border-[#dfe4ec] bg-white px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div className="max-w-3xl space-y-1.5 text-sm leading-relaxed text-[#3b4760]">
            {toolsSection.closingParagraphs.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <a
            href="#android"
            className="mt-4 inline-flex shrink-0 whitespace-nowrap font-display text-sm font-bold text-[#0B1F4B] underline decoration-[#2563EB] underline-offset-4 hover:text-[#2563EB] sm:mt-0"
          >
            Voir l’atelier Android ↓
          </a>
        </div>
      </div>
    </section>
  );
}
