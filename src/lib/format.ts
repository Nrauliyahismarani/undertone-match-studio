import type { SkinTone, Undertone } from "@/data/types";

export function formatRupiah(value: number) {
  return `Rp${Math.round(value).toLocaleString("id-ID")}`;
}

const TONE_LIGHTNESS: Record<SkinTone, number> = {
  Fair: 0.92,
  Light: 0.86,
  Medium: 0.77,
  Tan: 0.67,
  Deep: 0.5,
};

const UNDERTONE_HUE: Record<Undertone, number> = { Warm: 75, Neutral: 60, Cool: 35 };

/** Swatch color shown next to a shade, derived from its skin tone and undertone. */
export function shadeColor(skinTone: SkinTone, undertone: Undertone) {
  return `oklch(${TONE_LIGHTNESS[skinTone]} 0.065 ${UNDERTONE_HUE[undertone]})`;
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}
