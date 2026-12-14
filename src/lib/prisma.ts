import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const dbUrl = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;

  const adapter = new PrismaMariaDb(
    dbUrl
      ? {
          host: dbUrl.hostname,
          port: dbUrl.port ? Number(dbUrl.port) : 4000,
          user: decodeURIComponent(dbUrl.username),
          password: decodeURIComponent(dbUrl.password),
          database: dbUrl.pathname.replace(/^\//, ""),
          ssl: { rejectUnauthorized: true },
        }
      : {
          host: process.env.DB_HOST,
          port: Number(process.env.DB_PORT || 4000),
          user: process.env.DB_USER,
          password: process.env.DB_PASSWORD,
          database: process.env.DB_NAME,
          ssl: { rejectUnauthorized: true },
        }
  );

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}