import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Belum login" }, { status: 401 });
  }
  const userId = (session.user as any).id;

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sevenDaysAgo = new Date(startOfToday);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

  const [totalBarang, stokMenipisHabis, penjualanBulanIni, transaksiHariIni, penjualan7Hari] = await Promise.all([
    prisma.barang.count({ where: { userId } }),
    prisma.barang.findMany({
      where: { userId },
      select: { stok: true, stokMin: true },
    }),
    prisma.penjualan.findMany({
      where: { userId, createdAt: { gte: startOfMonth } },
      include: { items: true },
    }),
    prisma.penjualan.count({
      where: { userId, createdAt: { gte: startOfToday } },
    }),
    prisma.penjualan.findMany({
      where: { userId, createdAt: { gte: sevenDaysAgo } },
      select: { totalHarga: true, createdAt: true },
    }),
  ]);

  const stokMenipis = stokMenipisHabis.filter(
    (b) => b.stok > 0 && b.stok <= (b.stokMin ?? 5)
  ).length;
  const stokHabis = stokMenipisHabis.filter((b) => b.stok === 0).length;

  const totalPenjualan = penjualanBulanIni.reduce((sum, p) => sum + p.totalHarga, 0);

  const totalPendapatan = penjualanBulanIni.reduce((sum, p) => {
    const modalTransaksi = p.items.reduce(
      (s, item) => s + (item.hargaModalSnapshot ?? 0) * item.qty,
      0
    );
    return sum + (p.totalHarga - modalTransaksi);
  }, 0);

  // Grafik 7 hari terakhir
  const dayBuckets: { label: string; total: number }[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(sevenDaysAgo);
    d.setDate(d.getDate() + i);
    dayBuckets.push({
      label: d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
      total: 0,
    });
  }
  for (const p of penjualan7Hari) {
    const label = new Date(p.createdAt).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
    const bucket = dayBuckets.find((b) => b.label === label);
    if (bucket) bucket.total += p.totalHarga;
  }

  // Top 5 barang terlaris (bulan ini, berdasar qty)
  const qtyPerBarang: Record<string, { nama: string; qty: number }> = {};
  for (const p of penjualanBulanIni) {
    for (const item of p.items) {
      if (!qtyPerBarang[item.barangId]) {
        qtyPerBarang[item.barangId] = { nama: item.namaBarangSnapshot, qty: 0 };
      }
      qtyPerBarang[item.barangId].qty += item.qty;
    }
  }
  const totalQty = Object.values(qtyPerBarang).reduce((s, v) => s + v.qty, 0);
  const palette = ["#2563EB", "#3B82F6", "#EF4444", "#F59E0B", "#10B981"];
  const topProducts = Object.values(qtyPerBarang)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5)
    .map((item, i) => ({
      name: item.nama,
      value: totalQty > 0 ? Math.round((item.qty / totalQty) * 100) : 0,
      color: palette[i % palette.length],
    }));

  return NextResponse.json({
    totalBarang,
    stokMenipis,
    stokHabis,
    totalPenjualan,
    transaksiHariIni,
    totalPendapatan,
    grafikPenjualan: dayBuckets.map((b) => ({ tanggal: b.label, total: b.total })),
    topProducts,
  });
}