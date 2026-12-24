import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCopy,
  Handshake,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { GLOSSES, IMAGES } from '@/data/storefront';
import {
  buildGlossBagDmSummary,
  calculateGlossBagCount,
  calculateGlossBagTotal,
  type GlossBagItem,
} from '@/lib/storefrontLogic';
import { cn } from '@/lib/utils';
import { CollabForm } from '@/components/CollabForm';
import {
  ConfirmBanner,
  Drawer,
  EditorialImage,
  Field,
  GlassCard,
  SectionHeading,
  inputClass,
} from '@/components/ui';

export function GlossModule({
  onCollabToast,
}: {
  onCollabToast?: (message: string) => void;
}) {
  const [bag, setBag] = useState<GlossBagItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [copied, setCopied] = useState(false);

  const bagCount = calculateGlossBagCount(bag);
  const bagTotal = calculateGlossBagTotal(bag);
  const dmSummary = buildGlossBagDmSummary(bag, buyerName);

  const addToBag = (id: string) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id, qty: 1 }];
    });
    const product = GLOSSES.find((g) => g.id === id);
    if (product) {
      onCollabToast?.(`Added ${product.name} to bag`);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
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

  const closeBag = () => {
    setBagOpen(false);
    setConfirmed(false);
    setCopied(false);
  };

  return (
    <section id="gloss" className="section-scroll">
      <SectionHeading
        eyebrow="The Collection"
        title="Lip Gloss"
        handle="@damgudkisses"
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-stretch lg:gap-8">
        <GlassCard className="flex flex-col overflow-hidden">
          <EditorialImage
            src={IMAGES.gloss}
            alt="Champagne Shimmer Gloss and Rose Nectar Peptide Gloss tubes on warm travertine"
            className="h-44 w-full object-cover md:h-52 lg:h-60"
            loading="lazy"
            fallbackLabel="Lip Gloss Collection"
          />
          <div className="ds-card-pad flex flex-1 flex-col justify-between">
            <div className="divide-y divide-linen/80">
              {GLOSSES.map((gloss) => {
                const inBagQty = bag.find((item) => item.id === gloss.id)?.qty ?? 0;
                return (
                  <div
                    key={gloss.id}
                    className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0 lg:py-4"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 h-6 w-6 shrink-0 rounded-full border border-linen shadow-inner"
                        style={{ backgroundColor: gloss.shade }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink leading-snug lg:text-base">
                          {gloss.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-taupe">
                          {gloss.desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="font-serif text-lg font-bold text-ink tabular-nums">
                        ${gloss.price}
                      </span>
                      <button
                        type="button"
                        aria-label={`Add ${gloss.name} to bag`}
                        onClick={() => addToBag(gloss.id)}
                        className="flex min-h-[38px] items-center gap-1.5 rounded-full bg-terracotta px-3.5 py-2 text-[11px] font-semibold text-white whitespace-nowrap transition-all hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                        {inBagQty > 0 ? `Add (${inBagQty})` : 'Quick Add'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5">
              {bagCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(false);
                    setBagOpen(true);
                  }}
                  className="mb-3 flex min-h-[46px] w-full items-center justify-between rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    View Gloss Bag ({bagCount})
                  </span>
                  <span className="font-serif text-base font-bold tabular-nums">
                    ${bagTotal}
                  </span>
                </button>
              )}

              <p className="text-[11px] text-taupe">
                U.S. shipping calculated at DM confirmation.
              </p>
            </div>
          </div>
        </GlassCard>

        <GlassCard
          id="collabs"
          className="ds-card-pad flex scroll-mt-24 flex-col justify-between border-terracotta/25 bg-gradient-to-br from-blush/65 via-white/90 to-white/90"
        >
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-white shadow-sm">
                <Handshake className="h-5 w-5" />
              </div>
              <div>
                <h3 className="ds-h3 font-semibold text-ink">
                  Brand Promos, Collabs &amp; Events
                </h3>
                <p className="mt-0.5 text-xs font-medium text-taupe">
                  2.3K+ engaged Houston audience across four brands
                </p>
              </div>
            </div>
            <p className="mt-3 mb-5 text-sm leading-relaxed text-taupe">
              Partner with Nevaeh for IG reel promos, Houston event appearances, and custom
              bundle collaborations.
            </p>
          </div>

          <CollabForm
            onSuccess={(brand) =>
              onCollabToast?.(`Collab inquiry received for ${brand}`)
            }
          />
        </GlassCard>
      </div>

      <Drawer
        open={bagOpen}
        onClose={closeBag}
        title={confirmed ? 'Gloss Order Ready' : 'Lip Gloss Bag'}
      >
        {confirmed ? (
          <div className="space-y-4">
            <ConfirmBanner
              icon={<CheckCircle2 className="h-6 w-6" />}
              title="Order Summary Ready"
              message="Copy your lip gloss order below and send it via DM to @damgudkisses to confirm shipping or pickup."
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
              {copied ? 'Copied! Ready to paste in DM' : 'Copy Order Summary for DM'}
            </button>
            <button
              type="button"
              onClick={() => {
                setBag([]);
                setBuyerName('');
                closeBag();
              }}
              className="min-h-[46px] w-full rounded-full border border-linen bg-white/90 py-3 text-sm font-semibold text-ink transition-all hover:border-terracotta/60 active:scale-[0.98]"
            >
              Clear Bag &amp; Done
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bag.length === 0 ? (
              <p className="py-6 text-center text-sm text-taupe">
                Your lip gloss bag is empty.
              </p>
            ) : (
              <>
                <div className="divide-y divide-linen/80 rounded-2xl border border-linen bg-white/90 px-4">
                  {bag.map((item) => {
                    const product = GLOSSES.find((g) => g.id === item.id);
                    if (!product) return null;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink">
                            {product.name}
                          </p>
                          <p className="text-xs text-taupe tabular-nums">
                            ${product.price} each
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            aria-label={`Remove one ${product.name}`}
                            onClick={() => updateQty(item.id, -1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-linen bg-champagne text-ink hover:border-terracotta"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-5 text-center text-sm font-bold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one more ${product.name}`}
                            onClick={() => updateQty(item.id, 1)}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-linen bg-champagne text-ink hover:border-terracotta"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between px-1">
                  <span className="font-serif text-lg font-semibold text-ink">Total</span>
                  <span className="font-serif text-2xl font-bold text-ink tabular-nums">
                    ${bagTotal}
                  </span>
                </div>
                <p className="text-[11px] text-taupe">
                  U.S. shipping calculated at DM confirmation.
                </p>

                <Field label="Your Name (Optional)">
                  <input
                    className={inputClass}
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="First and last name"
                    autoComplete="name"
                  />
                </Field>

                <button
                  type="button"
                  onClick={() => setConfirmed(true)}
                  className="min-h-[48px] w-full rounded-full bg-ink py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 active:scale-[0.98]"
                >
                  Confirm Gloss Order
                </button>
              </>
            )}
          </div>
        )}
      </Drawer>
    </section>
  );
}
