import { SearchForm } from "@/features/search/components/search-form";
import { SearchResults } from "@/features/search/components/search-results";
import { parseSearchParams } from "@/features/search/search-params";
import { CatalogLoading } from "@/features/workshops/components/catalog-loading";
import Link from "next/link";
import { Suspense } from "react";

async function SearchPanel({ searchParams }: PageProps<"/">) {
  const result = parseSearchParams(await searchParams);

  if (!result.ok)
    return (
      <div role="alert" className="grid gap-2">
        <p>{result.message}</p>
        <Link href="/" className="underline">
          بازگشت به صفحه کارگاه‌ها
        </Link>
      </div>
    );

  return (
    <div className="grid gap-6">
      <SearchForm initialQuery={result.value.q} />
      <Suspense fallback={<CatalogLoading />}>
        <SearchResults query={result.value} />
      </Suspense>
    </div>
  );
}

export default function HomePage(props: PageProps<"/">) {
  return (
    <section className="grid gap-6" aria-label="catalog-title">
      <header className="grid gap-2">
        <h1 id="catalog-title" className="text-3xl font-bold">
          کارگاه‌‌های منتشر شده
        </h1>
        <p className="leading-8 text-muted-foreground">
          برنامه و جزئیات هر کارگاه:
        </p>
      </header>
      <Suspense fallback={<CatalogLoading />}>
        <SearchPanel {...props} />
      </Suspense>
    </section>
  );
}
