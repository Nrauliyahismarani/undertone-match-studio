import concealerLiquid from "@/assets/products/concealer-liquid.webp";
import concealerStick from "@/assets/products/concealer-stick.webp";
import cushion from "@/assets/products/cushion.webp";
import foundationGlass from "@/assets/products/foundation-glass.webp";
import foundationMatte from "@/assets/products/foundation-matte.webp";
import skinTint from "@/assets/products/skin-tint.webp";

// Products store the key, not the URL: bundled URLs change with every build.
export const PRODUCT_IMAGES = [
  { key: "foundation-glass", label: "Foundation botol kaca", url: foundationGlass },
  { key: "foundation-matte", label: "Foundation matte", url: foundationMatte },
  { key: "concealer-stick", label: "Concealer tube", url: concealerStick },
  { key: "skin-tint", label: "Skin tint", url: skinTint },
  { key: "cushion", label: "Cushion", url: cushion },
  { key: "concealer-liquid", label: "Concealer cair", url: concealerLiquid },
] as const;

export const DEFAULT_IMAGE_KEY = "foundation-glass";

export function isImageUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

export function resolveProductImage(image: string): string {
  const preset = PRODUCT_IMAGES.find((item) => item.key === image);
  if (preset) return preset.url;
  if (isImageUrl(image)) return image;
  return foundationGlass;
}
