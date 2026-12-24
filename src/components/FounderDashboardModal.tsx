import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Candy,
  Flower2,
  Handshake,
  Lock,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Drawer } from '@/components/ui';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  CONTROLLABLE_ITEMS,
  STATUS_FLOW,
  useDemoStore,
  type RecordKind,
  type RecordStatus,
} from '@/store/DemoStoreContext';
import { cn } from '@/lib/utils';

type FilterTab = 'all' | 'sweets' | 'hair' | 'flowers' | 'collab';

const STATUS_BADGE: Record<RecordStatus, string> = {
  New: 'bg-blush text-terracotta border-terracotta/30',
  Paid: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Confirmed: 'bg-ink text-white border-ink',
  Shipped: 'bg-sky-50 text-sky-800 border-sky-200',
  Completed: 'bg-champagne text-taupe border-linen',
};

const KIND_META: Record<RecordKind, { label: string; badgeClass: string; icon: typeof Candy }> = {
  sweets: {
    label: 'DamGudSweets',
    badgeClass: 'bg-crimson/10 text-crimson border-crimson/20',
    icon: Candy,
  },
  hair: {
    label: 'Hair & Beauty',
    badgeClass: 'bg-ink/8 text-ink border-linen',
    icon: CalendarCheck,
  },
  flowers: {
    label: 'Eternal Bouquets',
    badgeClass: 'bg-blush/80 text-terracotta border-terracotta/20',
    icon: Flower2,
  },
  gloss: {
    label: 'Lip Gloss',
    badgeClass: 'bg-blush/70 text-ink border-linen',
    icon: ShoppingBag,
  },
  collab: {
    label: 'Collab Lead',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    icon: Handshake,
  },
};

