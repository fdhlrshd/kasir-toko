import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPassword, verifyPassword } from "@/lib/password";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Belum login" }, { status: 401 });
  }

  const { passwordLama, passwordBaru } = await req.json();

  if (!passwordLama || !passwordBaru) {
    return NextResponse.json({ error: "Semua field wajib diisi" }, { status: 400 });
  }
  if (passwordBaru.length < 6) {
    return NextResponse.json({ error: "Password baru minimal 6 karakter" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { id: (session.user as any).id } });
  if (!user || !user.passwordHash) {
    return NextResponse.json({ error: "Pengguna tidak ditemukan atau tidak menggunakan password" }, { status: 404 });
  }

  const valid = await verifyPassword(passwordLama, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Password lama salah" }, { status: 400 });
  }

  const newHash = await hashPassword(passwordBaru);
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: newHash } });

  return NextResponse.json({ success: true });
}