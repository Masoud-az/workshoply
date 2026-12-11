import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getDatabaseUrl } from "@/lib/env/database";

function createDb() {
  const pool = new Pool({
    connectionString: getDatabaseUrl(),
    max: 5,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 30_000,
  });

  pool.on("error", () =>
    console.error("Unexpected idle database connection error."),
  );

  return drizzle({ client: pool });
}

type Database = ReturnType<typeof createDb>;

const globalForDb = globalThis as typeof globalThis & { workshopDb?: Database };

let database: Database | undefined;

export function getDb(): Database {
  database ??= globalForDb.workshopDb ?? createDb();
  if (process.env.NODE_ENV !== "production") globalForDb.workshopDb = database;
  return database;
}
