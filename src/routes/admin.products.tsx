import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/AppShell";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_IMAGE_KEY,
  isImageUrl,
  PRODUCT_IMAGES,
  resolveProductImage,
} from "@/data/product-images";
import type { Category, Product } from "@/data/types";
import { formatRupiah } from "@/lib/format";
import { pageHead } from "@/lib/head";
import { compactSearch, readString } from "@/lib/search";
import { cn } from "@/lib/utils";
import {
  addProduct,
  deleteProduct,
  updateProduct,
  useAppState,
} from "@/store/beautymatch";

interface ProductSearch {
  q?: string;
  category?: string;
}

export const Route = createFileRoute("/admin/products")({
  validateSearch: (search: Record<string, unknown>): ProductSearch =>
    compactSearch({ q: readString(search, "q"), category: readString(search, "category") }),
  head: () => pageHead("Manajemen Produk", "Tambah, ubah, dan hapus produk di katalog."),
  component: ProductsPage,
});

function ProductForm({
  product,
  categories,
  onDone,
}: {
  product: Product | null;
  categories: Category[];
  onDone: () => void;
}) {
  const [name, setName] = useState(product?.name ?? "");
  const [brand, setBrand] = useState(product?.brand ?? "");
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [description, setDescription] = useState(product?.description ?? "");
  const startsWithUrl = product ? isImageUrl(product.image) : false;
  const [imageKey, setImageKey] = useState(
    product && !startsWithUrl ? product.image : DEFAULT_IMAGE_KEY,
  );
  const [imageUrl, setImageUrl] = useState(product && startsWithUrl ? product.image : "");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const priceValue = Number(price);
    if (!name.trim()) return setError("Nama produk wajib diisi.");
    if (!brand.trim()) return setError("Brand wajib diisi.");
    if (!categoryId) return setError("Pilih kategori produk.");
    if (!Number.isFinite(priceValue) || priceValue <= 0) return setError("Harga harus lebih dari 0.");
    const url = imageUrl.trim();
    if (url && !isImageUrl(url)) return setError("URL gambar harus diawali http:// atau https://.");

    const input = {
      name: name.trim(),
      brand: brand.trim(),
      categoryId,
      price: Math.round(priceValue),
      description: description.trim(),
      image: url || imageKey,
    };
    if (product) {
      updateProduct(product.id, input);
      toast.success(`${input.name} diperbarui.`);
    } else {
      addProduct(input);
      toast.success(`${input.name} ditambahkan.`);
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="product-name">Nama produk</Label>
          <Input id="product-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="product-brand">Brand</Label>
          <Input id="product-brand" value={brand} onChange={(event) => setBrand(event.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="product-category">Kategori</Label>
          <Select value={categoryId} onValueChange={setCategoryId}>
            <SelectTrigger id="product-category">
              <SelectValue placeholder="Pilih kategori" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="product-price">Harga (Rp)</Label>
          <Input
            id="product-price"
            type="number"
            min={0}
            inputMode="numeric"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="product-description">Deskripsi</Label>
        <Textarea
          id="product-description"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Gambar produk</legend>
        <div className="grid grid-cols-6 gap-2">
          {PRODUCT_IMAGES.map((image) => (
            <button
              key={image.key}
              type="button"
              aria-label={image.label}
              aria-pressed={!imageUrl.trim() && imageKey === image.key}
              onClick={() => {
                setImageKey(image.key);
                setImageUrl("");
              }}
              className={cn(
                "cursor-pointer overflow-hidden rounded-xl border-2 border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                !imageUrl.trim() && imageKey === image.key && "border-rose",
              )}
            >
              <img src={image.url} alt="" width={800} height={800} className="aspect-square object-cover" />
            </button>
          ))}
        </div>
        <Input
          aria-label="URL gambar"
          placeholder="Atau tempel URL gambar (https://...)"
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
        />
      </fieldset>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Batal
        </Button>
        <Button type="submit">{product ? "Simpan Perubahan" : "Simpan Produk"}</Button>
      </DialogFooter>
    </form>
  );
}

function ProductsPage() {
  const { products, categories, shades } = useAppState();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState(search.q ?? "");
  const [form, setForm] = useState<{ product: Product | null } | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const setSearch = (patch: Partial<Record<keyof ProductSearch, string>>) =>
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => compactSearch({ ...prev, ...patch }),
    });

  const term = query.trim().toLowerCase();
  const filtered = products.filter(
    (product) =>
      (!term ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term)) &&
      (!search.category || product.categoryId === search.category),
  );

  return (
    <div>
      <PageHeader
        title="Manajemen Produk"
        description={`${filtered.length} dari ${products.length} produk ditampilkan.`}
        action={
          <Button onClick={() => setForm({ product: null })}>
            <Plus />
            Tambah Produk
          </Button>
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Cari produk"
            placeholder="Cari nama produk atau brand"
            className="bg-card pl-9"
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
          <SelectTrigger aria-label="Filter kategori" className="bg-card">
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
      </div>

      <div className="overflow-hidden rounded-3xl border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-20">Gambar</TableHead>
              <TableHead>Nama Produk</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Harga</TableHead>
              <TableHead className="text-right">Total Shade</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <img
                    src={resolveProductImage(product.image)}
                    alt=""
                    width={800}
                    height={800}
                    loading="lazy"
                    className="size-12 rounded-xl bg-muted object-cover"
                  />
                </TableCell>
                <TableCell className="font-medium whitespace-nowrap">{product.name}</TableCell>
                <TableCell className="whitespace-nowrap">{product.brand}</TableCell>
                <TableCell className="whitespace-nowrap">
                  {categories.find((item) => item.id === product.categoryId)?.name ?? "Tanpa kategori"}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap">
                  {formatRupiah(product.price)}
                </TableCell>
                <TableCell className="text-right">
                  {shades.filter((shade) => shade.productId === product.id).length}
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Ubah ${product.name}`}
                      onClick={() => setForm({ product })}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Hapus ${product.name}`}
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleting(product)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                  Tidak ada produk yang sesuai.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </div>

      <Dialog open={form !== null} onOpenChange={(open) => (open ? undefined : setForm(null))}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {form?.product ? "Ubah Produk" : "Tambah Produk"}
            </DialogTitle>
            <DialogDescription>Lengkapi informasi produk di bawah ini.</DialogDescription>
          </DialogHeader>
          {form ? (
            <ProductForm
              key={form.product?.id ?? "new"}
              product={form.product}
              categories={categories}
              onDone={() => setForm(null)}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDelete
        open={deleting !== null}
        title="Hapus produk?"
        description={`${deleting?.name ?? "Produk"} beserta semua shade dan favoritnya akan dihapus.`}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteProduct(deleting.id);
            toast.success(`${deleting.name} dihapus.`);
          }
          setDeleting(null);
        }}
      />
    </div>
  );
}
