import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { PageHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/head";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/app/favorites")({
  head: () => pageHead("Favorit", "Daftar produk makeup yang kamu simpan."),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { products, shades, favorites } = useAppState();
  const user = useCurrentUser();
  if (!user) return null;

  const mine = favorites
    .filter((item) => item.userId === user.id)
    .flatMap((item) => products.filter((product) => product.id === item.productId));

  return (
    <div>
      <PageHeader title="Favorit" description={`${mine.length} produk tersimpan.`} />
      {mine.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {mine.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              shades={shades.filter((shade) => shade.productId === product.id)}
              userId={user.id}
              isFavorite
              priority={index < 3}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="Belum ada favorit"
          text="Tekan ikon hati pada produk untuk menyimpannya di sini."
          action={
            <Button asChild>
              <Link to="/app/catalog">Lihat Katalog</Link>
            </Button>
          }
        />
      )}
    </div>
  );
}
