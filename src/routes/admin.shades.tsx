import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/AppShell";
import { ConfirmDelete } from "@/components/ConfirmDelete";
import { ShadeSwatch } from "@/components/ShadeChip";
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
  SKIN_TONES,
  UNDERTONES,
  type Product,
  type Shade,
  type SkinTone,
  type Undertone,
} from "@/data/types";
import { pageHead } from "@/lib/head";
import { compactSearch, readString } from "@/lib/search";
import { addShade, deleteShade, updateShade, useAppState } from "@/store/beautymatch";

interface ShadeSearch {
  product?: string;
}

export const Route = createFileRoute("/admin/shades")({
  validateSearch: (search: Record<string, unknown>): ShadeSearch =>
    compactSearch({ product: readString(search, "product") }),
  head: () => pageHead("Manajemen Shade", "Tambah, ubah, dan hapus shade untuk setiap produk."),
  component: ShadesPage,
});

function ShadeForm({
  shade,
  products,
  defaultProductId,
  onDone,
}: {
  shade: Shade | null;
  products: Product[];
  defaultProductId: string;
  onDone: () => void;
}) {
  const [name, setName] = useState(shade?.name ?? "");
  const [productId, setProductId] = useState(shade?.productId ?? defaultProductId);
  const [skinTone, setSkinTone] = useState<SkinTone | "">(shade?.skinTone ?? "");
  const [undertone, setUndertone] = useState<Undertone | "">(shade?.undertone ?? "");
  const [description, setDescription] = useState(shade?.description ?? "");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return setError("Nama shade wajib diisi.");
    if (!productId) return setError("Pilih produk untuk shade ini.");
    if (!skinTone) return setError("Pilih skin tone.");
    if (!undertone) return setError("Pilih undertone.");

    const input = {
      name: name.trim(),
      productId,
      skinTone,
      undertone,
      description: description.trim(),
    };
    if (shade) {
      updateShade(shade.id, input);
      toast.success(`Shade ${input.name} diperbarui.`);
    } else {
      addShade(input);
      toast.success(`Shade ${input.name} ditambahkan.`);
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="shade-name">Nama shade</Label>
          <Input id="shade-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="shade-product">Produk</Label>
          <Select value={productId} onValueChange={setProductId}>
            <SelectTrigger id="shade-product">
              <SelectValue placeholder="Pilih produk" />
            </SelectTrigger>
            <SelectContent>
              {products.map((product) => (
                <SelectItem key={product.id} value={product.id}>
                  {product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="shade-tone">Skin tone</Label>
          <Select value={skinTone} onValueChange={(value) => setSkinTone(value as SkinTone)}>
            <SelectTrigger id="shade-tone">
              <SelectValue placeholder="Pilih skin tone" />
            </SelectTrigger>
            <SelectContent>
              {SKIN_TONES.map((tone) => (
                <SelectItem key={tone} value={tone}>
                  {tone}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="shade-undertone">Undertone</Label>
          <Select value={undertone} onValueChange={(value) => setUndertone(value as Undertone)}>
            <SelectTrigger id="shade-undertone">
              <SelectValue placeholder="Pilih undertone" />
            </SelectTrigger>
            <SelectContent>
              {UNDERTONES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="shade-description">Deskripsi shade</Label>
        <Textarea
          id="shade-description"
          rows={3}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone}>
          Batal
        </Button>
        <Button type="submit">{shade ? "Simpan Perubahan" : "Simpan Shade"}</Button>
      </DialogFooter>
    </form>
  );
}

function ShadesPage() {
  const { products, shades } = useAppState();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [form, setForm] = useState<{ shade: Shade | null } | null>(null);
  const [deleting, setDeleting] = useState<Shade | null>(null);

  const filtered = shades.filter((shade) => !search.product || shade.productId === search.product);
  const productName = (id: string) =>
    products.find((product) => product.id === id)?.name ?? "Produk dihapus";

  return (
    <div>
      <PageHeader
        title="Manajemen Shade"
        description={`${filtered.length} dari ${shades.length} shade ditampilkan.`}
        action={
          <Button onClick={() => setForm({ shade: null })} disabled={products.length === 0}>
            <Plus />
            Tambah Shade
          </Button>
        }
      />

      <div className="mb-4 sm:max-w-xs">
        <Select
          value={search.product ?? "all"}
          onValueChange={(value) =>
            void navigate({
              to: ".",
              replace: true,
              search: () => compactSearch({ product: value === "all" ? "" : value }),
            })
          }
        >
          <SelectTrigger aria-label="Filter produk" className="bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua produk</SelectItem>
            {products.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="overflow-hidden rounded-3xl border bg-card shadow-soft">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nama Shade</TableHead>
              <TableHead>Nama Produk</TableHead>
              <TableHead>Skin Tone</TableHead>
              <TableHead>Undertone</TableHead>
              <TableHead>Deskripsi Shade</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((shade) => (
              <TableRow key={shade.id}>
                <TableCell className="font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-2">
                    <ShadeSwatch shade={shade} />
                    {shade.name}
                  </span>
                </TableCell>
                <TableCell className="whitespace-nowrap">{productName(shade.productId)}</TableCell>
                <TableCell>{shade.skinTone}</TableCell>
                <TableCell>{shade.undertone}</TableCell>
                <TableCell className="min-w-56 text-muted-foreground">{shade.description}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Ubah shade ${shade.name}`}
                      onClick={() => setForm({ shade })}
                    >
                      <Pencil />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Hapus shade ${shade.name}`}
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleting(shade)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  Belum ada shade.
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
              {form?.shade ? "Ubah Shade" : "Tambah Shade"}
            </DialogTitle>
            <DialogDescription>
              Skin tone dan undertone dipakai untuk mencocokkan shade dengan profil pengguna.
            </DialogDescription>
          </DialogHeader>
          {form ? (
            <ShadeForm
              key={form.shade?.id ?? "new"}
              shade={form.shade}
              products={products}
              defaultProductId={search.product ?? ""}
              onDone={() => setForm(null)}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDelete
        open={deleting !== null}
        title="Hapus shade?"
        description={`Shade ${deleting?.name ?? ""} akan dihapus dari ${deleting ? productName(deleting.productId) : "produk"}.`}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            deleteShade(deleting.id);
            toast.success(`Shade ${deleting.name} dihapus.`);
          }
          setDeleting(null);
        }}
      />
    </div>
  );
}
