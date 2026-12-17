import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { Heart, LayoutDashboard, ShoppingBag, Sparkles } from "lucide-react";

import { AppShell, type NavItem } from "@/components/AppShell";
import { getCurrentUser } from "@/store/beautymatch";

const NAV: NavItem[] = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/shade-finder", label: "Shade Finder", icon: Sparkles },
  { to: "/app/catalog", label: "Katalog Produk", icon: ShoppingBag },
  { to: "/app/favorites", label: "Favorit", icon: Heart },
];

// The session lives in the browser's localStorage, so this section renders in the browser only.
export const Route = createFileRoute("/app")({
  ssr: false,
  beforeLoad: () => {
    const user = getCurrentUser();
    if (!user) throw redirect({ to: "/login" });
    if (user.role !== "client") throw redirect({ to: "/admin" });
  },
  component: ClientLayout,
});

function ClientLayout() {
  return (
    <AppShell roleLabel="Client" items={NAV}>
      <Outlet />
    </AppShell>
  );
}
