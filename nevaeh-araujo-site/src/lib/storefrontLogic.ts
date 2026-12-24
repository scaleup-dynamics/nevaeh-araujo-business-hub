import {
  BOUQUET_ADDONS,
  BOUQUET_SIZES,
  CANDY_BASES,
  GLOSSES,
  PLATTERS,
  SWEET_SIZES,
  type HairService,
} from '../data/storefront';

export type SweetsMode = 'mix' | 'platters';
export type FulfillmentMethod = 'pickup' | 'shipping';

export interface MixSelection {
  bases: string[];
  flavor: string;
  texture: string;
  taste: string;
  sizeId: string;
}

export interface GlossBagItem {
  id: string;
  qty: number;
}

export function isValidUsZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

export function isMixComplete(mix: MixSelection): boolean {
  return (
    mix.bases.length > 0 &&
    mix.flavor.trim().length > 0 &&
    mix.texture.trim().length > 0 &&
    mix.taste.trim().length > 0 &&
    SWEET_SIZES.some((s) => s.id === mix.sizeId)
  );
}

export function getMixMissingSteps(mix: MixSelection): string[] {
  const missing: string[] = [];
  if (mix.bases.length === 0) missing.push('candy base');
  if (!mix.flavor) missing.push('rimdip');
  if (!mix.texture) missing.push('texture');
  if (!mix.taste) missing.push('taste');
  if (!mix.sizeId) missing.push('size');
  return missing;
}

export function getCandyBaseLabels(ids: string[]): string[] {
  return ids
    .map((id) => CANDY_BASES.find((b) => b.id === id)?.label)
    .filter((label): label is string => Boolean(label));
}

export function calculateSweetsTotal(
  mode: SweetsMode,
  mix: MixSelection,
  platterId: string
): number {
  if (mode === 'platters') {
    return PLATTERS.find((p) => p.id === platterId)?.price ?? 0;
  }
  const size = SWEET_SIZES.find((s) => s.id === mix.sizeId);
  return size ? size.price : 0;
}

export function buildSweetsOrderLines(
  mode: SweetsMode,
  mix: MixSelection,
  platterId: string
): string[] {
  if (mode === 'platters') {
    const platter = PLATTERS.find((p) => p.id === platterId);
    return platter ? [`${platter.name} ($${platter.price})`] : [];
  }
  if (!isMixComplete(mix)) return [];
  const size = SWEET_SIZES.find((s) => s.id === mix.sizeId)!;
  return [
    `${size.label} Custom Mix ($${size.price})`,
    `Candy: ${getCandyBaseLabels(mix.bases).join(', ')}`,
    `Rimdip: ${mix.flavor}`,
    `Texture: ${mix.texture}`,
    `Taste: ${mix.taste}`,
  ];
}

export function buildSweetsSelectionPreview(
  mode: SweetsMode,
  mix: MixSelection,
  platterId: string
): string {
  if (mode === 'platters') {
    const platter = PLATTERS.find((p) => p.id === platterId);
    return platter ? platter.name : 'Select a catering platter';
  }
  const tokens: string[] = [];
  const baseLabels = getCandyBaseLabels(mix.bases);
  if (baseLabels.length > 0) tokens.push(baseLabels.join(', '));
  if (mix.flavor) tokens.push(mix.flavor);
  if (mix.texture) tokens.push(mix.texture);
  if (mix.taste) tokens.push(mix.taste);
  return tokens.length > 0 ? tokens.join(' • ') : 'Tap candy base, flavor & heat';
}

export function buildSweetsDmSummary(params: {
  orderLines: string[];
  name: string;
  fulfillment: FulfillmentMethod;
  zip: string;
  total: number;
}): string {
  const method =
    params.fulfillment === 'pickup'
      ? 'HTX Local Pickup'
      : `U.S. Shipping, ZIP ${params.zip.trim()}`;
  return [
    'DamGudSweets Order',
    ...params.orderLines,
    `Name: ${params.name.trim()}`,
    `Delivery: ${method}`,
    `Total: $${params.total}`,
    'U.S. shipping calculated at DM confirmation.',
  ].join('\n');
}

export function buildHairDmSummary(params: {
  service: HairService;
  dayLabel: string;
  dateLabel: string;
  time: string;
  clientName?: string;
}): string {
  const lines = [
    'Hair & Beauty Appointment Request (@nevaeh_funkyzen)',
    `Service: ${params.service.name} ($${params.service.price}, ${params.service.duration})`,
    `Requested: ${params.dayLabel}, ${params.dateLabel} at ${params.time}`,
  ];
  if (params.clientName && params.clientName.trim()) {
    lines.push(`Client: ${params.clientName.trim()}`);
  }
  return lines.join('\n');
}

export function buildBouquetDmSummary(params: {
  sizeId: string;
  addonIds: string[];
  name: string;
  eventDate: string;
}): string {
  const size = BOUQUET_SIZES.find((s) => s.id === params.sizeId);
  const addonLabels = params.addonIds
    .map((id) => BOUQUET_ADDONS.find((a) => a.id === id)?.label)
    .filter((label): label is string => Boolean(label));
  return [
    "Sicily's Enchanted Flowers Inquiry (@sicilysenchantedflowers)",
    `Bouquet: ${size ? `${size.label} ($${size.price})` : 'Custom'}`,
    `Add-ons: ${addonLabels.length > 0 ? addonLabels.join(', ') : 'None'}`,
    `Name: ${params.name.trim()}`,
    `Event Date: ${params.eventDate}`,
  ].join('\n');
}

export function calculateGlossBagCount(items: GlossBagItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function calculateGlossBagTotal(items: GlossBagItem[]): number {
  return items.reduce((sum, item) => {
    const product = GLOSSES.find((g) => g.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

export function buildGlossBagDmSummary(
  items: GlossBagItem[],
  name: string
): string {
  const lines = items
    .map((item) => {
      const product = GLOSSES.find((g) => g.id === item.id);
      if (!product) return null;
      return `${item.qty}x ${product.name} ($${product.price * item.qty})`;
    })
    .filter((l): l is string => Boolean(l));
  const total = calculateGlossBagTotal(items);
  return [
    'Lip Gloss Order (@damgudkisses)',
    ...lines,
    name.trim() ? `Name: ${name.trim()}` : 'Name: Pending',
    `Total: $${total}`,
    'U.S. shipping calculated at DM confirmation.',
  ].join('\n');
}

export function nextDays(count: number, startDate: Date = new Date()): Date[] {
  const days: Date[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);
    days.push(d);
  }
  return days;
}

export function formatDay(date: Date): string {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDateLine(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
