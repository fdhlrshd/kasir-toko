import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

type ErrorWithDetails = Error & {
  code?: unknown;
  errno?: unknown;
  sqlState?: unknown;
  sqlMessage?: unknown;
  clientVersion?: unknown;
  meta?: unknown;
  cause?: unknown;
};

/**
 * Logging sementara untuk menelusuri error koneksi Prisma + driver mariadb.
 * Error asli dari driver biasanya tersembunyi di
 * error.meta.driverAdapterError.cause.cause.
 */
function serializeError(error: unknown, depth = 0): unknown {
  if (depth > 4) {
    return "[max depth reached]";
  }

  if (error instanceof Error) {
    const err = error as ErrorWithDetails;

    return {
      name: err.name,
      message: err.message,
      code: err.code,
      errno: err.errno,
      sqlState: err.sqlState,
      sqlMessage: err.sqlMessage,
      clientVersion: err.clientVersion,
      meta: err.meta,
      cause:
        err.cause === undefined
          ? undefined
          : serializeError(err.cause, depth + 1),
      stack: err.stack,
    };
  }

  if (typeof error === "object" && error !== null) {
    return error;
  }

  return String(error);
}

function stringifyError(error: unknown): string {
  try {
    return JSON.stringify(
      serializeError(error),
      (_key, value) => (typeof value === "bigint" ? value.toString() : value),
      2
    );
  } catch {
    return String(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi" },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email sudah terdaftar, gunakan email lain" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: { email, passwordHash },
    });

    return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
  } catch (error) {
    console.error(
      "[api/register] Prisma/database error (detail):",
      stringifyError(error)
    );
    console.error("[api/register] Prisma/database error (raw):", error);

    return NextResponse.json(
      { error: "Terjadi kesalahan saat mendaftar" },
      { status: 500 }
    );
  }
}
