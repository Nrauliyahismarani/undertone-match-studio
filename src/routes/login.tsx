import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { AuthLayout } from "@/components/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DEMO_ACCOUNTS } from "@/data/seed";
import { pageHead } from "@/lib/head";
import { login, useCurrentUser } from "@/store/beautymatch";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Masuk", "Masuk ke BeautyMatch sebagai Admin atau Client."),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) void navigate({ to: user.role === "admin" ? "/admin" : "/app", replace: true });
  }, [user, navigate]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const signedIn = login(email, password);
    if (!signedIn) {
      setError("Email atau kata sandi salah.");
      return;
    }
    toast.success(`Selamat datang, ${signedIn.name}.`);
    void navigate({ to: signedIn.role === "admin" ? "/admin" : "/app" });
  };

  const fillDemo = (role: keyof typeof DEMO_ACCOUNTS) => {
    setEmail(DEMO_ACCOUNTS[role].email);
    setPassword(DEMO_ACCOUNTS[role].password);
    setError("");
  };

  return (
    <AuthLayout title="Selamat datang kembali" subtitle="Masuk untuk melanjutkan ke dashboard kamu.">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="nama@email.com"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Kata sandi</Label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <Button type="submit" size="lg" className="w-full">
          Masuk
        </Button>
      </form>

      <div className="mt-6 rounded-2xl border bg-card p-4">
        <p className="text-sm font-medium">Akun demo</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Pilih salah satu untuk mengisi formulir secara otomatis.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Button type="button" variant="outline" onClick={() => fillDemo("admin")}>
            Isi akun Admin
          </Button>
          <Button type="button" variant="outline" onClick={() => fillDemo("client")}>
            Isi akun Client
          </Button>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Belum punya akun?{" "}
        <Link to="/register" className="font-medium text-rose-deep underline-offset-4 hover:underline">
          Daftar sekarang
        </Link>
      </p>
    </AuthLayout>
  );
}
