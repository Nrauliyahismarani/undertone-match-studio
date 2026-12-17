import { createFileRoute, Link } from "@tanstack/react-router";
import { Package, Palette, Tags } from "lucide-react";

import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/data/product-images";
import { formatRupiah } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/admin/")({
  head: () => pageHead("Dashboard Admin", "Ringkasan produk, kategori, dan shade BeautyMatch."),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { products, categories, shades } = useAppState();
  const user = useCurrentUser();

  const stats = [
    { label: "Total produk", value: products.length, icon: Package, to: "/admin/products" },
    { label: "Total kategori", value: categories.length, icon: Tags, to: "/admin/categories" },
    { label: "Total shade", value: shades.length, icon: Palette, to: "/admin/shades" },
  ] as const;

  const latest = [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  const perCategory = categories.map((category) => ({
    category,
    count: products.filter((product) => product.categoryId === category.id).length,
  }));
  const maxCount = Math.max(1, ...perCategory.map((item) => item.count));

  return (
    <div>
      <PageHeader
        title="Dashboard Admin"
        description={`Halo, ${user?.name ?? "Admin"}. Ini ringkasan katalog saat ini.`}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.to}
            className="rounded-3xl border bg-card p-6 shadow-soft transition-shadow hover:shadow-lift"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-blush text-rose-deep">
              <stat.icon className="size-5" />
            </span>
            <p className="mt-4 text-sm text-muted-foreground">{stat.label}</p>
            <p className="font-display text-5xl font-semibold" data-testid={`stat-${stat.to}`}>
              {stat.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="rounded-3xl border bg-card p-6 shadow-soft" aria-labelledby="latest-title">
          <div className="flex items-center justify-between gap-3">
            <h2 id="latest-title" className="text-2xl font-semibold">
              Produk terbaru
            </h2>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/products">Kelola Produk</Link>
            </Button>
          </div>
          {latest.length > 0 ? (
            <ul className="mt-4 divide-y">
              {latest.map((product) => (
                <li
                  key={product.id}
                  className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 py-3"
                >
                  <img
                    src={resolveProductImage(product.image)}
                    alt=""
                    width={800}
                    height={800}
                    loading="lazy"
                    className="size-12 rounded-xl bg-muted object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-medium">{product.name}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {product.brand} ·{" "}
                      {categories.find((item) => item.id === product.categoryId)?.name ?? "Tanpa kategori"}
                    </p>
                  </div>
                  <span className="text-sm font-medium">{formatRupiah(product.price)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted-foreground">Belum ada produk.</p>
          )}
        </section>

        <section className="rounded-3xl border bg-card p-6 shadow-soft" aria-labelledby="category-title">
          <h2 id="category-title" className="text-2xl font-semibold">
            Produk per kategori
          </h2>
          {perCategory.length > 0 ? (
            <ul className="mt-5 space-y-4">
              {perCategory.map(({ category, count }) => (
                <li key={category.id}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate font-medium">{category.name}</span>
                    <span className="shrink-0 text-muted-foreground">{count} produk</span>
                  </div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-rose transition-[width]"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted-foreground">Belum ada kategori.</p>
          )}
        </section>
      </div>
    </div>
  );
}
