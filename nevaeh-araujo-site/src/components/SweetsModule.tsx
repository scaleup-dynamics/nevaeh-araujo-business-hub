import { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  ClipboardCopy,
  PartyPopper,
  RotateCcw,
  ShoppingBag,
  Store,
  Truck,
} from 'lucide-react';
import {
  CANDY_BASES,
  IMAGES,
  PLATTERS,
  RIMDIP_FLAVORS,
  SWEET_SIZES,
  TASTES,
  TEXTURES,
} from '@/data/storefront';
import {
  buildSweetsDmSummary,
  buildSweetsOrderLines,
  buildSweetsSelectionPreview,
  calculateSweetsTotal,
  getMixMissingSteps,
  isMixComplete,
  isValidUsZip,
  type FulfillmentMethod,
  type MixSelection,
  type SweetsMode,
} from '@/lib/storefrontLogic';
import { cn } from '@/lib/utils';
import {
  ConfirmBanner,
  Drawer,
  EditorialImage,
  Field,
  GlassCard,
  Pill,
  SectionHeading,
  inputClass,
} from '@/components/ui';

const initialMix: MixSelection = {
  bases: [],
  flavor: '',
  texture: '',
  taste: '',
  sizeId: '',
};

export function SweetsModule() {
  const [mode, setMode] = useState<SweetsMode>('mix');
  const [mix, setMix] = useState<MixSelection>(initialMix);
  const [platterId, setPlatterId] = useState<string>('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [zip, setZip] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');

  const mixDone = isMixComplete(mix);
  const missingSteps = useMemo(() => getMixMissingSteps(mix), [mix]);
  const total = calculateSweetsTotal(mode, mix, platterId);
  const canReview = mode === 'mix' ? mixDone : Boolean(platterId);

  const previewText = useMemo(
    () => buildSweetsSelectionPreview(mode, mix, platterId),
    [mode, mix, platterId]
  );

  const orderLines = useMemo(
    () => buildSweetsOrderLines(mode, mix, platterId),
    [mode, mix, platterId]
  );

  const hasAnySelection =
    mode === 'platters'
      ? Boolean(platterId)
      : mix.bases.length > 0 || Boolean(mix.flavor || mix.texture || mix.taste || mix.sizeId);

  const zipValid = fulfillment === 'pickup' || isValidUsZip(zip);
  const canConfirm = name.trim().length > 1 && zipValid;

  const dmSummary = buildSweetsDmSummary({
    orderLines,
    name,
    fulfillment,
    zip,
    total,
  });

  const resetAll = () => {
    setPlaced(false);
    setCopied(false);
    setCheckoutOpen(false);
    setName('');
    setZip('');
    setFulfillment('pickup');
    setMix(initialMix);
    setPlatterId('');
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(dmSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const toggleBase = (id: string) => {
    setMix((m) => ({
      ...m,
      bases: m.bases.includes(id) ? m.bases.filter((b) => b !== id) : [...m.bases, id],
    }));
  };

  return (
    <section id="sweets" className="section-scroll">
      <SectionHeading
        eyebrow="Flagship Candy Bar"
        title="DamGudSweets"
        handle="@damgudsweets"
      />
      <GlassCard className="overflow-hidden border-crimson/15">
        {/* Adaptive Mode Header Bar */}
        <div className="flex flex-col gap-3 border-b border-linen bg-champagne/60 px-4 py-3 md:px-6 md:py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <span className="inline-flex w-fit items-center rounded-full bg-crimson px-3 py-1 text-[10px] font-semibold text-white shadow-sm sm:whitespace-nowrap md:text-[11px]">
            Mother &amp; Daughter Owned • Se Habla Español • U.S. Shipping Only
          </span>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-blush/80 p-1 lg:w-auto lg:min-w-[300px]">
            {(
              [
                { id: 'mix', label: 'Build Custom Mix' },
                { id: 'platters', label: 'Catering Platters' },
              ] as const
            ).map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => setMode(id)}
                className={cn(
                  'min-h-[38px] rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson',
                  mode === id
                    ? 'bg-crimson text-white shadow-sm shadow-crimson/25'
                    : 'text-taupe hover:text-ink'
                )}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'mix' ? (
          <div className="md:grid md:grid-cols-[0.88fr_1.12fr] md:items-stretch">
            <div className="relative md:min-h-[420px]">
              <EditorialImage
                src={IMAGES.sweets}
                alt="Chamoy chili-coated gummy candies in a crystal cup beside fresh mango and lime"
                className="h-44 w-full object-cover md:h-full"
                fallbackLabel="DamGudSweets Chamoy Candy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 lg:p-8">
                <p className="max-w-md text-xs leading-relaxed text-white/95 md:text-sm">
                  Small-batch Mexican chamoy candies handcrafted in Houston. Build your custom
                  cup, tub, or party jar with your favorite mix, rimdip, and heat level.
                </p>
              </div>
            </div>

            <div className="ds-card-pad space-y-5 animate-section-in lg:space-y-5">
              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-white tabular-nums">
                    1
                  </span>
                  Pick Candy Base
                  <span className="ml-auto text-[11px] font-medium text-taupe">
                    Multi-select
                  </span>
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {CANDY_BASES.map((base) => (
                    <Pill
                      key={base.id}
                      tone="crimson"
                      selected={mix.bases.includes(base.id)}
                      onClick={() => toggleBase(base.id)}
                      className="w-full justify-center"
                    >
                      {base.label}
                    </Pill>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-white tabular-nums">
                    2
                  </span>
                  Chamoy Rimdip Flavor
                </p>
                <div className="flex flex-wrap gap-2">
                  {RIMDIP_FLAVORS.map((flavor) => (
                    <Pill
                      key={flavor}
                      tone="crimson"
                      selected={mix.flavor === flavor}
                      onClick={() => setMix((m) => ({ ...m, flavor }))}
                    >
                      {flavor}
                    </Pill>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-white tabular-nums">
                    3
                  </span>
                  Texture &amp; Heat Level
                </p>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
                  <div>
                    <p className="mb-1.5 text-[11px] font-medium text-taupe">Texture</p>
                    <div className="flex flex-wrap gap-2">
                      {TEXTURES.map((texture) => (
                        <Pill
                          key={texture}
                          tone="crimson"
                          selected={mix.texture === texture}
                          onClick={() => setMix((m) => ({ ...m, texture }))}
                        >
                          {texture}
                        </Pill>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1.5 text-[11px] font-medium text-taupe">Taste</p>
                    <div className="flex flex-wrap gap-2">
                      {TASTES.map((taste) => (
                        <Pill
                          key={taste}
                          tone="crimson"
                          selected={mix.taste === taste}
                          onClick={() => setMix((m) => ({ ...m, taste }))}
                        >
                          {taste}
                        </Pill>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2.5 text-sm font-semibold text-ink">Select Size</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
                  {SWEET_SIZES.map((s) => {
                    const active = mix.sizeId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMix((m) => ({ ...m, sizeId: s.id }))}
                        className={cn(
                          'flex min-h-[48px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson sm:flex-col sm:items-start sm:gap-1 sm:px-3.5',
                          active
                            ? 'border-crimson bg-crimson/5 shadow-sm'
                            : 'border-linen bg-white/85 hover:border-crimson/40'
                        )}
                      >
                        <span className="text-sm font-semibold text-ink sm:text-xs">{s.label}</span>
                        <span
                          className={cn(
                            'font-serif text-lg font-bold tabular-nums sm:text-xl',
                            active ? 'text-crimson' : 'text-taupe'
                          )}
                        >
                          ${s.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="ds-card-pad animate-section-in">
            <div className="mb-4 flex flex-col gap-2 md:mb-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h3 className="ds-h3 font-semibold text-ink">Event &amp; Party Catering Platters</h3>
                <p className="mt-1 text-sm text-taupe">
                  Ready-to-serve Houston chamoy spreads and tasting packs for birthdays, showers, and celebrations.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {PLATTERS.map((p) => {
                const active = platterId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlatterId((cur) => (cur === p.id ? '' : p.id))}
                    className={cn(
                      'relative flex flex-col justify-between rounded-2xl border p-5 text-left transition-all hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson lg:p-6',
                      active
                        ? 'border-crimson bg-crimson/5 shadow-sm'
                        : 'border-linen bg-white/90 hover:border-crimson/40'
                    )}
                  >
                    <div>
                      <div className="flex min-h-[24px] items-center justify-between gap-2">
                        {p.popular ? (
                          <span className="inline-block rounded-full bg-crimson px-2.5 py-0.5 text-[10px] font-semibold text-white">
                            Most Popular
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold tracking-wide text-taupe">
                            Catering Pack
                          </span>
                        )}
                        <span
                          className={cn(
                            'font-serif text-2xl font-bold tabular-nums',
                            active ? 'text-crimson' : 'text-ink'
                          )}
                        >
                          ${p.price}
                        </span>
                      </div>
                      <p className="mt-3 text-base font-semibold text-ink">{p.name}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-taupe">{p.desc}</p>
                    </div>
                    <span
                      className={cn(
                        'mt-4 inline-flex w-fit items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                        active ? 'bg-crimson text-white' : 'bg-blush/70 text-ink'
                      )}
                    >
                      {active ? 'Selected' : 'Select Platter'}
                      {active && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {(hasAnySelection || canReview) && (
          <div
            data-testid="sweets-summary-bar"
            className="border-t border-linen bg-champagne/95 px-4 py-4 backdrop-blur-md md:px-6 md:py-5 lg:px-8"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-taupe">
                  {canReview
                    ? 'Ready to order • U.S. shipping calculated at DM confirmation.'
                    : `Still need: ${missingSteps.join(', ')}`}
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-ink md:text-sm">
                  {previewText}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-5">
                <span className="font-serif text-xl font-bold text-crimson tabular-nums md:text-2xl whitespace-nowrap">
                  {total > 0 ? `$${total}` : 'Select size'}
                </span>
                <button
                  type="button"
                  disabled={!canReview}
                  onClick={() => {
                    setPlaced(false);
                    setCheckoutOpen(true);
                  }}
                  className={cn(
                    'flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all md:w-auto md:shrink-0',
                    canReview
                      ? 'bg-crimson shadow-md shadow-crimson/25 hover:opacity-90 active:scale-[0.98]'
                      : 'cursor-not-allowed bg-taupe/35'
                  )}
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  Review &amp; Place Order
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
            {!canReview && (
              <p className="mt-2 text-center text-[11px] text-taupe md:text-left">
                U.S. shipping calculated at DM confirmation.
              </p>
            )}
          </div>
        )}
      </GlassCard>

      <Drawer
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title={placed ? 'Order Confirmed' : 'Review DamGudSweets Order'}
        tone="crimson"
      >
        {placed ? (
          <div className="space-y-4">
            <ConfirmBanner
              tone="crimson"
              icon={<PartyPopper className="h-6 w-6" />}
              title="Order Received"
              message={`Thanks ${name.trim().split(' ')[0]}! Copy your order summary below and DM it to @damgudsweets on Instagram to confirm.`}
            />
            <div className="rounded-2xl border border-dashed border-crimson/40 bg-white/90 p-4">
              <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-ink">
                {dmSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={copySummary}
              className={cn(
                'flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition-all active:scale-[0.98]',
                copied ? 'bg-emerald-700' : 'bg-crimson hover:opacity-90'
              )}
            >
              <ClipboardCopy className="h-4 w-4" />
              {copied ? 'Copied! Ready to paste in DM' : 'Copy Order Summary for DM'}
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-linen bg-white/90 py-3 text-sm font-semibold text-ink transition-all hover:border-crimson/40 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" />
              Start a New Order
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-linen bg-white/90 p-4">
              <p className="text-xs font-semibold text-taupe">Order Summary</p>
              <ul className="mt-2 space-y-1.5">
                {orderLines.map((line) => (
                  <li key={line} className="flex gap-2 text-sm font-medium text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson" strokeWidth={2.5} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-dashed border-linen pt-3">
                <span className="font-serif text-lg font-semibold text-ink">Total</span>
                <span className="font-serif text-2xl font-bold text-crimson tabular-nums">
                  ${total}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-taupe">
                U.S. shipping calculated at DM confirmation.
              </p>
            </div>

            <Field label="Your Name">
              <input
                className={inputClass}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="First and last name"
                autoComplete="name"
              />
            </Field>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-taupe">
                Delivery Option
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'pickup', label: 'HTX Local Pickup', icon: Store },
                    { id: 'shipping', label: 'U.S. Shipping', icon: Truck },
                  ] as const
                ).map(({ id, label, icon: Icon }) => {
                  const active = fulfillment === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFulfillment(id)}
                      className={cn(
                        'flex min-h-[68px] flex-col items-center justify-center gap-1.5 rounded-2xl border px-3 py-3 text-xs font-semibold transition-all active:scale-[0.98]',
                        active
                          ? 'border-crimson bg-crimson/5 text-crimson shadow-sm'
                          : 'border-linen bg-white/85 text-taupe hover:border-crimson/40'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {fulfillment === 'shipping' && (
              <Field label="Shipping ZIP Code">
                <input
                  className={inputClass}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="e.g. 77002"
                  inputMode="numeric"
                />
                {zip.trim().length > 0 && !isValidUsZip(zip) && (
                  <p className="mt-1 text-xs font-medium text-crimson">
                    Enter a valid 5-digit U.S. ZIP code.
                  </p>
                )}
              </Field>
            )}

            <button
              type="button"
              disabled={!canConfirm}
              onClick={() => setPlaced(true)}
              className={cn(
                'min-h-[48px] w-full rounded-full py-3.5 text-sm font-semibold text-white transition-all',
                canConfirm
                  ? 'bg-crimson shadow-md shadow-crimson/25 hover:opacity-90 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-taupe/35'
              )}
            >
              Confirm Order
            </button>
          </div>
        )}
      </Drawer>
    </section>
  );
}
