import { Badge } from "@/components/ui/badge";
import { CatalogLoading } from "@/features/workshops/components/catalog-loading";
import { WorkshopCatalog } from "@/features/workshops/components/workshop-catalog";
import { listPublicWorkshop } from "@/features/workshops/server/public-queries";
import { Suspense } from "react";

async function PublishedCatalog() {
  const workshops = await listPublicWorkshop();

  if (workshops.length === 0) return <p>هنوز کارگاهی منتشر نشده است</p>;

  return <WorkshopCatalog workshops={workshops} />;
}

export default function HomePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">کاتالوگ کارگاه‌یار</h1>
        <p className="text-muted-foreground">
          برنامه، سطح و جزئیات هر کارگاه را ببینید.
        </p>
      </header>
      <section aria-labelledby="workshops-heading" className="space-y-4">
        <h2 id="workshops-heading" className="text-xl font-semibold">
          کارگاه‌های منتشرشده
        </h2>
        <Suspense fallback={<CatalogLoading />}>
          <PublishedCatalog />
        </Suspense>
      </section>
    </div>
  );
}
