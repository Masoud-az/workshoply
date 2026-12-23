import { createScriptDb } from "@/lib/db/connection.mjs";
import { workshops } from "@/lib/db/schema/workshops";

const { db, pool } = createScriptDb("MIGRATION_DATABASE_URL");

try {
  await db.delete(workshops);
} finally {
  await pool.end();
}
