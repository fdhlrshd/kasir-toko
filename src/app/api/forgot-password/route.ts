import { NextResponse } from "next/server";
import crypto from "crypto";
import { Resend } from "resend";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const normalizedEmail =
      typeof email === "string" ? email.toLowerCase().trim() : "";

    if (!normalizedEmail) {
      return NextResponse.json(
        { error: "Email wajib diisi" },
        { status: 400 }
      );
    }

    const genericSuccess = NextResponse.json({
      message: "Jika email terdaftar, tautan reset password telah dikirim.",
    });

    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return genericSuccess;
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    await prisma.passwordResetToken.deleteMany({
      where: { userId: user.id },
    });

    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt,
      },
    });

    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
    const resetUrl = `${baseUrl}/reset-password?token=${rawToken}`;

    const apiKey = process.env.RESEND_API_KEY;
    const fromAddress = process.env.RESEND_FROM;

    if (!apiKey) {
      console.log("\n[DEV RESET PASSWORD LINK] ->", resetUrl, "\n");
      return genericSuccess;
    }

    if (!fromAddress) {
      console.error("RESEND_FROM belum diatur di environment variable.");
      return NextResponse.json(
        { error: "Konfigurasi alamat pengirim email belum lengkap" },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [user.email],
      subject: "Reset Password - Kasir Toko",
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #0f172a;">
          <h2 style="margin-bottom: 8px;">Reset Password Kasir Toko</h2>
          <p>Kami menerima permintaan untuk mereset password akun <strong>Kasir Toko</strong> Anda.</p>
          <p style="margin: 20px 0;">
            <a
              href="${resetUrl}"
              style="display:inline-block;padding:10px 18px;background:#2563eb;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;"
            >
              Reset Password Sekarang
            </a>
          </p>
          <p style="font-size:12px;color:#64748b;">
            Tautan ini berlaku selama 30 menit. Jika Anda tidak merasa meminta reset password, abaikan email ini.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: error.message || "Gagal mengirim email reset password" },
        { status: 502 }
      );
    }

    return genericSuccess;
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses permintaan reset password" },
      { status: 500 }
    );
  }
}