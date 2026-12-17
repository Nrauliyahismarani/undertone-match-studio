import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, PackageX, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/EmptyState";
import { FavoriteButton } from "@/components/ProductCard";
import { ShadeSwatch } from "@/components/ShadeChip";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/data/product-images";
import { UNDERTONES } from "@/data/types";
import { formatRupiah } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/app/product/$productId")({
  head: () => pageHead("Detail Produk", "Detail produk, shade yang tersedia, dan shade rekomendasi."),
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const { products, shades, categories, favorites, profiles } = useAppState();
  const user = useCurrentUser();
  if (!user) return null;

  const product = products.find((item) => item.id === productId);
  if (!product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Produk tidak ditemukan"
        text="Produk ini mungkin sudah dihapus dari katalog."
        action={
          <Button asChild variant="outline">
            <Link to="/app/catalog">Kembali ke Katalog</Link>
          </Button>
        }
      />
    );
  }

  const category = categories.find((item) => item.id === product.categoryId);
  const productShades = shades.filter((shade) => shade.productId === product.id);
  const profile = profiles.find((item) => item.userId === user.id);
  const recommended = profile
    ? productShades.filter(
        (shade) => shade.skinTone === profile.skinTone && shade.undertone === profile.undertone,
      )
    : [];
  const isFavorite = favorites.some(
    (item) => item.userId === user.id && item.productId === product.id,
  );

  return (
    <div>
      <Button asChild variant="ghost" size="sm" className="mb-4 -ml-2">
        <Link to="/app/catalog">
          <ArrowLeft />
          Kembali ke Katalog
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative self-start">
          <img
            src={resolveProductImage(product.image)}
            alt={`${product.name} dari ${product.brand}`}
            width={800}
            height={800}
            fetchPriority="high"
            className="aspect-square w-full rounded-[2rem] bg-muted object-cover shadow-soft"
          />
          <FavoriteButton
            productId={product.id}
            productName={product.name}
            userId={user.id}
            isFavorite={isFavorite}
            className="absolute top-4 right-4 size-12"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs tracking-widest text-muted-foreground uppercase">
              {product.brand}
              {category ? ` · ${category.name}` : ""}
            </p>
            <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">{product.name}</h1>
            <p className="mt-2 text-2xl font-medium text-rose-deep">{formatRupiah(product.price)}</p>
            <p className="mt-4 text-muted-foreground">{product.description}</p>
          </div>

          <section className="rounded-3xl bg-blush p-5" aria-labelledby="recommended-shade">
            <h2 id="recommended-shade" className="flex items-center gap-2 text-2xl font-semibold">
              <Sparkles className="size-5 text-rose-deep" />
              Shade rekomendasi
            </h2>
            {!profile ? (
              <>
                <p className="mt-2 text-sm">
                  Isi profil kulitmu untuk melihat shade yang cocok dari produk ini.
                </p>
                <Button asChild size="sm" className="mt-3">
                  <Link to="/app/shade-finder">Isi Profil</Link>
                </Button>
              </>
            ) : recommended.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {recommended.map((shade) => (
                  <li key={shade.id} className="flex items-center gap-3 rounded-2xl bg-card p-3">
                    <ShadeSwatch shade={shade} className="size-8" />
                    <div className="min-w-0">
                      <p className="font-medium">{shade.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Cocok untuk kulit {profile.skinTone} dengan undertone {profile.undertone}.
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm">
                Produk ini belum punya shade yang cocok untuk kulit {profile.skinTone} dengan
                undertone {profile.undertone}.
              </p>
            )}
          </section>

          <section aria-labelledby="undertone-title">
            <h2 id="undertone-title" className="text-2xl font-semibold">
              Kecocokan undertone
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {UNDERTONES.map((undertone) => {
                const available = productShades.some((shade) => shade.undertone === undertone);
                return (
                  <li
                    key={undertone}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm",
                      available
                        ? "border-rose bg-card font-medium"
                        : "text-muted-foreground line-through",
                    )}
                  >
                    {available ? <Check className="size-3.5 text-rose-deep" /> : null}
                    {undertone}
                    <span className="sr-only">{available ? " tersedia" : " tidak tersedia"}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="shades-title">
            <h2 id="shades-title" className="text-2xl font-semibold">
              Shade tersedia ({productShades.length})
            </h2>
            {productShades.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {productShades.map((shade) => (
                  <li
                    key={shade.id}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 rounded-2xl border bg-card p-3"
                  >
                    <ShadeSwatch shade={shade} className="mt-0.5 size-8" />
                    <div className="min-w-0">
                      <p className="font-medium">
                        {shade.name}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          · {shade.skinTone} · {shade.undertone}
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground">{shade.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-muted-foreground">Belum ada shade untuk produk ini.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
