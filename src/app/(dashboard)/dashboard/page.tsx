"use client";

import { useEffect, useState } from "react";
import { ShoppingBag, TrendingUp, ShoppingCart, DollarSign } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function formatRupiah(angka: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);
}

type DashboardData = {
  totalBarang: number;
  stokMenipis: number;
  stokHabis: number;
  totalPenjualan: number;
  transaksiHariIni: number;
  totalPendapatan: number;
  grafikPenjualan: { tanggal: string; total: number }[];
  topProducts: { name: string; value: number; color: string }[];
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/dashboard");
      const json = await res.json();
      setData(json);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !data) {
    return <p className="text-text-secondary text-sm">Memuat data dashboard...</p>;
  }

  const statCards = [
    {
      label: "Total Barang",
      value: String(data.totalBarang),
      subtitle:
        data.stokHabis > 0
          ? `${data.stokHabis} stok habis`
          : data.stokMenipis > 0
          ? `${data.stokMenipis} stok menipis`
          : "Stok aman",
      icon: ShoppingBag,
      iconBg: data.stokHabis > 0 ? "bg-danger/10" : data.stokMenipis > 0 ? "bg-warning/15" : "bg-brand-primary-pale",
      iconColor: data.stokHabis > 0 ? "text-danger" : data.stokMenipis > 0 ? "text-warning" : "text-brand-primary",
    },
    {
      label: "Total Penjualan",
      value: formatRupiah(data.totalPenjualan),
      subtitle: "Bulan ini",
      icon: TrendingUp,
      iconBg: "bg-success/10",
      iconColor: "text-success",
    },
    {
      label: "Transaksi Hari Ini",
      value: String(data.transaksiHariIni),
      subtitle: "Hari ini",
      icon: ShoppingCart,
      iconBg: "bg-accent-purple/10",
      iconColor: "text-accent-purple",
    },
    {
      label: "Total Pendapatan",
      value: formatRupiah(data.totalPendapatan),
      subtitle: "Keuntungan bulan ini",
      icon: DollarSign,
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
    },
  ];

  return (
    <div className="text-text-primary flex flex-col gap-4 sm:gap-6">
      {/* Judul — cuma tampil di mobile, di desktop identitasnya sudah di Header */}
      <div className="lg:hidden">
        <h1 className="text-xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-xs text-text-secondary mt-0.5">Ringkasan informasi toko Anda</p>
      </div>

      {/* 1. KARTU STATISTIK — geser horizontal & rata di mobile, grid 4 kolom di desktop */}
      <div className="flex gap-3 overflow-x-auto -mx-4 px-4 pb-1 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:mx-0 lg:px-0 lg:overflow-visible">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="min-w-[150px] shrink-0 snap-start lg:min-w-0 lg:shrink p-4 sm:p-5 rounded-2xl bg-background border border-border-light shadow-sm flex flex-col gap-2 sm:gap-3"
          >
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center`}>
              <card.icon size={20} />
            </div>
            <div>
              <span className="text-[11px] sm:text-xs font-semibold text-text-secondary block mb-1">
                {card.label}
              </span>
              <span className="text-lg sm:text-2xl font-bold text-text-primary block truncate">
                {card.value}
              </span>
              <span className="text-[10px] sm:text-xs text-text-muted">{card.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 2. GRAFIK */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        <div className="lg:col-span-7 bg-background border border-border-light rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col text-left">
          <h3 className="font-bold text-text-primary text-sm sm:text-base mb-3 sm:mb-4">
            Penjualan 7 Hari Terakhir
          </h3>

          <div className="w-full h-56 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.grafikPenjualan} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="tanggal" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748B" }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#64748B" }}
                  tickFormatter={(val) => `${val / 1000}K`}
                />
                <Tooltip
                  formatter={(value: any) => [formatRupiah(Number(value)), "Penjualan"]}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "12px",
                    borderColor: "#E2E8F0",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  dot={{ r: 3, fill: "#2563EB", strokeWidth: 2, stroke: "#ffffff" }}
                  activeDot={{ r: 6, fill: "#2563EB" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-background border border-border-light rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col text-left">
          <h3 className="font-bold text-text-primary text-sm sm:text-base mb-3 sm:mb-4">
            Barang Terlaris
          </h3>

          {data.topProducts.length === 0 ? (
            <div className="flex-1 flex items-center justify-center py-8">
              <p className="text-text-muted text-sm">Belum ada transaksi bulan ini.</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-40 h-40 sm:w-48 sm:h-48 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={data.topProducts} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={2} dataKey="value">
                      {data.topProducts.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val: any) => [`${val}%`, "Porsi"]}
                      contentStyle={{ backgroundColor: "#ffffff", borderRadius: "12px", borderColor: "#E2E8F0", fontSize: "12px" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-col gap-2.5 w-full text-xs">
                {data.topProducts.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 border border-white shadow-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-text-secondary truncate font-medium flex-1 min-w-0">
                      {item.name}
                    </span>
                    <span className="font-bold text-text-primary shrink-0 w-10 text-right">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}