"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Store,
  LayoutDashboard,
  ShoppingCart,
  Boxes,
  History,
  Settings,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Penjualan", href: "/penjualan", icon: ShoppingCart },
    { name: "Barang", href: "/barang", icon: Boxes },
    { name: "Riwayat", href: "/riwayat", icon: History },
    { name: "Pengaturan", href: "/pengaturan", icon: Settings },
  ];

  const namaToko = (session?.user as any)?.namaToko || "Kasir Toko";
  const inisial = namaToko.charAt(0).toUpperCase();

  return (
    <aside
      className={`hidden lg:flex bg-brand-primary text-text-white flex flex-col shrink-0 h-screen sticky top-0 transition-all duration-300 ease-in-out overflow-hidden ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Logo & Toggle */}
      <div
        className={`shrink-0 flex items-center p-4 pb-2 transition-all duration-300 ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        <div
          className={`flex items-center gap-3 overflow-hidden transition-all duration-300 ${
            isCollapsed ? "max-w-0 opacity-0" : "max-w-[200px] opacity-100"
          }`}
        >
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-text-white backdrop-blur-md shrink-0">
            <Store size={22} />
          </div>
          <span className="text-xl font-extrabold tracking-tight whitespace-nowrap">
            Kasir Toko
          </span>
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-text-white transition-all duration-200 active:scale-95 shrink-0"
          title={isCollapsed ? "Buka Sidebar" : "Tutup Sidebar"}
        >
          {isCollapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        </button>
      </div>

      {/* Label seksi menu */}
      <div
        className={`shrink-0 px-4 pt-4 pb-1.5 transition-all duration-300 ${
          isCollapsed ? "opacity-0 max-h-0 overflow-hidden" : "opacity-100"
        }`}
      >
        <span className="text-[10px] font-bold tracking-widest text-text-white/50 uppercase">
          Menu
        </span>
      </div>

      {/* Menu Navigasi */}
      <nav className="flex-1 min-h-0 overflow-y-auto px-4 flex flex-col gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              title={isCollapsed ? item.name : undefined}
              className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 group overflow-hidden ${
                isCollapsed ? "justify-center px-0" : "px-3.5"
              } ${
                isActive
                  ? "bg-white/20 text-text-white shadow-sm"
                  : "text-text-white/80 hover:bg-white/10 hover:text-text-white"
              }`}
            >
              <Icon size={18} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span
                className={`whitespace-nowrap transition-all duration-300 origin-left ${
                  isCollapsed
                    ? "max-w-0 opacity-0 -translate-x-2 pointer-events-none"
                    : "max-w-[150px] opacity-100 translate-x-0"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Kartu Akun — gabungan info toko + logout, 1 kesatuan */}
      <div className="shrink-0 p-3 border-t border-white/10">
        {!isCollapsed ? (
          <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white/10 transition-colors">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold shrink-0">
              {inisial}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <div className="text-xs font-bold text-text-white truncate">{namaToko}</div>
              <div className="text-[10px] text-text-white/60">Pemilik Toko</div>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              title="Keluar"
              className="p-1.5 rounded-lg text-text-white/70 hover:bg-white/15 hover:text-text-white transition-colors shrink-0"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold" title={namaToko}>
              {inisial}
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              title="Keluar"
              className="p-2 rounded-xl text-text-white/70 hover:bg-white/15 hover:text-text-white transition-colors"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}