export function FounderDashboardModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const { records, soldOut, advanceStatus, toggleSoldOut, resetDemo, totalRevenue } =
    useDemoStore();
  const [tab, setTab] = useState<FilterTab>('all');

  // PIN gate: only the founder can open the dashboard (PIN set for launch).
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [pinValue, setPinValue] = useState('');
  const [pinError, setPinError] = useState(false);

  // Re-lock whenever the drawer closes so the PIN is asked for every visit.
  useEffect(() => {
    if (!open) {
      setPinUnlocked(false);
      setPinError(false);
    }
  }, [open]);

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (pinValue === '2026') {
      setPinUnlocked(true);
      setPinValue('');
      setPinError(false);
    } else {
      setPinError(true);
      setPinValue('');
    }
  };

  const openOrdersCount = records.filter(
    (r) => (r.kind === 'sweets' || r.kind === 'gloss' || r.kind === 'flowers') && r.status !== 'Completed'
  ).length;
  const bookingsCount = records.filter((r) => r.kind === 'hair').length;
  const collabsCount = records.filter((r) => r.kind === 'collab').length;

  const filtered = records.filter((r) => {
    if (tab === 'all') return true;
    if (tab === 'sweets') return r.kind === 'sweets' || r.kind === 'gloss';
    return r.kind === tab;
  });

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: 'all', label: t.founder.all },
    { id: 'sweets', label: 'Sweets & Gloss' },
    { id: 'hair', label: t.nav.hairShort },
    { id: 'flowers', label: t.nav.flowersShort },
    { id: 'collab', label: t.founder.collabs },
  ];

  if (!pinUnlocked) {
    return (
      <Drawer open={open} onClose={onClose} title={t.founder.title} wide>
        <div className="flex flex-col items-center gap-4 px-2 py-6 text-center sm:py-10">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blush">
            <Lock className="h-6 w-6 text-terracotta" aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl font-bold text-ink">{t.founder.title}</h2>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-taupe">{t.founder.pinNote}</p>
          </div>
          <form onSubmit={handleUnlock} className="flex w-full max-w-[240px] flex-col items-center gap-3">
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              autoFocus
              maxLength={4}
              value={pinValue}
              onChange={(e) => {
                setPinValue(e.target.value.replace(/\D/g, '').slice(0, 4));
                setPinError(false);
              }}
              placeholder={t.founder.pinPlaceholder}
              aria-label={t.founder.pinPlaceholder}
              aria-invalid={pinError}
              className="w-full rounded-full border border-linen bg-champagne px-5 py-3 text-center text-lg font-semibold tracking-[0.5em] text-ink outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/25"
            />
            {pinError && (
              <p role="alert" className="text-xs font-semibold text-crimson">{t.founder.pinError}</p>
            )}
            <button
              type="submit"
              disabled={pinValue.length !== 4}
              className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-champagne transition hover:bg-taupe disabled:cursor-not-allowed disabled:opacity-45"
            >
              {t.founder.pinUnlock}
            </button>
          </form>
        </div>
      </Drawer>
    );
  }

  return (
    <Drawer open={open} onClose={onClose} title={t.founder.title} wide>
      <div className="space-y-5 lg:space-y-6">
        <p className="text-sm leading-relaxed text-taupe">{t.founder.subtitle}</p>

        {/* Preview Notice + Reset */}
        <div className="flex flex-col gap-2.5 rounded-2xl border border-terracotta/25 bg-blush/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-terracotta" />
            <span>{t.founder.demoNote}</span>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-linen bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-taupe transition-colors hover:border-terracotta/60 hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" />
            {t.founder.clearDemo}
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-linen bg-white/90 p-4">
            <div className="flex items-center justify-between text-taupe">
              <span className="text-[11px] font-semibold">{t.founder.revenue}</span>
              <TrendingUp className="h-3.5 w-3.5 text-emerald-700" />
            </div>
            <p className="mt-1.5 font-serif text-2xl font-bold text-ink tabular-nums">
              ${totalRevenue}
            </p>
          </div>

          <div className="rounded-2xl border border-linen bg-white/90 p-4">
            <div className="flex items-center justify-between text-taupe">
              <span className="text-[11px] font-semibold">{t.founder.openOrders}</span>
              <ShoppingBag className="h-3.5 w-3.5 text-crimson" />
            </div>
            <p className="mt-1.5 font-serif text-2xl font-bold text-ink tabular-nums">
              {openOrdersCount}
            </p>
          </div>

          <div className="rounded-2xl border border-linen bg-white/90 p-4">
            <div className="flex items-center justify-between text-taupe">
              <span className="text-[11px] font-semibold">{t.founder.bookings}</span>
              <CalendarCheck className="h-3.5 w-3.5 text-terracotta" />
            </div>
            <p className="mt-1.5 font-serif text-2xl font-bold text-ink tabular-nums">
              {bookingsCount}
            </p>
          </div>

          <div className="rounded-2xl border border-linen bg-white/90 p-4">
            <div className="flex items-center justify-between text-taupe">
              <span className="text-[11px] font-semibold">{t.founder.collabs}</span>
              <Handshake className="h-3.5 w-3.5 text-ink" />
            </div>
            <p className="mt-1.5 font-serif text-2xl font-bold text-ink tabular-nums">
              {collabsCount}
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {filterTabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  'min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
                  active
                    ? 'bg-ink text-white shadow-sm'
                    : 'border border-linen bg-white/85 text-taupe hover:border-terracotta/50 hover:text-ink'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Records Queue */}
        <div className="space-y-2.5">
          {filtered.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-linen bg-white/70 px-4 py-8 text-center text-sm text-taupe">
              {t.founder.noRecords}
            </p>
          ) : (
            filtered.map((rec) => {
              const meta = KIND_META[rec.kind];
              const Icon = meta.icon;
              const nextStatus = STATUS_FLOW[rec.status];
              return (
                <div
                  key={rec.id}
                  className={cn(
                    'flex flex-col gap-3 rounded-2xl border bg-white/95 p-4 transition-all sm:flex-row sm:items-center sm:justify-between',
                    rec.isLive
                      ? 'border-terracotta/45 shadow-sm shadow-terracotta/10'
                      : 'border-linen'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                          meta.badgeClass
                        )}
                      >
                        <Icon className="h-3 w-3 shrink-0" />
                        {meta.label}
                      </span>
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                          STATUS_BADGE[rec.status]
                        )}
                      >
                        {rec.status}
                      </span>
                      {rec.isLive && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                          {t.founder.liveTag}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-taupe/75">
                        {rec.createdAt}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm font-semibold text-ink">
                      {rec.customer}
                      <span className="ml-2 font-serif text-base font-bold text-ink tabular-nums">
                        {rec.kind === 'collab' ? `Est. $${rec.amount}+` : `$${rec.amount}`}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-ink/85">{rec.summary}</p>
                    <p className="mt-0.5 text-[11px] text-taupe">{rec.meta}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => advanceStatus(rec.id)}
                    className="inline-flex min-h-[38px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-linen bg-champagne px-4 py-2 text-xs font-semibold text-ink whitespace-nowrap transition-all hover:border-terracotta hover:bg-blush/60 active:scale-95 sm:w-auto"
                  >
                    {t.founder.advanceStatus} {nextStatus}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Quick Availability Controls */}
        <div className="rounded-2xl border border-linen bg-champagne/80 p-4 lg:p-5">
          <h4 className="text-sm font-semibold text-ink">{t.founder.availabilityTitle}</h4>
          <p className="mt-0.5 text-xs text-taupe">{t.founder.availabilitySub}</p>
          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {CONTROLLABLE_ITEMS.map((item) => {
              const isOut = Boolean(soldOut[item.key]);
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={isOut}
                  onClick={() => toggleSoldOut(item.key)}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all active:scale-[0.98]',
                    isOut
                      ? 'border-ink/25 bg-ink text-white'
                      : 'border-linen bg-white/95 text-ink hover:border-terracotta/50'
                  )}
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{item.label}</p>
                    <p
                      className={cn(
                        'text-[10px] font-medium',
                        isOut ? 'text-white/75' : 'text-taupe'
                      )}
                    >
                      {item.brand}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap',
                      isOut
                        ? 'bg-white/20 text-white'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    )}
                  >
                    {isOut ? t.founder.soldOut : t.founder.inStock}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Drawer>
  );
}
