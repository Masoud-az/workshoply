import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
const targets = [".env.dev", ".env.local"];
if (targets.some((file) => existsSync(file))) {
  throw new Error(
    "Environment files already exist; keep your existing credentials.",
  );
}
const adminPassword = randomBytes(32).toString("hex");
const migrationPassword = randomBytes(32).toString("hex");
const appPassword = randomBytes(32).toString("hex");
const databaseUrl = `postgresql://workshop_app:${appPassword}@127.0.0.1:5432/workshoply`;
const migrationUrl = `postgresql://workshop_migrator:${migrationPassword}@127.0.0.1:5432/workshoply`;
const localInfrastructure =
  [
    `POSTGRES_PASSWORD=${adminPassword}`,
    `MIGRATION_PASSWORD=${migrationPassword}`,
    `APP_PASSWORD=${appPassword}`,
    `DATABASE_URL=${databaseUrl}`,
    `MIGRATION_DATABASE_URL=${migrationUrl}`,
  ].join("\n") + "\n";
writeFileSync(".env.dev", localInfrastructure, { mode: 0o600, flag: "wx" });
writeFileSync(".env.local", `DATABASE_URL=${databaseUrl}\n`, {
  mode: 0o600,
  flag: "wx",
});
console.log("Local environment files created. No secrets printed.");
