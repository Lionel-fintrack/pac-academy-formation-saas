import { modalitiesSection, outcomesSection } from '../data/content';
import { Icon3D, type Icon3DName } from './Icon3D';

const exampleIcons: Icon3DName[] = [
  'layers',
  'calendar',
  'receipt',
  'store',
  'globe',
];
const modalityIcons: Icon3DName[] = [
  'radio',
  'hammer',
  'target',
  'users',
  'clock',
  'clock',
];

export function OutcomesAndModalities() {
  return (
    <>
      {/* G. Ce que le participant pourra réaliser */}
      <section
        id="realisations"
        className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                Applications concrètes
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F4B]">
                {outcomesSection.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-[1.72] text-[#3b4760]">
                {outcomesSection.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      index === 4 ? 'font-medium text-[#0B1F4B]' : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              <p className="mt-6 border-t border-[#dfe4ec] pt-4 text-xs leading-relaxed text-[#5c6880]">
                {outcomesSection.disclaimer}
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="mb-4 text-xs font-semibold text-[#5c6880]">
                Exemples de projets envisageables
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {outcomesSection.examples.map((example, index) => {
                  const iconName = exampleIcons[index] ?? 'layers';
                  const isLast = index === outcomesSection.examples.length - 1;
                  return (
                    <article
                      key={example.title}
                      className={`rounded-xl border border-[#e2e8f0] bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/70 hover:shadow-md hover:shadow-[#0B1F4B]/6 ${
                        isLast ? 'sm:col-span-2 sm:flex sm:items-center sm:gap-5' : ''
                      }`}
                    >
                      <Icon3D
                        name={iconName}
                        size="md"
                        tone={isLast ? 'gold' : 'navy'}
                      />
                      <div className={isLast ? 'mt-3.5 sm:mt-0' : 'mt-4'}>
                        <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                          {example.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5c6880]">
                          {example.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modalités de la formation */}
      <section
        id="modalites"
        className="border-t border-[#dfe4ec] bg-[#0B1F4B] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#38BDF8]">
              Organisation pratique
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-tight tracking-tight text-white">
              {modalitiesSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              {modalitiesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modalitiesSection.items.map((item, index) => {
              const iconName = modalityIcons[index] ?? 'clock';
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-6"
                >
                  <Icon3D
                    name={iconName}
                    size="md"
                    tone={index % 2 === 1 ? 'gold' : 'navy'}
                  />
                  <h3 className="mt-4 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
