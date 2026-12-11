import "server-only";
import z from "zod";

const databaseUrlSchema = z.url({ protocol: /^postgresql$/ });

export function getDatabaseUrl(): string {
  const result = databaseUrlSchema.safeParse(process.env.DATABASE_URL);

  if (!result.success) {
    throw new Error("DATABASE_URL is missing or invalid.");
  }

  return result.data;
}
