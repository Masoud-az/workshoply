import { createScriptDb } from "@/lib/db/connection.mjs";
import { readFile } from "node:fs/promises";

const { pool } = createScriptDb("MIGRATION_DATABASE_URL");

try {
  const source = await readFile("infra/postgres/grant-runtime.sql", "utf8");

  await pool.query(source);
  console.log("Runtime permissions granted.");
} finally {
  await pool.end();
}
