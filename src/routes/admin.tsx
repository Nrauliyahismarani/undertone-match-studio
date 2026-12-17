import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { LayoutDashboard, Package, Palette, Tags } from "lucide-react";

import { AppShell, type NavItem } from "@/components/AppShell";
import { getCurrentUser } from "@/store/beautymatch";

const NAV: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Produk", icon: Package },
  { to: "/admin/shades", label: "Shade", icon: Palette },
  { to: "/admin/categories", label: "Kategori", icon: Tags },
];

// The session lives in the browser's localStorage, so this section renders in the browser only.
export const Route = createFileRoute("/admin")({
  ssr: false,
  beforeLoad: () => {
    const user = getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    if (user.role !== "admin") throw redirect({ to: "/app" });
  },
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <AppShell roleLabel="Admin" items={NAV}>
      <Outlet />
    </AppShell>
  );
}
