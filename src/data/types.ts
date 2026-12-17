export type Role = "admin" | "client";

export const SKIN_TONES = ["Fair", "Light", "Medium", "Tan", "Deep"] as const;
export type SkinTone = (typeof SKIN_TONES)[number];

export const UNDERTONES = ["Warm", "Cool", "Neutral"] as const;
export type Undertone = (typeof UNDERTONES)[number];

export const SKIN_TYPES = ["Dry", "Oily", "Combination", "Normal"] as const;
export type SkinType = (typeof SKIN_TYPES)[number];

export const SKIN_TYPE_LABELS: Record<SkinType, string> = {
  Dry: "Kering",
  Oily: "Berminyak",
  Combination: "Kombinasi",
  Normal: "Normal",
};

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  categoryId: string;
  price: number;
  description: string;
  /** A key of the built-in product images, or an image URL. */
  image: string;
  createdAt: string;
}

export interface Shade {
  id: string;
  productId: string;
  name: string;
  skinTone: SkinTone;
  undertone: Undertone;
  description: string;
}

export interface Favorite {
  id: string;
  userId: string;
  productId: string;
}

export interface BeautyProfile {
  userId: string;
  skinTone: SkinTone;
  undertone: Undertone;
  skinType: SkinType | null;
}

export interface AppState {
  users: User[];
  categories: Category[];
  products: Product[];
  shades: Shade[];
  favorites: Favorite[];
  profiles: BeautyProfile[];
  sessionUserId: string | null;
}
