import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { SweetsModule } from '@/components/SweetsModule';
import { HairModule } from '@/components/HairModule';
import { FlowersModule } from '@/components/FlowersModule';
import { GlossModule } from '@/components/GlossModule';
import { BottomNav, CATEGORY_TABS, CategoryTabs } from '@/components/Navigation';
import { CollabForm } from '@/components/CollabForm';
import { Drawer } from '@/components/ui';
import { SOCIALS, type BrandFilter } from '@/data/storefront';
import { cn } from '@/lib/utils';

const VISIBLE_SECTIONS: Record<BrandFilter, string[]> = {
  all: ['sweets', 'hair', 'flowers', 'gloss'],
  sweets: ['sweets'],
  hair: ['hair'],
  flowers: ['flowers'],
  gloss: ['gloss'],
};

export default function App() {
  const [filter, setFilter] = useState<BrandFilter>('all');
  const [collabDrawerOpen, setCollabDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const visible = VISIBLE_SECTIONS[filter];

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
          <div className="ds-container flex items-center justify-between gap-2 md:gap-3 lg:gap-8">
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
              className="hidden md:flex md:items-center md:gap-3 lg:gap-6"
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
                    {tab.label}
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

            {/* Mobile Status Pill */}
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-linen bg-white/85 px-2.5 py-1 text-[10px] font-semibold text-ink whitespace-nowrap md:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
              HTX • Taking Bookings &amp; Orders
            </span>

            {/* Tablet & Desktop Status + Primary CTA */}
            <div className="hidden md:flex md:shrink-0 md:items-center md:gap-3 lg:gap-5">
              <span className="hidden items-center gap-1.5 whitespace-nowrap text-xs font-medium text-taupe xl:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
                HTX • Taking Bookings &amp; Orders
              </span>
              <button
                type="button"
                onClick={() => setCollabDrawerOpen(true)}
                className="min-h-[36px] shrink-0 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[11px] font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:min-h-[40px] lg:px-5 lg:text-xs"
              >
                Promos &amp; Collabs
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

          <p className="border-t border-linen/70 pt-5 text-center text-[11px] font-medium text-taupe/80 md:hidden">
            Designed for Nevaeh Araujo • Houston, TX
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
                Latina &amp; Mother-Daughter Owned • Houston, TX • Se Habla Español
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6">
              {CATEGORY_TABS.filter((t) => t.id !== 'all').map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategorySelect(tab.id)}
                  className="text-xs font-semibold text-taupe transition-colors hover:text-ink whitespace-nowrap"
                >
                  {tab.label}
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
                Designed for Nevaeh Araujo • Houston, TX
              </p>
            </div>
          </div>
        </footer>

        <BottomNav active={filter} onSelect={handleBottomNavSelect} />

        <Drawer
          open={collabDrawerOpen}
          onClose={() => setCollabDrawerOpen(false)}
          title="Promos, Collabs & Events"
        >
          <p className="mb-4 text-sm leading-relaxed text-taupe">
            Reach Nevaeh&apos;s 2.3K+ engaged Houston audience across DamGudSweets, Hair
            &amp; Beauty, Eternal Flowers, and Lip Gloss.
          </p>
          <CollabForm
            onSuccess={(brand) =>
              showToast(`Collab inquiry sent for ${brand}`)
            }
          />
        </Drawer>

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
