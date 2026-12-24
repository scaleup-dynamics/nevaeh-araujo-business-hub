import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  ClipboardCopy,
  PartyPopper,
  RotateCcw,
  ShoppingBag,
  Sparkles,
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
import { useLanguage } from '@/i18n/LanguageContext';
import { useDemoStore } from '@/store/DemoStoreContext';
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

const CROSS_SELL_PRICE = 14;
const CROSS_SELL_LABEL = 'Champagne Shimmer Gloss (+$14)';

const initialMix: MixSelection = {
  bases: [],
  flavor: '',
  texture: '',
  taste: '',
  sizeId: '',
};

export function SweetsModule() {
  const { t } = useLanguage();
  const { soldOut, addRecord } = useDemoStore();
  const [mode, setMode] = useState<SweetsMode>('mix');
  const [mix, setMix] = useState<MixSelection>(initialMix);
  const [platterId, setPlatterId] = useState<string>('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [zip, setZip] = useState('');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [addGloss, setAddGloss] = useState(false);

  const mangoSoldOut = Boolean(soldOut['mango-rimdip']);

  useEffect(() => {
    if (mangoSoldOut && mix.flavor === 'Mango') {
      setMix((m) => ({ ...m, flavor: '' }));
    }
  }, [mangoSoldOut, mix.flavor]);

  const mixDone = isMixComplete(mix);
  const missingSteps = useMemo(() => getMixMissingSteps(mix), [mix]);
  const total = calculateSweetsTotal(mode, mix, platterId);
  const effectiveTotal = total + (addGloss ? CROSS_SELL_PRICE : 0);
  const canReview = mode === 'mix' ? mixDone : Boolean(platterId);

  const previewText = useMemo(
    () => buildSweetsSelectionPreview(mode, mix, platterId),
    [mode, mix, platterId]
  );

  const orderLines = useMemo(
    () => buildSweetsOrderLines(mode, mix, platterId),
    [mode, mix, platterId]
  );

  const effectiveOrderLines = useMemo(
    () => (addGloss ? [...orderLines, CROSS_SELL_LABEL] : orderLines),
    [orderLines, addGloss]
  );

  const hasAnySelection =
    mode === 'platters'
      ? Boolean(platterId)
      : mix.bases.length > 0 || Boolean(mix.flavor || mix.texture || mix.taste || mix.sizeId);

  const zipValid = fulfillment === 'pickup' || isValidUsZip(zip);
  const canConfirm = name.trim().length > 1 && zipValid;

  const dmSummary = buildSweetsDmSummary({
    orderLines: effectiveOrderLines,
    name,
    fulfillment,
    zip,
    total: effectiveTotal,
  });

  const handleConfirmOrder = () => {
    if (!canConfirm) return;
    const summaryText = addGloss
      ? `${previewText} + Champagne Shimmer Gloss`
      : previewText;
    const deliveryMeta =
      fulfillment === 'pickup'
        ? 'HTX Local Pickup'
        : `U.S. Shipping • ZIP ${zip.trim()}`;
    addRecord({
      kind: 'sweets',
      customer: name.trim(),
      summary: summaryText,
      meta: deliveryMeta,
      amount: effectiveTotal,
    });
    setPlaced(true);
  };

  const resetAll = () => {
    setPlaced(false);
    setCopied(false);
    setCheckoutOpen(false);
    setName('');
    setZip('');
    setFulfillment('pickup');
    setAddGloss(false);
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
        eyebrow={t.sweets.eyebrow}
        title="DamGudSweets"
        handle="@damgudsweets"
      />
      <GlassCard className="overflow-hidden border-crimson/15">
        {/* Adaptive Mode Header Bar */}
        <div className="flex flex-col gap-3 border-b border-linen bg-champagne/60 px-4 py-3 md:px-6 md:py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <span className="inline-flex w-fit items-center rounded-full bg-crimson px-3 py-1 text-[10px] font-semibold text-white shadow-sm sm:whitespace-nowrap md:text-[11px]">
            {t.sweets.badge}
          </span>
          <div className="grid grid-cols-2 gap-1 rounded-full bg-blush/80 p-1 lg:w-auto lg:min-w-[300px]">
            {(
              [
                { id: 'mix', label: t.sweets.modeMix },
                { id: 'platters', label: t.sweets.modePlatters },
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
                loading="lazy"
                fallbackLabel="DamGudSweets Chamoy Candy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 lg:p-8">
                <p className="max-w-md text-xs leading-relaxed text-white/95 md:text-sm">
                  {t.sweets.intro}
                </p>
              </div>
            </div>

            <div className="ds-card-pad space-y-5 animate-section-in lg:space-y-5">
              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-white tabular-nums">
                    1
                  </span>
                  {t.sweets.step1}
                  <span className="ml-auto text-[11px] font-medium text-taupe">
                    {t.sweets.multiSelect}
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
                  {t.sweets.step2}
                </p>
                <div className="flex flex-wrap gap-2">
                  {RIMDIP_FLAVORS.map((flavor) => {
                    const isOut = flavor === 'Mango' && mangoSoldOut;
                    if (isOut) {
                      return (
                        <button
                          key={flavor}
                          type="button"
                          disabled
                          className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-1.5 rounded-full border border-linen bg-champagne/90 px-4 py-2 text-xs font-semibold text-taupe/70 line-through"
                        >
                          <span>{flavor}</span>
                          <span className="no-underline rounded-full bg-ink/10 px-1.5 py-0.5 text-[9px] font-bold text-ink">
                            {t.sweets.soldOut}
                          </span>
                        </button>
                      );
                    }
                    return (
                      <Pill
                        key={flavor}
                        tone="crimson"
                        selected={mix.flavor === flavor}
                        onClick={() => setMix((m) => ({ ...m, flavor }))}
                      >
                        {flavor}
                      </Pill>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-crimson text-[11px] font-bold text-white tabular-nums">
                    3
                  </span>
                  {t.sweets.step3}
                </p>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
                  <div>
                    <p className="mb-1.5 text-[11px] font-medium text-taupe">
                      {t.sweets.texture}
                    </p>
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
                    <p className="mb-1.5 text-[11px] font-medium text-taupe">
                      {t.sweets.taste}
                    </p>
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
                <p className="mb-2.5 text-sm font-semibold text-ink">
                  {t.sweets.selectSize}
                </p>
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
                <h3 className="ds-h3 font-semibold text-ink">{t.sweets.plattersTitle}</h3>
                <p className="mt-1 text-sm text-taupe">{t.sweets.plattersSubtitle}</p>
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
                            {t.sweets.mostPopular}
                          </span>
                        ) : (
                          <span className="text-[10px] font-semibold tracking-wide text-taupe">
                            {t.sweets.cateringPack}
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
                      {active ? t.sweets.selected : t.sweets.selectPlatter}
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
                    ? t.sweets.readyToOrder
                    : `${t.sweets.stillNeed} ${missingSteps.join(', ')}`}
                </p>
                <p className="mt-0.5 truncate text-xs font-semibold text-ink md:text-sm">
                  {previewText}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-5">
                <span className="font-serif text-xl font-bold text-crimson tabular-nums md:text-2xl whitespace-nowrap">
                  {total > 0 ? `$${total}` : t.sweets.selectSizeHint}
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
                  {t.sweets.reviewOrder}
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
            {!canReview && (
              <p className="mt-2 text-center text-[11px] text-taupe md:text-left">
                {t.sweets.shippingNote}
              </p>
            )}
          </div>
        )}
      </GlassCard>

      <Drawer
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title={placed ? t.sweets.orderConfirmed : t.sweets.reviewModalTitle}
        tone="crimson"
      >
        {placed ? (
          <div className="space-y-4">
            <ConfirmBanner
              tone="crimson"
              icon={<PartyPopper className="h-6 w-6" />}
              title={t.sweets.orderConfirmed}
              message={`Thanks ${name.trim().split(' ')[0]}! Copy your order summary below and DM it to @damgudsweets on Instagram to confirm.`}
            />
            <div className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {t.sweets.addedToFounder}
            </div>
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
              {copied ? t.sweets.copiedDm : t.sweets.copyDm}
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-linen bg-white/90 py-3 text-sm font-semibold text-ink transition-all hover:border-crimson/40 active:scale-[0.98]"
            >
              <RotateCcw className="h-4 w-4" />
              {t.sweets.newOrder}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-2xl border border-linen bg-white/90 p-4">
              <p className="text-xs font-semibold text-taupe">{t.sweets.orderSummary}</p>
              <ul className="mt-2 space-y-1.5">
                {effectiveOrderLines.map((line) => (
                  <li key={line} className="flex gap-2 text-sm font-medium text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-crimson" strokeWidth={2.5} />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-dashed border-linen pt-3">
                <span className="font-serif text-lg font-semibold text-ink">{t.sweets.total}</span>
                <span className="font-serif text-2xl font-bold text-crimson tabular-nums">
                  ${effectiveTotal}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-taupe">
                {t.sweets.shippingNote}
              </p>
            </div>

            {/* One-tap Lip Gloss Cross-sell */}
            <button
              type="button"
              aria-pressed={addGloss}
              onClick={() => setAddGloss((prev) => !prev)}
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all active:scale-[0.99]',
                addGloss
                  ? 'border-terracotta bg-blush/65 shadow-sm'
                  : 'border-dashed border-terracotta/50 bg-white/80 hover:bg-blush/35'
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  aria-hidden="true"
                  className="h-9 w-9 shrink-0 rounded-full border border-linen shadow-inner"
                  style={{ backgroundColor: '#E4CDBB' }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink leading-snug">
                    {t.sweets.crossSellTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-taupe leading-snug">
                    {t.sweets.crossSellSub}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  'shrink-0 rounded-full px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors',
                  addGloss
                    ? 'bg-terracotta text-white'
                    : 'bg-champagne text-ink border border-linen'
                )}
              >
                {addGloss ? t.sweets.crossSellAdded : t.sweets.crossSellAdd}
              </span>
            </button>

            <Field label={t.sweets.yourName}>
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
                {t.sweets.deliveryOption}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { id: 'pickup', label: t.sweets.pickup, icon: Store },
                    { id: 'shipping', label: t.sweets.shipping, icon: Truck },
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
              <Field label={t.sweets.zipCode}>
                <input
                  className={inputClass}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="e.g. 77002"
                  inputMode="numeric"
                />
                {zip.trim().length > 0 && !isValidUsZip(zip) && (
                  <p className="mt-1 text-xs font-medium text-crimson">
                    {t.sweets.zipError}
                  </p>
                )}
              </Field>
            )}

            <button
              type="button"
              disabled={!canConfirm}
              onClick={handleConfirmOrder}
              className={cn(
                'min-h-[48px] w-full rounded-full py-3.5 text-sm font-semibold text-white transition-all',
                canConfirm
                  ? 'bg-crimson shadow-md shadow-crimson/25 hover:opacity-90 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-taupe/35'
              )}
            >
              {t.sweets.confirmOrder}
            </button>
          </div>
        )}
      </Drawer>
    </section>
  );
}
