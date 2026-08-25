import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Belum login" }, { status: 401 });
  }

  const { namaPengguna, namaToko } = await req.json();

  if (!namaPengguna && !namaToko) {
    return NextResponse.json(
      { error: "Tidak ada data yang diubah" },
      { status: 400 }
    );
  }

  const updateData: { namaPengguna?: string; namaToko?: string } = {};

  if (namaPengguna && namaPengguna.trim() !== "") {
    updateData.namaPengguna = namaPengguna.trim();
  }

  if (namaToko && namaToko.trim() !== "") {
    updateData.namaToko = namaToko.trim();
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: (session.user as any).id },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      message: "Berhasil memperbarui profil",
      data: {
        namaPengguna: updatedUser.namaPengguna,
        namaToko: updatedUser.namaToko,
      },
    });
  } catch (error) {
    console.error("Gagal update profil:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui data di database" },
      { status: 500 }
    );
  }
}