import { useEffect, useState } from 'react';
import { CheckCircle2, LayoutDashboard } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { SweetsModule } from '@/components/SweetsModule';
import { HairModule } from '@/components/HairModule';
import { FlowersModule } from '@/components/FlowersModule';
import { GlossModule } from '@/components/GlossModule';
import { BottomNav, CATEGORY_TABS, CategoryTabs } from '@/components/Navigation';
import { CollabForm } from '@/components/CollabForm';
import { StoryReviewsSection } from '@/components/StoryReviewsSection';
import { FaqSection } from '@/components/FaqSection';
import { FounderDashboardModal } from '@/components/FounderDashboardModal';
import { Drawer } from '@/components/ui';
import { SOCIALS, type BrandFilter } from '@/data/storefront';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
import { DemoStoreProvider, useDemoStore } from '@/store/DemoStoreContext';
import { cn } from '@/lib/utils';

const VISIBLE_SECTIONS: Record<BrandFilter, string[]> = {
  all: ['sweets', 'hair', 'flowers', 'gloss'],
  sweets: ['sweets'],
  hair: ['hair'],
  flowers: ['flowers'],
  gloss: ['gloss'],
};

function parseBudgetEstimate(range: string): number {
  if (range.includes('1,000')) return 1000;
  if (range.includes('500 to')) return 500;
  if (range.includes('250 to')) return 250;
  return 200;
}

