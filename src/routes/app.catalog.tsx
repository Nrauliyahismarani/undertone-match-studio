import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { pageHead } from "@/lib/head";
import { compactSearch, readString } from "@/lib/search";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

interface CatalogSearch {
  q?: string;
  category?: string;
  brand?: string;
}

export const Route = createFileRoute("/app/catalog")({
  validateSearch: (search: Record<string, unknown>): CatalogSearch =>
    compactSearch({
      q: readString(search, "q"),
      category: readString(search, "category"),
      brand: readString(search, "brand"),
    }),
  head: () => pageHead("Katalog Produk", "Cari dan saring produk makeup berdasarkan kategori dan brand."),
  component: CatalogPage,
});

function CatalogPage() {
  const { products, shades, categories, favorites, profiles } = useAppState();
  const user = useCurrentUser();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");

  if (!user) return null;

  const setSearch = (patch: Partial<Record<keyof CatalogSearch, string>>) =>
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => compactSearch({ ...prev, ...patch }),
    });

  const brands = [...new Set(products.map((product) => product.brand))].sort();
  const profile = profiles.find((item) => item.userId === user.id);
  const favoriteIds = new Set(
    favorites.filter((item) => item.userId === user.id).map((item) => item.productId),
  );

  const term = query.trim().toLowerCase();
  const filtered = products.filter(
    (product) =>
      (!term || product.name.toLowerCase().includes(term)) &&
      (!search.category || product.categoryId === search.category) &&
      (!search.brand || product.brand === search.brand),
  );
  const hasFilter = Boolean(term || search.category || search.brand);

  return (
    <div>
      <PageHeader
        title="Katalog Produk"
        description={`${filtered.length} dari ${products.length} produk ditampilkan.`}
      />

      <div className="mb-6 grid gap-3 rounded-3xl border bg-card p-4 shadow-soft md:grid-cols-[minmax(0,1fr)_12rem_12rem_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Cari produk"
            placeholder="Cari nama produk"
            className="pl-9"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSearch({ q: event.target.value.trim() });
            }}
          />
        </div>
        <Select
          value={search.category ?? "all"}
          onValueChange={(value) => setSearch({ category: value === "all" ? "" : value })}
        >
          <SelectTrigger aria-label="Filter kategori">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua kategori</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={search.brand ?? "all"}
          onValueChange={(value) => setSearch({ brand: value === "all" ? "" : value })}
        >
          <SelectTrigger aria-label="Filter brand">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua brand</SelectItem>
            {brands.map((brand) => (
              <SelectItem key={brand} value={brand}>
                {brand}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          disabled={!hasFilter}
          onClick={() => {
            setQuery("");
            setSearch({ q: "", category: "", brand: "" });
          }}
        >
          Reset
        </Button>
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product, index) => {
            const productShades = shades.filter((shade) => shade.productId === product.id);
            const match = profile
              ? productShades.find(
                  (shade) =>
                    shade.skinTone === profile.skinTone && shade.undertone === profile.undertone,
                )
              : undefined;
            return (
              <ProductCard
                key={product.id}
                product={product}
                shades={productShades}
                userId={user.id}
                isFavorite={favoriteIds.has(product.id)}
                recommendedShadeId={match?.id}
                priority={index < 3}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="Produk tidak ditemukan"
          text="Tidak ada produk yang sesuai dengan pencarian atau filter kamu."
        />
      )}
    </div>
  );
}
