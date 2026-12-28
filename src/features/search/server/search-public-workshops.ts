import { normalizedFa, workshopDocument } from "@/lib/db/search/persian-text";
import { MAX_PAGE, MAX_QUERY_LENGTH, PAGE_SIZE } from "../search-limits";
import { workshops } from "@/lib/db/schema/workshops";
import { and, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/lib/db/client";
import {
  publicFields,
  toWorkshop,
} from "@/features/workshops/server/public-model";

type SearchInput = Readonly<{ q: string; page: number }>;

export async function searchPublicWorkshops({ q, page }: SearchInput) {
  const validPage = Number.isInteger(page) && page >= 1 && page <= MAX_PAGE;
  const validText = !q.includes("\0") && [...q].length <= MAX_QUERY_LENGTH;

  if (!validPage || !validText) {
    throw new RangeError("Search input is outside the supported range.");
  }

  const text = q.trim();
  const document = workshopDocument(workshops);

  const query = sql`plainto_tsquery('simple', ${normalizedFa(sql`${text}::text`)})`;
  const matches = text ? sql`${document} @@ ${query}` : undefined;
  const relevance = text ? [desc(sql`ts_rank_cd(${document}, ${query})`)] : [];

  const rows = await getDb()
    .select(publicFields)
    .from(workshops)
    .where(and(eq(workshops.published, true), matches))
    .orderBy(...relevance, workshops.startsAt, workshops.id)
    .limit(PAGE_SIZE + 1)
    .offset((page - 1) * PAGE_SIZE);

  return {
    items: rows.slice(0, PAGE_SIZE).map((r) => toWorkshop(r)),
    hasNext: page < MAX_PAGE && rows.length > PAGE_SIZE,
  };
}
