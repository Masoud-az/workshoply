import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { z } from "zod";

type DatabaseVariable = "DATABASE_URL" | "MIGRATION_DATABASE_URL";

export function createScriptDb(variable: DatabaseVariable = "DATABASE_URL") {
  config({ path: ".env.dev", quiet: true });

  const parsed = z
    .url({ protocol: /^postgresql$/ })
    .safeParse(process.env[variable]);

  if (!parsed.success) throw new Error(`${variable} is missing or invalid.`);

  const target = new URL(parsed.data);

  if (
    !["127.0.0.1", "localhost"].includes(target.hostname) ||
    target.pathname !== "/workshoply"
  ) {
    throw new Error("Training scripts only run against local workshoply.");
  }

  const pool = new Pool({ connectionString: parsed.data, max: 1 });
  return { pool, db: drizzle({ client: pool }) };
}
