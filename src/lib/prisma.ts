import { PrismaClient } from "@/generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Gunakan tipe config dari adapter itu sendiri. Paket adapter mem-pin versi
// mariadb internalnya, sehingga tipe dari `mariadb` di root bisa berbeda.
type AdapterPoolConfig = Exclude<
  ConstructorParameters<typeof PrismaMariaDb>[0],
  string
>;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const DEFAULT_PORT = 4000;
const DEFAULT_CONNECTION_LIMIT = 5;
const DEFAULT_ACQUIRE_TIMEOUT_MS = 10_000;
const DEFAULT_CONNECT_TIMEOUT_MS = 5_000;
const DEFAULT_IDLE_TIMEOUT_SECONDS = 300;

function stripWrappingQuotes(value: string): string {
  const trimmed = value.trim();
  const first = trimmed.at(0);
  const last = trimmed.at(-1);

  if (
    trimmed.length >= 2 &&
    (first === '"' || first === "'") &&
    first === last
  ) {
    return trimmed.slice(1, -1);
  }

  return trimmed;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function toPositiveInt(
  value: string | null | undefined,
  fallback: number
): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

function resolveSsl(
  host: string,
  params: URLSearchParams
): AdapterPoolConfig["ssl"] {
  const isTiDbCloud = /(^|\.)tidbcloud\.com$/i.test(host);
  const sslAccept = params.get("sslaccept")?.toLowerCase();
  const sslParam = params.get("ssl")?.toLowerCase();

  const explicitlyEnabled =
    sslParam === "true" ||
    sslParam === "1" ||
    sslParam === "on" ||
    sslAccept === "strict" ||
    sslAccept === "accept" ||
    sslAccept === "no-verify";

  const explicitlyDisabled =
    sslParam === "false" ||
    sslParam === "0" ||
    sslParam === "off" ||
    sslAccept === "disabled" ||
    sslAccept === "false" ||
    sslAccept === "off";

  // TiDB Cloud mewajibkan TLS; host lain hanya memakai TLS bila diminta.
  if (!isTiDbCloud && !explicitlyEnabled) {
    return undefined;
  }

  if (!isTiDbCloud && explicitlyDisabled) {
    return undefined;
  }

  const ca = process.env.DB_SSL_CA?.replace(/\\n/g, "\n");
  const skipVerification =
    sslAccept === "accept" ||
    sslAccept === "no-verify" ||
    sslAccept === "noverify";

  return {
    rejectUnauthorized: !skipVerification,
    minVersion: "TLSv1.2",
    ...(ca ? { ca } : {}),
  };
}

function buildPoolConfig(): AdapterPoolConfig {
  const rawUrl = process.env.DATABASE_URL
    ? stripWrappingQuotes(process.env.DATABASE_URL)
    : "";

  if (!rawUrl) {
    const host = process.env.DB_HOST?.trim();

    if (!host) {
      throw new Error(
        "[prisma] DATABASE_URL belum diset. Isi DATABASE_URL (mysql://user:password@host:port/database) atau DB_HOST/DB_PORT/DB_USER/DB_PASSWORD/DB_NAME."
      );
    }

    return {
      host,
      port: toPositiveInt(process.env.DB_PORT, DEFAULT_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: resolveSsl(host, new URLSearchParams()),
      connectionLimit: toPositiveInt(
        process.env.DB_CONNECTION_LIMIT,
        DEFAULT_CONNECTION_LIMIT
      ),
      acquireTimeout: DEFAULT_ACQUIRE_TIMEOUT_MS,
      connectTimeout: DEFAULT_CONNECT_TIMEOUT_MS,
      idleTimeout: DEFAULT_IDLE_TIMEOUT_SECONDS,
      minimumIdle: 1,
    };
  }

  let url: URL;

  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error(
      "[prisma] DATABASE_URL tidak valid. Gunakan format mysql://user:password@host:port/database"
    );
  }

  const params = url.searchParams;
  const host = url.hostname;

  // Prisma v6 memakai satuan detik untuk pool_timeout/connect_timeout.
  // Driver mariadb memakai milidetik. Parameter native (acquireTimeout/
  // connectTimeout) tetap dihormati dalam milidetik.
  const acquireTimeout = params.has("acquireTimeout")
    ? toPositiveInt(params.get("acquireTimeout"), DEFAULT_ACQUIRE_TIMEOUT_MS)
    : toPositiveInt(params.get("pool_timeout"), DEFAULT_ACQUIRE_TIMEOUT_MS / 1000) *
      1000;

  const connectTimeout = params.has("connectTimeout")
    ? toPositiveInt(params.get("connectTimeout"), DEFAULT_CONNECT_TIMEOUT_MS)
    : toPositiveInt(params.get("connect_timeout"), DEFAULT_CONNECT_TIMEOUT_MS / 1000) *
      1000;

  return {
    host,
    port: toPositiveInt(url.port, DEFAULT_PORT),
    user: safeDecode(url.username),
    password: safeDecode(url.password),
    database: safeDecode(url.pathname.replace(/^\//, "")) || undefined,
    ssl: resolveSsl(host, params),
    connectionLimit: toPositiveInt(
      params.get("connection_limit") ??
        params.get("connectionLimit") ??
        process.env.DB_CONNECTION_LIMIT,
      DEFAULT_CONNECTION_LIMIT
    ),
    acquireTimeout,
    connectTimeout,
    idleTimeout: toPositiveInt(
      params.get("max_idle_connection_lifetime") ??
        params.get("idleTimeout"),
      DEFAULT_IDLE_TIMEOUT_SECONDS
    ),
    minimumIdle: 1,
  };
}

function createPrismaClient() {
  const config = buildPoolConfig();

  if (process.env.NODE_ENV === "production") {
    // Jangan pernah log user/password. Hanya target dan parameter pool.
    console.info("[prisma] mariadb pool config", {
      host: config.host,
      port: config.port,
      database: config.database,
      connectionLimit: config.connectionLimit,
      acquireTimeout: config.acquireTimeout,
      connectTimeout: config.connectTimeout,
      idleTimeout: config.idleTimeout,
      minimumIdle: config.minimumIdle,
      ssl: Boolean(config.ssl),
    });
  }

  const adapter = new PrismaMariaDb(config);

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

// Simpan singleton di semua environment agar warm instance Vercel dan HMR
// tidak membuat pool baru (yang bisa menghabiskan koneksi TiDB Cloud).
globalForPrisma.prisma = prisma;
