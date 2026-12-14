import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const dbUrl = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : null;

  const host = dbUrl?.hostname || process.env.DB_HOST;
  const port = dbUrl?.port ? Number(dbUrl.port) : Number(process.env.DB_PORT || 3306);
  const user = dbUrl?.username ? decodeURIComponent(dbUrl.username) : process.env.DB_USER;
  const password = dbUrl?.password
    ? decodeURIComponent(dbUrl.password)
    : process.env.DB_PASSWORD;
  const database =
    (dbUrl?.pathname && dbUrl.pathname.replace(/^\//, "")) || process.env.DB_NAME;

  const useSsl =
    dbUrl?.searchParams.has("sslaccept") ||
    dbUrl?.searchParams.get("ssl") === "true" ||
    Boolean(host && host.includes("tidbcloud.com"));

  const adapter = new PrismaMariaDb({
    host,
    port,
    user,
    password,
    database,
    ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
  });

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}