import "server-only";
import { connection } from "next/server";
import { getDb } from "@/lib/db/client";
import { publicFields, toWorkshop } from "./public-model";
import { workshops } from "@/lib/db/schema/workshops";
import { and, asc, eq } from "drizzle-orm";

export async function listPublicWorkshop() {
  await connection();
  const rows = await getDb()
    .select(publicFields)
    .from(workshops)
    .where(eq(workshops.published, true))
    .orderBy(asc(workshops.startsAt), asc(workshops.id))
    .limit(12);

  return rows.map((row) => toWorkshop(row));
}

export async function getPublicWorkshop(slug: string) {
  if (slug.length > 80 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;
  await connection();
  const [row] = await getDb()
    .select({ ...publicFields, available: workshops.available })
    .from(workshops)
    .where(and(eq(workshops.slug, slug), eq(workshops.published, true)))
    .limit(1);

  return row ? { ...toWorkshop(row), available: row.available } : null;
}
