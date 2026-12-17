import type { Product, Shade, SkinTone, Undertone } from "@/data/types";

export interface Recommendation {
  product: Product;
  shade: Shade;
}

/**
 * Rule-based match: a shade is recommended only when both its skin tone and its
 * undertone equal the user's choice. No fallback and no randomness.
 */
export function recommendShades(
  products: Product[],
  shades: Shade[],
  skinTone: SkinTone,
  undertone: Undertone,
): Recommendation[] {
  const result: Recommendation[] = [];
  for (const shade of shades) {
    if (shade.skinTone !== skinTone || shade.undertone !== undertone) continue;
    const product = products.find((item) => item.id === shade.productId);
    if (product) result.push({ product, shade });
  }
  return result;
}
