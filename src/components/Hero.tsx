import { Candy, Facebook, Handshake, Instagram, LayoutDashboard } from 'lucide-react';
import { EditorialImage, GlassCard } from '@/components/ui';
import { IMAGES, SOCIALS } from '@/data/storefront';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDemoStore } from '@/store/DemoStoreContext';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function SnapchatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3a6 6 0 0 0-6 6v3.5l-2 1.5 2.5 1 .5 2 3-1 2 2 2-2 3 1 .5-2 2.5-1-2-1.5V9a6 6 0 0 0-6-6Z" />
    </svg>
  );
}

function SocialGlyph({ label }: { label: string }) {
  switch (label) {
    case 'Instagram':
      return <Instagram className="h-3.5 w-3.5 shrink-0" />;
    case 'TikTok':
      return <TikTokIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'Snapchat':
      return <SnapchatIcon className="h-3.5 w-3.5 shrink-0" />;
    case 'Facebook':
      return <Facebook className="h-3.5 w-3.5 shrink-0" />;
    default:
      return <Instagram className="h-3.5 w-3.5 shrink-0" />;
  }
}

export function Hero({
  onSweetsAction,
  onCollabAction,
  onSelectBrand,
  onOpenFounder,
}: {
  onSweetsAction: () => void;
  onCollabAction: () => void;
  onSelectBrand?: (id: 'sweets' | 'hair' | 'flowers' | 'gloss') => void;
  onOpenFounder?: () => void;
}) {
  const { t } = useLanguage();
  const { liveCount } = useDemoStore();

  const brandIndex = [
    { num: '01', label: t.nav.sweets, id: 'sweets' as const },
    { num: '02', label: t.nav.hair, id: 'hair' as const },
    { num: '03', label: 'Eternal Bouquets', id: 'flowers' as const },
    { num: '04', label: t.nav.gloss, id: 'gloss' as const },
  ];

  return (
    <>
      {/* Mobile stacked editorial hero card */}
      <GlassCard className="overflow-hidden md:hidden">
        <div className="relative">
          <EditorialImage
            src={IMAGES.portraitWide}
            alt="Nevaeh Araujo, Houston cosmetologist and multi-brand founder"
            className="aspect-[16/10] w-full object-cover object-[50%_12%]"
            fallbackLabel="Nevaeh Araujo Studio"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <h1 className="ds-display font-bold text-white text-balance">
              Nevaeh Araujo
            </h1>
            <p className="mt-1 text-[11px] font-medium leading-snug text-white/90">
              {t.hero.subtitle}
            </p>
          </div>
        </div>

        <div className="ds-card-pad">
          <p className="text-[13px] font-medium leading-relaxed text-taupe">
            {t.hero.bioLine}
          </p>

          <div className="mt-4 grid grid-cols-4 gap-1.5">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label}: ${social.handle}`}
                title={`${social.label} (${social.handle})`}
                className="flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border border-linen bg-white/85 px-1 py-2 text-[10px] font-semibold text-ink whitespace-nowrap transition-all hover:border-terracotta/60 hover:text-terracotta active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
              >
                <SocialGlyph label={social.label} />
                <span>{social.label}</span>
              </a>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={onSweetsAction}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white whitespace-nowrap shadow-md shadow-ink/15 transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 sm:w-auto sm:flex-1"
            >
              <Candy className="h-3.5 w-3.5 shrink-0" />
              {t.hero.ctaSweets}
            </button>
            <button
              type="button"
              onClick={onCollabAction}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-terracotta/40 bg-blush/65 px-4 py-3 text-xs font-semibold text-ink whitespace-nowrap transition-all hover:bg-blush active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta sm:w-auto sm:flex-1"
            >
              <Handshake className="h-3.5 w-3.5 shrink-0 text-terracotta" />
              {t.hero.ctaCollabs}
            </button>
          </div>

          {onOpenFounder && (
            <button
              type="button"
              onClick={onOpenFounder}
              className="mt-3 flex min-h-[38px] w-full items-center justify-center gap-2 rounded-full border border-linen bg-champagne px-3.5 py-2 text-[11px] font-semibold text-ink transition-all hover:border-terracotta/60 active:scale-[0.98]"
            >
              <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-terracotta" />
              <span>{t.nav.founderView}</span>
              {liveCount > 0 && (
                <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white tabular-nums">
                  {liveCount}
                </span>
              )}
            </button>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-linen/70 pt-3.5 text-[11px] font-medium text-taupe">
            <span className="whitespace-nowrap">{t.hero.brandsCount}</span>
            <span aria-hidden="true" className="text-taupe/50">•</span>
            <span className="whitespace-nowrap">{t.hero.audienceShort}</span>
            <span aria-hidden="true" className="text-taupe/50">•</span>
            <span className="whitespace-nowrap">{t.hero.bilingual}</span>
          </div>
        </div>
      </GlassCard>

      {/* Tablet & Desktop asymmetric editorial campaign hero */}
      <section className="hidden md:grid md:grid-cols-[1.12fr_0.88fr] md:items-stretch md:gap-6 lg:gap-10">
        <div className="flex flex-col justify-between py-2 lg:py-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-terracotta">
              {t.hero.eyebrow}
            </p>
            <h1 className="ds-display mt-3 font-semibold text-ink text-balance">
              Nevaeh Araujo
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-taupe lg:mt-4 lg:text-base">
              {t.hero.description}
            </p>
            <p className="mt-3 text-xs font-medium text-taupe">
              {t.hero.bioLine}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
              <button
                type="button"
                onClick={onSweetsAction}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-lg shadow-ink/15 transition-all hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:min-h-[50px] lg:px-7"
              >
                <Candy className="h-4 w-4 shrink-0" />
                {t.hero.ctaSweets}
              </button>
              <button
                type="button"
                onClick={onCollabAction}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-linen bg-white/90 px-5 py-3 text-sm font-semibold text-ink whitespace-nowrap transition-all hover:border-terracotta hover:text-terracotta active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta lg:min-h-[50px] lg:px-6"
              >
                <Handshake className="h-4 w-4 shrink-0 text-terracotta" />
                {t.hero.ctaCollabs}
              </button>
            </div>

            {onOpenFounder && (
              <button
                type="button"
                onClick={onOpenFounder}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-linen/90 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-taupe transition-all hover:border-terracotta/60 hover:text-ink lg:hidden"
              >
                <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                <span>{t.nav.founderView}</span>
                {liveCount > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white tabular-nums">
                    {liveCount}
                  </span>
                )}
              </button>
            )}
          </div>

          <div className="mt-8 space-y-5 lg:mt-10 lg:space-y-6">
            <div className="grid grid-cols-2 gap-3 border-t border-linen pt-4 lg:grid-cols-4 lg:pt-5">
              {brandIndex.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectBrand?.(item.id)}
                  className="group text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-md"
                >
                  <span className="block text-[11px] font-semibold text-terracotta tabular-nums">
                    {item.num}.
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-ink transition-colors group-hover:text-terracotta whitespace-nowrap lg:text-sm">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-linen/75 pt-4">
              <div className="flex flex-wrap items-center gap-4 lg:gap-5">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label}: ${social.handle}`}
                    title={`${social.label} (${social.handle})`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-taupe transition-colors hover:text-ink whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded"
                  >
                    <SocialGlyph label={social.label} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
              <span className="text-xs font-medium text-taupe whitespace-nowrap">
                {t.hero.audience}
              </span>
            </div>
          </div>
        </div>

        <div className="ds-card-radius relative w-full self-center overflow-hidden border border-linen bg-blush/40 shadow-[0_20px_50px_rgba(30,24,21,0.08)] aspect-[4/5]">
          <EditorialImage
            src={IMAGES.portrait}
            alt="Nevaeh Araujo, Houston cosmetologist and multi-brand founder"
            className="h-full w-full object-cover object-[50%_10%]"
            fallbackLabel="Nevaeh Araujo Studio"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/72 via-ink/25 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-2 text-white lg:bottom-6 lg:left-6 lg:right-6">
            <div>
              <p className="ds-h3 font-semibold">
                Nevaeh Araujo
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-white/85 lg:text-xs">
                {t.hero.founderCaption}
              </p>
            </div>
            <span className="text-[11px] font-semibold tracking-wide text-white/90 whitespace-nowrap">
              Est. HTX
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
