import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, Palette, Sparkles } from "lucide-react";

import heroSwatches from "@/assets/shade-swatches.webp";
import { Logo } from "@/components/Logo";
import { ShadeChip } from "@/components/ShadeChip";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/data/product-images";
import { formatRupiah } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Find Your Perfect Beauty Shade",
      "Temukan shade foundation dan concealer yang pas dengan skin tone dan undertone kulitmu.",
    ),
  component: Index,
});

const STEPS = [
  {
    icon: Palette,
    title: "Isi profil kulitmu",
    text: "Pilih skin tone dan undertone yang paling mendekati warna kulitmu.",
  },
  {
    icon: Sparkles,
    title: "Dapatkan shade yang cocok",
    text: "Kami mencocokkan pilihanmu dengan shade yang tersedia di katalog.",
  },
  {
    icon: Heart,
    title: "Simpan favoritmu",
    text: "Bandingkan produk, lihat detailnya, dan simpan yang kamu suka.",
  },
];

function Index() {
  const { products, shades } = useAppState();
  const user = useCurrentUser();
  const featured = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Logo />
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild>
              <Link to={user.role === "admin" ? "/admin" : "/app"}>Buka Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link to="/login">Masuk</Link>
              </Button>
              <Button asChild>
                <Link to="/register">Daftar</Link>
              </Button>
            </>
          )}
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-2 lg:pt-16">
          <div>
            <p className="text-sm tracking-widest text-rose-deep uppercase">Beauty-tech shade finder</p>
            <h1 className="mt-4 text-5xl leading-[1.05] font-semibold sm:text-6xl">
              Temukan shade yang pas untuk kulitmu
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              BeautyMatch membantu kamu memilih foundation dan concealer berdasarkan skin tone dan
              undertone, tanpa perlu menebak di depan rak makeup.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to={user ? (user.role === "admin" ? "/admin" : "/app/shade-finder") : "/register"}>
                  Cari Shade Saya
                  <ArrowRight />
                </Link>
              </Button>
              {user ? null : (
                <Button asChild size="lg" variant="outline">
                  <Link to="/login">Saya sudah punya akun</Link>
                </Button>
              )}
            </div>
          </div>
          <div className="relative">
            <img
              src={heroSwatches}
              alt="Deretan swatch foundation dari warna paling terang hingga paling gelap"
              width={960}
              height={1200}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-4 rounded-2xl border bg-card p-4 shadow-soft sm:left-8">
              <p className="text-xs text-muted-foreground">Medium · Warm</p>
              <p className="font-display text-xl font-semibold">Warm Nude</p>
              <p className="text-sm text-rose-deep">Fit Me Foundation</p>
            </div>
          </div>
        </section>

        <section className="bg-blush/60">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <div key={step.title} className="rounded-3xl bg-card p-6 shadow-soft">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary/40 text-rose-deep">
                  <step.icon className="size-5" />
                </span>
                <h2 className="mt-4 text-2xl font-semibold">
                  {index + 1}. {step.title}
                </h2>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl font-semibold">Pilihan di katalog</h2>
              <p className="mt-1 text-muted-foreground">
                Foundation, concealer, skin tint, dan cushion dari brand favorit.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to={user?.role === "client" ? "/app/catalog" : "/login"}>Lihat Semua Produk</Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <article key={product.id} className="overflow-hidden rounded-3xl border bg-card shadow-soft">
                <img
                  src={resolveProductImage(product.image)}
                  alt={`${product.name} dari ${product.brand}`}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="aspect-square w-full bg-muted object-cover"
                />
                <div className="p-5">
                  <p className="text-xs tracking-widest text-muted-foreground uppercase">
                    {product.brand}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">{product.name}</h3>
                  <p className="mt-1 font-medium text-rose-deep">{formatRupiah(product.price)}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {shades
                      .filter((shade) => shade.productId === product.id)
                      .map((shade) => (
                        <ShadeChip key={shade.id} shade={shade} />
                      ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          <span>BeautyMatch – Find Your Perfect Beauty Shade</span>
          <span>Aplikasi demo dengan data contoh</span>
        </div>
      </footer>
    </div>
  );
}
