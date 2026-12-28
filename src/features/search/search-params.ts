import { param } from "drizzle-orm";
import { MAX_PAGE, MAX_QUERY_LENGTH } from "./search-limits";

export type SearchQuery = Readonly<{ q: string; page: number }>;
type RawParams = Record<string, string | string[] | undefined>;
type SearchResult =
  | { ok: true; value: SearchQuery }
  | { ok: false; message: string };

export function normalizeQuery(raw: string): string | null {
  if (
    raw.length > MAX_QUERY_LENGTH * 2 ||
    [...raw].length > MAX_QUERY_LENGTH ||
    raw.includes("\0")
  )
    return null;
  return raw.trim().replace(/\s+/gu, " ");
}

export function parseSearchParams({
  q = "",
  page = "1",
}: RawParams): SearchResult {
  if (Array.isArray(q) || Array.isArray(page))
    return { ok: false, message: "هر پارامتر جستوجو را فقط یک بار وارد کنید." };

  const normalized = normalizeQuery(q);

  if (normalized === null)
    return {
      ok: false,
      message: `عبارت جست‌وجو باید حداکثر ${MAX_QUERY_LENGTH.toLocaleString("fa-IR")} نویسه و بدون نویسهٔ تهی باشد.`,
    };

  if (!/^[1-9][0-9]{0,2}$/.test(page) || Number(page) > MAX_PAGE)
    return {
      ok: false,
      message: "شمارهٔ صفحه باید عددی از ۱ تا ۱۰۰ با رقم‌های لاتین باشد.",
    };

  return { ok: true, value: { q: normalized, page: Number(page) } };
}

export function searchHref({ q, page }: SearchQuery): "/" | `/?${string}` {
  const params = new URLSearchParams();

  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));

  return params.size ? `/?${params}` : "/";
}
