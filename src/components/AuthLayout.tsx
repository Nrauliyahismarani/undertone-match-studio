import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import heroSwatches from "@/assets/shade-swatches.webp";
import { Logo } from "@/components/Logo";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <Link to="/" aria-label="BeautyMatch, ke beranda">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden p-6 lg:block">
        <img
          src={heroSwatches}
          alt="Deretan swatch foundation dari warna paling terang hingga paling gelap"
          width={960}
          height={1200}
          fetchPriority="high"
          className="size-full rounded-[2rem] object-cover"
        />
      </div>
    </div>
  );
}
