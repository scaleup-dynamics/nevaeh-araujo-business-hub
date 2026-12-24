import { useState } from 'react';
import { CheckCircle2, ClipboardCopy, Flower2 } from 'lucide-react';
import { BOUQUET_ADDONS, BOUQUET_SIZES, IMAGES } from '@/data/storefront';
import { buildBouquetDmSummary } from '@/lib/storefrontLogic';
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

export function FlowersModule() {
  const [sizeId, setSizeId] = useState<string>('');
  const [addons, setAddons] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [eventDate, setEventDate] = useState('');

  const size = BOUQUET_SIZES.find((s) => s.id === sizeId) ?? null;
  const total = size ? size.price : 0;

  const dmSummary = buildBouquetDmSummary({
    sizeId,
    addonIds: addons,
    name,
    eventDate,
  });

  const reset = () => {
    setDrawerOpen(false);
    setSent(false);
    setCopied(false);
    setName('');
    setEventDate('');
    setSizeId('');
    setAddons([]);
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

  const toggleAddon = (id: string) =>
    setAddons((cur) => (cur.includes(id) ? cur.filter((a) => a !== id) : [...cur, id]));

  return (
    <section id="flowers" className="section-scroll">
      <SectionHeading
        eyebrow="Eternal Bouquets"
        title="Sicily's Enchanted Flowers"
        handle="@sicilysenchantedflowers"
      />
      <GlassCard className="overflow-hidden md:grid md:grid-cols-2 md:items-stretch">
        <div className="relative md:order-2 md:min-h-[380px]">
          <EditorialImage
            src={IMAGES.flowers}
            alt="Handmade Eternal Bouquets wrapped in ivory paper with champagne silk ribbon"
            className="h-44 w-full object-cover md:h-full"
            loading="lazy"
            fallbackLabel="Sicily's Enchanted Flowers"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
          <p className="absolute bottom-4 left-4 right-4 text-xs font-medium leading-snug text-white md:bottom-6 md:left-6 md:right-6 md:text-sm">
            Handcrafted Eternal Bouquets and Custom Event Arrangements.
          </p>
        </div>

        <div className="ds-card-pad flex flex-col justify-between md:order-1">
          <div>
            <p className="mb-4 text-sm leading-relaxed text-taupe md:mb-5">
              Design a custom satin-wrapped bouquet or preserved rose dome tailored for
              birthdays, anniversaries, and Houston events.
            </p>
            <p className="mb-2.5 text-sm font-semibold text-ink">Rose Count</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
              {BOUQUET_SIZES.map((s) => {
                const active = sizeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSizeId((cur) => (cur === s.id ? '' : s.id))}
                    className={cn(
                      'flex min-h-[54px] items-center justify-between gap-1 rounded-2xl border px-4 py-2.5 transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta sm:min-h-[76px] sm:flex-col sm:justify-center sm:px-2',
                      active
                        ? 'border-terracotta bg-blush/75 shadow-sm'
                        : 'border-linen bg-white/85 hover:border-terracotta/50'
                    )}
                  >
                    <span className="text-xs font-semibold text-ink leading-tight sm:text-center">
                      {s.label}
                    </span>
                    <span
                      className={cn(
                        'font-serif text-lg font-bold tabular-nums lg:text-xl',
                        active ? 'text-terracotta' : 'text-taupe'
                      )}
                    >
                      ${s.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mb-2.5 mt-5 text-sm font-semibold text-ink">
              Ribbon &amp; Add-ons
            </p>
            <div className="flex flex-wrap gap-2">
              {BOUQUET_ADDONS.map((addon) => (
                <Pill
                  key={addon.id}
                  selected={addons.includes(addon.id)}
                  onClick={() => toggleAddon(addon.id)}
                >
                  {addon.label}
                </Pill>
              ))}
            </div>
          </div>

          <div className="mt-5 md:mt-6 lg:mt-8">
            <div className="mb-4 hidden items-center gap-3.5 rounded-2xl border border-linen bg-blush/40 p-3 md:flex">
              <EditorialImage
                src={IMAGES.flowersDome}
                alt="Preserved red rose gift dome box with champagne silk ribbon"
                className="h-14 w-14 shrink-0 rounded-xl object-cover"
                loading="lazy"
                fallbackLabel="Roses"
              />
              <div className="text-xs leading-relaxed text-taupe">
                <p className="font-semibold text-ink">50 Luxe Dome Preview</p>
                <p>Velvet keepsake box finished with champagne satin ribbon.</p>
              </div>
            </div>

            <button
              type="button"
              disabled={!size}
              onClick={() => {
                setSent(false);
                setDrawerOpen(true);
              }}
              className={cn(
                'flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-all',
                size
                  ? 'bg-ink shadow-md hover:opacity-90 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-taupe/35'
              )}
            >
              <Flower2 className="h-4 w-4 shrink-0" />
              {size ? `Request Custom Bouquet (${size.label})` : 'Select a Rose Count to Start'}
            </button>
          </div>
        </div>
      </GlassCard>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={sent ? 'Bouquet Request Ready' : 'Custom Bouquet Inquiry'}
      >
        {sent ? (
          <div className="space-y-4">
            <ConfirmBanner
              icon={<CheckCircle2 className="h-6 w-6" />}
              title="Inquiry Saved"
              message={`Thank you ${name.trim().split(' ')[0]}! Copy your bouquet summary and DM @sicilysenchantedflowers to confirm your event date.`}
            />
            <div className="rounded-2xl border border-dashed border-linen bg-white/90 p-4">
              <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-ink">
                {dmSummary}
              </p>
            </div>
            <button
              type="button"
              onClick={copySummary}
              className={cn(
                'flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-white transition-all active:scale-[0.98]',
                copied ? 'bg-emerald-700' : 'bg-ink hover:opacity-90'
              )}
            >
              <ClipboardCopy className="h-4 w-4" />
              {copied ? 'Copied! Ready to paste in DM' : 'Copy Bouquet Summary for DM'}
            </button>
            <button
              type="button"
              onClick={reset}
              className="min-h-[46px] w-full rounded-full border border-linen bg-white/90 py-3 text-sm font-semibold text-ink transition-all hover:border-terracotta/60 active:scale-[0.98]"
            >
              Design Another Bouquet
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-2xl border border-linen bg-white/90 p-3.5">
              <EditorialImage
                src={IMAGES.flowersDome}
                alt="Preserved red rose gift dome box with champagne silk ribbon"
                className="h-16 w-16 shrink-0 rounded-xl object-cover"
                loading="lazy"
                fallbackLabel="Roses"
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{size?.label}</p>
                <p className="truncate text-xs text-taupe">
                  {addons.length > 0
                    ? addons
                        .map((id) => BOUQUET_ADDONS.find((a) => a.id === id)?.label)
                        .filter(Boolean)
                        .join(', ')
                    : 'No add-ons selected'}
                </p>
                <p className="mt-0.5 font-serif text-lg font-bold text-terracotta tabular-nums">
                  ${total}
                </p>
              </div>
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

            <Field label="Event Date">
              <input
                type="date"
                className={inputClass}
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
              />
            </Field>

            <button
              type="button"
              disabled={name.trim().length < 2 || !eventDate}
              onClick={() => setSent(true)}
              className={cn(
                'flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white transition-all',
                name.trim().length >= 2 && eventDate
                  ? 'bg-ink shadow-md hover:opacity-90 active:scale-[0.98]'
                  : 'cursor-not-allowed bg-taupe/35'
              )}
            >
              <Flower2 className="h-4 w-4" />
              Request Custom Bouquet
            </button>
          </div>
        )}
      </Drawer>
    </section>
  );
}
