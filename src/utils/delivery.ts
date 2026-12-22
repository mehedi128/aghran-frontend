import { CartItem, Product, ProductVariant } from '../types';

export const FREE_DELIVERY_PITHA_KG = 2;

// Rice flour sits in the 'pitha' category but is heavy and cheap, so it does not count towards the pitha offer.
const EXCLUDED_PRODUCT_IDS = ['chaler-gura-1'];

const parseWeightKg = (weight: string): number => {
  const match = weight.match(/([\d.]+)\s*(kg|g)\b/i);
  if (!match) return 0;
  const value = parseFloat(match[1]);
  return match[2].toLowerCase() === 'kg' ? value : value / 1000;
};

export const getPithaWeightKg = (product: Product, variant: ProductVariant | undefined, quantity: number): number => {
  if (product.category !== 'pitha' || EXCLUDED_PRODUCT_IDS.includes(product.id)) return 0;
  return parseWeightKg(variant?.weight || product.weight) * quantity;
};

export const qualifiesForPithaFreeDelivery = (items: Pick<CartItem, 'product' | 'selectedVariant' | 'quantity'>[]): boolean =>
  items.reduce((kg, item) => kg + getPithaWeightKg(item.product, item.selectedVariant, item.quantity), 0) >= FREE_DELIVERY_PITHA_KG;
