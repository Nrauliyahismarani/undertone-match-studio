import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthLayout } from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { pageHead } from "@/lib/head";
import { register, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Daftar", "Buat akun BeautyMatch untuk menemukan shade makeup yang cocok."),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) void navigate({ to: user.role === "admin" ? "/admin" : "/app", replace: true });
  }, [user, navigate]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) return setError("Isi nama lengkap kamu.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Format email tidak valid.");
    if (password.length < 6) return setError("Kata sandi minimal 6 karakter.");

    const result = register(name, email, password);
    if (!result.ok) return setError(result.error);
    toast.success("Akun berhasil dibuat. Yuk isi profil kulitmu.");
    void navigate({ to: "/app/shade-finder" });
  };

  return (
    <AuthLayout title="Buat akun baru" subtitle="Daftar sebagai Client untuk mulai mencari shade.">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="name">Nama lengkap</Label>
          <Input
            id="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nama kamu"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nama@email.com"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Kata sandi</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Minimal 6 karakter"
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full">
          Daftar
        </Button>
      </form>
      <p className="mt-6 text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link to="/login" className="font-medium text-rose-deep underline-offset-4 hover:underline">
          Masuk
        </Link>
      </p>
    </AuthLayout>
  );
}
