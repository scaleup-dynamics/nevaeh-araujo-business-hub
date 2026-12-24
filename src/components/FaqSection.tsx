import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { GlassCard, SectionHeading } from '@/components/ui';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-scroll">
      <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />
      <GlassCard className="divide-y divide-linen/80 overflow-hidden">
        {t.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-blush/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta md:px-6 md:py-5 lg:px-8"
              >
                <span className="text-sm font-semibold leading-snug text-ink md:text-[15px]">
                  {item.q}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-terracotta transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-sm leading-relaxed text-taupe md:px-6 md:pb-5 lg:px-8 animate-section-in">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </GlassCard>
    </section>
  );
}
