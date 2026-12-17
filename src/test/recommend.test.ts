import { describe, expect, it } from "vitest";

import { seedState } from "@/data/seed";
import { recommendShades } from "@/lib/recommend";

const { products, shades } = seedState;

describe("recommendShades", () => {
  it("returns only shades whose skin tone and undertone both match (Medium + Warm)", () => {
    const result = recommendShades(products, shades, "Medium", "Warm");

    expect(result.map((item) => `${item.product.name} / ${item.shade.name}`)).toEqual([
      "Fit Me Foundation / Warm Nude",
      "Perfect Cover Concealer / Sand",
    ]);
  });

  it("returns nothing when no shade matches exactly, instead of a near or random pick", () => {
    expect(recommendShades(products, shades, "Deep", "Cool")).toEqual([]);
    expect(recommendShades(products, shades, "Tan", "Neutral")).toEqual([]);
  });
});
