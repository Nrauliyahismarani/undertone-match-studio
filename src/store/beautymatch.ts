import { useSyncExternalStore } from "react";

import { seedState } from "@/data/seed";
import type {
  AppState,
  BeautyProfile,
  Category,
  Product,
  Shade,
  User,
} from "@/data/types";

const STORAGE_KEY = "beautymatch:v1";

let state: AppState = seedState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...seedState, ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    state = seedState;
  }
}

export function getState(): AppState {
  load();
  return state;
}

function setState(next: AppState) {
  state = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: the change still applies for this visit.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Whole app state. The server render and hydration see the seed data, signed out. */
export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, () => seedState);
}

export function getCurrentUser(): User | null {
  const current = getState();
  return current.users.find((user) => user.id === current.sessionUserId) ?? null;
}

export function useCurrentUser(): User | null {
  const current = useAppState();
  return current.users.find((user) => user.id === current.sessionUserId) ?? null;
}

function nextId(prefix: string, ids: string[]) {
  const max = ids.reduce((highest, id) => {
    const value = Number.parseInt(id.slice(prefix.length), 10);
    return Number.isFinite(value) && value > highest ? value : highest;
  }, 0);
  return `${prefix}${String(max + 1).padStart(3, "0")}`;
}

// ---- Sign-in (simulated) ----

export function login(email: string, password: string): User | null {
  const current = getState();
  const user = current.users.find(
    (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
  );
  if (!user) return null;
  setState({ ...current, sessionUserId: user.id });
  return user;
}

export function register(
  name: string,
  email: string,
  password: string,
): { ok: true; user: User } | { ok: false; error: string } {
  const current = getState();
  const cleanEmail = email.trim().toLowerCase();
  if (current.users.some((item) => item.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: "Email ini sudah terdaftar. Silakan masuk." };
  }
  const user: User = {
    id: nextId("U", current.users.map((item) => item.id)),
    name: name.trim(),
    email: cleanEmail,
    password,
    role: "client",
  };
  setState({ ...current, users: [...current.users, user], sessionUserId: user.id });
  return { ok: true, user };
}

export function logout() {
  setState({ ...getState(), sessionUserId: null });
}

// ---- Products ----

export type ProductInput = Omit<Product, "id" | "createdAt">;

export function addProduct(input: ProductInput): Product {
  const current = getState();
  const product: Product = {
    ...input,
    id: nextId("P", current.products.map((item) => item.id)),
    createdAt: new Date().toISOString(),
  };
  setState({ ...current, products: [...current.products, product] });
  return product;
}

export function updateProduct(id: string, input: ProductInput) {
  const current = getState();
  setState({
    ...current,
    products: current.products.map((item) => (item.id === id ? { ...item, ...input } : item)),
  });
}

/** Removes the product together with its shades and any favorites pointing at it. */
export function deleteProduct(id: string) {
  const current = getState();
  setState({
    ...current,
    products: current.products.filter((item) => item.id !== id),
    shades: current.shades.filter((item) => item.productId !== id),
    favorites: current.favorites.filter((item) => item.productId !== id),
  });
}

// ---- Shades ----

export type ShadeInput = Omit<Shade, "id">;

export function addShade(input: ShadeInput): Shade {
  const current = getState();
  const shade: Shade = { ...input, id: nextId("S", current.shades.map((item) => item.id)) };
  setState({ ...current, shades: [...current.shades, shade] });
  return shade;
}

export function updateShade(id: string, input: ShadeInput) {
  const current = getState();
  setState({
    ...current,
    shades: current.shades.map((item) => (item.id === id ? { ...item, ...input } : item)),
  });
}

export function deleteShade(id: string) {
  const current = getState();
  setState({ ...current, shades: current.shades.filter((item) => item.id !== id) });
}

// ---- Categories ----

export type CategoryInput = Omit<Category, "id">;

export function addCategory(input: CategoryInput): Category {
  const current = getState();
  const category: Category = {
    ...input,
    id: nextId("C", current.categories.map((item) => item.id)),
  };
  setState({ ...current, categories: [...current.categories, category] });
  return category;
}

export function updateCategory(id: string, input: CategoryInput) {
  const current = getState();
  setState({
    ...current,
    categories: current.categories.map((item) => (item.id === id ? { ...item, ...input } : item)),
  });
}

/** A category that still has products cannot be removed; returns false then. */
export function deleteCategory(id: string): boolean {
  const current = getState();
  if (current.products.some((item) => item.categoryId === id)) return false;
  setState({ ...current, categories: current.categories.filter((item) => item.id !== id) });
  return true;
}

// ---- Favorites and beauty profile ----

/** Returns true when the product is a favorite after the call. */
export function toggleFavorite(userId: string, productId: string): boolean {
  const current = getState();
  const existing = current.favorites.find(
    (item) => item.userId === userId && item.productId === productId,
  );
  if (existing) {
    setState({
      ...current,
      favorites: current.favorites.filter((item) => item.id !== existing.id),
    });
    return false;
  }
  const id = nextId("F", current.favorites.map((item) => item.id));
  setState({ ...current, favorites: [...current.favorites, { id, userId, productId }] });
  return true;
}

export function saveProfile(profile: BeautyProfile) {
  const current = getState();
  setState({
    ...current,
    profiles: [...current.profiles.filter((item) => item.userId !== profile.userId), profile],
  });
}
