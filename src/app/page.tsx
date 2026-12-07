import { Badge } from "@/components/ui/badge";
import { WorkshopCatalog } from "@/features/workshops/components/workshop-catalog";
import { demoWorkshops } from "@/features/workshops/data/demo-workshops";
export default function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <section
        aria-labelledby="intro-title"
        className="flex max-w-2xl flex-col items-start gap-4"
      >
        <Badge variant="secondary">یادگیری با ساختن</Badge>
        <h1
          id="intro-title"
          className="text-3xl font-bold leading-tight sm:text-4xl"
        >
          یک مهارت تازه، یک کارگاه کاربردی
        </h1>
        <p className="text-muted-foreground leading-8">
          کارگاه‌های کوتاه برای تمرین توسعه وب؛ موضوع دلخواهت را پیدا کن و قدم
          بعدی را با یک تمرین واقعی بردار.
        </p>
        <a
          href="#workshops"
          className="text-sm font-medium text-primary underline underline-offset-4"
        >
          دیدن کارگاه‌ها
        </a>
      </section>
      <section
        id="workshops"
        aria-labelledby="workshops-title"
        className="flex scroll-mt-6 flex-col gap-5"
      >
        <h2 id="workshops-title" className="text-xl font-semibold">
          کارگاه‌های پیش رو
        </h2>
        <WorkshopCatalog workshops={demoWorkshops} />
      </section>
    </div>
  );
}
