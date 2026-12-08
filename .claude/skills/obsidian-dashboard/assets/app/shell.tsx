"use client";
// The menu, brand and signed-in user. A client file because the icons are components passed as props.
import { LayoutDashboard, Package, Settings } from "lucide-react";
import { AppFrame } from "@/components/AppFrame";

const NAV = [
  { href: "/", label: "Overview", Icon: LayoutDashboard },
  { href: "/orders", label: "Orders", Icon: Package },
  { href: "/settings", label: "Settings", Icon: Settings },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <AppFrame
      brand={{ name: "Acme Traders", mark: <span className="app-mark" aria-hidden="true">AT</span> }}
      nav={NAV}
      user={{ name: "Asha Mehta", initials: "AM", detail: "Owner", href: "/settings" }}
      badge="Demo data"
    >
      {children}
    </AppFrame>
  );
}
