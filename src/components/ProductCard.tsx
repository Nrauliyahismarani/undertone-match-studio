import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { ShadeChip } from "@/components/ShadeChip";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/data/product-images";
import type { Product, Shade } from "@/data/types";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { toggleFavorite } from "@/store/beautymatch";

interface ProductCardProps {
  product: Product;
  shades: Shade[];
  userId: string;
  isFavorite: boolean;
  /** Shade to highlight as the match for the user's profile. */
  recommendedShadeId?: string | undefined;
  priority?: boolean;
}

export function FavoriteButton({
  productId,
  productName,
  userId,
  isFavorite,
  className,
}: {
  productId: string;
  productName: string;
  userId: string;
  isFavorite: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={
        isFavorite ? `Hapus ${productName} dari favorit` : `Simpan ${productName} ke favorit`
      }
      onClick={() => {
        const nowFavorite = toggleFavorite(userId, productId);
        toast.success(
          nowFavorite ? `${productName} disimpan ke favorit.` : `${productName} dihapus dari favorit.`,
        );
      }}
      className={cn(
        "flex size-10 cursor-pointer items-center justify-center rounded-full border bg-background/90 text-muted-foreground shadow-soft transition-colors hover:text-rose-deep focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
        isFavorite && "border-rose text-rose-deep",
        className,
      )}
    >
      <Heart className={cn("size-4", isFavorite && "fill-current")} />
    </button>
  );
}

export function ProductCard({
  product,
  shades,
  userId,
  isFavorite,
  recommendedShadeId,
  priority = false,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-shadow hover:shadow-lift">
      <div className="relative">
        <img
          src={resolveProductImage(product.image)}
          alt={`${product.name} dari ${product.brand}`}
          width={800}
          height={800}
          {...(priority ? {} : { loading: "lazy" as const })}
          className="aspect-square w-full bg-muted object-cover"
        />
        <FavoriteButton
          productId={product.id}
          productName={product.name}
          userId={userId}
          isFavorite={isFavorite}
          className="absolute top-3 right-3"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="min-w-0">
          <p className="text-xs tracking-widest text-muted-foreground uppercase">{product.brand}</p>
          <h3 className="mt-1 truncate text-2xl font-semibold">{product.name}</h3>
          <p className="mt-1 font-medium text-rose-deep">{formatRupiah(product.price)}</p>
        </div>
        <div>
          <p className="mb-1.5 text-xs text-muted-foreground">
            {shades.length > 0 ? `${shades.length} shade tersedia` : "Belum ada shade"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {shades.map((shade) => (
              <ShadeChip key={shade.id} shade={shade} highlight={shade.id === recommendedShadeId} />
            ))}
          </div>
        </div>
        <Button asChild className="mt-auto w-full">
          <Link to="/app/product/$productId" params={{ productId: product.id }}>
            Lihat Detail
          </Link>
        </Button>
      </div>
    </article>
  );
}
