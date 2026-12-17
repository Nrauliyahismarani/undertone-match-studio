import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, SearchX, Sparkles } from "lucide-react";

import { EmptyState } from "@/components/EmptyState";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { SKIN_TYPE_LABELS } from "@/data/types";
import { pageHead } from "@/lib/head";
import { recommendShades } from "@/lib/recommend";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/app/")({
  head: () => pageHead("Dashboard", "Ringkasan profil kulit, rekomendasi, dan produk populer."),
  component: ClientDashboard,
});

function ClientDashboard() {
  const { products, shades, favorites, profiles } = useAppState();
  const user = useCurrentUser();
  if (!user) return null;

  const profile = profiles.find((item) => item.userId === user.id);
  const favoriteIds = new Set(
    favorites.filter((item) => item.userId === user.id).map((item) => item.productId),
  );
  const recommendations = profile
    ? recommendShades(products, shades, profile.skinTone, profile.undertone)
    : [];

  const popular = products
    .map((product) => ({
      product,
      count: favorites.filter((item) => item.productId === product.id).length,
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const firstName = user.name.split(" ")[0] ?? user.name;

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm tracking-widest text-rose-deep uppercase">Dashboard</p>
        <h1 className="mt-2 text-4xl font-semibold sm:text-5xl">Halo, {firstName}</h1>
        <p className="mt-1 text-muted-foreground">
          Senang melihatmu lagi. Ini ringkasan shade dan produk untukmu.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border bg-card p-6 shadow-soft" aria-labelledby="profile-title">
          <h2 id="profile-title" className="text-2xl font-semibold">
            Beauty Profile
          </h2>
          {profile ? (
            <>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {[
                  { label: "Skin tone", value: profile.skinTone },
                  { label: "Undertone", value: profile.undertone },
                  {
                    label: "Jenis kulit",
                    value: profile.skinType ? SKIN_TYPE_LABELS[profile.skinType] : "Belum diisi",
                  },
                ].map((item) => (
                  <div key={item.label} className="min-w-0 rounded-2xl bg-muted p-3">
                    <dt className="text-xs text-muted-foreground">{item.label}</dt>
                    <dd className="mt-1 truncate font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <Button asChild variant="outline" className="mt-5">
                <Link to="/app/shade-finder">Ubah Profil</Link>
              </Button>
            </>
          ) : (
            <>
              <p className="mt-3 text-muted-foreground">
                Kamu belum mengisi profil kulit. Isi dulu supaya kami bisa mencocokkan shade.
              </p>
              <Button asChild className="mt-5">
                <Link to="/app/shade-finder">Isi Profil</Link>
              </Button>
            </>
          )}
        </section>

        <section className="flex flex-col justify-between rounded-3xl bg-primary/45 p-6">
          <div>
            <span className="flex size-11 items-center justify-center rounded-full bg-background text-rose-deep">
              <Sparkles className="size-5" />
            </span>
            <h2 className="mt-4 text-3xl font-semibold">Shade Finder</h2>
            <p className="mt-1 max-w-sm">
              Pilih skin tone dan undertone, lalu lihat shade yang cocok di katalog.
            </p>
          </div>
          <Button asChild variant="secondary" className="mt-5 self-start bg-background hover:bg-background/80">
            <Link to="/app/shade-finder">
              Buka Shade Finder
              <ArrowRight />
            </Link>
          </Button>
        </section>
      </div>

      <section aria-labelledby="recommended-title">
        <h2 id="recommended-title" className="text-3xl font-semibold">
          Rekomendasi untukmu
        </h2>
        <p className="mt-1 mb-5 text-muted-foreground">
          {profile
            ? `Shade yang cocok untuk kulit ${profile.skinTone} dengan undertone ${profile.undertone}.`
            : "Rekomendasi muncul setelah kamu mengisi profil kulit."}
        </p>
        {recommendations.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {recommendations.map(({ product, shade }) => (
              <ProductCard
                key={shade.id}
                product={product}
                shades={shades.filter((item) => item.productId === product.id)}
                userId={user.id}
                isFavorite={favoriteIds.has(product.id)}
                recommendedShadeId={shade.id}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title={profile ? "Belum ada shade yang cocok" : "Profil belum diisi"}
            text={
              profile
                ? "Belum ada shade di katalog yang cocok dengan profil kulitmu."
                : "Isi skin tone dan undertone kamu untuk melihat rekomendasi."
            }
            action={
              <Button asChild variant="outline">
                <Link to="/app/shade-finder">Buka Shade Finder</Link>
              </Button>
            }
          />
        )}
      </section>

      <section aria-labelledby="popular-title">
        <h2 id="popular-title" className="text-3xl font-semibold">
          Produk populer
        </h2>
        <p className="mt-1 mb-5 text-muted-foreground">Paling banyak disimpan sebagai favorit.</p>
        {popular.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {popular.map(({ product }) => (
              <ProductCard
                key={product.id}
                product={product}
                shades={shades.filter((item) => item.productId === product.id)}
                userId={user.id}
                isFavorite={favoriteIds.has(product.id)}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Belum ada produk yang difavoritkan.</p>
        )}
      </section>
    </div>
  );
}
