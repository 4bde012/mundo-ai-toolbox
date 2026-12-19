import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// DATABASE_URL is required for database-backed features. A local placeholder
// keeps Next.js build-time route analysis from failing when it is not configured.
const databaseUrl =
  process.env.DATABASE_URL ?? "postgres://localhost:5432/mundo_ai_toolbox";

if (!process.env.DATABASE_URL) {
  console.warn(
    "DATABASE_URL is not configured; database-backed features will be unavailable."
  );
}

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

export const pool =
  globalForDb.__arenaNextJsPostgresqlPool ??
  new Pool({
    connectionString: databaseUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__arenaNextJsPostgresqlPool = pool;
}

export const db = drizzle(pool);
