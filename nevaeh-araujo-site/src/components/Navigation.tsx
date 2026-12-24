import { createPortal } from 'react-dom';
import type { LucideIcon } from 'lucide-react';
import { Candy, Flower2, Home, Scissors } from 'lucide-react';
import type { BrandFilter } from '@/data/storefront';
import { cn } from '@/lib/utils';

export const CATEGORY_TABS: { id: BrandFilter; label: string }[] = [
  { id: 'all', label: 'All Brands' },
  { id: 'sweets', label: 'DamGudSweets' },
  { id: 'hair', label: 'Hair & Beauty' },
  { id: 'flowers', label: 'Eternal Flowers' },
  { id: 'gloss', label: 'Lip Gloss' },
];

export const BOTTOM_TABS: {
  id: BrandFilter;
  label: string;
  icon: LucideIcon;
  target: string;
}[] = [
  { id: 'all', label: 'Hub', icon: Home, target: 'top' },
  { id: 'sweets', label: 'Sweets', icon: Candy, target: 'sweets' },
  { id: 'hair', label: 'Hair', icon: Scissors, target: 'hair' },
  { id: 'flowers', label: 'Flowers', icon: Flower2, target: 'flowers' },
];

export function CategoryTabs({
  active,
  onSelect,
}: {
  active: BrandFilter;
  onSelect: (id: BrandFilter) => void;
}) {
  return (
    <nav
      aria-label="Brand categories"
      className="sticky top-[57px] z-40 border-b border-linen/70 bg-champagne/92 px-1.5 py-2 backdrop-blur-md md:hidden"
    >
      <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
        {CATEGORY_TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(tab.id)}
              className={cn(
                'shrink-0 whitespace-nowrap rounded-full px-1.5 py-1.5 text-[9.5px] font-semibold tracking-[-0.02em] transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta min-h-[34px] min-[400px]:px-2.5 min-[400px]:text-[10.5px]',
                isActive
                  ? 'bg-ink text-white shadow-sm'
                  : 'border border-linen bg-white/85 text-taupe hover:border-terracotta/50 hover:text-ink'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function BottomNav({
  active,
  onSelect,
}: {
  active: BrandFilter;
  onSelect: (id: BrandFilter, target: string) => void;
}) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-0 z-50 w-full border-t border-linen/90 bg-champagne/96 px-2 pt-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(30,24,21,0.06)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-4 items-center">
        {BOTTOM_TABS.map(({ id, label, icon: Icon, target }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelect(id, target)}
              className="flex flex-col items-center justify-center gap-1 rounded-xl py-1 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta"
            >
              <span
                className={cn(
                  'flex h-7 w-12 items-center justify-center rounded-full transition-all duration-150',
                  isActive ? 'bg-ink text-white shadow-sm' : 'text-taupe'
                )}
              >
                <Icon className="h-[17px] w-[17px]" strokeWidth={2.1} />
              </span>
              <span
                className={cn(
                  'text-[11px] font-semibold leading-none whitespace-nowrap transition-colors',
                  isActive ? 'text-ink' : 'text-taupe'
                )}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>,
    document.body
  );
}
