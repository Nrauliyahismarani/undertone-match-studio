import { createFileRoute, Link } from "@tanstack/react-router";
import { SearchX, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/AppShell";
import { EmptyState } from "@/components/EmptyState";
import { ShadeSwatch } from "@/components/ShadeChip";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/data/product-images";
import {
  SKIN_TONES,
  SKIN_TYPES,
  SKIN_TYPE_LABELS,
  UNDERTONES,
  type SkinTone,
  type SkinType,
  type Undertone,
} from "@/data/types";
import { formatRupiah, shadeColor } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { recommendShades } from "@/lib/recommend";
import { cn } from "@/lib/utils";
import { saveProfile, useAppState, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/app/shade-finder")({
  head: () =>
    pageHead("Shade Finder", "Isi profil warna kulit dan temukan shade yang cocok di katalog."),
  component: ShadeFinderPage,
});

const UNDERTONE_HINTS: Record<Undertone, string> = {
  Warm: "Rona kekuningan atau keemasan",
  Cool: "Rona kemerahan atau pink",
  Neutral: "Seimbang di antara keduanya",
};

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border bg-background px-3 py-3 text-sm transition-colors hover:border-rose focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
        selected && "border-rose bg-blush font-medium",
      )}
    >
      {children}
    </button>
  );
}

function ShadeFinderPage() {
  const { products, shades, profiles } = useAppState();
  const user = useCurrentUser();
  const saved = profiles.find((item) => item.userId === user?.id);

  const [skinTone, setSkinTone] = useState<SkinTone | null>(saved?.skinTone ?? null);
  const [undertone, setUndertone] = useState<Undertone | null>(saved?.undertone ?? null);
  const [skinType, setSkinType] = useState<SkinType | null>(saved?.skinType ?? null);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<{ skinTone: SkinTone; undertone: Undertone } | null>(
    saved ? { skinTone: saved.skinTone, undertone: saved.undertone } : null,
  );

  if (!user) return null;

  const results = submitted
    ? recommendShades(products, shades, submitted.skinTone, submitted.undertone)
    : [];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!skinTone || !undertone) {
      setError("Pilih skin tone dan undertone terlebih dahulu.");
      return;
    }
    setError("");
    saveProfile({ userId: user.id, skinTone, undertone, skinType });
    setSubmitted({ skinTone, undertone });
    toast.success("Profil kulit tersimpan.");
  };

  return (
    <div>
      <PageHeader
        title="Beauty Profile & Shade Finder"
        description="Ceritakan warna kulitmu, lalu kami cocokkan dengan shade di katalog."
      />

      <div className="grid gap-8 xl:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <form
          onSubmit={handleSubmit}
          className="space-y-7 self-start rounded-3xl border bg-card p-6 shadow-soft"
        >
          <fieldset>
            <legend className="font-display text-2xl font-semibold">Skin tone</legend>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SKIN_TONES.map((tone) => (
                <OptionButton key={tone} selected={skinTone === tone} onClick={() => setSkinTone(tone)}>
                  <span
                    aria-hidden="true"
                    className="size-9 rounded-full border"
                    style={{ backgroundColor: shadeColor(tone, undertone ?? "Neutral") }}
                  />
                  {tone}
                </OptionButton>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-2xl font-semibold">Undertone</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {UNDERTONES.map((item) => (
                <OptionButton key={item} selected={undertone === item} onClick={() => setUndertone(item)}>
                  <span>{item}</span>
                  <span className="text-center text-xs font-normal text-muted-foreground">
                    {UNDERTONE_HINTS[item]}
                  </span>
                </OptionButton>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-display text-2xl font-semibold">
              Jenis kulit <span className="font-sans text-sm font-normal text-muted-foreground">(opsional)</span>
            </legend>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SKIN_TYPES.map((item) => (
                <OptionButton
                  key={item}
                  selected={skinType === item}
                  onClick={() => setSkinType(skinType === item ? null : item)}
                >
                  {SKIN_TYPE_LABELS[item]}
                </OptionButton>
              ))}
            </div>
          </fieldset>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <Button type="submit" size="lg" className="w-full">
            <Sparkles />
            Temukan Shade Saya
          </Button>
        </form>

        <section aria-labelledby="result-title" aria-live="polite">
          <h2 id="result-title" className="text-3xl font-semibold">
            Hasil rekomendasi
          </h2>
          {submitted ? (
            <p className="mt-1 mb-5 text-muted-foreground">
              Untuk kulit {submitted.skinTone} dengan undertone {submitted.undertone}:{" "}
              {results.length} shade cocok.
            </p>
          ) : (
            <p className="mt-1 mb-5 text-muted-foreground">
              Isi formulir lalu tekan tombol Temukan Shade Saya.
            </p>
          )}

          {submitted && results.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Belum ada shade yang cocok"
              text={`Belum ada shade di katalog untuk kulit ${submitted.skinTone} dengan undertone ${submitted.undertone}. Coba kombinasi lain atau lihat katalog.`}
              action={
                <Button asChild variant="outline">
                  <Link to="/app/catalog">Lihat Katalog</Link>
                </Button>
              }
            />
          ) : null}

          <ul className="space-y-4">
            {results.map(({ product, shade }) => (
              <li
                key={shade.id}
                data-testid="recommendation"
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-3xl border bg-card p-4 shadow-soft"
              >
                <img
                  src={resolveProductImage(product.image)}
                  alt={`${product.name} dari ${product.brand}`}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="size-24 rounded-2xl bg-muted object-cover sm:size-32"
                />
                <div className="flex min-w-0 flex-col">
                  <p className="text-xs tracking-widest text-muted-foreground uppercase">
                    {product.brand}
                  </p>
                  <h3 className="truncate text-2xl font-semibold">{product.name}</h3>
                  <p className="mt-1 flex items-center gap-2 text-sm">
                    <ShadeSwatch shade={shade} />
                    <span>
                      Shade rekomendasi: <strong className="font-medium">{shade.name}</strong>
                    </span>
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                    <span className="font-medium text-rose-deep">{formatRupiah(product.price)}</span>
                    <Button asChild size="sm" variant="outline">
                      <Link to="/app/product/$productId" params={{ productId: product.id }}>
                        Lihat Detail
                      </Link>
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