function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex shrink-0 items-center rounded-full border border-linen bg-white/90 p-0.5 text-[10px] font-bold"
    >
      {(['en', 'es'] as const).map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={cn(
              'min-h-[26px] rounded-full px-2 py-0.5 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta',
              active ? 'bg-ink text-white' : 'text-taupe hover:text-ink'
            )}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

function AppShell() {
  const { t } = useLanguage();
  const { addRecord, liveCount } = useDemoStore();
  const [filter, setFilter] = useState<BrandFilter>('all');
  const [collabDrawerOpen, setCollabDrawerOpen] = useState(false);
  const [founderOpen, setFounderOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const visible = VISIBLE_SECTIONS[filter];
  const navLabels: Record<BrandFilter, string> = {
    all: t.nav.all,
    sweets: t.nav.sweets,
    hair: t.nav.hair,
    flowers: t.nav.flowers,
    gloss: t.nav.gloss,
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (message: string) => setToast(message);

  const goSweets = () => {
    setFilter('sweets');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCategorySelect = (id: BrandFilter) => {
    setFilter(id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBottomNavSelect = (id: BrandFilter, target: string) => {
    setFilter(id);
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen bg-champagne text-ink">
      <div className="app-shell relative min-h-screen w-full bg-champagne">
        {/* Full-bleed sticky header aligned to 1120px container */}
        <header className="sticky top-0 z-50 w-full border-b border-linen/80 bg-champagne/92 py-3 backdrop-blur-md md:py-3.5 lg:py-4">
          <div className="ds-container flex items-center justify-between gap-2 md:gap-3 lg:gap-6">
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              className="shrink-0 whitespace-nowrap rounded-md font-serif text-[16px] font-bold tracking-[0.04em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta md:text-[15px] lg:text-xl"
            >
              NEVAEH ARAUJO
            </button>

            {/* Tablet & Desktop Horizontal Text Nav */}
            <nav
              aria-label="Primary brand navigation"
              className="hidden md:flex md:items-center md:gap-3 lg:gap-5"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategorySelect(tab.id)}
                    className={cn(
                      'relative shrink-0 whitespace-nowrap py-1.5 text-[11px] font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta lg:text-sm',
                      isActive ? 'font-semibold text-ink' : 'text-taupe hover:text-ink'
                    )}
                  >
                    {navLabels[tab.id]}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-ink transition-opacity duration-150',
                        isActive ? 'opacity-100' : 'opacity-0'
                      )}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Mobile Utility Controls */}
            <div className="flex shrink-0 items-center gap-1.5 md:hidden">
              <LanguageToggle />
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-linen bg-white/85 px-2 py-1 text-[10px] font-semibold text-ink whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                HTX
              </span>
            </div>

            {/* Tablet & Desktop Utility Controls + Primary CTA */}
            <div className="hidden md:flex md:shrink-0 md:items-center md:gap-2.5 lg:gap-3">
              <LanguageToggle />
              <button
                type="button"
                onClick={() => setFounderOpen(true)}
                className="hidden min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-linen bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-ink transition-all hover:border-terracotta/70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta lg:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5 shrink-0 text-terracotta" />
                <span>{t.nav.founderView}</span>
                {liveCount > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white tabular-nums">
                    {liveCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setCollabDrawerOpen(true)}
                className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[11px] font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:min-h-[40px] lg:px-5 lg:text-xs"
              >
                {t.nav.promos}
              </button>
            </div>
          </div>
        </header>

        <CategoryTabs active={filter} onSelect={handleCategorySelect} />

        <main className="ds-container space-y-8 pb-24 pt-5 md:space-y-12 md:pb-16 md:pt-8 lg:space-y-16 lg:pb-20 lg:pt-10">
          {filter === 'all' && (
            <div className="animate-section-in">
              <Hero
                onSweetsAction={goSweets}
                onCollabAction={() => setCollabDrawerOpen(true)}
                onSelectBrand={handleCategorySelect}
                onOpenFounder={() => setFounderOpen(true)}
              />
            </div>
          )}

          {visible.includes('sweets') && (
            <div className="animate-section-in">
              <SweetsModule />
            </div>
          )}

          {visible.includes('hair') && (
            <div className="animate-section-in">
              <HairModule />
            </div>
          )}

          {visible.includes('flowers') && (
            <div className="animate-section-in">
              <FlowersModule />
            </div>
          )}

          {visible.includes('gloss') && (
            <div className="animate-section-in">
              <GlossModule onCollabToast={showToast} />
            </div>
          )}

          {filter === 'all' && (
            <div className="animate-section-in space-y-8 md:space-y-12 lg:space-y-16">
              <StoryReviewsSection />
              <FaqSection />
            </div>
          )}

          <p className="border-t border-linen/70 pt-5 text-center text-[11px] font-medium text-taupe/80 md:hidden">
            {t.footer.credit}
          </p>
        </main>

        {/* Tablet & Desktop Standard Editorial Footer */}
        <footer className="hidden w-full border-t border-linen bg-champagne md:block">
          <div className="ds-container grid grid-cols-1 gap-6 py-8 md:grid-cols-[1.2fr_auto_1fr] md:items-center md:gap-8 lg:py-10">
            <div>
              <p className="font-serif text-lg font-bold tracking-[0.04em] text-ink">
                NEVAEH ARAUJO
              </p>
              <p className="mt-1 text-xs font-medium text-taupe">
                {t.footer.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              {CATEGORY_TABS.filter((item) => item.id !== 'all').map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategorySelect(tab.id)}
                  className="text-xs font-semibold text-taupe transition-colors hover:text-ink whitespace-nowrap"
                >
                  {navLabels[tab.id]}
                </button>
              ))}
            </div>

            <div className="md:text-right">
              <div className="flex flex-wrap items-center gap-3 md:justify-end lg:gap-4">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-taupe transition-colors hover:text-ink whitespace-nowrap"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-taupe/75">
                {t.footer.credit}
              </p>
            </div>
          </div>
        </footer>

        <BottomNav active={filter} onSelect={handleBottomNavSelect} />

        <Drawer
          open={collabDrawerOpen}
          onClose={() => setCollabDrawerOpen(false)}
          title={t.gloss.collabsTitle}
        >
          <p className="mb-4 text-sm leading-relaxed text-taupe">
            {t.gloss.collabsDesc}
          </p>
          <CollabForm
            onSuccess={(brand) =>
              showToast(`Collab inquiry sent for ${brand}`)
            }
            onSubmitDetails={(info) =>
              addRecord({
                kind: 'collab',
                customer: info.brandName,
                summary: `${info.collabType} • ${info.budget}`,
                meta: info.contact,
                amount: parseBudgetEstimate(info.budget),
              })
            }
          />
        </Drawer>

        <FounderDashboardModal
          open={founderOpen}
          onClose={() => setFounderOpen(false)}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed inset-x-4 bottom-24 z-[80] mx-auto max-w-sm animate-toast-in md:inset-x-auto md:bottom-8 md:right-8 md:mx-0"
          >
            <div className="flex items-center gap-2.5 rounded-full bg-ink px-4 py-3 text-xs font-semibold text-white shadow-xl">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="truncate">{toast}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DemoStoreProvider>
        <AppShell />
      </DemoStoreProvider>
    </LanguageProvider>
  );
}
