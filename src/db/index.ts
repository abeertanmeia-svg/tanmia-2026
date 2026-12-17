import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
};

/** عميل بديل لما DATABASE_URL مش مضبوط: أي استعلام يرمي خطأ واضح بدل ما يقع الاستيراد. */
const missingClient = {
  query: () => {
    throw new Error("DATABASE_URL is required");
  },
  connect: () => {
    throw new Error("DATABASE_URL is required");
  },
  end: () => Promise.resolve(),
} as unknown as Pool;

/**
 * الاتصال بيتفتح عند أول استعلام، مش وقت الاستيراد — عشان البناء والتشغيل
 * يشتغلوا من غير DATABASE_URL، والمحتوى المدمج يظهر لو القاعدة مش متاحة.
 */
export function getPool(): Pool {
  const existing = globalForDb.__arenaNextJsPostgresqlPool;
  if (existing) return existing;
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  const created = new Pool({ connectionString: databaseUrl });
  if (process.env.NODE_ENV !== "production") {
    globalForDb.__arenaNextJsPostgresqlPool = created;
  }
  return created;
}

function read(target: Record<string | symbol, unknown>, prop: string | symbol): unknown {
  const value = target[prop];
  return typeof value === "function" ? (value as (...a: unknown[]) => unknown).bind(target) : value;
}

export const pool: Pool = new Proxy({} as Pool, {
  get(_target, prop) {
    if (!process.env.DATABASE_URL) {
      return read(missingClient as unknown as Record<string | symbol, unknown>, prop);
    }
    return read(getPool() as unknown as Record<string | symbol, unknown>, prop);
  },
  set(_target, prop, value) {
    if (process.env.DATABASE_URL) {
      (getPool() as unknown as Record<string | symbol, unknown>)[prop] = value;
    }
    return true;
  },
});

export const db = drizzle(pool);
