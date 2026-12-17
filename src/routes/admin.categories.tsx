import { createFileRoute } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@/data/types";
import { pageHead } from "@/lib/head";
import {
  addCategory,
  deleteCategory,
  updateCategory,
  useAppState,
} from "@/store/beautymatch";

export const Route = createFileRoute("/admin/categories")({
  head: () => pageHead("Manajemen Kategori", "Kelola kategori produk di katalog."),
  component: CategoriesPage,
});

function CategoryForm({
  category,
  existingNames,
  onDone,
}: {
  category: Category | null;
  existingNames: string[];
  onDone: () => void;
}) {
  const [name, setName] = useState(category?.name ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return setError("Nama kategori wajib diisi.");
    if (existingNames.includes(cleanName.toLowerCase())) {
      return setError("Kategori dengan nama ini sudah ada.");
    }
    const input = { name: cleanName, description: description.trim() };
    if (category) {
      updateCategory(category.id, input);
      toast.success(`Kategori ${cleanName} diperbarui.`);
    } else {
      addCategory(input);
      toast.success(`Kategori ${cleanName} ditambahkan.`);
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="category-name">Nama kategori</Label>
        <Input id="category-name" value={name} onChange={(event) => setName(event.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="category-description">Deskripsi</Label>
        <Textarea
          id="category-description"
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
        <Button type="submit">{category ? "Simpan Perubahan" : "Simpan Kategori"}</Button>
      </DialogFooter>
    </form>
  );
}

function CategoriesPage() {
  const { categories, products } = useAppState();
  const [form, setForm] = useState<{ category: Category | null } | null>(null);
  const [deleting, setDeleting] = useState<Category | null>(null);

  const countFor = (id: string) => products.filter((product) => product.categoryId === id).length;

  return (
    <div>
      <PageHeader
        title="Manajemen Kategori"
        description={`${categories.length} kategori produk.`}
        action={
          <Button onClick={() => setForm({ category: null })}>
            <Plus />
            Tambah Kategori
          </Button>
        }
      />

      {categories.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="flex flex-col rounded-3xl border bg-card p-6 shadow-soft">
              <p className="text-xs tracking-widest text-muted-foreground uppercase">{category.id}</p>
              <h2 className="mt-1 text-2xl font-semibold">{category.name}</h2>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">
                {category.description || "Tanpa deskripsi."}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-blush px-3 py-1 text-sm">
                  {countFor(category.id)} produk
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Ubah kategori ${category.name}`}
                    onClick={() => setForm({ category })}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Hapus kategori ${category.name}`}
                    className="text-destructive hover:text-destructive"
                    onClick={() => {
                      if (countFor(category.id) > 0) {
                        toast.error(
                          `Kategori ${category.name} masih dipakai ${countFor(category.id)} produk. Pindahkan atau hapus produknya dulu.`,
                        );
                        return;
                      }
                      setDeleting(category);
                    }}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl border border-dashed bg-card p-10 text-center text-muted-foreground">
          Belum ada kategori.
        </p>
      )}

      <Dialog open={form !== null} onOpenChange={(open) => (open ? undefined : setForm(null))}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {form?.category ? "Ubah Kategori" : "Tambah Kategori"}
            </DialogTitle>
            <DialogDescription>Kategori dipakai untuk mengelompokkan produk.</DialogDescription>
          </DialogHeader>
          {form ? (
            <CategoryForm
              key={form.category?.id ?? "new"}
              category={form.category}
              existingNames={categories
                .filter((item) => item.id !== form.category?.id)
                .map((item) => item.name.toLowerCase())}
              onDone={() => setForm(null)}
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmDelete
        open={deleting !== null}
        title="Hapus kategori?"
        description={`Kategori ${deleting?.name ?? ""} akan dihapus.`}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) {
            if (deleteCategory(deleting.id)) toast.success(`Kategori ${deleting.name} dihapus.`);
            else toast.error("Kategori masih dipakai produk.");
          }
          setDeleting(null);
        }}
      />
    </div>
  );
}
