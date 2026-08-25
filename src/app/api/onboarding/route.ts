  import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Belum login" }, { status: 401 });
  }

  const { namaPengguna, namaToko } = await req.json();

  if (!namaPengguna || !namaToko) {
    return NextResponse.json(
      { error: "Nama pengguna dan nama toko wajib diisi" },
      { status: 400 }
    );
  }

  await prisma.user.update({
    where: { id: (session.user as any).id },
    data: { namaPengguna, namaToko },
  });

  return NextResponse.json({ success: true });
}