"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, ShoppingCart, Boxes, History, LogOut } from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Penjualan", href: "/penjualan", icon: ShoppingCart },
  { name: "Barang", href: "/barang", icon: Boxes },
  { name: "Riwayat", href: "/riwayat", icon: History },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border-light shadow-[0_-2px_10px_rgba(0,0,0,0.05)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 py-2.5 relative"
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-brand-primary" />
              )}
              <Icon
                size={19}
                className={isActive ? "text-brand-primary" : "text-text-muted"}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-[9.5px] font-semibold ${isActive ? "text-brand-primary" : "text-text-muted"}`}>
                {item.name}
              </span>
            </Link>
          );
        })}

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex flex-col items-center justify-center gap-1 py-2.5"
        >
          <LogOut size={19} className="text-danger" />
          <span className="text-[9.5px] font-semibold text-danger">Logout</span>
        </button>
      </div>
    </nav>
  );
}