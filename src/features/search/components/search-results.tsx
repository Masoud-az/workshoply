import { WorkshopCatalog } from "@/features/workshops/components/workshop-catalog";
import { searchHref, SearchQuery } from "../search-params";
import { searchPublicWorkshops } from "../server/search-public-workshops";
import Link from "next/link";
import { MAX_PAGE } from "../search-limits";

export async function SearchResults({
  query,
}: Readonly<{ query: SearchQuery }>) {
  const { items, hasNext } = await searchPublicWorkshops(query);
  const { q, page } = query;
  const firstPage = searchHref({ q, page: 1 });

  return (
    <section aria-label="نتایج جست‌وجو" className="grid gap-4">
      <p role="status">
        صفحه {page.toLocaleString("fa-IR")}.{" "}
        {items.length.toLocaleString("fa-IR")} کارگاه در این صفحه
      </p>
      {items.length > 0 ? (
        <WorkshopCatalog workshops={items} />
      ) : (
        <p>
          {page === 1 ? (
            "کارگاهی پیدا نشد."
          ) : (
            <Link href={firstPage}>بازگشت به صفحه اول نتایج</Link>
          )}
        </p>
      )}
      <nav
        aria-label="صفحه‌بندی کارگاه‌ها"
        className="flex items-center gap-6 font-medium text-primary"
      >
        {page > 1 && (
          <Link
            href={searchHref({ q, page: page - 1 })}
            rel="prev"
            className="underline"
          >
            صفحه قبل
          </Link>
        )}
        {hasNext && page < MAX_PAGE && (
          <Link
            href={searchHref({ q, page: page + 1 })}
            rel="next"
            className="underline"
          >
            صفحه بعد
          </Link>
        )}
      </nav>
    </section>
  );
}
