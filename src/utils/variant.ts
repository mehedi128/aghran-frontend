import type { ProductVariant } from '../types';

/** Products whose cards and pages open on the 500g pack instead of 1kg. */
const HALF_KG_FIRST = new Set(['pitha-4', 'special-narikel-naru']);

const norm = (s?: string) => (s ?? '').toLowerCase().replace(/\s+/g, '');
const is500g = (v: ProductVariant) =>
  [v.name, v.weight].some((s) => norm(s).includes('500g') || (s ?? '').includes('৫০০ গ্রাম'));
const is1kg = (v: ProductVariant) =>
  [v.name, v.weight].some((s) => norm(s).includes('1kg') || (s ?? '').includes('১ কেজি'));

/** Index of the variant shown first: 500g for the products above, otherwise 1kg, else the first one. */
export function getDefaultVariantIndex(p?: { id: string; variants?: ProductVariant[] }): number {
  const variants = p?.variants ?? [];
  if (!variants.length) return 0;
  const idx = variants.findIndex(HALF_KG_FIRST.has(p!.id) ? is500g : is1kg);
  return idx !== -1 ? idx : 0;
}

export function getDefaultVariant(p?: { id: string; variants?: ProductVariant[] }): ProductVariant | undefined {
  return p?.variants?.[getDefaultVariantIndex(p)];
}
