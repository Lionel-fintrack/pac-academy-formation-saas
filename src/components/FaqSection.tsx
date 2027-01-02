import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/content';
import { useSiteSettings } from '../context/SiteSettingsContext';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { trackClick } = useSiteSettings();

  const toggle = (index: number) => {
    setOpenIndex((current) => {
      if (current === index) return null;
      trackClick('click_faq');
      return index;
    });
  };

  return (
    <section
      id="faq"
      className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB]">
            Questions fréquentes
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-[#0B1F4B]">
            Toutes les réponses avant de te lancer
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#e2e8f0] rounded-xl border border-[#e2e8f0] bg-white shadow-sm">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-semibold text-[#0B1F4B] transition-colors hover:bg-[#f5f7fa]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-figures">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#5c6880] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B1F4B]' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 pl-12 text-sm leading-[1.72] text-[#3b4760] sm:px-6 sm:pb-6 sm:pl-14 sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
