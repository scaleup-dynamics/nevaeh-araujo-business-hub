import { Star } from 'lucide-react';
import { EditorialImage, GlassCard, SectionHeading } from '@/components/ui';
import { IMAGES } from '@/data/storefront';
import { useLanguage } from '@/i18n/LanguageContext';

export function StoryReviewsSection() {
  const { t } = useLanguage();

  return (
    <div className="space-y-8 md:space-y-10 lg:space-y-12">
      {/* Our Story */}
      <section id="story" className="section-scroll">
        <SectionHeading eyebrow={t.story.eyebrow} title={t.story.title} />
        <GlassCard className="overflow-hidden md:grid md:grid-cols-[1.02fr_0.98fr] md:items-stretch">
          <div className="relative">
            <EditorialImage
              src={IMAGES.storyPortrait}
              alt="Nevaeh Araujo smiling in a white blazer beside white hydrangeas in her Houston studio"
              className="aspect-[16/10] w-full object-cover object-[50%_15%] md:h-full md:aspect-auto"
              loading="lazy"
              fallbackLabel="Nevaeh Araujo Story"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-ink/10" />
            <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-champagne/95 px-3 py-1 text-[10px] font-semibold text-ink shadow-sm backdrop-blur-sm">
              {t.story.badge}
            </span>
          </div>

          <div className="ds-card-pad flex flex-col justify-between gap-6">
            <div>
              <h3 className="ds-h3 font-semibold text-ink text-balance">
                {t.story.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">
                {t.story.body1}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                {t.story.body2}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-linen pt-4">
              <div>
                <p className="font-serif text-xl font-bold text-ink tabular-nums md:text-2xl">
                  4
                </p>
                <p className="mt-0.5 text-[11px] font-medium leading-tight text-taupe">
                  {t.story.stat1Label}
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-ink tabular-nums md:text-2xl">
                  2.3K+
                </p>
                <p className="mt-0.5 text-[11px] font-medium leading-tight text-taupe">
                  {t.story.stat2Label}
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-bold text-ink tabular-nums md:text-2xl">
                  50
                </p>
                <p className="mt-0.5 text-[11px] font-medium leading-tight text-taupe">
                  {t.story.stat3Label}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Client Reviews */}
      <section id="reviews" className="section-scroll">
        <SectionHeading eyebrow={t.story.reviewsEyebrow} title={t.story.reviewsTitle} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.story.reviews.map((review) => (
            <GlassCard
              key={review.author}
              className="ds-card-pad flex flex-col justify-between gap-4"
            >
              <div>
                <div className="mb-3 flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-terracotta text-terracotta"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-ink">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="border-t border-linen/70 pt-3">
                <p className="text-xs font-semibold text-ink">{review.author}</p>
                <p className="mt-0.5 text-[11px] font-medium text-taupe">{review.tag}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
