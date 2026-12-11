import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";
import z from "zod";

config({ path: ".env.dev", quiet: true });

const url = z
  .url({ protocol: /^postgresql$/ })
  .safeParse(process.env.MIGRATION_DATABASE_URL);

if (!url.success)
  throw new Error("MIGRATION_DATABASE_URL is missing or invalid.");

const target = new URL(url.data);

if (
  !["127.0.0.1", "localhost"].includes(target.hostname) ||
  target.pathname !== "/workshoply"
) {
  throw new Error("This migration config only targets local workshoply.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/lib/db/schema/*.ts",
  out: "./drizzle",
  dbCredentials: { url: url.data },
  migrations: { schema: "drizzle", table: "__drizzle_migrations" },
});
